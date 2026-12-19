"""Native setup and settings. Never send existing credentials back to the form."""

import re

from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import selector

from .const import DEFAULTS, DOMAIN, NAME
from .model import clock, point

try:
    import probatio as vol
except ImportError:
    import voluptuous as vol


def schema(values, options=False):
    keys = {
        vol.Optional(k): selector.TextSelector(
            selector.TextSelectorConfig(type=selector.TextSelectorType.PASSWORD)
        )
        for k in ("tomtom", "itraffic")
    }
    for k, v in {"authorized": False, **DEFAULTS}.items():
        key = vol.Required(k, default=values.get(k, v))
        if k == "incidents":
            keys[key] = vol.In(["tomtom", "itraffic", "none"])
        elif k == "near_tracker":
            suggestion = {"suggested_value": values[k]} if values.get(k) else {}
            keys[vol.Optional(k, description=suggestion)] = selector.EntitySelector(
                selector.EntitySelectorConfig(
                    filter={"domain": "device_tracker", "integration": "mobile_app"}
                )
            )
        elif k in ("notify", "near_notify"):
            keys[vol.Optional(k, description={"suggested_value": values.get(k, "")})] = str
        elif type(v) is int:
            low, high = (
                (1, 45)
                if k in ("radius", "near_radius")
                else (0, 1000000)
                if k.endswith("_limit")
                else (1, 180)
            )
            keys[key] = vol.All(vol.Coerce(int), vol.Range(min=low, max=high))
        else:
            keys[key] = type(v)
    if options:
        for key in ("remove_tt", "remove_za"):
            keys[vol.Optional(key, default=False)] = bool
    return vol.Schema(keys)


def validate(hass, submitted, old):
    data = {**DEFAULTS, **submitted}
    for k, flag in [("tomtom", "remove_tt"), ("itraffic", "remove_za")]:
        data[k] = "" if data.pop(flag, False) else data.get(k, "").strip() or old.get(k, "")
    try:
        point([hass.config.latitude, hass.config.longitude])
    except (ValueError, TypeError):
        return data, "location"
    if data["incidents"] == "tomtom" and not data["tomtom"]:
        return data, "missing"
    if (data["incidents"] == "itraffic" or data["cameras"]) and not (
        data["itraffic"] and data.get("authorized")
    ):
        return data, "permission"
    try:
        for k in ("quiet_start", "quiet_end", "morning", "afternoon"):
            clock(data[k])
    except ValueError:
        return data, "invalid"
    data["near_notify"] = data["near_notify"].strip()
    tracker = data["near_tracker"]
    record = er.async_get(hass).async_get(tracker) if tracker else None
    if tracker and (
        not tracker.startswith("device_tracker.")
        or record is None
        or record.platform != "mobile_app"
        or data["incidents"] == "none"
    ):
        return data, "near_settings"
    if data["near_alerts"] and not (tracker and data["near_notify"]):
        return data, "near_settings"
    if data["near_notify"] and not re.fullmatch(
        r"notify\.mobile_app_[a-z0-9_]+", data["near_notify"]
    ):
        return data, "near_settings"
    data["notify"] = data["notify"].strip()
    if data["notify"] and not re.fullmatch(r"notify\.mobile_app_[a-z0-9_]+", data["notify"]):
        return data, "invalid"
    return data, None


class TrafficFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        errors = {}
        if user_input is not None:
            data, error = validate(self.hass, user_input, {})
            if not error:
                await self.async_set_unique_id(DOMAIN)
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title=NAME, data=data)
            errors["base"] = error
        return self.async_show_form(
            step_id="user", data_schema=schema(user_input or {}), errors=errors
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return Options()


class Options(config_entries.OptionsFlow):
    async def async_step_init(self, user_input=None):
        old = self.config_entry.data
        errors = {}
        if user_input is not None:
            data, error = validate(self.hass, user_input, old)
            if not error:
                self.hass.config_entries.async_update_entry(self.config_entry, data=data)
                return self.async_create_entry(title="", data={})
            errors["base"] = error
        return self.async_show_form(
            step_id="init", data_schema=schema(user_input or old, True), errors=errors
        )
