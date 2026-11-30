// Renders one studio image per thread (ThreadAtlas's own assets) into
// public/showcase/<slug>.webp. Run: node scripts/render-specimens.mjs
import { createRequire } from "node:module";
// Playwright is used only to run this script; it may be installed globally.
const { chromium } = createRequire(import.meta.url)("playwright");
import { spawn } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { parse } from "yaml";
import sharp from "sharp";

const BRASS = new Set(["pipe", "hydraulic_port", "flare", "compression", "face_seal", "gauge_connection", "gas_cylinder"]);
const specs = readdirSync("threads").filter((f) => f.endsWith(".yaml")).map((f) => {
  const t = parse(readFileSync(`threads/${f}`, "utf8")).core;
  const sizes = (t.sizes ?? []).map((s) => ({ d: String(s.designation), od: s.major_dia_mm ?? (s.major_dia_in ? s.major_dia_in * 25.4 : null), p: s.pitch_mm ?? (s.tpi ? 25.4 / s.tpi : null) })).filter((s) => s.p);
  // a familiar size: 1/2 in where the thread has one, else the middle of the table
  const s = sizes.find((x) => /(^|[^/\d])1\/2(\b|")/.test(x.d)) ?? sizes[Math.floor(sizes.length / 2)] ?? { od: 20, p: 1.5 };
  return {
    slug: t.slug, angle: t.angle_deg, pitch: s.p, od: s.od ?? s.p * 12,
    rounded: /^rounded|rounded crest/i.test(t.crest_root ?? "") || t.angle_deg === 55,
    tapered: t.geometry === "tapered", power: t.family === "power_screw",
    kind: BRASS.has(t.family) ? "fitting" : "bolt", brass: BRASS.has(t.family),
  };
});

const server = spawn("python3", ["-m", "http.server", "4700"], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 800));
const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 760, height: 1140 } });
await page.goto("http://localhost:4700/scripts/render/specimen.html");
await page.waitForFunction(() => window.ready === true);
for (const spec of specs) {
  const url = await page.evaluate((s) => window.renderSpecimen(s), spec);
  const png = Buffer.from(url.split(",")[1], "base64");
  await sharp(png).trim({ threshold: 1 }).extend({ top: 30, bottom: 30, left: 30, right: 30, background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82, alphaQuality: 90 }).toFile(`public/showcase/${spec.slug}.webp`);
  console.log("rendered", spec.slug);
}
await browser.close();
server.kill();
