import L from "leaflet";
import { avoidedClosures } from "./avoidance.js";
import leaflet from "leaflet/dist/leaflet.css";
import css from "./style.css";
import mark from "./mark.svg";

const domain = "motor_traffic_watch_za",
  tag = "motor-traffic-watch-za",
  tabs = [
    "Overview",
    "Live Traffic",
    "My Routes",
    "Incidents",
    "Cameras",
    "Statistics",
    "Settings",
  ];
const paths = [
  "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",
  "M5 15a3 3 0 1 1 0 6 3 3 0 1 1 0-6M19 3a3 3 0 1 1 0 6 3 3 0 1 1 0-6M8 18h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9",
  "M12 3 1 21h22zM12 10v4m0 3v.2",
  "M3 6h12v12H3zM15 10l6-3v10l-6-3z",
  "M4 21V12m8 9V3m8 18V8",
  "M4 6h4m4 0h8M4 12h10m4 0h2M4 18h2m4 0h10M8 4h4v4H8zM14 10h4v4h-4zM6 16h4v4H6z",
  "M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
  "M12 3v18M3 12h18",
  "M4 9h16v7H4zM5 16v4m14-4v4M4 9l3-5h10l3 5M7 12h1m8 0h1",
  "M10 4 6 20m8-16 4 16M12 4v4m0 4v2m0 4v2",
];
const icons = [
  "view-dashboard-outline",
  "map-outline",
  "map-marker-path",
  "alert-outline",
  "cctv",
  "chart-bar",
  "tune",
  "fullscreen",
  "plus",
  "car-outline",
  "road-variant",
  "dots-horizontal",
  "crosshairs-gps",
  "layers-outline",
  "star-outline",
  "home-outline",
  "magnify",
  "car-emergency",
  "minus-circle-outline",
  "traffic-cone",
  "traffic-light",
  "weather-pouring",
  "car-multiple",
  "clock-outline",
  "star",
  "road-variant",
];
paths.push(
  "M4 12h1m6 0h1m6 0h1",
  "M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M13 12h-2",
  "M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5",
  "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  "M2 11l10-8 10 8M5 10v11h14V10M10 21v-7h4v7",
  "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
  "M3 12h18v7H3zM4 12l3-5h10l3 5M12 5V2M4 4l1 1m15-1-1 1M6 15h1m10 0h1",
  "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M6 12h12",
  "M3 21h18M5 21l6-18h2l6 18M9 10h6M7 15h10",
  "M7 2h10v20H7zM12 6h.1M12 12h.1M12 18h.1",
  "M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11 1 4 4 0 0 1 0 8M8 16l-2 5m7-5-2 5m7-5-2 5",
  paths[9],
  "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  paths[10],
);
const kindIcon = (kind) =>
  ({
    Accident: 17,
    "Road closure": 18,
    "Lane closure": 25,
    Roadworks: 19,
    "Traffic light failure": 20,
    Weather: 21,
    Flood: 21,
    Congestion: 22,
    "Broken-down vehicle": 9,
  })[kind] ?? 3;
const themes = {
  auto: "Home Assistant (default)",
  midnight: "Midnight",
  light: "Light",
  charcoal: "Dark",
};
const normalizeConfig = (v) => ({
  ...TrafficCard.getStubConfig(),
  ...v,
  theme:
    v.theme === "dark"
      ? "midnight"
      : Object.hasOwn(themes, v.theme)
        ? v.theme
        : "auto",
});
const ico = (i) =>
  customElements.get("ha-icon")
    ? `<ha-icon aria-hidden="true" class="ico" icon="mdi:${icons[i]}"></ha-icon>`
    : '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      paths[i] +
      '"/></svg>';
const esc = (v) =>
  String(v ?? "—").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const time = (v, date = false, seconds = false) => {
  if (!v) return "—";
  const d = new Date(typeof v === "number" ? v * 1000 : v);
  return isNaN(+d)
    ? esc(v)
    : d.toLocaleString("en-ZA", {
        timeZone: "Africa/Johannesburg",
        hour: "2-digit",
        minute: "2-digit",
        ...(seconds ? { second: "2-digit" } : {}),
        hourCycle: "h23",
        ...(date ? { day: "numeric", month: "short" } : {}),
      });
};
const levels = {
  "Free flow": "#14bf8d",
  Moderate: "#f6ab27",
  Heavy: "#ee4c49",
  Severe: "#9c113a",
  Unknown: "#8694a8",
};
const tint = (s) =>
  ({
    "Free flow": "mint",
    Moderate: "amber",
    Heavy: "red",
    Severe: "severe",
    Unknown: "muted",
    Available: "mint",
    Idle: "muted",
    Major: "red",
    "Road closure": "red",
    Accident: "red",
  })[s] || "blue";
const badge = (s, c = tint(s)) =>
  '<span class="tag" style="--t:var(--' +
  c +
  ')"><i class="dot"></i>' +
  esc(s) +
  "</span>";
const mins = (v) => (v == null ? "—" : Math.round(v * 10) / 10 + " min");
const sectionDelay = (v) => {
  if (!Number.isFinite(v) || v < 0) return "Delay unavailable";
  return v === 0 ? "No delay" : "+" + mins(v) + " delay";
};
const button = (a, label, cl = "", i = -1) =>
  '<button type="button" data-do="' +
  esc(a) +
  '" class="' +
  cl +
  '">' +
  (i < 0 ? "" : ico(i)) +
  label +
  "</button>";
const tile = (i, c = "blue") =>
  '<span class="tile" style="--t:var(--' + c + ')">' + ico(i) + "</span>";
const empty = (t) => '<div class="empty">' + t + "</div>";
const info = (o) =>
  '<div class="info">' +
  Object.entries(o)
    .map(
      ([k, v]) =>
        "<div><small>" + esc(k) + "</small><b>" + esc(v) + "</b></div>",
    )
    .join("") +
  "</div>";
const gauge = (r) =>
  `<div class="gauge"><svg viewBox="0 0 110 94"><path d="M22 81a42 42 0 1 1 66 0" stroke="var(--line)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 81a42 42 0 1 1 66 0" pathLength="100" stroke="${levels[r.level]}" stroke-dasharray="${Math.min(100, (r.speed || 0) / 1.2)} 100" stroke-width="9" stroke-linecap="round" fill="none"/></svg><b>${r.speed ?? "—"}</b><small>km/h avg</small></div>`;
const ago = (ts) => {
  const minutes = Math.floor((Date.now() / 1000 - ts) / 60);
  return !ts
    ? "unknown"
    : minutes < 1
      ? "just now"
      : minutes < 60
        ? minutes + " min ago"
        : minutes < 1440
          ? Math.floor(minutes / 60) + " h ago"
          : Math.floor(minutes / 1440) + " d ago";
};
const routeFreshness = (trip) =>
  `<small class="estimate"><strong>${trip.cached ? "Cached estimate" : "TomTom estimate"}</strong> · <span data-ts="${trip.at}">${ago(trip.at)}</span> · ${time(trip.at, true)} SAST${trip.refresh_at ? `<span data-refresh="${trip.refresh_at}"></span>` : ""}</small>`;
const savedReports = (route, covered) => {
  const hazards = route.hazards || [];
  const ids = new Set(hazards.map((h) => h.id).filter(Boolean));
  // The disruption sensor uses the combined list. Only the routing response
  // can confirm which sections affect the suggested route.
  const nearby = route.events.filter(
    (e) => e.source !== "TomTom Routing" && !ids.has(e.id),
  );
  return `<div class="saved-reports">
    <h3>On this route · ${hazards.length}</h3>
    ${hazards.map((h) => `<p>${esc(h.kind)} · ${esc(h.start_km)} km from start · ${sectionDelay(h.delay)}</p>`).join("") || "<small>No traffic sections reported by TomTom Routing</small>"}
    <h3>Nearby reports · ${covered ? nearby.length : "Unavailable"}</h3>
    ${covered ? `<small>Within 250 m of the route · Impact unconfirmed</small>${nearby.map((e) => `<p>${esc(e.kind)} · ${esc(e.road)}</p>`).join("")}` : ""}
  </div>`;
};
const delayBadge = (v) =>
  v == null
    ? ""
    : badge(
        v > 0 ? "+" + mins(v) : "No delay",
        v >= 10 ? "red" : v > 0 ? "amber" : "mint",
      );
const skeleton =
  '<div class="skeleton" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';
const pointText = (p) => (p ? p.join(", ") : "Home");
const input = (name, label, value, type = "text", more = "") =>
  `<label>${label}<input name="${name}" type="${type}" value="${esc(value)}" ${more} required></label>`;
