"""Official API adapters. No provider exception, credential or snapshot URL goes to HA clients."""

import asyncio
import base64
import calendar
import hashlib
import json
import math
import time
from datetime import datetime, timedelta
from email.utils import parsedate_to_datetime
from urllib.parse import quote, urlsplit

import aiohttp

from .model import SAST, category, distance, level, nearest, point, stamp

TT = "https://api.tomtom.com/"
ZA = "https://www.i-traffic.co.za/api/"
FIELDS = "{incidents{geometry{type,coordinates},properties{id,iconCategory,magnitudeOfDelay,events{description},startTime,from,to,delay,roadNumbers,probabilityOfOccurrence,lastReportTime}}}"
LIMITS = {
    "Routing": "routing_limit",
    "Flow": "flow_limit",
    "Incidents": "incidents_limit",
    "Search": "search_limit",
}
LOCAL = "i-TRAFFIC"


class Unavailable(Exception):
    """Only safe, predefined messages allowed."""


class Client:
    """One per HA instance. Cache keys include parameters, never credentials."""

    def __init__(self, session, settings, db, save, *, mobile=False):
        self.mobile = mobile
        self.session = session
        self.cfg = settings
        self.db = db
        self.save = save
        self.cache = {}
        self.lock = asyncio.Lock()
        self.status = {}
        self.success = {}
        self.incidents_at = None
        self.images = {}

    def counts(self):
        month = datetime.now(SAST).strftime("%Y-%m")
        if self.db.get("month") != month:
            self.db.update(month=month, counts={})
        return self.db["counts"]

    def usage(self):
        result = []
        counts = self.counts()
        for api in [*LIMITS, LOCAL]:
            enabled = bool(self.cfg.get("itraffic" if api == LOCAL else "tomtom"))
            if api in ("Incidents", LOCAL):
                enabled = enabled and (
                    self.cfg["incidents"] == ("tomtom" if api == "Incidents" else "itraffic")
                    or (api == LOCAL and self.cfg["cameras"])
                )
            if not enabled:
                continue
            used = counts.get(api, 0)
            cap = self.cfg[LIMITS[api]] if api in LIMITS else None
            interval = self.cfg[
                "incident_interval" if api in ("Incidents", LOCAL) else "interval"
            ]
            result.append(
                dict(
                    name=api,
                    used=used,
                    remaining=max(0, cap - used) if cap is not None else None,
                    interval=None if api == "Search" else interval,
                    status=self.status.get(api, "Idle"),
                    retry=self.db.get("retry", {}).get(api, 0),
                )
            )
        return result

    def _result(self, api, url, item, *, cached):
        expires, value, fetched = item
        if api == "Routing":
            # A later cache hit must not change an already displayed estimate.
            return dict(value, cached=cached, refresh_at=expires)
        if api == "Incidents" or (api == LOCAL and url == ZA + "getevents"):
            # Cameras share the i-TRAFFIC quota, but not the incident feed's age.
            self.incidents_at = fetched
        return value

    async def read(self, api, url, params, ttl, parse, image=False):
        tag = (api, url, str(params))
        async with self.lock:
            now = time.time()
            item = self.cache.get(tag)
            if item and item[0] > now:
                return self._result(api, url, item, cached=True)
            self.cache = {k: v for k, v in self.cache.items() if v[0] > now}
            counts = self.counts()
            if self.mobile and api == "Incidents":
                # Reserve the remainder of the month's scheduled home checks.
                current = datetime.fromtimestamp(now, SAST)
                days = calendar.monthrange(current.year, current.month)[1] - current.day + 1
                end = current.replace(hour=0, minute=0, second=0, microsecond=0) + timedelta(
                    days=days
                )
                reserve = math.ceil(
                    (end - current).total_seconds() / (60 * self.cfg["incident_interval"])
                )
                if counts.get(api, 0) + reserve >= self.cfg["incidents_limit"]:
                    raise Unavailable("Remaining incident requests reserved for Home")
            retry = self.db.setdefault("retry", {})
            if api in LIMITS and counts.get(api, 0) >= self.cfg[LIMITS[api]]:
                self.status[api] = "Local cap reached"
                raise Unavailable(self.status[api])
            if now < retry.get(api, 0):
                raise Unavailable(self.status.setdefault(api, "Cooling down"))
            if api == LOCAL:
                times = self.db["calls"] = [t for t in self.db.get("calls", []) if now - t < 61]
                if len(times) >= 10:
                    self.status[api] = "Rate limited"
                    retry[api] = times[0] + 61
                    raise Unavailable("Rate limited")
                times.append(now)
            key = self.cfg.get("itraffic" if api == LOCAL else "tomtom")
            if not key:
                raise Unavailable("Missing API key")
            counts[api] = counts.get(api, 0) + 1
            self.save()
            try:
                async with self.session.get(
                    url,
                    params=None if image else {**params, "key": key},
                    allow_redirects=False,
                    timeout=aiohttp.ClientTimeout(total=10),
                ) as response:
                    status = response.status
                    if status != 200:
                        if status == 429 or (status in (401, 403) and not image):
                            wait = response.headers.get("Retry-After", "")
                            retry[api] = now + max(
                                60,
                                min(
                                    86400,
                                    int(wait) if wait.isdigit() and len(wait) < 9 else 900,
                                ),
                            )
                        raise Unavailable("Rate limited" if status == 429 else f"HTTP {status}")
                    buf = bytearray()
                    async for chunk in response.content.iter_chunked(65536):
                        buf.extend(chunk)
                        if len(buf) > (2_000_000 if image else 10_000_000):
                            raise Unavailable("Response too large")
                    value = (
                        parse(bytes(buf), response.headers)
                        if image
                        else await asyncio.to_thread(lambda: parse(json.loads(buf)))
                    )
            except (aiohttp.ClientError, TimeoutError, OSError):
                retry[api] = now + 60
                self.status[api] = "Connection failed"
                raise Unavailable("Connection failed") from None
            except Unavailable as exc:
                self.status[api] = str(exc)
                raise
            except (
                TypeError,
                ValueError,
                IndexError,
                KeyError,
                AttributeError,
                OverflowError,
                RecursionError,
            ):
                self.status[api] = "Invalid response"
                raise Unavailable("Invalid response") from None
            self.status[api] = "Available"
            self.success[api] = now
            self.cache[tag] = (now + ttl, value, now)
            return self._result(api, url, self.cache[tag], cached=False)

    async def snapshot(self, camera):
        url = camera.get("_url")
        if not self.cfg["cameras"] or not url or not allowed_image(url):
            raise Unavailable("Image unavailable or restricted")

        def parse(buf, headers):
            mime = (
                "image/jpeg"
                if buf.startswith(b"\xff\xd8\xff")
                else "image/png"
                if buf.startswith(b"\x89PNG\r\n\x1a\n")
                else None
            )
            if not mime:
                raise Unavailable("Invalid image")
            now = time.time()
            digest = hashlib.sha256(buf).digest()
            if self.images.get(url, [None])[0] != digest:
                self.images[url] = (digest, now)
            modified = headers.get("Last-Modified")
            ts = parsedate_to_datetime(modified).timestamp() if modified else None
            return dict(
                src="data:" + mime + ";base64," + base64.b64encode(buf).decode(),
                modified=ts,
                checked=now,
                stale=now - min(ts or now, self.images[url][1]) >= 900,
            )

        return await self.read(LOCAL, url, {}, 180, parse, True)


