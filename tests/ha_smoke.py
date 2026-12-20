"""Boot an isolated HA Core, add the entry through its actual flow and unload it."""

import asyncio
import shutil
import tempfile
import time
from copy import deepcopy
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from homeassistant import bootstrap, core, loader
from homeassistant.config_entries import ConfigEntryState

DOMAIN = "motor_traffic_watch_za"


async def run(path):
    hass = core.HomeAssistant(path)
    loader.async_setup(hass)
    hass.config.skip_pip = True
    try:
        assert await bootstrap.async_from_config_dict(
            {
                "homeassistant": {
                    "latitude": -33.92,
                    "longitude": 18.42,
                    "time_zone": "Africa/Johannesburg",
                    "country": "ZA",
                },
                "http": {"server_host": ["127.0.0.1"], "server_port": 18138},
            },
            hass,
        )
        await hass.async_start()
        flow = hass.config_entries.flow
        form = await flow.async_init(DOMAIN, context={"source": "user"})
        result = await flow.async_configure(form["flow_id"], {"incidents": "none"})
        entry = result["result"]
        await hass.async_block_till_done()
        assert entry.state is ConfigEntryState.LOADED, entry.state
        c = entry.runtime_data
        assert not c.data["covered"]
        assert len(hass.states.async_entity_ids("sensor")) >= 5
        import logging

        logging.basicConfig(level=logging.WARNING, force=True)
        await c.edit(
            "route",
            dict(
                name="Work",
                origin=None,
                destination=[-33.96, 18.55],
                start="00:00",
                end="00:00",
                days=list(range(7)),
                threshold=30,
                depart="07:00",
            ),
        )
        await hass.async_block_till_done()
        assert c.data["routes"][0]["error"] == "Missing API key"

        assert any("disruption" in e for e in hass.states.async_entity_ids("binary_sensor"))
        from unittest.mock import AsyncMock, Mock

        from homeassistant.helpers import device_registry as dr

        from custom_components.motor_traffic_watch_za.api import command
        from custom_components.motor_traffic_watch_za.device_trigger import async_get_triggers
        from custom_components.motor_traffic_watch_za.providers import parse_route

        device = next(
            d
            for d in dr.async_entries_for_config_entry(dr.async_get(hass), entry.entry_id)
            if (DOMAIN, DOMAIN) in d.identifiers
        )
        assert len(await async_get_triggers(hass, device.id)) == 10
        sent = []

        async def notify(call):
            sent.append(call.data["message"])

        hass.services.async_register("notify", "mobile_app_test", notify)
        c.cfg.update(
            history=True, quiet_start="00:00", quiet_end="00:00", notify="notify.mobile_app_test"
        )
        c.tom.route = AsyncMock(
            return_value=parse_route(
                {
                    "routes": [
                        dict(
                            summary=dict(
                                lengthInMeters=52000,
                                travelTimeInSeconds=2400,
                                historicTrafficTravelTimeInSeconds=1200,
                            ),
                            legs=[
                                dict(
                                    points=[
                                        dict(latitude=-33.92, longitude=18.42),
                                        dict(latitude=-33.96, longitude=18.55),
                                    ]
                                )
                            ],
                            sections=[
                                dict(
                                    startPointIndex=0,
                                    endPointIndex=1,
                                    sectionType="TRAFFIC",
                                    simpleCategory="ROAD_CLOSURE",
                                )
                            ],
                        )
                    ]
                }
            )
        )
        refresh_at = time.time() + 600
        c.tom.route.return_value.update(cached=True, refresh_at=refresh_at)
        await c.async_refresh()
        await c.async_refresh()
        await hass.async_block_till_done()
        assert c.data["routes"][0]["cached"]
        assert c.data["routes"][0]["refresh_at"] == refresh_at
        assert hass.states.get("sensor.motor_traffic_watch_za_work_commute").state == "40.0"
        assert (
            hass.states.get("binary_sensor.motor_traffic_watch_za_work_route_disruption").state
            == "on"
        )
        assert sum("closure" in msg for msg in sent) == 1, sent
        assert sum("exceeds" in msg for msg in sent) == 1, sent
        conn = Mock()
        conn.user.id = "test-admin"
        conn.user.is_admin = True
        msg = command._ws_schema(
            {
                "id": 5,
                "type": DOMAIN + "/card",
                "action": "trip",
                "item": {"id": c.data["routes"][0]["id"], "duration": 33, "delay": 8},
            }
        )
        await command.__wrapped__(hass, conn, msg)
        assert (
            list(conn.send_result.call_args.args[1]["stats"]["journeys"].values())[0]["lost"] == 8
        )
        conn.user.is_admin = False
        await command.__wrapped__(hass, conn, msg)
        conn.send_error.assert_called_once()
        await c.edit("delete_route", {"id": c.data["routes"][0]["id"]})
        await hass.async_block_till_done()
        assert not any("disruption" in e for e in hass.states.async_entity_ids("binary_sensor"))
        sensor = "sensor.motor_traffic_watch_za_active_road_closures"
        assert hass.states.get(sensor).state == "unavailable"
        assert c.cfg["certain_closures_only"] is False
        c.cfg["incidents"] = "tomtom"
        line = [[-33.92, 18.42], [-33.93, 18.42]]
        closure = dict(
            kind="Road closure",
            source="TomTom",
            id="tt1",
            verification="probable",
            severity="Major",
            km=0,
            road="R1",
            line=line,
            point=line[0],
            location="A to B",
            endpoints=["A", "B"],
            route_numbers=["R1"],
        )
        reverse = dict(closure, id="tt2", line=line[::-1], point=line[-1], endpoints=["B", "A"])
        c.tom.nearby = AsyncMock(return_value=[closure, reverse])
        c.client.incidents_at = c.client.success["Incidents"] = time.time()
        await c.async_refresh()
        await hass.async_block_till_done()
        state = hass.states.get(sensor)
        assert state.state == "1", state
        assert state.attributes["reports"] == 2
        assert state.attributes["additional_reports"] == 1
        assert len(c.data["events"]) == 2
        assert c.data["incidents_at"] == c.client.success["Incidents"]
        assert {e["section_index"] for e in c.data["events"]} == {0}
        assert state.attributes["probable_sections"] == 1
        c.cfg["certain_closures_only"] = True
        await c.async_refresh()
        await hass.async_block_till_done()
        state = hass.states.get(sensor)
        assert state.state == "0" and state.attributes["probable_sections"] == 1
        assert state.attributes["certain_only"] is True
        assert c.data["events"][0]["section_confidence"] == "probable"
        c.tom.nearby.return_value = [closure, dict(reverse, verification="certain")]
        await c.async_refresh()
        await hass.async_block_till_done()
        state = hass.states.get(sensor)
        assert state.state == "1" and state.attributes["probable_sections"] == 0
        c.cfg["incidents"] = "itraffic"
        c.local.nearby = AsyncMock(
            return_value=[dict(closure, source="i-TRAFFIC", verification="Agency report")]
        )
        await c.async_refresh()
        await hass.async_block_till_done()
        state = hass.states.get(sensor)
        assert state.state == "1" and state.attributes["certain_only"] is False
        c.cfg["incidents"] = "tomtom"
        c.tom.nearby.return_value = []
        await c.async_refresh()
        await hass.async_block_till_done()
        assert hass.states.get(sensor).state == "0"
        from homeassistant.helpers import entity_registry as er

        from custom_components.motor_traffic_watch_za.config_flow import schema, validate

        mobile = dr.async_get(hass).async_get_or_create(
            config_entry_id=entry.entry_id, identifiers={("mobile_app", "test-phone")}
        )
        phone = (
            er.async_get(hass)
            .async_get_or_create(
                "device_tracker",
                "mobile_app",
                "test-phone",
                suggested_object_id="test_phone",
                device_id=mobile.id,
            )
            .entity_id
        )
        inputs = schema({}, True)(
            {
                "incidents": "tomtom",
                "tomtom": "synthetic",
                "near_tracker": phone,
                "near_radius": 3,
                "near_notify": "notify.mobile_app_test",
                "near_alerts": True,
            }
        )
        assert validate(hass, inputs, {})[1] is None
        assert validate(hass, dict(inputs, near_notify=""), {})[1] == "near_settings"
        assert (
            validate(hass, dict(inputs, near_tracker="device_tracker.nonexistent"), {})[1]
            == "near_settings"
        )
        hass.states.async_set(
            phone,
            "not_home",
            {"latitude": -33.93, "longitude": 18.42, "gps_accuracy": 12, "source_type": "gps"},
        )
        c.cfg.update(
            near_tracker=phone,
            near_radius=3,
            near_alerts=True,
            near_notify="notify.mobile_app_test",
            alerts=False,
        )
        c.tom.nearby.return_value = [closure, reverse]
        await c.async_refresh()
        home_state = hass.states.get(sensor).state
        home_payload = deepcopy(c.data)
        near_msg = command._ws_schema({"id": 6, "type": DOMAIN + "/card", "action": "near"})
        conn.user.is_admin = True
        await command.__wrapped__(hass, conn, near_msg)
        near = conn.send_result.call_args.args[1]
        assert near["center"] == line[1] and near["radius"] == 3
        assert near["events"][0]["km"] == 0
        assert near["closures"]["sections"] == 1
        assert near["incidents_at"] == near["last"] == home_payload["incidents_at"]
        assert {e["section_index"] for e in near["events"]} == {0}
        for invalid in (True, "10", 0, 46, 2.5):
            await command.__wrapped__(hass, conn, dict(near_msg, item={"radius": invalid}))
            assert conn.send_error.call_args.args[1] == "invalid"
        await command.__wrapped__(hass, conn, dict(near_msg, item={"radius": 1}))
        custom = conn.send_result.call_args.args[1]
        assert custom["radius"] == 1 and custom["configured_radius"] == 3
        assert (await c.near.snapshot())["radius"] == c.cfg["near_radius"] == 3
        assert c.data == home_payload and "center" not in c.data
        n = len(sent)
        await c.near.notify()
        await c.near.notify()
        assert len(sent) == n + 1 and "your phone" in sent[-1]
        # Exercise the HA action dispatcher and registry with an isolated phone platform.
        c.cfg["near_alerts"] = False
        toggle = command._ws_schema(
            {
                "id": 9,
                "type": DOMAIN + "/card",
                "action": "set_gps_refresh",
                "item": {"enabled": True},
            }
        )
        conn.user.is_admin = False
        await command.__wrapped__(hass, conn, toggle)
        assert conn.send_error.call_args.args[1] == "unauthorized"
        assert not c.near.refresh_enabled(conn.user.id)
        conn.user.is_admin = True
        await command.__wrapped__(hass, conn, toggle)
        assert conn.send_result.call_args.args[1] == {"gps_refresh": True}
        attrs = dict(hass.states.get(phone).attributes)
        hass.states.async_set(
            phone, "not_home", attrs, force_update=True, timestamp=time.time() - 1000
        )

        async def silent_update(_hass, action, variables, context):
            assert action == dict(
                domain="mobile_app",
                device_id=mobile.id,
                type="notify",
                message="request_location_update",
            )
            hass.states.async_set(phone, "not_home", attrs)
            state = hass.states.get(phone)
            assert state.last_reported > state.last_updated

        platform = SimpleNamespace(
            ACTION_SCHEMA=dict, async_call_action_from_config=AsyncMock(side_effect=silent_update)
        )
        with (
            patch(
                "homeassistant.components.device_automation.helpers.async_get_device_automation_platform",
                return_value=platform,
            ),
            patch(
                "homeassistant.components.device_automation.action.async_get_device_automation_platform",
                return_value=platform,
            ),
        ):
            await command.__wrapped__(hass, conn, near_msg)
            assert conn.send_error.call_args.args[1] == "unavailable"
            platform.async_call_action_from_config.assert_not_awaited()
            near_msg["item"]["near_view"] = True
            await command.__wrapped__(hass, conn, near_msg)
            platform.async_call_action_from_config.assert_awaited_once()
            assert conn.send_result.call_args.args[1]["accuracy"] == 12
            assert not conn.send_result.call_args.args[1]["notifications"]
            assert len(sent) == n + 1
            hass.states.async_set(
                phone, "not_home", attrs, force_update=True, timestamp=time.time() - 1000
            )
            conn.send_error.reset_mock()
            await command.__wrapped__(hass, conn, near_msg)
            conn.send_error.assert_called_once()
            assert conn.send_error.call_args.args[1] == "gps_pending"
            hass.states.async_set(phone, "not_home", attrs)
            conn.send_result.reset_mock()
            await command.__wrapped__(hass, conn, near_msg)
            assert conn.send_result.call_args.args[1]["accuracy"] == 12
            platform.async_call_action_from_config.assert_awaited_once()
            assert len(sent) == n + 1
        check = command._ws_schema(
            {
                "id": 7,
                "type": DOMAIN + "/card",
                "action": "check_route",
                "item": {"origin": "gps", "destination": [-33.96, 18.55]},
            }
        )
        await command.__wrapped__(hass, conn, check)
        preview = conn.send_result.call_args.args[1]
        assert "alternatives" not in preview and len(preview["hazards"]) == 1
        assert preview["hazards"][0]["source"] == "TomTom Routing"
        assert preview["cached"] and preview["refresh_at"] == refresh_at
        c.tom.route.assert_awaited_with(line[1], [-33.96, 18.55])
        hass.states.async_set(phone, "unavailable")
        conn.send_error.reset_mock()
        await command.__wrapped__(hass, conn, check)
        conn.send_error.assert_called_once()
        assert conn.send_error.call_args.args[1] == "unavailable"
        check["item"]["origin"] = "home"
        await command.__wrapped__(hass, conn, check)
        c.tom.route.assert_awaited_with(c.home, [-33.96, 18.55])
        assert conn.send_result.call_args.args[1]["refresh_at"] == refresh_at
        assert c.data == home_payload and hass.states.get(sensor).state == home_state
        conn.user.is_admin = False
        conn.user.permissions.check_entity.side_effect = lambda key, _: key != phone
        conn.send_error.reset_mock()
        await command.__wrapped__(hass, conn, near_msg)
        conn.send_error.assert_called_once()
        assert conn.send_error.call_args.args[1] == "unauthorized"
        assert phone not in str(c.data)
        options = hass.config_entries.options
        form = await options.async_init(entry.entry_id)
        result = await options.async_configure(
            form["flow_id"], {"incidents": "none", "radius": 14, "certain_closures_only": True}
        )
        await hass.async_block_till_done()
        assert result["type"] == "create_entry"
        assert entry.runtime_data.data["radius"] == 14
        assert entry.data["certain_closures_only"] is True
        assert entry.runtime_data.cfg["certain_closures_only"] is True
        assert await hass.config_entries.async_unload(entry.entry_id)
        assert DOMAIN not in hass.data
        print(
            "HA config, GPS permissions, proximity alerts, Home isolation, route checks and unload passed"
        )
    finally:
        await hass.async_stop(force=True)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as path:
        shutil.copytree("custom_components", Path(path) / "custom_components")
        asyncio.run(run(path))
