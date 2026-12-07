# Thread Reference Site: project brief

Read this first. It carries the context from the planning chat so work can resume without re-explaining.

## Goal
An open-contribution website that becomes the go-to source for thread types used across industries (pipe/fitting threads first, fastener threads second). Global scope with an India angle. Details must be crystal clear and serve all kinds of users (buyers, technicians, engineers). Owner: Varun (Bangalore; B2B industrial sales, UHP fluid components, so pipe/fitting expertise is the edge).

Not a profit project: ads (plus voluntary contributions) only to cover running costs.

## Research findings (Nov 2026)
- Many scattered supplier PDFs/blogs comparing NPT, BSP, metric, UNC/UNF (e.g. Teesing, Sealcon, hydraulic thread-ID guides). None found that organises threads by industry with clear "do not mate" guidance.
- No dedicated India site found. Indian standards exist: IS 554 (adopts ISO 7-1, tapered pipe threads), IS 2643 (pipe threads, parallel; verify part/edition), IS 4218 (ISO metric profile), IS 1367 series (fastener properties), SP 42 (cross-reference of Indian thread standards to BS/ANSI/DIN).

## Decisions made
- **Scope:** ~20-50 thread types, one page each. Launch with pipe/fitting threads, then fasteners.
- **Page layout:** same core section order on every page. Warning box for "Do NOT mate with" is prominent. Sealant guidance with media/material cautions, linking to manufacturer data sheets. Own original illustrations only (no images lifted from catalogs/standards).
- **Data model:** one YAML file per thread. `core` (required for all) + optional `modules` (pipe_sealing, parallel_seal, fastener so far) + `extras` + `meta`. Add new modules only when a real thread needs one. Hide non-applicable fields; show "Not yet verified" for paths listed in `meta.unverified_fields`.
- **Open contribution:** PRs only, branch protection on `main`, 1-2 named reviewers. Every number needs a source; show standard edition and last-verified date. Code license MIT/Apache-2.0 (or AGPL if wanting fork-sharing); content CC BY or CC BY-SA, **no NonCommercial** (ads would conflict). Contributors must not paste text/tables from copyrighted standards or catalogs: cite the standard, give the values, explain in own words.
- **Safety:** wrong thread data can cause leaks/failures on pressure systems. Every page carries a "confirm with a gauge or caliper before purchase or installation" note, stronger for pressure/gas/oxygen. Lawyer to review the disclaimer wording before launch of the identifier.
- **Revenue (start simple):** ads, clearly labelled sponsorships, affiliate links (pitch gauges, PTFE tape, sealants); later a supplier directory and quote-request leads, printable charts, API for companies. Paid placements never change the data.
- **Hosting:** static site (Astro or Hugo) on Cloudflare Pages or GitHub Pages.
- **Owner decisions (27 Nov 2026):** code licence MIT (LICENSE added; content licence for the data still to confirm, brief suggests CC BY / CC BY-SA). Do not cite supplier guides (e.g. Swagelok); suppliers are for verifying details, not sources. Focus on threads only: skip thread-less connection systems (UHP face seals such as VCR/VCO-type, PFA flare systems, sanitary clamp unions).
- **Audience:** industrial engineers, managers, designers, R&D, production, manufacturing and procurement, age 18 to 65. Legibility first.

## Design system (redesign, Nov 2026)
- Look: drafting office. Cool paper `#F5F7F9`, navy ink `#0F1E38`, one drawing blue `#1D4ED8`, rules `#DCE3EC`. Red `#B42318` is reserved for do-not-mate. Dark mode is a blueprint sheet.
- Type: Source Serif 4 (headlines, key figures) + IBM Plex Sans (everything else), self-hosted via @fontsource. No all-caps labels, no arrows on links.
- Signature element: original SVG drawings generated from each thread's data (`src/lib/drawing.js`, `ProfileDrawing.astro`; home `Comparator.astro` overlays look-alike pairs). Motion: profiles draw once, plus the one-time comparator intro; all off under reduced motion.
- Thread pages are ruled "drawing sheet" sections (title in the margin), ending in an engineering title block. Home: see Customer journey below.
- **Theme toggle** (header, top right; `ThemeToggle.astro`): follows the system until clicked, then saved in localStorage `ta-theme` and applied before paint as `data-theme` on `<html>`. Dark tokens live under `@media (prefers-color-scheme: dark) :root:not([data-theme="light"])` and again under `:root[data-theme="dark"]`; keep both in sync. Filled/selected surfaces use `--solid`/`--on-solid`, footer `--footer`, badges `--danger-solid`/`--warn-solid` + `--on-badge`, so nothing inverts into a bright block in dark mode. Never use `--ink` as a background.
- **Text size control** (header, 100/115/130/150%, saved in localStorage, applied before paint). All sizes in rem; layout breakpoints are container queries in rem so larger text reflows to fewer columns. Test every change at 390 px and 1280 px, at text size 0 and 3, light and dark, with zero horizontal scroll.

