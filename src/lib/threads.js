// Loads every threads/*.yaml file at build time.
// The YAML files are the single source of truth; validate.py checks them
// against schema/thread.schema.yaml. This loader only parses and indexes them.
import { parse } from "yaml";

// Data files write angles as "37 deg" (easy to type); show them as "37°".
function degrees(v) {
  if (typeof v === "string") return v.replace(/(\d)\s?deg\b/g, "$1°");
  if (Array.isArray(v)) return v.map(degrees);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "slug" || k === "thread" ? x : degrees(x)]));
  return v;
}

const files = import.meta.glob("../../threads/*.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const threads = Object.entries(files)
  .map(([path, raw]) => {
    const data = degrees(parse(raw));
    const fileSlug = path.split("/").pop().replace(/\.yaml$/, "");
    if (data?.core?.slug !== fileSlug) {
      throw new Error(`${path}: core.slug must match the file name (run validate.py)`);
    }
    return data;
  })
  .sort((a, b) => a.core.name.localeCompare(b.core.name));

const bySlug = new Map(threads.map((t) => [t.core.slug, t]));

export function getThread(slug) {
  return bySlug.get(slug);
}

/** Link target and label for a thread reference (slug or plain name). */
// Refs without a page yet keep their slug as written and are marked "no page yet".
export function threadRef(ref, currentSlug) {
  if (ref === currentSlug) return { href: null, label: "Same thread", exists: false, self: true };
  const t = bySlug.get(ref);
  return t
    ? { href: `/threads/${t.core.slug}/`, label: t.core.name, exists: true }
    : { href: null, label: ref, exists: false, plain: /\s/.test(ref) };
}

/** True when a dotted path (or one of its parents) is listed as unverified. */
export function isUnverified(thread, path) {
  const list = thread.meta?.unverified_fields ?? [];
  return list.some((p) => path === p || path.startsWith(p + "."));
}

export const FAMILY_LABELS = {
  pipe: "Pipe and fitting threads",
  fastener: "Fastener threads",
  hydraulic_port: "Hydraulic and instrument ports",
  flare: "Flare connections",
  compression: "Cone and compression fittings",
  face_seal: "Face-seal connections",
  gauge_connection: "Gauge connections",
  power_screw: "Power screw threads",
  gas_cylinder: "Gas cylinder threads",
  conduit: "Conduit threads",
  other: "Other threads",
};

// Families where a wrong thread can mean a pressure leak; these get the
// stronger safety note.
export const PRESSURE_FAMILIES = new Set(["pipe", "hydraulic_port", "flare", "compression", "face_seal", "gauge_connection", "gas_cylinder"]);

export const SEAL_LABELS = {
  o_ring: "O-ring",
  bonded_washer: "Bonded washer",
  copper_washer: "Copper washer",
  gasket: "Gasket",
  cutting_edge: "Cutting edge",
  other: "Separate seat or gasket",
};

export const SEAL_LOCATION_LABELS = {
  flare_seat: "Flare seat",
  cone_seat: "Cone seat",
  port_chamfer: "O-ring in the port chamfer",
  face: "Flat face",
  shoulder_gasket: "Gasket or ring under the shoulder",
  other: "A separate seat or gasket",
};

/** Short description used on cards: what seals the joint. */
export function sealsOn(t) {
  const m = t.modules ?? {};
  if (m.connection) return SEAL_LOCATION_LABELS[m.connection.seal_location] ?? "Separate seal";
  if (m.pipe_sealing) return "Thread + sealant";
  if (m.parallel_seal) return "Washer, O-ring or seat";
  return null;
}

/** One-line description of each family, shown on the home page. */
export const FAMILY_NOTES = {
  pipe: "Threads that join pipe and fittings. Tapered ones seal on the thread; parallel ones need a washer, O-ring or seat.",
  fastener: "Bolts, studs, nuts and tapped holes. These hold parts together and do not seal.",
  hydraulic_port: "Straight-thread ports where an O-ring, washer or sealing edge does the sealing.",
  flare: "Tube and hose ends that seal metal-to-metal on an angled seat. The thread only clamps.",
  compression: "Tube fittings where a ring bites or seals on the tube inside a cone. The nut thread only clamps.",
  face_seal: "Ends that seal on a flat face with an O-ring. The thread only clamps.",
  gauge_connection: "Pressure-gauge stems and the ports they screw into.",
  power_screw: "Lead screws and jacks that move a load.",
  gas_cylinder: "Cylinder valve outlets, where the thread hand and size keep different gases apart.",
  conduit: "Electrical conduit and cable entries.",
  other: "Threads that do not fit the groups above.",
};

/** Smallest and largest pitch on a page, in mm (derived from TPI where needed). */
export function pitchRange(t) {
  const p = (t.core.sizes ?? [])
    .map((s) => s.pitch_mm ?? (s.tpi ? 25.4 / s.tpi : null))
    .filter((v) => v != null);
  if (!p.length) return null;
  return [Math.min(...p), Math.max(...p)];
}

/** Critical look-alike pairs, de-duplicated (A/B and B/A count once). */
export function criticalPairs() {
  const seen = new Map();
  for (const t of threads) {
    for (const d of t.core.do_not_mate) {
      if (d.severity !== "critical" || /\s/.test(d.thread)) continue;
      const key = [t.core.slug, d.thread].sort().join("|");
      if (!seen.has(key)) seen.set(key, { a: t, b: d.thread, reason: d.reason });
    }
  }
  return [...seen.values()];
}

/** Small index for the client-side search box. */
export function searchIndex() {
  return threads.map((t) => ({
    s: t.core.slug,
    n: t.core.name,
    f: FAMILY_LABELS[t.core.family],
    k: [t.core.name, ...(t.core.aliases ?? []), ...(t.core.sizes ?? []).flatMap((x) => [x.designation, x.note ?? ""]), ...t.core.standards.map((x) => x.designation)]
      .join(" ")
      .toLowerCase(),
  }));
}

/** Short name: the part before any bracketed expansion, e.g. "NPT". */
export const shortName = (t) => t.core.name.split(" (")[0];
