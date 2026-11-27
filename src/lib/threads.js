// Loads every threads/*.yaml file at build time.
// The YAML files are the single source of truth; validate.py checks them
// against schema/thread.schema.yaml. This loader only parses and indexes them.
import { parse } from "yaml";

const files = import.meta.glob("../../threads/*.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const threads = Object.entries(files)
  .map(([path, raw]) => {
    const data = parse(raw);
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
    : { href: null, label: ref, exists: false };
}

/** True when a dotted path (or one of its parents) is listed as unverified. */
export function isUnverified(thread, path) {
  const list = thread.meta?.unverified_fields ?? [];
  return list.some((p) => path === p || path.startsWith(p + "."));
}

export const FAMILY_LABELS = {
  pipe: "Pipe and fitting threads",
  fastener: "Fastener threads",
  hydraulic_port: "Hydraulic port threads",
  flare: "Flare threads",
  power_screw: "Power screw threads",
  gas_cylinder: "Gas cylinder threads",
  conduit: "Conduit threads",
  other: "Other threads",
};

// Families where a wrong thread can mean a pressure leak; these get the
// stronger safety note.
export const PRESSURE_FAMILIES = new Set(["pipe", "hydraulic_port", "flare", "gas_cylinder"]);

export const SEAL_LABELS = {
  o_ring: "O-ring",
  bonded_washer: "Bonded washer",
  copper_washer: "Copper washer",
  gasket: "Gasket",
  cutting_edge: "Cutting edge",
  other: "Other",
};
