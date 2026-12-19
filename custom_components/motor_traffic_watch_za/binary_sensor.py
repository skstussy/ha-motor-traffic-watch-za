"""Disruption is unknown without sufficient route and incident evidence."""

from homeassistant.components.binary_sensor import BinarySensorEntity

from .sensor import BINARY, Base, setup_dynamic


class Disruption(Base, BinarySensorEntity):
    _attr_device_class = "problem"

    @property
    def is_on(self):
        return self.row.get("disruption")


async def async_setup_entry(hass, entry, async_add_entities):
    setup_dynamic(
        hass,
        entry,
        async_add_entities,
        Disruption,
        [("routes", BINARY)],
        "binary_sensor",
    )
