import { build } from "esbuild";
import fs from "node:fs";
const dest = "custom_components/motor_traffic_watch_za/www/";
fs.mkdirSync(dest, { recursive: true });
fs.copyFileSync("node_modules/leaflet/LICENSE", dest + "LEAFLET-LICENSE.txt");
await build({
  entryPoints: ["frontend/card.js"],
  outfile: dest + "motor-traffic-watch-za.js",
  bundle: true,
  format: "iife",
  target: "es2022",
  minify: true,
  loader: { ".css": "text", ".svg": "text" },
});
