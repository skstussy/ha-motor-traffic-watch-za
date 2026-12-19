"""UI device automations over the same event stream as Companion alerts."""

from homeassistant.components.device_automation import DEVICE_TRIGGER_BASE_SCHEMA
from homeassistant.components.homeassistant.triggers import event
from homeassistant.helpers import device_registry as dr

from .const import DOMAIN, TRIGGERS

try:
    import probatio as vol
except ImportError:
    import voluptuous as vol

TRIGGER_SCHEMA = DEVICE_TRIGGER_BASE_SCHEMA.extend({vol.Required("type"): vol.In(TRIGGERS)})


async def async_get_triggers(hass, device_id):
    device = dr.async_get(hass).async_get(device_id)
    if not device or (DOMAIN, DOMAIN) not in device.identifiers:
        return []
    return [
        dict(platform="device", domain=DOMAIN, device_id=device_id, type=kind)
        for kind in TRIGGERS
    ]


async def async_attach_trigger(hass, config, action, trigger_info):
    validated = event.TRIGGER_SCHEMA(
        {
            "platform": "event",
            "event_type": DOMAIN + "_alert",
            "event_data": {"type": config["type"]},
        }
    )
    return await event.async_attach_trigger(
        hass, validated, action, trigger_info, platform_type="device"
    )
