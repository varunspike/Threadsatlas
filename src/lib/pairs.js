// Look-alike pairs for the home page comparator. Each pair is drawn to the
// same scale (px per mm) so pitch differences show as drift along the thread.
// Angles and crest forms come from the thread pages; pitches are the size named.
export const PAIRS = [
  {
    id: "pipe",
    tab: "1/2 in pipe",
    cut: "Cutting a 1/2 in NPT thread",
    a: { slug: "npt", label: "NPT", pitch: 25.4 / 14 },
    b: { slug: "bspt", label: "BSPT", pitch: 25.4 / 14 },
    caption: "Both have 14 threads per inch, so they screw together and feel tight. The 60° and 55° flanks never seal. It leaks under pressure.",
  },
  {
    id: "bolt",
    tab: "3/8 in bolt",
    cut: "Cutting a 3/8 in UNC thread",
    a: { slug: "unc", label: "UNC", pitch: 25.4 / 16 },
    b: { slug: "bsw", label: "BSW", pitch: 25.4 / 16 },
    caption: "Both have 16 threads per inch. The nut runs on, but the flanks touch only in part, so the joint can strip under load.",
  },
  {
    id: "m12",
    tab: "M12 coarse or fine",
    cut: "Cutting an M12 x 1.75 thread",
    a: { slug: "metric-coarse", label: "M12 x 1.75", pitch: 1.75 },
    b: { slug: "metric-fine", label: "M12 x 1.5", pitch: 1.5 },
    caption: "Same diameter, same 60° form. The first turn fits; by the third thread the crests clash and the nut cross-threads.",
  },
  {
    id: "taper",
    tab: "Tapered or straight",
    cut: "Cutting a 1/2 in NPT thread, tapered",
    a: { slug: "npt", label: "NPT (tapered)", pitch: 25.4 / 14, taper: true },
    b: { slug: "npsm", label: "NPSM (straight)", pitch: 25.4 / 14 },
    caption: "Same form, same pitch. NPT tapers and seals on the thread. NPSM is straight and needs a seat or gasket, so an NPT male in an NPSM nut leaks. (Taper exaggerated in the drawing.)",
  },
  {
    id: "gland",
    tab: "Cable gland",
    cut: "Cutting a PG13.5 thread",
    a: { slug: "pg-conduit", label: "PG13.5", pitch: 25.4 / 18 },
    b: { slug: "metric-fine", label: "M20 x 1.5", pitch: 1.5 },
    caption: "Close in size and pitch, but 80° against 60°. The gland cross-threads and the enclosure loses its IP rating.",
  },
];
