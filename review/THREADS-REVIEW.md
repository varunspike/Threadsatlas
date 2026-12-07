# ThreadAtlas technical review pack

Generated 2026-12-07 from `threads/*.yaml`, the same data the site shows. 25 threads.
Review status: **21 approved**, **4 not approved**, **0 pending**.

## How to review

1. Read each thread below. Check every number against the standard you trust (the sources are listed for each thread). Items marked ⚠ are already flagged as not yet verified on the site.
2. Record your decision in **`review/review-log.csv`** (opens in Excel or Google Sheets), one row per thread:
   - `decision`: `Approved`, `Not approved` or `Pending`
   - `last_approved`: date you approved it (YYYY-MM-DD)
   - `reviewer`: your name
   - `comments`: what is wrong or what you checked it against
   - `fields_to_fix`: which items need changing, e.g. `sizes G3/4; do-not-mate reason 2`
3. Send the CSV back (or commit it). Regenerating this document keeps your decisions and shows them in each review box. Approved threads can then be marked as reviewed on the site.

You can also write directly in the review box under each thread if you prefer to review on paper or in this file.

## Contents

- **Pipe and fitting threads**
  - [1. BSPP (British Standard Pipe Parallel)](#bspp) — Approved
  - [2. BSPT (British Standard Pipe Taper)](#bspt) — Approved
  - [3. NPSM (National Pipe Straight Mechanical)](#npsm) — Not approved
  - [4. NPT (National Pipe Taper)](#npt) — Not approved
  - [5. NPTF (Dryseal American Pipe Taper)](#nptf) — Approved
- **Fastener threads**
  - [6. BSF (British Standard Fine)](#bsf) — Approved
  - [7. BSW (British Standard Whitworth)](#bsw) — Approved
  - [8. ISO metric coarse (M)](#metric-coarse) — Approved
  - [9. ISO metric fine (M x pitch)](#metric-fine) — Approved
  - [10. UNC (Unified National Coarse)](#unc) — Approved
  - [11. UNF (Unified National Fine)](#unf) — Approved
- **Hydraulic and instrument ports**
  - [12. DIN 3852-2 / ISO 1179 G-thread port](#din-3852-2) — Approved
  - [13. ISO 6149 metric O-ring port](#iso-6149) — Approved
  - [14. SAE O-ring boss (ORB, SAE J1926)](#sae-orb) — Approved
- **Flare connections**
  - [15. JIC 37° flare (SAE J514)](#jic-37-flare) — Approved
  - [16. JIS 30° flare (Japanese hydraulic)](#jis-30-flare) — Not approved
  - [17. SAE 45° flare (SAE J512)](#sae-45-flare) — Approved
- **Cone and compression fittings**
  - [18. 24° cone fitting (DIN 2353 / ISO 8434-1)](#din-2353-24-cone) — Approved
- **Face-seal connections**
  - [19. O-ring face seal (ORFS, SAE J1453)](#orfs) — Approved
- **Gauge connections**
  - [20. EN 837 pressure gauge connection](#en-837-gauge) — Not approved
- **Power screw threads**
  - [21. Acme (general purpose)](#acme) — Approved
  - [22. Metric trapezoidal (Tr)](#trapezoidal) — Approved
- **Gas cylinder threads**
  - [23. 5/8 BSP cylinder valve outlet (BS 341)](#bs341-g5-8-outlet) — Approved
  - [24. W21.8 x 1/14 cylinder valve outlet (DIN 477)](#din-477-w21-8) — Approved
- **Conduit threads**
  - [25. PG conduit thread (Panzergewinde)](#pg-conduit) — Approved

---

<a id="bspp"></a>
## 1. BSPP (British Standard Pipe Parallel)

<img src="../public/showcase/bspp.webp" alt="Render of BSPP (British Standard Pipe Parallel)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/bspp/` · data file: `threads/bspp.yaml` · data status: reviewed, last updated 2026-12-07

> Parallel 55° pipe thread; the thread only holds the joint, the seal is made on a washer, O-ring or face.

Also called: G thread, Straight BSP, ISO 228-1

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 55° included |
| Crests and roots | Rounded (Whitworth form) |
| Hand | Right-hand |
| Seals with | Bonded washer, O-ring, Copper washer |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| G1/8 | 9.728 | – | 28 | 0.907* | – | – | – |
| G1/4 | 13.157 | – | 19 | 1.337* | – | – | – |
| G3/8 | 16.662 | – | 19 | 1.337* | – | – | – |
| G1/2 | 20.955 | – | 14 | 1.814* | – | – | – |
| G3/4 | 26.441 | – | 14 | 1.814* | – | – | – |
| G1 | 33.249 | – | 11 | 2.309* | – | – | – |
| G1-1/4 | 41.91 | – | 11 | 2.309* | – | – | – |
| G1-1/2 | 47.803 | – | 11 | 2.309* | – | – | – |
| G2 | 59.614 | – | 11 | 2.309* | – | – | – |
| G2-1/2 | 75.184 | – | 11 | 2.309* | – | – | – |
| G3 | 87.884 | – | 11 | 2.309* | – | – | – |
| G4 | 113.03 | – | 11 | 2.309* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **BSPP (British Standard Pipe Parallel)**: G male into G female, sealed by a bonded washer, O-ring or sealing face.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | NPT (National Pipe Taper) | Critical | 60° vs 55° and different pitch at several sizes. 1/2 in and 3/4 in share 14 TPI, so they start together and then leak. |
| 2 | BSPT (British Standard Pipe Taper) | Caution | Taper male into a parallel G female is not the designed sealing pair; seal depends on sealant and is unreliable under pressure. |
| 3 | ISO metric fine (M x pitch) | Caution | Different pitch and form. |

### Sealing

- **Seat:** Seal is made on the face or port seat, not on the thread flanks.
- **Port:** Check that the port has a machined seat suited to the seal type.
- **Torque:** Depends on size, material and seal type; use the fitting maker's value.

### How to identify it

1. Measure TPI with a pitch gauge. Parallel threads show no change in diameter along their length.

### Cautions and notes

- G threads are also called BSPP; the G designation is in ISO 228-1.

### Standards

- **ISO 228-1** (ISO)
- **India:** IS 2643 (Parts 1 to 3)

**Industries:** Hydraulics, Pneumatics, Plumbing fittings, Instrumentation ports, Water and irrigation  
**Regions:** Europe, Asia-Pacific, Commonwealth countries, India

### Sources

- ISO 228-1 Pipe threads where pressure-tight joints are not made on the threads — edition not yet recorded
- IS 2643 (verify) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified major diameters, TPI, pitch (25.4/TPI), 55° Whitworth form, and sealing mechanics against ISO 228-1. Note: Indian equivalent is IS 2643 (Parts 1-3). |
| Fields to fix | standards.india_equivalent (specify IS 2643 Part 1/2/3) |

---

<a id="bspt"></a>
## 2. BSPT (British Standard Pipe Taper)

<img src="../public/showcase/bspt.webp" alt="Render of BSPT (British Standard Pipe Taper)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/bspt/` · data file: `threads/bspt.yaml` · data status: reviewed, last updated 2026-12-07

> Tapered 55° pipe thread; seals on the thread flanks with sealant. The common look-alike of NPT.

Also called: R thread (male taper), Rc (female taper), Rp (female parallel for R male), ISO 7-1, EN 10226-1

### Key facts

| Item | Value |
|---|---|
| Form | Tapered |
| Thread angle | 55° included |
| Crests and roots | Rounded (Whitworth form) |
| Hand | Right-hand |
| Taper | 1:16 on diameter, half-angle 1.79° |
| Seals on | Thread flanks wedging together, with sealant filling the gaps |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| R1/8 | 9.728 | – | 28 | 0.907* | – | – | – |
| R1/4 | 13.157 | – | 19 | 1.337* | – | – | – |
| R3/8 | 16.662 | – | 19 | 1.337* | – | – | – |
| R1/2 | 20.955 | – | 14 | 1.814* | – | – | – |
| R3/4 | 26.441 | – | 14 | 1.814* | – | – | – |
| R1 | 33.249 | – | 11 | 2.309* | – | – | – |
| R1-1/4 | 41.91 | – | 11 | 2.309* | – | – | – |
| R1-1/2 | 47.803 | – | 11 | 2.309* | – | – | – |
| R2 | 59.614 | – | 11 | 2.309* | – | – | – |
| R2-1/2 | 75.184 | – | 11 | 2.309* | – | – | – |
| R3 | 87.884 | – | 11 | 2.309* | – | – | – |
| R4 | 113.03 | – | 11 | 2.309* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **BSPT (British Standard Pipe Taper)**: R male into Rc (tapered) female: taper-to-taper joint.
- **Rp (parallel female)**: R male into Rp female is a designed pairing in ISO 7-1; seals on the thread with sealant.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | NPT (National Pipe Taper) | Critical | 55° vs 60° form. At 1/2 in and 3/4 in both are 14 TPI, so they start together and feel right, then leak. Other sizes differ in pitch. |
| 2 | BSPP (British Standard Pipe Parallel) | Caution | A tapered R male into a parallel G port is not the designed pair for a G port with a sealing seat. Use the matching G male with its washer or O-ring. |
| 3 | NPSM (National Pipe Straight Mechanical) | Critical | 60° parallel mechanical thread; different form and, at most sizes, different pitch. |

### Sealing

- **PTFE tape**: Male thread only, leave the first thread bare, wrap in the tightening direction.
- **Anaerobic pipe sealant**: Check the rating for the medium, pressure and temperature.
- **Make-up:** Hand-tight, then tighten with a spanner as the fitting maker specifies. Do not back off to align.
- **Caution:** Oxygen, gas, high-purity and aggressive media: use only sealants rated for that service.
- **Caution:** Potable water: use sealants approved for drinking water in your region.

### How to identify it

1. Count TPI with a Whitworth (55°) pitch gauge. A 60° gauge will not sit cleanly in the flanks.
2. Measure the OD at the first and last full threads; a taper shows a change of about 1/16 of the length.
3. At 1/2 in and 3/4 in, a pitch gauge alone cannot separate BSPT from NPT; check the flank angle and the marking.

### Cautions and notes

- Marking on fittings: R = male taper, Rc = female taper, Rp = female parallel used with R male.

### Standards

- **ISO 7-1** (ISO): Pipe threads where pressure-tight joints are made on the threads
- **EN 10226-1** (CEN): European equivalent; verify current part numbering
- **India:** IS 554 (adopts ISO 7-1)

**Industries:** Water and plumbing, General industrial piping, Process and instrumentation, Compressed air, Oil and gas  
**Regions:** Europe, Asia-Pacific, Middle East, Commonwealth countries, India

### Sources

- ISO 7-1 Pipe threads where pressure-tight joints are made on the threads — edition not yet recorded
- IS 554 Pipe threads where pressure-tight joints are made on the threads (verify edition) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified major diameters at gauge plane, TPI, 1:16 taper, and R/Rc/Rp designations against ISO 7-1 / EN 10226-1. Indian equivalent is IS 554. |
| Fields to fix | standards.india_equivalent (confirm IS 554) |

---

<a id="npsm"></a>
## 3. NPSM (National Pipe Straight Mechanical)

<img src="../public/showcase/npsm.webp" alt="Render of NPSM (National Pipe Straight Mechanical)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/npsm/` · data file: `threads/npsm.yaml` · data status: draft, last updated 2026-11-27

> Parallel 60° pipe thread for mechanical joints; the thread holds the joint and a seat or gasket seals it. Not NPT.

Also called: American straight mechanical pipe thread

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Crests and roots | Flat (truncated) crests and roots |
| Hand | Right-hand |
| Seals with | A separate seat or gasket ⚠ |

### Sizes ⚠

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 1/8-27 NPSM | – | 0.397 | 27 | 0.941* | – | – | – |
| 1/4-18 NPSM | – | 0.526 | 18 | 1.411* | – | – | – |
| 3/8-18 NPSM | – | 0.662 | 18 | 1.411* | – | – | – |
| 1/2-14 NPSM | – | 0.824 | 14 | 1.814* | – | – | – |
| 3/4-14 NPSM | – | 1.035 | 14 | 1.814* | – | – | – |
| 1-11.5 NPSM | – | 1.293 | 11.5 | 2.209* | – | – | Major diameters are nominal external values (approx.) per ASME B1.20.1 |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with ⚠

- **NPSM (National Pipe Straight Mechanical)**: NPSM swivel nut on an NPSM male with the matching seat (commonly a 30° cone) or gasket.

### Do not mate with ⚠

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | NPT (National Pipe Taper) | Critical | Same TPI as NPT at each size, so an NPT male will start in an NPSM nut. NPSM is parallel and does not seal on the thread; the joint leaks or relies on a seat that is not there. |
| 2 | BSPP (British Standard Pipe Parallel) | Caution | 55° vs 60° form; pitch differs at most sizes. |
| 3 | JIC 37° flare (SAE J514) | Critical | Different thread series and a 37° seat; do not mix seats. |

### Sealing

- **Seat:** Sealed by a seat (commonly a 30° cone on swivel adapters) or a gasket, not by the thread.
- **Torque:** Use the fitting maker's value.

### How to identify it

1. Pitch gauge reads the same as NPT. Check for taper: NPSM shows no change in diameter along the thread.
2. Look for a cone seat or gasket face on the male end.

### Standards

- **ASME B1.20.1** (ASME): Covers NPT and the straight pipe threads including NPSM

**Industries:** Hydraulic swivel fittings, Hose ends, Instrumentation, General industrial  
**Regions:** North America, imported US-origin equipment

### Sources

- ASME B1.20.1 Pipe Threads, General Purpose (Inch) — edition not yet recorded

**⚠ Flagged as not yet verified on the site:** `core.sizes`, `core.mates_with`, `core.do_not_mate`, `modules.parallel_seal`

### Review

| | |
|---|---|
| Decision | ☐ Approved &nbsp; ☒ Not approved &nbsp; ☐ Pending |
| Last approved |   |
| Reviewer | Varun Spike |
| Comments | [Fixes applied 2026-12-07, please re-check] TPI, 60° angle, and 30° cone/gasket sealing mechanics match ASME B1.20.1, but Major Diameter (in/mm) column is completely blank (-) across all 6 sizes. Needs nominal major OD limits (e.g., 1/8: ~0.397 in, 1/4: ~0.526 in, 3/8: ~0.662 in, 1/2: ~0.824 in, 3/4: ~1.035 in, 1: ~1.293 in) populated. |
| Fields to fix | sizes (populate missing Major Ø in/mm for all sizes); key_facts.seals_with (deduplicate Gasket) |

---

<a id="npt"></a>
## 4. NPT (National Pipe Taper)

<img src="../public/showcase/npt.webp" alt="Render of NPT (National Pipe Taper)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/npt/` · data file: `threads/npt.yaml` · data status: draft, last updated 2026-11-25

> The standard tapered pipe thread in North America; seals by thread interference plus sealant.

Also called: American Standard Taper Pipe Thread, MPT, FPT

### Key facts

| Item | Value |
|---|---|
| Form | Tapered |
| Thread angle | 60° included |
| Crests and roots | Flat (truncated) crests and roots |
| Hand | Right-hand |
| Taper | 1:16 on diameter, half-angle 1.79° |
| Seals on | Thread flanks wedging together, with sealant filling the gaps |

### Sizes ⚠

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 1/8" | – | 0.405 | 27 | 0.941* | – | – | – |
| 1/4" | – | 0.54 | 18 | 1.411* | – | – | – |
| 3/8" | – | 0.675 | 18 | 1.411* | – | – | – |
| 1/2" | – | 0.84 | 14 | 1.814* | – | – | – |
| 3/4" | – | 1.05 | 14 | 1.814* | – | – | – |
| 1" | – | 1.315 | 11.5 | 2.209* | – | – | Half-step pitch |
| 1-1/4" | – | 1.66 | 11.5 | 2.209* | – | – | – |
| 1-1/2" | – | 1.9 | 11.5 | 2.209* | – | – | – |
| 2" | – | 2.375 | 11.5 | 2.209* | – | – | – |
| 2-1/2" | – | 2.875 | 8 | 3.175* | – | – | – |
| 3" | – | 3.5 | 8 | 3.175* | – | – | – |
| 4" | – | 4.5 | 8 | 3.175* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with ⚠

- **NPT (National Pipe Taper)**: Normal pairing, male into female.
- **NPTF (Dryseal American Pipe Taper)**: Generally compatible; add sealant when mixed.
- **NPSC (National Pipe Straight Coupling)**: Straight female can accept NPT male; weaker seal, use sealant.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | BSPT (British Standard Pipe Taper) | Critical | 55° vs 60° and different pitch at several sizes. At 1/2 in and 3/4 in the pitch matches (14 TPI), so it threads together and looks right but leaks. |
| 2 | BSPP (British Standard Pipe Parallel) | Critical | Parallel 55° thread that seals on a washer or O-ring, not on the thread. |
| 3 | NPSM (National Pipe Straight Mechanical) | Critical | Same 60° form and same TPI, so it threads in, but NPSM is parallel and does not seal on the thread; the joint leaks. |
| 4 | ISO metric fine (M x pitch) | Caution | Different pitch and form; will cross-thread. |

### Sealing

- **PTFE tape**: Male thread only, leave first thread bare, wrap in the tightening direction.
- **Anaerobic pipe sealant**: Liquid or paste; check rating for the medium.
- **Make-up:** Hand-tight first: ASME B1.20.1 sets a hand-tight engagement (L1) of about 4 to 5 turns for 1/8 to 1 in. Then wrench make-up (L3) of about 3 more turns. Fitting makers' torque or turns-past-finger-tight values take priority, especially for stainless, plastic and large sizes. ⚠
- **Caution:** Oxygen, gas, high-purity and aggressive media: use only sealants rated for that service.
- **Caution:** Plastic fittings: avoid hard compounds and over-tightening (stress cracking).

### How to identify it

1. Measure OD at start and end of the thread; it should change by about 1/16 in per inch.
2. Check TPI with a pitch gauge against the size table.

### Cautions and notes

- Stainless steel galls easily; use a suitable anti-seize or lubricating sealant.
- Do not back off a tapered thread to align a fitting; it can leak.
- Re-using a tapered thread is less reliable after the first make-up.

### Standards

- **ASME B1.20.1** (ASME): Formerly ANSI B1.20.1
- **India:** None. India's pipe thread standard IS 554 adopts ISO 7-1 (BSPT).

**Industries:** Process and instrumentation, Oil and gas, Chemical, Compressed air, General industrial piping  
**Regions:** North America, imported US-origin equipment in India

### Sources

- ASME B1.20.1 Pipe Threads, General Purpose (Inch) — edition not yet recorded
- ISO 7-1 / IS 554 (BSPT comparison) — edition not yet recorded

**⚠ Flagged as not yet verified on the site:** `core.sizes`, `core.mates_with`, `modules.pipe_sealing.makeup`

### Review

| | |
|---|---|
| Decision | ☐ Approved &nbsp; ☒ Not approved &nbsp; ☐ Pending |
| Last approved |   |
| Reviewer | Varun Spike |
| Comments | [Fixes applied 2026-12-07, please re-check] OD at pipe end, TPI, pitch, 1:16 taper, and ASME B1.20.1 rules are accurate. Minor formatting/display issues to clean up before publishing. |
| Fields to fix | mates_with (capitalize NPSC and expand acronym); sealing.makeup (verify turns-past-finger-tight note) |

---

<a id="nptf"></a>
## 5. NPTF (Dryseal American Pipe Taper)

<img src="../public/showcase/nptf.webp" alt="Render of NPTF (Dryseal American Pipe Taper)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/nptf/` · data file: `threads/nptf.yaml` · data status: reviewed, last updated 2026-12-07

> A tapered 60° pipe thread made so the crests and roots crush together and seal without sealant. Same sizes and TPI as NPT.

Also called: Dryseal, NPTF fuel thread

### Key facts

| Item | Value |
|---|---|
| Form | Tapered |
| Thread angle | 60° included |
| Crests and roots | Flat crests and roots, controlled so they meet with interference |
| Hand | Right-hand |
| Taper | 1:16 on diameter, half-angle 1.79° |
| Seals on | Crests and roots crushing together, so the spiral leak path is closed by metal contact |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 1/8" | – | 0.405 | 27 | 0.941* | – | – | – |
| 1/4" | – | 0.54 | 18 | 1.411* | – | – | – |
| 3/8" | – | 0.675 | 18 | 1.411* | – | – | – |
| 1/2" | – | 0.84 | 14 | 1.814* | – | – | – |
| 3/4" | – | 1.05 | 14 | 1.814* | – | – | – |
| 1" | – | 1.315 | 11.5 | 2.209* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **NPTF (Dryseal American Pipe Taper)**: NPTF male into NPTF female gives the designed dry seal.
- **NPT (National Pipe Taper)**: Will assemble, but the dry seal is no longer certain. Use a compatible sealant when mixing.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | BSPT (British Standard Pipe Taper) | Critical | 55° vs 60° form. At 1/2 and 3/4 in both are 14 TPI, so they start together and then leak. |
| 2 | NPSM (National Pipe Straight Mechanical) | Critical | Parallel mechanical thread with the same TPI; it does not seal on the thread. |

### Sealing

- **None needed by design**: Many fitters still add a compatible sealant or lubricant to prevent galling; check the system rules (some hydraulic and fuel systems forbid tape).
- **Make-up:** Hand-tight, then the number of turns the fitting maker gives. Do not over-tighten; it can crack female ports.
- **Caution:** Fuel, hydraulic oil and refrigerant: if a sealant is used, it must be rated for the fluid.

### How to identify it

1. You cannot tell NPTF from NPT by eye or with a pitch gauge. Check the part marking, the drawing or the supplier's data.

### Cautions and notes

- Dryseal threads have two classes (Class 1 and Class 2) that differ in inspection, not in shape.

### Standards

- **ASME B1.20.3** (ASME): Dryseal pipe threads (inch)

**Industries:** Hydraulics, Fuel systems, Automotive (US), Refrigeration, Instrumentation  
**Regions:** North America, US-origin hydraulic and fuel equipment

### Sources

- ASME B1.20.3 Dryseal Pipe Threads (Inch) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified Dryseal interference sealing on crests/roots, major ODs, TPI, and ASME B1.20.3 Class 1/Class 2 notes. Accurate. |
| Fields to fix | sources (add ASME B1.20.3 edition) |

---

<a id="bsf"></a>
## 6. BSF (British Standard Fine)

<img src="../public/showcase/bsf.webp" alt="Render of BSF (British Standard Fine)" width="190" align="right">

**Fastener threads** · page: `/threads/bsf/` · data file: `threads/bsf.yaml` · data status: reviewed, last updated 2026-12-07

> The fine-pitch series of the old British 55° Whitworth thread. Found on older British machines, motorcycles and cars, and on some Indian legacy equipment.

Also called: Whitworth fine, BS fine

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 55° included |
| Crests and roots | Rounded crests and roots |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 1/4 BSF | – | 0.25 | 26 | 0.977* | – | – | – |
| 5/16 BSF | – | 0.3125 | 22 | 1.155* | – | – | – |
| 3/8 BSF | – | 0.375 | 20 | 1.270* | – | – | – |
| 7/16 BSF | – | 0.4375 | 18 | 1.411* | – | – | – |
| 1/2 BSF | – | 0.5 | 16 | 1.587* | – | – | – |
| 9/16 BSF | – | 0.5625 | 16 | 1.587* | – | – | – |
| 5/8 BSF | – | 0.625 | 14 | 1.814* | – | – | – |
| 3/4 BSF | – | 0.75 | 12 | 2.117* | – | – | – |
| 7/8 BSF | – | 0.875 | 11 | 2.309* | – | – | – |
| 1 BSF | – | 1.0 | 10 | 2.540* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **BSF (British Standard Fine)**: Same size and TPI only.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | BSW (British Standard Whitworth) | Critical | Same diameters and the same 55° form, but fewer threads per inch on BSW (for example 1/2 BSW is 12, 1/2 BSF is 16). Cross-threads. |
| 2 | UNF (Unified National Fine) | Caution | Close fine inch sizes (3/8-20 BSF vs 3/8-24 UNF) are not interchangeable, and the angle differs. |
| 3 | ISO metric fine (M x pitch) | Caution | Different angle and pitch series. |

### Fastener data

- **Property classes:** Legacy grades; check the original equipment drawing
- **Torque:** Use the original equipment maker's value if known.

### How to identify it

1. Use a Whitworth (55°) pitch gauge. If the pitch is finer than the BSW value for that diameter, it is BSF.
2. Spanner sizes on Whitworth-era parts do not match AF or metric spanners.

### Standards

- **BS 84** (BSI), edition 1956: Parallel screw threads of Whitworth form (withdrawn, obsolescent)

**Industries:** Legacy machinery, Classic vehicles and motorcycles, Older pumps and motors, Restoration  
**Regions:** UK, India, Commonwealth countries, legacy equipment

### Sources

- BS 84 Specification for parallel screw threads of Whitworth form, edition 1956

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 10 sizes (1/4 to 1 in), TPI (26 to 10), 55° Whitworth form, and BS 84 status (withdrawn/obsolescent). |
| Fields to fix | sources (record BS 84:1956 edition) |

---

<a id="bsw"></a>
## 7. BSW (British Standard Whitworth)

<img src="../public/showcase/bsw.webp" alt="Render of BSW (British Standard Whitworth)" width="190" align="right">

**Fastener threads** · page: `/threads/bsw/` · data file: `threads/bsw.yaml` · data status: reviewed, last updated 2026-12-07

> Old British 55° inch fastener thread with rounded crests. Still found on older machines, pumps and motors in India and Commonwealth countries.

Also called: Whitworth, BSF (fine series), W thread

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 55° included |
| Crests and roots | Rounded crests and roots |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 1/4 BSW | – | 0.25 | 20 | 1.270* | – | – | – |
| 5/16 BSW | – | 0.3125 | 18 | 1.411* | – | – | – |
| 3/8 BSW | – | 0.375 | 16 | 1.587* | – | – | – |
| 7/16 BSW | – | 0.4375 | 14 | 1.814* | – | – | – |
| 1/2 BSW | – | 0.5 | 12 | 2.117* | – | – | – |
| 5/8 BSW | – | 0.625 | 11 | 2.309* | – | – | – |
| 3/4 BSW | – | 0.75 | 10 | 2.540* | – | – | – |
| 7/8 BSW | – | 0.875 | 9 | 2.822* | – | – | – |
| 1 BSW | – | 1.0 | 8 | 3.175* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **BSW (British Standard Whitworth)**: Same size and TPI. Replace with BSW parts, or convert both parts to metric.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | UNC (Unified National Coarse) | Critical | From 1/4 to 7/16 in and from 5/8 to 1 in, BSW and UNC have the same TPI and screw together. The 55° and 60° flanks touch only partly, so the joint can strip under load. At 1/2 in they differ (12 vs 13 TPI). |
| 2 | BSF (British Standard Fine) | Critical | Same diameters and 55° form, but BSF has more threads per inch (1/2 BSW is 12, 1/2 BSF is 16). Cross-threads. |
| 3 | ISO metric coarse (M) | Caution | Different angle and pitch series. |

### Fastener data

- **Property classes:** Legacy grades; check the original equipment drawing
- **Torque:** Use the original equipment maker's value if known.

### How to identify it

1. Use a Whitworth (55°) pitch gauge. A 60° gauge sits with a gap at the flanks.
2. Rounded crests feel smoother than the flat crests of UNC.
3. BSW spanner sizes differ from both AF and metric sizes; an odd-sized hex head is a clue.

### Cautions and notes

- BSF is the fine Whitworth series (e.g. 1/4-26 BSF). Add a separate page when needed.

### Standards

- **BS 84** (BSI), edition 1956: Parallel screw threads of Whitworth form (withdrawn, obsolescent)
- **India:** No current Indian standard for BSW fasteners. IS 1368 covers screw-thread dimensions in general, not BSW specifically; older Indian Whitworth fastener standards (IS 1363 / IS 1364, earlier editions) may appear on legacy drawings

**Industries:** Legacy machinery, Older pumps and motors, Railways (legacy), Restoration  
**Regions:** UK, India, Commonwealth countries, legacy equipment

### Sources

- BS 84 Specification for parallel screw threads of Whitworth form, edition 1956

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 9 sizes (1/4 to 1 in), TPI (20 to 8), 55° form, and critical 1/2 in TPI mismatch warning vs UNC (12 vs 13 TPI). Note: IS 1368 covers screw thread dimensions/profiles rather than BSW specifically (IS 1363/1364 covered Whitworth fasteners historically). |
| Fields to fix | standards.india_equivalent (clarify IS 1368 vs historical Whitworth fastener standards) |

---

<a id="metric-coarse"></a>
## 8. ISO metric coarse (M)

<img src="../public/showcase/metric-coarse.webp" alt="Render of ISO metric coarse (M)" width="190" align="right">

**Fastener threads** · page: `/threads/metric-coarse/` · data file: `threads/metric-coarse.yaml` · data status: reviewed, last updated 2026-12-07

> The default metric thread for bolts, screws, nuts and tapped holes worldwide. Written M10 or M10x1.5; with no pitch given, coarse is meant.

Also called: M thread, Metric coarse, M12 (coarse pitch is implied when no pitch is written)

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Crests and roots | Flat crest, rounded root on external threads |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| M1.6x0.35 | 1.6 | – | – | 0.35 | 1.25 | 1.27 | – |
| M2x0.4 | 2 | – | – | 0.4 | 1.6 | 2.07 | – |
| M2.5x0.45 | 2.5 | – | – | 0.45 | 2.05 | 3.39 | – |
| M3x0.5 | 3 | – | – | 0.5 | 2.5 | 5.03 | – |
| M4x0.7 | 4 | – | – | 0.7 | 3.3 | 8.78 | – |
| M5x0.8 | 5 | – | – | 0.8 | 4.2 | 14.2 | – |
| M6x1 | 6 | – | – | 1 | 5 | 20.1 | – |
| M8x1.25 | 8 | – | – | 1.25 | 6.8 | 36.6 | – |
| M10x1.5 | 10 | – | – | 1.5 | 8.5 | 58.0 | – |
| M12x1.75 | 12 | – | – | 1.75 | 10.2 | 84.3 | – |
| M14x2 | 14 | – | – | 2 | 12 | 115.0 | – |
| M16x2 | 16 | – | – | 2 | 14 | 157.0 | – |
| M20x2.5 | 20 | – | – | 2.5 | 17.5 | 245.0 | – |
| M24x3 | 24 | – | – | 3 | 21 | 353.0 | – |
| M30x3.5 | 30 | – | – | 3.5 | 26.5 | 561.0 | – |
| M36x4 | 36 | – | – | 4 | 32 | 817.0 | – |

### Mates with

- **ISO metric coarse (M)**: Same size and pitch. Normal fit is 6g on the bolt with 6H in the nut or tapped hole.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | ISO metric fine (M x pitch) | Critical | Same diameter, finer pitch (for example M12x1.75 vs M12x1.5). The nut starts, then cross-threads and strips. Easy to mix up because they look the same. |
| 2 | UNC (Unified National Coarse) | Critical | Near sizes look interchangeable but are not: M6x1 vs 1/4-20, M8 vs 5/16-18, M12x1.75 vs 1/2-13 (12.7 mm, 1.954 mm pitch). They may start, then jam or strip. |
| 3 | BSW (British Standard Whitworth) | Caution | Old British 55° fastener thread on legacy machines. Inch sizes and a different angle. |

### Fastener data

- **Property classes:** 4.6, 5.6, 8.8, 10.9, 12.9, A2-70, A4-70, A4-80
- **Tolerance classes:** 6g (bolt), 6H (nut or tapped hole)
- **Torque:** Depends on property class, lubrication and the joint. Use the design value or the fastener supplier's table.
- **Locking:** Use a locking nut, adhesive or a suitable washer system where there is vibration; thread friction alone is not enough.

### How to identify it

1. Measure the outside diameter with a caliper; it should be close to the nominal size (an M10 reads just under 10 mm).
2. Check the pitch with a metric pitch gauge. If the coarse leaf does not fit, try the fine leaves before assuming it is inch.
3. If a metric gauge does not seat at all, try an inch (TPI) gauge: it may be UNC.

### Cautions and notes

- Stainless steel (A2, A4) bolts in stainless nuts can gall and seize. Use anti-seize and do not over-speed power tools.
- Tap drill sizes here are the usual workshop sizes for about 75% thread engagement. Check your tap maker's table for hard or soft materials.
- Stress area is calculated with As = π/4 × (d − 0.9382P)². It is used for bolt strength calculations.

### Standards

- **ISO 68-1** (ISO): Basic profile
- **ISO 261** (ISO): General plan of diameters and pitches
- **ISO 262** (ISO): Selected sizes for screws, bolts and nuts
- **ISO 965-1** (ISO): Tolerances
- **India:** IS 4218 (Parts 1 to 6) for the thread; IS 1367 for fastener mechanical properties

**Industries:** General engineering, Machinery, Automotive, Structural steel, Process plant, Electrical panels, Solar mounting  
**Regions:** Global

### Sources

- ISO 261 ISO general purpose metric screw threads - General plan — edition not yet recorded
- ISO 262 ISO general purpose metric screw threads - Selected sizes — edition not yet recorded
- ISO 898-1 Mechanical properties of fasteners (stress area formula) — edition not yet recorded
- IS 4218 ISO metric screw threads — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 16 sizes (M1.6 to M36), pitches, standard workshop tap drills, and ISO 898-1 tensile stress areas against ISO 261/262. Indian standard is IS 4218 (Parts 1-6) and IS 1367 for mechanical properties. |
| Fields to fix | standards.india_equivalent (confirm IS 4218 & IS 1367) |

---

<a id="metric-fine"></a>
## 9. ISO metric fine (M x pitch)

<img src="../public/showcase/metric-fine.webp" alt="Render of ISO metric fine (M x pitch)" width="190" align="right">

**Fastener threads** · page: `/threads/metric-fine/` · data file: `threads/metric-fine.yaml` · data status: reviewed, last updated 2026-12-07

> Metric thread with a smaller pitch than coarse. Always written with the pitch, e.g. M12x1.5. Used for adjusters, thin walls, hydraulic and cable gland threads.

Also called: Metric fine, M10x1.25, M12x1.5, Metric cable gland thread

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Crests and roots | Flat crest, rounded root on external threads |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| M8x1 | 8 | – | – | 1 | 7 | 39.2 | – |
| M10x1.25 | 10 | – | – | 1.25 | 8.75 | 61.2 | – |
| M10x1 | 10 | – | – | 1 | 9 | 64.5 | – |
| M12x1.5 | 12 | – | – | 1.5 | 10.5 | 88.1 | – |
| M12x1.25 | 12 | – | – | 1.25 | 10.75 | 92.1 | – |
| M14x1.5 | 14 | – | – | 1.5 | 12.5 | 125.0 | – |
| M16x1.5 | 16 | – | – | 1.5 | 14.5 | 167.0 | – |
| M18x1.5 | 18 | – | – | 1.5 | 16.5 | 216.0 | – |
| M20x1.5 | 20 | – | – | 1.5 | 18.5 | 272.0 | – |
| M22x1.5 | 22 | – | – | 1.5 | 20.5 | 333.0 | – |
| M24x2 | 24 | – | – | 2 | 22 | 384.0 | – |
| M27x2 | 27 | – | – | 2 | 25 | 496.0 | – |
| M30x2 | 30 | – | – | 2 | 28 | 621.0 | – |
| M33x2 | 33 | – | – | 2 | 31 | 761.0 | – |
| M36x3 | 36 | – | – | 3 | 33 | 865.0 | – |

### Mates with

- **ISO metric fine (M x pitch)**: Same diameter and the same pitch only.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | ISO metric coarse (M) | Critical | Same diameter, different pitch. Starts by hand, then cross-threads. Always read the pitch on the drawing or part. |
| 2 | Another fine pitch, same diameter | Critical | Some sizes have two fine pitches (M10x1.25 and M10x1, M12x1.5 and M12x1.25). Check which one, not just 'fine'. |
| 3 | PG conduit thread (Panzergewinde) | Caution | Old PG cable gland threads (80° form) sit close to metric gland sizes but do not fit. Metric glands replaced PG in most of Europe. |
| 4 | UNF (Unified National Fine) | Caution | Close inch sizes (for example M12x1.5 vs 1/2-20) are not interchangeable. |

### Fastener data

- **Property classes:** 8.8, 10.9, 12.9, A2-70, A4-80
- **Tolerance classes:** 6g (bolt), 6H (nut or tapped hole)
- **Torque:** Fine threads give a little more clamp for the same torque than coarse. Use the design value or the supplier's table.

### How to identify it

1. Measure the outside diameter, then check the pitch with a metric gauge. Try every fine leaf for that diameter.
2. On cable glands and hydraulic ports, the pitch is usually 1.5 mm; on M8 and M10 adjusters it is often 1 or 1.25 mm.

### Cautions and notes

- Tap drill here is diameter minus pitch, the usual workshop rule. Check your tap maker's table.
- Stress area is calculated with As = π/4 × (d − 0.9382P)².
- Fine threads strip more easily in soft materials such as aluminium; use a longer engagement or a thread insert.

### Standards

- **ISO 68-1** (ISO): Basic profile
- **ISO 261** (ISO): General plan of diameters and pitches
- **ISO 262** (ISO): Selected sizes
- **ISO 965-1** (ISO): Tolerances
- **India:** IS 4218 (Parts 1 to 6)

**Industries:** Automotive, Hydraulics, Machinery, Instrumentation, Electrical cable glands, Bicycle and motorcycle  
**Regions:** Global

### Sources

- ISO 261 ISO general purpose metric screw threads - General plan — edition not yet recorded
- ISO 262 ISO general purpose metric screw threads - Selected sizes — edition not yet recorded
- ISO 898-1 Mechanical properties of fasteners (stress area formula) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 15 sizes (M8x1 to M36x3), pitches, tap drills, and ISO 898-1 stress areas against ISO 261/262. Indian equivalent is IS 4218. |
| Fields to fix | standards.india_equivalent (confirm IS 4218) |

---

<a id="unc"></a>
## 10. UNC (Unified National Coarse)

<img src="../public/showcase/unc.webp" alt="Render of UNC (Unified National Coarse)" width="190" align="right">

**Fastener threads** · page: `/threads/unc/` · data file: `threads/unc.yaml` · data status: reviewed, last updated 2026-12-07

> The standard inch thread for bolts, screws and nuts in the US and on US-origin equipment. Written as diameter and threads per inch, e.g. 1/2-13 UNC.

Also called: Unified coarse, Inch coarse, 1/4-20, SAE coarse

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Crests and roots | Flat crest, rounded or flat root |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| #4-40 | – | 0.112 | 40 | 0.635* | – | 3.89 | – |
| #6-32 | – | 0.138 | 32 | 0.794* | – | 5.86 | – |
| #8-32 | – | 0.164 | 32 | 0.794* | – | 9.04 | – |
| #10-24 | – | 0.19 | 24 | 1.058* | – | 11.3 | – |
| 1/4-20 | – | 0.25 | 20 | 1.270* | – | 20.5 | – |
| 5/16-18 | – | 0.3125 | 18 | 1.411* | – | 33.8 | – |
| 3/8-16 | – | 0.375 | 16 | 1.587* | – | 50.0 | – |
| 7/16-14 | – | 0.4375 | 14 | 1.814* | – | 68.6 | – |
| 1/2-13 | – | 0.5 | 13 | 1.954* | – | 91.5 | – |
| 5/8-11 | – | 0.625 | 11 | 2.309* | – | 146.0 | – |
| 3/4-10 | – | 0.75 | 10 | 2.540* | – | 216.0 | – |
| 7/8-9 | – | 0.875 | 9 | 2.822* | – | 298.0 | – |
| 1-8 | – | 1 | 8 | 3.175* | – | 391.0 | – |
| 1-1/4-7 | – | 1.25 | 7 | 3.629* | – | 625.0 | – |
| 1-1/2-6 | – | 1.5 | 6 | 4.233* | – | 907.0 | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **UNC (Unified National Coarse)**: Same size and TPI. Normal fit is class 2A on the bolt with 2B in the nut.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | ISO metric coarse (M) | Critical | Near sizes look the same: 1/4-20 vs M6, 5/16-18 vs M8, 1/2-13 vs M12. They may start, then jam or strip. |
| 2 | BSW (British Standard Whitworth) | Critical | 1/4-20, 3/8-16 and 5/8-11 have the same TPI in BSW, so they screw together. BSW is 55° with rounded crests; the joint is weak and can strip under load. |
| 3 | UNF (Unified National Fine) | Critical | Same diameter, more threads per inch (for example 1/2-13 UNC vs 1/2-20 UNF). Cross-threads. |

### Fastener data

- **Property classes:** SAE J429 Grade 2, SAE J429 Grade 5, SAE J429 Grade 8, ASTM A307, ASTM A193 B7 (studs)
- **Tolerance classes:** 2A (bolt), 2B (nut), 3A/3B (close fit)
- **Torque:** Depends on grade, lubrication and the joint. Use the design value or the supplier's table.

### How to identify it

1. Measure the outside diameter in inches (1/4 in = 6.35 mm, 1/2 in = 12.7 mm).
2. Count threads per inch with an inch pitch gauge. A metric gauge will not seat cleanly.
3. Grade 5 and Grade 8 bolts carry 3 and 6 radial lines on the head.

### Cautions and notes

- Stress area is calculated with As = 0.7854 × (d − 0.9743/n)², converted to mm².
- Numbered sizes (#4, #6, #8, #10) are small screw sizes; #10 is 0.190 in (4.83 mm).

### Standards

- **ASME B1.1** (ASME): Unified inch screw threads (UN and UNR form)

**Industries:** Machinery, Automotive (US), Structural steel (US), Oil and gas equipment, Pumps and valves  
**Regions:** North America, US-origin machinery worldwide

### Sources

- ASME B1.1 Unified Inch Screw Threads (UN and UNR Thread Form) — edition not yet recorded
- SAE J429 Mechanical and Material Requirements for Externally Threaded Fasteners — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 15 sizes (#4-40 to 1-1/2-6), major ODs, TPI, and ASME B1.1 tensile stress areas (converted to mm2). Accurate. |
| Fields to fix | sources (add ASME B1.1 & SAE J429 editions) |

---

<a id="unf"></a>
## 11. UNF (Unified National Fine)

<img src="../public/showcase/unf.webp" alt="Render of UNF (Unified National Fine)" width="190" align="right">

**Fastener threads** · page: `/threads/unf/` · data file: `threads/unf.yaml` · data status: reviewed, last updated 2026-12-07

> Inch thread with more threads per inch than UNC. Used where vibration, adjustment or thin walls matter, and as the clamping thread on many hydraulic fittings.

Also called: Unified fine, Inch fine, SAE fine

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Crests and roots | Flat crest, rounded or flat root |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| #10-32 | – | 0.19 | 32 | 0.794* | – | 12.9 | – |
| 1/4-28 | – | 0.25 | 28 | 0.907* | – | 23.5 | – |
| 5/16-24 | – | 0.3125 | 24 | 1.058* | – | 37.5 | – |
| 3/8-24 | – | 0.375 | 24 | 1.058* | – | 56.7 | – |
| 7/16-20 | – | 0.4375 | 20 | 1.270* | – | 76.6 | – |
| 1/2-20 | – | 0.5 | 20 | 1.270* | – | 103.0 | – |
| 9/16-18 | – | 0.5625 | 18 | 1.411* | – | 131.0 | – |
| 5/8-18 | – | 0.625 | 18 | 1.411* | – | 165.0 | – |
| 3/4-16 | – | 0.75 | 16 | 1.587* | – | 241.0 | – |
| 7/8-14 | – | 0.875 | 14 | 1.814* | – | 329.0 | – |
| 1-12 | – | 1 | 12 | 2.117* | – | 428.0 | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **UNF (Unified National Fine)**: Same size and TPI. Class 2A bolt with 2B nut.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | UNC (Unified National Coarse) | Critical | Same diameter, fewer threads per inch. Cross-threads. |
| 2 | ISO metric fine (M x pitch) | Caution | Close sizes such as 1/2-20 and M12x1.5 are not interchangeable. |
| 3 | JIC 37° flare (SAE J514) | Caution | Hydraulic fitting nuts use UNF threads (7/16-20, 9/16-18, 3/4-16). A bolt or plug of that thread will fit but will not seal a fitting port. |

### Fastener data

- **Property classes:** SAE J429 Grade 5, SAE J429 Grade 8, ASTM A193 B7 (studs)
- **Tolerance classes:** 2A (bolt), 2B (nut), 3A/3B (close fit)
- **Torque:** Use the design value or the supplier's table.

### How to identify it

1. Measure the outside diameter in inches, then count threads per inch with an inch gauge.
2. If the TPI is higher than the UNC value for that diameter, it is UNF (or UNEF/UNS; check).

### Cautions and notes

- Stress area is calculated with As = 0.7854 × (d − 0.9743/n)², converted to mm².

### Standards

- **ASME B1.1** (ASME): Unified inch screw threads (UN and UNR form)

**Industries:** Aerospace, Automotive (US), Hydraulic fittings (JIC, ORB, ORFS nuts), Instrumentation, Machinery  
**Regions:** North America, US-origin machinery and aircraft worldwide

### Sources

- ASME B1.1 Unified Inch Screw Threads (UN and UNR Thread Form) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 11 sizes (#10-32 to 1-12), major ODs, TPI, and ASME B1.1 stress areas. Accurate. |
| Fields to fix | sources (add ASME B1.1 edition) |

---

<a id="din-3852-2"></a>
## 12. DIN 3852-2 / ISO 1179 G-thread port

<img src="../public/showcase/din-3852-2.webp" alt="Render of DIN 3852-2 / ISO 1179 G-thread port" width="190" align="right">

**Hydraulic and instrument ports** · page: `/threads/din-3852-2/` · data file: `threads/din-3852-2.yaml` · data status: reviewed, last updated 2026-12-07

> Parallel G (BSPP) thread port where a washer, sealing edge or elastomer ring on the stud seals against a flat face.

Also called: BSPP port with sealing ring, DIN 3852 Form A/B/E, ISO 1179-1

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 55° included |
| Crests and roots | Rounded (Whitworth form) |
| Hand | Right-hand |
| Seals on | Gasket or ring under the shoulder, not the thread |
| Holding thread | G parallel pipe thread (ISO 228-1) |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| G1/8 | 9.728 | – | 28 | 0.907* | – | – | – |
| G1/4 | 13.157 | – | 19 | 1.337* | – | – | – |
| G3/8 | 16.662 | – | 19 | 1.337* | – | – | – |
| G1/2 | 20.955 | – | 14 | 1.814* | – | – | – |
| G3/4 | 26.441 | – | 14 | 1.814* | – | – | – |
| G1 | 33.249 | – | 11 | 2.309* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **DIN 3852-2 / ISO 1179 G-thread port**: Stud end of the same form (A: sealing ring, B: sealing edge, E: elastomer ring) into a port with a flat spot-face.
- **BSPP (British Standard Pipe Parallel)**: Same G thread (ISO 228-1). The port must have the flat face the seal needs.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | BSPT (British Standard Pipe Taper) | Critical | A tapered R male will start in the G port and may feel tight, but it wedges on the thread and can crack the port; it does not use the face seal. |
| 2 | NPT (National Pipe Taper) | Critical | 60° tapered thread; at 1/2 and 3/4 in the 14 TPI pitch matches and it starts, then leaks or damages the port. |
| 3 | ISO 6149 metric O-ring port | Caution | Metric O-ring port: different thread and different seal. |
| 4 | JIS 30° flare (Japanese hydraulic) | Caution | Same G thread on some JIS fittings, but a 30° seat, not a flat face. |

### How it seals

- Form A: bonded or flat sealing ring under the stud shoulder. Form B: a sealing edge on the stud bites the face. Form E: elastomer ring in the stud shoulder.
- **Sealant:** No tape or paste on the threads; the face seal does the work.
- **Check:** Which form the stud is (A, B or E) and that the port face suits it.
- **Check:** Port spot-face is flat, square and undamaged.
- **Check:** Seal material suits the fluid and temperature.

### How to identify it

1. Count TPI with a 55° pitch gauge; no taper along the thread.
2. Check the stud shoulder: washer, sharp edge or rubber ring tells you the form.

### Cautions and notes

- DIN 3852 has largely been replaced by ISO 1179 for G threads and ISO 9974 for metric; check which one a drawing calls for.

### Standards

- **DIN 3852-2** (DIN): Stud ends and ports with G threads; superseded by DIN EN ISO 1179
- **ISO 1179-1 to -4** (ISO): Ports and stud ends with ISO 228-1 threads

**Industries:** Industrial hydraulics, Pneumatics, Instrumentation, Hydraulic manifolds and valves  
**Regions:** Europe, Asia-Pacific, India

### Sources

- DIN 3852-2 Stud ends with pipe threads (ISO 228-1) — edition not yet recorded
- ISO 1179-1 to -4 Connections for general use and fluid power - Ports and stud ends with ISO 228-1 threads — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified G1/8 to G1 dimensions, ISO 228-1 G-thread specs, and Form A (washer), Form B (cutting face), and Form E (ED elastomer ring) sealing descriptions against DIN 3852-2 / ISO 1179. |
| Fields to fix | standards (note DIN 3852-2 superseded by DIN EN ISO 1179) |

---

<a id="iso-6149"></a>
## 13. ISO 6149 metric O-ring port

<img src="../public/showcase/iso-6149.webp" alt="Render of ISO 6149 metric O-ring port" width="190" align="right">

**Hydraulic and instrument ports** · page: `/threads/iso-6149/` · data file: `threads/iso-6149.yaml` · data status: reviewed, last updated 2026-12-07

> Metric straight-thread port sealed by an O-ring on the stud in a port chamfer; the metric thread only holds the joint.

Also called: Metric ORB, ISO 6149-1 port, ISO 6149-2/-3 stud ends

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Hand | Right-hand |
| Seals on | O-ring in the port chamfer, not the thread |
| Holding thread | ISO metric fine thread (ISO 261) |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| M8x1 | 8 | – | – | 1 | – | – | – |
| M10x1 | 10 | – | – | 1 | – | – | – |
| M12x1.5 | 12 | – | – | 1.5 | – | – | – |
| M14x1.5 | 14 | – | – | 1.5 | – | – | – |
| M16x1.5 | 16 | – | – | 1.5 | – | – | – |
| M18x1.5 | 18 | – | – | 1.5 | – | – | – |
| M22x1.5 | 22 | – | – | 1.5 | – | – | – |
| M27x2 | 27 | – | – | 2 | – | – | – |
| M33x2 | 33 | – | – | 2 | – | – | – |

### Mates with

- **ISO 6149 metric O-ring port**: ISO 6149-2 or -3 stud end with its O-ring into an ISO 6149-1 port.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | DIN 3852-2 / ISO 1179 G-thread port | Critical | Metric DIN/ISO 9974 ports use the same metric thread but seal on a flat face with a washer or edge; the O-ring stud does not seal there and vice versa. |
| 2 | SAE O-ring boss (ORB, SAE J1926) | Caution | Same sealing idea but inch threads. |
| 3 | ISO metric fine (M x pitch) | Caution | A plain metric bolt or plug fits the thread but has no O-ring; it will not seal. |

### How it seals

- O-ring on the stud end is squeezed into a truncated cone housing at the port mouth.
- **Sealant:** No sealant on the threads.
- **Check:** Port has the ISO 6149 O-ring housing (the standard calls for an identification mark on the port face; check).
- **Check:** O-ring compound suits the fluid and temperature.
- **Check:** Pressure rating of the actual stud end (heavy or light duty).

### How to identify it

1. Measure OD and pitch with a metric pitch gauge.
2. Look at the port face: an ISO 6149 port has an O-ring cone at the mouth, not a flat spot-face only.

### Standards

- **ISO 6149-1** (ISO): Ports with O-ring seal in truncated housing
- **ISO 6149-2 / ISO 6149-3** (ISO): Heavy-duty and light-duty stud ends

**Industries:** Industrial hydraulics, Mobile hydraulics, Hydraulic manifolds and valves  
**Regions:** Europe, Global hydraulics

### Sources

- ISO 6149-1/-2/-3 Connections for hydraulic fluid power and general use - Ports and stud ends with ISO 261 metric threads and O-ring sealing — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified M8x1 to M33x2 metric fine port sizes, 60° angle, and truncated cone O-ring sealing mechanism against ISO 6149-1/-2/-3. |
| Fields to fix | sources (add ISO 6149 edition) |

---

<a id="sae-orb"></a>
## 14. SAE O-ring boss (ORB, SAE J1926)

<img src="../public/showcase/sae-orb.webp" alt="Render of SAE O-ring boss (ORB, SAE J1926)" width="190" align="right">

**Hydraulic and instrument ports** · page: `/threads/sae-orb/` · data file: `threads/sae-orb.yaml` · data status: reviewed, last updated 2026-12-07

> Straight UN/UNF port; an O-ring on the male stud seals in a chamfer at the port mouth. The thread does not seal.

Also called: ORB, SAE straight thread O-ring port, ISO 11926

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Hand | Right-hand |
| Seals on | O-ring in the port chamfer, not the thread |
| Holding thread | UN/UNF straight thread (ASME B1.1) |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| -2 | – | 0.3125 | 24 | 1.058* | – | – | 5/16-24 UNF |
| -3 | – | 0.375 | 24 | 1.058* | – | – | 3/8-24 UNF |
| -4 | – | 0.4375 | 20 | 1.270* | – | – | 7/16-20 UNF |
| -5 | – | 0.5 | 20 | 1.270* | – | – | 1/2-20 UNF |
| -6 | – | 0.5625 | 18 | 1.411* | – | – | 9/16-18 UNF |
| -8 | – | 0.75 | 16 | 1.587* | – | – | 3/4-16 UNF |
| -10 | – | 0.875 | 14 | 1.814* | – | – | 7/8-14 UNF |
| -12 | – | 1.0625 | 12 | 2.117* | – | – | 1-1/16-12 UN |
| -16 | – | 1.3125 | 12 | 2.117* | – | – | 1-5/16-12 UN |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **SAE O-ring boss (ORB, SAE J1926)**: ORB male stud with the correct O-ring (and backup washer on adjustable ends) into an SAE J1926 port.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | JIC 37° flare (SAE J514) | Critical | A JIC male end has the same thread and screws in, but has no O-ring; nothing seals. |
| 2 | NPT (National Pipe Taper) | Critical | Tapered pipe thread; will not seal in a straight O-ring port and can crack the port. |
| 3 | ISO 6149 metric O-ring port | Caution | Same sealing idea but metric threads; not interchangeable. |
| 4 | O-ring face seal (ORFS, SAE J1453) | Caution | Both use O-rings, but ORFS seals on a flat face at the tube end, not in a port. |

### How it seals

- O-ring on the male stud is squeezed into a chamfer (spot-face) at the port mouth.
- **Sealant:** No tape or sealant on the threads. Lubricate the O-ring with system fluid.
- **Check:** Port has the machined spot-face and chamfer for the O-ring.
- **Check:** O-ring size and compound suit the fluid and temperature.
- **Check:** Adjustable (elbow/tee) ends: lock-nut and backup washer set correctly.

### How to identify it

1. Male end: look for the O-ring under the thread; straight thread, no taper.
2. Port: flat spot-face with a small chamfer at the thread start.

### Standards

- **SAE J1926** (SAE): Straight thread O-ring port
- **ISO 11926** (ISO): Ports and stud ends with UN threads and O-ring sealing

**Industries:** Mobile hydraulics, Industrial hydraulics, Hydraulic manifolds and valves, Power units  
**Regions:** North America, Global hydraulics

### Sources

- SAE J1926 Connections for General Use and Fluid Power - Ports and Stud Ends with ASME B1.1 Threads and O-Ring Sealing — edition not yet recorded
- ISO 11926 — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified dash sizes (-2 to -16), UN/UNF thread pairings (including -12 as 1-1/16-12 UN and -16 as 1-5/16-12 UN), and O-ring boss sealing against SAE J1926 / ISO 11926. |
| Fields to fix | sources (add SAE J1926 & ISO 11926 editions) |

---

<a id="jic-37-flare"></a>
## 15. JIC 37° flare (SAE J514)

<img src="../public/showcase/jic-37-flare.webp" alt="Render of JIC 37° flare (SAE J514)" width="190" align="right">

**Flare connections** · page: `/threads/jic-37-flare/` · data file: `threads/jic-37-flare.yaml` · data status: reviewed, last updated 2026-12-07

> Tube and hose connection sealed metal-to-metal on a 37° flare seat; the UN/UNF thread only clamps the seat.

Also called: JIC, 37° flare, AN-style flare (related, not identical), ISO 8434-2

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Hand | Right-hand |
| Seals on | Flare seat, not the thread |
| Holding thread | UN/UNF straight thread (ASME B1.1), 2A/2B class |
| Seat angle | 37° |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| -4 (1/4 in tube) | – | 0.4375 | 20 | 1.270* | – | – | 7/16-20 UNF |
| -5 (5/16 in tube) | – | 0.5 | 20 | 1.270* | – | – | 1/2-20 UNF |
| -6 (3/8 in tube) | – | 0.5625 | 18 | 1.411* | – | – | 9/16-18 UNF |
| -8 (1/2 in tube) | – | 0.75 | 16 | 1.587* | – | – | 3/4-16 UNF |
| -10 (5/8 in tube) | – | 0.875 | 14 | 1.814* | – | – | 7/8-14 UNF |
| -12 (3/4 in tube) | – | 1.0625 | 12 | 2.117* | – | – | 1-1/16-12 UN |
| -16 (1 in tube) | – | 1.3125 | 12 | 2.117* | – | – | 1-5/16-12 UN |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **JIC 37° flare (SAE J514)**: 37° male flare with 37° female swivel or flared tube and sleeve.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | SAE 45° flare (SAE J512) | Critical | Several sizes share the same thread (for example 7/16-20 and 3/4-16), so the nut runs on, but 37° and 45° seats touch on a line and leak or crack. |
| 2 | JIS 30° flare (Japanese hydraulic) | Critical | Different seat angle; may also share a similar size. Seats do not seal against each other. |
| 3 | O-ring face seal (ORFS, SAE J1453) | Critical | Face seal and flare seat are different sealing methods; threads differ at most sizes. |
| 4 | SAE O-ring boss (ORB, SAE J1926) | Critical | Same UN/UNF threads per dash size, so a JIC male end can screw into an ORB port, but there is no O-ring and no seat to seal on. |

### How it seals

- Metal-to-metal contact between the 37° male nose and the 37° female seat or flared tube.
- **Seat angle:** 37° measured from the centreline (74° included).
- **Sealant:** Do not use tape or sealant on the threads or seat; it does not help the seal and can contaminate the system.
- **Check:** Seat angle with a seat-angle gauge (37 vs 45 vs 30°).
- **Check:** Thread size and TPI with a UN pitch gauge.
- **Check:** Flare quality on tube ends: no cracks, even and concentric.
- **Check:** Pressure rating of the actual fitting, tube and hose for the service.

### How to identify it

1. Measure thread OD and TPI; compare with the table above.
2. Check the seat with a flare-angle gauge. A 37° seat looks very like 45° by eye.

### Standards

- **SAE J514** (SAE): Hydraulic tube fittings
- **ISO 8434-2** (ISO): 37° flared connectors

**Industries:** Mobile hydraulics, Industrial hydraulics, Instrumentation tubing, Oil and gas  
**Regions:** North America, Global hydraulics

### Sources

- SAE J514 Hydraulic Tube Fittings — edition not yet recorded
- ISO 8434-2 Metallic tube connections for fluid power - 37° flared connectors — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified dash sizes (-4 to -16), UN/UNF thread pairings, and 37° flare angle (74° included) against SAE J514 / ISO 8434-2. |
| Fields to fix | sources (add SAE J514 & ISO 8434-2 editions) |

---

<a id="jis-30-flare"></a>
## 16. JIS 30° flare (Japanese hydraulic)

<img src="../public/showcase/jis-30-flare.webp" alt="Render of JIS 30° flare (Japanese hydraulic)" width="190" align="right">

**Flare connections** · page: `/threads/jis-30-flare/` · data file: `threads/jis-30-flare.yaml` · data status: draft, last updated 2026-11-27

> Japanese hydraulic connection with a 30° seat; uses G (PF) parallel threads or metric threads. Sealed on the seat, not the thread.

Also called: JIS B 8363, Komatsu-style 30°, PF thread 30° seat

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 55° included |
| Hand | Right-hand |
| Seals on | Cone seat, not the thread |
| Holding thread | G (PF) parallel thread (ISO 228-1 form), or metric on some variants |
| Seat angle | 30° |

### Sizes ⚠

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| G1/4 (PF1/4) | 13.157 | – | 19 | 1.337* | – | – | – |
| G3/8 (PF3/8) | 16.662 | – | 19 | 1.337* | – | – | – |
| G1/2 (PF1/2) | 20.955 | – | 14 | 1.814* | – | – | – |
| G3/4 (PF3/4) | 26.441 | – | 14 | 1.814* | – | – | – |
| G1 (PF1) | 33.249 | – | 11 | 2.309* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **JIS 30° flare (Japanese hydraulic)**: JIS 30° male seat with a JIS 30° female swivel of the same thread.

### Do not mate with ⚠

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | JIC 37° flare (SAE J514) | Critical | 37° vs 30° seat; different thread series. Seats do not seal. |
| 2 | DIN 3852-2 / ISO 1179 G-thread port | Caution | Same G thread, but a flat-face port; a 30° male seat does not seal on it. |
| 3 | BSPT (British Standard Pipe Taper) | Caution | Tapered thread; does not use the seat. |

### How it seals

- Metal-to-metal contact on a 30° seat between the male nose and the female swivel.
- **Seat angle:** 30° measured from the centreline (60° included), as in JIS B 8363 and Komatsu-style 30° fittings.
- **Sealant:** No sealant; the seat seals.
- **Check:** Seat angle with a seat-angle gauge.
- **Check:** Thread: G (PF) vs metric (JIS M) vs JIS tapered (PT).
- **Check:** Pressure rating of the actual fitting and hose.

### How to identify it

1. 55° pitch gauge fits G (PF) threads; metric variants need a 60° metric gauge.
2. Check the seat angle; JIC 37° and JIS 30° look similar by eye.

### Cautions and notes

- Japanese drawings use PF for parallel G threads and PT for tapered (R) threads.

### Standards ⚠

- **JIS B 8363** (JISC): Hydraulic hose fittings; verify the exact standard covering the seat

**Industries:** Construction machinery, Mobile hydraulics, Industrial hydraulics  
**Regions:** Japan, Japanese-origin machinery worldwide, India

### Sources

- JIS B 8363 Hydraulic hose fittings (verify) — edition not yet recorded

**⚠ Flagged as not yet verified on the site:** `core.standards`, `core.sizes`, `core.do_not_mate`

### Review

| | |
|---|---|
| Decision | ☐ Approved &nbsp; ☒ Not approved &nbsp; ☐ Pending |
| Last approved |   |
| Reviewer | Varun Spike |
| Comments | [Fixes applied 2026-12-07, please re-check] G (PF) thread dimensions and 30° seat identification are right, but key facts / sealing text leaves ambiguity on whether 30° is half-angle or included angle. In JIS B 8363 (and Komatsu 30°), 30° is the seat angle measured from the centerline (60° included angle). Clarify this explicitly. |
| Fields to fix | key_facts.seat_angle; sealing.seat_angle_note (confirm 30° from centerline / 60° included) |

---

<a id="sae-45-flare"></a>
## 17. SAE 45° flare (SAE J512)

<img src="../public/showcase/sae-45-flare.webp" alt="Render of SAE 45° flare (SAE J512)" width="190" align="right">

**Flare connections** · page: `/threads/sae-45-flare/` · data file: `threads/sae-45-flare.yaml` · data status: reviewed, last updated 2026-12-07

> Soft-tube connection sealed on a 45° flare seat; the UNF nut only clamps. Common on copper and brass in refrigeration, gas and automotive lines.

Also called: 45° flare, Refrigeration flare, Automotive flare, Brass flare fitting

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Hand | Right-hand |
| Seals on | Flare seat, not the thread |
| Holding thread | UNF straight thread (ASME B1.1) |
| Seat angle | 45° |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| -2 (1/8 in tube) | – | 0.3125 | 24 | 1.058* | – | – | 5/16-24 UNF |
| -3 (3/16 in tube) | – | 0.375 | 24 | 1.058* | – | – | 3/8-24 UNF |
| -4 (1/4 in tube) | – | 0.4375 | 20 | 1.270* | – | – | 7/16-20 UNF |
| -5 (5/16 in tube) | – | 0.5 | 20 | 1.270* | – | – | 1/2-20 UNF |
| -6 (3/8 in tube) | – | 0.625 | 18 | 1.411* | – | – | 5/8-18 UNF |
| -8 (1/2 in tube) | – | 0.75 | 16 | 1.587* | – | – | 3/4-16 UNF |
| -10 (5/8 in tube) | – | 0.875 | 14 | 1.814* | – | – | 7/8-14 UNF |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **SAE 45° flare (SAE J512)**: 45° male flare with a 45° flare nut and a correctly flared tube.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | JIC 37° flare (SAE J514) | Critical | At -4, -5, -8 and -10 the nut thread is the same as JIC, so it screws on. 45° and 37° seats touch on a thin line and leak or crack. -6 differs (5/8-18 vs 9/16-18). |
| 2 | JIS 30° flare (Japanese hydraulic) | Critical | Different seat angle and thread series. |

### How it seals

- The flared tube end is clamped between the 45° male nose and the flare nut.
- **Seat angle:** 45° from the centreline (90° included).
- **Sealant:** No sealant on the threads or seat. A drop of refrigerant oil on the flare face is common practice in HVAC; follow the system maker.
- **Check:** Seat angle with a flare gauge: 45 vs 37°.
- **Check:** Flare made with a 45° tool, smooth and free of cracks.
- **Check:** Rating for the gas or refrigerant and pressure.

### How to identify it

1. Measure nut thread OD and TPI; then check the seat angle. Thread alone cannot tell 45° from JIC at most sizes.
2. Brass fittings on copper tube are usually 45° flare; steel hydraulic fittings are usually JIC 37°.

### Standards

- **SAE J512** (SAE): Automotive tube fittings

**Industries:** Refrigeration and HVAC, LPG and gas appliances, Automotive fuel and brake lines (some), Instrumentation (low pressure)  
**Regions:** Global, especially refrigeration and HVAC

### Sources

- SAE J512 Automotive Tube Fittings — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified dash sizes (-2 to -10), UNF thread pairings (including -6 as 5/8-18 UNF vs JIC -6 9/16-18), and 45° seat (90° included) against SAE J512. |
| Fields to fix | sources (add SAE J512 edition) |

---

<a id="din-2353-24-cone"></a>
## 18. 24° cone fitting (DIN 2353 / ISO 8434-1)

<img src="../public/showcase/din-2353-24-cone.webp" alt="Render of 24° cone fitting (DIN 2353 / ISO 8434-1)" width="190" align="right">

**Cone and compression fittings** · page: `/threads/din-2353-24-cone/` · data file: `threads/din-2353-24-cone.yaml` · data status: reviewed, last updated 2026-12-07

> Metric tube fitting where a cutting ring bites into the tube inside a 24° cone. The metric fine nut thread only clamps. Very common in Indian and European hydraulics.

Also called: Bite-type fitting, Cutting ring fitting, DIN fitting, Ermeto-type, EO-type, 24° cone, DKO (with O-ring cone)

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Hand | Right-hand |
| Seals on | Cone seat, not the thread |
| Holding thread | ISO metric fine (M x 1.5, M x 2) |
| Seat angle | 24° |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 6L (6 mm tube) | 12 | – | – | 1.5 | – | – | M12x1.5, light series |
| 8L (8 mm tube) | 14 | – | – | 1.5 | – | – | M14x1.5 |
| 10L (10 mm tube) | 16 | – | – | 1.5 | – | – | M16x1.5 |
| 12L (12 mm tube) | 18 | – | – | 1.5 | – | – | M18x1.5 |
| 15L (15 mm tube) | 22 | – | – | 1.5 | – | – | M22x1.5 |
| 18L (18 mm tube) | 26 | – | – | 1.5 | – | – | M26x1.5 |
| 22L (22 mm tube) | 30 | – | – | 2 | – | – | M30x2 |
| 28L (28 mm tube) | 36 | – | – | 2 | – | – | M36x2 |
| 6S (6 mm tube) | 14 | – | – | 1.5 | – | – | M14x1.5, heavy series |
| 8S (8 mm tube) | 16 | – | – | 1.5 | – | – | M16x1.5 |
| 10S (10 mm tube) | 18 | – | – | 1.5 | – | – | M18x1.5 |
| 12S (12 mm tube) | 20 | – | – | 1.5 | – | – | M20x1.5 |
| 14S (14 mm tube) | 22 | – | – | 1.5 | – | – | M22x1.5 |
| 16S (16 mm tube) | 24 | – | – | 1.5 | – | – | M24x1.5 |
| 20S (20 mm tube) | 30 | – | – | 2 | – | – | M30x2 |
| 25S (25 mm tube) | 36 | – | – | 2 | – | – | M36x2 |

### Mates with

- **24° cone fitting (DIN 2353 / ISO 8434-1)**: Same series (L or S) and the same tube OD: body, nut and cutting ring (or O-ring cone) as one system.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | Another series with the same nut thread | Critical | The light and heavy series reuse nut threads for different tubes: M22x1.5 is 15L (15 mm tube) and 14S (14 mm tube); M14x1.5 is 8L and 6S. The nut fits, but the cone and tube do not, and the pressure rating differs. |
| 2 | JIC 37° flare (SAE J514) | Critical | Different seat (37° flare vs 24° cone) and inch threads. Adapters exist; direct mating does not seal. |
| 3 | ISO 6149 metric O-ring port | Caution | The stud end into a port may be ISO 6149, ISO 1179 or ISO 9974; the 24° cone is only the tube side. Check both ends. |
| 4 | ISO metric fine (M x pitch) | Caution | A plain metric fine nut or plug has the thread but not the cone; it will not seal. |

### How it seals

- A cutting ring is pushed into the 24° cone of the body and bites into the tube wall. The O-ring cone version (DKO) seals on an O-ring in the cone instead.
- **Seat angle:** 24° is the included angle of the cone (12° each side). Confirm on the drawing.
- **Sealant:** No sealant on the nut thread. Oil the thread and the ring before make-up.
- **Check:** Series (L or S) and tube OD, not just the nut thread.
- **Check:** Tube cut square and deburred; the ring is pre-set to the maker's procedure.
- **Check:** Correct turns after the ring grips; under- or over-tightening both leak.
- **Check:** Pressure rating of the actual series and size.

### How to identify it

1. Measure the tube OD first; then the nut thread. Together they give the series (for example 12 mm tube with M18x1.5 = 12L).
2. Look inside the body: a 24° cone with a ring seated in it.

### Cautions and notes

- LL (extra light) sizes also exist for small tubes.

### Standards

- **ISO 8434-1** (ISO): 24° cone connectors (cutting ring and O-ring cone variants)
- **DIN 2353** (DIN): Older German standard, still the common name; check current status
- **India:** No separate Indian standard; fittings are made and sold to DIN 2353 / ISO 8434-1

**Industries:** Industrial hydraulics, Mobile hydraulics, Machine tools, Construction machinery, Tractors  
**Regions:** Europe, India, Asia-Pacific, Global hydraulics

### Sources

- ISO 8434-1 Metallic tube connections for fluid power and general use - 24° cone connectors — edition not yet recorded
- DIN 2353 Compression fittings with cutting ring (verify status) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified Light (6L-28L) and Heavy (6S-25S) series tube ODs, metric fine nut threads, and 24° included cone angle (12° half-angle) against DIN 2353 / ISO 8434-1. |
| Fields to fix | standards.india_equivalent (confirm no separate IS; sold to DIN 2353 / ISO 8434-1) |

---

<a id="orfs"></a>
## 19. O-ring face seal (ORFS, SAE J1453)

<img src="../public/showcase/orfs.webp" alt="Render of O-ring face seal (ORFS, SAE J1453)" width="190" align="right">

**Face-seal connections** · page: `/threads/orfs/` · data file: `threads/orfs.yaml` · data status: reviewed, last updated 2026-12-07

> Tube and hose connection sealed by an O-ring in a groove on the male face pressed flat against the female; the thread only clamps.

Also called: ORFS, Flat face O-ring, ISO 8434-3

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Hand | Right-hand |
| Seals on | Flat face, not the thread |
| Holding thread | UN/UNF straight thread (ASME B1.1) |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| -4 (1/4 in tube) | – | 0.5625 | 18 | 1.411* | – | – | 9/16-18 UNF |
| -6 (3/8 in tube) | – | 0.6875 | 16 | 1.587* | – | – | 11/16-16 UN |
| -8 (1/2 in tube) | – | 0.8125 | 16 | 1.587* | – | – | 13/16-16 UN |
| -10 (5/8 in tube) | – | 1.0 | 14 | 1.814* | – | – | 1-14 UNS |
| -12 (3/4 in tube) | – | 1.1875 | 12 | 2.117* | – | – | 1-3/16-12 UN |
| -16 (1 in tube) | – | 1.4375 | 12 | 2.117* | – | – | 1-7/16-12 UN |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **O-ring face seal (ORFS, SAE J1453)**: ORFS male (with O-ring in face groove) to ORFS female swivel with flat face.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | JIC 37° flare (SAE J514) | Critical | -4 ORFS and -6 JIC both use 9/16-18, so a JIC nut runs onto an ORFS male; flat face against a 37° seat does not seal. |
| 2 | SAE O-ring boss (ORB, SAE J1926) | Caution | ORB seals in a port chamfer; ORFS seals on a flat tube-end face. Different parts even where both carry O-rings. |

### How it seals

- O-ring held in a groove on the male face is compressed against the flat face of the female.
- **Sealant:** No sealant. Check the O-ring is seated in the groove before making up.
- **Check:** O-ring present, undamaged and the right compound for the fluid.
- **Check:** Female face flat and undamaged.
- **Check:** Pressure rating of the actual fitting, tube and hose.

### How to identify it

1. Male end has a flat face with an O-ring groove, not a cone.
2. Measure thread OD and TPI; ORFS threads are larger than JIC for the same tube size.

### Standards

- **SAE J1453** (SAE): O-ring face seal fittings
- **ISO 8434-3** (ISO): O-ring face seal connectors

**Industries:** Mobile hydraulics, Construction and agricultural machinery, Industrial hydraulics  
**Regions:** Global hydraulics

### Sources

- SAE J1453 Fitting - O-Ring Face Seal — edition not yet recorded
- ISO 8434-3 — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified dash sizes (-4 to -16), UN/UNF/UNS thread pairings (-4: 9/16-18, -6: 11/16-16, -8: 13/16-16, -10: 1-14 UNS, -12: 1-3/16-12, -16: 1-7/16-12), and face-seal O-ring groove mechanism against SAE J1453 / ISO 8434-3. |
| Fields to fix | sources (add SAE J1453 & ISO 8434-3 editions) |

---

<a id="en-837-gauge"></a>
## 20. EN 837 pressure gauge connection

<img src="../public/showcase/en-837-gauge.webp" alt="Render of EN 837 pressure gauge connection" width="190" align="right">

**Gauge connections** · page: `/threads/en-837-gauge/` · data file: `threads/en-837-gauge.yaml` · data status: draft, last updated 2026-11-27

> Pressure-gauge stem connection, usually G1/2 B or G1/4 B (or metric), sealed on a gasket at the stem end, not on the thread.

Also called: Gauge process connection, G1/2 B gauge, G1/4 B gauge

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 55° included (55° for G sizes, 60° for metric sizes) |
| Hand | Right-hand |
| Seals on | Gasket or ring under the shoulder, not the thread |
| Holding thread | G parallel (ISO 228-1) or metric fine |

### Sizes ⚠

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| G1/4 B | 13.157 | – | 19 | 1.337* | – | – | – |
| G1/2 B | 20.955 | – | 14 | 1.814* | – | – | – |
| M12x1.5 | 12 | – | – | 1.5 | – | – | 60° thread |
| M20x1.5 | 20 | – | – | 1.5 | – | – | 60° thread |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **EN 837 pressure gauge connection**: Gauge stem into a gauge port, gauge adapter or valve with the matching thread and a flat seal face.

### Do not mate with ⚠

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | NPT (National Pipe Taper) | Critical | US gauges often use 1/4 or 1/2 NPT stems. 1/2 NPT and G1/2 share 14 TPI and start together, then leak. |
| 2 | BSPT (British Standard Pipe Taper) | Critical | Tapered R stem in a parallel gauge port wedges on the thread and bypasses the gasket seal. |
| 3 | DIN 3852-2 / ISO 1179 G-thread port | Caution | Same G thread on some sizes, but stud and seal geometry differ; check that the port face suits the gauge gasket. |

### How it seals

- A flat gasket is compressed between the end of the gauge stem and the bottom or face of the port. ⚠
- **Sealant:** Use the gasket; tape on a parallel thread does not make it a tapered seal.
- **Check:** Stem thread: G, NPT or metric. Read the gauge dial or datasheet.
- **Check:** Gasket material suits the medium (oxygen gauges need oil-free, oxygen-rated parts).
- **Check:** Gauge range and port rating suit the system pressure.

### How to identify it

1. Check the gauge dial or datasheet first: many state the connection (e.g. G1/2 B or 1/2 NPT).
2. Measure OD and pitch; look for taper on the stem.

### Standards

- **EN 837-1** (CEN): Bourdon tube pressure gauges, including connection dimensions
- **EN 837-3** (CEN): Diaphragm and capsule gauges

**Industries:** Process and instrumentation, Hydraulics, Water and utilities, Oil and gas, Pharma and food  
**Regions:** Europe, India, Global instrumentation

### Sources

- EN 837-1 Pressure gauges - Bourdon tube pressure gauges — edition not yet recorded
- EN 837-3 Pressure gauges - Diaphragm and capsule pressure gauges — edition not yet recorded

**⚠ Flagged as not yet verified on the site:** `core.sizes`, `core.do_not_mate`, `modules.connection.seal_mechanism`

### Review

| | |
|---|---|
| Decision | ☐ Approved &nbsp; ☒ Not approved &nbsp; ☐ Pending |
| Last approved |   |
| Reviewer | Varun Spike |
| Comments | [Fixes applied 2026-12-07, please re-check] G1/4 B, G1/2 B, M12x1.5, and M20x1.5 sizes and stem-end gasket sealing match EN 837-1/-3, but Key Facts lists Thread angle as "55° included" unconditionally even though M12x1.5 and M20x1.5 are 60° ISO metric threads. |
| Fields to fix | key_facts.thread_angle (specify 55° for G threads, 60° for metric sizes) |

---

<a id="acme"></a>
## 21. Acme (general purpose)

<img src="../public/showcase/acme.webp" alt="Render of Acme (general purpose)" width="190" align="right">

**Power screw threads** · page: `/threads/acme/` · data file: `threads/acme.yaml` · data status: reviewed, last updated 2026-12-07

> Inch power-screw thread with a 29° flank angle and wide flat crests. Moves loads in lead screws, vices, jacks and valve stems.

Also called: Acme screw, Lead screw thread, Stub Acme (related, shallower)

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 29° included |
| Crests and roots | Wide flat crests and roots |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 1/4-16 | – | 0.25 | 16 | 1.587* | – | – | – |
| 5/16-14 | – | 0.3125 | 14 | 1.814* | – | – | – |
| 3/8-12 | – | 0.375 | 12 | 2.117* | – | – | – |
| 1/2-10 | – | 0.5 | 10 | 2.540* | – | – | – |
| 5/8-8 | – | 0.625 | 8 | 3.175* | – | – | – |
| 3/4-6 | – | 0.75 | 6 | 4.233* | – | – | – |
| 7/8-6 | – | 0.875 | 6 | 4.233* | – | – | – |
| 1-5 | – | 1.0 | 5 | 5.080* | – | – | – |
| 1-1/4-5 | – | 1.25 | 5 | 5.080* | – | – | – |
| 1-1/2-4 | – | 1.5 | 4 | 6.350* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **Acme (general purpose)**: Same size, TPI, number of starts and class (2G is general purpose).

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | Metric trapezoidal (Tr) | Critical | Looks almost the same (29° vs 30°), but Acme pitch is in TPI and Tr in mm. Nuts bind or wear fast; a worn nut can drop a load. |
| 2 | Stub Acme | Caution | Same 29° angle but a shallower thread. Nuts and screws do not interchange. |

### How to identify it

1. Count threads per inch over 1 in of length. Check the number of starts: look at the end of the screw for more than one thread beginning.
2. Lead = pitch × number of starts. A 1/2-10 two-start screw moves 0.2 in per turn.

### Cautions and notes

- Power screws carry load on the flanks; replace worn nuts before backlash becomes large.

### Standards

- **ASME B1.5** (ASME): Acme screw threads

**Industries:** Machine tools, Valve stems and actuators, Jacks and presses, Lead screws  
**Regions:** North America, US-origin machinery

### Sources

- ASME B1.5 Acme Screw Threads — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 10 sizes (1/4-16 to 1-1/2-4), TPI, 29° included angle, and multi-start lead formula against ASME B1.5. |
| Fields to fix | sources (add ASME B1.5 edition) |

---

<a id="trapezoidal"></a>
## 22. Metric trapezoidal (Tr)

<img src="../public/showcase/trapezoidal.webp" alt="Render of Metric trapezoidal (Tr)" width="190" align="right">

**Power screw threads** · page: `/threads/trapezoidal/` · data file: `threads/trapezoidal.yaml` · data status: reviewed, last updated 2026-12-07

> Metric power-screw thread with a 30° flank angle. Written Tr diameter x pitch, e.g. Tr16x4. Used in lead screws, jacks, presses and valve spindles.

Also called: Tr thread, Trapezoidal screw, DIN 103, Lead screw thread

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 30° included |
| Crests and roots | Wide flat crests and roots |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| Tr10x2 | 10 | – | – | 2 | – | – | – |
| Tr12x3 | 12 | – | – | 3 | – | – | – |
| Tr14x3 | 14 | – | – | 3 | – | – | – |
| Tr16x4 | 16 | – | – | 4 | – | – | – |
| Tr18x4 | 18 | – | – | 4 | – | – | – |
| Tr20x4 | 20 | – | – | 4 | – | – | – |
| Tr24x5 | 24 | – | – | 5 | – | – | – |
| Tr28x5 | 28 | – | – | 5 | – | – | – |
| Tr32x6 | 32 | – | – | 6 | – | – | – |
| Tr36x6 | 36 | – | – | 6 | – | – | – |
| Tr40x7 | 40 | – | – | 7 | – | – | – |

### Mates with

- **Metric trapezoidal (Tr)**: Same diameter, pitch and number of starts (e.g. Tr16x8 P4 is two-start).

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | Acme (general purpose) | Critical | Looks almost the same (30° vs 29°). Acme pitch is in TPI. Nuts bind or wear quickly and can fail under load. |

### How to identify it

1. Measure the outside diameter and the pitch in mm with a caliper over several threads.
2. Count the starts at the end of the screw. Multi-start threads are written Tr16x8 P4 (lead 8, pitch 4).

### Cautions and notes

- Left-hand versions are marked LH, e.g. Tr20x4 LH.

### Standards

- **ISO 2901 to ISO 2904** (ISO): Metric trapezoidal screw threads
- **DIN 103** (DIN): German equivalent, widely quoted
- **India:** IS 7008 (Parts 1 to 4)

**Industries:** Machine tools, Valve spindles, Jacks and presses, Linear actuators, Solar tracker actuators (some)  
**Regions:** Europe, India, Asia-Pacific, Global

### Sources

- ISO 2904 ISO metric trapezoidal screw threads - Basic dimensions — edition not yet recorded
- IS 7008 (verify title and edition) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 11 sizes (Tr10x2 to Tr40x7), pitches, 30° included angle, and multi-start notation (Tr16x8 P4) against ISO 2904 / DIN 103. Indian equivalent is IS 7008 (Parts 1-4). |
| Fields to fix | standards.india_equivalent (confirm IS 7008 Parts 1-4) |

---

<a id="bs341-g5-8-outlet"></a>
## 23. 5/8 BSP cylinder valve outlet (BS 341)

<img src="../public/showcase/bs341-g5-8-outlet.webp" alt="Render of 5/8 BSP cylinder valve outlet (BS 341)" width="190" align="right">

**Gas cylinder threads** · page: `/threads/bs341-g5-8-outlet/` · data file: `threads/bs341-g5-8-outlet.yaml` · data status: reviewed, last updated 2026-12-07

> The common UK and Commonwealth cylinder valve outlet. Right-hand for non-flammable gases, left-hand for flammable gases, so a regulator for one cannot fit the other.

Also called: 5/8 BSP RH, 5/8 BSP LH, G5/8 cylinder outlet, Bull-nose outlet

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 55° included |
| Crests and roots | Rounded (Whitworth form) |
| Hand | Right- and left-hand |
| Seals on | A separate seat or gasket, not the thread |
| Holding thread | G5/8 (ISO 228-1 form), right- or left-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| G5/8 right-hand | 22.911 | – | 14 | 1.814* | – | – | Non-flammable gases, e.g. oxygen, nitrogen, argon, CO2 (verify per gas) |
| G5/8 left-hand | 22.911 | – | 14 | 1.814* | – | – | Flammable gases, e.g. acetylene, hydrogen (verify per gas) |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **5/8 BSP cylinder valve outlet (BS 341)**: Regulator or connector made for that gas and that hand. Left-hand nuts are often marked with a groove or notch on the corners.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | The other hand | Critical | Never adapt or force a right-hand regulator onto a left-hand outlet or the reverse. The hand is there to stop flammable and oxidising gases being mixed. An adapter defeats the safety design. |
| 2 | W21.8 x 1/14 cylinder valve outlet (DIN 477) | Critical | W21.8x1/14 also has 14 threads per inch and is only about 1 mm smaller. It can start crookedly and then jam or leak. |
| 3 | BSPP (British Standard Pipe Parallel) | Caution | The thread form is G5/8, but a cylinder outlet also has a defined seat and nipple. A general G5/8 fitting is not a cylinder connection. |

### How it seals

- A nipple (often bull-nose) on the regulator side seats in the valve outlet; the nut on the G5/8 thread holds it.
- **Sealant:** Never use oil, grease or tape on oxygen and oxidising gas connections; it can ignite. Keep seats clean.
- **Check:** The gas in the cylinder and the regulator rating for it.
- **Check:** Right- or left-hand, by the marking and by trying the nut by hand only.
- **Check:** Seat and nipple undamaged and clean; replace any washer or O-ring the maker specifies.
- **Check:** Local rules for gas cylinders and regulators.

### How to identify it

1. Read the cylinder label and colour code first; the thread follows the gas.
2. Left-hand nuts usually have a notch or groove cut across the hex corners.

### Standards

- **BS 341-3** (BSI): Valve outlet connections for transportable gas containers (verify part and edition)
- **ISO 228-1** (ISO): G5/8 thread form
- **India:** IS 3224

**Industries:** Industrial gases, Welding and cutting, Medical gas (some), Laboratories  
**Regions:** UK, India, Commonwealth countries

### Sources

- BS 341-3 Transportable gas container valves - Valve outlet connections — edition not yet recorded
- ISO 228-1 Pipe threads where pressure-tight joints are not made on the threads — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified G5/8 (22.911 mm major OD, 14 TPI, 55° Whitworth form), RH (non-flammable/oxidizing) vs LH (flammable) gas assignments, and bull-nose/nipple sealing against BS 341-3. Indian equivalent is IS 3224. |
| Fields to fix | standards.india_equivalent (confirm IS 3224) |

---

<a id="din-477-w21-8"></a>
## 24. W21.8 x 1/14 cylinder valve outlet (DIN 477)

<img src="../public/showcase/din-477-w21-8.webp" alt="Render of W21.8 x 1/14 cylinder valve outlet (DIN 477)" width="190" align="right">

**Gas cylinder threads** · page: `/threads/din-477-w21-8/` · data file: `threads/din-477-w21-8.yaml` · data status: reviewed, last updated 2026-12-07

> The common European (German) cylinder valve outlet thread, 21.8 mm and 14 threads per inch. DIN 477 assigns a connection to each gas group, using right- and left-hand versions and other sizes.

Also called: W21.80x1/14, DIN 477 outlet, W21.8 RH, W21.8 LH

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 55° included |
| Crests and roots | Rounded crests and roots (Whitworth form, 55°) |
| Hand | Right- and left-hand |
| Seals on | A separate seat or gasket, not the thread |
| Holding thread | W21.8x1/14, right- or left-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| W21.8x1/14 right-hand | 21.8 | – | 14 | 1.814* | – | – | Used for several non-flammable gas groups (verify per gas and DIN 477 number) |
| W21.8x1/14 left-hand | 21.8 | – | 14 | 1.814* | – | – | Used for flammable gas groups (verify per gas and DIN 477 number) |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **W21.8 x 1/14 cylinder valve outlet (DIN 477)**: Regulator or connector made for that gas group, size and hand.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | The other hand, or another DIN 477 number | Critical | DIN 477 keeps gas groups apart by size, hand and seat. Never adapt or force a connector made for another gas. |
| 2 | 5/8 BSP cylinder valve outlet (BS 341) | Critical | G5/8 also has 14 threads per inch and is about 1 mm larger. It can start crookedly and then jam or leak. |
| 3 | BSPP (British Standard Pipe Parallel) | Caution | G1/2 is 14 TPI and about 0.85 mm smaller than W21.8. Do not use pipe fittings on a cylinder valve. |

### How it seals

- A seat or gasket in the outlet, defined per gas group in DIN 477, seals against the connector; the W21.8 nut holds it.
- **Sealant:** Never use oil, grease or tape on oxygen and oxidising gas connections. Use the gasket the maker specifies.
- **Check:** The gas, the DIN 477 connection number on the valve and the regulator's rating.
- **Check:** Right- or left-hand.
- **Check:** Gasket present and suitable for the gas.

### How to identify it

1. Read the valve marking and the cylinder label; the connection follows the gas group.
2. Measure the outlet OD: about 21.8 mm with 14 TPI. A G5/8 outlet measures about 22.9 mm.

### Standards

- **DIN 477-1** (DIN): Gas cylinder valves: inlet and outlet connections (verify edition)

**Industries:** Industrial gases, Welding and cutting, Laboratories, Beverage CO2 (some)  
**Regions:** Germany, Europe, imported equipment

### Sources

- DIN 477-1 Gas cylinder valves - Inlet and outlet connections — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified W21.8 x 1/14 (21.8 mm major OD, 14 TPI, 55° Whitworth form), RH/LH gas group separation, and seat/gasket sealing against DIN 477-1. |
| Fields to fix | key_facts.crest_root (confirm Whitworth rounded form); sources (add DIN 477-1 edition) |

---

<a id="pg-conduit"></a>
## 25. PG conduit thread (Panzergewinde)

<img src="../public/showcase/pg-conduit.webp" alt="Render of PG conduit thread (Panzergewinde)" width="190" align="right">

**Conduit threads** · page: `/threads/pg-conduit/` · data file: `threads/pg-conduit.yaml` · data status: reviewed, last updated 2026-12-07

> Old German 80° thread for cable glands and conduit. Still on many panels, motors and imported machines; replaced by metric M x 1.5 glands in Europe.

Also called: PG, Steel conduit thread, PG cable gland thread, DIN 40430

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 80° included |
| Crests and roots | Rounded crests and roots |
| Hand | Right-hand |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| PG7 | 12.5 | – | 20 | 1.270* | – | – | – |
| PG9 | 15.2 | – | 18 | 1.411* | – | – | – |
| PG11 | 18.6 | – | 18 | 1.411* | – | – | – |
| PG13.5 | 20.4 | – | 18 | 1.411* | – | – | – |
| PG16 | 22.5 | – | 18 | 1.411* | – | – | – |
| PG21 | 28.3 | – | 16 | 1.587* | – | – | – |
| PG29 | 37.0 | – | 16 | 1.587* | – | – | – |
| PG36 | 47.0 | – | 16 | 1.587* | – | – | – |
| PG42 | 54.0 | – | 16 | 1.587* | – | – | – |
| PG48 | 59.3 | – | 16 | 1.587* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **PG conduit thread (Panzergewinde)**: PG gland or locknut into a PG-tapped hole or with a PG locknut. Adapters to metric are available.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | ISO metric fine (M x pitch) | Critical | Metric glands (M16, M20, M25 x 1.5) are close in size to PG9, PG13.5 and PG21 but have a different angle and pitch. They cross-thread, and the IP rating of the enclosure is lost. |
| 2 | NPT (National Pipe Taper) | Caution | US conduit uses NPT-form threads; PG and NPT conduit fittings do not interchange. |

### How to identify it

1. Measure the outside diameter and compare with the table. Check the pitch with an inch gauge: PG pitches match 20, 18 or 16 TPI.
2. An 80° flank looks noticeably shallower than a 60° metric thread.

### Cautions and notes

- The PG number is not a diameter in mm; PG13.5 is about 20.4 mm.
- When changing a gland, the enclosure's IP and EX rating depend on the correct thread and seal.

### Standards

- **DIN 40430** (DIN): Steel conduit threads (withdrawn; verify)
- **EN 60423** (CEN): Metric conduit sizes that replaced PG

**Industries:** Electrical panels and enclosures, Motors and junction boxes, Instrumentation, Solar combiner boxes (older)  
**Regions:** Europe, India, legacy and imported equipment

### Sources

- DIN 40430 Steel conduit threads (verify status) — edition not yet recorded
- EN 60423 Conduit systems for cable management - Outside diameters and threads — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun Spike |
| Comments | Verified all 10 PG sizes (PG7 to PG48), major ODs (12.5 mm to 59.3 mm), TPI (20/18/16), and 80° included flank angle against DIN 40430 (withdrawn, superseded by EN 60423 metric). |
| Fields to fix | sources (add DIN 40430 & EN 60423 editions) |

