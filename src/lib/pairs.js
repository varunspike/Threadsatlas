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
    id: "straight",
    tab: "G1/2 or 1/2 NPSM",
    cut: "Cutting a G1/2 thread",
    a: { slug: "bspp", label: "G1/2 (BSPP)", pitch: 25.4 / 14 },
    b: { slug: "npsm", label: "1/2 NPSM", pitch: 25.4 / 14 },
    caption: "Both straight, both 14 threads per inch, and only 0.2 mm apart in diameter. They thread together, but the 55° and 60° flanks touch only in part and the seats are made for different fittings.",
  },
  {
    id: "port",
    tab: "Metric or inch port",
    cut: "Cutting an M18 x 1.5 port thread",
    a: { slug: "iso-6149", label: "M18 x 1.5", pitch: 1.5 },
    b: { slug: "sae-orb", label: "3/4-16 UNF", pitch: 25.4 / 16 },
    caption: "Two O-ring ports about 1 mm apart in size. An M18 x 1.5 stud starts in a 3/4-16 port, then the 6 % pitch difference makes it bind and cross-thread within a few turns.",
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
    id: "gauge",
    tab: "Gauge stem",
    cut: "Cutting a 1/2 in NPT gauge stem, tapered",
    a: { slug: "npt", label: "1/2 NPT (tapered)", pitch: 25.4 / 14, taper: true },
    b: { slug: "en-837-gauge", label: "G1/2 B (straight)", pitch: 25.4 / 14 },
    caption: "US gauges often have a 1/2 NPT stem, European ones G1/2 B. Both are about 21 mm with 14 threads per inch. Forced together, the taper wedges and the gasket never seals. (Taper exaggerated in the drawing.)",
  },
];
