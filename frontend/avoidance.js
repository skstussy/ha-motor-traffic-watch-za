// The card compares the displayed incident snapshot with the primary itinerary.
// A gap is evidence of separation, never evidence of a routing decision.
const BUFFER_KM = 0.25; // Same tolerance as along_route in the coordinator.
const NEARBY_KM = 2;

function usable(line) {
  return (
    Array.isArray(line) &&
    line.length >= 2 &&
    line.every(
      (p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite),
    ) &&
    line.some((p) => p[0] !== line[0][0] || p[1] !== line[0][1])
  );
}

function side(a, b, p) {
  return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
}

function pointGap(p, a, b) {
  const x = b[0] - a[0],
    y = b[1] - a[1];
  const t = Math.min(
    1,
    Math.max(0, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y || 1)),
  );
  return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y);
}

// Test whole segments. Checking only vertices misses crossings and can label
// a closed road through the middle of a long route segment as avoided.
function gap(route, closure, limit) {
  let best = Infinity;
  let segment;
  for (let i = 1; i < closure.length; i++) {
    const a = closure[i - 1],
      b = closure[i];
    const left = Math.min(a[0], b[0]) - limit,
      right = Math.max(a[0], b[0]) + limit;
    const bottom = Math.min(a[1], b[1]) - limit,
      top = Math.max(a[1], b[1]) + limit;
    for (let j = 1; j < route.length; j++) {
      const c = route[j - 1],
        d = route[j];
      if (
        Math.max(c[0], d[0]) < left ||
        Math.min(c[0], d[0]) > right ||
        Math.max(c[1], d[1]) < bottom ||
        Math.min(c[1], d[1]) > top
      )
        continue;
      if (
        side(a, b, c) * side(a, b, d) < 0 &&
        side(c, d, a) * side(c, d, b) < 0
      )
        return null;
      const km = Math.min(
        pointGap(a, c, d),
        pointGap(b, c, d),
        pointGap(c, a, b),
        pointGap(d, a, b),
      );
      if (km <= BUFFER_KM) return null;
      if (km < best) {
        best = km;
        segment = j - 1;
      }
    }
  }
  return { km: best, segment };
}

export function avoidedClosures(trip, area, now, intervalMinutes) {
  const at = area?.incidents_at;
  const age = now - at;
  const limit = Math.min(NEARBY_KM, trip.km / 4);
  if (
    !area?.covered ||
    area.provider !== "tomtom" ||
    !at ||
    !(age >= -60 && age <= intervalMinutes * 60) ||
    !(limit > BUFFER_KM) ||
    !usable(trip.line)
  )
    return [];

  const onRoute = new Set(trip.hazards.map((h) => h.id).filter(Boolean));
  const sections = new Map();
  for (const e of area.events) {
    if (
      e.kind !== "Road closure" ||
      e.section_confidence !== "certain" ||
      !Number.isInteger(e.section_index)
    )
      continue;
    if (!sections.has(e.section_index)) sections.set(e.section_index, []);
    sections.get(e.section_index).push(e);
  }
  if (!sections.size) return [];

  // Equirectangular projection local to the incident search area, in km.
  const [lat, lon] = area.center ?? area.home;
  const east = 111.195 * Math.cos((lat * Math.PI) / 180);
  const project = ([y, x]) => [(x - lon) * east, (y - lat) * 111.195];
  const route = trip.line.map(project);
  const result = [];
  for (const reports of sections.values()) {
    if (reports.some((e) => onRoute.has(e.id) || !usable(e.line))) continue;
    // Reject the entire section if even one direction touches the route.
    let nearest;
    for (const e of reports) {
      const separation = gap(route, e.line.map(project), limit);
      if (!separation) {
        nearest = null;
        break;
      }
      if (
        e.status === "Present" &&
        e.source === "TomTom" &&
        String(e.verification).trim().toLowerCase() === "certain" &&
        separation.km <= limit &&
        (!nearest || separation.km < nearest.km)
      ) {
        nearest = {
          road: e.road,
          location: e.location,
          line: e.line,
          ...separation,
        };
      }
    }
    if (nearest) result.push(nearest);
  }
  return result.sort((a, b) => a.km - b.km);
}
