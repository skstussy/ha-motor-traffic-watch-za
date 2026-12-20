import "./avoidance.mjs";
import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";

const component = "custom_components/motor_traffic_watch_za";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const page = await browser.newPage({
    viewport: { width: 1170, height: 1170 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.stack || e.message));
  await page.route("http://localhost:7824/**", (r) =>
    r.fulfill({
      contentType: "text/html",
      headers: { "Referrer-Policy": "no-referrer" },
      body: '<!doctype html><meta charset="utf-8"><style>body{--primary-background-color:#111;--ha-card-background:#1c1c1c;--primary-text-color:#e1e1e1;--secondary-text-color:#b2b2b2;--primary-color:#009ac7;--ha-card-border-radius:0px;--ha-card-border-color:#353535;margin:0;background:#111;padding:10px;font:14px system-ui;color:#c0d4ed}aside{text-align:center;padding:4px 0 12px;font-weight:700;letter-spacing:2px}</style><aside>ILLUSTRATIVE TEST DATA · NO LIVE FEED</aside><motor-traffic-watch-za></motor-traffic-watch-za>',
    }),
  );
  await page.goto("http://localhost:7824/dashboard/overview?private=test");
  await page.addScriptTag({
    path: component + "/www/motor-traffic-watch-za.js",
  });
  const mark = fs.readFileSync("frontend/mark.svg", "utf8");
  const shots = process.env.SCREENSHOTS === "1";
  if (shots) {
    fs.mkdirSync(component + "/brand", { recursive: true });
    for (const n of [256, 512]) {
      const data = await page.evaluate(
        async ({ mark, n }) => {
          const img = new Image();
          img.src =
            "data:image/svg+xml;charset=utf-8," + encodeURIComponent(mark);
          await img.decode();
          const c = document.createElement("canvas");
          c.width = c.height = n;
          c.getContext("2d").drawImage(img, 0, 0, n, n);
          return c.toDataURL().split(",")[1];
        },
        { mark, n },
      );
      fs.writeFileSync(
        component + "/brand/icon" + (n === 512 ? "@2x" : "") + ".png",
        Buffer.from(data, "base64"),
      );
    }
  }
  await page.evaluate((shots) => {
    Date.now = () => Date.parse("2026-12-08T07:18:00+02:00");
    const now = Date.now() / 1000;
    const home = [-33.924, 18.491];
    const events = [
      ["Accident", "N1", "Near Century City", [-33.894, 18.507]],
      ["Lane closure", "M5", "Black River Parkway", [-33.936, 18.482]],
      ["Roadworks", "N2", "Near the airport approach", [-33.969, 18.571]],
    ].map(([kind, road, location, point], i) => ({
      id: "e" + i,
      point,
      road,
      location,
      km: [3.6, 1.6, 8.9][i],
      kind,
      source: "Test fixture",
      severity: "Moderate",
      status: "Illustrative",
      description: "Example for layout testing",
      verification: "Test only",
    }));
    const makeRoute = (name, km, minutes, speed, level, line, i) => ({
      name,
      km,
      minutes,
      speed,
      level,
      line,
      id: "r" + i,
      alternatives: [],
      origin: null,
      destination: line.at(-1),
      arrival: new Date((now + minutes * 60) * 1000).toISOString(),
      at: now,
      cached: i === 1,
      refresh_at: now + 600,
      leave: i ? "2026-12-08T07:28:00+02:00" : "2026-12-08T07:21:00+02:00",
      delay: i ? 2 : 9,
      normal: i ? 16 : 21,
      baseline: "Historic",
      start: "06:00",
      end: "10:00",
      depart: "07:30",
      days: [0, 1, 2, 3, 4],
      threshold: 45,
      events: i ? [events[2]] : [],
    });
    const routes = [
      makeRoute(
        "Home to work",
        18,
        30,
        36,
        "Moderate",
        [
          home,
          [-33.918, 18.481],
          [-33.916, 18.472],
          [-33.914, 18.464],
          [-33.916, 18.452],
          [-33.918, 18.439],
          [-33.919, 18.425],
        ],
        0,
      ),
      makeRoute(
        "Airport run",
        16,
        18,
        53,
        "Free flow",
        [
          home,
          [-33.946, 18.485],
          [-33.952, 18.514],
          [-33.958, 18.547],
          [-33.97, 18.583],
          [-33.967, 18.594],
        ],
        1,
      ),
    ];
    const roads = ["N1", "N2", "M5"].map((name, i) => ({
      name,
      point: null,
      id: "h" + i,
      status: ["Heavy", "Free flow", "Moderate"][i],
      count: 1,
      speed: [37, 95, 63][i],
    }));
    roads[0].line = [
      [-33.913, 18.478],
      [-33.908, 18.49],
      [-33.902, 18.501],
      [-33.894, 18.507],
      [-33.887, 18.53],
    ];
    roads[0].level = "Heavy";
    const data = (window.data = {
      home,
      events,
      routes,
      roads,
      radius: 10,
      covered: true,
      checked: now,
      last: now,
      errors: [],
      cameras: [],
      favourites: [],
      provider: "tomtom",
      routing: true,
      stats: {
        routes: {
          r0: {
            count: 42,
            average: 29,
            best: "06",
            lost: 78,
            hours: { "06": 24, "07": 32, "08": 30 },
            days: { Mon: 31, Tue: 27 },
            dates: { "2026-12-08": 28 },
          },
        },
        roads: { N1: 4, N2: 3 },
      },
      history: true,
      version: "1.2.3",
      incidents_at: now,
      camera_access: true,
      closures: {
        sections: 0,
        certain_sections: 0,
        probable_sections: 0,
        repeated_ids: 0,
        additional_reports: 0,
        reports: 0,
      },
      near_enabled: true,
      gps_refresh: false,
      usage: ["Routing", "Incidents", "Flow", "Search"].map((name, i) => ({
        name,
        used: 40 + i,
        remaining: 1200,
        interval: i === 3 ? null : 10,
        status: "Available",
      })),
    });
    const c = (window.card = document.querySelector("motor-traffic-watch-za"));
    c.setConfig({ tiles: shots });
    window.loading = !!c.main.querySelector(".skeleton");
    c.hass = {
      user: { id: "test-user" },
      themes: { darkMode: true },
      callWS: async (msg) => {
        window.last = msg;
        if (msg.action === "set_gps_refresh") {
          data.gps_refresh = msg.item.enabled;
          return { gps_refresh: data.gps_refresh };
        }
        if (msg.action === "near") {
          if (window.gpsDelay && data.gps_refresh) {
            throw Object.assign(
              new Error(
                "Waiting for GPS. Last silent request at 10:00:00 SAST.",
              ),
              {
                code: "gps_pending",
              },
            );
          }
          if (data.gps_refresh && msg.item.near_view) window.noGps = false;
          if (window.noGps) throw Error("GPS is older than 15 minutes");
          return {
            center: [-33.943, 18.505],
            radius: msg.item.radius ?? 5,
            configured_radius: 5,
            updated: now,
            accuracy: 22,
            checked: now,
            last: now,
            incidents_at: now,
            provider: "tomtom",
            notifications: !window.previewAlertsOff,
            covered: true,
            events: [{ ...data.events[0], point: [-33.922, 18.507], km: 2.3 }],
            closures: {
              sections: 0,
              probable_sections: 0,
              certain_sections: 0,
              repeated_ids: 0,
              additional_reports: 0,
              reports: 0,
            },
          };
        }
        if (msg.action === "search")
          return [{ name: "Airport test destination", point: [-33.96, 18.55] }];
        if (msg.action === "check_route" && window.multiRoute)
          return window.multiRoute;
        if (msg.action === "check_route")
          return {
            ...routes[0],
            ...(window.clearRoute
              ? { hazards: [], traffic_delay: 0 }
              : {
                  hazards: [
                    {
                      kind: "Congestion",
                      line: routes[0].line.slice(1, 4),
                      point: routes[0].line[1],
                      delay: 2.9,
                      start_km: 3.4,
                    },
                  ],
                }),
          };
        if (msg.action === "route")
          data.routes.push({
            ...msg.item,
            id: "new",
            error: "Outside schedule",
            level: "Unknown",
          });
        return { ...data };
      },
    };
  }, shots);
  page.setDefaultTimeout(5000);
  const click = (key) =>
    page
      .locator('[data-do="' + key + '"]:visible')
      .first()
      .click();
  const snap = async (name) => {
    if (shots || process.env.SCREENSHOTS === name) {
      await page.waitForTimeout(1100);
      await page.screenshot({ path: "docs/" + name + ".png", fullPage: true });
    }
  };
  await page.locator("nav").waitFor();
  assert.equal(await page.evaluate(() => window.loading), true);
  const style = (selector, key) =>
    page
      .locator(selector)
      .first()
      .evaluate((el, k) => getComputedStyle(el)[k], key);
  assert.equal(await style("main", "backgroundColor"), "rgb(17, 17, 17)");
  assert.equal(await style(".box", "backgroundColor"), "rgb(28, 28, 28)");
  assert.equal(await style(".box", "borderRadius"), "0px");
  assert.equal(await style("main", "color"), "rgb(225, 225, 225)");
  assert.equal(await page.locator("nav button:visible").count(), 7);
  await snap("overview");
  const trafficAge = page.locator(".traffic-age");
  assert.equal(await trafficAge.innerText(), "Traffic just now");
  await page.evaluate(() => {
    card.data.incidents_at -= 600;
    card.render();
  });
  assert.equal(await trafficAge.innerText(), "Traffic 10 min ago · Stale");
  assert.equal(await trafficAge.locator(".expired").count(), 1);
  await page.getByText("Checked just now").waitFor();
  await page.evaluate(() => {
    card.data.incidents_at = data.incidents_at;
    card.render();
  });
  assert.deepEqual(
    await page.evaluate(() => {
      const editor = card.constructor.getConfigElement();
      editor.setConfig({
        tab: "My Routes",
        theme: "dark",
        home: false,
        tiles: false,
      });
      const theme = editor.querySelector("[name=theme]");
      const original = theme.value;
      const compact = editor.querySelector("[name=compact]");
      let saved;
      editor.addEventListener(
        "config-changed",
        (e) => (saved = e.detail.config),
      );
      theme.value = "auto";
      theme.dispatchEvent(new Event("change", { bubbles: true }));
      document.body.append(editor);
      compact.click();
      editor.remove();
      return [original, saved];
    }),
    [
      "midnight",
      {
        theme: "auto",
        compact: true,
        home: false,
        tiles: false,
        tab: "My Routes",
      },
    ],
  );
  await page.evaluate(() => {
    document.body.style.setProperty("--ha-card-border-radius", "21px");
    document.body.style.setProperty("--ha-card-background", "#352830");
    card.hass = { ...card._h, themes: { darkMode: false } };
  });
  assert.equal(await style(".box", "borderRadius"), "21px");
  assert.equal(await style(".box", "backgroundColor"), "rgb(53, 40, 48)");
  assert.equal(await page.evaluate(() => card.hasAttribute("dark-map")), false);
  await page.evaluate(() => {
    document.body.style.removeProperty("--ha-card-border-radius");
    document.body.style.removeProperty("--ha-card-background");
    card.hass = { ...card._h, themes: { darkMode: true } };
    card.setConfig({ compact: true, theme: "charcoal", tiles: false });
  });
  assert.equal(await style("main", "backgroundColor"), "rgb(18, 19, 21)");
  assert.equal(await style("main", "paddingTop"), "9px");
  await page.evaluate(() => card.setConfig({ theme: "dark", tiles: false }));
  assert.equal(await page.evaluate(() => card.dataset.theme), "midnight");
  await page.evaluate(() => card.setConfig({ tiles: false }));
  await click("tab:2:active");
  await page.getByText("+9 min").waitFor();
  await click("tab:2");
  await click("tab:0");
  await click("tab:1");
  await page.locator("[name=query]").fill("-33.92,18.48");
  await page.locator("#search button").click();
  await click("favourite");
  await page.locator("#place input").fill("My <test> destination");
  await page.locator("#place button.primary").click();
  await page
    .getByText("My <test> destination", { exact: true })
    .first()
    .waitFor();
  await click("cleartrip");
  await page.evaluate(() =>
    card.setConfig({ tab: "Live Traffic", tiles: false }),
  );
  await page.evaluate(() => {
    card.hass = { ...card._h, user: { id: "another-user" } };
  });
  await click("tab:1");
  assert.equal(await page.locator(".place").count(), 0);
  await page.evaluate(() => {
    card.hass = { ...card._h, user: { id: "test-user" } };
  });
  await click("tab:1");
  await click("place:0");
  assert.deepEqual(await page.evaluate(() => card.selected), [-33.92, 18.48]);
  await click("favourite");
  assert.equal(await page.locator(".place").count(), 0);
  await click("route:here");
  await page.locator("[name=name]").fill("School");
  await page.locator("#route button.primary").click();
  assert.equal(
    await page.evaluate(() => window.last.item.destination[1]),
    18.48,
  );
  await snap("routes");
  await page.evaluate(() => {
    const r = data.routes[1];
    const h = {
      id: "tt1",
      source: "TomTom Routing",
      kind: "Congestion",
      start_km: 1.3,
      delay: 2.2,
      point: r.line[1],
    };
    r.hazards = [h];
    r.events.push(h, { ...data.events[1], id: h.id });
    card.render();
  });
  const saved = page.locator(".saved-reports").nth(1);
  assert.match(
    await saved.innerText(),
    /On this route · 1\s+Congestion · 1.3 km from start · \+2.2 min delay/,
  );
  assert.match(
    await saved.innerText(),
    /Nearby reports · 1\s+Within 250 m of the route · Impact unconfirmed\s+Roadworks · N2/,
  );
  assert.doesNotMatch(await saved.innerText(), /Lane closure/);
  assert.match(
    await page.locator(".estimate").nth(1).innerText(),
    /Cached estimate/,
  );
  await page.evaluate(() => {
    card.data.covered = false;
    card.render();
  });
  assert.match(await saved.innerText(), /On this route · 1/);
  assert.match(await saved.innerText(), /Nearby reports · Unavailable/);
  await page.evaluate(() => {
    card.data.covered = true;
    data.routes[1].events.splice(1);
    delete data.routes[1].hazards;
    card.render();
  });
  await click("tab:3");
  await page.locator("summary").first().click();
  await click("pin:0");
  await click("tab:4");
  await click("tab:5");
  await click("tab:6");
  await page.setViewportSize({ width: 390, height: 900 });
  await page.evaluate(() => {
    window.card.setConfig({ tab: "Settings", theme: "light", tiles: false });
  });
  await snap("usage");
  assert.equal(await page.locator("nav button:visible").count(), 5);
  assert.equal(await style("main", "color"), "rgb(16, 35, 65)");
  for (const i of [1, 2, 3, 4, 5, 6, 0]) {
    if (i >= 4) await click("more");
    await click("tab:" + i);
    assert.equal(
      await page.evaluate(
        () => card.main.scrollWidth <= card.main.clientWidth + 2,
      ),
      true,
      "overflow on " + i,
    );
  }
  await page.evaluate((shots) => {
    data.routes.pop();
    data.camera_access = false;
    card.data.camera_access = false;
    card.setConfig({ tiles: shots });
  }, shots);
  if (shots) await snap("mobile");
  if (shots) await page.evaluate(() => card.setConfig({ tiles: false }));
  await click("more");
  assert.equal(
    await page.locator('[data-do="tab:4"], [data-layer="cameras"]').count(),
    0,
  );
  await click("more");
  await page.evaluate(() => {
    data.checked += 60;
    data.closures = {
      sections: 2,
      counted_sections: 2,
      certain_only: false,
      certain_sections: 1,
      probable_sections: 1,
      other_sections: 0,
      reports: 3,
      additional_reports: 1,
      repeated_ids: 0,
      probable_reports: 2,
      certain_reports: 1,
    };
    for (const [id, section_confidence, verification] of [
      ["a", "certain", "certain"],
      ["b", "certain", "probable"],
      ["c", "probable", "probable"],
    ])
      data.events.push({
        ...data.events[0],
        kind: "Road closure",
        id,
        section_confidence,
        verification,
      });
    return card.read();
  });
  const metric = (name) => page.locator('[data-do="tab:3:' + name + '"]');
  const metricCount = (name) => metric(name).locator("b").innerText();
  const category = page.locator("[name=filter]");
  assert.equal(await metricCount("closures"), "1");
  assert.equal(await metricCount("probable"), "1");
  assert.match(await metric("closures").innerText(), /Certain closures/);
  for (const width of [320, 375, 390, 820, 880, 990, 1170]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(
      await page
        .locator(".metric")
        .evaluateAll(
          (nodes) =>
            nodes.length === 4 &&
            nodes.every((el) => el.scrollWidth <= el.clientWidth + 1),
        ),
      true,
      "Clipped metric at " + width,
    );
  }
  await page.setViewportSize({ width: 390, height: 900 });
  await click("tab:1");
  await click("layers");
  const closures = page.locator('[data-kind="Road closure"]');
  await closures.uncheck();
  assert.equal(await page.locator(".cluster").count(), 0);
  await closures.check();
  const cluster = page.locator(".cluster").first();
  assert.equal(await cluster.innerText(), "4");
  await cluster.click();
  await page.locator(".leaflet-popup-content").waitFor();
  await page.evaluate(() => {
    card.map.closePopup();
    data.events.at(-1).point = [-33.895, 18.507];
    card.draw();
  });
  const initialZoom = await page.evaluate(() => card.map.getZoom());
  await cluster.click();
  assert.ok((await page.evaluate(() => card.map.getZoom())) > initialZoom);
  await page.locator('[data-layer="events"]').uncheck();
  assert.equal(await page.locator(".cluster,.incident").count(), 0);
  await page.locator('[data-layer="events"]').check();
  await click("layers");
  await click("tab:0");
  await click("tab:3:closures");
  assert.equal(await category.inputValue(), "Certain closures");
  await page.getByText(/2 closed road sections .* 3 closure reports/).waitFor();
  assert.equal(await page.locator("details").count(), 2);
  await category.selectOption({ label: "Road closure" });
  assert.equal(await page.locator("details").count(), 3);
  await click("tab:0");
  await page.evaluate(() => {
    data.checked += 60;
    data.closures.certain_only = true;
    data.closures.counted_sections = 1;
    return card.read();
  });
  assert.equal(await metricCount("closures"), "1");
  assert.match(await metric("closures").innerText(), /Certain closures/);
  await click("tab:3:probable");
  assert.equal(await category.inputValue(), "Probable closures");
  assert.deepEqual(
    await page
      .locator("details")
      .evaluateAll((rows) => rows.map((el) => el.dataset.key)),
    ["c"],
  );
  await page.getByText(/sensor counts only certain sections/).waitFor();
  await click("tab:0");
  await click("tab:3:closures");
  assert.equal(await category.inputValue(), "Certain closures");
  assert.equal(await page.locator("details").count(), 2);
  await page.evaluate(() => {
    data.events = data.events.filter((e) => e.section_confidence !== "certain");
    Object.assign(data.closures, {
      certain_sections: 0,
      counted_sections: 0,
      sections: 1,
      reports: 1,
      additional_reports: 0,
    });
    data.checked += 60;
    return card.read();
  });
  await page.getByText("No matching closures in this radius.").waitFor();
  assert.equal(await page.locator("details").count(), 0);
  await click("tab:0");
  assert.equal(await metricCount("closures"), "0");
  assert.equal(await metricCount("probable"), "1");
  await click("tab:3");
  assert.equal(await category.inputValue(), "All");
  const nearShot = shots || process.env.SCREENSHOTS === "near-me";
  if (nearShot)
    await page.evaluate(() => {
      card.config.tiles = true;
      window.previewAlertsOff = true;
    });
  await click("mode:near");
  await page
    .getByText(nearShot ? "Proximity alerts off" : /Proximity alerts on/)
    .waitFor();
  await page.getByText("Silent GPS refresh · Off").waitFor();
  assert.equal(await page.locator("details").count(), 1);
  assert.equal(await page.locator("[name=origin]").inputValue(), "gps");
  await snap("near-me");
  assert.equal(await trafficAge.innerText(), "Traffic just now");
  if (nearShot)
    await page.evaluate(() => {
      card.config.tiles = false;
      window.previewAlertsOff = false;
    });
  const checkLayout = async () => {
    assert.equal(
      await page.evaluate(
        () => card.main.scrollWidth <= card.main.clientWidth + 2,
      ),
      true,
      "nearby mobile layout",
    );
  };
  await checkLayout();
  assert.equal(await page.locator(".pin").count(), 2);
  await page.locator("[name=radius]").selectOption("8");
  await page.getByText("Incidents · 8 km").waitFor();
  assert.equal(await page.evaluate(() => window.last.item.radius), 8);
  await page.getByText("Proximity alerts on · 5 km").waitFor();
  await page.locator("[name=radius]").selectOption("");
  await page.getByText("Incidents · 5 km").waitFor();
  await click("fit");
  const lookup = async (origin) => {
    await page.locator("[name=origin]").selectOption(origin);
    await page.locator("[name=query]").fill("Airport");
    await page.locator("#search button").click();
    await click("found:0");
    await page.evaluate(() => {
      const area = card.nearMode ? card.nearData : card.data;
      area.events.push({
        id: "tt-closed",
        kind: "Road closure",
        road: "M48",
        location: "N7 → St John's Road",
        section_index: 24,
        source: "TomTom",
        status: "Present",
        section_confidence: "certain",
        verification: "certain",
        line: [
          [-33.909, 18.47],
          [-33.909, 18.48],
        ],
        point: [-33.909, 18.47],
        km: 1.8,
      });
    });
    await click("check");
    await page.getByText("On this route · 1").waitFor();
    assert.match(
      await page.locator(".estimate").innerText(),
      /TomTom estimate/,
    );
    assert.equal(await page.evaluate(() => window.last.item.origin), origin);
    assert.equal(
      await page.evaluate(() => window.last.item.near_view),
      origin === "gps",
    );
    assert.equal(await page.locator("details").count(), 0);
    assert.equal(await page.locator(".pin").count(), 3);
    const issue = page.locator('[data-do="hazard:0"]');
    assert.match(
      await issue.innerText(),
      /3\.4 km from start · 2\.9 min delay/,
    );
    await checkLayout();
    const notice = page.locator(".avoidance");
    assert.match(await notice.innerText(), /M48/);
    assert.match(await notice.innerText(), /N7 → St John's Road/);
    assert.match(
      await notice.innerText(),
      origin === "gps" ? /Near Me reports/ : /Home reports/,
    );
    assert.equal(await page.locator(".avoided-section").count(), 1);
    assert.ok(
      await page.locator(".avoided-section").getAttribute("stroke-dasharray"),
    );
    await click("hazard:0");
    const marker = page.locator('.leaflet-marker-icon[title="1"]');
    const popup = page.locator(".leaflet-popup-content");
    const checkPopup = async (target, delay) => {
      await target.click();
      await popup.waitFor();
      assert.equal(
        await popup.innerText(),
        "Congestion · 3.4 km from start\n" + delay,
      );
      await page.locator(".leaflet-popup-close-button").click();
      await popup.waitFor({ state: "detached" });
    };
    await checkPopup(marker, "+2.9 min delay");
    await checkPopup(page.locator('path[stroke="#d93845"]'), "+2.9 min delay");
    for (const [delay, label] of [
      [0, "No delay"],
      [null, "Delay unavailable"],
    ]) {
      await page.evaluate((value) => {
        card.preview.hazards[0].delay = value;
        card.draw();
      }, delay);
      await checkPopup(marker, label);
    }
    await click("avoided:0");
    assert.ok(
      await page.evaluate(
        () =>
          card.map.getBounds().contains(card.preview.avoided[0].line[0]) &&
          card.map
            .getBounds()
            .contains(card.preview.line[card.preview.avoided[0].segment]),
      ),
    );
    await page.evaluate(() => (window.clearRoute = true));
    await click("check");
    await page.getByText("On this route · 0").waitFor();
    await page.getByText("No delay", { exact: true }).waitFor();
    await notice.getByText("Nearby road closure", { exact: true }).waitFor();
    if (origin === "home" && (shots || process.env.SCREENSHOTS === "avoidance"))
      await notice.screenshot({ path: "docs/avoidance.png" });
    assert.equal(await page.locator(".pin").count(), 2);
    await checkLayout();
    await page.evaluate(() => {
      window.clearRoute = false;
      (card.nearMode ? card.nearData : card.data).events.pop();
    });
    await click("check");
    assert.equal(await notice.count(), 0);
    assert.equal(await page.locator(".avoided-section").count(), 0);
    await page.evaluate(() => {
      const line = Array.from({ length: 14 }, (_, i) => [
        -33.924 + i * 0.001,
        18.491 - i * 0.005,
      ]);
      window.multiRoute = {
        ...data.routes[0],
        line,
        traffic_delay: 7.2,
        cached: true,
        refresh_at: Date.now() / 1000 + 600,
        hazards: [1, 5, 9].map((start, i) => ({
          point: line[start],
          line: line.slice(start, start + 3),
          kind: i === 1 ? "Roadworks" : "Congestion",
          start_km: start / 2,
          delay: [1.7, 4.3, 1.2][i],
        })),
      };
    });
    await click("check");
    await page.getByText("On this route · 3").waitFor();
    assert.equal(await page.evaluate(() => window.last.item.origin), origin);
    const journey = page.locator(".journey");
    const estimate = journey.locator(".estimate");
    assert.match(
      await estimate.innerText(),
      /Cached estimate.*\s+Cache expires at 07:28:00 SAST/,
    );
    const checkTotal = async (total) => {
      await journey.getByText("+" + total + " min", { exact: true }).waitFor();
      assert.equal(
        await journey
          .locator(".info > div")
          .filter({ hasText: "Traffic delay" })
          .locator("b")
          .innerText(),
        total + " min",
      );
    };
    await checkTotal(7.2);
    const lines = page.locator('path[stroke="#d93845"]');
    assert.equal(await lines.count(), 3);
    const numbered = (n) =>
      page.locator('.leaflet-marker-icon[title="' + n + '"]');
    for (const [i, delay] of [1.7, 4.3, 1.2].entries()) {
      const kind = i === 1 ? "Roadworks" : "Congestion";
      await click("hazard:" + i);
      for (const target of [numbered(i + 1), lines.nth(i)]) {
        await target.click();
        assert.equal(
          await popup.innerText(),
          kind +
            " · " +
            (0.5 + 2 * i) +
            " km from start\n+" +
            delay +
            " min delay",
        );
        await page.locator(".leaflet-popup-close-button").click();
        await popup.waitFor({ state: "detached" });
      }
    }
    await page.evaluate(() => {
      const trip = window.multiRoute;
      trip.traffic_delay = 5;
      trip.line = [trip.line[0], [-33.924, 18.4911]];
      for (const h of trip.hazards)
        Object.assign(h, {
          line: trip.line,
          point: trip.line[0],
          start_km: 0,
          delay: 1.7,
        });
    });
    await click("check");
    await checkTotal(5);
    await page.evaluate(() => {
      const original = Date.now;
      Date.now = () => original() + 600000;
      card.updateTimes();
      Date.now = original;
    });
    await estimate.getByText("Refresh available").waitFor();
    assert.equal(await trafficAge.innerText(), "Traffic 10 min ago · Stale");
    const checkPins = async () => {
      const points = await page.locator(".map .pin").evaluateAll((els) =>
        els.map((el) => {
          const { x, y } = el.getBoundingClientRect();
          return { x, y };
        }),
      );
      assert.equal(points.length, 5);
      for (const [i, a] of points.entries())
        for (const b of points.slice(i + 1))
          assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 34, "overlapping pins");
      assert.ok((await page.locator(".route-leader").count()) >= 3);
    };
    await checkPins();
    await page.evaluate(() => card.map.zoomOut(2));
    await checkPins();
    for (const i of [1, 2, 3]) {
      await numbered(i).click();
      assert.match(await popup.innerText(), /\+1.7 min delay/);
      await page.locator(".leaflet-popup-close-button").click();
      await popup.waitFor({ state: "detached" });
    }
    await checkLayout();
    await page.evaluate(() => delete window.multiRoute);
    await click("cleartrip");
  };
  await lookup("gps");
  await click("mode:home");
  await page.locator('[data-do="tab:3:probable"]').waitFor();
  await click("tab:1");
  await lookup("home");
  await page.evaluate(() => {
    window.noGps = true;
  });
  await click("mode:near");
  await page.getByText(/GPS is older/).waitFor();
  assert.equal(await page.locator(".map").count(), 0);
  await page.evaluate(() => {
    window.gpsDelay = true;
  });
  await click("gps-refresh");
  await page.getByText("Silent GPS refresh · On").waitFor();
  await page
    .getByRole("status")
    .filter({ hasText: "10:00:00 SAST" })
    .waitFor({ timeout: 3000 });
  assert.equal(await page.locator('[data-do="retry"],.map').count(), 0);
  await page.evaluate(() => {
    window.gpsDelay = false;
  });
  // The visible card picks up a late report without a click or an app reopen.
  await page.getByText(/GPS · .*±22 m/).waitFor({ timeout: 8000 });
  assert.equal(await page.evaluate(() => window.card.gpsPending), false);
  await checkLayout();
  await click("gps-refresh");
  await page.getByText("Silent GPS refresh · Off").waitFor();
  await click("mode:home");
  assert.equal(await page.locator('[data-do="gps-refresh"]').count(), 0);
  await page.locator('[data-do="tab:3:probable"]').waitFor();
  await page.evaluate(() => {
    data.provider = "itraffic";
    data.checked += 60;
    return card.read();
  });
  assert.equal(await page.locator(".metrics button").count(), 3);
  assert.match(await metric("closures").innerText(), /Road closures/);
  await click("tab:3:closures");
  assert.equal(await category.inputValue(), "Road closure");
  await click("tab:0");
  await page.evaluate(() => {
    data.provider = "tomtom";
    data.events = Array.from({ length: 142 }, (_, i) => ({
      ...data.events[0],
      id: "d" + i,
      point: [-33.94 + i * 0.00001, 18.508],
    }));
    data.checked += 60;
    return card.read();
  });
  assert.equal(await page.locator(".cluster").innerText(), "142");
  // Exercise actual browser headers with HA's normal no-referrer policy.
  // Simulate OSM locally, including its image-format block response.
  const tileRequests = [];
  let tileStatus = 200;
  await page.route("https://tile.openstreetmap.org/**", async (r) => {
    tileRequests.push(r.request().headers());
    await r.fulfill({
      status: tileStatus,
      headers: { "Access-Control-Allow-Origin": "*" },
      contentType: "image/png",
      body: fs.readFileSync(component + "/brand/icon.png"),
    });
  });
  const setTiles = (tiles) =>
    page.evaluate((tiles) => card.setConfig({ tiles, tab: "Overview" }), tiles);
  await setTiles(false);
  assert.equal(tileRequests.length, 0);
  await setTiles(true);
  await page.locator(".leaflet-tile-loaded").first().waitFor();
  assert.ok(tileRequests.length > 0);
  for (const headers of tileRequests) {
    assert.equal(headers.referer, "http://localhost:7824/");
    assert.equal(headers.cookie, undefined);
  }
  assert.equal(await page.locator(".maperr").count(), 0);
  await click("layers");
  await page.locator("[name=mapStyle]").selectOption("light");
  assert.equal(await style(".leaflet-tile-pane", "filter"), "none");
  await page.locator("[name=mapStyle]").selectOption("dark");
  assert.match(await style(".leaflet-tile-pane", "filter"), /invert/);
  assert.equal(await style(".leaflet-marker-pane", "filter"), "none");
  tileStatus = 403;
  await setTiles(true);
  await page.getByText(/OpenStreetMap declined map tiles/).waitFor();
  assert.equal(await page.locator(".maperr").count(), 1);
  assert.equal(await page.locator(".leaflet-tile").count(), 0);
  assert.ok((await page.locator(".map .pin").count()) > 0);
  const blockedCount = tileRequests.length;
  await click("tab:1");
  await page.getByText(/HTTP 403/).waitFor();
  assert.equal(tileRequests.length, blockedCount);
  await setTiles(false);
  assert.equal(await page.locator(".maperr").count(), 0);
  await page.evaluate(() => {
    card.hass = {
      callWS: async () => {
        throw Error("Unavailable");
      },
    };
    return card.read();
  });
  await page.getByText(/Traffic unavailable/).waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Card passed · HA theme, compact layout, GPS, radius, favourites, route cache, traffic age, saved reports, Home and GPS multi-incident delays, crowded pins, closure filters, navigation, clusters, layers, tile referrer and 403 fallback, mobile layout, offline",
  );
} finally {
  await browser.close();
}