## Identifier feature (on-screen thread gauge)
Concept: the user holds the physical thread up to the phone/PC screen and visually matches it to a life-size profile; if it matches they know it's right, otherwise try another type.
Design safeguards agreed:
1. **Calibration first:** user holds a credit card to the screen and adjusts a slider until the outline matches, so profiles display at true size.
2. **Pitch ruler overlay** as the primary check (pitch is easier to read than angle).
3. **Visual match is one input, not proof.** 55° vs 60° is hard to see by eye and taper isn't visible in a flat profile, so pair with questions (taper or parallel? measured OD?).
4. **Candidates view:** show look-alikes side by side (NPT / BSPT / BSPP etc.).
5. **Zoom mode** (real pitches are ~1-2 mm).
6. **Hardware warning:** don't press sharp threads on the screen; hold slightly above it or use a transparent sheet.
7. **Always show** the confirm-with-gauge/caliper message and a link to each candidate's "do not mate" section.
Optional later: photo analysis with a coin/card for scale, strictly as suggestions.

## Current state
- `schema/thread.schema.yaml`: JSON Schema (in YAML) with family rules (pipe needs pipe_sealing or parallel_seal; fastener needs the fastener module).
- `threads/*.yaml`: 25 entries. Owner review 2026-12-07: all 25 `reviewed` (reviewer shown as "Varun"; the 4 fixed ones, NPSM, NPT, JIS 30° and EN 837, were re-checked and approved). Sizes may carry their own `angle_deg` (EN 837 metric sizes are 60°) and `core.angle_note` explains it. Pipe: NPT, NPTF, BSPT, BSPP, NPSM. Fastener: ISO metric coarse, ISO metric fine, UNC, UNF, BSW, BSF. Ports: SAE ORB, ISO 6149, DIN 3852-2 / ISO 1179. Flare: JIC 37°, SAE 45°, JIS 30°. Compression: 24° cone (DIN 2353 / ISO 8434-1). Face seal: ORFS. Gauge: EN 837. Power screw: Acme, metric trapezoidal. Gas cylinder: BS 341 G5/8 outlet, DIN 477 W21.8x1/14. Conduit: PG.
- Size rows may carry `stress_area_mm2` and `tap_drill_mm`. Stress areas are calculated (metric As = π/4 (d − 0.9382P)²; inch As = 0.7854 (d − 0.9743/n)²); tap drills are the usual workshop sizes (d − P, with M8 6.8 and M12 10.2). Say so on the page.
- `do_not_mate.thread` may be a slug or a plain name; a plain name (contains a space) is shown as text without "no page yet" and is left out of the home page pairs.
- Schema has a `connection` module (seal mechanism, seal location, seat angle, holding thread, checks) required for families `hydraulic_port`, `flare`, `compression`, `face_seal`, `gauge_connection`, `gas_cylinder`. Use it whenever the thread only holds the joint and something else seals.
- **v0.1 prototype** (Next.js, repo `varunspike/AuditedoldTA`) was reviewed and is NOT the codebase; this repo is the live one. Ported so far: visual style (navy/pale-blue cards), end-connection content (rewritten as YAML with sizes and unverified flags). Since ported as threads: metric, UNC/UNF, Acme, Tr. Not ported: buttress, analytical fluidics ports, thread finder, compare page, overlay, data policy text. Out of scope (no thread or not a thread type): UHP face seal (VCR/VCO-type), PFA systems, DIN 11851/11853/11864 sanitary, PV DC connectors. Skipped on purpose: "NPT with shoulder O-seal" (vendor-specific), AI-generated market images, Swagelok guide measured male/female diameters (unverified; owner to decide on citing a single supplier's guide).
- `roadmap.yaml` lists planned threads (name, family, note); `/coverage/` draws the coverage tree from it plus `threads/`. `validate.py` checks roadmap families and fails if a planned name already has a page, so delete the roadmap line when you add the page.
- Private preview of the built site is published as a claude.ai artifact (https://claude.ai/artifact/FgZZn1FEB232peCrJfDRN6). To refresh: `npm run build`, copy `dist/` to a scratch folder, run `python -I scripts/preview_relative.py <folder>`, publish `<folder>/index.html` with every other file in `files`. The real deploy target is still Cloudflare Pages.
- **On-screen gauge** (`src/pages/gauge.astro`): (1) calibrate with a bank card (ISO/IEC 7810 ID-1, 85.60 x 53.98 mm; outline turns sideways on narrow screens), px per mm saved in localStorage `ta-pxmm`; (2) thread and size pickers draw a life-size profile in px (not rem, so text size never changes it) with a pitch ruler (tick per crest, number every 5) and a 10 mm check bar; zoom 2x/4x is labelled "not life size"; (3) look-alikes at the same scale (pitch within 4%, OD within 10%, do-not-mate first); (4) "Narrow it down" finder from measured OD (mm/inch), pitch (mm/TPI) and taper, ranked, click to load on the gauge. `?t=slug&s=size` deep-links. Data built at compile time from `threads/`.
- **Navigation:** header has Threads (a menu button, `ThreadMenu.astro`: every thread grouped by family, filter box, Enter opens the first match, Esc closes), Industries, Identify, Gauge, Compare, Coverage (temporary), gold Showcase button, text size, theme. Thread pages end with an "Also in this family" row.
- **Compare** (`src/pages/compare.astro`, nav item, and "Compare with its look-alike" on thread pages): pick thread + size for A and B (swap button, `?a=&as=&b=&bs=` deep links). Verdict: same thread / listed do-not-mate (uses the severity and reason from the data) / same thread form (same angle, taper, pitch and diameter within 1%: "they screw together", then compares how each seals) / same pitch and diameter within 4% ("close enough to start, do not mix") / same pitch different size / will not engage. Both profiles overlaid at one scale, and a side-by-side table with differences highlighted.
- **Reminder set** (scheduled task, 30 Dec 2026): add a pitch gauge affiliate link (gauge page, identify step 1, thread safety note), clearly labelled; ask Varun for the store and link.
- **Owner's technical review:** `python -I scripts/review_pack.py` regenerates `review/THREADS-REVIEW.md` (every thread's details from the YAML, render image, ⚠ on unverified fields, a review box) and `review/review-log.csv` (one row per thread: decision Approved / Not approved / Pending, last_approved, reviewer, comments, fields_to_fix). Existing CSV decisions are kept and shown in the review boxes. When Varun approves a thread, apply it to that YAML's `meta` (status `reviewed`, `reviewer`, `last_verified`) and fix any `fields_to_fix` first.
- **Showcase** (`src/pages/showcase.astro`, gold "Showcase" button in the header on every page): owner's reference was a VHS-shelf hero; adapted to a shelf of thread specimens. 25 spines (round angle badge at the top, "THREAD / ATLAS" and group tag at the foot; colour by tab: Pipe brass, Fasteners steel, Fittings blue, Special red) on a 3D shelf with a start and an end; the active one turns out to its cover; family tabs with sliding indicator; masked caption swaps; custom ring cursor (OPEN over the cover); click or tap the turned-out cover (detected by its on-screen box, since clicks on 3D-rotated faces are unreliable) and a card (on blue engineering graph paper) grows out of it with the render revealed by ink blots. The shelf has ends (counter, arrows stop). Exit button top right (and Escape) goes back to the previous page on the site, else home. Plain CSS/JS, global styles (JS builds the spines). Uppercase boxed labels are allowed on this page only, per the reference.
- **Specimen renders** (ThreadAtlas's own assets): `scripts/render-specimens.mjs` + `scripts/render/specimen.html` build each thread in Three.js from its YAML (angle, pitch to proportion, crest form, taper exaggerated), brass for fittings and steel for fasteners, transparent background, saved as `public/showcase/<slug>.webp`. Re-run after adding threads: `node scripts/render-specimens.mjs` (needs Playwright; Three.js is a devDependency, not shipped to the site).
- `industries.yaml`: 16 industries, each with the threads typically found there (slugs or roadmap names; validate.py checks them). `/industries/` draws it as a wired map on wide screens and a list on narrow screens or large text; `#industry-id` selects one.
- CI: `.github/workflows/check.yml` runs `validate.py` and `npm run build` on every PR and on `main`.
- `validate.py`: validates every thread file against the schema and checks slug = file name. Run `python -I validate.py` (needs `pyyaml`, `jsonschema`). All entries pass.
- **Static site (Astro 5, step 1 done):** `npm install`, then `npm run dev` / `npm run build` (output in `dist/`). `src/lib/threads.js` loads `threads/*.yaml` at build time; `src/pages/threads/[slug].astro` renders one page per thread in a fixed section order (header, safety note, red Do NOT mate box, at a glance, sizes, mates with, sealing/fastener data, identify, standards + India, where used, cautions/notes, sources). Empty sections are hidden; `meta.unverified_fields` paths show a "Not yet verified" tag. Pipe/hydraulic/flare/gas families get the stronger pressure safety note. Refs to threads without a page show "(no page yet)". Pitch in mm is derived from TPI (25.4/TPI) and marked with *. Index page groups threads by family.

## Customer journey (Nov 2026 redesign)
Think of the site as a house tour. Home = the entrance: one headline, the search box (the action people came for), and the look-alike comparator (`Comparator.astro`, pairs in `src/lib/pairs.js`, drawn to one px-per-mm scale so pitch drift shows). On a first visit (never under reduced motion) the comparator opens with a ~2.7 s intro inside the same drawing: a bolt side view, a tool cutting the thread, then a zoom into the top edge, which is the first pair's profile at 1/6 scale so it lands exactly on the comparator line (geometry in `Comparator.astro` frontmatter; `ta-intro-seen` in localStorage; "Replay the cut" button). The SVG uses `meet` with a viewBox set in JS: the intro starts framed on the whole bolt on any screen, and the camera eases to the comparator's centre-crop framing during the zoom. Then three doors (Identify, Industries, All threads) set as a drawing register, and a "Pick up where you left off" row for returning visitors (thread pages store the last 6 in localStorage `ta-recent`). Long lists live behind the doors: `/threads/` (families + look-alike pairs), `/identify/` (4 checks + link to `/gauge/`), `/industries/` (map). Keep the home page short; add new things behind a door, not on the entrance.

## Go-live checklist
- Remove `/coverage/` (src/pages/coverage.astro) and its nav link in `Base.astro`; it is noindex until then.
- Lawyer review of the safety and disclaimer wording.
- Content licence for the data (CC BY or CC BY-SA) and a LICENSE note for content.
- Reviewer sign-off: done for all 25 (07/12/2026). New threads stay "Draft" until reviewed. Thread pages show "Last reviewed DD/MM/YYYY" at the top (dates stored as YYYY-MM-DD).
- Cloudflare Pages: build `npm run build`, output `dist`.

## Data caveats (verify before publishing)
All content is draft. Entries list `unverified_fields`. Specifically check: NPT size range and mating notes (NPTF/NPSC), BSPP size table, the Indian standard numbers/editions (IS 2643 in particular), metric/inch stress areas and tap drills, and the pitch-matching claims in each "do not mate" reason. Cross-check against the actual standards.

## Next steps
1. ~~Scaffold the static site~~ (done; Astro). Still to add: illustration slots once SVGs exist. Cloudflare Pages settings: build `npm run build`, output `dist`, Node from `.node-version`.
2. ~~Build the on-screen gauge~~ (done: `/gauge/`, linked from Identify, each thread page and the home door). Still to do: test with real fittings on a few phones and monitors; lawyer review of the gauge wording before launch.
3. Draw original SVG illustrations (side view, cross-section, life-size profile) for NPT first.
4. ~~Add BSPT, NPTF, SAE 45°, metric, UNC/UNF, BSW, BSF, Acme, Tr, PG, 24° cone, BS 341 and DIN 477 cylinder outlets~~ (done, draft). Remaining candidates are in `roadmap.yaml` (shown on /coverage/). Gas cylinder pages need extra care: per-gas assignments are unverified.
5. Repo hygiene: README, CONTRIBUTING (sourcing and copyright rules; reuse v0.1 DATA_POLICY wording), LICENSE files (owner to choose code + content licences). ~~CI~~ done.
6. Later: fastener set, India standards mapping, cross-reference layer, ads/sponsor slots, supplier directory.

## Working style
Plain, clear writing; flag anything unverified rather than guessing; keep the schema growing from real pages, not guesses.
