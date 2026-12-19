"""Motor Traffic Watch ZA."""

from pathlib import Path

from homeassistant.helpers import config_validation as cv

from .const import DOMAIN, VERSION

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

PLATFORMS = ["sensor", "binary_sensor"]


async def async_setup(hass, config):
    from homeassistant.components.frontend import add_extra_js_url
    from homeassistant.components.http import StaticPathConfig

    from .api import register

    url = "/motor-traffic-watch-za"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(url, str(Path(__file__).parent / "www"), False)]
    )
    add_extra_js_url(hass, f"{url}/motor-traffic-watch-za.js?v={VERSION}")
    register(hass)
    return True


async def async_setup_entry(hass, entry):
    from homeassistant.helpers.event import async_track_utc_time_change
    from homeassistant.helpers.storage import Store

    from .coordinator import TrafficCoordinator

    store = Store(hass, 1, DOMAIN + "." + entry.entry_id, private=True)
    coordinator = TrafficCoordinator(hass, entry, store, await store.async_load() or {})
    entry.runtime_data = coordinator
    await coordinator.async_config_entry_first_refresh()
    hass.data[DOMAIN] = coordinator
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    async def tick(now):
        await coordinator.async_refresh()
        if coordinator.cfg["near_alerts"]:
            await coordinator.near.notify()

    entry.async_on_unload(async_track_utc_time_change(hass, tick, second=0))
    entry.async_on_unload(entry.add_update_listener(_reload))
    return True


async def _reload(hass, entry):
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass, entry):
    if await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        hass.data.pop(DOMAIN, None)
        coordinator = entry.runtime_data
        await coordinator.store.async_save(coordinator.db)
        return True
    return False


async def async_remove_entry(hass, entry):
    from homeassistant.helpers.storage import Store

    await Store(hass, 1, DOMAIN + "." + entry.entry_id).async_remove()
