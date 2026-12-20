"""One scheduled update loop shared by entities and every dashboard."""

import asyncio
import logging
from datetime import datetime
from uuid import uuid4

from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator

from .closures import closure_snapshot
from .const import DEFAULTS, DOMAIN, NAME, VERSION
from .model import (
    SAST,
    active,
    alerts,
    departure,
    nearest,
    record,
    road_match,
    statistics,
    validate_item,
    window,
)
from .near_me import NearMe
from .providers import Client, ITraffic, TomTom, Unavailable

_LOGGER = logging.getLogger(__name__)


def along_route(line, events, hazards):
    """Filter cheaply by bounds before measuring proximity on the worker thread."""
    latitudes, longitudes = zip(*line)
    south, north = min(latitudes) - 0.003, max(latitudes) + 0.003
    west, east = min(longitudes) - 0.004, max(longitudes) + 0.004
    result = []
    for event in events:
        if any(
            south <= p[0] <= north and west <= p[1] <= east and nearest(p, line) <= 0.25
            for p in event["line"]
        ):
            result.append(event)
    for hazard in hazards:
        if not any(
            v["id"] == hazard["id"]
            or (v["kind"] == hazard["kind"] and nearest(hazard["point"], v["line"]) <= 0.25)
            for v in result
        ):
            result.append(hazard)
    return result


