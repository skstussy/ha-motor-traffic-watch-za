"""Authenticated snapshot and administrator-only commands."""

from homeassistant.auth.permissions.const import POLICY_READ
from homeassistant.components import websocket_api
from homeassistant.helpers import entity_registry as er

from .const import DOMAIN
from .providers import Unavailable

try:
    import probatio as vol
except ImportError:
    import voluptuous as vol


def register(hass):
    websocket_api.async_register_command(hass, command)


@websocket_api.websocket_command(
    {
        vol.Required("type"): DOMAIN + "/card",
        vol.Required("action"): vol.In(
            [
                "read",
                "search",
                "snapshot",
                "route",
                "road",
                "delete_route",
                "trip",
                "delete_road",
                "camera",
            ]
        ),
        vol.Optional("item", default={}): dict,
    }
)
@websocket_api.async_response
async def command(hass, connection, msg):
    mid = msg["id"]
    c = hass.data.get(DOMAIN)
    if not c:
        connection.send_error(mid, "offline", "Integration unavailable")
        return
    action = msg["action"]
    item = msg["item"]
    if not connection.user.is_admin:
        entity = er.async_get(hass).async_get_entity_id(
            "sensor", DOMAIN, DOMAIN + "_availability"
        )
        if (
            action not in ("read", "snapshot")
            or not entity
            or not connection.user.permissions.check_entity(entity, POLICY_READ)
        ):
            connection.send_error(mid, "unauthorized", "Administrator access required")
            return
    try:
        if action == "search":
            query = item["query"].strip()
            if not 2 <= len(query) <= 120:
                raise ValueError
            result = await c.tom.search(query, c.home)
        elif action == "snapshot":
            camera = next((v for v in c.cameras if v["id"] == item["id"] and v["enabled"]), None)
            if not camera:
                raise Unavailable("Restricted or unavailable")
            result = await c.client.snapshot(camera)
        else:
            if action != "read":
                await c.edit(action, item)
            result = {**c.data, "usage": c.client.usage()}
    except Unavailable as exc:
        connection.send_error(mid, "unavailable", str(exc))
    except (ValueError, TypeError, KeyError, AttributeError, OverflowError):
        connection.send_error(
            mid,
            "invalid",
            "Check name, schedule, coordinates, saved item and 12-item limit",
        )
    else:
        connection.send_result(mid, result)
