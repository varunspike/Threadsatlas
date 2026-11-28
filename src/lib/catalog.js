// Planned threads (roadmap.yaml) and industries (industries.yaml), resolved
// against the thread pages. validate.py guarantees every reference resolves.
import { parse } from "yaml";
import roadmapRaw from "../../roadmap.yaml?raw";
import industriesRaw from "../../industries.yaml?raw";
import { threads, getThread, shortName, FAMILY_LABELS } from "./threads.js";

export const planned = parse(roadmapRaw).planned ?? [];
const plannedByName = new Map(planned.map((p) => [p.name, p]));

/** A thread reference as the maps show it. */
export function node(ref) {
  const t = getThread(ref);
  if (t) return { key: t.core.slug, label: shortName(t), family: t.core.family, href: `/threads/${t.core.slug}/`, planned: false };
  const p = plannedByName.get(ref);
  return { key: ref, label: p?.name ?? ref, family: p?.family ?? "other", href: null, planned: true };
}

export const industries = (parse(industriesRaw).industries ?? []).map((i) => ({
  ...i,
  nodes: i.threads.map(node),
}));

/** Every thread used by at least one industry, grouped by family in the usual order. */
export function boardGroups() {
  const seen = new Map();
  for (const i of industries) for (const n of i.nodes) if (!seen.has(n.key)) seen.set(n.key, n);
  return Object.keys(FAMILY_LABELS)
    .map((f) => ({
      family: f,
      label: FAMILY_LABELS[f],
      nodes: [...seen.values()].filter((n) => n.family === f).sort((a, b) => Number(a.planned) - Number(b.planned) || a.label.localeCompare(b.label)),
    }))
    .filter((g) => g.nodes.length);
}

export { threads };
