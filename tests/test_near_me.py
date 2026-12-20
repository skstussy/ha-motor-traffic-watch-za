"""No live locations or network calls."""

import asyncio
from copy import deepcopy
from datetime import datetime, timedelta
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock, patch

import pytest

from custom_components.motor_traffic_watch_za import near_me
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


def test_identical_phone_report_refreshes_age_without_changing_coordinates():
    state = tracker(gps_accuracy=5)
    state.last_reported = NOW + timedelta(minutes=16)
    assert gps_fix(state, state.last_reported, 5) == (HOME, state.last_reported.timestamp(), 5)
    with pytest.raises(Unavailable, match="15 minutes"):
        gps_fix(state, state.last_reported + timedelta(minutes=16), 5)


def phone_view():
    state = tracker(gps_accuracy=5)
    state.last_updated = datetime.now(SAST) - timedelta(minutes=16)
    c = SimpleNamespace(
        cfg={**DEFAULTS, "near_tracker": "device_tracker.phone"},
        hass=Mock(),
        client=SimpleNamespace(session=Mock()),
        db={},
        save=Mock(),
    )
    c.hass.states.get.return_value = state
    view = NearMe(c)
    view.phone_device = Mock(return_value="phone-id")
    return view, state


def test_refresh_requires_selected_device_and_viewer():
    async def run():
        view, state = phone_view()
        view._request_location = AsyncMock()
        with pytest.raises(Unavailable, match="15 minutes"):
            await view.view_fix("admin")
        view.set_refresh("admin", True)
        for viewer in (None, "another-admin"):
            with pytest.raises(Unavailable, match="15 minutes"):
                await view.view_fix(viewer)
        view.phone_device.return_value = "another-phone"
        with pytest.raises(Unavailable, match="15 minutes"):
            await view.view_fix("admin")
        view.phone_device.return_value = "phone-id"
        with pytest.raises(Unavailable, match="15 minutes"):
            await view.snapshot()
        state.last_updated = datetime.now(SAST)
        assert (await view.view_fix("admin"))[0] == HOME
        state.state = "unavailable"
        with pytest.raises(Unavailable, match="unavailable"):
            await view.view_fix("admin")
        view.set_refresh("admin", False)
        assert not view.refresh_enabled("admin")
        view._request_location.assert_not_awaited()
        view.c.hass.services.async_call.assert_not_called()

    asyncio.run(run())


def test_temporary_radius_preserves_phone_accuracy_and_alert_coverage():
    async def run():
        view, state = phone_view()
        state.last_updated = datetime.now(SAST)
        state.attributes["gps_accuracy"] = 650
        view.cfg.update(near_alerts=True, near_radius=15, incidents="tomtom")
        view.c.home = [-33.6, 18.42]
        view.c.client.success = {}
        view.tom.nearby = AsyncMock(return_value=[])
        with pytest.raises(Unavailable, match="too low"):
            await view.snapshot(1)
        view.tom.nearby.assert_not_awaited()
        await view.reports(HOME, 2, 1000)
        await view.reports(HOME, 15, 1010)
        view.tom.nearby.assert_awaited_once_with(HOME, 20)
        view.c.hass.services.async_call.assert_not_called()

    asyncio.run(run())


def test_concurrent_stale_views_request_one_silent_update():
    async def run():
        view, state = phone_view()
        view.set_refresh("admin", True)

        async def dispatch(*args):
            await asyncio.sleep(0)
            state.last_updated = datetime.now(SAST)
            state.attributes["latitude"] = -33.93

        with (
            patch.object(
                near_me.device_action,
                "async_validate_action_config",
                return_value={"device_id": "phone-id"},
            ) as validate,
            patch.object(
                near_me.device_action, "async_call_action_from_config", side_effect=dispatch
            ) as send,
        ):
            fixes = await asyncio.gather(view.view_fix("admin"), view.view_fix("admin"))
            assert all(fix[0] == [-33.93, HOME[1]] for fix in fixes)
            validate.assert_awaited_once_with(
                view.c.hass,
                dict(
                    domain="mobile_app",
                    device_id="phone-id",
                    type="notify",
                    message="request_location_update",
                ),
            )
            send.assert_awaited_once()
        assert "latitude" not in str(view.c.db) and "longitude" not in str(view.c.db)

    asyncio.run(run())


def test_unanswered_request_stays_stale_and_reload_respects_cooldown():
    async def run():
        view, state = phone_view()
        view.set_refresh("admin", True)
        view._request_location = AsyncMock()
        with (
            patch.object(near_me, "GPS_WAIT", 0.01),
            pytest.raises(near_me.GPSPending, match="Waiting for GPS") as pending,
        ):
            await view.view_fix("admin")
        view._request_location.assert_awaited_once()
        reloaded = NearMe(view.c)
        reloaded.phone_device = view.phone_device
        reloaded._request_location = AsyncMock()
        with pytest.raises(near_me.GPSPending, match="limited") as after_reload:
            await reloaded.view_fix("admin")
        assert str(pending.value) == str(after_reload.value)
        reloaded._request_location.assert_not_awaited()
        state.last_updated = datetime.now(SAST)
        assert (await reloaded.view_fix("admin"))[0] == HOME

    asyncio.run(run())


def test_delayed_silent_fix_recovers_without_a_second_request():
    async def run():
        view, state = phone_view()
        view.set_refresh("admin", True)
        view._request_location = AsyncMock()
        with (
            patch.object(near_me, "datetime", wraps=datetime) as clock,
            patch.object(near_me, "GPS_WAIT", 0.01),
        ):
            sent = NOW
            state.last_updated = sent - timedelta(seconds=916)
            clock.now.return_value = sent
            for seconds in (0, 15, 120, 280):
                clock.now.return_value = sent + timedelta(seconds=seconds)
                with pytest.raises(near_me.GPSPending, match="10:00:00 SAST"):
                    await view.view_fix("admin")
            # The stationary phone's attributes and last_updated need not change.
            state.last_reported = sent + timedelta(seconds=282)
            clock.now.return_value = sent + timedelta(seconds=285)
            assert await view.view_fix("admin") == (HOME, state.last_reported.timestamp(), 5)
            view._request_location.assert_awaited_once_with("phone-id")
            view.c.hass.services.async_call.assert_not_called()

    asyncio.run(run())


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


def test_radius_changes_use_newest_complete_traffic_snapshot():
    async def run():
        near, _ = phone_view()
        c = near.c
        near.cfg.update(incidents="tomtom", radius=20, incident_interval=20)
        c.home = HOME
        c.data = dict(covered=True, incidents_at=1000, checked=1900, events=["home"])
        near.tom.nearby = AsyncMock(return_value=["phone"])
        assert await near.reports(HOME, 25, 1840) == (["phone"], 1840)
        for radius in (10, 5):
            assert await near.reports(HOME, radius, 1900) == (["phone"], 1840)
        assert c.data["events"] == ["home"]
        c.data["incidents_at"] = 1950
        assert await near.reports(HOME, 5, 1960) == (["home"], 1950)
        assert await near.reports(HOME, 25, 1960) == (["phone"], 1840)
        assert await near.reports(HOME, 5, 3040) == (["home"], 1950)
        assert near.area is None
        # Home still covers this view while waiting for the scheduled refresh.
        assert await near.reports(HOME, 5, 3150) == (["home"], 1950)
        near.tom.nearby.assert_awaited_once_with(HOME, 30)
        c.hass.services.async_call.assert_not_called()

    asyncio.run(run())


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
