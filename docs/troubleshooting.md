# Troubleshooting

| Symptom | Check |
| --- | --- |
| Integration missing | Confirm the exact path `custom_components/motor_traffic_watch_za/manifest.json` directly underneath the HA configuration directory. Restart Core. Check system logs for the domain. |
| Card missing | Complete integration setup first. Hard refresh the frontend or reset the Companion frontend cache. The card is registered as an extra JS module. Avoid duplicate resource entries. |
| Setup rejects location | Check home latitude and longitude. Use negative latitude and positive longitude for South Africa. Reload after a home-location change. |
| Map only | Choose an incident provider, enable a route during the current window or add a road sample. Text search and routing need TomTom. Coordinate search needs no key. |
| Map shows Access blocked or HTTP 403 | Update to v1.0.1 or later and refresh the dashboard. Check that the browser or proxy allows the site origin as the referrer for `https://tile.openstreetmap.org`. The card pauses requests after a 403 and keeps markers visible. If the block persists, disable public tiles in the card editor and review the [OpenStreetMap tile policy](https://operations.osmfoundation.org/policies/tiles/). |
| HTTP 429 on the map | The tile service has limited requests. Leave public tiles off until the limit clears. Avoid repeated reloads. |
| Base tiles unavailable | Check browser connectivity and filtering for `tile.openstreetmap.org`. Confirm the editor permits public tiles. Traffic markers and provider reports work independently of the basemap. |
| HTTP 401 or 403 | Verify the application key, permitted products, region, licence and restrictions in the provider console. Re-enter the key in Configure. A cooldown can persist across reloads. |
| HTTP 400, 404 or invalid response | Check route endpoints, provider availability and supported API versions. A location may have no supported road. Try a nearby major road and review the Settings status. |
| Rate limited or cap reached | Check the retry time and monthly counts. Lengthen the interval or shorten monitoring windows. Check the actual provider account before increasing caps. |
| Route unavailable | Check weekday, time zone and window. Equal start and end means all day. Enter coordinates in latitude, longitude order. Live estimates require routable endpoints and an enabled Routing API. |
| No notifications | Check the Companion action in Developer tools, phone permissions, quiet hours and schedule. Listen for `motor_traffic_watch_za_alert` to distinguish monitoring from delivery. Repeated reports are suppressed. |
| No photos | Verify permission, API key, camera discovery, radius, provider flags, URL eligibility, file format and rate limit. Some areas have no supplied images. Access restrictions must be respected. |
| Empty statistics | Check history permission and schedule. Wait for distinct successful polls. Log actual trips to see total time lost. |
| Offline or delayed | Check HA connectivity and the last successful request. Automatic retries resume on scheduled checks after any cooldown. Unavailable reports are never evidence of clear roads. |

For a bug report include HA version, card version, browser, active tab, provider product and the sanitised error. Remove key-bearing URLs, personal locations and camera images. Do not upload your configuration storage.
