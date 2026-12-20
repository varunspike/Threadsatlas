// Look-alike pair pages (/compare/<a>-vs-<b>/), built from the do-not-mate
// lists. Every pair where both threads have a page gets one page; A/B and B/A
// count once. The home comparator's pairs keep their order (NPT before BSPT);
// otherwise the thread named in more do-not-mate lists comes first, then
// alphabetical. Changing this order changes the URLs, so leave it stable.
import { threads, getThread, shortName, pitchRange, sealsOn } from "./threads.js";
import { PAIRS } from "./pairs.js";

const SEV_RANK = { critical: 0, caution: 1 };
const od = (s) => s.major_dia_mm ?? (s.major_dia_in != null ? s.major_dia_in * 25.4 : null);
const pitch = (s) => s.pitch_mm ?? (s.tpi ? 25.4 / s.tpi : null);

/** Sizes of A and B within 4 % on pitch and outside diameter: the ones that start together. */
export function lookalikeSizes(a, b) {
  const out = [];
  for (const sa of a.core.sizes ?? []) {
    const pa = pitch(sa), da = od(sa);
    if (!pa || !da) continue;
    for (const sb of b.core.sizes ?? []) {
      const pb = pitch(sb), db = od(sb);
      if (!pb || !db) continue;
      const dp = Math.abs(pa - pb) / pa, dd = Math.abs(da - db) / da;
      if (dp <= 0.04 && dd <= 0.04) out.push({ a: sa, b: sb, pa, pb, da, db, dp, dd });
    }
  }
  return out;
}

function build() {
  const preferred = PAIRS.map((p) => [p.a.slug, p.b.slug]);
  const refs = new Map();
  for (const t of threads) for (const d of t.core.do_not_mate) refs.set(d.thread, (refs.get(d.thread) ?? 0) + 1);
  const order = (p, q) => ((refs.get(q) ?? 0) - (refs.get(p) ?? 0)) || p.localeCompare(q);
  const map = new Map();
  for (const t of threads) {
    for (const d of t.core.do_not_mate) {
      const other = getThread(d.thread);
      if (!other || other.core.slug === t.core.slug) continue;
      const key = [t.core.slug, other.core.slug].sort().join("|");
      const e = map.get(key) ?? { key, notes: [] };
      e.notes.push({ from: t, sev: d.severity, reason: d.reason });
      map.set(key, e);
    }
  }
  return [...map.values()].map((e) => {
    const [x, y] = e.key.split("|");
    const pref = preferred.find(([p, q]) => (p === x && q === y) || (p === y && q === x));
    const [sa, sb] = pref ?? [x, y].sort(order);
    const a = getThread(sa), b = getThread(sb);
    const sev = e.notes.some((n) => n.sev === "critical") ? "critical" : "caution";
    e.notes.sort((m, n) => (m.from === a ? -1 : n.from === a ? 1 : 0));
    return {
      slug: `${sa}-vs-${sb}`,
      a,
      b,
      sev,
      notes: e.notes,
      title: `${shortName(a)} vs ${shortName(b)}`,
      sizes: lookalikeSizes(a, b),
      featured: Boolean(pref),
    };
  }).sort((m, n) => (n.featured - m.featured) || SEV_RANK[m.sev] - SEV_RANK[n.sev] || m.slug.localeCompare(n.slug));
}

export const versusPages = build();

/** The pair page for two slugs, in either order, or undefined. */
export const versusFor = (s1, s2) => versusPages.find((v) => (v.a.core.slug === s1 && v.b.core.slug === s2) || (v.a.core.slug === s2 && v.b.core.slug === s1));

/** Plain differences that help tell the two apart, worked out from the data. */
export function differences(a, b) {
  const A = shortName(a), B = shortName(b);
  const out = [];
  if (a.core.angle_deg !== b.core.angle_deg) {
    out.push(`Thread angle: ${A} is ${a.core.angle_deg}°, ${B} is ${b.core.angle_deg}°. Hold a ${a.core.angle_deg}° and a ${b.core.angle_deg}° pitch gauge leaf against the thread; light shows through the wrong one.`);
  }
  if (a.core.geometry !== b.core.geometry) {
    const [tap, par] = a.core.geometry === "tapered" ? [A, B] : [B, A];
    out.push(`Taper: ${tap} is tapered and ${par} is parallel. Measure the outside diameter at the first and at the last full thread; on ${tap} it grows toward the back, on ${par} it stays the same.`);
  }
  const ra = pitchRange(a), rb = pitchRange(b);
  if (ra && rb) {
    const same = lookalikeSizes(a, b).length;
    out.push(same
      ? `Pitch: some sizes share a pitch (see the table), so a pitch gauge alone will not separate them there. Use the angle, the diameter and the seal.`
      : `Pitch: no size of ${A} matches a size of ${B} on both pitch and diameter, so a pitch gauge and a caliper will separate them.`);
  }
  const sa = sealsOn(a), sb = sealsOn(b);
  const lc = (x) => (/^[A-Z][a-z]/.test(x) ? x[0].toLowerCase() + x.slice(1) : x);
  if (sa && sb && sa !== sb) out.push(`Seal: ${A} seals on ${lc(sa)}; ${B} seals on ${lc(sb)}. Look at what each joint needs to seal, not only at the thread.`);
  return out;
}