def allowed_image(url):
    try:
        p = urlsplit(url)
        return (
            p.scheme == "https"
            and p.netloc.lower() in ("www.i-traffic.co.za", "i-traffic.co.za")
            and not p.query
            and not p.fragment
            and "\\" not in url
        )
    except ValueError:
        return False


def tomtom_events(data, home, radius):
    events = []
    for item in data["incidents"]:
        p = item["properties"]
        coords = item["geometry"]["coordinates"]
        line = [list(reversed(v)) for v in (coords if isinstance(coords[0], list) else [coords])]
        km = nearest(home, line)
        if km > radius:
            continue
        desc = " · ".join(v["description"] for v in p.get("events", []))
        delay = p.get("delay")
        events.append(
            dict(
                id="tt" + str(p["id"]),
                kind=category(desc, p["iconCategory"]),
                endpoints=[p.get("from") or "", p.get("to") or ""],
                route_numbers=p.get("roadNumbers") or [],
                description=desc,
                point=line[0],
                line=line,
                road=", ".join(p.get("roadNumbers") or []) or p.get("from") or "Unnamed road",
                location=" → ".join(filter(None, [p.get("from"), p.get("to")])),
                km=round(km, 1),
                direction=p.get("to"),
                reported=p.get("startTime"),
                updated=p.get("lastReportTime"),
                severity={
                    0: "Unknown",
                    1: "Minor",
                    2: "Moderate",
                    3: "Major",
                    4: "Indefinite",
                }.get(p.get("magnitudeOfDelay"), "Unknown"),
                delay=round(delay / 60, 1) if delay is not None and delay >= 0 else None,
                source="TomTom",
                verification=p.get("probabilityOfOccurrence") or "Unverified",
                status="Present",
            )
        )
    return events


