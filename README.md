<p align="center"><img src="custom_components/motor_traffic_watch_za/brand/icon.png" width="100" alt="Motor Traffic Watch ZA"></p>

# Motor Traffic Watch ZA

A South African commuting dashboard and background road monitor for Home Assistant. Save a journey, sample a busy interchange, and get a Companion notification when a disruption could affect your drive.

[Free TomTom setup](#set-up-tomtom-for-free) · [User manual](docs/guide.md) · [Providers and costs](docs/providers.md) · [Troubleshooting](docs/troubleshooting.md) · [MIT licence](LICENSE)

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
2. Follow [Set up TomTom for free](#set-up-tomtom-for-free) to configure the integration and add the card.

### HACS custom repository

Open HACS, choose **Custom repositories**, enter `https://github.com/skstussy/ha-motor-traffic-watch-za` and select **Integration**. Download the integration, restart and follow the walkthrough below. HACS uses the committed component directory. The manual ZIP works independently of GitHub.

## Set up TomTom for free

Motor Traffic Watch ZA v1.0.0 uses **one TomTom API key** for traffic reports, travel times, road speeds and place searches. If you only want the map, skip the key and choose `none` as the incident provider.

### 1. Get your key

1. Open [MyTomTom](https://my.tomtom.com/), register or sign in, and check the **Account** card. Choose **Freemium**. No credit card or prepaid package is needed. When a free product allowance runs out, TomTom blocks further calls to that product until it renews. Buying prepaid credit upgrades the account to paid usage. See [TomTom plans](https://docs.tomtom.com/platform/documentation/my-tomtom/plans-balance-and-top-ups).
2. Open **Keys → [API & SDK Keys](https://my.tomtom.com/keys)**. A new Freemium account already has a project and a key called **My first API key**. You can use it if it is unused. If you already use that key elsewhere, create a separate key for Home Assistant so changes won’t affect other apps. See [TomTom’s key guide](https://docs.tomtom.com/platform/documentation/my-tomtom/how-to-get-a-tomtom-api-key).
3. Open **⋯ → Edit** beside the key. Give it a recognisable name such as `Motor Traffic Watch ZA`. Check the assigned products below and select **Save Key**. Home Assistant sends requests from its backend, so you don’t need to add your dashboard URL to a browser domain whitelist. See [key management](https://docs.tomtom.com/platform/documentation/my-tomtom/api-key-management) and [product restrictions](https://docs.tomtom.com/platform/documentation/api-best-practices/api-key-management-best-practices).
4. Click the key value to copy the full secret. TomTom shortens the displayed value. Paste it only into **TomTom application key** in Home Assistant. Keep it out of screenshots, GitHub issues, chat and dashboard YAML.

### 2. Check the API products

Enable **Routing API**, **Traffic API** and **Search API**. If the console separates traffic products, enable both incident details and flow segment data. Where a map generation is offered, choose **TomTom Maps**. The [v1.0.0 provider code](https://github.com/skstussy/ha-motor-traffic-watch-za/blob/v1.0.0/custom_components/motor_traffic_watch_za/providers.py) calls the original Search API v2. Places Search or Orbis-only access won’t cover those calls. The base map uses OpenStreetMap, so no TomTom Map Display key or traffic tiles are needed.

| Product and endpoint | What it supplies | Published free requests/month | HA monthly cap |
| --- | --- | ---: | ---: |
| Routing API · Calculate Route v1 | Journey estimates, delays and alternatives | 20,000 | 19,000 |
| Traffic API · Incident Details v5 | Nearby accidents, closures and disruptions | 2,500 | 2,400 |
| Traffic API · Flow Segment Data v4 | Speed at a saved road point | 20,000 | 19,000 |
| Search API · Fuzzy Search v2 | Road, suburb, town and destination search | 2,500 | 2,400 |

Check [TomTom pricing](https://docs.tomtom.com/pricing) and **MyTomTom → Analytics → API Usage & Performance → Free monthly API Usage** for your account. The card counts this integration’s attempts only. Reduce the caps if you have a smaller allowance or share it with other apps. [TomTom Analytics updates daily](https://docs.tomtom.com/platform/documentation/my-tomtom/freemium-and-pay-as-you-grow-faqs).

### 3. Configure Home Assistant

After [installing and restarting](#install), check your home pin under **Settings → System → Home information → Location → Edit**. Older versions call this **General**. The integration’s monitoring radius is independent of your [Home Assistant home zone](https://www.home-assistant.io/docs/configuration/basic/).

Open **Settings → Devices & services → Add integration → Motor Traffic Watch ZA**. If you already added it, open its **Configure** dialog. A blank key field in Configure keeps the existing key.

| Setting | Recommended first setup |
| --- | --- |
| TomTom application key | Paste the full copied key |
| Incident provider | `tomtom` |
| i-TRAFFIC developer key, permission and cameras | Leave the key blank and both switches off. These require separate access. |
| Home radius | 20 km |
| Routes and flow | 10 minutes |
| Reports and camera discovery | 20 minutes |
| Keep 28-day statistics | Leave off unless you have retention rights |
| Companion action | Leave blank during setup. Add your phone’s `notify.mobile_app_…` action later. |
| Monthly caps | Keep the four values in the table above if they fit your plan |

**Keep the reports interval at 20 minutes or longer** for continuous monitoring on the published free allowance. One request every 20 minutes works out to about 2,232 requests in 31 days. Every 10 minutes would take about 4,464. Each active route uses routing calls, and each sampled road point uses flow calls. Set commute windows to limit routing usage.

Submit the form. Refresh your browser or Companion frontend, edit a dashboard, choose **Add card → Motor Traffic Watch ZA** and save. The card loads automatically. No YAML is needed.

### 4. Verify all four services

Saving the form checks the settings. Each API checks the key on its first request. Use an administrator account for the following tests, then open the card’s **Settings** tab to check request counts and status.

1. **Incidents** · Check for **Available** after the initial refresh. Zero reports can be a valid response. Seeing a map alone only confirms that base tiles loaded.
2. **Search** · In **Live Traffic**, enter a place name such as `Cape Town International Airport` and press **Search**. A map tap or coordinate pair skips this API.
3. **Routing** · Choose a local destination, select **Route here**, keep **Home** as the origin and save a route. Include today and the current time in the SAST schedule. Check **My Routes** for a travel estimate.
4. **Flow** · Tap a point on a nearby major road, select **Watch segment**, name it and save. Look for a speed in **Favourite roads**. Saving just a road name without coordinates does not request flow data.

**Idle** means the product hasn’t been called yet. For **HTTP 401/403**, verify the copied key and assigned products, then check **Retry after**. For **Rate limited** or **Local cap reached**, review both usage displays before changing limits. See [troubleshooting](docs/troubleshooting.md) and [Companion notifications](docs/guide.md#notifications-and-automations).

## Architecture and privacy

A single config entry owns a DataUpdateCoordinator, a private Store and a shared async client. One-minute scheduling evaluates route windows and alerts. Separate cache lifetimes and monthly counters control network usage. The card reads authenticated WebSocket snapshots. Home Assistant serves a locally bundled Leaflet module and CSS.

Keys stay in the HA config entry and HTTPS provider calls. Protect your config, logs and backups. Route endpoints, search queries, incident area and flow points go to the selected services as required. OSM sees requested tile coordinates and the browser IP. Anyone with read access to the provider availability sensor can see the card data including home and saved destinations. Only administrators can edit shared settings, run address searches and log trips. Review [privacy and retention](docs/guide.md#privacy-and-retention).

## Develop and validate

Run from the repository root with Python 3.14, Node 24 and Chrome installed. Use a clean virtual environment.

```sh
python -m pip install pytest ruff==0.17.8 homeassistant==2026.12.2 home-assistant-frontend==20261125.5
python -m pytest -q
npm ci
npm run build
npm test
python tests/ha_smoke.py
ruff check custom_components tests tools
python tools/release.py
```

The Core smoke test boots a temporary configuration on localhost port 18138. No credentials are needed. API tests use simulated responses. To refresh screenshots set the environment variable `SCREENSHOTS=1` when running the browser tests. This enables network access to OSM tiles. The release script checks the component version and archive integrity, then writes the installation ZIP, source ZIP and checksums to `dist/`. GitHub Actions also runs hassfest and HACS checks, which require a published repository with appropriate metadata.

The project uses [Leaflet](https://leafletjs.com/) under its [BSD licence](custom_components/motor_traffic_watch_za/www/LEAFLET-LICENSE.txt). Geography © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Provider content remains subject to its own terms.
