# User manual

## First setup

For the phone-centred map, proximity notifications and one-off destination checks, see [Near Me and route checks](../README.md#near-me-and-route-checks).

Follow the [installation steps](../README.md#install). One integration entry is shared across dashboards. Use **Configure** on its integration page to change credentials, polling, retention and notifications. Blank password fields keep current keys. Use the forget switches to remove keys and change the associated providers first.

For an initial check without a key, choose **none** for incidents. Look for the map around your home. Add a TomTom key for estimates, road samples and address search. Choose **tomtom** for incident details or **itraffic** for agency reports if authorised. **None** turns off area reports. Active TomTom routes can still include journey-specific traffic sections. [Review fees and coverage](providers.md).

## Overview and Live Traffic

The header shows the age of the displayed **Traffic** reports. **Stale** means the incident interval has elapsed. Home also shows when Home Assistant last **Checked** the integration. Hover over either age for its SAST timestamp. The footer shows the last successful monitoring request. In Near Me, check the separate GPS timestamp to see how recently the phone reported its location. [Dashboard and themes](../README.md#dashboard-and-themes) explains the layout, map controls and closure tiles.

1. Open **Live Traffic** (**Map** on a narrow card). Search for a road, suburb, municipality or destination, then choose a result. TomTom searches South Africa with a bias towards home. Alternatively enter decimal coordinates such as `-33.925, 18.424` or tap the map. Use a minus sign for southern latitudes.
2. Choose **Route here** or **Watch segment**. For a shortcut stored only in this browser, choose **Save favourite**. Select a shortcut and choose **Remove favourite** to delete it. To plan a return trip, put the selected coordinates in **From** and enter **Home** in **To**. Use two coordinate pairs for a journey between other locations.
3. Drag, pinch or use + and − to zoom. **Recenter** restores the home area. Open **Layers** to toggle routes, road samples, incident types, permitted cameras and radius separately. Tap numbered clusters to zoom or view overlapping reports. Tap a marker or line for details. **Full** opens fullscreen on supported browsers. Exit with the browser control, Escape or the fallback Close button.
4. The card editor sets the opening tab, theme, compact layout, home marker and public tile visibility independently for each card. Hiding the marker leaves the radius centred on home. The marker setting is cosmetic.

| Colour | Condition | Travel time relative to free flow |
| --- | --- | --- |
| Mint | Free flow | Under 1.15× |
| Amber | Moderate | 1.15× to under 1.40× |
| Red | Heavy | 1.40× to under 1.80× |
| Dark red | Severe | 1.80× or more, closed segment or zero reported speed |
| Grey | Unknown | Missing baseline or unavailable sample |

In a one-off route preview, [Nearby road closures](../README.md#nearby-road-closures) lists confirmed closed sections away from the suggested route. Tap a road to compare its dashed amber line with the blue route. The red sections and delay totals describe the primary route only.

Route colours are journey averages. Dashed paths are alternatives when offered. Segment colours compare free-flow speed with current speed. A sample near a junction can snap to a parallel road. Inspect the highlighted geometry. Unknown routes without geometry may have only a grey destination pin.

## My Routes

Save up to 12 journeys and 12 road favourites. For a workday journey choose **Add route**, a name, both endpoints, the monitoring window, weekdays, usual departure and total travel time threshold. Save. Use **Edit** to change or delete it. Edits reset estimate history to avoid mixing routes. Deletion also removes trip logs and associated entities. Check any automations referencing removed entities.

Times use 24-hour SAST. The monitoring window includes its start and excludes its end. Equal endpoints mean all day. An overnight window belongs to its starting weekday. Set the start early enough to cover an earlier departure. Schedule the reverse commute separately.

* Travel time and arrival are estimates for leaving at the request time. The speedometer gives journey distance divided by travel time. It is not a vehicle speed reading.
* Normal uses TomTom historic travel time when present, then free flow. Extra delay is positive excess over that baseline. Congestion uses free flow first, so a usual busy commute can be heavy with little extra delay.
* Suggested departure subtracts current excess minutes from your next preferred departure. For a usual 07:30 start and 12 minutes of additional delay, the suggestion is 07:18. This assumes the current delay continues. A future date is not a forecast.
* **On this route** shows the primary route’s TomTom traffic sections with distance from the start and individual delays. **Nearby reports** shows other reports with a point within about 250 m of the route. These can come from opposite carriageways, bridges and nearby roads. The disruption sensor and alert rules still consider both groups. Alternatives do not trigger separate alerts.
* **Cached estimate** shows when an existing result was reused. After cache expiry, active saved routes update at their next scheduled check. For a [one-off route check](../README.md#check-a-destination), select **Recheck** when **Refresh available** appears. Tap numbered markers or red road sections to inspect individual delays. A thin line points back to the section when markers need extra space.
* Use **Add road** with a road name or number to count matching nearby reports. Name matching ignores case and recognises spaces in route numbers. N1 and N12 are distinct. To watch a specific interchange or section, supply a sample coordinate. Its label is yours. Nearby report counts still match the name, while speed refers to that coordinate. A closure takes priority in road status.

## Incidents

Expand a report to read available details and select **Show on map**. The category filter reflects current reports. Categories include crashes, closures, lane restrictions, roadworks, broken-down vehicles, congestion, flooding, potholes, signal failures, fallen trees, debris, protests, weather and other hazards. The integration uses provider classifications and English text matching. Sources do not consistently report every category.

Distance is straight-line proximity to the reported point or geometry. A provider start time may differ from first publication. TomTom probability and agency origin are source information, not independent verification. Present and listed statuses describe current results. Reports that disappear are removed. Disappearance does not confirm resolution. A dash indicates unavailable data.

## Cameras

Get the appropriate developer and display permissions before enabling camera discovery. The integration searches the official i-TRAFFIC directory within the radius. Open a marker or **Cameras** and choose **Check snapshot**. Star a camera to place it first and refresh its image while that tab is visible. Select an image for fullscreen.

Only enabled, unblocked HTTPS snapshots on the two i-TRAFFIC hostnames are eligible. Requests reject redirects, URL query credentials, unknown formats and files over 2 MB. Third-party hosts and signed links are excluded. The integration caches images in memory for three minutes. A server modification time, when available, is different from the local check time. After 15 minutes without a change or with an old modification timestamp the image is flagged as possibly stale. An unchanged scene can trigger this warning. Missing images stay unavailable.

## Notifications and automations

In **Developer tools → Actions** locate your phone’s Companion action, such as `notify.mobile_app_my_phone`. Paste that action name into integration options and enable notifications. Choose quiet hours and morning and afternoon summary times. Equal quiet endpoints disable quiet hours. Muted alerts are skipped. Summaries use journeys active at that time. Home Assistant must be running.

To create an automation, choose the **Motor Traffic Watch ZA** device and a trigger. Device events remain available during quiet hours so you can apply different automation rules. Avoid setting up duplicate Companion sends. The backing event is `motor_traffic_watch_za_alert` with `type`, `message` and optional `route_id`.

| Trigger | When it fires |
| --- | --- |
| accident, closure, disruption | A matching accident, road closure or other report affects a monitored route |
| nearby | A report appears within the radius, including reports on first setup |
| threshold | Estimated total minutes first exceed the route setting |
| worsening, normal | Traffic rises into heavy or severe, or returns to free flow |
| departure | A scheduled check falls within ten minutes before the recommendation or up to one minute afterwards |
| morning, afternoon | At the chosen summary minute |

Incident identifiers are suppressed for seven days per trigger and route. A nearby alert and a route alert are different events. Threshold and congestion alerts use state changes and 15-minute deduplication buckets. Recommendations and summaries are limited to once per day per type and route. The scheduler runs with the card closed. Provider limits, quiet hours, outages or an inactive schedule can prevent or delay alerts.

On the integration device, use the commute, normal, delay, arrival, departure, congestion and disruption entities per route. Each road exposes status and sample speed. Shared sensors cover provider health, last success, accident and closure counts and nearest incident distance. The nearest sensor includes source, kind, road and severity attributes. Missing coverage produces unavailable or unknown states.

## Statistics

Enable history only if your terms permit local retention. The integration keeps 28 days of successful estimates, counting each cached result once. Compare the current estimate with the recorded average, hourly, weekday and daily averages. Best hour means the lowest observed mean among monitored hours. Small samples can be misleading. Unique incident counts group reports by road.

After a drive, choose **My Routes → Log trip** and enter the actual duration and minutes lost to congestion. These entries supply the recorded trip average and total lost time. The integration does not track your phone or infer that a journey happened from a poll. Turning off history removes local statistics including manual logs.

## Settings and budgets

Each dashboard reads the same data. The backend checks schedules every minute and fetches when cached data expires. Actual intervals may run longer by a scheduling tick or request time. At 20-minute incident checks a 31-day month uses approximately 2,232 requests. A route active for three hours on 22 days at ten-minute intervals uses about 396 routing calls. One all-day road sample at ten-minute intervals uses up to about 4,464 calls per 31 days. Edits, restarts and failed calls can increase usage.

Set a cap of zero to prevent requests to a TomTom product. Monthly caps reset on the first day in SAST. The remaining number is the configured cap minus counted attempts. i-TRAFFIC enforces a shared rolling limit, including snapshot attempts. Search runs on submission. Address searches and identical route requests share cached results. The card refresh button reads the current backend snapshot.

## Privacy and retention

The component stores settings and keys in HA config entries, and favourites, schedules, counters, alert identifiers and optional statistics in a private HA Store. These files are not a separate encrypted vault. Protect backups. Removing the integration deletes its own Store. HA Recorder, backups, logs and phone notifications have independent retention. Exclude entities from Recorder if needed under your provider agreement.

Only give access to trusted users. Read access to the availability sensor grants the card view, including home coordinates, saved destinations, schedules and authorised cameras. All edits and address queries require administrator rights. With public tiles enabled, the browser shares the visible area, IP address and Home Assistant site origin with OpenStreetMap. The referrer excludes dashboard paths and query strings. Disable public tiles in the card editor where necessary. When reporting problems, redact coordinates, identifiers, action names and keys.
