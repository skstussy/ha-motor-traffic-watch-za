"""No live locations or network calls."""

import asyncio
from copy import deepcopy
from datetime import datetime, timedelta
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock

import pytest

from custom_components.motor_traffic_watch_za.const import DEFAULTS
from custom_components.motor_traffic_watch_za.model import SAST
from custom_components.motor_traffic_watch_za.near_me import NearMe, gps_fix, select_events
from custom_components.motor_traffic_watch_za.providers import (
    Client,
    ITraffic,
    Unavailable,
)

HOME = [-33.92, 18.42]
NOW = datetime(2026, 12, 10, 10, 0, tzinfo=SAST)


def tracker(**attrs):
    return SimpleNamespace(
        attributes=dict(latitude=HOME[0], longitude=HOME[1], **attrs),
        state="not_home",
        last_updated=NOW,
    )


def test_location_quality():
    assert gps_fix(tracker(gps_accuracy=15), NOW, 3)[0] == HOME
    for state in [
        None,
        tracker(gps_accuracy=999),
        tracker(source_type="router"),
        tracker(gps_accuracy=-2),
    ]:
        with pytest.raises(Unavailable):
            gps_fix(state, NOW, 1)
    for invalid in [{"latitude": None}, {"longitude": float("nan")}, {"latitude": -50}, {}]:
        state = tracker()
        state.attributes = invalid
        with pytest.raises(Unavailable):
            gps_fix(state, NOW, 5)
    with pytest.raises(Unavailable, match="15 minutes"):
        gps_fix(tracker(), NOW + timedelta(minutes=16), 3)


def test_nearest_segment_crossing_radius_and_order():
    line = [[-33.92, 18.3], [-33.92, 18.55]]
    reports = [
        dict(id=str(i), kind="Accident", line=pts, point=pts[0], km=6.8)
        for i, pts in enumerate([[[-33.93, 18.42]], line, [[-33.99, 18.42]]])
    ]
    before = deepcopy(reports)
    counts, events = select_events(reports, HOME, 2, False)
    assert counts["sections"] == 0 and [e["km"] for e in events] == [0, 1.1]
    assert events[0]["point"] == pytest.approx(HOME)
    assert reports == before


def test_phone_area_reuse_movement_and_home_budget():
    async def run():
        cfg = {**DEFAULTS, "tomtom": "test", "incidents_limit": 1}
        c = SimpleNamespace(
            cfg=cfg,
            db={},
            save=Mock(),
            client=SimpleNamespace(session=Mock(), success={}),
            home=HOME,
            data={"covered": True, "checked": 9, "events": []},
        )
        near = NearMe(c)
        assert await near.reports(HOME, 5, 1000) == ([], 9)
        away = [-33.6, 18.42]
        with pytest.raises(Unavailable, match="reserved for Home"):
            await near.reports(away, 5, 1000)
        c.client.session.get.assert_not_called()
        near.tom.nearby = AsyncMock(return_value=[])
        assert await near.reports(away, 5, 1100) == ([], 1100)
        await near.reports([-33.61, 18.42], 5, 1150)
        with pytest.raises(Unavailable, match="Outside"):
            await near.reports([-33.5, 18.42], 5, 1200)
        near.tom.nearby.assert_awaited_once()
        await near.reports([-33.5, 18.42], 5, 1450)
        assert near.tom.nearby.await_count == 2
        assert "center" not in c.db and "center" not in c.data
        assert c.home == HOME

    asyncio.run(run())


def test_agency_cached_feed_has_distinct_centres():
    async def run():
        client = Client(Mock(), {**DEFAULTS, "itraffic": "test"}, {}, Mock())
        other = [-33.72, 18.42]
        rows = [
            {"ID": i, "Latitude": p[0], "Longitude": p[1], "Description": "protest"}
            for i, p in enumerate([HOME, other])
        ]
        cache = []

        async def read(api, url, params, ttl, parse):
            if not cache:
                cache.extend(parse(rows))
            return cache

        client.read = read
        agency = ITraffic(client)
        assert [r["id"] for r in await agency.nearby(HOME, 3)] == ["za0"]
        assert [r["id"] for r in await agency.nearby(other, 3)] == ["za1"]
        assert len(cache) == 2

    asyncio.run(run())


def test_quiet_hours_and_disabled_notifications():
    async def run():
        c = SimpleNamespace(
            cfg={
                **DEFAULTS,
                "near_tracker": "device_tracker.phone",
                "near_notify": "notify.mobile_app_test",
            },
            db={},
            client=SimpleNamespace(session=Mock()),
            save=Mock(),
        )
        near = NearMe(c)
        near.snapshot = AsyncMock()
        await near.notify()
        near.snapshot.assert_not_awaited()
        now = datetime.now(SAST)
        c.cfg.update(
            near_alerts=True,
            quiet_start=(now - timedelta(hours=1)).strftime("%H:%M"),
            quiet_end=(now + timedelta(hours=1)).strftime("%H:%M"),
        )
        await near.notify()
        near.snapshot.assert_not_awaited()

    asyncio.run(run())
