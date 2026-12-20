"""Traffic Watch configuration shared by HA and the transport layer."""

DOMAIN = "motor_traffic_watch_za"
NAME = "Motor Traffic Watch ZA"
VERSION = "1.2.3"
DEFAULTS = dict(
    incidents="tomtom",
    certain_closures_only=False,
    radius=20,
    near_tracker="",
    near_radius=5,
    near_alerts=False,
    near_notify="",
    interval=10,
    incident_interval=20,
    cameras=False,
    history=False,
    notify="",
    quiet_start="21:00",
    quiet_end="06:00",
    morning="06:30",
    afternoon="16:00",
    alerts=True,
    routing_limit=19000,
    flow_limit=19000,
    incidents_limit=2400,
    search_limit=2400,
)
TRIGGERS = (
    "accident",
    "closure",
    "threshold",
    "worsening",
    "normal",
    "departure",
    "morning",
    "afternoon",
    "nearby",
    "disruption",
)
