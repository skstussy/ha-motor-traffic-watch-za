"""Offline contract tests using fabricated, non-live API responses."""

import asyncio
import json
from datetime import datetime, timedelta
from unittest.mock import Mock

import pytest

from custom_components.motor_traffic_watch_za import model as m
from custom_components.motor_traffic_watch_za import providers as p
from custom_components.motor_traffic_watch_za.const import DEFAULTS

HOME = [-26.2, 28.04]
NOW = datetime(2026, 12, 7, 6, 30, tzinfo=m.SAST)
ROUTE = dict(
    id="a",
    name="Work",
    start="06:00",
    end="09:00",
    depart="06:45",
    origin=None,
    destination=[-26.24, 28.04],
    threshold=25,
    days=[0],
)
EVENT = dict(id="e", kind="Accident", road="N 1", location="North", km=1.2)


@pytest.mark.parametrize(
    ("text", "kind"),
    [
        ("collision", "Accident"),
        ("road closed", "Road closure"),
        ("lane closed", "Lane closure"),
        ("roadwork", "Roadworks"),
        ("vehicle breakdown", "Broken-down vehicle"),
        ("heavy traffic", "Congestion"),
        ("flooding", "Flood"),
        ("potholes", "Pothole"),
        ("traffic lights", "Traffic light failure"),
        ("fallen tree", "Fallen tree"),
        ("debris", "Debris"),
        ("community protest", "Protest"),
        ("fog", "Weather"),
        ("unclassified", "Other hazard"),
    ],
)
def test_category(text, kind):
    assert m.category(text) == kind


def test_geography():
    assert m.distance(HOME, [-26.21, 28.04]) == pytest.approx(1.112, abs=0.01)
    assert m.nearest([-26.22, 28.04], [HOME, ROUTE["destination"]]) < 0.01
    assert m.road_match("N1", EVENT)
    assert not m.road_match("N1", {**EVENT, "road": "N12"})
    for pnt in [
        [-33.9, 18.4],
        [-32.97, 27.87],
        [-28.7, 24.7],
        [-26.2, 28],
        [-23.9, 29.4],
        [-29.8, 31],
        [-29.1, 26.2],
        [-25.4, 30.9],
        [-25.8, 25.6],
    ]:
        assert m.point(pnt) == pnt


def test_schedule():
    assert m.active(NOW, ROUTE)
    assert not m.active(NOW + timedelta(days=1), ROUTE)
    overnight = {**ROUTE, "start": "22:00", "end": "07:00"}
    assert not m.active(NOW, overnight)
    assert m.active(NOW + timedelta(days=1), overnight)
    assert m.window(NOW, "21:00", "07:00")
    assert not m.window(NOW, "06:00", "06:00")
    assert m.departure(NOW, ROUTE, 7)[11:16] == "06:38"
    assert m.departure(NOW, ROUTE, None) is None
    assert m.validate_item(ROUTE, True)["threshold"] == 25
    for bad in [
        dict(days=[]),
        dict(depart="24:00"),
        dict(destination=None),
        dict(destination=[0, 0]),
    ]:
        with pytest.raises(ValueError):
            m.validate_item({**ROUTE, **bad}, True)


def test_alerts_and_history():
    db = {}
    row = {
        **ROUTE,
        "level": "Moderate",
        "minutes": 30,
        "delay": 9,
        "at": NOW.timestamp(),
        "events": [EVENT],
        "leave": m.departure(NOW, ROUTE, 9),
    }
    data = dict(routes=[row], events=[EVENT], covered=True)
    result = m.alerts(db, NOW, DEFAULTS, data)
    assert {a["type"] for a in result} == {
        "accident",
        "nearby",
        "threshold",
        "morning",
        "departure",
    }
    assert not m.alerts(json.loads(json.dumps(db)), NOW, DEFAULTS, data)
    row["level"] = "Heavy"
    assert m.alerts(db, NOW, DEFAULTS, data)[0]["type"] == "worsening"
    row["level"] = "Free flow"
    assert m.alerts(db, NOW, DEFAULTS, data)[0]["type"] == "normal"
    for _ in range(2):
        m.record(db, NOW, [row], [EVENT])
    stats = m.statistics(db, NOW)
    assert stats["routes"]["a"]["lost"] == 9 and stats["roads"]["N 1"] == 1
    assert stats["routes"]["a"]["best"] == "06"
    assert not m.statistics(db, NOW + timedelta(days=29))["routes"]


