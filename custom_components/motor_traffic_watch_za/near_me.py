"""Private Companion GPS queries. Never put a phone position in coordinator data."""

import asyncio
from datetime import datetime

from homeassistant.components.device_automation import action as device_action
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er

from .closures import closure_snapshot
from .const import NAME
from .model import SAST, closest, distance, point, window
from .providers import Client, TomTom, Unavailable

MAX_AGE = 15 * 60
MIN_AREA_INTERVAL = 300
GPS_WAIT = 12
GPS_COOLDOWN = 15 * 60


class StaleGPS(Unavailable):
    """A valid phone report has expired."""


class GPSPending(Unavailable):
    """The request is rate limited while we wait for a fresh tracker report."""

    def __init__(self, requested_at):
        requested = datetime.fromtimestamp(requested_at, SAST)
        super().__init__(
            f"Waiting for GPS. Last silent request at {requested:%H:%M:%S} SAST. "
            "Background delivery can take several minutes. "
            "Silent requests are limited to one every 15 minutes."
        )


def gps_fix(state, now, radius):
    if not state or state.state in ("unknown", "unavailable"):
        raise Unavailable("Companion GPS unavailable. Check the selected phone.")
    attrs = state.attributes
    if attrs.get("source_type", "gps") != "gps":
        raise Unavailable("Select a GPS tracker from the Companion App.")
    try:
        pos = point([attrs["latitude"], attrs["longitude"]])
        accuracy = float(attrs.get("gps_accuracy", 0))
    except (ValueError, KeyError, TypeError, OverflowError):
        raise Unavailable("Exact GPS coordinates in South Africa are required.") from None
    # Stationary phones can report identical coordinates and attributes. HA
    # advances last_reported even when last_updated stays unchanged.
    updated = getattr(state, "last_reported", state.last_updated).timestamp()
    age = now.timestamp() - updated
    if age > MAX_AGE:
        raise StaleGPS("GPS is older than 15 minutes. Refresh the Companion App.")
    if age < -60:
        raise Unavailable("GPS timestamp is in the future. Check the system clock.")
    if not 0 <= accuracy <= min(1000, radius * 500):
        raise Unavailable("GPS accuracy is too low. Enable precise location.")
    return pos, updated, accuracy


def select_events(events, center, radius, certain_only):
    selected = []
    for event in events:
        km, pos = closest(center, event["line"])
        if km <= radius:
            selected.append(dict(event, km=round(km, 1), point=pos))
    selected.sort(key=lambda e: e["km"])
    return closure_snapshot(selected, certain_only)


