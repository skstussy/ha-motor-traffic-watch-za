"""Synthetic closure data exercises the same path as a provider refresh."""

from copy import deepcopy

import pytest

from custom_components.motor_traffic_watch_za.closures import closure_snapshot
from custom_components.motor_traffic_watch_za.providers import tomtom_events

A = [-33.92, 18.42]
B = [-33.93, 18.42]


def report(key="1", reverse=False, offset=0):
    line = [[lat, lon + offset] for lat, lon in [A, B]]
    properties = {
        "id": key,
        "iconCategory": 8,
        "events": [{"description": "Closed"}],
        "from": "South" if reverse else "North",
        "to": " NORTH " if reverse else "South",
        "roadNumbers": ["R1"],
        "probabilityOfOccurrence": "certain" if reverse else "probable",
    }
    coords = [p[::-1] for p in (line[::-1] if reverse else line)]
    item = {"properties": properties, "geometry": {"coordinates": coords}}
    return tomtom_events({"incidents": [item]}, A, 20)[0]


def summarize_closures(events):
    return closure_snapshot(events)[0]


def test_count_directions_once_without_changing_reports():
    events = [
        report(),
        report("2", True, 0.0002),
        report(),
        dict(report("3"), kind="Lane closure"),
    ]
    saved = deepcopy(events)
    expected = {
        "sections": 1,
        "counted_sections": 1,
        "certain_sections": 1,
        "probable_sections": 0,
        "other_sections": 0,
        "certain_only": False,
        "reports": 3,
        "repeated_ids": 1,
        "additional_reports": 1,
        "certain_reports": 1,
        "probable_reports": 2,
    }
    assert summarize_closures(events) == expected
    assert summarize_closures(events[::-1]) == expected
    assert events == saved


@pytest.mark.parametrize(
    "change",
    [
        dict(endpoints=["North", "West"]),
        dict(endpoints=["North", ""]),
        dict(route_numbers=["N2"]),
        dict(line=[A, [-33.925, 18.43], B]),
        dict(line=[A]),
        dict(line=[A, [-33.94, 18.42]]),
        dict(source="i-TRAFFIC", id="tt1"),
    ],
)
def test_keep_distinct_or_ambiguous_reports(change):
    assert summarize_closures([report(), dict(report("2"), **change)])["sections"] == 2


def test_dont_chain_nearby_parallel_segments():
    events = [report(str(i), offset=i * 0.001) for i in range(3)]
    assert summarize_closures(events)["sections"] == 2
    assert summarize_closures(events[::-1])["sections"] == 2


def test_certain_only_separates_sections_without_losing_reports():
    events = [
        report("1"),
        report("2", True),
        report("3", offset=0.01),
        report("4", offset=0.01),
        dict(report("5", offset=0.02), verification="Unverified"),
        dict(report("6"), kind="Lane closure"),
    ]
    saved = deepcopy(events)
    summary, classified = closure_snapshot(events, True)
    assert summary["certain_only"] is True
    assert summary["counted_sections"] == summary["certain_sections"] == 1
    assert summary["probable_sections"] == 1
    assert summary["other_sections"] == 1
    assert summary["sections"] == 3
    assert summary["probable_reports"] == 3
    assert [e.get("section_confidence") for e in classified] == [
        "certain",
        "certain",
        "probable",
        "probable",
        "other",
        None,
    ]
    assert classified[0]["verification"] == "probable"
    assert classified[0]["section_index"] == classified[1]["section_index"]
    assert classified[0]["section_index"] != classified[2]["section_index"]
    assert "section_index" not in classified[-1]
    assert events == saved
    assert closure_snapshot(events)[0]["counted_sections"] == 3
    assert closure_snapshot(events[::-1], True)[0] == summary


def test_probable_only_and_unknown_never_count_as_certain():
    summary, _ = closure_snapshot(
        [report(), dict(report("2", offset=0.01), verification=None)], True
    )
    assert summary["counted_sections"] == 0
    assert summary["probable_sections"] == summary["other_sections"] == 1


def test_repeated_id_uses_strongest_classification():
    events = [report(), dict(report(), verification="Certain")]
    for order in (events, events[::-1]):
        summary, _ = closure_snapshot(order, True)
        assert summary["counted_sections"] == summary["repeated_ids"] == 1
        assert summary["probable_sections"] == 0


def test_point_only_provider_and_empty_feed():
    local = {"source": "i-TRAFFIC", "id": "za1", "kind": "Road closure"}
    assert summarize_closures([local, local, dict(local, id="za2")])["sections"] == 2
    assert summarize_closures([dict(local, id="zaNone")] * 2)["sections"] == 2
    assert all(value == 0 for value in summarize_closures([]).values())
