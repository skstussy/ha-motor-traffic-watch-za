"""Count affected road sections without discarding directional reports."""

from collections import defaultdict

from .model import distance, nearest

# Opposing carriageways need not share the same centreline. Never group by road
# name, distance from home or proximity alone.
MAX_SEPARATION_KM = 0.12


def _labels(report):
    if report["source"] != "TomTom":
        return None
    names = tuple(
        sorted(" ".join(label.casefold().split()) for label in report.get("endpoints", ()))
    )
    if len(names) != 2 or not names[0] or names[0] == names[1]:
        return None
    return names


def _same_section(a, b):
    if len(a.get("line", ())) < 2 or len(b.get("line", ())) < 2:
        return False
    if (
        a.get("route_numbers")
        and b.get("route_numbers")
        and not set(a["route_numbers"]).intersection(b["route_numbers"])
    ):
        return False
    x, y = a["line"], b["line"]
    if not any(
        distance(x[0], start) <= MAX_SEPARATION_KM and distance(x[-1], end) <= MAX_SEPARATION_KM
        for start, end in ((y[0], y[-1]), (y[-1], y[0]))
    ):
        return False
    # Reject paths which share junctions but diverge between them. Sample at
    # most seven interior vertices per direction for long paths.
    for source, target in ((x, y), (y, x)):
        stride = max(1, (len(source) + 6) // 8)
        if any(nearest(p, target) > MAX_SEPARATION_KM for p in source[stride:-1:stride]):
            return False
    return True


def summarize_closures(events):
    """Return counts for this poll only. Do not modify cached provider data."""
    by_id = set()
    by_labels = defaultdict(list)
    sections = 0
    duplicates = 0
    closures = [e for e in events if e["kind"] == "Road closure"]
    reports = len(closures)
    for event in sorted(closures, key=lambda e: (e["source"], e["id"] or "")):
        key = (event["source"], event["id"])
        if event["id"] not in ("", "tt", "ttNone", "za", "zaNone", None):
            if key in by_id:
                duplicates += 1
                continue
            by_id.add(key)
        labels = _labels(event)
        if labels:
            for group in by_labels[labels]:
                if all(_same_section(event, other) for other in group):
                    group.append(event)
                    break
            else:
                group = [event]
                by_labels[labels].append(group)
                sections += 1
        else:
            sections += 1
    return {
        "sections": sections,
        "reports": reports,
        "repeated_ids": duplicates,
        "additional_reports": reports - duplicates - sections,
        "probable_reports": sum(e.get("verification") == "probable" for e in closures),
        "certain_reports": sum(e.get("verification") == "certain" for e in closures),
    }