def local_items(data, home, radius, camera=False):
    if not isinstance(data, list):
        raise ValueError
    result = []
    for p in data:
        pos = [float(p["Latitude"]), float(p["Longitude"])]
        km = distance(home, pos)
        if km > radius:
            continue
        row = dict(
            point=pos,
            id="za" + str(p["ID"]),
            road=p.get("RoadwayName") or "Unnamed road",
            km=round(km, 1),
            direction=p.get("DirectionOfTravel"),
            source=LOCAL,
        )
        if camera:
            url = p.get("Url") or ""
            enabled = (
                p.get("Disabled") is False and p.get("Blocked") is False and allowed_image(url)
            )
            row.update(name=p["Name"], enabled=enabled, _url=url if enabled else None)
        else:
            desc = p.get("Description") or ""
            kind = category(
                " ".join([p.get("EventSubType") or "", desc, p.get("EventType") or ""])
            )
            row.update(
                kind=kind,
                description=desc,
                line=[pos],
                location=p.get("Location") or p.get("RegionName") or "",
                severity=p.get("Severity") or "Unknown",
                reported=p.get("Reported"),
                updated=p.get("LastUpdated"),
                delay=None,
                verification="Agency report",
                status="Listed by agency",
            )
        result.append(row)
    return result


class ITraffic:
    def __init__(self, client):
        self.client = client

    async def nearby(self, home, radius, camera=False):
        resource = "getcameras" if camera else "getevents"
        rows = await self.client.read(
            LOCAL,
            ZA + resource,
            {"format": "json"},
            60 * self.client.cfg["incident_interval"],
            lambda data: local_items(data, home, radius if camera else math.inf, camera),
        )
        if camera:
            return rows
        # The agency returns one national feed. Filter each centre independently.
        return await asyncio.to_thread(filter_agency, rows, home, radius)


def filter_agency(rows, center, radius):
    return [
        dict(row, km=round(km, 1))
        for row in rows
        if (km := distance(center, row["point"])) <= radius
    ]


