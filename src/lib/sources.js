// The source register (sources.yaml), and which thread pages cite each source.
import { parse } from "yaml";
import raw from "../../sources.yaml?raw";
import { threads, shortName } from "./threads.js";

export const SOURCES = parse(raw).sources ?? [];
const byId = new Map(SOURCES.map((s) => [s.id, s]));
export const getSource = (id) => byId.get(id);

export const KIND_LABELS = {
  supplier_guide: "Published supplier guide",
  research_notes: "Research notes (not a data source)",
  standard: "Standard",
};

/** Every thread that cites a source, with the pages and what it supports. */
export function citations(id) {
  return threads.flatMap((t) =>
    (t.meta.sources ?? []).filter((s) => s.ref === id).map((s) => ({ slug: t.core.slug, name: shortName(t), pages: s.pages, supports: s.supports })),
  );
}

/** Standards named on the thread pages, each with the threads that name it. */
export function standardsIndex() {
  const m = new Map();
  for (const t of threads) {
    for (const s of t.core.standards ?? []) {
      const k = s.designation;
      if (!m.has(k)) m.set(k, { designation: k, body: s.body, threads: [] });
      m.get(k).threads.push({ slug: t.core.slug, name: shortName(t) });
    }
  }
  return [...m.values()].sort((a, b) => a.designation.localeCompare(b.designation, "en", { numeric: true }));
}

/** Per thread: which published documents back it, beyond the standards it names. */
export function threadCoverage() {
  return threads.map((t) => {
    const refs = (t.meta.sources ?? []).filter((s) => s.ref).map((s) => s.ref);
    return { slug: t.core.slug, name: shortName(t), status: t.meta.status, refs: [...new Set(refs)], unverified: t.meta.unverified_fields ?? [] };
  });
}
