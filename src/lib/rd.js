// Helpers for the redesign prototypes (/redesign/a|b|c/). Same data, same copy
// as the live pages; only the arrangement differs.
import { pitchRange, sealsOn, PRESSURE_FAMILIES } from "./threads.js";

export const DESIGNS = {
  a: { name: "Blueprint Night", ref: "busybox.io" },
  b: { name: "Open Sheet", ref: "primero.com" },
  c: { name: "Specimen Catalogue", ref: "ad.boutique" },
};

const fmt = (n) => (Math.round(n * 1000) / 1000).toString();

/** Key figures shown at the top of a thread page (same as the live page). */
export function figuresFor(thread) {
  const { core, modules = {} } = thread;
  const ps = modules.pipe_sealing;
  const pr = pitchRange(thread);
  const tpis = (core.sizes ?? []).map((s) => s.tpi).filter(Boolean);
  return [
    { k: "Thread angle", v: `${core.angle_deg}°`, sub: core.angle_note ?? "included" },
    { k: "Form", v: core.geometry === "tapered" ? "Tapered" : "Parallel", sub: ps?.taper?.ratio ?? (core.geometry === "parallel" ? "no change in diameter" : "") },
    pr && {
      k: "Pitch",
      v: pr[0] === pr[1] ? `${fmt(pr[0])}` : `${fmt(pr[0])}–${fmt(pr[1])}`,
      sub: tpis.length ? `mm, ${Math.min(...tpis) === Math.max(...tpis) ? Math.min(...tpis) : `${Math.max(...tpis)} to ${Math.min(...tpis)}`} per inch` : "mm",
    },
    sealsOn(thread) && { k: "Seals on", v: sealsOn(thread), sub: modules.connection || modules.parallel_seal ? "not the thread" : "", text: true },
  ].filter(Boolean);
}

/** Section index for a thread page, matching what ThreadSections renders. */
export function tocFor(thread) {
  const { core, modules = {}, extras = {} } = thread;
  const notes = (extras.material_cautions ?? []).length + (extras.notes ?? []).length + (extras.legacy_notes ?? []).length;
  return [
    core.do_not_mate.length && ["dnm", "Do not mate with"],
    ["glance", "At a glance"],
    (core.sizes ?? []).length && ["sizes", "Sizes"],
    core.mates_with.length && ["mates", "Mates with"],
    modules.pipe_sealing && ["sealing", "Sealing"],
    modules.parallel_seal && ["sealing-par", "Sealing"],
    modules.connection && ["sealing-conn", "How it seals"],
    modules.fastener && ["fastener", "Fastener data"],
    extras.identification?.length && ["identify", "How to identify it"],
    ["standards", "Standards"],
    ["used", "Where it is used"],
    notes && ["notes", "Cautions and notes"],
    ["tb-title", "Sources"],
  ].filter(Boolean);
}

export const isPressure = (thread) => PRESSURE_FAMILIES.has(thread.core.family);

/** Thread link inside a prototype: NPT opens the prototype's own page. */
export const hrefFor = (slug, base) => (slug === "npt" ? `${base}npt/` : `/threads/${slug}/`);

/** Short data line for cards, e.g. "60° · 0.941–3.175 mm". */
export function cardLine(thread) {
  const pr = pitchRange(thread);
  return [`${thread.core.angle_deg}°`, thread.core.geometry === "tapered" ? "tapered" : "parallel", pr ? (pr[0] === pr[1] ? `${fmt(pr[0])} mm` : `${fmt(pr[0])}–${fmt(pr[1])} mm`) : null]
    .filter(Boolean)
    .join(" · ");
}

/** The three home doors (same copy as the live home page). */
export function doors(threads, industries) {
  const familyCount = new Set(threads.map((t) => t.core.family)).size;
  return [
    { href: "/identify/", title: "Identify a thread", line: "Holding a fitting and not sure what it is? Four quick checks, then an on-screen gauge at life size.", glyph: "caliper" },
    { href: "/industries/", title: "Threads by industry", line: `${industries.length} industries on one map, from refineries to solar plants.`, glyph: "map" },
    { href: "/threads/", title: "All threads", line: `${threads.length} threads in ${familyCount} families, each with a drawing and a do-not-mate list.`, glyph: "profile" },
  ];
}
