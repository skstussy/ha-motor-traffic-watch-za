<p align="center"><img src="custom_components/motor_traffic_watch_za/brand/icon.png" width="100" alt="Motor Traffic Watch ZA"></p>

# Motor Traffic Watch ZA

A South African commuting dashboard and background road monitor for Home Assistant. Save a journey, sample a busy interchange, and get a Companion notification when a disruption could affect your drive.

[User manual](docs/guide.md) · [Providers and costs](docs/providers.md) · [Troubleshooting](docs/troubleshooting.md) · [MIT licence](LICENSE)

![Illustrative Cape Town overview](docs/overview.png)

These are screenshots of the bundled card using clearly labelled test fixtures. The installed component has no demonstration feed. [Mobile](docs/mobile.png) · [Route cards](docs/routes.png) · [Usage in light mode](docs/usage.png)

## What works where

The map and route editor work without credentials. For live services supply your own [TomTom](https://docs.tomtom.com/pricing) key with Routing, Traffic and Search access. You can choose SANRAL i-TRAFFIC for reports and independently enable permitted images. Review the [provider research](docs/providers.md) before setup. An empty feed cannot establish that the road is safe.

* Monitor from a Home Assistant location in Eastern Cape, Free State, Gauteng, KwaZulu-Natal, Limpopo, Mpumalanga, Northern Cape, North West or Western Cape. Data density varies by provider, road and time.
* See route estimates and sampled road speeds, nearby reports, departures and suggested alternatives. Select N1, N2, N3, N4, N7, N12, N14, N17, R21, R24, R59, M1, M2 or another road by name or map point.
* Use schedules, quiet hours, persistent duplicate suppression and ten device triggers. Monitoring runs in Home Assistant with the browser closed.
* Review hourly, weekday and daily travel estimates, incident frequency and manually recorded time lost. Statistics are opt-in.

## Install

Use Home Assistant Core 2026.4 or later with the frontend enabled. The local smoke test targets Core 2026.12.2. Back up your configuration before upgrading.

1. Extract [ha-motor-traffic-watch-za-v1.0.0.zip](https://github.com/skstussy/ha-motor-traffic-watch-za/releases/download/v1.0.0/ha-motor-traffic-watch-za-v1.0.0.zip) into your Home Assistant configuration directory. You should have `/config/custom_components/motor_traffic_watch_za/manifest.json`. Restart Home Assistant.
2. Check **Settings → System → General** for the correct home coordinates. Open **Settings → Devices & services → Add integration → Motor Traffic Watch ZA**.
3. Add your key and select the incident feed. For a keyless map choose **none**. Review limits and permissions. The first provider request checks access. Use **Configure** to make changes.
4. Refresh your browser or Companion frontend. Edit a dashboard, choose **Add card → Motor Traffic Watch ZA** and save. A wide section or panel gives the map more space. Resources load automatically. No YAML is needed.
5. Open **Live Traffic**, tap a destination and choose **Route here**. Set a schedule that includes the current time for an immediate check. Open **Settings** on the card to check provider responses.

### HACS custom repository

Open HACS, choose **Custom repositories**, enter `https://github.com/skstussy/ha-motor-traffic-watch-za` and select **Integration**. Download the integration, restart and follow steps 2–5. HACS uses the committed component directory. The manual ZIP works independently of GitHub.

## Architecture and privacy

A single config entry owns a DataUpdateCoordinator, a private Store and a shared async client. One-minute scheduling evaluates route windows and alerts. Separate cache lifetimes and monthly counters control network usage. The card reads authenticated WebSocket snapshots. Home Assistant serves a locally bundled Leaflet module and CSS.

Keys stay in the HA config entry and HTTPS provider calls. Protect your config, logs and backups. Route endpoints, search queries, incident area and flow points go to the selected services as required. OSM sees requested tile coordinates and the browser IP. Anyone with read access to the provider availability sensor can see the card data including home and saved destinations. Only administrators can edit shared settings, run address searches and log trips. Review [privacy and retention](docs/guide.md#privacy-and-retention).

## Develop and validate

Run from the repository root with Python 3.14, Node 24 and Chrome installed. Use a clean virtual environment.

```sh
python -m pip install pytest aiohttp ruff==0.17.8
python -m pytest -q
npm ci
npm run build
npm test
python -m pip install homeassistant==2026.12.2 home-assistant-frontend==20261125.5
python tests/ha_smoke.py
ruff check custom_components tests tools
python tools/release.py
```

The Core smoke test boots a temporary configuration on localhost port 18138. No credentials are needed. API tests use simulated responses. To refresh screenshots set the environment variable `SCREENSHOTS=1` when running the browser tests. This enables network access to OSM tiles. The release script checks the component version and archive integrity, then writes the installation ZIP, source ZIP and checksums to `dist/`. GitHub Actions also runs hassfest and HACS checks, which require a published repository with appropriate metadata.

The project uses [Leaflet](https://leafletjs.com/) under its [BSD licence](custom_components/motor_traffic_watch_za/www/LEAFLET-LICENSE.txt). Geography © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Provider content remains subject to its own terms.
