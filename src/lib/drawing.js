// Generates schematic thread-profile geometry from a thread's data.
// Original drawings, built from first principles (included angle, pitch,
// crest/root form, taper). They are teaching schematics, not to scale.

const r = (n) => Math.round(n * 100) / 100;

/**
 * Points along one profile edge, left to right.
 * @param {object} o
 * @param {number} o.x0      start x (at a root centre)
 * @param {number} o.teeth   number of full pitches
 * @param {number} o.pitch   pitch in px
 * @param {number} o.angle   included angle in degrees
 * @param {number} o.rootY   y of the (sharp) root apex at x0
 * @param {boolean} o.rounded  rounded crests/roots (Whitworth) vs flat (truncated)
 * @param {number} o.taper   dy per px (negative rises to the right); 0 for parallel
 * @param {number} o.flat    crest/root flat width as a fraction of pitch (1/8 for V threads, about 0.37 for Acme/Tr)
 * @returns {{ d: string, H: number, t: number, depth: number, apexes: {crest: number[][], root: number[][], sharpRoot: number[][]} }}
 */
export function profileEdge({ x0, teeth, pitch, angle, rootY, rounded, taper = 0, flat = 1 / 8 }) {
  const half = ((angle / 2) * Math.PI) / 180;
  const H = pitch / (2 * Math.tan(half)); // sharp-V height
  const t = (flat * pitch) / (2 * Math.tan(half)); // truncation giving a crest flat of flat × pitch
  const dx = (depth) => depth * Math.tan(half); // horizontal offset at a depth from an apex
  const Y = (x, y) => r(y + taper * (x - x0));
  const crestY = rootY - H;
  const cmds = [];
  const crest = [];
  const root = [];
  const sharpRoot = [];
  let first = true;
  const P = (x, y) => `${r(x)} ${Y(x, y)}`;
  const go = (x, y) => {
    cmds.push(`${first ? "M" : "L"} ${P(x, y)}`);
    first = false;
  };

  for (let i = 0; i <= teeth; i++) {
    const rx = x0 + i * pitch; // root apex x
    root.push([r(rx), Y(rx, rootY - t)]);
    sharpRoot.push([r(rx), Y(rx, rootY)]);
    // root
    if (rounded) {
      go(rx - dx(2 * t), rootY - 2 * t);
      cmds.push(`Q ${P(rx, rootY)} ${P(rx + dx(2 * t), rootY - 2 * t)}`);
    } else {
      go(rx - dx(t), rootY - t);
      go(rx + dx(t), rootY - t);
    }
    if (i === teeth) break;
    // crest
    const cx = rx + pitch / 2;
    crest.push([r(cx), Y(cx, crestY + t)]);
    if (rounded) {
      go(cx - dx(2 * t), crestY + 2 * t);
      cmds.push(`Q ${P(cx, crestY)} ${P(cx + dx(2 * t), crestY + 2 * t)}`);
    } else {
      go(cx - dx(t), crestY + t);
      go(cx + dx(t), crestY + t);
    }
  }
  // crest/root: where the drawn outline is; sharpRoot: where the flanks meet if extended.
  return { d: cmds.join(" "), H, t, depth: H - 2 * t, apexes: { crest, root, sharpRoot } };
}

/** Arc between the two flanks of the groove whose sharp root apex is (cx, cy). */
export function angleArc(cx, cy, angle, radius) {
  const half = ((angle / 2) * Math.PI) / 180;
  const ax = cx - radius * Math.sin(half);
  const bx = cx + radius * Math.sin(half);
  const y = cy - radius * Math.cos(half);
  return `M ${r(ax)} ${r(y)} A ${radius} ${radius} 0 0 1 ${r(bx)} ${r(y)}`;
}

/** Flank guide lines from a root apex, extended upward by len. */
export function flankLines(cx, cy, angle, len) {
  const half = ((angle / 2) * Math.PI) / 180;
  const sx = len * Math.sin(half);
  const sy = len * Math.cos(half);
  return `M ${r(cx - sx)} ${r(cy - sy)} L ${r(cx)} ${r(cy)} L ${r(cx + sx)} ${r(cy - sy)}`;
}

/** True when the thread data describes rounded (Whitworth-type) crests. */
// Rounded only when the crests are ("Rounded crests...", "Rounded (Whitworth form)"), not "flat crest, rounded root".
export const isRounded = (core) => /^rounded|rounded crest/i.test(core.crest_root ?? "") || core.angle_deg === 55;
