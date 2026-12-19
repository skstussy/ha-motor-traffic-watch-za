"""Boot an isolated HA Core, add the entry through its actual flow and unload it."""

import asyncio
import shutil
import tempfile
from pathlib import Path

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
        await c.async_refresh()
        await c.async_refresh()
        await hass.async_block_till_done()
        assert hass.states.get("sensor.motor_traffic_watch_za_work_commute").state == "40.0"
        assert (
            hass.states.get("binary_sensor.motor_traffic_watch_za_work_route_disruption").state
            == "on"
        )
        assert sum("closure" in msg for msg in sent) == 1, sent
        assert sum("exceeds" in msg for msg in sent) == 1, sent
        conn = Mock()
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
        await c.async_refresh()
        await hass.async_block_till_done()
        state = hass.states.get(sensor)
        assert state.state == "1", state
        assert state.attributes["reports"] == 2
        assert state.attributes["additional_reports"] == 1
        assert len(c.data["events"]) == 2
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
        print("HA config flow, entities, closure counts, route lifecycle and unload passed")
    finally:
        await hass.async_stop(force=True)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as path:
        shutil.copytree("custom_components", Path(path) / "custom_components")
        asyncio.run(run(path))
