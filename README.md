<p align="center"><img src="custom_components/motor_traffic_watch_za/brand/icon.png" width="100" alt="Motor Traffic Watch ZA"></p>

# Motor Traffic Watch ZA

<p align="center">
  <strong>☕ Tip Me</strong> · <a href="https://ko-fi.com/skstussy43571">Ko-fi</a> · <a href="https://www.paypal.com/donate/?hosted_button_id=G2PU9CH6A53HU">PayPal</a>
</p>

A South African commuting dashboard and background road monitor for Home Assistant. Save a journey, sample a busy interchange, and get a Companion notification when a disruption could affect your drive.

[Dashboard and themes](#dashboard-and-themes) · [Near Me and route checks](#near-me-and-route-checks) · [Free TomTom setup](#set-up-tomtom-for-free) · [i-TRAFFIC key and cameras](#request-an-i-traffic-key-and-camera-permission) · [User manual](docs/guide.md) · [Providers and costs](docs/providers.md) · [Troubleshooting](docs/troubleshooting.md) · [MIT licence](LICENSE)

![Illustrative Cape Town overview](docs/overview.png)

These are screenshots of the bundled card using clearly labelled test fixtures. The installed component has no demonstration feed. [Mobile](docs/mobile.png) · [Near Me](docs/near-me.png) · [Route cards](docs/routes.png) · [Usage in light mode](docs/usage.png)

## What works where

The map and route editor work without credentials. For live services supply your own [TomTom](https://docs.tomtom.com/pricing) key with Routing, Traffic and Search access. You can choose SANRAL i-TRAFFIC for reports and independently enable permitted images. Review the [provider research](docs/providers.md) before setup. An empty feed cannot establish that the road is safe.

* Monitor from a Home Assistant location in Eastern Cape, Free State, Gauteng, KwaZulu-Natal, Limpopo, Mpumalanga, Northern Cape, North West or Western Cape. Data density varies by provider, road and time.
* See route estimates and sampled road speeds, nearby reports, departures and suggested alternatives. Select N1, N2, N3, N4, N7, N12, N14, N17, R21, R24, R59, M1, M2 or another road by name or map point.
* Use schedules, quiet hours, persistent duplicate suppression and ten device triggers. Monitoring runs in Home Assistant with the browser closed.
* Review hourly, weekday and daily travel estimates, incident frequency and manually recorded time lost. Statistics are opt-in.

## Dashboard and themes

**New in v1.2.3** · Near Me keeps the newest reports that cover your selected radius. The header shows traffic age, and route checks show when a cached estimate can refresh. **My Routes** separates on-route incidents from nearby reports. On short stretches, numbered markers spread out so you can tap each delay.

Update the integration, restart Home Assistant and reload each dashboard or Companion App frontend. Check the card footer for v1.2.3. Existing routes, schedules, API keys, GPS preferences and notification settings carry over.

### Choose the appearance

Edit the dashboard, open the card editor and choose **Theme**. **Home Assistant (default)** uses the active theme’s colours, fonts, borders, corner radius and shadows. Changing the HA theme updates the open card. Traffic colours retain their meanings. Turn on **Compact layout for wall tablets** to reduce spacing, gauges and the overview map height. The full Live Traffic map stays available.

| Editor choice | YAML value for `theme` | Appearance |
| --- | --- | --- |
| Home Assistant (default) | `auto` or omit | Follows Home Assistant, including existing Auto cards |
| Midnight | `midnight` | Original navy palette. Existing `dark` cards keep this look. |
| Light | `light` | Original light palette |
| Dark | `charcoal` | Neutral dark grey |

For a card pinned to an older palette, choose **Home Assistant (default)** and save to follow your dashboard again. YAML is optional. This example uses the compact layout with the default theme.

```yaml
type: custom:motor-traffic-watch-za
theme: auto
compact: true
tab: Overview
home: true
tiles: true
```

### Read the dashboard

- **Traffic** shows how long ago the incident provider supplied the displayed reports. **Stale** appears in amber once the configured incident interval has elapsed. **Checked** shows when Home Assistant last ran the Home check. A recent check can reuse older reports. In Near Me, **GPS** shows the age of the phone location separately.
- **Overview** shows monitoring status. The footer gives the last successful provider request in SAST. Tap **Active routes** for routes with estimates, then **Show all routes** to include inactive schedules. Delay badges show extra minutes against the route baseline.
- **My Routes** lists sections identified by TomTom Routing under **On this route**. **Nearby reports** lists other area reports within about 250 m of the route. These may affect a parallel road, bridge or opposite carriageway. A matching incident ID appears only in the on-route list. The disruption sensor and existing alert rules still consider both groups.
- **Incidents** counts individual reports. With TomTom coverage, **Certain closures** and **Probable closures** count distinct affected sections by confidence. Tap either tile to filter the reports. Expand a report for its details or choose **Show on map**. [How the sensor counts closures](#how-are-active-road-closures-counted)
- On narrow cards, use **Overview**, **Map**, **Routes**, **Incidents** and **More**. **Map** opens Live Traffic and **Routes** opens My Routes. **More** contains Statistics, Settings and Cameras when camera access is enabled. On wide cards these views have their own tabs. A saved Cameras opening tab falls back to Overview while camera access is off.
- Open **Layers** on either map to show or hide incident types and the radius. Home also offers saved routes, watched roads and authorised cameras. These choices affect the map only. With tiles enabled, **Map style** offers Follow card, Light or Dark. The dark style recolours the same OpenStreetMap tiles while keeping traffic overlays and attribution intact.
- Numbered circles group nearby reports at the current zoom, including visible saved-route hazards. Tap to zoom in. Reports sharing a point or still grouped at maximum zoom open in a scrollable list. Use **Recenter** for Home or **Centre on me** for the latest displayed phone fix. In a route preview, numbers instead identify **On this route** entries.

## Near Me and route checks

[Install the integration](#install) through HACS or the installation ZIP. Restart Home Assistant and refresh the dashboard. Existing cards require no YAML changes. Near Me, silent GPS refresh and proximity notifications are off by default.

### Choose a phone and radius

1. In the [Home Assistant Companion App](https://companion.home-assistant.io/docs/core/location/), allow location sharing with your server and enable precise coordinates. A zone name alone cannot centre the map. For updates with the phone locked, check background location permissions and battery restrictions.
2. Under **Settings → Devices & services → Mobile App**, confirm your phone has an enabled `device_tracker` with latitude and longitude. Choose a phone whose owner has agreed to share its location.
3. Open **Settings → Devices & services → Motor Traffic Watch ZA → Configure**. Select TomTom or authorised i-TRAFFIC incident reports. Choose **Near Me · Companion App GPS tracker**, set **Near Me radius** from 1 to 45 km (default 5 km) and save. Leave the tracker empty to keep Near Me off.
4. Select **Near Me** on the card. The blue marker shows the phone. Check the GPS and traffic timestamps, accuracy, radius and incident list. Distances are straight-line estimates to the closest point on each reported road segment. Select **Home** to return.

Use **View radius** in Near Me to temporarily show reports within 1–45 km, nearest first. Close a route preview or clear a destination to change the radius. Choose **Default** or switch back to Home to reset the view. This leaves the configured proximity alert radius and Home monitoring unchanged. A wider area can use an additional provider request or require waiting for coverage. If a smaller radius needs better accuracy, choose **Use configured radius** to recover.

Each card starts in Home mode and switches independently. Authorised cards share the same selected phone. Near Me requires read access to both the integration and the tracker. Its results are separate from home sensors, saved routes, cameras, history and alerts.

Near Me pauses if the fix is missing or the last tracker report is over 15 minutes old. Reported uncertainty must be within 1 km and within half of both the configured radius and the displayed radius. The card never silently substitutes the home location.

### Refresh GPS without traffic alerts

1. In v1.1.1 or later, open **Near Me** as a Home Assistant administrator. Choose **Silent GPS refresh · Off** to turn it on, even if the current fix has expired. This preference applies to your account and the selected Mobile App device. Choose the same button again to disable it.
2. Leave **Near Me proximity notifications** off. No notification action or API key changes are needed. Home and route alerts have separate settings.
3. Keep the Companion App running in the background with location and push permissions. On iPhone, check **Settings → Privacy & Security → Location Services → Home Assistant → Always** and **Precise Location**. In the Companion App server settings, use **Privacy → Location Sent → Exact**.
4. If your iPhone uses a different address or port at home, [save your home Wi-Fi name](#use-the-internal-url-on-home-wi-fi) so the app can choose the correct URL.
5. Check the **GPS** timestamp on Near Me. This is the latest tracker report, even if the phone stayed still and the coordinates are unchanged. When a fix expires, the visible view requests a new one from the selected phone. GPS searches and route checks in Near Me also request a fresh fix if needed. Home mode, hidden dashboards and scheduled proximity checks never initiate silent requests.

The [Companion App location command](https://companion.home-assistant.io/docs/notifications/notification-commands/#request-location-updates) uses a silent push without an alert or sound. The integration limits attempts to one per 15 minutes across cards, including after restart. [Apple may delay or skip background notifications](https://developer.apple.com/documentation/usernotifications/pushing-background-updates-to-your-app).

In v1.1.2 and later, if the phone takes longer than 12 seconds, **Waiting for GPS** shows the request time in SAST. While waiting, the visible Near Me card checks the tracker in Home Assistant every five seconds. Those checks do not send extra pushes during the cooldown. Expired coordinates stay hidden. A fresh report brings the map back automatically, even several minutes later. Returning to a hidden Near Me tab also triggers a check. Repeat any interrupted destination search or route check once the fix arrives.

#### Use the internal URL on home Wi-Fi

On iPhone, the Companion App uses the saved Wi-Fi name (SSID) to recognise your home network. This matters even when both URLs use the same hostname. For example, your server might accept `https://ha.example.org:8123` at home and `https://ha.example.org` on mobile data. Use the addresses and ports that work for your own installation.

1. Connect the iPhone to your trusted home Wi-Fi. In **Settings → Wi-Fi** on the iPhone, the name beside the checkmark is the SSID.
2. In Home Assistant, go to **Settings → Companion App → your server**. On **Server Details**, tap the **rounded address under Internal URL**, then choose **Edit**. The Wi-Fi settings are inside this editor.
3. Check the internal address and port. Under **Home network**, tap **Add new SSID**. Confirm the current Wi-Fi name or type it exactly, including spaces and capital letters. Add each trusted home network you use that can reach this address. Leave the working **External URL** unchanged.
4. Tap **Save**. Reopen the editor to confirm the name is still listed. On home Wi-Fi, check for **Internal URL (Active)** on Server Details. If the app cannot read the Wi-Fi name in the background, check the [Always and Precise location permissions](https://companion.home-assistant.io/docs/getting_started/connection-security-level/).
5. To test, leave the iPhone app in the background on Wi-Fi. Open **Near Me** on another device with silent refresh on and proximity alerts off. Once the fix expires, look for a new **GPS** time and the map returning without tapping **Retry**. The dashboard confirms recovery. To check which address handled the upload, use the iPhone logs below.

#### If the iPhone GPS timestamp stays old

Leave proximity notifications off. Keep the Companion App in the background and open **Near Me** on another device. Once the tracker report is over 15 minutes old and the cooldown has passed, note the request time. A Home Assistant restart can restore old coordinates with a new timestamp, so check for a report **after** the request.

In the iPhone app, open **Settings → Companion App → Debugging → Export log files**. Check the main app log around that time. Keep the archive private because it may contain locations, network details and credentials.

Match the `update_location` request marked `Push Notification` to its response using the task number. A `Launch` update can also restore the map when you open the app. If both URLs share a hostname, [iOS log redaction](https://github.com/home-assistant/iOS/blob/release/2026.12.0/2026.3418/Sources/Shared/Common/LogRedactionServerObserver.swift#L14-L16) can label that hostname `<external URL>` on either connection. Check the port on the upload URL when available. A dashboard timestamp or WebSocket connection alone cannot identify the upload URL.

| What you see | What to check |
| --- | --- |
| No matching `request_location_update` | Check the selected Mobile App tracker, the silent refresh switch and the app's Push ID. iOS can delay delivery. |
| `request_location_update` appears minutes later, then `update_location` returns HTTP 200 and the app records `Location updated via push notification` | The delayed upload succeeded. Compare the tracker timestamp with the upload time. There is no need to reset the Push ID. |
| The app ignores the location request | Check **Settings → Companion App → Location → Update sources → Push notification request**. |
| The app receives the request, then `update_location` fails with `NSURLErrorDomain -1004` | The push reached the phone. Check whether the phone can connect back to Home Assistant. Resetting the Push ID won't repair a refused connection. |

Open the configured Home Assistant HTTPS address in Safari on the affected Wi-Fi, then on mobile data if remote access is configured. If only Wi-Fi fails, check that the phone uses the intended network and that its DNS resolves the hostname to a reachable server. For a public hostname at home, see [Home Assistant's guide to split DNS and NAT loopback](https://companion.home-assistant.io/docs/troubleshooting/networking/). Keep certificate verification enabled. Repeat the background test after correcting connectivity.

### Check a destination

1. As an administrator, open **Home → Live Traffic** (**Map** on a narrow card) or **Near Me**. Choose **Home** or **Companion GPS** in **From**. GPS appears after a tracker is configured.
2. Search for a South African address or place and choose a result. You can also tap the map or enter `latitude, longitude` to skip the search request. Text search uses TomTom Search. Route checks need TomTom Routing even when the radius uses i-TRAFFIC.
3. Select **Check route**. Review distance, travel time, arrival and delay. The map marks the start and destination with A and B. Numbered markers and red segments match **On this route**. Select an issue to zoom to it.
4. Select **Recheck** to request the route again, using the latest available phone fix when applicable. **Close route** returns to the map. Checking a route does not save a commute or create notifications.

**Cached estimate** means an identical request reused a previous result. The card shows the estimate age and the cache expiry time in SAST. For a new estimate on the same route, wait for **Refresh available** and select **Recheck**. The preview stays open without requesting another route automatically. A changed GPS origin or destination can trigger a new request sooner. Saved routes refresh on their next scheduled check, subject to provider availability and request limits.

In **Home** and **Near Me**, tap a **numbered marker** or a **red section** to see the incident type, distance from the start and estimated delay for that section. When markers would overlap, thin lines connect the displaced markers to their original positions. Zoom in or select an issue from the list to inspect a short section.

A popup might show **Congestion · 13.4 km from start** and **+2.9 min delay**. **No delay** means TomTom reported zero for that section. **Delay unavailable** means no estimate was supplied. **Traffic delay** uses TomTom’s whole-trip estimate. Rounded or missing section delays can make the sum of the popups differ from that total. If TomTom omits the total, the card labels the comparison against the historical or free-flow baseline separately.

**Save a favourite** · Choose a search result, coordinates or a map point and tap **Save favourite**. Give it a name. Tap the saved name below the search box to reuse it from Home or GPS. Select it and tap **Remove favourite** to delete it. Only the name and destination coordinates are saved, in this browser’s local storage for the current Home Assistant account and site. The starting location is never saved with it. Favourites do not sync across devices or server addresses. Clearing site data removes them. Avoid saving private places on shared devices. Choose **Route here** in Home for a scheduled, shared route.

**On this route** uses [TomTom traffic sections](https://docs.tomtom.com/routing-api/documentation/tomtom-maps/v1/calculate-route) on the primary route, including portions beyond the monitoring radius. It excludes parallel roads, alternatives and closures the calculated route avoids. Issues can include congestion, roadworks, closures or other hazards. Distances from the start follow the route geometry. An empty list means TomTom supplied no traffic sections. Check the timestamp before relying on a snapshot.

### Nearby road closures

In **Home → Live Traffic** or **Near Me**, choose a destination and select **Check route**. Look below **On this route** for an amber **Nearby road closure** message. A trip with zero on-route incidents can still show this notice, illustrated here with test data.

![Example of a nearby M48 closure shown separately from the route’s incident count](docs/avoidance.png)

Select a listed road to see the **dashed amber** closed section alongside the closest part of the **blue** route. **Recenter** restores the full route. The distance is the approximate shortest gap between the two mapped lines. Red segments and numbered markers remain reserved for issues on the route. Avoided closures add nothing to the incident count or delay.

The card uses the incident reports already loaded for the displayed Home or Near Me radius. It compares them with the suggested route, even if you choose a different start in **From**. This comparison uses no additional provider requests and sends no notifications.

- Only full road closures TomTom marks **certain** and **present** with usable road geometry qualify. Reports for the same section are grouped. Probable-only closures, lane restrictions and point-only reports are excluded.
- The closest gap must exceed 250 m and be at most 2 km or one quarter of the trip length, whichever is smaller. The card skips sections that touch or cross the route, fall inside that 250 m buffer or share an ID with an on-route issue.
- The comparison uses the report time shown in the message. **Recheck** recalculates against the displayed snapshot. If the feed is unavailable or older than the configured incident interval at check time, the message is omitted. Select **Close route** to resume area updates.

This is a comparison of mapped locations. TomTom does not tell the card why it chose a route. An absent message cannot establish that all roads are open.

### Optional proximity notifications

Under **Configure**, enter the intended phone's action in **Near Me action**, for example `notify.mobile_app_my_phone`. Enable **Near Me proximity notifications** and save. Home and route notifications keep their own switch and destination. Both modes use the configured SAST quiet hours. Set the same start and end time to disable quiet hours.

Home Assistant checks the phone every minute outside quiet hours when proximity notifications are on, even with the card closed or showing Home. The first check can include existing reports. Each check sends at most one message with the closest new report and the number of others. Alerts cover all incident types and confidence levels. The certain-only switch applies to closure counts. An ongoing report stays suppressed until absent for an hour. Suppression is held in memory and resets on reload. Turn off proximity notifications to stop background phone checks. Also clear the tracker to disable Near Me.

### Privacy, coverage and request limits

- With alerts off, Near Me normally checks every 30 seconds while the view is open. Selecting a destination or viewing a route pauses automatic updates to that view. Phone position updates can lag behind movement.
- Near Me compares Home reports with the current phone area and uses the newest snapshot covering the entire selected radius. After reducing the radius from 25 km to 5 km, for example, you keep the newer phone reports even if Home now covers the smaller area. A newer Home snapshot takes over when it covers the full view. If Home covers the view and its refresh is due, the card can briefly show **Stale** while waiting for the scheduled check. This avoids sending an extra phone area to TomTom.
- When neither area covers the view, TomTom receives a search area around the phone, with up to 5 km of extra coverage for movement. When proximity alerts are enabled, a new area also covers the configured alert radius even if the view is smaller. Only reports inside the selected radius are shown. New areas are normally requested at most once every five minutes. Travelling beyond coverage can temporarily pause results. Cached phone reports expire at the incident interval. i-TRAFFIC uses one agency feed filtered separately for each location.
- Both modes share provider limits. Near Me reserves estimated remaining scheduled home incident calls for the month before making an extra TomTom request. Provider outages, backoff and account limits can still affect both modes.
- Phone coordinates are processed in memory and excluded from this integration's stored history. Home Assistant may keep its own tracker history. Using **Companion GPS** for a search or route sends that starting location to TomTom. Public map tiles reveal the viewed area to OpenStreetMap. Disable public tiles in the card editor to avoid those requests.

## Install

Use Home Assistant Core 2026.4 or later with the frontend enabled. The local smoke test targets Core 2026.12.2. Back up your configuration before upgrading.

1. Extract the installation ZIP (for example, `ha-motor-traffic-watch-za-v1.2.3.zip`) from [GitHub Releases](https://github.com/skstussy/ha-motor-traffic-watch-za/releases) or your local build into your Home Assistant configuration directory. You should have `/config/custom_components/motor_traffic_watch_za/manifest.json`. Restart Home Assistant.
2. Follow [Set up TomTom for free](#set-up-tomtom-for-free) to configure the integration and add the card.

### HACS custom repository

Open HACS, choose **Custom repositories**, enter `https://github.com/skstussy/ha-motor-traffic-watch-za` and select **Integration**. Download the integration, restart and follow the walkthrough below. HACS uses the committed component directory. The manual ZIP works independently of GitHub.

## Set up TomTom for free

Motor Traffic Watch ZA uses **one TomTom API key** for traffic reports, travel times, road speeds and place searches. If you only want the map, skip the key and choose `none` as the incident provider.

### 1. Get your key

1. Open [MyTomTom](https://my.tomtom.com/), register or sign in, and check the **Account** card. Choose **Freemium**. No credit card or prepaid package is needed. When a free product allowance runs out, TomTom blocks further calls to that product until it renews. Buying prepaid credit upgrades the account to paid usage. See [TomTom plans](https://docs.tomtom.com/platform/documentation/my-tomtom/plans-balance-and-top-ups).
2. Open **Keys → [API & SDK Keys](https://my.tomtom.com/keys)**. A new Freemium account already has a project and a key called **My first API key**. You can use it if it is unused. If you already use that key elsewhere, create a separate key for Home Assistant so changes won’t affect other apps. See [TomTom’s key guide](https://docs.tomtom.com/platform/documentation/my-tomtom/how-to-get-a-tomtom-api-key).
3. Open **⋯ → Edit** beside the key. Give it a recognisable name such as `Motor Traffic Watch ZA`. Check the assigned products below and select **Save Key**. Home Assistant sends requests from its backend, so you don’t need to add your dashboard URL to a browser domain whitelist. See [key management](https://docs.tomtom.com/platform/documentation/my-tomtom/api-key-management) and [product restrictions](https://docs.tomtom.com/platform/documentation/api-best-practices/api-key-management-best-practices).
4. Click the key value to copy the full secret. TomTom shortens the displayed value. Paste it only into **TomTom application key** in Home Assistant. Keep it out of screenshots, GitHub issues, chat and dashboard YAML.

### 2. Check the API products

Enable **Routing API**, **Traffic API** and **Search API**. If the console separates traffic products, enable both incident details and flow segment data. Where a map generation is offered, choose **TomTom Maps**. The [provider code](custom_components/motor_traffic_watch_za/providers.py) calls the original Search API v2. Places Search or Orbis-only access won’t cover those calls. The base map uses OpenStreetMap, so no TomTom Map Display key or traffic tiles are needed.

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
| i-TRAFFIC developer key, permission and cameras | Leave the key blank and both switches off until you have [i-TRAFFIC permission](#request-an-i-traffic-key-and-camera-permission). |
| Home radius | 20 km |
| Routes and flow | 10 minutes |
| Reports and camera discovery | 20 minutes |
| Keep 28-day statistics | Leave off unless you have retention rights |
| Companion action | Leave blank during setup. Add your phone’s `notify.mobile_app_…` action later. |
| Monthly caps | Keep the four values in the table above if they fit your plan |

**Keep the reports interval at 20 minutes or longer** for continuous monitoring on the published free allowance. One request every 20 minutes works out to about 2,232 requests in 31 days. Every 10 minutes would take about 4,464. Each active route uses routing calls, and each sampled road point uses flow calls. Set commute windows to limit routing usage.

Submit the form. Refresh your browser or Companion frontend, edit a dashboard, choose **Add card → Motor Traffic Watch ZA** and save. The card loads automatically. No YAML is needed.

For a dedicated sidebar dashboard, choose **Settings → Dashboards → Add dashboard** and set the URL to `dashboard-motor-traffic-za`. The default slug `motor-traffic-watch-za` conflicts with the card's static files and can fail on refresh. Enable **Admin-only** if you want to limit who can open this dashboard. Add the card to a panel view and refresh the page to verify it loads.

### 4. Verify all four services

Saving the form checks the settings. Each API checks the key on its first request. Use an administrator account for the following tests, then open the card’s **Settings** tab to check request counts and status.

1. **Incidents** · Check for **Available** after the initial refresh. Zero reports can be a valid response. Seeing a map alone only confirms that base tiles loaded.
2. **Search** · In **Live Traffic**, enter a place name such as `Cape Town International Airport` and press **Search**. A map tap or coordinate pair skips this API.
3. **Routing** · Choose a local destination, select **Route here**, keep **Home** as the origin and save a route. Include today and the current time in the SAST schedule. Check **My Routes** for a travel estimate.
4. **Flow** · Tap a point on a nearby major road, select **Watch segment**, name it and save. Look for a speed in **Favourite roads**. Saving just a road name without coordinates does not request flow data.

**Idle** means the product hasn’t been called yet. For **HTTP 401/403**, verify the copied key and assigned products, then check **Retry after**. For **Rate limited** or **Local cap reached**, review both usage displays before changing limits. See [troubleshooting](docs/troubleshooting.md) and [Companion notifications](docs/guide.md#notifications-and-automations).

### How are active road closures counted?

Version 1.0.0 counted every current road closure report within the configured radius. TomTom can report opposite directions under different IDs. A high count can also include closures marked **probable**. The confidence label reflects the provider’s assessment.

Starting with v1.0.1, **Active road closures** counts estimated affected sections. In v1.2.0 the TomTom overview always splits certain and probable sections into separate tiles. Each refresh counts repeated IDs from the same provider once. TomTom reports with different IDs can share a section when both endpoint names match in either order, route numbers agree where supplied, and the mapped paths match within 120 metres at their ends and sampled points. Separate nearby roads can still be difficult to distinguish. Reports without enough information stay separate.

#### Count only certain closures

1. Open **Settings → Devices & services → Motor Traffic Watch ZA → Configure**.
2. With TomTom as your incident provider, turn on **Count only certain closures (TomTom)** and save. The default is off.
3. Open **Overview**. The **Certain closures** tile matches the **Active road closures** sensor. The **Probable closures** tile shows the remaining sections marked probable. Select either tile to inspect its reports under **Incidents**. Expand an individual report to see its original verification.

When the switch is off, the **Active road closures** sensor includes certain, probable and other sections, including missing confidence values. See **Incidents → Road closure** for the total and all underlying reports. Neither tile changes when you toggle the sensor setting. Each section gets one classification. If opposite directions are marked certain and probable, the section counts once as certain. A section with no certain reports and at least one probable report counts once as probable. Other sections appear under **Other closures** when present.

The sensor attributes include `counted_sections`, `sections` (all), `certain_sections`, `probable_sections`, `other_sections` and `certain_only`. Compare them with `reports`, `repeated_ids`, `additional_reports`, `probable_reports`, `certain_reports` and `radius_km`. The switch leaves maps, alerts, history and i-TRAFFIC agency counts unchanged. An unavailable feed gives an unavailable sensor.

## Request an i-TRAFFIC key and camera permission

**You can keep using TomTom while you wait.** For cameras, obtain both a developer key for `GetCameras` and written permission covering automated retrieval and display of snapshots. A working key alone does not establish image rights. The Home Assistant switches record your permissions. They do not apply for access.

### Ask SANRAL for access

1. Open [SANRAL’s i-TRAFFIC website](https://www.i-traffic.co.za/). In the footer, read **Extras → API Documentation → GetCameras** and **About → Terms and Conditions**. The API guide requires a developer key. The website terms restrict automated copying and require written consent for republication. The public pages do not specify a self-service key application, developer fees or an approval timeline. **Register** creates a traveller account.
2. In the footer, choose **About → Contact Us**. Enter your name and reply email. Change **Comment Type** from **Compliment** to **Question**. Choose the relevant **Region**. If your area is missing, explain the actual area in the comment and ask for referral to the appropriate team.
3. Adapt the request below to your intended use. Add `GetEvents` if you also want agency incident reports. Mention any remote, shared, commercial or public display you intend. Select **Submit** and keep the written reply. Never send passwords, keys or your precise home coordinates.

> Hello SANRAL i-TRAFFIC team,
>
> How can I apply for an i-TRAFFIC developer key for GetCameras? I would also like written permission to retrieve and display camera snapshots for [roads and region] on a private Home Assistant dashboard for [intended viewers].
>
> I use Motor Traffic Watch ZA v1.2.0. My server would check the camera directory every 20 minutes, even when the dashboard is closed, and filter the results locally. It would fetch still images on request and refresh favourites and previously viewed images while the Cameras tab is open. The integration caches images in memory for three minutes. I do not intend to record video or republish images publicly.
>
> Could you confirm which cameras, viewers and uses are permitted, and any fees, attribution, refresh, caching or expiry conditions? Please send the application steps or forward this enquiry to the team responsible for API access and camera licensing. Thank you.

### Configure only the access granted

Open **Settings → Devices & services → Motor Traffic Watch ZA → Configure**. Enter the issued **i-TRAFFIC developer key** and select **I have permission to use the i-TRAFFIC API** only once authorised.

| What SANRAL has authorised | Incident provider | Discover cameras |
| --- | --- | --- |
| No approval yet | `tomtom` with a TomTom key, or `none` | Off. Leave both permission switches off. |
| `GetEvents` for reports only | `itraffic` | Off |
| `GetCameras` with snapshot display rights only | `tomtom` with a TomTom key, or `none` | On |
| Both endpoints and snapshot display | `itraffic` for agency reports, or keep `tomtom` | On |

Set **Reports and camera discovery (minutes)** to an approved interval. The default is 20 minutes. The API guide lists 10 calls per 60 seconds. The integration shares that budget across i-TRAFFIC reports, camera discovery and snapshot requests. The discovery interval does **not** change the three-minute image cache. If the permission covers only certain cameras, viewers or refresh rates that this integration cannot enforce, leave discovery off. All users with card access can see eligible cameras within your radius.

Save, check **Settings → i-TRAFFIC** on the card, then open **Cameras → Check snapshot** for an eligible camera. **Checked** is the retrieval time. **Modified** is shown only if the server supplies it. A successful directory request does not guarantee a displayable image. Blocked or disabled cameras, redirects, third-party hosts and URLs with query strings are excluded. See [camera limitations](docs/guide.md#cameras) and [troubleshooting](docs/troubleshooting.md).

## Architecture and privacy

A single config entry owns a DataUpdateCoordinator, a private Store and a shared async client. One-minute scheduling evaluates route windows and alerts. Separate cache lifetimes and monthly counters control network usage. The card reads authenticated WebSocket snapshots. Home Assistant serves a locally bundled Leaflet module and CSS.

Keys stay in the HA config entry and HTTPS provider calls. Protect your config, logs and backups. Route endpoints, search queries, incident area and flow points go to the selected services as required. When public tiles are enabled, OpenStreetMap sees the visible tile coordinates, browser IP and the Home Assistant site origin (scheme, host and port). The card sends no dashboard path, query string, cookies or API keys with these requests. Turn off **Load public OpenStreetMap tiles** in the card editor to keep the traffic overlays without contacting the tile service. See [map troubleshooting](docs/troubleshooting.md). Anyone with read access to the provider availability sensor can see the card data including home and saved destinations. Only administrators can edit shared settings, run address searches and log trips. Review [privacy and retention](docs/guide.md#privacy-and-retention).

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
ruff format --check custom_components tests tools
python tools/release.py
```

The Core smoke test boots a temporary configuration on localhost port 18138. No credentials are needed. API tests use simulated responses. The browser suite checks three incidents from both Home and GPS, including each popup, the whole-trip delay and crowded markers. To refresh screenshots set the environment variable `SCREENSHOTS=1` when running the browser tests. This enables network access to OSM tiles. The release script checks the component version and archive integrity, then writes the installation ZIP, source ZIP and checksums to `dist/`. GitHub Actions also runs hassfest and HACS checks, which require a published repository with appropriate metadata.

The project uses [Leaflet](https://leafletjs.com/) under its [BSD licence](custom_components/motor_traffic_watch_za/www/LEAFLET-LICENSE.txt). Geography © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Provider content remains subject to its own terms.

<p align="center">
  <strong>☕ Tip Me</strong> · <a href="https://ko-fi.com/skstussy43571">Ko-fi</a> · <a href="https://www.paypal.com/donate/?hosted_button_id=G2PU9CH6A53HU">PayPal</a>
</p>
