import assert from "node:assert/strict";
import { avoidedClosures } from "../frontend/avoidance.js";

const now = 10000;
const trip = {
  line: [
    [-34, 18.4],
    [-34, 18.5],
  ],
  km: 9.2,
  hazards: [],
};
const report = {
  id: "tt1",
  road: "M48",
  location: "West → East",
  source: "TomTom",
  kind: "Road closure",
  verification: "certain",
  section_confidence: "certain",
  status: "Present",
  section_index: 0,
  line: [
    [-33.988, 18.44],
    [-33.988, 18.46],
  ],
};
const area = {
  home: trip.line[0],
  covered: true,
  provider: "tomtom",
  incidents_at: now,
};
const compare = (events, route = {}, feed = {}) =>
  avoidedClosures({ ...trip, ...route }, { ...area, events, ...feed }, now, 20);
const reverse = {
  ...report,
  id: "tt2",
  line: [...report.line].reverse(),
  verification: "probable",
};
const before = JSON.stringify([trip, report, reverse]);
const [match] = compare([reverse, report, report]);
assert.equal(compare([reverse, report, report]).length, 1);
assert.equal(match.road, "M48");
assert.equal(match.segment, 0);
assert.ok(Math.abs(match.km - 1.334) < 0.002);
assert.equal(JSON.stringify([trip, report, reverse]), before);
const closer = {
  ...report,
  section_index: 1,
  road: "N7",
  id: "tt3",
  line: [
    [-33.995, 18.42],
    [-33.995, 18.43],
  ],
};
assert.deepEqual(
  compare([report, closer]).map((e) => e.road),
  ["N7", "M48"],
);
assert.deepEqual(compare([report], { km: 4 }), []);
assert.deepEqual(
  compare([report, reverse], { hazards: [{ id: reverse.id }] }),
  [],
);
assert.deepEqual(compare([report], { line: [] }), []);
for (const feed of [
  { covered: false },
  { provider: "itraffic" },
  { incidents_at: now - 1201 },
  { incidents_at: null },
]) {
  assert.deepEqual(compare([report], {}, feed), []);
}
for (const change of [
  { kind: "Lane closure" },
  { verification: "probable" },
  { section_confidence: "other" },
  { status: "Expired" },
  { line: null },
  { line: [[-33.99, 18.45]] },
  {
    line: [
      [-33.99, 18.45],
      [-33.99, 18.45],
    ],
  },
  {
    line: [
      [-33.99, 18.45],
      [NaN, 18.47],
    ],
  },
  {
    line: [
      [-33.95, 18.45],
      [-33.96, 18.47],
    ],
  }, // Too distant.
  {
    line: [
      [-34.01, 18.45],
      [-33.99, 18.45],
    ],
  }, // Crosses between vertices.
  {
    line: [
      [-34, 18.45],
      [-34, 18.55],
    ],
  }, // Collinear overlap.
  {
    line: [
      [-33.99, 18.5],
      [-34, 18.5],
    ],
  }, // Touches the destination.
  {
    line: [
      [-33.999, 18.45],
      [-33.999, 18.46],
    ],
  }, // Inside the uncertainty buffer.
]) {
  assert.deepEqual(
    compare([{ ...report, ...change }]),
    [],
    JSON.stringify(change),
  );
}
assert.deepEqual(compare([report, { ...reverse, line: trip.line }]), []);
console.log("Closure geometry, confidence, freshness and deduplication passed");
