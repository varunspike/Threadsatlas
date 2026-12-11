// Geometry for the size picker profile (redesign prototypes). Used at build
// time for the first size and in the browser when the reader picks another.
// One scale per thread (px per mm), so a finer pitch shows more teeth.
import { profileEdge, angleArc, flankLines } from "./drawing.js";

export const LP = { W: 1200, H: 320, root: 246, floor: 300 };

export function lpScale(maxPitch, angle) {
  const half = ((angle / 2) * Math.PI) / 180;
  return Math.min(LP.W / (5 * maxPitch), 190 / (maxPitch / (2 * Math.tan(half))));
}

/** Path, body and pitch-dimension geometry for one size. */
export function lpGeometry({ pitch, angle, rounded, tapered, power, scale }) {
  const p = pitch * scale;
  const half = ((angle / 2) * Math.PI) / 180;
  const flat = power ? 0.37 : 1 / 8;
  const rootY = LP.root + (flat * p) / (2 * Math.tan(half));
  const x0 = -p / 2;
  const teeth = Math.ceil((LP.W - x0) / p) + 1;
  const e = profileEdge({ x0, teeth, pitch: p, angle, rootY, rounded, taper: tapered ? -0.03 : 0, flat });
  const xEnd = x0 + teeth * p;
  const body = `${e.d} L ${xEnd} ${LP.floor} L ${x0} ${LP.floor} Z`;
  // pitch dimension between two crests near the middle
  const k = Math.max(1, Math.floor(e.apexes.crest.length / 2) - 1);
  const [c1, c2] = [e.apexes.crest[k], e.apexes.crest[k + 1]];
  const dimY = Math.min(c1[1], c2[1]) - 26;
  // included angle, marked at a root to the right of the pitch dimension
  const H = p / (2 * Math.tan(half));
  const ra = e.apexes.sharpRoot[Math.min(k + 3, e.apexes.sharpRoot.length - 2)];
  const arcR = Math.max(34, H * 0.55);
  const arc = angleArc(ra[0], ra[1], angle, arcR);
  const guides = flankLines(ra[0], ra[1], angle, H + 16);
  const angY = ra[1] - arcR * Math.cos(half) - 12;
  // Named parts, spread across the width so fine pitches never crowd them:
  // crest (label above), root and flank (labels below, in the hatched body).
  const near = (pts, x) => pts.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a));
  const cl = near(e.apexes.crest.filter((c) => c[0] > 40), LP.W * 0.1);
  const rp = near(e.apexes.root.filter((r) => r[0] > cl[0] + 10), LP.W * 0.22);
  // flank: midway down the rising flank just right of the root label
  const fc = e.apexes.crest.find((c) => c[0] > rp[0] + 1) ?? c1;
  const fm = [(rp[0] + fc[0]) / 2, (rp[1] + fc[1]) / 2];
  const labelY = LP.floor - 8;
  return {
    d: e.d, body, c1, c2, dimY, arc, guides, ang: [ra[0], angY], crest: [cl[0], cl[1] - 16],
    root: { pt: rp, at: [rp[0], labelY] },
    flank: { pt: fm, at: [Math.max(fm[0] + 70, rp[0] + 90), labelY] },
  };
}