def parse_route(data):
    def parse(v):
        s = v["summary"]
        length = s["lengthInMeters"]
        seconds = s["travelTimeInSeconds"]
        normal = s.get("historicTrafficTravelTimeInSeconds") or s.get(
            "noTrafficTravelTimeInSeconds"
        )
        baseline = s.get("noTrafficTravelTimeInSeconds") or normal
        if seconds <= 0 or length <= 0:
            raise ValueError
        line = [[p["latitude"], p["longitude"]] for leg in v["legs"] for p in leg["points"]]
        if not line:
            raise ValueError
        hazards = []
        offsets = [0.0]
        for a, b in zip(line, line[1:]):
            offsets.append(offsets[-1] + distance(a, b))
        sections = (s for s in v.get("sections", []) if s.get("sectionType") == "TRAFFIC")
        for section in sorted(sections, key=lambda s: s["startPointIndex"]):
            start = section["startPointIndex"]
            end = section["endPointIndex"]
            if not 0 <= start <= end < len(line):
                raise ValueError
            pos = line[start]
            code = section.get("simpleCategory", "OTHER")
            kind = {
                "JAM": "Congestion",
                "ROAD_WORK": "Roadworks",
                "ROAD_CLOSURE": "Road closure",
            }.get(code, "Other hazard")
            identifier = section.get("eventId") or f"{kind}-{pos[0]:.3f}-{pos[1]:.3f}"
            delay = section.get("delayInSeconds")
            hazards.append(
                dict(
                    id="tt" + str(identifier),
                    point=pos,
                    line=line[start : end + 1],
                    kind=kind,
                    road=f"Route near {pos[0]:.4f}, {pos[1]:.4f}",
                    source="TomTom Routing",
                    start_km=round(offsets[start], 1),
                    end_km=round(offsets[end], 1),
                    delay=round(delay / 60, 1) if delay is not None else None,
                )
            )
        now = datetime.now(SAST)
        return dict(
            hazards=hazards,
            minutes=round(seconds / 60, 1),
            km=round(length / 1000, 1),
            speed=round(length * 3.6 / seconds),
            traffic_delay=round(s["trafficDelayInSeconds"] / 60, 1)
            if s.get("trafficDelayInSeconds") is not None
            else None,
            normal=round(normal / 60, 1) if normal else None,
            baseline="Historic" if s.get("historicTrafficTravelTimeInSeconds") else "Free flow",
            delay=round(max(0, seconds - normal) / 60, 1) if normal else None,
            level=level(seconds / baseline if baseline else None),
            line=line,
            at=now.timestamp(),
            arrival=stamp(now + timedelta(seconds=seconds)),
        )

    primary, *alts = map(parse, data["routes"])
    return dict(**primary, alternatives=alts)


def parse_flow(data):
    v = data["flowSegmentData"]
    line = [[p["latitude"], p["longitude"]] for p in v["coordinates"]["coordinate"]]
    speed = v["currentSpeed"]
    free = v["freeFlowSpeed"]
    return dict(
        line=line,
        speed=speed,
        free=free,
        level="Severe"
        if v.get("roadClosure") or speed == 0
        else level(free / speed if free else None),
        closed=bool(v.get("roadClosure")),
        at=time.time(),
    )


def pair(p):
    return f"{p[0]:.6f},{p[1]:.6f}"


class TomTom:
    def __init__(self, client):
        self.client = client
        self.ttl = 60 * client.cfg["interval"]

    async def nearby(self, home, radius):
        a, b = home
        x = radius / 110.5
        y = x / math.cos(math.radians(a))
        box = ",".join(map(str, [b - y, a - x, b + y, a + x]))
        return await self.client.read(
            "Incidents",
            TT + "traffic/services/5/incidentDetails",
            dict(bbox=box, fields=FIELDS, language="en-GB", timeValidityFilter="present"),
            self.client.cfg["incident_interval"] * 60,
            lambda data: tomtom_events(data, home, radius),
        )

    async def route(self, a, b):
        return await self.client.read(
            "Routing",
            TT + "routing/1/calculateRoute/" + pair(a) + ":" + pair(b) + "/json",
            dict(
                traffic="true",
                sectionType="traffic",
                computeTravelTimeFor="all",
                maxAlternatives=2,
                routeRepresentation="polyline",
            ),
            self.ttl,
            parse_route,
        )

    async def flow(self, pos):
        return await self.client.read(
            "Flow",
            TT + "traffic/services/4/flowSegmentData/relative/12/json",
            dict(point=pair(pos), unit="kmph"),
            self.ttl,
            parse_flow,
        )

    async def search(self, query, home):
        return await self.client.read(
            "Search",
            TT + "search/2/search/" + quote(query, safe="") + ".json",
            dict(countrySet="ZA", lat=home[0], lon=home[1], limit=6),
            600,
            lambda data: [
                dict(
                    name=" · ".join(
                        filter(
                            None,
                            [
                                r.get("poi", {}).get("name"),
                                r["address"]["freeformAddress"],
                            ],
                        )
                    ),
                    point=point([r["position"]["lat"], r["position"]["lon"]]),
                )
                for r in data["results"]
            ],
        )