class TrafficCoordinator(DataUpdateCoordinator):
    def __init__(self, hass, entry, store, db):
        super().__init__(hass, _LOGGER, name=DOMAIN, config_entry=entry)
        self.cfg = {**DEFAULTS, **entry.data}
        self.store = store
        self.db = db
        self.home = [hass.config.latitude, hass.config.longitude]
        self.client = Client(async_get_clientsession(hass), self.cfg, db, self.save)
        self.tom = TomTom(self.client)
        self.local = ITraffic(self.client)
        self.near = NearMe(self)
        self.cameras = []
        self.guard = asyncio.Lock()
        self.notification_error = None
        if not self.cfg["history"]:
            self.db.pop("samples", None)
            self.db.pop("reports", None)
            self.db.pop("journeys", None)

    def save(self):
        self.store.async_delay_save(lambda: self.db, 2)

    async def edit(self, action, item):
        async with self.guard:
            if action == "trip":
                key = item["id"]
                duration = int(item["duration"])
                delay = int(item["delay"])
                if (
                    not self.cfg["history"]
                    or key not in self.db.get("routes", {})
                    or not 0 <= delay <= duration <= 1440
                    or duration == 0
                ):
                    raise ValueError
                self.db.setdefault("journeys", {}).setdefault(key, []).append(
                    [datetime.now(SAST).timestamp(), duration, delay]
                )
            elif action == "camera":
                key = item["id"]
                fav = self.db.setdefault("favourites", [])
                if key in fav:
                    fav.remove(key)
                elif any(c["id"] == key for c in self.cameras):
                    fav.append(key)
                else:
                    raise ValueError
            else:
                group = "routes" if action.endswith("route") else "roads"
                collection = self.db.setdefault(group, {})
                key = item.get("id")
                if key and key not in collection:
                    raise ValueError
                if action.startswith("delete"):
                    del collection[key]
                    self.db.get("journeys", {}).pop(key, None)
                else:
                    if not key and len(collection) >= 12:
                        raise ValueError
                    value = validate_item(item, group == "routes")
                    key = key or uuid4().hex[:12]
                    collection[key] = dict(id=key, **value)
                self.db.get("previous", {}).pop(key, None)
                self.db.get("samples", {}).pop(key, None)
            await self.store.async_save(self.db)
        await self.async_refresh()

    async def _async_update_data(self):
        async with self.guard:
            return await self.poll(datetime.now(SAST))

    async def poll(self, now):
        cfg = self.cfg
        home = self.home
        radius = cfg["radius"]
        errors = []
        events = []
        covered = False
        incidents_at = None
        if cfg["incidents"] != "none":
            provider = self.tom if cfg["incidents"] == "tomtom" else self.local
            try:
                events = sorted(await provider.nearby(home, radius), key=lambda e: e["km"])
                incidents_at = self.client.incidents_at
                covered = True
            except Unavailable as err:
                errors.append(f"Reports · {err}")
        self.cameras = []
        if cfg["cameras"]:
            try:
                self.cameras = sorted(
                    await self.local.nearby(home, radius, True), key=lambda c: c["km"]
                )
            except Unavailable as err:
                errors.append(f"Cameras · {err}")
        routes = []
        for r in list(self.db.get("routes", {}).values()):
            row = {**r, "events": [], "level": "Unknown"}
            routes.append(row)
            if not active(now, r):
                row["error"] = "Outside schedule"
                continue
            try:
                trip = await self.tom.route(r["origin"] or home, r["destination"] or home)
                row.update(trip)
                row["leave"] = departure(now, r, trip["delay"])
                row["events"] = await self.hass.async_add_executor_job(
                    along_route, trip["line"], events, trip["hazards"]
                )
                row["disruption"] = (
                    True
                    if row["events"] or row["level"] in ("Heavy", "Severe")
                    else False
                    if covered and row["level"] != "Unknown"
                    else None
                )
            except Unavailable as err:
                row["error"] = str(err)
                errors.append(f"{r['name']} · {err}")
        roads = []
        for road in self.db.get("roads", {}).values():
            matches = [e for e in events if road_match(road["name"], e)]
            row = {
                **road,
                "count": len(matches) if covered else None,
                "level": "Unknown",
            }
            roads.append(row)
            if road["point"]:
                try:
                    row.update(await self.tom.flow(road["point"]))
                except Unavailable as err:
                    row["error"] = str(err)
                    errors.append(f"{road['name']} · {err}")
            row["status"] = (
                "Closure reported"
                if row.get("closed") or any(e["kind"] == "Road closure" for e in matches)
                else row["level"]
                if row["level"] != "Unknown"
                else "Reports"
                if matches
                else "No reports"
                if covered
                else "Unknown"
            )
        db = self.db
        if cfg["history"]:
            await self.hass.async_add_executor_job(record, db, now, routes, events)
        times = [r["at"] for r in routes + roads if "at" in r]
        if covered or self.cameras:
            times.extend(self.client.success.get(api, 0) for api in ("Incidents", "i-TRAFFIC"))
        if times and max(times):
            db["last"] = max(*times, db.get("last", 0))
        closures = None
        display_events = events
        if covered:
            closures, display_events = await self.hass.async_add_executor_job(
                closure_snapshot,
                events,
                cfg["incidents"] == "tomtom" and cfg["certain_closures_only"],
            )
        data = dict(
            version=VERSION,
            home=home,
            radius=radius,
            events=display_events,
            incidents_at=incidents_at,
            covered=covered,
            closures=closures,
            routes=routes,
            roads=roads,
            cameras=[{k: v for k, v in c.items() if k != "_url"} for c in self.cameras],
            favourites=list(db.get("favourites", [])),
            usage=self.client.usage(),
            last=db.get("last"),
            checked=now.timestamp(),
            errors=errors,
            stats=await self.hass.async_add_executor_job(statistics, db, now),
            history=cfg["history"],
            provider=cfg["incidents"],
            camera_access=cfg["cameras"],
            routing=bool(cfg.get("tomtom")),
        )
        for alert in alerts(db, now, cfg, data):
            self.hass.bus.async_fire(DOMAIN + "_alert", alert)
            if (
                cfg["notify"]
                and cfg["alerts"]
                and not window(now, cfg["quiet_start"], cfg["quiet_end"])
            ):
                self.config_entry.async_create_background_task(
                    self.hass, self.notify(alert), "traffic notification"
                )
        if self.notification_error:
            errors.append(self.notification_error)
        self.save()
        return data

    async def notify(self, alert):
        try:
            await self.hass.services.async_call(
                "notify",
                self.cfg["notify"].split(".", 1)[1],
                {"title": NAME, "message": alert["message"]},
                blocking=True,
            )
            self.notification_error = None
        except HomeAssistantError:
            self.notification_error = "Companion action failed · check integration options"
