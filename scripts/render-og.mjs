// Renders the link-preview cards (Open Graph images, 1200 x 630) into
// public/og/: default.jpg for most pages and <slug>.jpg for each thread page.
// ThreadsAtlas's own artwork: title, key facts, do-not-mate line, the thread's
// own profile as a horizon and its specimen render.
// Run after adding or renaming a thread: node scripts/render-og.mjs
// (needs Playwright, like render-specimens.mjs).
import { createRequire } from "node:module";
import { readFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { parse } from "yaml";
import sharp from "sharp";
import { profileEdge } from "../src/lib/drawing.js";

const { chromium } = createRequire(import.meta.url)("playwright");
const W = 1200, H = 630;
const SITE = "threadsatlas.com";
// credit on every card: the images are CC BY 4.0 (LICENSE-DATA.md)
const MARK = "© 2026 ThreadsAtlas · CC BY 4.0";
const NOTICE = "Copyright 2026 ThreadsAtlas, threadsatlas.com. Licensed under CC BY 4.0, https://creativecommons.org/licenses/by/4.0/"; // printed on every card; the preview itself links to the page

const FAMILY = {
  pipe: "Pipe and fitting threads", fastener: "Fastener threads", hydraulic_port: "Hydraulic and instrument ports",
  flare: "Flare connections", compression: "Cone and compression fittings", face_seal: "Face-seal connections",
  gauge_connection: "Gauge connections", power_screw: "Power screw threads", gas_cylinder: "Gas cylinder threads",
  conduit: "Conduit threads", other: "Other threads",
};

const font = (p) => `data:font/woff2;base64,${readFileSync(p).toString("base64")}`;
const FONTS = `
@font-face { font-family: Serif; src: url(${font("node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2")}); font-weight: 200 900; }
@font-face { font-family: Plex; src: url(${font("node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2")}); font-weight: 500; }
@font-face { font-family: Plex; src: url(${font("node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2")}); font-weight: 600; }`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const deg = (s) => String(s).replace(/(\d)\s?deg\b/g, "$1°");

const all = readdirSync("threads").filter((f) => f.endsWith(".yaml")).map((f) => parse(readFileSync(`threads/${f}`, "utf8")));
const nameOf = new Map(all.map((t) => [t.core.slug, t.core.name.split(" (")[0]]));

/** The thread's own profile across the foot of the card, drawn big like the home horizon. */
function horizon({ angle, rounded, power }) {
  const pitch = power ? 120 : 84;
  const flat = power ? 0.37 : 1 / 8;
  const H0 = pitch / (2 * Math.tan(((angle / 2) * Math.PI) / 180));
  const rootY = 150 - 22;
  const e = profileEdge({ x0: -pitch / 2, teeth: Math.ceil(W / pitch) + 2, pitch, angle, rootY: rootY + H0 * flat, rounded, flat });
  return `<svg class="hz" viewBox="0 0 ${W} 150" preserveAspectRatio="none" aria-hidden="true">
    <path d="${e.d} L ${W + pitch * 2} 150 L ${-pitch} 150 Z" fill="#e3ebfb"/>
    <path d="${e.d}" fill="none" stroke="#1D4ED8" stroke-width="3" stroke-linejoin="round"/>
  </svg>`;
}

function card({ title, kicker, facts, warn, profile, render }) {
  const img = render && existsSync(render) ? `<img class="spec" src="data:image/webp;base64,${readFileSync(render).toString("base64")}" alt="">` : "";
  return `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
  * { box-sizing: border-box; margin: 0; }
  body { width: ${W}px; height: ${H}px; overflow: hidden; background: linear-gradient(180deg, #dfe8fb 0%, #eef3fd 55%, #F5F7F9 100%); color: #0F1E38; font-family: Plex, sans-serif; position: relative; }
  .top { position: absolute; left: 64px; right: 64px; top: 48px; display: flex; align-items: center; justify-content: space-between; }
  .brand { --line: #1D4ED8; font: 650 40px/1 Serif; letter-spacing: -0.015em; }
  /* Wordmark (chosen 12/12/2026): "Threads" in ink, "Atlas" in drawing blue, and a sharp
     60-degree thread profile running under the whole name. The thread is a repeating mask, so
     every tooth keeps its true 60-degree angle at any width or text size. */
  .wordmark { position: relative; display: inline-block; padding-bottom: 0.42em; line-height: 1; }
  .wordmark .wm-acc { color: var(--line); }
  .wordmark::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 0.3em; background: var(--line);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M-10 18.66 L0 1.34 L10 18.66 L20 1.34 L30 18.66' fill='none' stroke='%23000' stroke-width='2.6' stroke-linejoin='miter' stroke-miterlimit='10'/%3E%3C/svg%3E") repeat-x left center / 0.3em 0.3em; mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M-10 18.66 L0 1.34 L10 18.66 L20 1.34 L30 18.66' fill='none' stroke='%23000' stroke-width='2.6' stroke-linejoin='miter' stroke-miterlimit='10'/%3E%3C/svg%3E") repeat-x left center / 0.3em 0.3em; }
  
  .kicker { font: 500 22px/1 Plex; color: #3a4a66; background: rgba(255,255,255,.7); border: 1.5px solid #c9d5ea; border-radius: 999px; padding: 10px 20px; }
  .main { position: absolute; left: 64px; top: 140px; width: ${render ? 700 : 1072}px; }
  h1 { font: 400 92px/1.02 Serif; letter-spacing: -0.035em; text-wrap: balance; }
  .facts { margin-top: 22px; font: 500 27px/1.35 Plex; color: #33425e; }
  .warn { margin-top: 16px; font: 600 26px/1.3 Plex; color: #B42318; display: flex; gap: 12px; align-items: baseline; }
  .warn i { flex: none; width: 14px; height: 14px; border-radius: 50%; background: #B42318; transform: translateY(-2px); }
  .spec { position: absolute; right: 40px; top: 96px; width: 400px; height: 400px; object-fit: contain; filter: drop-shadow(0 24px 28px rgba(15,30,56,.22)); }
  .hz { position: absolute; left: 0; bottom: 0; width: ${W}px; height: 150px; }
  .copy { position: absolute; left: 48px; bottom: 40px; font: 500 19px/1 Plex; color: #3a4a66; background: rgba(255,255,255,.88); border: 1.5px solid #c9d5ea; border-radius: 999px; padding: 11px 20px; }
  .url { position: absolute; right: 48px; bottom: 34px; font: 600 26px/1 Plex; color: #fff; background: #1D4ED8; border-radius: 999px; padding: 14px 26px; box-shadow: 0 10px 24px -10px rgba(15,30,56,.5); }
  </style></head><body>
  <div class="top">
    <div class="brand wordmark">Threads<span class="wm-acc">Atlas</span></div>
    <div class="kicker">${esc(kicker)}</div>
  </div>
  ${img}
  <div class="main">
    <h1>${esc(title)}</h1>
    ${facts ? `<p class="facts">${esc(facts)}</p>` : ""}
    ${warn ? `<p class="warn"><i></i><span>${esc(warn)}</span></p>` : ""}
  </div>
  ${horizon(profile)}
  <div class="copy">${esc(MARK)}</div>
  <div class="url">${esc(SITE)}</div>
  </body></html>`;
}

// shrink the headline until it and the lines under it clear the horizon
async function fit(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const h1 = document.querySelector("h1");
    const main = document.querySelector(".main");
    let size = 92;
    while (size > 44 && (main.getBoundingClientRect().bottom > 630 - 150 - 14 || h1.getBoundingClientRect().height > size * 1.02 * 2 + 4)) {
      size -= 2;
      h1.style.fontSize = `${size}px`;
    }
  });
}