class NearMe:
    """On-demand view with optional background proximity alerts."""

    def __init__(self, c):
        self.c = c
        self.cfg = c.cfg
        # Account totals and server backoff are shared. Keep home feed status,
        # success times and the mobile search cache separate.
        self.tom = TomTom(Client(c.client.session, c.cfg, c.db, c.save, mobile=True))
        self.lock = asyncio.Lock()
        self.refresh_lock = asyncio.Lock()
        self.area = None
        self.next_area = 0
        self.area_error = None
        self.sent = {}
        self.notice = None

    def phone_device(self):
        """Resolve the configured entity, never a browser-supplied notification target."""
        tracker = self.cfg["near_tracker"]
        if not tracker:
            return None
        entry = er.async_get(self.c.hass).async_get(tracker)
        return entry.device_id if entry and entry.platform == "mobile_app" else None

    def refresh_enabled(self, user_id):
        device = self.phone_device()
        return bool(device and self.c.db.get("gps_refresh", {}).get(user_id) == device)

    def set_refresh(self, user_id, enabled):
        device = self.phone_device()
        if not device or type(enabled) is not bool:
            raise Unavailable("Choose a registered Companion App tracker first.")
        settings = self.c.db.setdefault("gps_refresh", {})
        if enabled:
            settings[user_id] = device
        else:
            settings.pop(user_id, None)
        self.c.save()

    async def _request_location(self, device):
        hass = self.c.hass
        action = await device_action.async_validate_action_config(
            hass,
            {
                "domain": "mobile_app",
                "device_id": device,
                "type": "notify",
                "message": "request_location_update",
            },
        )
        if action["device_id"] != device or self.phone_device() != device:
            raise Unavailable("The selected phone changed. Reopen Near Me.")
        await device_action.async_call_action_from_config(hass, action, {}, None)

    async def view_fix(self, user_id):
        """Only an opted-in administrator's active Near Me view may wake a phone."""
        try:
            return self.fix()
        except StaleGPS:
            if not user_id or not self.refresh_enabled(user_id):
                raise
        async with self.refresh_lock:
            # Other cards may already have obtained a fresh report.
            try:
                return self.fix()
            except StaleGPS:
                if not self.refresh_enabled(user_id):
                    raise
            now = datetime.now(SAST).timestamp()
            last = self.c.db.get("gps_requested_at", 0)
            if 0 <= now - last < GPS_COOLDOWN:
                raise GPSPending(last)
            self.c.db["gps_requested_at"] = now
            self.c.save()
            try:
                async with asyncio.timeout(GPS_WAIT):
                    await self._request_location(self.phone_device())
                    while True:
                        try:
                            return self.fix()
                        except StaleGPS:
                            await asyncio.sleep(0.5)
            except TimeoutError:
                raise GPSPending(now) from None
            except (HomeAssistantError, KeyError, ValueError):
                raise Unavailable(
                    "Silent GPS request failed. Check the phone's Mobile App registration."
                ) from None

    def fix(self):
        tracker = self.cfg["near_tracker"]
        if not tracker:
            raise Unavailable("Select a Companion GPS tracker in Configure.")
        return gps_fix(
            self.c.hass.states.get(tracker), datetime.now(SAST), self.cfg["near_radius"]
        )

    async def reports(self, pos, radius, ts):
        c = self.c
        if self.cfg["incidents"] == "itraffic":
            return await c.local.nearby(pos, radius), c.client.incidents_at or ts
        if self.cfg["incidents"] != "tomtom":
            raise Unavailable("Select an incident provider in Configure.")
        # Shrinking the view can make both areas eligible. Compare the timestamps
        # of the actual reports, not the last coordinator poll or GPS fix.
        ttl = self.cfg["incident_interval"] * 60
        home_at = None
        if distance(pos, c.home) + radius <= c.cfg["radius"] and c.data.get("covered"):
            home_at = c.data.get("incidents_at") or c.data["checked"]
        if self.area:
            center, outer, at, events = self.area
            if ts - at >= ttl:
                self.area = None
            elif (home_at is None or at > home_at) and distance(pos, center) + radius <= outer:
                return events, at
        if home_at is not None:
            # Keep Home's polling schedule even between expiry and the next
            # poll. The card flags stale data without sending a phone area.
            return c.data["events"], home_at
        if ts < self.next_area:
            if self.area_error:
                raise Unavailable(self.area_error)
            raise Unavailable(
                "Outside the last traffic area. Waiting for the next 5-minute check."
            )
        # A small temporary view must not shrink coverage for scheduled alerts
        # while the area request cooldown is active.
        coverage = max(radius, self.cfg["near_radius"]) if self.cfg["near_alerts"] else radius
        outer = min(45, coverage + 5)
        self.next_area = ts + MIN_AREA_INTERVAL
        try:
            events = await self.tom.nearby(pos, outer)
        except Unavailable as exc:
            self.area_error = str(exc)
            self.next_area = ts + 60
            raise
        self.area_error = None
        at = self.tom.client.incidents_at or ts
        self.area = (pos, outer, at, events)
        return events, at

    async def snapshot(self, radius=None):
        """Override the display radius for one request without changing alerts."""
        async with self.lock:
            pos, updated, accuracy = self.fix()
            ts = datetime.now(SAST).timestamp()
            configured = self.cfg["near_radius"]
            if radius is None:
                radius = configured
            if accuracy > radius * 500:
                raise Unavailable("GPS accuracy is too low for this radius. Try a wider view.")
            events, at = await self.reports(pos, radius, ts)
            # The tracker may have moved or become unavailable during a request.
            if pos != self.fix()[0]:
                raise Unavailable("GPS changed during lookup. Refresh Near Me.")
            closures, selected = await self.c.hass.async_add_executor_job(
                select_events,
                events,
                pos,
                radius,
                self.cfg["incidents"] == "tomtom" and self.cfg["certain_closures_only"],
            )
            return dict(
                center=pos,
                updated=updated,
                accuracy=accuracy,
                radius=radius,
                configured_radius=configured,
                events=selected,
                covered=True,
                closures=closures,
                provider=self.cfg["incidents"],
                checked=ts,
                last=at,
                incidents_at=at,
                notifications=self.cfg["near_alerts"],
                notice=self.notice,
            )

    async def notify(self):
        now = datetime.now(SAST)
        if (
            not self.cfg["near_alerts"]
            or not self.cfg["near_notify"]
            or window(now, self.cfg["quiet_start"], self.cfg["quiet_end"])
        ):
            return
        try:
            snapshot = await self.snapshot()
        except Unavailable:
            return
        ts = now.timestamp()
        self.sent = {k: t for k, t in self.sent.items() if ts - t < 3600}
        current = {e["id"]: e for e in snapshot["events"]}
        fresh = [e for k, e in current.items() if k not in self.sent]
        # While inside the radius, keep suppressing the same report.
        self.sent.update({k: ts for k in current if k in self.sent})
        if not fresh:
            return
        first = fresh[0]
        message = f"{first['kind']} · {first['road']} · {first['km']} km from your phone"
        if len(fresh) > 1:
            message += f" · {len(fresh) - 1} more new reports"
        try:
            await self.c.hass.services.async_call(
                "notify",
                self.cfg["near_notify"].split(".", 1)[1],
                {"title": NAME + " · Near Me", "message": message},
                blocking=True,
            )
        except HomeAssistantError:
            self.notice = "Proximity notification failed. Check the Near Me action."
        else:
            self.notice = None
            self.sent.update({k: ts for k in current})
