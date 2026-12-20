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


def closure_snapshot(events, certain_only=False):
    """Group sections, then classify each once. Preserve the original feed for alerts."""
    by_id = {}
    by_labels = defaultdict(list)
    groups = []
    duplicates = 0
    closures = [i for i, e in enumerate(events) if e["kind"] == "Road closure"]
    for index in sorted(closures, key=lambda i: (events[i]["source"], events[i]["id"] or "")):
        event = events[index]
        key = (event["source"], event["id"])
        has_id = event["id"] not in ("", "tt", "ttNone", "za", "zaNone", None)
        if has_id and key in by_id:
            duplicates += 1
            by_id[key].append(index)
            continue
        labels = _labels(event)
        group = None
        if labels:
            group = next(
                (g for g in by_labels[labels] if all(_same_section(event, events[i]) for i in g)),
                None,
            )
        if group is None:
            group = []
            groups.append(group)
            if labels:
                by_labels[labels].append(group)
        group.append(index)
        if has_id:
            by_id[key] = group

    # Classify copies only. Provider responses may be reused from the cache.
    classified = list(events)
    levels = {"certain": 0, "probable": 0, "other": 0}
    confidence = {i: str(events[i].get("verification", "")).strip().casefold() for i in closures}
    for section_index, group in enumerate(groups):
        values = {confidence[i] for i in group}
        level = (
            "certain" if "certain" in values else "probable" if "probable" in values else "other"
        )
        levels[level] += 1
        for i in group:
            # A snapshot-local key lets the card compare both directions once.
            classified[i] = {
                **events[i],
                "section_confidence": level,
                "section_index": section_index,
            }

    summary = {
        "certain_only": certain_only,
        "counted_sections": levels["certain"] if certain_only else len(groups),
        "sections": len(groups),
        "certain_sections": levels["certain"],
        "probable_sections": levels["probable"],
        "other_sections": levels["other"],
        "reports": len(closures),
        "repeated_ids": duplicates,
        "additional_reports": len(closures) - duplicates - len(groups),
        "probable_reports": sum(v == "probable" for v in confidence.values()),
        "certain_reports": sum(v == "certain" for v in confidence.values()),
    }
    return summary, classified