const cards = [
  {
    out: "default",
    title: "Know the thread before it meets the fitting.",
    kicker: "Free and open reference",
    facts: "Pipe, fitting and fastener threads, with the look-alikes that cause leaks.",
    profile: { angle: 60, rounded: false, power: false },
    render: "public/showcase/npt.webp",
  },
  ...all.map(({ core }) => {
    const sizes = (core.sizes ?? []).map((s) => ({ d: String(s.designation), p: s.pitch_mm ?? null, tpi: s.tpi ?? null })).filter((s) => s.p || s.tpi);
    const s = sizes.find((x) => /(^|[^/\d])1\/2(\b|")/.test(x.d)) ?? sizes[Math.floor(sizes.length / 2)];
    const pitch = s ? (s.tpi ? `${s.d} has ${s.tpi} threads per inch` : `${s.d} has a ${s.p} mm pitch`) : "";
    const form = core.geometry === "tapered" ? "tapered 1:16" : "parallel";
    const facts = [`${deg(core.angle_deg)}° thread`, form, pitch].filter(Boolean).join(", ");
    const dnm = core.do_not_mate.map((d) => (/\s/.test(d.thread) ? d.thread.replace(/^The /, "the ") : nameOf.get(d.thread) ?? d.thread));
    const warn = dnm.length ? `Do not mate with ${dnm.slice(0, 3).join(", ")}${dnm.length > 3 ? " and others" : ""}` : "";
    return {
      out: core.slug,
      title: core.name,
      kicker: FAMILY[core.family] ?? "Thread",
      facts: facts.charAt(0).toUpperCase() + facts.slice(1),
      warn,
      profile: { angle: core.angle_deg, rounded: /^rounded|rounded crest/i.test(core.crest_root ?? "") || core.angle_deg === 55, power: core.family === "power_screw" },
      render: `public/showcase/${core.slug}.webp`,
    };
  }),
];

mkdirSync("public/og", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
for (const c of cards) {
  await page.setContent(card(c), { waitUntil: "load" });
  await fit(page);
  const png = await page.screenshot({ type: "png" });
  await sharp(png).withExif({ IFD0: { Copyright: NOTICE, Artist: "ThreadsAtlas" } }).jpeg({ quality: 86, mozjpeg: true }).toFile(`public/og/${c.out}.jpg`);
  console.log("card", c.out);
}
await browser.close();
