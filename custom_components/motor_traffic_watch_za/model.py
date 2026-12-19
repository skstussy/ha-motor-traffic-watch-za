"""Pure calculations. Locations throughout the app are [latitude, longitude]."""

import math
import re
from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
from statistics import mean

SAST = timezone(timedelta(hours=2), "SAST")
LEVELS = ["Free flow", "Moderate", "Heavy", "Severe"]
KINDS = [
    ("Traffic light failure", r"traffic light|signal failure|robot[s]? (?:out|fail)"),
    ("Broken-down vehicle", r"broken.down|breakdown|stationary vehicle|stalled"),
    ("Flood", r"flood|waterlogged"),
    ("Pothole", r"pothole"),
    ("Fallen tree", r"fallen tree|tree (?:down|fell)"),
    ("Debris", r"debris|spillage|obstruction"),
    ("Protest", r"protest|civil unrest|demonstration"),
    (
        "Road closure",
        r"road closed|road closure|full closure|all lanes closed|closures\b",
    ),
    ("Lane closure", r"lane[s]? (?:closed|closure|blocked)|closed lane"),
    ("Accident", r"accident\b|collision|crash|overturn"),
    ("Roadworks", r"road.?work|construction|maintenance"),
    ("Congestion", r"congestion|queue|heavy traffic|traffic jam"),
    ("Weather", r"\b(?:weather|fog|rain\b|wind\b|snow|ice\b|hail)"),
]
ICONS = {
    1: "Accident",
    2: "Weather",
    3: "Weather",
    4: "Weather",
    5: "Weather",
    6: "Congestion",
    7: "Lane closure",
    8: "Road closure",
    9: "Roadworks",
    11: "Flood",
    14: "Broken-down vehicle",
}


def category(description, icon=0):
    if icon in ICONS:
        return ICONS[icon]
    return next((k for k, r in KINDS if re.search(r, description, re.IGNORECASE)), "Other hazard")


def point(value):
    lat, lon = map(float, value)
    if not (-36 <= lat <= -21 and 15 <= lon <= 34):
        raise ValueError("Outside South African monitoring area")
    return [lat, lon]


def distance(a, b):
    lat, lon = map(math.radians, a)
    x, y = map(math.radians, b)
    h = math.sin((x - lat) / 2) ** 2 + math.cos(lat) * math.cos(x) * math.sin((y - lon) / 2) ** 2
    return 12742 * math.asin(math.sqrt(min(h, 1)))


def nearest(origin, line):
    return closest(origin, line)[0]


def closest(origin, line):
    """Closest point on each segment using a local equirectangular projection."""
    scale = math.cos(math.radians(origin[0]))

    def project(p):
        return ((p[0] - origin[0]) * 111.195, (p[1] - origin[1]) * 111.195 * scale)

    best = distance(origin, line[0])
    position = previous = line[0]
    x, y = project(line[0])
    for p in line[1:]:
        a, b = project(p)
        dx, dy = a - x, b - y
        t = min(1, max(0, -(dx * x + dy * y) / (dx * dx + dy * dy or 1)))
        km = math.hypot(x + dx * t, y + dy * t)
        if km < best:
            best = km
            position = [a0 + t * (b0 - a0) for a0, b0 in zip(previous, p)]
        previous = p
        x, y = a, b
    return best, position


def road_match(name, event):
    def normalize(s):
        return re.sub(r"\b([nrm])\s+(\d)", r"\1\2", s.lower())

    return bool(
        re.search(
            r"(?<!\w)" + re.escape(normalize(name)) + r"(?!\w)",
            normalize(event["road"] + " " + event["location"]),
        )
    )


def level(ratio):
    if ratio is None:
        return "Unknown"
    return LEVELS[sum(ratio >= t for t in (1.15, 1.4, 1.8))]


def clock(value):
    if not re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", value):
        raise ValueError("Use HH:MM")
    return int(value[:2]) * 60 + int(value[3:])


def window(now, start, end):
    m = now.hour * 60 + now.minute
    a, b = clock(start), clock(end)
    return a <= m < b if a <= b else m >= a or m < b


def active(now, route):
    start, end = route["start"], route["end"]
    day = now.weekday()
    if start > end and now.strftime("%H:%M") < end:
        day = (day - 1) % 7
    return day in route["days"] and (start == end or window(now, start, end))


def validate_item(item, route):
    """Validate the entire item before replacing any persisted data."""
    name = item["name"].strip()
    if not 1 <= len(name) <= 64:
        raise ValueError("Name must be 1–64 characters")
    result = {"name": name}
    if route:
        for k in ("origin", "destination"):
            result[k] = point(item[k]) if item[k] is not None else None
        if result["origin"] == result["destination"]:
            raise ValueError("Choose different endpoints")
        for k in ("start", "end", "depart"):
            clock(item[k])
            result[k] = item[k]
        days = sorted(set(map(int, item["days"])))
        threshold = int(item["threshold"])
        if not days or days[0] < 0 or days[-1] > 6 or not 1 <= threshold <= 1440:
            raise ValueError("Invalid day or threshold")
        result.update(days=days, threshold=threshold)
    else:
        result["point"] = point(item["point"]) if item.get("point") is not None else None
    return result