const parsePoint = (s) => {
  if (!s || s.toLowerCase().trim() === "home") return null;
  let a = s.split(",").map(Number);
  if (a.length !== 2 || !a.every(Number.isFinite))
    throw Error("Use latitude, longitude or Home");
  return a;
};
class TrafficCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement(tag + "-editor");
  }
  static getStubConfig() {
    return {
      theme: "auto",
      compact: false,
      home: true,
      tiles: true,
      tab: "Overview",
    };
  }
  getCardSize() {
    return 12;
  }
  getGridOptions() {
    return { columns: 36, rows: "auto", min_columns: 6 };
  }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.tab = 0;
    this.layers = {
      routes: true,
      roads: true,
      events: true,
      cameras: true,
      radius: true,
    };
    this.hiddenKinds = new Set();
    this.mapStyle = "auto";
    this.photos = new Map();
    this.filter = "All";
    this.origin = "home";
    this.nearMode = false;
    this.gpsPending = false;
    this.resumeNear = () => {
      if (!document.hidden && this.nearMode) this.read();
    };
    this.revision = 0;
    this.shadowRoot.innerHTML =
      "<style>" +
      leaflet.replace(/url\([^)]+\)/g, "none") +
      "\n" +
      css +
      "</style><main></main>";
    this.main = this.shadowRoot.querySelector("main");
    this.main.addEventListener("click", (e) => {
      const el = e.target.closest("[data-do]");
      if (el) this.action(el.dataset.do, el);
    });
    this.main.addEventListener("submit", (e) => {
      e.preventDefault();
      this.submit(e.target);
    });
    this.main.addEventListener("input", (e) => {
      if (e.target.name === "query") this.query = e.target.value;
    });
    this.main.addEventListener("change", (e) => {
      let el = e.target;
      if (el.dataset.layer) {
        this.layers[el.dataset.layer] = el.checked;
        const types = this.main.querySelector("fieldset");
        if (types) types.disabled = !this.layers.events;
        this.draw();
      }
      if (el.dataset.kind) {
        if (el.checked) this.hiddenKinds.delete(el.dataset.kind);
        else this.hiddenKinds.add(el.dataset.kind);
        this.draw();
      }
      if (el.name === "mapStyle") {
        this.mapStyle = el.value;
        this.theme();
      }
      if (el.name === "radius" && !this.busy) {
        this.nearRadius = Number(el.value) || undefined;
        this.revision++;
        this.view = this.nearData = this.nearError = null;
        this.render();
        this.readNear();
      }
      if (el.name === "origin" && !this.busy) this.origin = el.value;
      if (el.name === "filter") {
        this.filter = el.value;
        this.render();
      }
    });
  }
  setConfig(v) {
    this.config = normalizeConfig(v);
    this.toggleAttribute("compact", !!this.config.compact);
    this.tab = Math.max(0, tabs.indexOf(v.tab));
    this.resetMode(false);
    this.theme();
    this.render();
  }
  set hass(h) {
    if (this._h && this._h.user?.id !== h.user?.id) {
      this.resetMode(false);
      this.photos.clear();
      this.data = null;
      this.tab = 0;
      this.started = false;
      this.render();
    }
    this._h = h;
    this.theme();
    if (!this.started && this.isConnected) this.start();
  }
  theme() {
    const theme = this.config?.theme ?? "auto";
    if (this.dataset.theme !== theme) this.dataset.theme = theme;
    const light =
      theme === "light" ||
      (theme === "auto" && this._h?.themes?.darkMode !== true);
    this.toggleAttribute("light", light);
    this.toggleAttribute(
      "dark-map",
      this.mapStyle === "dark" || (this.mapStyle === "auto" && !light),
    );
  }
  connectedCallback() {
    if (this._h) this.start();
  }
  disconnectedCallback() {
    this.started = false;
    document.removeEventListener("visibilitychange", this.resumeNear);
    this.resetMode(false);
    clearInterval(this.timer);
    this.cleanup();
  }
  cleanup() {
    this.resize?.disconnect();
    this.map?.remove();
    this.group = this.incidentGroup = null;
    this.routePins = this.leaders = null;
    this.map = null;
  }
  start() {
    if (this.started) return;
    this.started = true;
    document.addEventListener("visibilitychange", this.resumeNear);
    this.read();
    this.scheduleReads();
  }
  scheduleReads() {
    clearInterval(this.timer);
    if (!this.started) return;
    // Only recheck HA while pending. The backend enforces the phone cooldown.
    this.timer = setInterval(
      () => {
        if (!document.hidden) {
          this.updateTimes();
          this.read();
        }
      },
      this.gpsPending ? 5000 : 30000,
    );
  }
  setPending(pending) {
    if (this.gpsPending === pending) return;
    this.gpsPending = pending;
    this.scheduleReads();
  }
  call(action, item = {}) {
    return this._h.callWS({ type: domain + "/card", action, item });
  }
  async read() {
    if (
      this.busy ||
      this.editing ||
      this.shadowRoot.activeElement?.matches(
        "input:not([type=checkbox]),select:not([name=mapStyle])",
      ) ||
      this.shadowRoot.fullscreenElement ||
      this.main.classList.contains("expanded")
    )
      return;
    if (
      this.preview ||
      this.results?.length ||
      (this.selected && this.tab === 1)
    )
      return;
    if (this.nearMode) return this.readNear();
    const token = this.revision;
    try {
      const d = await this.call("read");
      if (token !== this.revision || this.preview || this.results?.length)
        return;
      if (
        this.busy ||
        this.editing ||
        !this.isConnected ||
        this.shadowRoot.activeElement?.matches(
          "input:not([type=checkbox]),select:not([name=mapStyle])",
        ) ||
        this.shadowRoot.fullscreenElement ||
        this.main.classList.contains("expanded")
      )
        return;
      const changed =
        this.data?.checked !== d.checked ||
        Date.now() / 1000 - d.checked > 180 ||
        this.tab === 6 ||
        this.offline ||
        (!this.map && this.tab < 2);
      this.data = d;
      this.offline = false;
      if (changed) this.render();
    } catch {
      if (token !== this.revision) return;
      this.offline = true;
      this.render();
    }
  }
  resetMode(near) {
    this.revision++;
    this.setPending(false);
    this.nearMode = near;
    this.nearRadius = undefined;
    this.more = false;
    this.activeOnly = false;
    this.query =
      this.nearData =
      this.nearError =
      this.preview =
      this.results =
      this.selected =
      this.destName =
      this.view =
      this.focus =
      this.editing =
        null;
    this.filter = "All";
    this.origin = near ? "gps" : "home";
  }
  async readNear() {
    if (
      !this.nearMode ||
      !this.data?.near_enabled ||
      this.nearRead === this.revision
    )
      return;
    const token = ++this.revision;
    this.nearRead = token;
    try {
      const next = await this.call("near", {
        near_view: !document.hidden,
        ...(this.nearRadius ? { radius: this.nearRadius } : {}),
      });
      if (
        token !== this.revision ||
        this.busy ||
        this.preview ||
        this.selected ||
        this.results?.length ||
        !this.isConnected
      )
        return;
      const old = this.nearData;
      this.setPending(false);
      if (
        old?.updated === next.updated &&
        old?.last === next.last &&
        old?.notice === next.notice &&
        old?.radius === next.radius &&
        old?.configured_radius === next.configured_radius &&
        old?.accuracy === next.accuracy &&
        old?.notifications === next.notifications
      )
        return;
      if (old?.updated !== next.updated || old?.radius !== next.radius)
        this.view = null;
      this.nearData = next;
      this.nearError = null;
    } catch (e) {
      if (token !== this.revision) return;
      const pending = e.code === "gps_pending";
      if (pending && this.gpsPending && this.nearError === e.message) return;
      this.setPending(pending);
      this.nearData = null;
      this.nearError = e.message || "Near Me unavailable";
    } finally {
      if (this.nearRead === token) this.nearRead = null;
    }
    this.render();
  }
  updateTimes() {
    const now = Date.now() / 1000;
    for (const el of this.main.querySelectorAll("[data-ts]")) {
      const ts = +el.dataset.ts;
      const expired = el.classList.contains("gps-age") && now - ts > 900;
      const stale = el.hasAttribute("data-ttl") && now - ts >= +el.dataset.ttl;
      el.textContent =
        (expired ? "Expired · " : "") + ago(ts) + (stale ? " · Stale" : "");
      el.classList.toggle("expired", expired || stale);
    }
    for (const el of this.main.querySelectorAll("[data-refresh]")) {
      const at = +el.dataset.refresh;
      el.textContent =
        now >= at
          ? this.preview
            ? "Refresh available"
            : "Awaiting scheduled check"
          : `Cache expires at ${time(at, false, true)} SAST`;
    }
  }
  header(status, colour, area) {
    const ts = area?.incidents_at;
    const name = area?.provider === "itraffic" ? "i-TRAFFIC" : "Incidents";
    const interval = this.data.usage?.find((v) => v.name === name)?.interval;
    return `<header>${mark}<div class="grow"><h1>Motor Traffic Watch ZA</h1><div class="sub status">
      <span style="--t:var(--${colour})"><i class="dot"></i> ${status}</span>
      ${area?.provider && area.provider !== "none" ? `<span class="traffic-age">Traffic ${ts ? `<span title="${time(ts, true)} SAST" data-ts="${ts}" data-ttl="${interval ? interval * 60 : Infinity}">${ago(ts)}</span>` : "unavailable"}</span>` : ""}
      ${area?.radius ? `<span>${area.radius} km</span>` : ""}
      ${!this.nearMode && area?.checked ? `<span title="${time(area.checked, true)} SAST">Checked <span data-ts="${area.checked}">${ago(area.checked)}</span></span>` : ""}
      </div></div>${this.modeSwitch()}</header>`;
  }
  navigation(d) {
    const tabButton = (i, label = tabs[i]) =>
      button("tab:" + i, label, this.tab === i ? "active" : "", i);
    const extra = [...(d.camera_access ? [4] : []), 5, 6]
      .map((i) => tabButton(i))
      .join("");
    return `<nav aria-label="Traffic views">${tabButton(0)}${tabButton(1, '<span class="wide">Live Traffic</span><span class="narrow">Map</span>')}${tabButton(2, '<span class="wide">My Routes</span><span class="narrow">Routes</span>')}${tabButton(3)}<div class="wide">${extra}</div><button class="narrow ${this.tab >= 4 || this.more ? "active" : ""}" aria-expanded="${!!this.more}" data-do="more">${ico(11)}More</button></nav>${this.more ? `<div class="narrow extras">${extra}</div>` : ""}`;
  }
  modeSwitch() {
    return `<div class="modes" role="group" aria-label="Monitoring area"><button data-do="mode:home" aria-pressed="${!this.nearMode}">${ico(15)}Home</button><button data-do="mode:near" aria-pressed="${this.nearMode}">${ico(12)} Near Me</button></div>`;
  }
  renderNear() {
    const d = this.nearData;
    const refresh = this.data.gps_refresh;
    const message =
      this.nearError ||
      (this.data.near_enabled
        ? refresh
          ? "Checking GPS and waiting for a fresh phone report if needed…"
          : "Checking phone location…"
        : "Choose your Companion App tracker in the integration options. Near Me requires permission to read that tracker.");
    const opened = [...this.main.querySelectorAll("details[open]")].map(
      (el) => el.dataset.key,
    );
    const radius = d?.configured_radius ?? d?.radius;
    const waiting =
      this.gpsPending || (!this.nearError && !d && this.data.near_enabled);
    this.main.innerHTML = `${this.header(d ? "Near Me" : waiting ? "Checking GPS" : "Near Me unavailable", d ? "mint" : "amber", d)}
      <div class="error" role="alert" style="color:var(--amber)"></div>
      ${typeof refresh === "boolean" ? `<div class="row"><button type="button" data-do="gps-refresh" aria-pressed="${refresh}">Silent GPS refresh · ${refresh ? "On" : "Off"}</button><small class="grow">Requests a fresh location when GPS expires. Alert settings stay separate.</small></div>` : ""}
      ${
        !d
          ? `<div class="message ${waiting ? "waiting" : ""}" role="status">${esc(message)}${this.gpsPending ? "<br>Near Me checks Home Assistant every 5 seconds while visible. The map will return automatically." : ""}</div>${waiting ? skeleton : ""}<div class="actions">${this.nearRadius ? button("reset-radius", "Use configured radius") : ""}${this.nearError && !this.gpsPending ? button("retry", "Retry") : ""}<a href="/config/integrations/integration/motor_traffic_watch_za">Integration options</a></div>`
          : `<div class="stack">
        <div class="row gps">
          <div><strong>${d.events.length} nearby report${d.events.length === 1 ? "" : "s"}</strong>
          <small>GPS · ${time(d.updated)} SAST${d.accuracy ? " · ±" + Math.round(d.accuracy) + " m" : ""} · <span class="gps-age" data-ts="${d.updated}">${ago(d.updated)}</span></small>
          <small>Traffic · ${time(d.last)} SAST</small></div>
          ${this.preview || this.selected || this.results?.length ? "" : `<label>View radius<select name="radius"><option value="">Default (${radius} km)</option>${Array.from({ length: 45 }, (_, i) => `<option value="${i + 1}" ${this.nearRadius === i + 1 ? "selected" : ""}>${i + 1} km</option>`).join("")}</select></label>`}
          ${badge(d.notifications ? "Proximity alerts on · " + radius + " km" : "Proximity alerts off", d.notifications ? "mint" : "muted")}
        </div>
        ${d.notice ? empty(esc(d.notice)) : ""}
        ${this.mapBox(true)}
        ${this.preview ? "" : this.incidents(d)}
      </div><footer><span>${d.provider === "tomtom" ? "© TomTom" : "SANRAL i-TRAFFIC"}${this.preview && d.provider !== "tomtom" ? " · © TomTom Routing" : ""}</span><span>v${esc(this.data.version)}</span></footer>`
      }`;
    if (d) {
      this.updateTimes();
      for (const el of this.main.querySelectorAll("details"))
        el.open = opened.includes(el.dataset.key);
      this.initMap();
    }
  }
  error(e) {
    const output = this.main.querySelector(".error");
    if (output) output.textContent = e.message || "Request failed";
  }
  async save(action, item) {
    this.busy = true;
    try {
      this.data = await this.call(action, item);
      this.editing = null;
      this.render();
    } finally {
      this.busy = false;
    }
  }
  async action(cmd, el) {
    if (this.busy) return;
    let [act, k] = cmd.split(":");
    let d = this.data;
    try {
      if (act === "reset-radius") {
        this.nearRadius = undefined;
        this.nearError = null;
        this.render();
        await this.readNear();
        return;
      }
      if (act === "more") {
        this.more = !this.more;
        const nav = this.main.querySelector("nav");
        if (nav.nextElementSibling?.matches(".extras"))
          nav.nextElementSibling.remove();
        nav.outerHTML = this.navigation(d);
        this.main
          .querySelector("[data-do=more]")
          .focus({ preventScroll: true });
        return;
      }
      if (act === "mode") {
        if ((k === "near") === this.nearMode) return;
        this.resetMode(k === "near");
        this.tab = this.nearMode ? 1 : 0;
        this.render();
        await this.read();
        return;
      }
      if (act === "gps-refresh") {
        const token = ++this.revision;
        this.busy = true;
        try {
          const settings = await this.call("set_gps_refresh", {
            enabled: !d.gps_refresh,
          });
          if (token !== this.revision || !this.isConnected) return;
          d.gps_refresh = settings.gps_refresh;
          this.setPending(false);
          this.nearError = null;
          this.render();
        } finally {
          this.busy = false;
        }
        await this.read();
        return;
      }
      if (act === "check") {
        this.busy = true;
        const token = ++this.revision;
        this.main.querySelector(".error").textContent = "Checking route…";
        try {
          const trip = await this.call("check_route", {
            origin: this.origin,
            destination: this.selected,
            near_view: this.nearMode && !document.hidden,
          });
          if (token !== this.revision || !this.isConnected) return;
          const area = this.nearMode ? this.nearData : d;
          const interval = d.usage?.find(
            (v) => v.name === "Incidents",
          )?.interval;
          this.preview = {
            ...trip,
            avoided: avoidedClosures(trip, area, Date.now() / 1000, interval),
          };
          this.view = null;
          this.render();
        } finally {
          this.busy = false;
        }
        return;
      }
      if (act === "cleartrip") {
        this.query = null;
        this.preview =
          this.selected =
          this.destName =
          this.results =
          this.view =
            null;
        this.render();
        await this.read();
        return;
      }
      if (act === "hazard" || act === "avoided") {
        const h = (
          act === "hazard" ? this.preview.hazards : this.preview.avoided
        )[k];
        const bounds = L.latLngBounds(h.line);
        if (act === "avoided") {
          bounds
            .extend(this.preview.line[h.segment])
            .extend(this.preview.line[h.segment + 1]);
        }
        this.map.fitBounds(bounds, { maxZoom: 15, padding: [30, 30] });
        this.map.getContainer().scrollIntoView({ block: "center" });
        return;
      }
      if (act === "tab") {
        this.preview = this.destName = null;
        this.results = null;
        this.more = false;
        this.query = null;
        this.activeOnly = cmd === "tab:2:active";
        this.tab = +k;
        this.editing = null;
        this.focus = null;
        this.selected = null;
        this.view = null;
        this.filter =
          cmd === "tab:3:closures"
            ? d.provider === "tomtom" && d.closures?.certain_sections != null
              ? "Certain closures"
              : "Road closure"
            : cmd === "tab:3:probable"
              ? "Probable closures"
              : "All";
      }
      if (act === "retry") {
        await this.read();
        return;
      }
      if (act === "exit") {
        this.main.classList.remove("expanded");
        this.main.querySelector(".zoomed")?.classList.remove("zoomed");
        el.remove();
        return;
      }
      if (act === "full") {
        const target = k === "map" ? this.map.getContainer() : el;
        if (target.requestFullscreen && document.fullscreenEnabled)
          await target.requestFullscreen();
        else {
          this.main.classList.add("expanded");
          target.classList.add("zoomed");
          this.main.insertAdjacentHTML(
            "beforeend",
            button("exit", "Close", "exit"),
          );
        }
        return;
      }
      if (act === "fit") {
        this.view = null;
        if (this.preview) {
          this.render();
          return;
        }
        this.query = this.results = this.destName = null;
        this.focus = null;
        this.selected = null;
      }
      if (act === "view") {
        this.tab = 1;
        this.layers.routes = true;
        this.selected = null;
        this.focus = d.routes[k];
        this.view = null;
      }
      if (act === "pin") {
        this.tab = 1;
        const event = (this.nearMode ? this.nearData : d).events[k];
        this.selected = event.point;
        this.destName = event.road;
        this.view = null;
      }
      if (act === "layers") {
        this.showLayers = !this.showLayers;
        this.main.querySelector(".layer-options").hidden = !this.showLayers;
        el.setAttribute("aria-expanded", this.showLayers);
        return;
      }
      if (act === "cancel-place") {
        this.selection();
        return;
      }
      if (act === "favourite") {
        const places = this.places();
        const i = places.findIndex(
          (p) => pointText(p.point) === pointText(this.selected),
        );
        if (i >= 0) {
          places.splice(i, 1);
          this.savePlaces(places);
        } else {
          const el = this.main.querySelector(".selection");
          el.innerHTML = `<form class="actions maptools" id="place">${input("name", "Favourite name · this browser only", (this.destName || "").slice(0, 80), "text", 'maxlength="80" autocomplete="off"')}<button class="primary">Save</button>${button("cancel-place", "Cancel", "plain")}</form>`;
          el.querySelector("input").select();
        }
        return;
      }
      if (act === "place") {
        const place = this.places()[k];
        if (!place) throw Error("Favourite unavailable. Refresh the card.");
        this.selected = place.point;
        this.destName = place.name;
        this.results = this.view = this.query = null;
      }
      if (act === "found") {
        this.query = null;
        this.selected = this.results[k].point;
        this.destName = this.results[k].name;
        this.results = null;
        this.view = null;
      }
      if (act === "road" || act === "route") {
        this.activeOnly = false;
        this.tab = 2;
        this.editing = {
          type: act,
          value:
            k === "here"
              ? act === "route"
                ? { destination: this.selected }
                : { point: this.selected }
              : d[act + "s"][k] || {},
        };
      }
      if (act === "cancel") this.editing = null;
      if (act === "delroute" || act === "delroad") {
        if (confirm("Remove this favourite and its history?"))
          await this.save("delete_" + act.slice(3), { id: k });
        return;
      }
      if (act === "trip") {
        const duration = prompt("Completed journey in minutes");
        if (!duration) return;
        const delay = prompt("Minutes lost to congestion during this trip");
        if (delay === null) return;
        if (
          !Number.isInteger(+duration) ||
          !Number.isInteger(+delay) ||
          +duration <= 0 ||
          +duration > 1440 ||
          +delay < 0 ||
          +delay > +duration
        )
          throw Error("Use whole minutes, with delay no longer than the trip");
        this.tab = 5;
        await this.save("trip", { id: k, duration: +duration, delay: +delay });
        return;
      }
      if (act === "star") {
        await this.save("camera", { id: d.cameras[k].id });
        return;
      }
      if (act === "photo") {
        await this.photo(d.cameras[k]);
        return;
      }
      if (act === "cam") {
        this.tab = 4;
        this.cam = d.cameras[k].id;
      }
      this.render();
      if (act === "pin" || act === "view") {
        this.map?.getContainer().scrollIntoView({ block: "nearest" });
      }
    } catch (e) {
      this.error(e);
    }
  }
  async photo(c) {
    const el = this.main.querySelector(
      '[data-photo="' + this.data.cameras.indexOf(c) + '"]',
    );
    if (!el || !c.enabled) return;
    try {
      let v = this.photos.get(c.id);
      if (!v || Date.now() / 1000 - v.checked >= 180) {
        el.textContent = "Checking image…";
        v = await this.call("snapshot", { id: c.id });
        this.photos.set(c.id, v);
      }
      el.innerHTML = `<button type="button" class="plain" data-do="full:photo" aria-label="Fullscreen snapshot"><img class="photo" alt="${esc(c.name)}" src="${esc(v.src)}"></button><small>${v.stale ? "Possibly stale · " : ""}Modified ${time(v.modified, true)} · checked ${time(v.checked)}</small>`;
      el.querySelector("img").onerror = () => {
        el.textContent = "Image unavailable";
      };
    } catch (e) {
      el.textContent = e.message || "Image unavailable";
    }
  }
  async submit(form) {
    if (this.busy) return;
    const f = new FormData(form),
      v = Object.fromEntries(f);
    try {
      if (form.id === "place") {
        const name = v.name.trim();
        if (!name) throw Error("Enter a favourite name.");
        const places = this.places().filter(
          (p) => pointText(p.point) !== pointText(this.selected),
        );
        this.destName = name;
        this.savePlaces([...places, { name, point: this.selected }]);
        return;
      }
      if (form.id === "search") {
        this.results = this.destName = this.selected = null;
        this.origin = v.origin || this.origin;
        if (/^-?[\d.]+\s*,/.test(v.query)) {
          this.selected = parsePoint(v.query);
          this.view = null;
        } else {
          this.busy = true;
          const token = ++this.revision;
          this.main.querySelector(".error").textContent = "Searching…";
          const results = await this.call("search", {
            ...v,
            near_view: this.nearMode && !document.hidden,
          });
          if (token !== this.revision || !this.isConnected) return;
          this.results = results;
        }
        this.render();
        return;
      }
      if (this.editing.value.id) v.id = this.editing.value.id;
      if (form.id === "route") {
        v.origin = parsePoint(v.origin);
        v.destination = parsePoint(v.destination);
        v.days = f.getAll("day").map(Number);
      } else v.point = parsePoint(v.point);
      await this.save(form.id, v);
    } catch (e) {
      this.error(e);
    } finally {
      this.busy = false;
    }
  }
  render() {
    this.main.classList.remove("expanded");
    const d = this.data;
    this.cleanup();
    if (!d || this.offline) {
      this.main.innerHTML =
        "<header>" +
        mark +
        "<h1>Motor Traffic Watch ZA</h1></header>" +
        empty(
          this.offline
            ? "Traffic unavailable · Check Home Assistant and the integration."
            : "Connecting to Home Assistant…",
        ) +
        (this.offline ? button("retry", "Retry") : skeleton);
      return;
    }
    if (this.nearMode) return this.renderNear();
    if (this.tab === 4 && !d.camera_access) this.tab = 0;
    const stale = Date.now() / 1000 - d.checked > 180;
    const status = stale
      ? "Delayed"
      : d.errors.length
        ? "Partial data"
        : d.covered
          ? "Monitoring"
          : d.routes.some((r) => r.at)
            ? "Routes only"
            : "Map only";
    const open = [...this.main.querySelectorAll("details[open]")].map(
      (el) => el.dataset.key,
    );
    this.main.innerHTML = `${this.header(status, stale || d.errors.length ? "amber" : status === "Map only" ? "blue" : "mint", d)}
    ${this.navigation(d)}
    <div class="error" role="alert" style="color:var(--amber)"></div>
    ${stale ? '<div class="message">Refresh delayed. Values below are from the last check.</div>' : ""}
    ${d.errors.length ? '<div class="message">' + d.errors.map(esc).join(" · ") + "</div>" : ""}
    ${[() => this.overview(d), () => this.mapBox(true), () => this.routes(d), () => this.incidents(d), () => this.cameras(d), () => this.stats(d), () => this.settings(d)][this.tab]()}
    <footer><span>Last successful request · ${time(d.last, true)} SAST</span><span>${d.routing ? "© TomTom · " : ""}${d.provider === "itraffic" || d.camera_access ? "SANRAL i-TRAFFIC · " : ""}v${esc(d.version)}</span></footer>`;
    for (let el of this.main.querySelectorAll("details"))
      if (open.includes(el.dataset.key)) el.open = true;
    this.updateTimes();
    if (this.tab < 2) this.initMap();
    if (this.tab === 4)
      for (const c of d.cameras)
        if (d.favourites.includes(c.id) || this.photos.has(c.id)) this.photo(c);
  }
  overview(d) {
    const metric = (i, n, v, s, c) =>
      `<button class="box metric" data-do="tab:${i}">${tile(n, c)}<div><b>${v}</b><span>${s}</span></div></button>`;
    const count = (kind) =>
      d.covered ? d.events.filter((e) => !kind || kind === e.kind).length : "—";
    const c = d.closures;
    const split = d.provider === "tomtom" && c?.probable_sections != null;
    const closureLabel = split ? "Certain closures" : "Road closures";
    const metrics = [
      metric(
        "2:active",
        9,
        d.routes.filter((r) => r.at).length,
        "Active routes",
      ),
      metric(3, 3, count(), "Incidents", "amber"),
      metric(
        "3:closures",
        18,
        split ? c.certain_sections : (c?.sections ?? count("Road closure")),
        closureLabel,
        "red",
      ),
    ];
    if (split)
      metrics.push(
        metric(
          "3:probable",
          3,
          c.probable_sections,
          "Probable closures",
          "amber",
        ),
      );
    return `<div class="metrics${split ? " four" : ""}">${metrics.join("")}</div>
    <div class="split"><div class="stack">${this.mapBox(false)}
    <section><div class="row"><h2>Nearby incidents</h2>${button("tab:3", "View all →", "plain")}</div>${
      d.events
        .slice(0, 4)
        .map(
          (e, i) =>
            `<button class="item" data-do="pin:${i}">${tile(kindIcon(e.kind), tint(e.kind))}<div class="grow">${esc(e.kind)} · ${esc(e.road)}<small>${esc(e.location)}</small></div><small>${e.km} km</small></button>`,
        )
        .join("") || this.noReports()
    }</section></div>
    <div class="stack"><section><div class="row"><h2>My routes</h2>${button("tab:2", "Manage", "plain")}</div>
    ${
      d.routes
        .slice(0, 3)
        .map(
          (r, i) =>
            `<button class="item" data-do="view:${i}">${gauge(r)}<div class="grow">${esc(r.name)}<div class="num">${mins(r.minutes)}</div><small>${r.error ? esc(r.error) : "ETA " + time(r.arrival) + " "}</small><div class="actions">${badge(r.level)}${r.error ? "" : delayBadge(r.delay)}</div></div></button>`,
        )
        .join("") ||
      empty("Save a journey to monitor its travel time.") +
        button("route", "Add route", "primary", 8)
    }</section>
    <section><div class="row"><h2>Favourite roads</h2>${button("road", "Add", "plain", 8)}</div>${this.roadList(false)}</section></div></div>`;
  }
  noReports() {
    return empty(
      (this.nearMode ? this.nearData : this.data).covered
        ? "No reports returned in this radius."
        : "Incident data unavailable. Check your provider in Settings.",
    );
  }
  roadList(edit) {
    return (
      this.data.roads
        .map(
          (r, i) =>
            `<div class="item">${tile(10)}<div class="grow"><b>${esc(r.name)}</b><small>${r.speed != null ? r.speed + " km/h · " : ""}${r.count ?? "—"} ${r.count === 1 ? "report" : "reports"}</small></div>${badge(r.status)}${edit ? button("road:" + i, "Edit", "plain") : ""}</div>`,
        )
        .join("") || empty("Track a highway, local road or interchange.")
    );
  }
  avoidancePanel(avoided) {
    if (!avoided.length) return "";
    const area = this.nearMode ? this.nearData : this.data;
    return `<aside class="avoidance" aria-label="Nearby road closures">
      <h3>${ico(18)} ${avoided.length === 1 ? "Nearby road closure" : "Nearby road closures · " + avoided.length}</h3>
      <p>${avoided.length === 1 ? "Your suggested route avoids this reported section." : "Your suggested route avoids these reported sections."}</p>
      ${avoided.map((e, i) => button("avoided:" + i, `<span class="grow"><b>${esc(e.road)}</b>${e.location && e.location !== e.road ? `<small>${esc(e.location)}</small>` : ""}</span><span>≈ ${e.km.toFixed(1)} km from route</span>${ico(1)}`, "item")).join("")}
      <small>TomTom · Certain closures · ${this.nearMode ? "Near Me" : "Home"} reports at ${time(area.incidents_at)} SAST. Select a road to see the dashed amber section. TomTom does not specify why it chose this route.</small>
    </aside>`;
  }
  tripPanel() {
    const trip = this.preview;
    return `<div class="stack journey">
      <div class="row"><h3>${this.origin === "gps" ? "Companion GPS" : "Home"} → ${esc(this.destName || pointText(this.selected))}</h3><div class="actions">${button("check", "Recheck")}${button("cleartrip", "Close route")}</div></div>
      ${delayBadge(trip.traffic_delay ?? trip.delay)}
      ${info({ Distance: trip.km + " km", "Travel time": mins(trip.minutes), Arrival: time(trip.arrival) + " SAST", [trip.traffic_delay != null ? "Traffic delay" : "Extra vs " + (trip.baseline || "normal")]: mins(trip.traffic_delay ?? trip.delay) })}
      ${routeFreshness(trip)}
      <h3>On this route · ${trip.hazards.length}</h3>
      ${trip.hazards.map((h, i) => button("hazard:" + i, `<b>${i + 1} · ${esc(h.kind)}</b><span>${h.start_km} km from start${h.delay != null ? " · " + mins(h.delay) + " delay" : ""}</span>`, "item")).join("") || empty("TomTom reported no traffic sections on this route.")}
      <small>Only traffic sections assigned to the suggested route count here.</small>
      ${this.avoidancePanel(trip.avoided)}
    </div>`;
  }
  get favouritesKey() {
    return this._h.user?.id ? domain + ".places." + this._h.user.id : null;
  }
  places() {
    try {
      const places = JSON.parse(
        localStorage.getItem(this.favouritesKey) || "[]",
      );
      return places.filter(
        (p) =>
          typeof p?.name === "string" &&
          Array.isArray(p.point) &&
          p.point.length === 2 &&
          p.point.every(Number.isFinite),
      );
    } catch {
      return [];
    }
  }
  savePlaces(places) {
    try {
      localStorage.setItem(this.favouritesKey, JSON.stringify(places));
    } catch {
      throw Error(
        "This browser could not save favourites. Check site storage.",
      );
    }
    this.main.querySelector(".error").textContent = "";
    this.main.querySelector(".places").innerHTML = this.placeList();
    this.selection();
  }
  placeList() {
    if (!this.favouritesKey) return "";
    return this.places()
      .map((p, i) => button("place:" + i, esc(p.name), "place", 24))
      .join("");
  }
  layerOptions() {
    const d = this.nearMode ? this.nearData : this.data;
    const layers = { events: "Incidents", radius: "Radius" };
    if (!this.nearMode) {
      layers.routes = "Routes";
      layers.roads = "Watched roads";
      if (d.camera_access) layers.cameras = "Cameras";
    }
    const kinds = new Set(d.events.map((e) => e.kind));
    if (!this.nearMode)
      for (const r of d.routes)
        for (const h of r.hazards || []) kinds.add(h.kind);
    return `<div class="layer-options maptools" ${this.showLayers ? "" : "hidden"}>
    <div class="actions">${Object.entries(layers)
      .map(
        ([k, name]) =>
          `<label><input type="checkbox" data-layer="${k}" ${this.layers[k] ? "checked" : ""}>${name}</label>`,
      )
      .join("")}
    ${this.config.tiles ? `<label>Map style<select name="mapStyle">${["auto", "light", "dark"].map((v) => `<option value="${v}" ${this.mapStyle === v ? "selected" : ""}>${v === "auto" ? "Follow card" : v === "dark" ? "Dark" : "Light"}</option>`).join("")}</select></label>` : ""}</div>
    ${
      kinds.size
        ? `<fieldset class="actions" ${this.layers.events ? "" : "disabled"}><legend>Incident types</legend>${[
            ...kinds,
          ]
            .sort()
            .map(
              (k) =>
                `<label><input type="checkbox" data-kind="${esc(k)}" ${this.hiddenKinds.has(k) ? "" : "checked"}>${ico(kindIcon(k))}${esc(k)}</label>`,
            )
            .join("")}</fieldset>`
        : ""
    }
    </div>`;
  }
  mapBox(live) {
    const controls = !this.preview
      ? `<button type="button" data-do="layers" class="plain" aria-expanded="${!!this.showLayers}">${ico(13)}Layers</button>`
      : "";
    return `<section class="${live ? "live" : ""}"><div class="row maphead"><h2>${this.preview ? "Route check" : "Traffic map"}</h2><div class="actions">${controls}${live ? button("fit", this.nearMode && !this.preview ? "Centre on me" : "Recenter", "plain", 12) : button("tab:1", "Explore", "plain", 1)}${button("full:map", "Full", "", 7)}</div></div>
    ${
      live && !this.preview
        ? `<form id="search" class="actions maptools">
        <label>From <select name="origin" aria-label="Start location"><option value="home">Home</option>${this.data.near_enabled ? `<option value="gps" ${this.origin === "gps" ? "selected" : ""}>Companion GPS</option>` : ""}</select></label>
        <input class="grow" aria-label="Search" placeholder="Destination or lat, lon" name="query" required maxlength="120" value="${esc(this.query || "")}"><button class="primary">${ico(16)}Search</button></form>
    ${this.results ? this.results.map((v, i) => button("found:" + i, esc(v.name), "item")).join("") || empty("No results") : ""}
    <div class="actions places">${this.placeList()}</div>
    <div class="selection"></div>`
        : ""
    }
    ${this.preview ? "" : this.layerOptions()}
    <div class="map"></div>
    ${
      this.preview
        ? this.tripPanel()
        : `<div class="legend">${
            this.nearMode
              ? "Blue marker · Companion GPS"
              : Object.entries(levels)
                  .map(
                    ([s, c]) =>
                      '<span><i style="background:' +
                      c +
                      '"></i>' +
                      s +
                      "</span>",
                  )
                  .join("")
          }</div>
    <p class="sub">${this.nearMode ? "Distances are measured to the nearest reported road segment." : "Colours show route averages and sampled segments only."}${live ? " Tap the map to select a destination." : ""}</p>`
    }
    </section>`;
  }
  selection() {
    if (this.tab !== 1 || this.preview) return;
    const el = this.main.querySelector(".selection");
    const saved =
      this.favouritesKey &&
      this.selected &&
      this.places().some(
        (p) => pointText(p.point) === pointText(this.selected),
      );
    el.innerHTML = this.selected
      ? `<div class="row maptools"><small>${esc(this.destName || pointText(this.selected))}</small><div class="actions">${button("check", "Check route", "primary", 2)}${this.favouritesKey ? button("favourite", saved ? "Remove favourite" : "Save favourite", "", saved ? 24 : 14) : ""}${this.nearMode ? "" : button("route:here", "Route here", "", 1) + button("road:here", "Watch segment", "", 8)}${button("cleartrip", "Clear", "plain")}</div></div>`
      : "";
  }
  addBaseMap(map) {
    const warn = (message) => {
      if (this.map !== map) return;
      const box = map.getContainer();
      let note = box.parentElement.querySelector(".maperr");
      if (!note) {
        note = document.createElement("small");
        note.className = "maperr";
        note.setAttribute("role", "status");
        box.after(note);
      }
      note.textContent = message;
    };
    if (this.tileDenial) {
      warn(this.tileDenial);
      return;
    }
    const layer = L.gridLayer({
      maxZoom: 19,
      updateWhenIdle: true,
      updateWhenZooming: false,
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
    });
    const pending = new Map();
    layer.on("tileunload", ({ tile }) => pending.get(tile)?.abort());
    layer.createTile = ({ x, y, z }, done) => {
      const img = document.createElement("img");
      img.alt = "";
      const controller = new AbortController();
      pending.set(img, controller);
      const load = async () => {
        let url;
        try {
          // Home Assistant defaults to no-referrer. OSM needs an accurate
          // origin, but never the dashboard path, query string or credentials.
          const response = await fetch(
            `https://tile.openstreetmap.org/${z}/${x}/${y}.png`,
            {
              referrerPolicy: "strict-origin",
              credentials: "omit",
              signal: controller.signal,
            },
          );
          // A blocked request can return a valid PNG containing an error.
          if (!response.ok) {
            if ([403, 429].includes(response.status)) {
              this.tileDenial = `OpenStreetMap declined map tiles (HTTP ${response.status}). Tile requests paused. Traffic markers remain available. Check browser filtering before reloading.`;
              warn(this.tileDenial);
              layer.remove();
              return;
            }
            throw new Error("Map tile request failed");
          }
          url = URL.createObjectURL(await response.blob());
          img.src = url;
          await img.decode();
          if (!controller.signal.aborted) done(null, img);
        } catch (error) {
          if (!controller.signal.aborted) {
            warn(
              "Base tiles unavailable. Check browser connectivity and tile permissions. Traffic markers remain available.",
            );
            done(error, img);
          }
        } finally {
          if (url) URL.revokeObjectURL(url);
          pending.delete(img);
        }
      };
      load();
      return img;
    };
    layer.addTo(map);
  }
  initMap() {
    let d = this.nearMode ? this.nearData : this.data;
    const map = (this.map = L.map(this.main.querySelector(".map"), {
      // ResizeObserver handles the card's container, including window resizes.
      maxZoom: 19,
      trackResize: false,
      scrollWheelZoom: false,
      attributionControl: false,
      zoomAnimation: false,
    }));
    L.control.attribution({ prefix: false }).addTo(map);
    if (this.config.tiles) this.addBaseMap(map);
    if (this.view) map.setView(...this.view);
    else if (this.preview)
      map.fitBounds(this.preview.line, { padding: [28, 28], maxZoom: 15 });
    else if (this.selected && this.tab === 1) map.setView(this.selected, 14);
    else if (this.focus?.line && this.tab === 1)
      map.fitBounds(this.focus.line, { padding: [24, 24] });
    else
      map.fitBounds(L.latLng(d.center ?? d.home).toBounds(d.radius * 2000), {
        maxZoom: 15,
      });
    if (!this.preview) map.on("zoomend", () => this.drawIncidents());
    map.on("moveend", () => {
      this.view = [map.getCenter(), map.getZoom()];
      if (this.preview) this.positionRoutePins();
    });
    if (this.tab === 1 && !this.preview)
      map.on("click", (e) => {
        if (this.busy) return;
        this.destName = null;
        this.selected = [e.latlng.lat, e.latlng.lng];
        this.draw();
      });
    this.resize = new ResizeObserver(() => {
      if (this.map === map) map.invalidateSize({ pan: false });
    });
    this.resize.observe(map.getContainer());
    this.draw();
  }
  drawIncidents() {
    const map = this.map;
    this.incidentGroup?.remove();
    if (this.preview || !this.layers.events) return;
    const group = (this.incidentGroup = L.layerGroup().addTo(map));
    const d = this.nearMode ? this.nearData : this.data;
    // Use screen pixels at this zoom so panning doesn't reshuffle markers.
    const bins = new Map(),
      clusters = [];
    const add = (e, html) => {
      if (this.hiddenKinds.has(e.kind)) return;
      const p = map.project(e.point);
      const x = Math.floor(p.x / 44),
        y = Math.floor(p.y / 44);
      let cluster;
      for (let i = x - 1; i <= x + 1 && !cluster; i++)
        for (let j = y - 1; j <= y + 1 && !cluster; j++) {
          cluster = bins
            .get(i + "," + j)
            ?.find((c) => c.anchor.distanceTo(p) < 44);
        }
      if (!cluster) {
        const key = x + "," + y;
        cluster = { anchor: p, items: [] };
        if (!bins.has(key)) bins.set(key, []);
        bins.get(key).push(cluster);
        clusters.push(cluster);
      }
      cluster.items.push({ point: e.point, kind: e.kind, html });
    };
    for (const e of d.events)
      add(
        e,
        `<b>${esc(e.kind)} · ${esc(e.road)}</b><br>${esc(e.description)}<br>${esc(e.location)}<br>${e.km} km · ${esc(e.source)}`,
      );
    if (!this.nearMode && this.layers.routes)
      for (const r of d.routes)
        for (const h of r.hazards || [])
          add(
            h,
            `On route · ${esc(r.name)}<br>${esc(h.kind)} · ${sectionDelay(h.delay)} · TomTom Routing`,
          );
    for (const { items } of clusters) {
      const first = items[0],
        count = items.length;
      const bounds = L.latLngBounds(items.map((e) => e.point));
      const multiple = count > 1;
      const colour = multiple
        ? "#2456a6"
        : first.kind === "Road closure"
          ? "#9c113a"
          : first.kind === "Accident"
            ? "#c03333"
            : "#b74d00";
      const marker = L.marker(first.point, {
        title: multiple ? count + " reports" : first.kind,
        icon: L.divIcon({
          className: "",
          iconSize: [36, 36],
          html: `<span class="pin ${multiple ? "cluster" : "incident"}" style="--pin:${colour}">${multiple ? count : ico(kindIcon(first.kind))}</span>`,
        }),
      }).addTo(group);
      if (
        multiple &&
        map.getZoom() < map.getMaxZoom() &&
        !bounds.getNorthEast().equals(bounds.getSouthWest())
      ) {
        marker.on("click", () =>
          map.setView(
            bounds.getCenter(),
            Math.max(
              map.getZoom() + 1,
              Math.min(
                map.getZoom() + 3,
                map.getBoundsZoom(bounds, false, [64, 64]),
              ),
            ),
          ),
        );
      } else {
        marker.bindPopup(items.map((e) => e.html).join("<hr>"), {
          maxHeight: 190,
          maxWidth: 230,
        });
      }
    }
  }
  positionRoutePins() {
    // Reproject the original anchors on every zoom or resize. Only the labels
    // move. The routing geometry and each popup's section stay unchanged.
    if (!this.routePins) return;
    this.leaders.clearLayers();
    const map = this.map,
      size = map.getSize(),
      occupied = [];
    const free = (p) => occupied.every((q) => q.distanceTo(p) >= 36);
    const fits = (p) =>
      p.x >= 18 &&
      p.x <= size.x - 18 &&
      p.y >= 18 &&
      p.y <= size.y - 32 &&
      (p.x >= 60 || p.y >= 96);
    const place = (anchor) => {
      if (fits(anchor) && free(anchor)) return anchor;
      for (
        let ring = 1;
        ring <= 1 + Math.ceil(Math.hypot(size.x, size.y) / 40);
        ring++
      ) {
        for (let i = 0; i < 8 * ring; i++) {
          const angle = (i * Math.PI) / (4 * ring);
          const p = anchor
            .add([40 * ring * Math.cos(angle), 40 * ring * Math.sin(angle)])
            .round();
          if (fits(p) && free(p)) return p;
        }
      }
      return anchor;
    };
    for (const { point, marker } of this.routePins) {
      const anchor = map.latLngToContainerPoint(point);
      const visible =
        anchor.x >= 0 &&
        anchor.x <= size.x &&
        anchor.y >= 0 &&
        anchor.y <= size.y;
      const pos = visible ? place(anchor) : anchor;
      occupied.push(pos);
      const target = pos === anchor ? point : map.containerPointToLatLng(pos);
      if (!marker.getLatLng().equals(target)) marker.setLatLng(target);
      if (pos !== anchor)
        L.polyline([point, target], {
          color: "#602845",
          weight: 2,
          interactive: false,
          className: "route-leader",
        }).addTo(this.leaders);
    }
  }
  draw() {
    const d = this.nearMode ? this.nearData : this.data,
      m = this.map,
      l = this.layers;
    this.group?.remove();
    const group = (this.group = L.layerGroup().addTo(m));
    const pin = (p, label, color, text) =>
      L.marker(p, {
        title: label,
        icon: L.divIcon({
          className: "",
          iconSize: [29, 29],
          html:
            '<span class="pin" style="--pin:' +
            color +
            ';width:29px;height:29px">' +
            label +
            "</span>",
        }),
      })
        .bindPopup(text)
        .addTo(group);
    if (this.preview) {
      const trip = this.preview;
      this.leaders = L.layerGroup().addTo(group);
      this.routePins = [];
      const routePin = (point, ...args) =>
        this.routePins.push({ point, marker: pin(point, ...args) });
      for (const e of trip.avoided) {
        L.polyline(e.line, {
          color: "#f6ab27",
          weight: 6,
          dashArray: "9 7",
          className: "avoided-section",
        })
          .bindPopup(
            `<b>${esc(e.road)}</b><br>${esc(e.location)}<br>Reported closed · Off route`,
          )
          .addTo(group);
      }
      L.polyline(trip.line, { color: "#258aff", weight: 6 }).addTo(group);
      routePin(
        trip.line[0],
        "A",
        "#1462dc",
        this.origin === "gps" ? "Companion GPS" : "Home",
      );
      routePin(
        trip.line.at(-1),
        "B",
        "#1164d7",
        esc(this.destName || "Destination"),
      );
      trip.hazards.forEach((h, i) => {
        const text = `${esc(h.kind)} · ${esc(h.start_km)} km from start<br><strong>${sectionDelay(h.delay)}</strong>`;
        L.polyline(h.line, { color: "#d93845", weight: 8 })
          .bindPopup(text)
          .addTo(group);
        routePin(h.point, String(i + 1), "#a6173c", text);
      });
      this.positionRoutePins();
      return;
    }
    if (this.nearMode)
      pin(d.center, "◎", "#1462dc", "Companion GPS").setZIndexOffset(500);
    if (l.radius)
      L.circle(d.center ?? d.home, {
        radius: d.radius * 1000,
        color: "#258aff",
        weight: 1.7,
        dashArray: "6 6",
        fillOpacity: 0.045,
        interactive: false,
      }).addTo(group);
    if (!this.nearMode && l.routes)
      for (const r of d.routes) {
        if (!r.line) {
          if (r.destination)
            pin(r.destination, "•", "#677588", esc(r.name) + " · Unavailable");
          continue;
        }
        for (const v of [r, ...r.alternatives])
          L.polyline(v.line, {
            color: levels[v.level],
            weight: v === r ? 6 : 4,
            dashArray: v === r ? null : "6 8",
            opacity: v === r ? 0.95 : 0.72,
          })
            .bindPopup(
              esc(r.name) +
                (v === r ? "" : " · Alternative") +
                "<br>" +
                mins(v.minutes) +
                " · " +
                v.km +
                " km",
            )
            .addTo(group);
        pin(r.line.at(-1), "⚑", "#1164d7", esc(r.name));
      }
    if (!this.nearMode && l.roads)
      for (const r of d.roads)
        if (r.line)
          L.polyline(r.line, { color: levels[r.level], weight: 8 })
            .bindPopup(esc(r.name) + " · " + r.speed + " km/h")
            .addTo(group);
        else if (r.point) pin(r.point, "?", "#677588", esc(r.name));
    if (!this.nearMode && this.config.home) pin(d.home, "⌂", "#1462dc", "Home");
    if (!this.nearMode && d.camera_access && l.cameras)
      d.cameras.forEach((c, i) =>
        pin(
          c.point,
          "◉",
          "#325a84",
          esc(c.name) + button("cam:" + i, "View camera"),
        ),
      );
    this.drawIncidents();
    if (this.selected && this.tab === 1)
      pin(this.selected, "+", "#1462dc", "Selected location").setZIndexOffset(
        600,
      );
    this.selection();
  }
  routes(d) {
    if (this.editing) {
      const { type, value: v } = this.editing;
      return `<section><h2>${v.id ? "Edit" : "Add"} ${type}</h2><form class="stack" id="${type}">
      ${input("name", type === "route" ? "Route name" : "Road, section or interchange", v.name || "", "text", 'maxlength="64"')}
      ${
        type === "route"
          ? `<small>Use Home or decimal latitude, longitude. Find coordinates in Live Traffic.</small>
      <div class="grid">${input("origin", "From", pointText(v.origin))}${input("destination", "To", v.destination === undefined ? "" : pointText(v.destination))}</div>
      <div class="info">${input("start", "Monitor from", v.start || "06:00", "time")}${input("end", "Until", v.end || "09:00", "time")}${input("depart", "Usual departure", v.depart || "07:30", "time")}${input("threshold", "Alert above (min)", v.threshold || 45, "number", 'min="1" max="1440"')}</div>
      <div class="actions maptools">${"Mon Tue Wed Thu Fri Sat Sun"
        .split(" ")
        .map(
          (day, i) =>
            `<label><input name="day" type="checkbox" value="${i}" ${(v.days || [0, 1, 2, 3, 4]).includes(i) ? "checked" : ""}>${day}</label>`,
        )
        .join("")}</div>
      <small>SAST · Equal start and end monitor all day. Saving resets this route’s recorded samples.</small>`
          : `<label>Optional flow sample · latitude, longitude<input name="point" value="${v.point ? esc(pointText(v.point)) : ""}"></label><small>Reports match the exact road name or route number near home. A sample measures the nearest mapped segment.</small>`
      }
      <div class="actions"><button class="primary">Save ${type}</button>${button("cancel", "Cancel")}${v.id ? button("del" + type + ":" + v.id, "Delete", "danger") : ""}</div>
      </form></section>`;
    }
    return `<div class="stack"><div class="row"><h2>${this.activeOnly ? "Active routes" : "My routes"}</h2>${this.activeOnly ? button("tab:2", "Show all routes", "plain") : ""}${button("route", "Add route", "primary", 8)}</div>
    <div class="grid">${
      d.routes
        .map((r, i) =>
          this.activeOnly && !r.at
            ? ""
            : `<section><div class="row"><h3>${esc(r.name)}</h3><div class="actions">${d.history ? button("trip:" + r.id, "Log trip") : ""}${button("route:" + i, "Edit", "plain")}</div></div>
    <small>${r.start}–${r.end} SAST · Usual departure ${r.depart}</small>
    ${
      r.error
        ? empty(esc(r.error))
        : `<div class="row">${gauge(r)}<div><b class="num">${mins(r.minutes)}</b>${badge(r.level)}${delayBadge(r.delay)}</div></div>
    ${info({ [r.baseline + " normal"]: mins(r.normal), "Extra delay": mins(r.delay), Distance: r.km + " km", Arrival: time(r.arrival), "Leave by": time(r.leave, true), "Estimated at": time(r.at) })}
    ${routeFreshness(r)}
    ${savedReports(r, d.covered)}
    ${r.alternatives.map((a) => '<p class="sub">Alternative · ' + mins(a.minutes) + " · " + a.km + " km</p>").join("")}
    ${button("view:" + i, "See on map", "plain", 1)}`
    }</section>`,
        )
        .join("") ||
      empty(
        this.activeOnly
          ? "No active estimates right now. Choose Show all routes to see your schedules."
          : "Add a journey or select a point in Live Traffic.",
      )
    }</div>
    <section><div class="row"><h2>Favourite roads</h2>${button("road", "Add road", "", 8)}</div>${this.roadList(true)}</section></div>`;
  }
  incidents(d) {
    const c = d.closures;
    const split = d.provider === "tomtom" && c?.probable_sections != null;
    const levels = new Map();
    if (split) {
      levels.set("Certain closures", "certain");
      levels.set("Probable closures", "probable");
      if (c.other_sections) levels.set("Other closures", "other");
    }
    const categories = new Set(["All", ...d.events.map((e) => e.kind)]);
    if (c) categories.add("Road closure");
    for (const name of levels.keys()) categories.add(name);
    if (!categories.has(this.filter)) this.filter = "All";
    const level = levels.get(this.filter);
    const matches = (e) =>
      level
        ? e.kind === "Road closure" && e.section_confidence === level
        : this.filter === "All" || this.filter === e.kind;
    const breakdown =
      c && (level || ["All", "Road closure"].includes(this.filter))
        ? `<div class="box"><b>${c.sections} closed road section${c.sections === 1 ? "" : "s"} · ${c.reports} closure report${c.reports === 1 ? "" : "s"}</b>
        ${
          split
            ? `<div class="actions">${badge(c.certain_sections + " certain", "red")}${badge(c.probable_sections + " probable", "amber")}${c.other_sections ? badge(c.other_sections + " other", "muted") : ""}</div>
        <p class="sub">${this.nearMode ? "Phone radius only." : c.certain_only ? "The sensor counts only certain sections." : "The sensor includes all sections."} A section with both certain and probable reports counts once as certain.</p>`
            : ""
        }
        <small>Repeated IDs ${c.repeated_ids} · Additional reports on matching sections ${c.additional_reports}</small></div>`
        : "";
    return `<div class="stack"><div class="row"><h2>Incidents · ${d.radius} km</h2><select style="width:auto" aria-label="Category" name="filter">${[...categories].map((k) => "<option " + (this.filter === k ? "selected" : "") + ">" + esc(k) + "</option>").join("")}</select></div>${breakdown}
    ${
      d.events
        .map((e, i) =>
          !matches(e)
            ? ""
            : `<details class="report" data-key="${esc(e.id)}"><summary>${tile(kindIcon(e.kind), tint(e.kind))}<span class="grow">${esc(e.kind)} · ${esc(e.road)}<small>${esc(e.location || e.source)}</small></span><span>${e.km} km</span> ${split && e.section_confidence ? badge(e.section_confidence + " section", e.section_confidence === "certain" ? "red" : e.section_confidence === "probable" ? "amber" : "muted") : ""}</summary><p>${esc(e.description)}</p>
    ${info({ Location: e.location || pointText(e.point), Direction: e.direction, Severity: e.severity, Delay: mins(e.delay), Source: e.source, Verification: e.verification, "Reported / start": e.source === "TomTom" ? time(e.reported, true) : e.reported, "Last report": e.source === "TomTom" ? time(e.updated, true) : e.updated, Status: e.status })}
    ${button("pin:" + i, "Show on map", "", 1)}</details>`,
        )
        .join("") ||
      (d.covered && this.filter !== "All"
        ? empty("No matching closures in this radius.")
        : this.noReports())
    }</div>`;
  }
  cameras(d) {
    const fav = (c) => d.favourites.includes(c.id);
    return `<div class="grid">${
      [...d.cameras]
        .sort(
          (a, b) =>
            (b.id === this.cam) * 2 + fav(b) - (a.id === this.cam) * 2 - fav(a),
        )
        .map((c) => {
          const i = d.cameras.indexOf(c);
          return `<section><div class="row"><h3>${esc(c.name)}</h3>${button("star:" + i, fav(c) ? "★ Saved" : "☆ Save", "plain")}</div><small>${esc(c.road)} · ${esc(c.direction)} · ${c.km} km</small>
      <div data-photo="${i}"></div>${c.enabled ? button("photo:" + i, "Check snapshot", "", 4) : empty("Unavailable or restricted")}</section>`;
        })
        .join("") ||
      empty(
        d.camera_access
          ? "No authorised cameras returned in this area."
          : "Camera display is off. Enable only with i-TRAFFIC display permission in integration options.",
      )
    }</div>`;
  }
  stats(d) {
    const bars = (values, unit = " min") =>
      Object.entries(values)
        .map(
          ([k, v]) =>
            `<div class="row"><span>${esc(k)}</span><b>${v}${unit}</b></div><div class="bar"><div style="width:${(100 * v) / Math.max(1, ...Object.values(values))}%"></div></div>`,
        )
        .join("");
    if (!d.history)
      return empty(
        "History is off. Enable statistics in integration options if your licence permits retention.",
      );
    return `<div class="stack"><h2>Last 28 days · SAST</h2><div class="grid">${d.routes
      .map((r) => {
        const s = d.stats.routes[r.id];
        const j = d.stats.journeys?.[r.id];
        const logged = j
          ? info({
              "Trips logged": j.total,
              "Average trip": mins(j.average),
              "Total time lost": mins(j.lost),
            })
          : "<small>Use Log trip in My Routes to record actual time lost.</small>";
        if (!s)
          return (
            "<section><h2>" +
            esc(r.name) +
            "</h2>" +
            logged +
            empty("Waiting for estimates") +
            "</section>"
          );
        return `<section><h2>${esc(r.name)}</h2>${logged}${info({ Current: mins(r.minutes), "Recorded average": mins(s.average), "Best sampled hour": s.best + ":00", "Avg sampled delay": mins(s.average_delay) })}<small>${s.count} samples · Background estimates are shown separately from logged trips.</small><h3>Average by hour</h3>${bars(s.hours)}<h3>Average by weekday</h3>${bars(s.days)}<details data-key="${r.id}"><summary>Daily history</summary>${bars(s.dates)}</details></section>`;
      })
      .join(
        "",
      )}</div><section><h2>Unique reports by road</h2>${bars(d.stats.roads, "") || empty("No history yet")}</section></div>`;
  }
  settings(d) {
    return `<div class="stack"><div class="row"><h2>Provider usage</h2>${button("retry", "Refresh")}</div>
    <small>Calendar month · SAST · Local request caps only. Other applications and provider billing are excluded.</small>
    <div class="grid">${
      d.usage
        .map(
          (
            v,
          ) => `<section><div class="row"><h3>${v.name === "i-TRAFFIC" ? "" : "TomTom · "}${esc(v.name)}</h3>${badge(v.status, v.status === "Available" ? "mint" : v.status === "Idle" ? "muted" : "amber")}</div>
    ${info({ Requests: v.used, "Local remaining": v.remaining ?? "Unknown", Interval: v.interval ? v.interval + " min" : "On demand", "Retry after": v.retry > Date.now() / 1000 ? time(v.retry, true) : "—" })}
    ${v.remaining !== null ? '<div class="bar"><div style="width:' + (100 * v.used) / Math.max(1, v.used + v.remaining) + '%"></div></div>' : "<small>10 calls / 60 seconds including snapshots</small>"}</section>`,
        )
        .join("") || empty("No traffic providers configured.")
    }</div>
    <section><h2>Integration settings</h2>${info({ "Home radius": d.radius + " km", Incidents: d.provider, Cameras: d.camera_access ? "Enabled" : "Off", History: d.history ? "28 days" : "Off" })}<p class="sub">Manage credentials, request limits, monitoring intervals, quiet hours and Companion notifications in Home Assistant.</p><p><a href="/config/integrations/integration/motor_traffic_watch_za">Open integration options →</a></p></section></div>`;
  }
}
class Editor extends HTMLElement {
  setConfig(v) {
    this.v = normalizeConfig(v);
    this.innerHTML =
      '<div style="display:grid;gap:14px;padding:14px">' +
      [
        ["theme", Object.keys(themes)],
        ["tab", tabs],
      ]
        .map(
          ([k, list]) =>
            "<label>" +
            (k === "tab" ? "Opening tab" : "Theme") +
            ' <select name="' +
            k +
            '">' +
            list
              .map(
                (s) =>
                  '<option value="' +
                  s +
                  '" ' +
                  (this.v[k] === s ? "selected" : "") +
                  ">" +
                  (k === "theme" ? themes[s] : s) +
                  "</option>",
              )
              .join("") +
            "</select></label>",
        )
        .join("") +
      [
        ["compact", "Compact layout for wall tablets"],
        ["home", "Show home marker"],
        [
          "tiles",
          "Load public OpenStreetMap tiles (shares site origin and visible area)",
        ],
      ]
        .map(
          ([k, s]) =>
            '<label><input name="' +
            k +
            '" type="checkbox" ' +
            (this.v[k] ? "checked" : "") +
            "> " +
            s +
            "</label>",
        )
        .join("") +
      "</div>";
    this.onchange = (e) => {
      const v = e.target;
      this.v = {
        ...this.v,
        [v.name]: v.type === "checkbox" ? v.checked : v.value,
      };
      this.dispatchEvent(
        new CustomEvent("config-changed", {
          detail: { config: this.v },
          bubbles: true,
          composed: true,
        }),
      );
    };
  }
}
if (!customElements.get(tag)) {
  customElements.define(tag, TrafficCard);
  customElements.define(tag + "-editor", Editor);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: tag,
    name: "Motor Traffic Watch ZA",
    description: "South African routes, traffic and road incidents",
    preview: true,
  });
}
