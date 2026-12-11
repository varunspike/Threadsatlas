# ThreadsAtlas technical review pack

Generated 2026-12-11 from `threads/*.yaml`, the same data the site shows. 18 threads.
Review status: **16 approved**, **0 not approved**, **2 pending**.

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
  - [3. NPSM (National Pipe Straight Mechanical)](#npsm) — Approved
  - [4. NPT (National Pipe Taper)](#npt) — Approved
  - [5. NPTF (Dryseal American Pipe Taper)](#nptf) — Approved
- **Hydraulic and instrument ports**
  - [6. DIN 3852-2 / ISO 1179 G-thread port](#din-3852-2) — Approved
  - [7. ISO 6149 metric O-ring port](#iso-6149) — Approved
  - [8. ISO 9974 / DIN 3852-1 metric port](#iso-9974) — Pending
  - [9. SAE O-ring boss (ORB, SAE J1926)](#sae-orb) — Approved
- **Flare connections**
  - [10. JIC 37° flare (SAE J514)](#jic-37-flare) — Approved
  - [11. JIS 30° flare (Japanese hydraulic)](#jis-30-flare) — Approved
  - [12. SAE 45° flare (SAE J512)](#sae-45-flare) — Approved
  - [13. SAE inverted flare (42° / 45°)](#sae-inverted-flare) — Pending
- **Cone and compression fittings**
  - [14. 24° cone fitting (DIN 2353 / ISO 8434-1)](#din-2353-24-cone) — Approved
- **Face-seal connections**
  - [15. O-ring face seal (ORFS, SAE J1453)](#orfs) — Approved
- **Gauge connections**
  - [16. EN 837 pressure gauge connection](#en-837-gauge) — Approved
- **Gas cylinder threads**
  - [17. 5/8 BSP cylinder valve outlet (BS 341)](#bs341-g5-8-outlet) — Approved
  - [18. W21.8 x 1/14 cylinder valve outlet (DIN 477)](#din-477-w21-8) — Approved

---

<a id="bspp"></a>
## 1. BSPP (British Standard Pipe Parallel)

<img src="../public/showcase/bspp.webp" alt="Render of BSPP (British Standard Pipe Parallel)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/bspp/` · data file: `threads/bspp.yaml` · data status: reviewed, last updated 2026-12-07

> Parallel 55° pipe thread; the thread only holds the joint, the seal is made on a washer, O-ring or face.

Also called: G thread, Straight BSP, ISO 228-1, JIS PF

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
- **DIN 3852-2 / ISO 1179 G-thread port**: G port with a flat spot face (ISO 1179 / DIN 3852-2); the stud seals with a washer, cutting edge or elastomer ring.
- **JIS 30° flare (Japanese hydraulic)**: G (PF) thread with a 30° seat on Japanese hydraulic fittings; the seat seals.
- **EN 837 pressure gauge connection**: G1/4 B and G1/2 B gauge stems, sealed by a gasket.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | NPT (National Pipe Taper) | Critical | 60° vs 55° and different pitch at several sizes. 1/2 in and 3/4 in share 14 TPI, so they start together and then leak. |
| 2 | BSPT (British Standard Pipe Taper) | Caution | Taper male into a parallel G female is not the designed sealing pair; seal depends on sealant and is unreliable under pressure. |
| 3 | Metric parallel thread | Caution | Different pitch and form. |
| 4 | NPSM (National Pipe Straight Mechanical) | Caution | At 1/2 and 3/4 in both are 14 TPI and close in diameter (1/2 in: 20.96 mm G against 20.78 mm NPSM, Swagelok MS-13-77), but 55° against 60°. A pitch gauge marked W (Whitworth) or U (Unified) tells them apart. |

### Sealing

- **Seat:** Seal is made on the face or port seat, not on the thread flanks. Swagelok lists G-thread end connections sealed by a gasket on a flat face (DIN 3852-2 A and B), a gasket in a counterbore (EN 837 gauges), an O-ring in a port chamfer (BS 5380), and a 60° cone against a captured gland (BSP swivel, BS 5200; JIS 30°).
- **Port:** Check that the port has a machined seat suited to the seal type.
- **Torque:** Depends on size, material and seal type; use the fitting maker's value.

### How to identify it

1. Measure TPI with a pitch gauge. Parallel threads show no change in diameter along their length.
2. Nominal male diameters (Swagelok MS-13-77): G1/4 13.16 mm, G1/2 20.96 mm, G3/4 26.44 mm, G1 33.25 mm.

### Cautions and notes

- G threads are also called BSPP; the G designation is in ISO 228-1.
- External G threads come in two tolerance classes, A (closer) and B; gauge stems are often marked G1/2 B.
- Japanese drawings may still say PF; it is interchangeable with G and is being renamed (Parker Catalog 4300, p. U5).
- Some catalogues group Rp with G. They are not the same: Rp is the parallel female of ISO 7-1 and seals on the thread with an R male; G does not seal on the thread.

### Standards

- **ISO 228-1** (ISO)
- **JIS B 0202** (JISC): Japanese adoption: PF, now written G
- **BS 2779** (BSI): Former British standard, replaced by BS EN ISO 228-1
- **India:** IS 2643 (Parts 1 to 3)

**Industries:** Hydraulics, Pneumatics, Plumbing fittings, Instrumentation ports, Water and irrigation  
**Regions:** Europe, Asia-Pacific, Commonwealth countries, India

### Sources

- ISO 228-1 Pipe threads where pressure-tight joints are not made on the threads — edition not yet recorded
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 16, 18, 36 to 42 — confirms: Male diameters G1/8 to G2 (match the table to 0.01 mm); TPI; 55° angle; the end connections that use G threads and how each seals
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Appendix: Thread designations and standards for threads used in fluid connectors (Table U2), PDF version 13, 8/2026, pages U4 and U5, p. U5 — confirms: Standards (ISO 228-1, formerly BS 2779); JIS PF interchangeable with BSPP
- IS 2643 (verify) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified major diameters, TPI, pitch (25.4/TPI), 55° Whitworth form, and sealing mechanics against ISO 228-1. Note: Indian equivalent is IS 2643 (Parts 1-3). |
| Fields to fix | standards.india_equivalent (specify IS 2643 Part 1/2/3) |

---

<a id="bspt"></a>
## 2. BSPT (British Standard Pipe Taper)

<img src="../public/showcase/bspt.webp" alt="Render of BSPT (British Standard Pipe Taper)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/bspt/` · data file: `threads/bspt.yaml` · data status: reviewed, last updated 2026-12-07

> Tapered 55° pipe thread; seals on the thread flanks with sealant. The common look-alike of NPT.

Also called: R thread (male taper), Rc (female taper), Rp (female parallel for R male), ISO 7-1, EN 10226-1, JIS PT, JIS R / Rc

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
| 1 | NPT (National Pipe Taper) | Critical | 55° vs 60° form. At 1/2 in and 3/4 in both are 14 TPI and the diameters differ by only 0.05 to 0.2 mm (Swagelok MS-13-77), so they start together and feel right, then leak. Other sizes differ in pitch. |
| 2 | BSPP (British Standard Pipe Parallel) | Caution | A tapered R male into a parallel G port is not the designed pair for a G port with a sealing seat. Use the matching G male with its washer or O-ring. |
| 3 | NPSM (National Pipe Straight Mechanical) | Critical | 60° parallel mechanical thread; different form and, at most sizes, different pitch. |

### Sealing

- **PTFE tape**: Male thread only. Leave the first one or two threads bare and wrap clockwise seen from the pipe end, 1-1/2 to 2 turns (Parker Catalog 4300, p. R7).
- **Anaerobic pipe sealant**: Check the rating for the medium, pressure and temperature.
- **Make-up:** Finger tight, then the turns the fitting maker gives. Parker's figures for steel, stainless and brass: 2 to 3 turns from finger tight for R1/8 to R3/4, 1-1/2 to 2-1/2 turns for R1 to R2, with about 3-1/2 to 6 threads engaged (Catalog 4300, Table R5). Do not back off to align.
- **Caution:** Oxygen, gas, high-purity and aggressive media: use only sealants rated for that service.
- **Caution:** Potable water: use sealants approved for drinking water in your region.

### How to identify it

1. Count TPI with a Whitworth (55°) pitch gauge. A 60° gauge will not sit cleanly in the flanks.
2. Measure the OD at the first and last full threads; a taper shows a change of about 1/16 of the length.
3. At 1/2 in and 3/4 in, a pitch gauge alone cannot separate BSPT from NPT; check the flank angle and the marking.

### Cautions and notes

- Marking on fittings: R = male taper, Rc = female taper, Rp = female parallel used with R male.
- Japanese drawings may still say PT (taper) or PS (parallel internal for PT); these are interchangeable with R / Rc and Rp and are being renamed (Parker Catalog 4300, p. U5).
- DIN 3852-2 has a form C stud end with an R taper thread that seals on the thread (Swagelok MS-13-77, p. 26); it needs a tapered port, not a flat-face G port.

### Standards

- **ISO 7-1** (ISO): Pipe threads where pressure-tight joints are made on the threads
- **EN 10226-1** (CEN): European equivalent; verify current part numbering
- **JIS B 0203** (JISC): Japanese adoption: PT (now R / Rc) and PS (parallel internal, to take PT)
- **BS 21** (BSI): Former British standard, replaced by BS EN 10226-1; still seen on older drawings
- **India:** IS 554 (adopts ISO 7-1)

**Industries:** Water and plumbing, General industrial piping, Process and instrumentation, Compressed air, Oil and gas  
**Regions:** Europe, Asia-Pacific, Middle East, Commonwealth countries, India

### Sources

- ISO 7-1 Pipe threads where pressure-tight joints are made on the threads — edition not yet recorded
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 13, 14, 26 — confirms: Male diameters at every size from R1/8 to R2 (match the table to 0.01 mm); TPI; 55° angle and 1° 47 min taper; seals on the thread with sealant; JIS R / Rc and DIN 3852-2 form C use this thread
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Appendix: Thread designations and standards for threads used in fluid connectors (Table U2), PDF version 13, 8/2026, pages U4 and U5, p. U5 — confirms: Standards (ISO 7-1, formerly BS 21); JIS PT interchangeable with BSPT
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, p. R7, Table R5 — confirms: Make-up turns from finger tight by size; tape advice
- IS 554 Pipe threads where pressure-tight joints are made on the threads (verify edition) — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified major diameters at gauge plane, TPI, 1:16 taper, and R/Rc/Rp designations against ISO 7-1 / EN 10226-1. Indian equivalent is IS 554. |
| Fields to fix | standards.india_equivalent (confirm IS 554) |

---

<a id="npsm"></a>
## 3. NPSM (National Pipe Straight Mechanical)

<img src="../public/showcase/npsm.webp" alt="Render of NPSM (National Pipe Straight Mechanical)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/npsm/` · data file: `threads/npsm.yaml` · data status: reviewed, last updated 2026-12-07

> Parallel 60° pipe thread for mechanical joints; the thread holds the joint and a seat or gasket seals it. Not NPT.

Also called: American straight mechanical pipe thread

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Crests and roots | Flat (truncated) crests and roots |
| Hand | Right-hand |
| Seals with | A separate seat or gasket |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 1/8-27 NPSM | – | 0.397 | 27 | 0.941* | – | – | – |
| 1/4-18 NPSM | – | 0.526 | 18 | 1.411* | – | – | – |
| 3/8-18 NPSM | – | 0.662 | 18 | 1.411* | – | – | – |
| 1/2-14 NPSM | – | 0.824 | 14 | 1.814* | – | – | – |
| 3/4-14 NPSM | – | 1.035 | 14 | 1.814* | – | – | – |
| 1-11.5 NPSM | – | 1.293 | 11.5 | 2.209* | – | – | Major diameters are maximum external values per ASME B1.20.1; Swagelok's nominal measured values are 0.003 to 0.008 in smaller |
| 1-1/4-11.5 NPSM | – | 1.632 | 11.5 | 2.209* | – | – | Nominal value from Swagelok MS-13-77 |
| 1-1/2-11.5 NPSM | – | 1.871 | 11.5 | 2.209* | – | – | Nominal value from Swagelok MS-13-77 |
| 2-11.5 NPSM | – | 2.345 | 11.5 | 2.209* | – | – | Nominal value from Swagelok MS-13-77 |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **NPSM (National Pipe Straight Mechanical)**: NPSM swivel nut on an NPSM male with the matching 60° cone seat (30° from the centreline) or gasket.
- **NPTF (Dryseal American Pipe Taper)**: An NPSM swivel nut fits freely over an NPTF (or NPT) male pipe end, and the joint seals on a 60° cone, so the male end must have the cone chamfer. Not every male pipe end has one (Parker Catalog 4300, pp. U4, R9).

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | NPT (National Pipe Taper) | Critical | Same TPI as NPT at each size. An NPSM male in an NPT port, or an NPT male without the 60° cone chamfer in an NPSM swivel, starts easily but nothing seals. NPSM is parallel and never seals on the thread. |
| 2 | BSPP (British Standard Pipe Parallel) | Caution | 55° vs 60° form; pitch differs at most sizes. |
| 3 | JIC 37° flare (SAE J514) | Critical | Different thread series and a 37° seat; do not mix seats. |

### Sealing

- **Seat:** Sealed by a seat or a gasket, not by the thread. On swivel adapters the male has a 60° cone (30° from the centreline) that seats against a captured gland in the nut (Swagelok MS-13-77, p. 50).
- **Torque:** Use the fitting maker's value.

### How to identify it

1. Pitch gauge reads the same as NPT. Check for taper: NPSM shows no change in diameter along the thread.
2. Look for a cone seat or gasket face on the male end.
3. If a 60° cone joint leaks with the nut tight, check the male end has a proper chamfer and that the nut and adapter are to the same design (Parker Catalog 4300, p. R9).

### Standards

- **ASME B1.20.1** (ASME): Covers NPT and the straight pipe threads including NPSM; formerly ANSI B1.20.1

**Industries:** Hydraulic swivel fittings, Hose ends, Instrumentation, General industrial  
**Regions:** North America, imported US-origin equipment

### Sources

- ASME B1.20.1 Pipe Threads, General Purpose (Inch) — edition not yet recorded
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 16, 17, 19, 20, 50 — confirms: TPI at every size; diameters within 1 % of the table; sizes 1-1/4 to 2 in; seals with a 60° cone against a captured gland
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Appendix: Thread designations and standards for threads used in fluid connectors (Table U2), PDF version 13, 8/2026, pages U4 and U5, p. U4 — confirms: Standard; NPSM fits freely over NPTF and is used in swivel nuts
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, p. R9 — confirms: 60° cone troubleshooting: male pipe end needs a chamfer; nut and adapter must match

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | [Fixed and re-checked, approved 2026-12-07] TPI, 60° angle, and 30° cone/gasket sealing mechanics match ASME B1.20.1, but Major Diameter (in/mm) column is completely blank (-) across all 6 sizes. Needs nominal major OD limits (e.g., 1/8: ~0.397 in, 1/4: ~0.526 in, 3/8: ~0.662 in, 1/2: ~0.824 in, 3/4: ~1.035 in, 1: ~1.293 in) populated. |
| Fields to fix | sizes (populate missing Major Ø in/mm for all sizes); key_facts.seals_with (deduplicate Gasket) |

---

<a id="npt"></a>
## 4. NPT (National Pipe Taper)

<img src="../public/showcase/npt.webp" alt="Render of NPT (National Pipe Taper)" width="190" align="right">

**Pipe and fitting threads** · page: `/threads/npt/` · data file: `threads/npt.yaml` · data status: reviewed, last updated 2026-12-07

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

### Sizes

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

### Mates with

- **NPT (National Pipe Taper)**: Normal pairing, male into female.
- **NPTF (Dryseal American Pipe Taper)**: Generally compatible; add sealant when mixed.
- **NPSC (National Pipe Straight Coupling)**: Straight female can accept NPT male; weaker seal, use sealant.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | BSPT (British Standard Pipe Taper) | Critical | 55° vs 60° and different pitch at several sizes. At 1/2 in and 3/4 in the pitch matches (14 TPI) and the diameters are almost the same (3/4 in: 26.49 mm NPT against 26.44 mm BSPT, Swagelok MS-13-77), so it threads together and looks right but leaks. Swagelok notes these two sizes may need an optical comparator to tell apart. |
| 2 | BSPP (British Standard Pipe Parallel) | Critical | Parallel 55° thread that seals on a washer or O-ring, not on the thread. |
| 3 | NPSM (National Pipe Straight Mechanical) | Critical | Same 60° form and same TPI, so it threads in, but NPSM is parallel and does not seal on the thread; the joint leaks. The one designed pairing is an NPSM swivel nut on a male pipe end with a 60° cone seat (see the NPSM page). |
| 4 | Metric parallel thread | Caution | Different pitch and no taper; will cross-thread. |

### Sealing

- **PTFE tape**: Male thread only. Leave the first one or two threads bare and wrap clockwise seen from the pipe end, 1-1/2 to 2 turns; more than two turns can distort or crack the port (Parker Catalog 4300, p. R7).
- **Anaerobic pipe sealant**: Liquid or paste; check rating for the medium.
- **Make-up:** Hand-tight first: ASME B1.20.1 sets a hand-tight engagement (L1) of about 4 to 5 turns for 1/8 to 1 in. Then wrench make-up (L3) of about 3 more turns. Parker gives tapered pipe fittings a make-up in turns from finger tight rather than a torque, and expects about 3-1/2 to 6 threads engaged in total; more or fewer points to wrong tightening or out-of-tolerance threads (Catalog 4300, p. R7). The fitting maker's turns or torque take priority, especially for stainless, plastic and large sizes.
- **Caution:** Oxygen, gas, high-purity and aggressive media: use only sealants rated for that service.
- **Caution:** Plastic fittings: avoid hard compounds and over-tightening (stress cracking).

### How to identify it

1. Measure the crest diameter at the 4th or 5th thread from the end (Swagelok MS-13-77). Nominal male values: 1/4 in 13.54 mm, 1/2 in 21.14 mm, 3/4 in 26.49 mm. The table above gives the pipe OD, which is slightly larger.
2. Measure OD at start and end of the thread; it should change by about 1/16 in per inch.
3. Check TPI with a pitch gauge against the size table.

### Cautions and notes

- Stainless steel galls easily; use a suitable anti-seize or lubricating sealant.
- Do not back off a tapered thread to align a fitting; it can leak.
- Re-using a tapered thread is less reliable after the first make-up.

### Standards

- **ASME B1.20.1** (ASME): Formerly ANSI B1.20.1; older catalogues also cite FED-STD-H28/7
- **India:** None. India's pipe thread standard IS 554 adopts ISO 7-1 (BSPT).

**Industries:** Process and instrumentation, Oil and gas, Chemical, Compressed air, General industrial piping  
**Regions:** North America, imported US-origin equipment in India

### Sources

- ASME B1.20.1 Pipe Threads, General Purpose (Inch) — edition not yet recorded
- ISO 7-1 / IS 554 (BSPT comparison) — edition not yet recorded
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 13, 14, 24 — confirms: TPI at every size; 60° angle; 1° 47 min taper; seals on the thread with sealant; nominal measured diameters (pipe OD in the table is within 1 % of them); NPT and BSPT almost identical at 1/2 and 3/4 in
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Appendix: Thread designations and standards for threads used in fluid connectors (Table U2), PDF version 13, 8/2026, pages U4 and U5, p. U4 — confirms: Standard (ASME B1.20.1, formerly ANSI B1.20.1)
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, pp. R6, R7, R9 — confirms: Tape and sealant advice, never back off to align, 3-1/2 to 6 threads engaged, mixed BSPT and NPT as a cause of leaks

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | [Fixed and re-checked, approved 2026-12-07] OD at pipe end, TPI, pitch, 1:16 taper, and ASME B1.20.1 rules are accurate. Minor formatting/display issues to clean up before publishing. |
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
- **NPSF (Dryseal fuel internal straight)**: Straight internal Dryseal thread for soft or ductile materials, made to take an NPTF male (ASME B1.20.3).
- **NPSI (Dryseal intermediate internal straight)**: Straight internal Dryseal thread for brittle or hard materials; made for PTF-SAE short taper males (ASME B1.20.3).
- **NPSM (National Pipe Straight Mechanical)**: An NPSM swivel nut fits freely over an NPTF male; the seal is the 60° cone seat, not the thread (Parker Catalog 4300, p. U4).

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | BSPT (British Standard Pipe Taper) | Critical | 55° vs 60° form. At 1/2 and 3/4 in both are 14 TPI, so they start together and then leak. |
| 2 | NPSM male in an NPTF port | Critical | Parallel mechanical thread with the same TPI; it starts in the port but does not seal on the thread. |

### Sealing

- **Sealant or lubricant in practice**: Designed to seal without sealant, but Parker says real thread condition, materials and assembly make a dry seal highly improbable, so some sealant is needed, and on stainless a lubricant against galling (Catalog 4300, p. R7). Check the system rules; some hydraulic and fuel systems forbid tape.
- **Make-up:** Finger tight, then the turns the fitting maker gives. Parker's figures for steel, stainless and brass: 2 to 3 turns from finger tight for 1/8 to 3/4 in, 1-1/2 to 2-1/2 turns for 1 to 2 in, with about 3-1/2 to 6 threads engaged (Catalog 4300, Table R5). Never back off to align. Over-tightening can crack female ports.
- **Caution:** Fuel, hydraulic oil and refrigerant: if a sealant is used, it must be rated for the fluid.

### How to identify it

1. You cannot tell NPTF from NPT by eye or with a pitch gauge. Check the part marking, the drawing or the supplier's data.

### Cautions and notes

- Dryseal threads have two classes (Class 1 and Class 2) that differ in inspection, not in shape.
- Short Dryseal versions exist for parts without room for a full thread: PTF-SAE short (low-pressure pneumatic and fuel), PTF-SPL short and PTF-SPL extra short (ASME B1.20.3, listed in Parker Catalog 4300, p. U4).

### Standards

- **ASME B1.20.3** (ASME): Dryseal pipe threads (inch); formerly ANSI B1.20.3
- **SAE J476** (SAE): Dryseal pipe threads; cited with ASME B1.20.3 in Parker Catalog 4300

**Industries:** Hydraulics, Fuel systems, Automotive (US), Refrigeration, Instrumentation  
**Regions:** North America, US-origin hydraulic and fuel equipment

### Sources

- ASME B1.20.3 Dryseal Pipe Threads (Inch) — edition not yet recorded
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Appendix: Thread designations and standards for threads used in fluid connectors (Table U2), PDF version 13, 8/2026, pages U4 and U5, p. U4 — confirms: Standards (SAE J476, ASME B1.20.3); NPSF, NPSI, PTF-SAE short and PTF-SPL variants and what each mates with; NPSM fits freely over NPTF
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, p. R7, Table R5 — confirms: Make-up turns from finger tight by size; sealant still needed in practice; 3-1/2 to 6 threads engaged
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 13, 14 — confirms: Same TPI and diameters as NPT (Swagelok lists NPT, which shares the Dryseal sizes)

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified Dryseal interference sealing on crests/roots, major ODs, TPI, and ASME B1.20.3 Class 1/Class 2 notes. Accurate. |
| Fields to fix | sources (add ASME B1.20.3 edition) |

---

<a id="din-3852-2"></a>
## 6. DIN 3852-2 / ISO 1179 G-thread port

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
| G1-1/4 | 41.91 | – | 11 | 2.309* | – | – | – |
| G1-1/2 | 47.803 | – | 11 | 2.309* | – | – | – |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **DIN 3852-2 / ISO 1179 G-thread port**: Stud end of the same form (A: sealing ring, B: sealing edge, E: elastomer ring) into a port with a flat spot-face.
- **BSPP (British Standard Pipe Parallel)**: Same G thread (ISO 228-1). The port must have the flat face the seal needs.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | BSPT (British Standard Pipe Taper) | Critical | A tapered R male will start in the G port and may feel tight, but it wedges on the thread and can crack the port; it does not use the face seal. (DIN 3852-2 form C is a tapered stud end; it needs a tapered port.) |
| 2 | NPT (National Pipe Taper) | Critical | 60° tapered thread; at 1/2 and 3/4 in the 14 TPI pitch matches and it starts, then leaks or damages the port. |
| 3 | ISO 6149 metric O-ring port | Caution | Metric O-ring port: different thread and different seal. |
| 4 | ISO 9974 / DIN 3852-1 metric port | Caution | Same seal forms, but metric threads (DIN 3852-1). Check the thread before choosing the stud. |
| 5 | JIS 30° flare (Japanese hydraulic) | Caution | Same G thread on some JIS fittings, but a 30° seat, not a flat face. |

### How it seals

- Form A: a sealing washer between a straight stud shoulder and the flat port face. Form B: a cutting edge on an angled stud shoulder is pressed into the face. Form E: an elastomer ring held in the stud shoulder. Makers also sell O-rings with a retaining ring and bonded seals (a metal washer with a rubber lip) for the same ports. All seal on the spot face, not the thread.
- **Sealant:** No tape or paste on the threads; the face seal does the work.
- **Check:** Which form the stud is (A, B or E) and that the port face suits it.
- **Check:** Port spot-face is flat, square and undamaged.
- **Check:** Seal material suits the fluid and temperature.
- **Check:** Torque from the fitting maker's table for that form and size; form B needs much more torque than form A (Parker Catalog 4300, Table R2).
- **Check:** If the spot face is smaller than the washer, the wrong port tool was used or the wrong fitting chosen (Parker Catalog 4300, p. R10).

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
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 16, 26, 40, 41 — confirms: G thread (ISO 228-1) and diameters; type A gasket on a straight shoulder, type B metal gasket on an angled shoulder, against a flat face; form C uses an R taper
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, pp. R3, R5, R10, Table R2 — confirms: Thread sizes G1/8 to G1-1/2; seal forms A, B, E, retaining-ring O-ring and bonded seal; sealing is on the spot face; troubleshooting
- ISO 1179-1 to -4 Connections for general use and fluid power - Ports and stud ends with ISO 228-1 threads — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified G1/8 to G1 dimensions, ISO 228-1 G-thread specs, and Form A (washer), Form B (cutting face), and Form E (ED elastomer ring) sealing descriptions against DIN 3852-2 / ISO 1179. |
| Fields to fix | standards (note DIN 3852-2 superseded by DIN EN ISO 1179) |

---

<a id="iso-6149"></a>
## 7. ISO 6149 metric O-ring port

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
| M20x1.5 | 20 | – | – | 1.5 | – | – | For cartridge valves only (Parker Catalog 4300, Table R4) |
| M22x1.5 | 22 | – | – | 1.5 | – | – | – |
| M27x2 | 27 | – | – | 2 | – | – | – |
| M30x2 | 30 | – | – | 2 | – | – | – |
| M33x2 | 33 | – | – | 2 | – | – | – |
| M42x2 | 42 | – | – | 2 | – | – | – |
| M48x2 | 48 | – | – | 2 | – | – | – |
| M60x2 | 60 | – | – | 2 | – | – | – |

### Mates with

- **ISO 6149 metric O-ring port**: ISO 6149-2 or -3 stud end with its O-ring into an ISO 6149-1 port.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | DIN 3852-2 / ISO 1179 G-thread port | Caution | G-thread port with a flat face: different thread and seal. |
| 2 | ISO 9974 / DIN 3852-1 metric port | Critical | Same metric threads, but an ISO 9974 / DIN 3852-1 port seals on a flat face with a washer, edge or ring. An ISO 6149 O-ring stud does not seal there, and a flat-face stud does not seal in an ISO 6149 port. Look for the identification ring on the ISO 6149 port face. |
| 3 | SAE O-ring boss (ORB, SAE J1926) | Caution | Same sealing idea but inch threads. |
| 4 | Plain metric plug or bolt | Caution | Fits the thread but has no O-ring; it will not seal. |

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
- **ISO 6149-2 / ISO 6149-3** (ISO): Heavy-duty (S series) and light-duty (L series) stud ends
- **DIN 3852-3** (DIN): German counterpart named alongside ISO 6149 in Parker Catalog 4300

**Industries:** Industrial hydraulics, Mobile hydraulics, Hydraulic manifolds and valves  
**Regions:** Europe, Global hydraulics

### Sources

- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 16, 17, 49 — confirms: ISO 261 metric thread and diameters; O-ring compressed into the female taper
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, pp. R3, R6, Table R4 — confirms: Sizes M8x1 to M60x2 (M20x1.5 cartridge valves only; M38x2 is not in ISO 6149); S and L series stud ends; O-ring seal, thread holds
- ISO 6149-1/-2/-3 Connections for hydraulic fluid power and general use - Ports and stud ends with ISO 261 metric threads and O-ring sealing — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified M8x1 to M33x2 metric fine port sizes, 60° angle, and truncated cone O-ring sealing mechanism against ISO 6149-1/-2/-3. |
| Fields to fix | sources (add ISO 6149 edition) |

---

<a id="iso-9974"></a>
## 8. ISO 9974 / DIN 3852-1 metric port

<img src="../public/showcase/iso-9974.webp" alt="Render of ISO 9974 / DIN 3852-1 metric port" width="190" align="right">

**Hydraulic and instrument ports** · page: `/threads/iso-9974/` · data file: `threads/iso-9974.yaml` · data status: draft, last updated 2026-12-11

> Metric straight-thread port with a flat spot face; a washer, cutting edge or elastomer ring on the stud seals on the face. The thread only holds.

Also called: Metric flat-face port, DIN 3852 Form A/B/E metric, ISO 9974-1 port, Metric port with sealing ring

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Hand | Right-hand |
| Seals on | Gasket or ring under the shoulder, not the thread |
| Holding thread | ISO metric fine thread (ISO 261) |

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| M10x1 | 10 | – | – | 1 | – | – | – |
| M12x1.5 | 12 | – | – | 1.5 | – | – | – |
| M14x1.5 | 14 | – | – | 1.5 | – | – | – |
| M16x1.5 | 16 | – | – | 1.5 | – | – | – |
| M18x1.5 | 18 | – | – | 1.5 | – | – | – |
| M20x1.5 | 20 | – | – | 1.5 | – | – | – |
| M22x1.5 | 22 | – | – | 1.5 | – | – | – |
| M27x2 | 27 | – | – | 2 | – | – | – |
| M33x2 | 33 | – | – | 2 | – | – | – |
| M42x2 | 42 | – | – | 2 | – | – | – |
| M48x2 | 48 | – | – | 2 | – | – | – |

### Mates with

- **ISO 9974 / DIN 3852-1 metric port**: Stud end of the same form (A sealing washer, B cutting edge, E elastomer ring) into a port with a flat, square spot face.
- **24° cone fitting (DIN 2353 / ISO 8434-1)**: Common stud end on 24° cone fittings: the cone is the tube side, the ISO 9974 thread goes into the port.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | ISO 6149 metric O-ring port | Critical | Same metric threads, different seal. An ISO 6149 port has an O-ring cone and an identification ring on its face; a flat-face stud does not seal there, and an O-ring stud does not seal on a flat face. |
| 2 | DIN 3852-2 / ISO 1179 G-thread port | Caution | Same seal forms on G (BSPP) threads. Check the thread: metric 60° against Whitworth 55°. |
| 3 | NPT (National Pipe Taper) | Critical | Tapered pipe thread; it wedges in a parallel port and can crack it. |

### How it seals

- Form A: a sealing washer between a straight stud shoulder and the flat port face. Form B: a cutting edge on an angled stud shoulder is pressed into the face. Form E: an elastomer ring held in the stud shoulder. O-rings with a retaining ring and bonded seals are also sold for these ports.
- **Sealant:** No tape or paste on the threads; the face seal does the work. Lubricate the threads before assembly.
- **Check:** Which form the stud is (A, B or E) and that the port face suits it.
- **Check:** Port spot face flat, square, clean and large enough for the washer.
- **Check:** Torque from the fitting maker's table for that form and size; form B needs much more torque than form A (Parker Catalog 4300, Table R3).
- **Check:** Seal material suits the fluid and temperature.

### How to identify it

1. Measure OD and pitch with a metric (60°) pitch gauge; no taper along the thread.
2. Look at the port face: flat spot face only. An O-ring cone at the mouth and a raised ring on the face mean ISO 6149.
3. Check the stud shoulder: washer, sharp edge or rubber ring tells you the form.

### Cautions and notes

- The same stud sizes are made in light (L) and heavy (S) series for different tube sizes; the port thread alone does not tell you the tube size.

### Standards

- **ISO 9974-1 to -3** (ISO): Ports and stud ends with ISO 261 threads and elastomeric or metal-to-metal sealing
- **DIN 3852-1** (DIN): Stud ends with metric threads; replaced by DIN EN ISO 9974 for new designs, still the common name

**Industries:** Industrial hydraulics, Mobile hydraulics, Hydraulic manifolds and valves, Tractors and farm machinery  
**Regions:** Europe, India, Asia-Pacific

### Sources

- ISO 9974-1 to -3 Connections for general use and fluid power - Ports and stud ends with ISO 261 threads — edition not yet recorded
- DIN 3852-1 Stud ends and tapped holes with metric fine pitch thread — edition not yet recorded
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, pp. R3, R6, R10, Table R3 — confirms: Port sizes M10x1 to M48x2; seal forms A, B, E, retaining-ring O-ring and bonded seal; sealing on the spot face; troubleshooting
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 16, 17, 47, 48 — confirms: ISO 261 thread and diameters; type A gasket on a straight shoulder, type B metal gasket on an angled shoulder, against a flat face

### Review

| | |
|---|---|
| Decision | ☐ Approved &nbsp; ☐ Not approved &nbsp; ☒ Pending |
| Last approved |   |
| Reviewer |   |
| Comments |   |
| Fields to fix |   |

---

<a id="sae-orb"></a>
## 9. SAE O-ring boss (ORB, SAE J1926)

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
| -14 | – | 1.1875 | 12 | 2.117* | – | – | 1-3/16-12 UN |
| -16 | – | 1.3125 | 12 | 2.117* | – | – | 1-5/16-12 UN |
| -20 | – | 1.625 | 12 | 2.117* | – | – | 1-5/8-12 UN |
| -24 | – | 1.875 | 12 | 2.117* | – | – | 1-7/8-12 UN |
| -32 | – | 2.5 | 12 | 2.117* | – | – | 2-1/2-12 UN |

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
- **Check:** Torque from the fitting maker's table. Parker's values are for plated steel in steel ports; they advise the top of the range for stainless and about 35 % less for brass and aluminium (Catalog 4300, Table R1).

### How to identify it

1. Male end: look for the O-ring under the thread; straight thread, no taper.
2. Port: flat spot-face with a small chamfer at the thread start.

### Cautions and notes

- Adjustable ends: back the lock-nut off fully, screw in until the backup washer touches the port face, unscrew to line up (never more than one full turn), then hold the body and tighten the lock-nut. Check the O-ring is not pinched and the washer sits flat (Parker Catalog 4300, p. R4).
- Sizes and threads follow the dash number in sixteenths of an inch of tube OD; the same dash number on a JIC fitting uses the same thread, which is why a JIC male screws into an ORB port.

### Standards

- **SAE J1926-1 to -3** (SAE): Port (-1), heavy-duty stud end (-2), light-duty stud end (-3)
- **ISO 11926** (ISO): Ports and stud ends with UN threads and O-ring sealing

**Industries:** Mobile hydraulics, Industrial hydraulics, Hydraulic manifolds and valves, Power units  
**Regions:** North America, Global hydraulics

### Sources

- SAE J1926 Connections for General Use and Fluid Power - Ports and Stud Ends with ASME B1.1 Threads and O-Ring Sealing — edition not yet recorded
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 15, 16, 31 — confirms: UN/UNF thread (ASME B1.1); O-ring compressed into the female taper; SAE J1926 and ISO 11926; thread diameters
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, pp. R3 to R5, Table R1 — confirms: Dash size to thread for -2 to -32; how the O-ring seals and the thread only holds; adjustable and non-adjustable assembly steps
- ISO 11926 — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified dash sizes (-2 to -16), UN/UNF thread pairings (including -12 as 1-1/16-12 UN and -16 as 1-5/16-12 UN), and O-ring boss sealing against SAE J1926 / ISO 11926. |
| Fields to fix | sources (add SAE J1926 & ISO 11926 editions) |

---

<a id="jic-37-flare"></a>
## 10. JIC 37° flare (SAE J514)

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
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 15, 16, 30 — confirms: UN/UNF thread (ASME B1.1) and its diameters; male 37° cone seals against a gland or flared tube; SAE J514; seat gauges for 45, 37 and 30°
- ISO 8434-2 Metallic tube connections for fluid power - 37° flared connectors — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified dash sizes (-4 to -16), UN/UNF thread pairings, and 37° flare angle (74° included) against SAE J514 / ISO 8434-2. |
| Fields to fix | sources (add SAE J514 & ISO 8434-2 editions) |

---

<a id="jis-30-flare"></a>
## 11. JIS 30° flare (Japanese hydraulic)

<img src="../public/showcase/jis-30-flare.webp" alt="Render of JIS 30° flare (Japanese hydraulic)" width="190" align="right">

**Flare connections** · page: `/threads/jis-30-flare/` · data file: `threads/jis-30-flare.yaml` · data status: reviewed, last updated 2026-12-07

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

### Sizes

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

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | JIC 37° flare (SAE J514) | Critical | 37° vs 30° seat; different thread series. Seats do not seal. |
| 2 | DIN 3852-2 / ISO 1179 G-thread port | Caution | Same G thread, but a flat-face port; a 30° male seat does not seal on it. |
| 3 | BSPT (British Standard Pipe Taper) | Caution | Tapered thread; does not use the seat. |
| 4 | BSP 60° cone swivel | Caution | Same G thread and a cone seat of similar angle but made to a different standard (BS 5200). Check the seat with a gauge and do not assume the two seal together. |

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

- Japanese drawings use PF for parallel G threads and PT for tapered (R) threads; both are being renamed G and R / Rc (Parker Catalog 4300, p. U5).
- Swagelok lists two JIS 30° connections on G threads (a male 30° cone against a captured gland, and a 30° flare) and one on metric threads (p. 45).

### Standards

- **JIS B 8363** (JISC): Hydraulic hose fittings; cited by Swagelok MS-13-77 for the 30° seat on G and metric threads
- **JIS B 0202** (JISC): G (PF) parallel pipe thread

**Industries:** Construction machinery, Mobile hydraulics, Industrial hydraulics  
**Regions:** Japan, Japanese-origin machinery worldwide, India

### Sources

- JIS B 8363 Hydraulic hose fittings — edition not yet recorded
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 16, 36 to 38, 45 — confirms: G thread (ISO 228-1) and diameters; male 30° cone against a gland or flare; JIS B 8363; metric variant
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Appendix: Thread designations and standards for threads used in fluid connectors (Table U2), PDF version 13, 8/2026, pages U4 and U5, p. U5 — confirms: PF is JIS B 0202, interchangeable with BSPP

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | [Fixed and re-checked, approved 2026-12-07] G (PF) thread dimensions and 30° seat identification are right, but key facts / sealing text leaves ambiguity on whether 30° is half-angle or included angle. In JIS B 8363 (and Komatsu 30°), 30° is the seat angle measured from the centerline (60° included angle). Clarify this explicitly. |
| Fields to fix | key_facts.seat_angle; sealing.seat_angle_note (confirm 30° from centerline / 60° included) |

---

<a id="sae-45-flare"></a>
## 12. SAE 45° flare (SAE J512)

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
| 3 | SAE inverted flare (42° / 45°) | Critical | Also a 45° (or 42°) seat, but the male nut goes into the body and the flare is inverted. Seats and nuts are not interchangeable. |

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
- **SAE J513** (SAE): Refrigeration tube fittings

**Industries:** Refrigeration and HVAC, LPG and gas appliances, Automotive fuel and brake lines (some), Instrumentation (low pressure)  
**Regions:** Global, especially refrigeration and HVAC

### Sources

- SAE J512 Automotive Tube Fittings — edition not yet recorded
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 15, 16, 33 — confirms: UNF thread (ASME B1.1) and its diameters; male 45° cone seals against a gland or flared tube; SAE J512 and J513

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified dash sizes (-2 to -10), UNF thread pairings (including -6 as 5/8-18 UNF vs JIC -6 9/16-18), and 45° seat (90° included) against SAE J512. |
| Fields to fix | sources (add SAE J512 edition) |

---

<a id="sae-inverted-flare"></a>
## 13. SAE inverted flare (42° / 45°)

<img src="../public/showcase/sae-inverted-flare.webp" alt="Render of SAE inverted flare (42° / 45°)" width="190" align="right">

**Flare connections** · page: `/threads/sae-inverted-flare/` · data file: `threads/sae-inverted-flare.yaml` · data status: draft, last updated 2026-12-11

> Brake and fuel line connection where a male tube nut screws into the body and presses a double-flared tube onto a 42° or 45° seat. The UNF thread only clamps.

Also called: Inverted flare, Double flare brake fitting, SAE J512 inverted flare, 45° inverted flare

### Key facts

| Item | Value |
|---|---|
| Form | Parallel |
| Thread angle | 60° included |
| Hand | Right-hand |
| Seals on | Flare seat, not the thread |
| Holding thread | UNF and UNS straight threads (ASME B1.1) |
| Seat angle | 45° |

### Sizes ⚠

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| 1/8 in tube | – | 0.3125 | 28 | 0.907* | – | – | 5/16-28 |
| 3/16 in tube | – | 0.375 | 24 | 1.058* | – | – | 3/8-24 |
| 1/4 in tube | – | 0.4375 | 24 | 1.058* | – | – | 7/16-24 |
| 5/16 in tube | – | 0.5 | 20 | 1.270* | – | – | 1/2-20 |
| 3/8 in tube | – | 0.625 | 18 | 1.411* | – | – | 5/8-18 |
| 1/2 in tube | – | 0.75 | 18 | 1.411* | – | – | 3/4-18 |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **SAE inverted flare (42° / 45°)**: Male inverted-flare tube nut into a female body of the same thread, with a double-flared tube.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | SAE 45° flare (SAE J512) | Critical | Also 45°, but a standard flare uses a female nut on a male body. The parts are not interchangeable even where a thread looks close. |
| 2 | ISO bubble flare (M10x1) | Critical | European brake lines use a metric bubble flare; an M10x1 nut is close in size to 3/8-24 but a different pitch and seat. |

### How it seals

- The double-flared tube end is pressed by the male tube nut onto the seat inside the body.
- **Seat angle:** Swagelok MS-13-77 lists the male taper as 42° or 45°. Measure the seat with a flare gauge.
- **Sealant:** No sealant on the threads or flare.
- **Check:** Flare made as a double flare with the correct tool; single flares crack on brake lines.
- **Check:** Seat angle and thread pitch; metric brake fittings look similar.
- **Check:** Brake and fuel lines are safety-critical: follow the vehicle maker's parts and torque.

### How to identify it

1. The nut has a male thread and screws into the body (the opposite of a standard 45° flare).
2. Measure the nut thread OD and TPI; check the seat angle with a flare gauge.

### Standards

- **SAE J512** (SAE): Automotive tube fittings, including inverted flare

**Industries:** Automotive brake lines, Automotive fuel lines, Hydraulic brakes on machinery  
**Regions:** North America, Japan, US- and Japanese-origin vehicles

### Sources

- SAE J512 Automotive Tube Fittings — edition not yet recorded
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 15, 16, 35 — confirms: UNF thread (ASME B1.1); taper against flared tubing or an inverted flare seat; male taper 42 or 45°; SAE J512. The 5/16-28, 7/16-24 and 3/4-18 threads appear in its Unified table

**⚠ Flagged as not yet verified on the site:** `core.sizes`

### Review

| | |
|---|---|
| Decision | ☐ Approved &nbsp; ☐ Not approved &nbsp; ☒ Pending |
| Last approved |   |
| Reviewer |   |
| Comments |   |
| Fields to fix |   |

---

<a id="din-2353-24-cone"></a>
## 14. 24° cone fitting (DIN 2353 / ISO 8434-1)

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
| 4 | ISO 9974 / DIN 3852-1 metric port | Caution | Metric port thread on the other end of many 24° fittings; same thread sizes as some nuts but a flat-face seal, not a cone. |
| 5 | Plain metric nut or plug | Caution | Has the thread but not the cone; it will not seal. |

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
- The nut threads in the size table come from the owner's review; the published sources used so far list the L and S series and tube sizes but not the nut threads. Check the nut thread against ISO 8434-1 or the maker's catalogue.

### Standards

- **ISO 8434-1** (ISO): 24° cone connectors (cutting ring and O-ring cone variants)
- **DIN 2353** (DIN): Older German standard, still the common name; check current status
- **India:** No separate Indian standard; fittings are made and sold to DIN 2353 / ISO 8434-1

**Industries:** Industrial hydraulics, Mobile hydraulics, Machine tools, Construction machinery, Tractors  
**Regions:** Europe, India, Asia-Pacific, Global hydraulics

### Sources

- ISO 8434-1 Metallic tube connections for fluid power and general use - 24° cone connectors — edition not yet recorded
- DIN 2353 Compression fittings with cutting ring (verify status) — edition not yet recorded
- Parker Hannifin Corporation, Catalog 4300 Tube Fittings, Assembly and installation: Port end assembly, PDF version 13, 8/2026, pages R3 to R11, pp. R5, R6, Tables R2, R3 — confirms: L and S series and their tube sizes (L 6 to 42 mm, S 6 to 38 mm); the stud ends of 24° fittings use ISO 1179 or ISO 9974 port threads

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified Light (6L-28L) and Heavy (6S-25S) series tube ODs, metric fine nut threads, and 24° included cone angle (12° half-angle) against DIN 2353 / ISO 8434-1. |
| Fields to fix | standards.india_equivalent (confirm no separate IS; sold to DIN 2353 / ISO 8434-1) |

---

<a id="orfs"></a>
## 15. O-ring face seal (ORFS, SAE J1453)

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
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 15, 16, 34 — confirms: UN thread (ASME B1.1) and its diameters; O-ring compressed between the fitting faces; SAE J1453 and ISO 8434-3
- ISO 8434-3 — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | Verified dash sizes (-4 to -16), UN/UNF/UNS thread pairings (-4: 9/16-18, -6: 11/16-16, -8: 13/16-16, -10: 1-14 UNS, -12: 1-3/16-12, -16: 1-7/16-12), and face-seal O-ring groove mechanism against SAE J1453 / ISO 8434-3. |
| Fields to fix | sources (add SAE J1453 & ISO 8434-3 editions) |

---

<a id="en-837-gauge"></a>
## 16. EN 837 pressure gauge connection

<img src="../public/showcase/en-837-gauge.webp" alt="Render of EN 837 pressure gauge connection" width="190" align="right">

**Gauge connections** · page: `/threads/en-837-gauge/` · data file: `threads/en-837-gauge.yaml` · data status: reviewed, last updated 2026-12-07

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

### Sizes

| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |
|---|---|---|---|---|---|---|---|
| G1/4 B | 13.157 | – | 19 | 1.337* | – | – | – |
| G1/2 B | 20.955 | – | 14 | 1.814* | – | – | – |
| M12x1.5 | 12 | – | – | 1.5 | – | – | 60° thread |
| M20x1.5 | 20 | – | – | 1.5 | – | – | 60° thread |

\* Pitch calculated as 25.4 ÷ TPI.

### Mates with

- **EN 837 pressure gauge connection**: Gauge stem into a gauge port, gauge adapter or valve with the matching thread and a flat seal face.

### Do not mate with

| # | Thread | Severity | Reason |
|---|---|---|---|
| 1 | NPT (National Pipe Taper) | Critical | US gauges often use 1/4 or 1/2 NPT stems. 1/2 NPT and G1/2 share 14 TPI and start together, then leak. |
| 2 | BSPT (British Standard Pipe Taper) | Critical | Tapered R stem in a parallel gauge port wedges on the thread and bypasses the gasket seal. |
| 3 | DIN 3852-2 / ISO 1179 G-thread port | Caution | Same G thread on some sizes, but stud and seal geometry differ; check that the port face suits the gauge gasket. |

### How it seals

- A gasket is compressed between a spigot on the end of the gauge stem and a counterbore in the port (EN 837-1 and -3 type B, as described in Swagelok MS-13-77).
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
- Swagelok Company, Thread and End Connection Identification Guide, MS-13-77, Rev H, February 2025, pp. 16, 39, 46 — confirms: G (ISO 228-1) and metric (ISO 261) stem threads; gasket between male spigot and female counterbore; EN 837-1 and -3
- EN 837-3 Pressure gauges - Diaphragm and capsule pressure gauges — edition not yet recorded

### Review

| | |
|---|---|
| Decision | ☒ Approved &nbsp; ☐ Not approved &nbsp; ☐ Pending |
| Last approved | 2026-12-07 |
| Reviewer | Varun |
| Comments | [Fixed and re-checked, approved 2026-12-07] G1/4 B, G1/2 B, M12x1.5, and M20x1.5 sizes and stem-end gasket sealing match EN 837-1/-3, but Key Facts lists Thread angle as "55° included" unconditionally even though M12x1.5 and M20x1.5 are 60° ISO metric threads. |
| Fields to fix | key_facts.thread_angle (specify 55° for G threads, 60° for metric sizes) |

---

<a id="bs341-g5-8-outlet"></a>
## 17. 5/8 BSP cylinder valve outlet (BS 341)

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
| Reviewer | Varun |
| Comments | Verified G5/8 (22.911 mm major OD, 14 TPI, 55° Whitworth form), RH (non-flammable/oxidizing) vs LH (flammable) gas assignments, and bull-nose/nipple sealing against BS 341-3. Indian equivalent is IS 3224. |
| Fields to fix | standards.india_equivalent (confirm IS 3224) |

---

<a id="din-477-w21-8"></a>
## 18. W21.8 x 1/14 cylinder valve outlet (DIN 477)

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
| Reviewer | Varun |
| Comments | Verified W21.8 x 1/14 (21.8 mm major OD, 14 TPI, 55° Whitworth form), RH/LH gas group separation, and seat/gasket sealing against DIN 477-1. |
| Fields to fix | key_facts.crest_root (confirm Whitworth rounded form); sources (add DIN 477-1 edition) |

