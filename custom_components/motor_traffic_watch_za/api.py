"""Authenticated snapshot and administrator-only commands."""

from homeassistant.auth.permissions.const import POLICY_READ
from homeassistant.components import websocket_api
from homeassistant.helpers import entity_registry as er

from .const import DOMAIN
from .model import point
from .near_me import GPSPending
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
                "near",
                "set_gps_refresh",
                "check_route",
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
            action not in ("read", "snapshot", "near")
            or not entity
            or not connection.user.permissions.check_entity(entity, POLICY_READ)
        ):
            connection.send_error(mid, "unauthorized", "Administrator access required")
            return
    tracker = c.cfg["near_tracker"]
    can_locate = bool(
        tracker
        and (
            connection.user.is_admin
            or connection.user.permissions.check_entity(tracker, POLICY_READ)
        )
    )
    if action in ("near", "set_gps_refresh") and not can_locate:
        connection.send_error(
            mid, "unauthorized", "Near Me is disabled or tracker access is unavailable"
        )
        return
    admin = connection.user.is_admin
    viewer = connection.user.id if admin and item.get("near_view") is True else None
    try:
        if action == "set_gps_refresh":
            c.near.set_refresh(connection.user.id, item["enabled"])
            result = {"gps_refresh": c.near.refresh_enabled(connection.user.id)}
        elif action == "near":
            radius = item.get("radius", c.cfg["near_radius"])
            if type(radius) is not int or not 1 <= radius <= 45:
                connection.send_error(mid, "invalid", "Choose a radius from 1 to 45 km.")
                return
            if viewer:
                await c.near.view_fix(viewer)
            result = await c.near.snapshot(radius)
        elif action == "check_route":
            origin = item["origin"]
            if origin not in ("home", "gps"):
                raise ValueError
            destination = point(item["destination"])
            start = (await c.near.view_fix(viewer))[0] if origin == "gps" else c.home
            trip = await c.tom.route(start, destination)
            # Only TomTom traffic sections for the chosen primary itinerary.
            # Never mix radius results or alternative routes into this list.
            result = {k: v for k, v in trip.items() if k != "alternatives"}
        elif action == "search":
            query = item["query"].strip()
            if not 2 <= len(query) <= 120:
                raise ValueError
            center = (await c.near.view_fix(viewer))[0] if item.get("origin") == "gps" else c.home
            result = await c.tom.search(query, center)
        elif action == "snapshot":
            camera = next((v for v in c.cameras if v["id"] == item["id"] and v["enabled"]), None)
            if not camera:
                raise Unavailable("Restricted or unavailable")
            result = await c.client.snapshot(camera)
        else:
            if action != "read":
                await c.edit(action, item)
            result = {**c.data, "usage": c.client.usage(), "near_enabled": can_locate}
            if admin and can_locate:
                result["gps_refresh"] = c.near.refresh_enabled(connection.user.id)
    except GPSPending as exc:
        connection.send_error(mid, "gps_pending", str(exc))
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
