"""Private Companion GPS queries. Never put a phone position in coordinator data."""

import asyncio
from datetime import datetime

from homeassistant.exceptions import HomeAssistantError

from .closures import closure_snapshot
from .const import NAME
from .model import SAST, closest, distance, point, window
from .providers import Client, TomTom, Unavailable

MAX_AGE = 15 * 60
MIN_AREA_INTERVAL = 300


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
    updated = state.last_updated.timestamp()
    if not -60 <= now.timestamp() - updated <= MAX_AGE:
        raise Unavailable("GPS is older than 15 minutes. Refresh the Companion App.")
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
        self.area = None
        self.next_area = 0
        self.area_error = None
        self.sent = {}
        self.notice = None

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
            return await c.local.nearby(pos, radius), c.client.success.get("i-TRAFFIC", ts)
        if self.cfg["incidents"] != "tomtom":
            raise Unavailable("Select an incident provider in Configure.")
        if distance(pos, c.home) + radius <= c.cfg["radius"] and c.data.get("covered"):
            return c.data["events"], c.client.success.get("Incidents", c.data["checked"])
        if self.area:
            center, outer, at, events = self.area
            if ts - at >= self.cfg["incident_interval"] * 60:
                self.area = None
            elif distance(pos, center) + radius <= outer:
                return events, at
        if ts < self.next_area:
            if self.area_error:
                raise Unavailable(self.area_error)
            raise Unavailable(
                "Outside the last traffic area. Waiting for the next 5-minute check."
            )
        outer = min(45, radius + 5)
        self.next_area = ts + MIN_AREA_INTERVAL
        try:
            events = await self.tom.nearby(pos, outer)
        except Unavailable as exc:
            self.area_error = str(exc)
            self.next_area = ts + 60
            raise
        self.area_error = None
        at = self.tom.client.success.get("Incidents", ts)
        self.area = (pos, outer, at, events)
        return events, at

    async def snapshot(self):
        async with self.lock:
            pos, updated, accuracy = self.fix()
            ts = datetime.now(SAST).timestamp()
            radius = self.cfg["near_radius"]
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
                events=selected,
                covered=True,
                closures=closures,
                provider=self.cfg["incidents"],
                checked=ts,
                last=at,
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