def test_route_response():
    s = dict(
        lengthInMeters=18000,
        travelTimeInSeconds=1800,
        trafficDelayInSeconds=900,
        historicTrafficTravelTimeInSeconds=1200,
        noTrafficTravelTimeInSeconds=900,
    )
    v = dict(
        summary=s,
        legs=[
            dict(points=[dict(latitude=x, longitude=y) for x, y in [HOME, ROUTE["destination"]]])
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
    trip = p.parse_route({"routes": [v, v]})
    assert trip["delay"] == 10 and trip["normal"] == 20 and trip["level"] == "Severe"
    assert trip["hazards"][0]["kind"] == "Road closure"
    assert trip["traffic_delay"] == 15
    assert trip["hazards"][0]["start_km"] == 0
    assert trip["hazards"][0]["end_km"] > 0
    assert len(trip["alternatives"]) == 1
    del s["historicTrafficTravelTimeInSeconds"], s["noTrafficTravelTimeInSeconds"]
    assert p.parse_route({"routes": [v]})["level"] == "Unknown"


def test_multiple_sections_follow_geometry_and_keep_provider_total():
    # The first two starts round to the same distance on a short stretch.
    points = [dict(latitude=-26.2, longitude=28.04 + i * 0.0001) for i in range(7)]
    route = dict(
        summary=dict(lengthInMeters=60, travelTimeInSeconds=360, trafficDelayInSeconds=300),
        legs=[dict(points=points)],
        sections=[
            dict(
                sectionType="TRAFFIC",
                startPointIndex=i,
                endPointIndex=i + 1,
                simpleCategory=kind,
                delayInSeconds=seconds,
            )
            for i, kind, seconds in [(4, "JAM", 73), (2, "ROAD_WORK", 125), (0, "JAM", 102)]
        ]
        + [dict(sectionType="TOLL_ROAD", startPointIndex=1, endPointIndex=5)],
    )
    trip = p.parse_route({"routes": [route]})
    assert [(h["kind"], h["delay"]) for h in trip["hazards"]] == [
        ("Congestion", 1.7),
        ("Roadworks", 2.1),
        ("Congestion", 1.2),
    ]
    for i, hazard in enumerate(trip["hazards"]):
        assert hazard["line"] == trip["line"][2 * i : 2 * i + 2]
        assert hazard["point"] == hazard["line"][0]
    assert trip["traffic_delay"] == 5
    for section in route["sections"][:3]:
        section["delayInSeconds"] = 100
    trip = p.parse_route({"routes": [route]})
    assert [h["delay"] for h in trip["hazards"]] == [1.7, 1.7, 1.7]
    assert trip["traffic_delay"] == 5


def test_incidents_and_flow():
    data = dict(
        incidents=[
            dict(
                geometry=dict(coordinates=[[28.04, -26.21], [28.04, -26.22]]),
                properties=dict(id="123", iconCategory=8, delay=90),
            )
        ]
    )
    assert not p.tomtom_events(data, HOME, 1)
    report = p.tomtom_events(data, HOME, 3)[0]
    assert report["delay"] == 1.5 and report["kind"] == "Road closure"
    v = dict(
        currentSpeed=60,
        freeFlowSpeed=100,
        coordinates=dict(coordinate=[dict(latitude=-26.2, longitude=28.04)]),
    )
    assert p.parse_flow(dict(flowSegmentData=v))["level"] == "Heavy"


def test_agency_and_camera_permission():
    camera = dict(
        ID="10",
        Name="Test",
        Latitude=HOME[0],
        Longitude=HOME[1],
        Url="https://www.i-traffic.co.za/example.jpg",
        Disabled=False,
        Blocked=False,
    )
    assert p.local_items([camera], HOME, 4, True)[0]["enabled"]
    camera["Blocked"] = True
    assert not p.local_items([camera], HOME, 4, True)[0]["_url"]
    for url in [
        "http://i-traffic.co.za/image",
        "https://i-traffic.co.za.example.com/x",
        "https://i-traffic.co.za@localhost/x",
        "https://i-traffic.co.za/x?key=abc",
    ]:
        assert not p.allowed_image(url)
    assert p.local_items([{**camera, "Description": "protest"}], HOME, 4)[0]["kind"] == "Protest"


class Response:
    def __init__(self, status=200, payload=b'{"incidents":[]}'):
        self.status = status
        self.headers = {}
        self.payload = payload
        self.content = self

    async def __aenter__(self):
        return self

    async def __aexit__(self, *args):
        pass

    async def iter_chunked(self, size):
        yield self.payload


def test_cache_metadata_belongs_to_each_response(monkeypatch):
    async def run():
        clock, session = Mock(), Mock()
        monkeypatch.setattr(p, "time", clock)
        cfg = {**DEFAULTS, "tomtom": "test", "itraffic": "test", "interval": 5}
        client = p.Client(session, cfg, {}, Mock())
        api = p.TomTom(client)
        route = dict(
            summary=dict(lengthInMeters=1000, travelTimeInSeconds=60),
            legs=[
                dict(
                    points=[
                        dict(latitude=x, longitude=y) for x, y in [HOME, ROUTE["destination"]]
                    ]
                )
            ],
        )
        session.get.return_value = Response(payload=json.dumps({"routes": [route]}).encode())
        clock.time.return_value = 1000
        first = await api.route(HOME, ROUTE["destination"])
        clock.time.return_value = 1299
        hit = await api.route(HOME, ROUTE["destination"])
        assert hit == dict(first, cached=True)
        assert not first["cached"] and hit["refresh_at"] == 1300
        assert client.counts()["Routing"] == 1
        clock.time.return_value = 1300
        fresh = await api.route(HOME, ROUTE["destination"])
        assert not fresh["cached"] and fresh["refresh_at"] == 1600
        assert client.counts()["Routing"] == 2

        session.get.return_value = Response()
        await api.nearby(HOME, 5)
        clock.time.return_value = 1600
        await api.nearby(HOME, 10)
        assert client.incidents_at == 1600
        await api.nearby(HOME, 5)
        assert client.incidents_at == 1300
        session.get.return_value = Response(payload=b"[]")
        agency = p.ITraffic(client)
        await agency.nearby(HOME, 5)
        clock.time.return_value = 1800
        await agency.nearby(HOME, 5, camera=True)
        assert client.incidents_at == 1600

    asyncio.run(run())


def test_budget_recovery_and_redaction():
    async def run():
        session = Mock()
        session.get.return_value = Response()
        db = {}
        cfg = {**DEFAULTS, "tomtom": "secret", "incidents_limit": 2}
        client = p.Client(session, cfg, db, lambda: None)
        api = p.TomTom(client)
        await asyncio.gather(api.nearby(HOME, 20), api.nearby(HOME, 20))
        assert session.get.call_count == 1
        session.get.return_value = Response(429)
        with pytest.raises(p.Unavailable, match="Rate limited"):
            await api.nearby(HOME, 21)
        assert db["retry"]["Incidents"] > 0
        assert "secret" not in json.dumps([db, client.usage()])
        reloaded = p.TomTom(p.Client(session, cfg, db, lambda: None))
        with pytest.raises(p.Unavailable, match="cap"):
            await reloaded.nearby(HOME, 22)
        assert session.get.call_count == 2
        cfg["incidents_limit"] = 5
        db["retry"].clear()
        session.get.return_value = Response(payload=b'{"bad":"secret"}')
        with pytest.raises(p.Unavailable, match="Invalid response"):
            await reloaded.nearby(HOME, 22)
        session.get.return_value = Response()
        assert await reloaded.nearby(HOME, 22) == []

    asyncio.run(run())


def test_camera_cache_and_stale():
    async def run():
        session = Mock()
        response = Response(payload=b"\xff\xd8\xff")
        response.headers = {"Last-Modified": "Mon, 01 Jan 2024 00:00:00 GMT"}
        session.get.return_value = response
        client = p.Client(
            session, {**DEFAULTS, "itraffic": "secret", "cameras": True}, {}, lambda: None
        )
        camera = {"_url": "https://www.i-traffic.co.za/img"}
        assert (await client.snapshot(camera))["stale"]
        await client.snapshot(camera)
        assert session.get.call_count == 1 and session.get.call_args.kwargs["params"] is None
        client.cfg["cameras"] = False
        with pytest.raises(p.Unavailable):
            await client.snapshot(camera)

    asyncio.run(run())