def stamp(now):
    return now.isoformat(timespec="seconds")


def departure(now, route, extra):
    """Preserve the arrival implied by the user's usual departure."""
    if extra is None:
        return None
    for day in range(8):
        date = now.replace(hour=0, minute=0, second=0, microsecond=0) + timedelta(
            days=day, minutes=clock(route["depart"])
        )
        if date.weekday() in route["days"] and date >= now - timedelta(minutes=1):
            return stamp(date - timedelta(minutes=extra))
    return None


def record(db, now, routes, incidents):
    """Retain 28 days of scalar samples and unique report counts only."""
    cutoff = now.timestamp() - 28 * 86400
    samples = db.setdefault("samples", {})
    for group in (samples, db.get("journeys", {})):
        for k in list(group):
            group[k] = [v for v in group[k] if v[0] >= cutoff]
    for r in routes:
        if "minutes" not in r:
            continue
        values = samples.setdefault(r["id"], [])
        if not values or values[-1][0] != r["at"]:
            values.append([r["at"], r["minutes"], r["delay"]])

    reports = db.setdefault("reports", {})
    for e in incidents:
        reports.setdefault(e["id"], [now.timestamp(), e["road"]])
    db["reports"] = {k: v for k, v in reports.items() if v[0] >= cutoff}


def statistics(db, now):
    result = {}
    for key, samples in db.get("samples", {}).items():
        hours, days, dates = defaultdict(list), defaultdict(list), defaultdict(list)
        delays = []
        for ts, minutes, delay in samples:
            date = datetime.fromtimestamp(ts, SAST)
            if now.timestamp() - ts > 28 * 86400:
                continue
            hours[date.strftime("%H")].append(minutes)
            days[date.strftime("%a")].append(minutes)
            dates[date.date().isoformat()].append(minutes)
            if delay is not None:
                delays.append(delay)
        if hours:

            def av(group):
                return {k: round(mean(v), 1) for k, v in sorted(group.items())}

            hourly = av(hours)
            result[key] = dict(
                average=round(mean(m for values in hours.values() for m in values), 1),
                hours=hourly,
                days=av(days),
                dates=av(dates),
                best=min(hourly, key=hourly.get),
                lost=round(sum(delays), 1) if delays else None,
                average_delay=round(mean(delays), 1) if delays else None,
                count=sum(map(len, hours.values())),
            )
    return {
        "routes": result,
        "journeys": {
            k: dict(
                total=len(rows),
                lost=sum(v[2] for v in rows),
                average=round(mean(v[1] for v in rows), 1),
            )
            for k, rows in db.get("journeys", {}).items()
            if rows
        },
        "roads": Counter(
            v[1] for v in db.get("reports", {}).values() if now.timestamp() - v[0] <= 28 * 86400
        ),
    }


def alerts(db, now, settings, data):
    """Emit edges and scheduled events once, even across HA restarts."""
    sent = db["sent"] = {
        k: v for k, v in db.get("sent", {}).items() if now.timestamp() - v < 7 * 86400
    }
    previous = db.setdefault("previous", {})
    out = []

    def emit(kind, key, message, rid=None):
        token = kind + ":" + key
        if token not in sent:
            sent[token] = now.timestamp()
            out.append(dict(type=kind, message=message, route_id=rid))

    for e in data["events"]:
        emit("nearby", e["id"], f"{e['kind']} · {e['road']} · {e['km']} km from home")
    today = str(now.date())
    for r in data["routes"]:
        if "minutes" not in r:
            continue
        rid = r["id"]

        def edge(kind, text):
            emit(
                kind,
                rid + ":" + str(int(now.timestamp() // 900)),
                r["name"] + " · " + text,
                rid,
            )

        for e in r["events"]:
            kind = {"Accident": "accident", "Road closure": "closure"}.get(
                e["kind"], "disruption"
            )
            emit(
                kind,
                rid + ":" + e["id"],
                f"{r['name']} · {e['kind']} on {e['road']}",
                rid,
            )
        prior = previous.get(rid, {})
        high = r["minutes"] > r["threshold"]
        if high and not prior.get("high"):
            edge("threshold", f"{r['minutes']} min exceeds {r['threshold']} min")
        if r["level"] in LEVELS:
            rank = LEVELS.index(r["level"])
            old = prior.get("rank")
            if old is not None and rank > old and rank >= 2:
                edge("worsening", r["level"] + " traffic")
            if old and rank == 0:
                edge("normal", "Traffic back to normal")
            prior["rank"] = rank
        prior["high"] = high
        previous[rid] = prior
        if r["leave"]:
            delta = (datetime.fromisoformat(r["leave"]) - now).total_seconds()
            if -60 <= delta <= 600:
                emit(
                    "departure",
                    rid + today,
                    f"{r['name']} · Suggested departure {r['leave'][11:16]} SAST",
                    rid,
                )
    for kind in ("morning", "afternoon"):
        if now.strftime("%H:%M") == settings[kind]:
            lines = [f"{r['name']} {r['minutes']} min" for r in data["routes"] if "minutes" in r]
            lines.append(
                f"{len(data['events'])} nearby reports"
                if data["covered"]
                else "Nearby reports unavailable"
            )
            emit(kind, today, " · ".join(lines))
    return out
