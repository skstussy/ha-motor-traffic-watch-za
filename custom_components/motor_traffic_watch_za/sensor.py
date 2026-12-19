"""Shared device, dynamic route and road sensors."""

from datetime import UTC, datetime

from homeassistant.components.sensor import SensorEntity
from homeassistant.core import callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN, NAME

GENERAL = {
    "availability": ("Provider availability", None, "cloud-check"),
    "last": ("Last successful update", None, "clock-check"),
    "accidents": ("Nearby accidents", None, "car-emergency"),
    "closures": ("Active road closures", None, "road-variant"),
    "nearest": ("Nearest road incident", "km", "map-marker-alert"),
}
ROUTE = {
    "minutes": ("Commute", "min", "car-clock"),
    "normal": ("Normal commute", "min", "clock-outline"),
    "delay": ("Extra delay", "min", "timer-alert"),
    "arrival": ("Estimated arrival", None, "flag-checkered"),
    "leave": ("Recommended departure", None, "car-arrow-right"),
    "level": ("Congestion", None, "traffic-light"),
}
ROAD = {
    "status": ("Road status", None, "highway"),
    "speed": ("Sample speed", "km/h", "speedometer"),
}
BINARY = {"disruption": ("Route disruption", None, "alert-circle")}


class Base(CoordinatorEntity):
    _attr_has_entity_name = True
    _attr_device_info = {
        "identifiers": {(DOMAIN, DOMAIN)},
        "name": NAME,
        "manufacturer": NAME,
        "model": "Road monitor",
    }

    def __init__(self, c, group, key, field, definition):
        super().__init__(c)
        self._collection = group
        self.key = key
        self.field = field
        self._attr_unique_id = DOMAIN + "_" + (key + "_" if key else "") + field
        label, unit, icon = definition
        self.label = label
        self._attr_icon = "mdi:" + icon
        if unit:
            self._attr_native_unit_of_measurement = unit
        if field in ("last", "arrival", "leave"):
            self._attr_device_class = "timestamp"

    @property
    def row(self):
        d = self.coordinator.data
        return (
            next((v for v in d[self._collection] if v["id"] == self.key), {})
            if self._collection
            else d
        )

    @property
    def name(self):
        return f"{self.row.get('name', '')} {self.label}".strip()

    @property
    def available(self):
        return (
            super().available
            and bool(self.row)
            and not self.row.get("error")
            and (self.field not in ("nearest", "accidents", "closures") or self.row["covered"])
        )


class Monitor(Base, SensorEntity):
    @property
    def native_value(self):
        row = self.row
        field = self.field
        value = row.get(field)
        if field == "availability":
            states = {v["status"] for v in row["usage"]}
            if row["errors"] or states - {"Idle", "Available"}:
                return "Degraded" if "Available" in states else "Unavailable"
            return "Available" if "Available" in states else "Idle"
        if field == "last":
            return datetime.fromtimestamp(value, UTC) if value else None
        if field in ("arrival", "leave"):
            return datetime.fromisoformat(value) if value else None
        if field == "closures":
            return row["closures"]["counted_sections"] if row["closures"] else None
        if field == "accidents":
            return sum(e["kind"] == "Accident" for e in row["events"])
        if field == "nearest":
            return row["events"][0]["km"] if row["events"] else None
        return value

    @property
    def extra_state_attributes(self):
        if self.field == "closures":
            summary = self.row["closures"]
            return (
                {**summary, "radius_km": self.row["radius"], "provider": self.row["provider"]}
                if summary
                else None
            )
        if self.field == "nearest" and self.row["events"]:
            e = self.row["events"][0]
            return {k: e[k] for k in ("kind", "source", "road", "severity")}
        return None


def setup_dynamic(hass, entry, add, cls, groups, platform):
    c = entry.runtime_data
    tracked = {}

    @callback
    def sync():
        wanted = {}
        for group, definitions in groups:
            for row in c.data[group]:
                for field, spec in definitions.items():
                    wanted[(row["id"], field)] = (group, spec)
        new = []
        for k, (group, spec) in wanted.items():
            if k not in tracked:
                tracked[k] = cls(c, group, *k, spec)
                new.append(tracked[k])
        if new:
            add(new)
        for k in list(tracked):
            if k not in wanted:
                entity = tracked.pop(k)
                registry = er.async_get(hass)
                entity_id = registry.async_get_entity_id(platform, DOMAIN, entity.unique_id)
                if entity_id:
                    registry.async_remove(entity_id)

    sync()
    entry.async_on_unload(c.async_add_listener(sync))


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities(
        [Monitor(entry.runtime_data, None, None, k, v) for k, v in GENERAL.items()]
    )
    setup_dynamic(
        hass,
        entry,
        async_add_entities,
        Monitor,
        [("routes", ROUTE), ("roads", ROAD)],
        "sensor",
    )
