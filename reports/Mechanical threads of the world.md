# Mechanical threads of the world

A reference report on screw threads: what types exist, which are used most, what each is for, how each fits and seals, how threads are made and checked, which industries use them, which ISO and national standards govern them, and who created each type, when and why. Compiled 11 December 2026 for ThreadAtlas.

## How to read this report

- **Scope.** Screw threads used in engineering and everyday products worldwide, with an India angle. Connections with no screw thread (gasket face seals, clamps, flanges, quick-connects, bayonets, push-fit) appear only in one line where a neighbour needs them.
- **Method and confidence.** Compiled from the standards themselves (numbers, titles and scope), classic engineering references (Machinery's Handbook, NBS Handbook H28, NASA RP-1228 Fastener Design Manual, Shigley) and history-of-technology works (Roe 1916, Rolt, Rybczynski). The planned live web research stopped at a usage limit, so this edition was written from those references without a fresh online check. Anything marked **⚠** is uncertain (a date, an attribution, an edition, a per-gas assignment or a value) and must be confirmed before it is published on the site. Standard numbers are given without edition years unless stable; always check the current edition.
- **No supplier guides** are used as sources (project rule). Company names appear only where a company created a thread form.
- **Units.** TPI = threads per inch; pitch in mm = 25.4 / TPI. Taper rates are on diameter (1:16 means the diameter changes 1 mm every 16 mm of length, i.e. 3/4 inch per foot).
- **Safety.** A wrong thread on a pressure, gas or oxygen system can leak, blow apart or start a fire. Values here are for orientation. Confirm with a thread pitch gauge, a caliper and the standard before buying or installing.

## Key findings

1. **There is no single list of "all threads".** Standards bodies define a few dozen thread *forms* (60° V, 55° Whitworth, trapezoidal, buttress, round), and industries layer well over a hundred named *connection threads* on top, each choosing a form, a size series and a way to seal. This report catalogues about 150 of them in ten families.
2. **Three ancestors explain most of the world's threads.** Joseph Whitworth's 55° rounded thread (Britain, 1841) led to BSW, BSF and the BSP pipe threads, and through BSP to ISO 7 and ISO 228, the Japanese, Chinese, Russian, Australian and Indian pipe threads, the 25E gas-cylinder taper and DIN 477 "W" outlets. William Sellers' 60° flat-crest thread (USA, 1864) led to the US Standard, SAE fine threads and the Unified inch thread (1948), and Robert Briggs' 60° taper (c. 1862) became NPT and the API oilfield threads. The metric 60° thread (Système International, Zurich 1898, then DIN) became ISO metric.
3. **Most used.** By value and by count of fasteners, **ISO metric coarse** is the world's dominant thread; Unified inch survives mainly in the USA and in aerospace. Pipe threads split the world between **NPT** (the Americas, plus oil, gas and instrumentation everywhere) and **BSP / ISO 7 / ISO 228** (UK, Europe, India, most of Asia, Africa, Oceania). By sheer count of threaded objects, the **28 mm PET bottle neck** (PCO 1810 / PCO 1881) is probably the most-made single thread design on Earth, with several hundred billion bottles a year ⚠ (estimate, see section 6).
4. **The dangerous look-alikes** are well known and avoidable: NPT vs BSPT (1/2" and 3/4" are both 14 TPI), BSPP vs BSPT, JIC 37° vs SAE 45° (same threads at four sizes), SAE O-ring boss vs JIC, ISO 6149 vs ISO 9974 / DIN 3852 (same metric thread, different seal), 24° cone L vs S series (shared threads at several sizes), M5 vs 10-32, M20 vs 3/4-10, BSW vs UNC (same TPI at all common sizes except 1/2"), and right-hand vs left-hand gas outlets.
5. **A threaded joint seals in one of three ways:** on the thread (taper interference plus sealant, or Dryseal metal-to-metal), by a separate seal the thread only clamps (O-ring, bonded washer, flare, cone, ferrule, gasket), or not at all (fasteners). Knowing which applies is half of identifying a thread.
6. **Manufacturing.** Almost all fastener threads are **rolled** (cold formed: stronger in fatigue, fast, no chips). Pipe threads are mostly **cut** (dies, chasers, lathes). Precision threads (gauges, ball screws, many aerospace parts) are **ground**. Plastic closures are **moulded**. CNC **thread milling** and **whirling** have grown since the 1980s.
7. **Standards.** ISO/TC 1 (screw threads) and ISO/TC 2 (fasteners) own the basic metric and inch thread standards; pipe, hydraulic, gas-cylinder, oilfield, electrical and medical threads sit with their own committees (ISO/TC 5, TC 131, TC 58, TC 67, IEC, ISO/TC 210). The USA keeps its own ASME B1 series, SAE and API standards. National bodies (DIN, BSI, JISC, SAC, Rosstandart, BIS) mostly adopt ISO.
8. **India** has been metric for fasteners since the 1960s (IS 4218 = ISO metric), uses the BSP family (IS 554 taper, IS 2643 parallel ⚠ verify editions) for water and general piping, NPT in oil, gas, process and instrumentation work built to American codes, DIN 24° cone and BSPP in hydraulics (JIC and ORFS on US-designed machines), and has its own standards for gas-cylinder valves (IS 3224) and threaded rebar couplers (IS 16172) ⚠.

## 1. Thread basics in ten minutes

A screw thread is a helical ridge wrapped around a cylinder (parallel thread) or a cone (taper thread). The male part carries an **external** thread, the female part an **internal** thread. Two threads mate only if they share form, pitch, diameter and hand; whether the joint then holds pressure depends on how it seals.

### 1.1 Terms

| Term | Meaning |
|---|---|
| Major diameter | The largest diameter of the thread (crest of a bolt, root of a nut). Used as the nominal size in metric and Unified threads. |
| Minor diameter | The smallest diameter (root of a bolt, crest of a nut). Governs bolt strength and tap drill size. |
| Pitch diameter | The diameter where groove and ridge are equally wide. The diameter that is gauged and that decides fit. |
| Pitch (P) | Distance from one crest to the next, in mm. Inch threads quote TPI instead (P = 25.4 / TPI mm). |
| Lead | Distance the screw advances in one turn. Lead = number of starts × pitch. |
| Starts | Number of separate helices. Most fasteners are single-start; lead screws, bottle necks and Luer locks often have two or more. |
| Flank angle | Included angle between the two flanks: 60° (ISO, Unified, NPT), 55° (Whitworth, BSP), 47.5° (BA), 80° (PG), 29° (Acme), 30° (trapezoidal), asymmetric (buttress). |
| Fundamental triangle (H) | Height of the sharp V the profile is cut from: H = 0.866025 P for 60°, H = 0.960491 P for 55°. |
| Crest and root | Top and bottom of the ridge. Flat (truncated) in ISO, Unified and NPT; rounded in Whitworth/BSP, UNR, UNJ, round threads. |
| Taper | Change of diameter along the axis. NPT, BSPT, API line pipe and 8-round: 1:16 on diameter. Gas-cylinder 25E: steeper ⚠. |
| Hand | Right-hand (tightens clockwise) is the default. Left-hand marks fuel-gas outlets, left bicycle pedals, some rotating shafts and one end of a turnbuckle. |
| Length of engagement | How much thread is in contact. Too little and the thread strips before the bolt breaks. |
| Tolerance class / fit | How much each diameter may vary. ISO: 6H nut with 6g bolt is the normal fit. Unified: 2B with 2A. Pipe threads: hand-tight engagement plus wrench make-up. |

### 1.2 Reading a thread designation

| Designation | Read as |
|---|---|
| M8 or M8x1.25-6g | ISO metric, 8 mm major diameter, 1.25 mm pitch (coarse, so often omitted), external tolerance class 6g. |
| M10x1-6H | ISO metric fine, 1 mm pitch, internal class 6H. |
| 1/4-20 UNC-2A | Unified coarse, 1/4 inch, 20 TPI, external class 2A. |
| 1/2-14 NPT | American taper pipe, 1/2 inch nominal pipe size, 14 TPI. |
| R 1/2, Rc 1/2, Rp 1/2 | ISO 7 / BSP: taper male, taper female, parallel female. |
| G 1/2 A | ISO 228 / BSPP parallel, external class A. |
| Tr40x7 | Metric trapezoidal, 40 mm diameter, 7 mm pitch. Tr40x14(P7) is two-start, lead 14. |
| 1-5 ACME-2G | Acme, 1 inch, 5 TPI, general-purpose class 2G. |
| 25E | Gas-cylinder valve inlet taper, nominal 25 mm, per ISO 11363-1. |
| W21.8x1/14 | Whitworth-form thread, 21.8 mm diameter, 14 TPI (DIN 477 outlets). |
| Pg 13.5 | Steel-conduit (Panzergewinde) thread, size 13.5. |
| E27 | Edison screw lamp base, 27 mm. |
| -8 (dash size) | Hydraulic tube size in sixteenths of an inch (-8 = 1/2 inch tube). |

### 1.3 Three ways a threaded joint seals

| Mechanism | How it works | Examples | Sealant? |
|---|---|---|---|
| On the thread | Taper male wedges into taper (or parallel) female; sealant fills the spiral gap at crests and roots | NPT, BSPT (R/Rc/Rp), API line pipe and 8-round | Yes (PTFE tape, paste, anaerobic) |
| On the thread, dry | Crests and roots crush together (controlled interference) | NPTF Dryseal, ANPT | Optional |
| By a separate seal | The thread only clamps; the seal is an O-ring, bonded washer, metal flare, cone, ferrule or gasket | JIC, SAE 45°, 24° cone, ORFS, SAE ORB, ISO 6149, ISO 1179, G threads, gas-cylinder outlets, EN 837 gauges | No (sealant on these threads can stop the real seal from seating) |
| No seal | The thread carries load only | Bolts, screws, lead screws | No (thread locker is not a sealant) |

### 1.4 Fit classes in one paragraph

ISO metric tolerances (ISO 965) combine a **grade** (3 to 9, smaller is tighter) and a **position** (e, f, g, h for bolts; G, H for nuts). "g" leaves a small gap for plating; "h" has none. 6H/6g is the normal general-purpose fit; 4H5H/4h tight; 7H/8g loose. Unified threads (ASME B1.1) use classes 1A/1B (loose, easy assembly), 2A/2B (general, the default; 2A includes a plating allowance) and 3A/3B (tight, aerospace and precision). Pipe threads have no fit class in the same sense: the standard fixes the **hand-tight engagement** (ASME B1.20.1 "L1", about 4 to 5 turns on small sizes ⚠) and the **wrench make-up** (about 1.5 to 3 more turns ⚠), checked with ring and plug gauges to plus or minus one turn.

## 2. A short history: who created threads and why

### 2.1 Timeline

| Date | Who and where | What | Why it mattered |
|---|---|---|---|
| c. 400 BC | Archytas of Tarentum (Greek, southern Italy) | Credited by later writers with inventing the screw ⚠ (tradition, not evidence) | First named claim |
| 3rd c. BC | Archimedes of Syracuse | The water screw for lifting water ⚠ (a similar device may predate him in Assyria; disputed) | Helix as a working machine |
| 1st c. AD | Hero of Alexandria | Describes screw presses and a device for cutting internal threads (in *Mechanica*) | First known tap-like tool |
| 1st c. AD | Roman farmers (described by Pliny) | Wooden screw presses for olives and grapes | Screws as force multipliers |
| c. 1450 | Johannes Gutenberg, Mainz | Printing press driven by a wooden screw adapted from wine and paper presses | Screws in industry |
| 15th–16th c. | European armourers, clock and gun makers | Small metal screws filed by hand; each nut matched its own screw | Metal fasteners, no interchangeability |
| c. 1500 | Leonardo da Vinci | Sketches of screw-cutting machines with change gears ⚠ (not known to have been built) | Concept of a lead screw |
| 1568–1578 | Jacques Besson, France | Screw-cutting lathe design, published in *Theatrum instrumentorum* (1578) | Mechanised thread cutting |
| 1760 | Job and William Wyatt, Staffordshire | Patent for a machine to make wood screws | Mass-produced screws |
| 1770s | Jesse Ramsden, London | Screw-cutting lathe to make accurate screws for dividing engines | Precision threads for instruments |
| c. 1797–1800 | Henry Maudslay, London | All-metal screw-cutting lathe with an accurate lead screw and change gears | Repeatable, accurate threads; the basis of every later standard |
| 1841 | Joseph Whitworth, Manchester | Paper "A Uniform System of Screw Threads" to the Institution of Civil Engineers: 55°, rounded crest and root, fixed pitch per diameter | First national standard thread (BSW) |
| 1858 ⚠ | Royal Microscopical Society, London | "Society screw" for microscope objectives (0.8 inch, 36 TPI, Whitworth form) | Interchangeable objectives worldwide |
| c. 1862; paper 1882; adopted 1886 | Robert Briggs, Philadelphia | American taper pipe thread: 60°, 1:16 taper; adopted by US pipe makers and ASME in 1886 | Became NPT and the API line pipe thread |
| 1864 | William Sellers, Philadelphia | Paper to the Franklin Institute: 60° thread with flat crest and root | Cheaper to make and gauge; became the US Standard thread |
| 1868 | US Navy | Adopts the Sellers thread | Start of US national adoption |
| 1873 | Christopher M. Spencer, Hartford | Automatic screw machine | Cheap screws in volume |
| 1870s | Leopold Löwenherz, Berlin | Metric thread with 53°8' angle for fine mechanics | First German metric attempt |
| 1876 | Marc Thury, Geneva | 47.5° thread series for watch and instrument screws | Basis of the BA thread |
| 1880–81 ⚠ | Thomas Edison, Menlo Park | Screw lamp base | Edison screw, still the world's main lamp base |
| 1884 | British Association for the Advancement of Science | Adopts Thury's series as the BA thread | British instrument standard |
| 1891 | August Schrader, New York | Tyre valve with a threaded body and removable core | Schrader valve, still universal on cars |
| 1898 | International congress, Zurich | Système International (SI) metric thread, 60° | First international metric thread |
| 1901 | Engineering Standards Committee (later BSI), London | First national standards body | British Standard threads (BSF c. 1908; BSP standardised in the early 1900s ⚠) |
| 1904–05 | Great Baltimore Fire; National Fire Protection Association | Visiting fire crews could not couple their hoses; a national hose thread was adopted in 1905 | NST/NH fire hose thread |
| 1905 | William Taylor (Taylor, Taylor & Hobson), Leicester | Patent on limit (GO / NO-GO) gauges | Interchangeability by gauging |
| 1905 | Society of Automotive Engineers founded, USA | SAE fine thread series (c. 1911) | Fine threads for cars; later UNF |
| 1917 | DIN (as NADI) founded, Berlin | DIN 13 metric thread and DIN 11 Whitworth in the 1920s ⚠ | Metric threads in Germany |
| 1918 | US National Screw Thread Commission; American Engineering Standards Committee (later ASA, ANSI) | Wartime thread standardisation | Lineage of NBS Handbook H28 |
| 1919 | American Petroleum Institute | Oilfield thread standards in the 1920s ⚠ | API threads |
| 1930s | Ermeto, Germany ⚠ | 24° cone cutting-ring tube fitting | Became DIN 2353, now ISO 8434-1 |
| late 1930s ⚠ | Aircraft Screw Products Co., USA ⚠ | Wire thread insert (Heli-Coil) | Strong threads in aluminium engine parts |
| 1939–45 | US and British forces | Incompatible US and British threads hamper shared equipment; AN (Army-Navy) aircraft fittings with 37° flare | Pressure to unify |
| 1947 | ISO founded, Geneva | ISO/TC 1 Screw threads | International thread standards |
| 18 Nov 1948 | USA, UK and Canada (Declaration of Accord, Washington) | Unified inch thread (UNC, UNF), published as ASA B1.1-1949 | One inch thread for the Allies |
| 1950s–60s | ISO | ISO metric threads (ISO R68, R261, R262) and ISO pipe threads (ISO R7, R228) ⚠ years | Global metric and pipe standards |
| 1956–1962 | India | Standards of Weights and Measures Act (1956), metric changeover from 1958 ⚠ | Indian engineering goes metric |
| 1965 | United Kingdom | Government backs metrication; Metrication Board 1969–1980 | BSW, BSF and later UNC/UNF give way to metric |
| 1965 ⚠ | Vallourec, France | First premium (gas-tight) oilfield connection (VAM) | Gas-tight casing threads |
| 1975 | USA | Metric Conversion Act (voluntary) | US carmakers adopt metric fasteners; general US use stays inch |
| 1980s ⚠ | US hydraulics industry | O-ring face seal fittings (SAE J1453) | Leak-free high-pressure hydraulics |
| 2000s ⚠ | Beverage industry (ISBT, ICBA) | Lighter PCO 1881 bottle neck | Less PET per bottle |
| 2016–2021 | ISO/TC 210 | ISO 80369 small-bore connectors replace ISO 594 Luer standards | Stop tube misconnections in hospitals |
| July 2024 | European Union | Tethered caps on drinks bottles (Directive (EU) 2019/904) | New neck and cap designs |

### 2.2 The people and their reasons

**Henry Maudslay (1771–1831)** built the first practical all-metal screw-cutting lathe around 1800. A carriage driven by an accurate lead screw through change gears let a lathe copy a pitch exactly. Before him, every workshop had its own screws and a nut fitted only its own bolt. Maudslay's pupils (Whitworth, Clement, Nasmyth, Roberts) spread the method across Britain.

**Joseph Whitworth (1803–1887)** collected screws from many British workshops and in 1841 proposed one system: a 55° flank angle, crest and root rounded to one sixth of the depth, and a fixed number of threads per inch for each diameter (20 TPI at 1/4 inch, 12 at 1/2 inch, 8 at 1 inch). The 55° angle and the pitches were essentially an average of good existing practice, chosen to be strong and to suit hand-cut and chased threads. The railways and the Admiralty adopted it, and British Standard Whitworth (BSW) became the world's first national thread standard. Whitworth's form was later applied to gas and water pipe, giving the British Standard Pipe (BSP) threads that most of the world still uses.

**William Sellers (1824–1905)**, a Philadelphia machine-tool builder, presented "On a System of Screw Threads and Nuts" to the Franklin Institute in 1864. He kept Whitworth's idea of a fixed series but chose a 60° angle with **flat** crests and roots (one eighth of the pitch). His reasons were practical: a 60° flat-topped form is easier to cut with a single-point tool, easier to measure and gauge, and does not need the skilled rounding the Whitworth form needs. The Franklin Institute recommended it, the US Navy adopted it in 1868 and the railways followed; it became the **US Standard (USS)** thread. SAE added a fine series for automobiles about 1911. The 60° angle of today's Unified and ISO metric threads comes from Sellers.

**Robert Briggs (1822–1882)**, superintendent at the Pascal Iron Works in Philadelphia, worked out the American taper pipe thread around 1862: a 60° thread on a 1 in 16 taper, with a defined number of full threads and a fixed hand-tight engagement for each pipe size. His paper was read posthumously to the Institution of Civil Engineers in London in 1882, and US manufacturers and ASME adopted the "Briggs standard" in 1886. It became the American Standard Pipe Thread and is today's **NPT** (ASME B1.20.1); the API line pipe and round oilfield threads use the same basic taper.

**Metric threads.** Continental instrument makers needed small metric screws: Löwenherz in Berlin (1870s, 53°8') and Thury in Geneva (1876, 47.5°, adopted in Britain in 1884 as the **BA** series). In 1898 an international congress in Zurich agreed the **Système International (SI)** thread: 60° like Sellers, metric diameters and pitches. Germany built its DIN 13 and DIN 14 metric series from it after DIN was founded in 1917. After the Second World War, ISO reconciled the European metric variants into the **ISO metric** thread, deliberately sharing the 60° basic profile with the Unified thread.

**Unified.** In both world wars, British and American equipment could not share nuts and bolts (British Whitworth 55° against American 60°). On **18 November 1948** the USA, the UK and Canada signed a Declaration of Accord in Washington creating the **Unified** inch thread: the American 60° form with rounded roots allowed, and largely the American pitches. It became ASA B1.1-1949 and the British adopted it for new designs. Within twenty years Britain (1965) and most of the Commonwealth decided to go metric instead, leaving Unified mainly to the USA.

**Why 55° against 60°.** Whitworth's 55° and rounded crests gave a deep, robust thread that suited hand-finished work; Sellers' 60° with flats was easier to produce and inspect by machine. The 60° form won for fasteners (Unified, ISO), while 55° survives in pipe threads (BSP and its descendants), gas-cylinder threads and optical threads because those systems were frozen before metrication. The 1:16 pipe taper is Briggs' choice and was shared by the British pipe thread.

**Gauging made standards real.** William Taylor's 1905 limit-gauge principle (a GO gauge checks the whole form, a NO-GO gauge checks one dimension) and the wartime work of the US National Screw Thread Commission (1918 onwards) turned drawings into interchangeable parts. NBS Handbook H28, first issued from the Commission's reports, remained the US thread reference until the ASME B1 standards replaced it ⚠.

## 3. The catalogue: general-purpose fastener threads

Fastener threads carry load only; they never seal. The whole world now uses the same 60° basic profile (ISO metric and Unified share it), so most mistakes are pitch and diameter near-matches, not angle.

| Thread (example) | Geometry | Standards | Origin and why | Uses, regions, status |
|---|---|---|---|---|
| ISO metric coarse (M8, M8x1.25-6g) | 60° symmetrical V; flat crest; flat or rounded root; pitch 0.25 mm (M1) to 6 mm (M64) | ISO 68-1 (basic profile), ISO 261 (general plan), ISO 262 (selected sizes), ISO 724 (basic dimensions), ISO 965-1 to -5 (tolerances); DIN 13; JIS B 0205; GB/T 193, 196, 197; GOST 24705, 16093; ASME B1.13M; India IS 4218 (parts) | From the 1898 SI thread and German DIN metric series; ISO recommendations from the late 1950s ⚠ merged the European variants and kept the 60° profile shared with Unified | The world's default fastener thread outside the USA: automotive (including US-built cars), machinery, construction, rail, electronics, consumer goods. Universal in India. Current. |
| ISO metric fine (M10x1.25, M12x1.5, M16x1.5) | Same profile, smaller pitch for each diameter | Same as coarse | Larger stress area and minor diameter, finer adjustment, less self-loosening, suits thin walls | Automotive (wheel studs, drain plugs, sensors, spark plugs), hydraulic ports and tube nuts, instruments, bearing locknuts (ISO 2982-2 / DIN 981). Current. |
| Metric constant pitch (M30x1.5, M52x2) | One pitch over a range of diameters | ISO 261 | Practical for large, thin-walled parts | Fittings, cylinder glands, locknuts, optics. Current. |
| UNC (1/4-20 UNC-2A) | 60° Unified form; flat crest; rounded root allowed; #0 to 4 inch | ASME B1.1; ISO 263 and ISO 725 (ISO inch); BS 1768 (withdrawn ⚠) | Unified by the 1948 Declaration of Accord from the US Standard (Sellers 1864) to end Allied wartime mismatches | US general engineering, construction, US-designed machinery worldwide; legacy in UK and Canada. Current in the USA. |
| UNF (1/4-28 UNF) | Finer pitch per diameter | ASME B1.1 | From the SAE fine series (c. 1911) for automobiles and aircraft | US aerospace, instruments, older US cars, hydraulic fitting nuts (JIC, ORB). Current. |
| UNEF (1/4-32 UNEF) | Extra fine | ASME B1.1 | Thin-walled tubes and bushings | Aerospace, instruments, RF connectors (F-type 3/8-32). Current. |
| UN constant pitch (8-UN, 12-UN, 16-UN) | 4, 6, 8, 12, 16, 20, 28, 32 TPI series across many diameters | ASME B1.1 | 8-UN keeps large studs from having very coarse pitches | Pressure-vessel and flange studs over 1 inch (ASME B16.5 bolting uses 8-UN), large hydraulic nuts (12-UN). Current. |
| UNS (special) | Any non-standard diameter–pitch pair in Unified form | ASME B1.1 | Special products | Microphone stands (5/8-27), tyre valves, instruments. Current. |
| UNR | External Unified thread with a mandatory rounded root | ASME B1.1 | Better fatigue life; mates with normal UN internal threads | Most rolled US bolts are in fact UNR. Current. |
| UNJ (1/4-28 UNJF-3A) | 60°; large mandatory root radius (0.150P to 0.180P) and larger minor diameter on the bolt; nut minor diameter enlarged to clear it | ASME B1.15; SAE AS8879 | Developed in the 1950s ⚠ for aircraft: a rounded root lowers stress concentration and raises fatigue strength | US and most international aerospace. A UNJ bolt will not enter a standard UN nut (root clash); a UN bolt fits a UNJ nut. Current. |
| MJ (MJ6x1-4h6h) | Metric version of the J-profile | ISO 5855-1, -2, -3 | Metric aerospace | European aerospace programmes. Current. |
| BSW (1/4 BSW, 20 TPI) | 55°; crest and root rounded; depth 0.640P | BS 84 (withdrawn ⚠) | Whitworth, 1841; first national standard thread | Legacy British machinery, vehicles and motorcycles; European 3/8" microphone-stand and tripod threads. Legacy. |
| BSF (1/4 BSF, 26 TPI) | 55°; finer pitches | BS 84 (withdrawn ⚠) | Engineering Standards Committee, c. 1908, for motor and bicycle trades | Pre-1970 British vehicles. Legacy. |
| BA (0BA = 6.0 mm x 1.0 mm) | 47.5°; rounded; 0BA to 25BA; pitch of n-BA = 0.9^n mm | BS 93 | Thury (Geneva, 1876), adopted by the British Association in 1884 | Legacy British instruments, electrical and telecom gear, model engineering. Legacy. |
| ISO miniature (S0.3 to S1.4) and UNM | 60°, truncated for tiny sizes | ISO 1501; ASME B1.10M (UNM) | Watches and instruments | Watches, eyewear, micro-mechanics. Current. |
| SI thread (1898), Löwenherz (53°8'), old French metric | 60° (SI) | Historic | Early metric attempts | Antique instruments and machines only. Obsolete. |
| Tapping screw ST (ST4.2) | Widely spaced, coarse, pointed (C) or flat (F) end | ISO 1478; ASME B18.6.4 (types A, AB, B and others) | Forms its own mating thread in sheet metal and plastics, no tapping step | Sheet metal, appliances, car bodies, electronics enclosures. Current. |
| Wood and chipboard screws (4x40) | Sharp, deep thread; often twin-start; gimlet point | National and EN 14592 (timber connections); DIN 7998 (wood screws, withdrawn ⚠) | Machine-made from the Wyatt machine (1760); the gimlet point is a 19th-century US development ⚠ | Furniture, joinery, construction. Current. |
| Thread-forming (trilobular) machine screws | Metric or Unified profile on a three-lobed blank; rolls a thread into a plain hole | DIN 7500 (metric); ASME and ISO equivalents ⚠ | Developed in the USA in the 1950s–60s ⚠ to remove the tapping step and resist loosening | Automotive, appliances, electronics. Current. |
| Thread-forming screws for plastics | Wide-spaced 30° to 35° flank threads ⚠ (often proprietary) | Mostly proprietary; DIN 7500 not suitable | Less hoop stress in plastic bosses | Plastic housings. Current. |
| Wire thread insert (M8 STI) | Diamond-section coil of wire; hole tapped to a special oversize (STI) so the insert's bore is the normal thread | ASME B18.29.1 (inch), DIN 8140 (metric), NASM 33537 / NAS 1130 aerospace ⚠ | Developed in the USA in the late 1930s ⚠ for aircraft engines (strong threads in aluminium, spark-plug holes) | Repair and reinforcement in aluminium, magnesium and plastics; aerospace and automotive. Current. |
| Key-locking inserts | Solid threaded bush locked by keys | Aerospace and industry standards ⚠ | Heavy-duty repair | Aerospace, defence. Current. |

### 3.1 Fit, strength and look-alikes

- **Normal fits.** ISO 6H/6g, Unified 2B/2A. Zinc-plated bolts use the "g" or "2A" allowance; thick hot-dip galvanising needs oversize-tapped nuts ⚠.
- **Tensile stress area** (the area used for bolt strength): metric As = π/4 (d − 0.9382 P)²; inch As = 0.7854 (D − 0.9743 / n)², with D in inches and n in TPI.
- **Strength grades** belong to the fastener, not the thread: ISO 898-1 property classes 4.6, 8.8, 10.9, 12.9 (IS 1367-3 in India), nuts to ISO 898-2; SAE J429 grades 2, 5, 8; ASTM F3125 (structural bolts, formerly A325 and A490).
- **Engagement.** A standard steel nut is about 0.8d tall, sized so the bolt breaks before the threads strip. Tapped holes in softer metals need more: roughly 1.5d in cast iron and 2d in aluminium ⚠ (rules of thumb; check by calculation).
- **Stainless steel galls** (threads cold-weld). Use anti-seize, mixed grades or coatings, and tighten slowly.
- **Left-hand threads** appear where rotation would loosen a right-hand thread (grinder spindles, left bicycle pedals, some fan and saw arbors) or to make a turnbuckle.

**Metric–inch near matches (all 60°, so they "nearly fit"):**

| Metric | Inch look-alike | Diameter (mm) | Pitch (mm) | Verdict |
|---|---|---|---|---|
| M2x0.4 | 2-56 UNC | 2.00 vs 2.18 | 0.40 vs 0.454 | Starts, then binds |
| M3x0.5 | 4-40 UNC | 3.00 vs 2.84 | 0.50 vs 0.635 | Different |
| M4x0.7 | 8-36 UNF | 4.00 vs 4.17 | 0.70 vs 0.706 | Pitch almost equal; 8-36 jams in M4 |
| M5x0.8 | 10-32 UNF | 5.00 vs 4.83 | 0.80 vs 0.794 | A 10-32 screw runs loosely into an M5 nut: weak, do not mix |
| M6x1 | 1/4-20 UNC | 6.00 vs 6.35 | 1.00 vs 1.27 | Will not engage |
| M8x1.25 | 5/16-18 UNC | 8.00 vs 7.94 | 1.25 vs 1.41 | Cross-threads |
| M10x1.5 | 3/8-16 UNC | 10.0 vs 9.53 | 1.50 vs 1.59 | Starts, then binds |
| M12x1.75 | 1/2-13 UNC | 12.0 vs 12.7 | 1.75 vs 1.95 | Different |
| M20x2.5 | 3/4-10 UNC | 20.0 vs 19.05 | 2.50 vs 2.54 | Can run together loosely for several turns: dangerous |
| M24x3 | 1-8 UNC | 24.0 vs 25.4 | 3.00 vs 3.18 | Different |

**Whitworth against Unified.** BSW and UNC share the same TPI at 1/4 (20), 5/16 (18), 3/8 (16), 7/16 (14), 5/8 (11), 3/4 (10) and 1 inch (8); only 1/2 inch differs (BSW 12, UNC 13). The 55° and 60° flanks touch only partly, so a mixed pair holds in an emergency but must not be used in a stressed joint. BSF and UNF differ at almost every size (1/4: 26 against 28 TPI).

## 4. The catalogue: pipe and hose threads

Pipe threads are sized by **nominal pipe size**, which is not any measured diameter of the thread (a 1/2 inch pipe thread is about 21 mm across). Taper pipe threads seal on the thread with a sealant; parallel pipe threads need a separate seal.

| Thread (example) | Geometry | Standards | Origin and why | Uses, regions, status |
|---|---|---|---|---|
| NPT (1/2-14 NPT) | 60°, flat crest and root; taper 1:16; 1/16 to 24 inch | ASME B1.20.1 (no ISO equivalent; ISO 7 is the 55° form) | Robert Briggs (Philadelphia, c. 1862); adopted by US makers and ASME in 1886 | The Americas; oil, gas, chemical and instrumentation worldwide (including India and the Gulf); US-built equipment. Seals with sealant. Current. |
| NPTF Dryseal (1/8-27 NPTF) | 60°; crest and root truncation controlled so the flanks and crests crush into a dry seal; taper 1:16 | ASME B1.20.3; gauging ASME B1.20.5 ⚠ | US automotive and aircraft practice (1930s–40s ⚠) where sealant could contaminate fuel and hydraulic systems | Fuel and hydraulic fittings, sensors (1/8-27 NPTF is common on US engines). Mates with NPT, but the dry-seal guarantee is lost. Current. |
| PTF-SAE SHORT, PTF-SPL SHORT, PTF-SPL EXTRA SHORT | Dryseal taper with fewer threads | ASME B1.20.3 | Thin parts where full length does not fit | Automotive. Niche. |
| NPSF and NPSI | Dryseal straight (parallel) internal threads | ASME B1.20.3 | A parallel female that a taper Dryseal male can seal into, in soft or ductile parts | Niche. |
| NPSC (straight coupling) | 60° parallel at NPT dimensions | ASME B1.20.1 | Couplings: parallel female plus taper male sealed with sealant | US pipe couplings. Current. |
| NPSM (mechanical) | 60° parallel, free fit | ASME B1.20.1 | Mechanical joints where a gasket or a 30° seat seals | Swivel hose ends, valves, US shower heads ⚠. Current. |
| NPSL (locknut) | 60° parallel, loosest fit | ASME B1.20.1 | Locknuts on taper pipe | Niche. |
| NPSH (hose coupling) | 60° parallel | ASME B1.20.7 | Hose couplings sealed by a washer | Industrial hose. Current. |
| ANPT (aeronautical) | NPT form with tighter tolerances and gauging | SAE AS71051 (formerly MIL-P-7105) | Aircraft | Aerospace. Current. |
| NPTR (railing) | Taper, shortened | ASME B1.20.1 | Railing joints | Niche. |
| GHT, garden hose (3/4-11.5 NH) | 60° parallel; 11.5 TPI; about 1.06 inch (26.9 mm) outside | ASME B1.20.7 | US garden hose; washer seals | USA and Canada garden hoses, hose bibs, washing-machine hoses. Not NPT (3/4 NPT is 14 TPI). Current. |
| NST / NH fire hose (2 1/2-7.5 NH) | 60° parallel, coarse: 1 1/2 inch 9 TPI, 2 1/2 inch 7.5 TPI, 4 1/2 inch 4 TPI ⚠ | NFPA 1963 | After the 1904 Great Baltimore Fire, where crews from other cities could not couple to hydrants, NFPA adopted a national thread in 1905 | US fire service (many cities kept local threads for decades). Current. |
| BSPT / ISO 7: R (taper male), Rc (taper female), Rp (parallel female) (R 1/2, Rc 1/2, Rp 1/2) | 55° Whitworth, rounded crest and root; R and Rc taper 1:16; Rp parallel | ISO 7-1 (dimensions), ISO 7-2 (gauging); EN 10226-1 (R with Rp), -2 (R with Rc), -3 (gauging); BS 21 (withdrawn); DIN 2999 (withdrawn); JIS B 0203 (PT, PS); GB/T 7306.1 and .2; GOST 6211; AS 1722.1; India IS 554 | Whitworth's 55° form applied to iron gas and water pipe in the 19th century; standardised as BSP in Britain in the early 1900s ⚠ and internationally as ISO R7 ⚠ (1950s) | UK, Europe, India, Japan, China, Australia, Africa, Middle East water and gas services; general plumbing, compressed air, valves. Seals on the thread with sealant. Current. |
| BSPP / ISO 228: G (G 1/2 A, G 1/2 B, G 1/2) | 55° parallel; external tolerance class A (tighter) or B; one internal class | ISO 228-1 (dimensions), ISO 228-2 (gauging); BS EN ISO 228-1 (BS 2779 withdrawn ⚠); DIN EN ISO 228-1 (DIN 259 withdrawn); JIS B 0202 (PF, G); GB/T 7307; GOST 6357; AS 1722.2; India IS 2643 ⚠ verify part and edition | Same Whitworth origin, for joints sealed by something other than the thread | Hydraulic ports (ISO 1179), pressure gauges (EN 837), valves, water meters, taps, shower hoses (G 1/2), appliances. Current. |
| JIS PT / PS / PF | Identical in form and size to R / Rp / G | JIS B 0203, JIS B 0202 | Japan's adoption of the ISO pipe threads | Japan and Korea; Japanese machines (JIS 30° hydraulic fittings use PF). Current. |
| 60° taper pipe in China (NPT-equivalent) | 60° 1:16 taper | GB/T 12716 ⚠ | For export and oil, gas | China. Current. |
| Metric taper (M10x1 keg) | 60° metric, taper 1:16 | DIN 158-1 | Small plugs and grease nipples in metric machinery | Germany and Europe. Current. |
| Metric parallel pipe-type (M14x1.5 to M48x2 ⚠) | ISO metric fine, parallel | ISO 261 / 965; hydraulic ports ISO 9974, ISO 6149 | Metric hydraulic and gas components | Hydraulics, gas meters, burners. Current. |
| Grease fittings | 1/4-28 SAE-LT (taper), M6x1, M8x1, M10x1 (taper per DIN 158), 1/8 NPT, R 1/8 | SAE J534 ⚠; DIN 71412 | The hydraulic grease nipple (Zerk, USA, 1920s ⚠) | Machinery worldwide. Current. |
| AS 1722, GOST 6211 / 6357 | BSP-equivalent 55° | AS 1722.1 / .2; GOST 6211 / 6357 | National adoptions | Australia and New Zealand; Russia and CIS. Current. |
| Plastic pipe threads | NPT on PVC Schedule 80; BSP on PVC, CPVC and PP-R adaptors (PP-R uses brass inserts) | ASTM D2464 (PVC 80 threaded fittings) ⚠ | Threading plastic weakens it; cutting a thread in thin plastic pipe is not allowed | Chemical and water lines; India uses BSP-threaded CPVC/UPVC adaptors. Current. |

### 4.1 NPT against BSP, size by size

Both families share the 1:16 taper and many diameters, which is why they get mixed. The angle differs (60° against 55°) and so does the pitch at most sizes.

| Nominal size | NPT TPI | BSP TPI | NPT pipe OD (mm) | BSP major diameter at gauge plane (mm) | Risk |
|---|---|---|---|---|---|
| 1/8 | 27 | 28 | 10.29 | 9.73 | Engages 1–2 turns, leaks |
| 1/4 | 18 | 19 | 13.72 | 13.16 | Engages briefly, leaks |
| 3/8 | 18 | 19 | 17.15 | 16.66 | Engages briefly, leaks |
| 1/2 | 14 | 14 | 21.34 | 20.96 | Same TPI: screws in several turns, seals badly |
| 3/4 | 14 | 14 | 26.67 | 26.44 | Same TPI: screws in several turns, seals badly |
| 1 | 11.5 | 11 | 33.40 | 33.25 | Engages a few turns, leaks |
| 1 1/4 | 11.5 | 11 | 42.16 | 41.91 | As above |
| 1 1/2 | 11.5 | 11 | 48.26 | 47.80 | As above |
| 2 | 11.5 | 11 | 60.33 | 59.61 | As above |
| 2 1/2 | 8 | 11 | 73.03 | 75.18 | Will not engage |
| 3 | 8 | 11 | 88.90 | 87.88 | Will not engage |
| 4 | 8 | 11 | 114.30 | 113.03 | Will not engage |

NPT outside diameters are the standard pipe ODs; BSP diameters are the ISO 7 / ISO 228 major diameters. ⚠ Confirm against the standards before publishing.

### 4.2 How pipe threads seal and fit

- **Taper into taper** (NPT into NPT, R into Rc): seals by wedging. Use PTFE tape (two to three wraps clockwise seen from the pipe end, first thread left bare) or a paste or anaerobic sealant rated for the fluid. Hand-tight engagement, then about 1.5 to 3 turns with a wrench on small sizes ⚠. Over-tightening splits female castings.
- **Taper male into parallel female** (R into Rp): allowed by ISO 7-1 and EN 10226-1, sealed with sealant. Common in European and Indian plumbing fittings.
- **Parallel into parallel** (G into G, NPSM): the thread never seals; use a gasket, bonded washer, O-ring or a seat. Do not rely on tape.
- **Dryseal** (NPTF): seals by crushing the crests; sealant optional.
- **Approvals.** Potable water: sealants listed to NSF/ANSI 61 (USA) or WRAS (UK). Gas: EN 751 (Europe). Oxygen: oxygen-compatible sealant only, never petroleum dope.
- **Codes.** Piping codes restrict threaded joints: ASME B31.3 limits them in severe cyclic or highly toxic service and commonly to small bore (often 2 inch and below in company specifications) ⚠, sometimes requiring seal welding. Fuel-gas codes (NFPA 54 and 58 in the USA) set sealant and size rules.
- **Do not mate:** NPT with BSPT; BSPT (R) with BSPP (G) female; NPSM swivels with NPT ports unless the seat is designed for it; GHT with NPT; NPT with NPTF where a dry seal is required; JIS PF hydraulic fittings with BSPT.

## 5. The catalogue: hydraulic, pneumatic and instrument connections

In these connections **the thread only holds the joint**; a flare, cone, ferrule, O-ring or bonded washer makes the seal. Most use ordinary UN/UNF, metric fine or BSPP threads, so the thread alone does not identify the fitting: the seat angle and sealing face do. Hydraulic sizes are often given as **dash sizes** (tube OD in sixteenths of an inch).

| Connection (example) | Thread and seal | Standards | Origin and why | Uses, regions, pressure, status |
|---|---|---|---|---|
| JIC 37° flare (-8: 3/4-16 UNF) | UN/UNF nut; metal-to-metal seal on a 37° cone against a flared tube or swivel | SAE J514; ISO 8434-2 | From the US Army-Navy (AN) aircraft fittings of WWII; adopted for industrial hydraulics by the Joint Industry Conference (JIC) of US machine-tool and car makers in the 1940s–50s ⚠ | The most common hydraulic tube and hose end in North America and on US-designed machines worldwide. Pressure falls with size (about 5,000 psi small to 1,000 psi large ⚠). Current. |
| AN 37° flare (AN-8) | Same angle and threads as JIC, tighter thread class (3A/3B) and aerospace materials | AN, MS and SAE AS standards ⚠ | WWII Army-Navy aircraft standards | Aerospace and motorsport. Physically mates with JIC but is not certified to mix. Current and legacy. |
| SAE 45° flare (1/4 tube: 7/16-20 UNF) | UNF nut; 45° flare on soft copper or steel tube | SAE J512 (automotive), SAE J513 (refrigeration) | Early 20th-century automotive and refrigeration practice for soft tube | Refrigeration and air conditioning, gas appliances, low-pressure automotive lines. Current. |
| SAE 45° inverted (double) flare (3/8-24 UNF) | Male tube nut screws into the port; double-flared tube | SAE J512 | Brake lines (US and Japanese cars) | Brakes, fuel and transmission cooler lines. Current. |
| ISO / DIN bubble flare (M10x1, M12x1) | Metric fine nut; ISO "bubble" (form F) flare | ISO 4038; DIN 74234 ⚠ | European brake practice | European and Asian vehicle brakes. Current. |
| JIS 30° flare | BSPP (JIS PF) or metric thread; 30° seat ⚠ (geometry varies by maker) | JIS B 8363 ⚠ | Japanese construction-machinery makers (Komatsu-type metric and BSP versions) | Japanese and Korean excavators and loaders worldwide. Current. |
| 24° cone, bite type (12L: M18x1.5; 10S: M18x1.5) | Metric fine nut; a cutting or progressive ring bites into steel tube in a 24° cone; light (L), extra-light (LL) and heavy (S) series | ISO 8434-1 (DIN 2353 withdrawn ⚠); DIN 3861 (cone) | Ermeto, Germany, 1930s ⚠; a fitting that seals on plain steel tube without flaring | Europe, India, China and global mobile and industrial hydraulics. L series about 250–500 bar, S series up to 630–800 bar by size ⚠. Current. |
| 24° cone with O-ring (DKO type) | O-ring set in the 24° cone of a swivel nut | ISO 8434-1 (and -4 for weld nipples ⚠) | Leak-free swivel hose ends | Hose ends in DIN systems. Current. |
| O-ring face seal (ORFS) (-8: 13/16-16 UN) | UN nut; flat face with an O-ring in a groove | SAE J1453; ISO 8434-3 | Introduced in the USA in the 1980s ⚠ to stop leaks at high pressure and vibration | Mobile hydraulics, heavy equipment; up to about 6,000 psi (414 bar) in small sizes ⚠. Current. |
| SAE straight-thread O-ring boss (ORB) port (-8: 3/4-16 UNF) | UNF parallel port; O-ring squeezed into a chamfer under a spot face | SAE J1926-1 to -3; ISO 11926-1 to -3; aerospace AS5202 (MS33649 and MS16142 older) | Replaced taper (NPTF) ports from the 1950s–60s ⚠, which cracked castings and leaked under vibration | North American hydraulic pumps, valves, cylinders. Current. |
| ISO 6149 metric O-ring port (M18x1.5) | Metric fine parallel port; O-ring in a chamfer; the port face carries a raised identification ring, the stud end a groove | ISO 6149-1 to -3 | Metric counterpart of SAE ORB; the marking prevents confusion with ISO 9974 ports | Preferred ISO port for new designs; widespread in Europe and global OEMs. Current. |
| ISO 1179 / DIN 3852-2 BSPP port (G 1/2) | G parallel port; seal by bonded washer, elastomer sealing ring (form E) or metal cutting edge (form B) | ISO 1179-1 to -4; DIN 3852-2 | European hydraulic practice | Europe, UK, India, Asia. Current. |
| ISO 9974 / DIN 3852-1 metric port (M18x1.5) | Metric parallel port, same seal options as ISO 1179 | ISO 9974-1 to -3; DIN 3852-1 | European hydraulic practice | Europe, India. Same thread as ISO 6149 but a different seal. Current. |
| NPTF hydraulic ports | Dryseal taper | ASME B1.20.3 | Older practice | Discouraged: crack castings, leak under vibration. Legacy. |
| Banjo fitting (M10x1, M12x1.5, M14x1.5, 1/8 BSP) | Hollow bolt with a cross hole; two copper or bonded washers seal | DIN 7642 ⚠ and national | Compact 90° take-off | Brakes, fuel, diesel injection, hydraulics. Current. |
| Pressure gauge connections (G 1/2 B, G 1/4 B, M20x1.5; 1/4 NPT, 1/2 NPT) | G parallel with sealing washer (or metric), or NPT taper | EN 837-1 (Europe); ASME B40.100 (USA) | Standard gauge stems | Gauges worldwide; Indian plants use both G and NPT by project origin. Current. |
| Instrument compression fittings (1/4 inch, 6 mm, 12 mm tube) | Nut thread (UNF, UN or metric) drives one or two ferrules that swage onto the tube; body ends NPT, BSP or metric | Performance testing ASTM F1387; no single dimensional standard for the double-ferrule type ⚠ | The double-ferrule fitting was developed in the USA in 1947 ⚠ | Process instrumentation, analysers, laboratories, semiconductor utilities. Current. |
| High-pressure cone-and-thread (1/4 inch HP: 9/16-18 UNF gland) | Gland nut drives a 60° cone on the tube into a 59° seat; a collar on a left-hand thread on the tube end holds it ⚠ | No international dimensional standard ⚠ (industry practice since the 1940s–50s) | Chemical and high-pressure research equipment | 20,000 psi (medium pressure) to 60,000 psi (high pressure); waterjet to about 90,000–100,000 psi ⚠. Current. |
| DISS medical gas (oxygen, air, nitrous oxide, vacuum) | Threaded bodies with diameter-indexed bores so each gas fits only its own outlet | CGA V-5 | US medical-gas safety (1950s ⚠) | Hospital wall outlets and equipment. Current. |
| Analytical (HPLC) ports (10-32 UNF coned; 1/4-28 UNF flat-bottom; M6x1) | Ferrule in a coned or flat-bottom port | Industry convention ⚠ | Chromatography | Laboratories. Current. |

### 5.1 Look-alikes in fluid power

**JIC 37° and SAE 45° share threads at most small sizes:**

| Tube OD | JIC 37° thread | SAE 45° thread | Same thread? |
|---|---|---|---|
| 1/4 (-4) | 7/16-20 | 7/16-20 | Yes: screws together, seats do not match, leaks |
| 5/16 (-5) | 1/2-20 | 1/2-20 | Yes |
| 3/8 (-6) | 9/16-18 | 5/8-18 | No |
| 1/2 (-8) | 3/4-16 | 3/4-16 | Yes |
| 5/8 (-10) | 7/8-14 | 7/8-14 | Yes |

- **SAE ORB against JIC:** the same UNF thread (-8 is 3/4-16 on both). A JIC 37° male will screw into an ORB port but has no O-ring and will leak.
- **ISO 6149 against ISO 9974 / DIN 3852-1:** identical metric threads, different seals. Check for the raised ring on the port face (ISO 6149).
- **24° cone L against S series:** the S series uses a smaller tube for the same thread at several sizes, for example M14x1.5 (8L and 6S), M16x1.5 (10L and 8S), M18x1.5 (12L and 10S), M22x1.5 (15L and 14S) ⚠. The nut screws on but the tube and cone do not match.
- **BSPP hose ends:** a 60° cone (British "BSP" hose), a 30° JIS seat and a flat face with O-ring all use the same G thread.
- **Never put PTFE tape or sealant on O-ring, flare or cone fittings.** The seal is not on the thread; debris from tape can jam valves.

## 6. The catalogue: power transmission and motion threads

These threads move loads (lead screws, jacks, valve stems, presses) rather than clamp them. They need low friction, strength and wear take-up, so their forms are trapezoidal, square, buttress or round instead of a sharp V.

| Thread (example) | Geometry | Standards | Origin and why | Uses, status |
|---|---|---|---|---|
| Square | 0° flanks; depth about 0.5P | No current ISO standard | The oldest power thread (presses, vises); highest efficiency but hard to cut, cannot use split nuts, no wear take-up | Legacy jacks and vises. Largely replaced. |
| Modified square | Square with 10° included angle | Machinery's Handbook practice | Easier to cut than pure square | Rare. |
| Acme (1-5 ACME-2G) | 29°; flat crest and root; depth 0.5P; general-purpose classes 2G to 5G, centralising classes 2C to 6C | ASME B1.5 | Introduced in the USA about 1894–95 ⚠ (no single inventor reliably credited); easier to cut, tap and die than square, works with split nuts, wear can be taken up | US lead screws, valve stems, vises, jacks, clamps, lathe lead screws. Current (US). |
| Stub Acme (1/2-20 Stub Acme) | 29°; depth 0.3P | ASME B1.8 | Shallow thread for thin walls and heat-treated parts | Niche. Current. |
| 60° stub | 60°; shallow | ASME B1.8 | Shallow thread | Niche. |
| Metric trapezoidal (Tr40x7; Tr8x8 (P2) four-start) | 30°; flat crest and root; clearance at crest and root | ISO 2901 (profile), 2902 (plan), 2903 (tolerances), 2904 (dimensions); DIN 103; JIS B 0216; GB/T 5796; GOST 9484; India IS 7008 | Germany, DIN 103 (1920s ⚠); ISO series from the 1970s ⚠ | Lead screws, valve spindles, presses, linear actuators, 3D printers (Tr8x8), scaffold and formwork jacks worldwide. Current. |
| Buttress (ANSI 7°/45°; DIN 513 3°/30°) | Asymmetric: near-vertical load flank, sloped back flank | ASME B1.9; DIN 513 (metric saw-tooth); DIN 2781 (presses); BS 1657 ⚠ | Gives square-thread efficiency on the load flank with V-thread strength; developed for gun breeches and heavy presses ⚠ | Presses, vises, artillery breech blocks, plastic closures (modified), oilfield buttress casing (section 7). Current. |
| Round / knuckle (Rd 40x1/6) | 30° flanks with large crest and root radii; no sharp edges | DIN 405 (Rd); DIN 20400 (heavy round thread, mining ⚠); DIN 15403 (crane hooks) ⚠ | Tolerates dirt, damage and rough handling; easy to clean; can be rolled into sheet metal | Fire-hose couplings in Germany, dairy unions (DIN 11851), rail couplings, lab glass (GL, section 8.3), Edison lamp bases. Current. |
| Ball screw (40x10, ground C3) | Gothic-arch ball track; recirculating balls; efficiency above 90 % | ISO 3408-1 to -5; JIS B 1192 | Patented independently in 1898 by H. M. Stevenson and D. Glenn ⚠; first mass use in automotive steering (recirculating-ball steering gears, 1940s ⚠); in NC machine tools from the 1950s | CNC machines, robots, aerospace actuators, electric steering and brakes. Not self-locking. Current. |
| Planetary roller screw | Threaded rollers between a threaded shaft and nut | No ISO dimensional standard ⚠ | Patented by Carl Bruno Strandgren (Sweden) in the 1950s ⚠ | Heavy electromechanical actuators, presses, aerospace, defence. Current. |
| Worm (module 2 worm) | Flank forms ZA (Archimedean), ZN, ZI (involute), ZK | ISO 10828; DIN 3975; AGMA standards ⚠ | Gear engineering | Gearboxes, conveyor drives, steering boxes, tuning keys. Current. |

### 6.1 Power-screw essentials

- **Lead and starts.** Lead = starts × pitch. A Tr8x8 (P2) has four starts of 2 mm pitch and moves 8 mm per turn.
- **Efficiency and self-locking.** Approximate efficiency η = tan λ / tan(λ + φ), where λ is the lead angle and φ the friction angle (tan φ ≈ μ / cos(half the thread angle)). A screw is self-locking when φ exceeds λ. Single-start Acme and trapezoidal screws with bronze nuts (μ ≈ 0.1–0.15) usually hold their load; multi-start screws and ball screws do not and need a brake.
- **Backlash** is taken up with split or spring-loaded nuts, or preloaded ball nuts.
- **Nuts:** bronze or cast iron for load; acetal or PTFE-filled polymers for quiet, light-duty actuators.
- **Do not mix Acme (29°) and trapezoidal (30°):** a 1 inch 5 TPI Acme (pitch 5.08 mm) and a Tr25x5 look alike but will not run freely together.
- **Making them:** rolled lead screws are cheap with modest lead accuracy; whirled or milled screws suit long lengths; ground screws give the highest accuracy (ball-screw grades C0 to C5 are ground; C7 and C10 are often rolled ⚠).

## 7. The catalogue: oil and gas, drilling, mining and construction threads

These threads join steel tube that may be kilometres long, carry huge axial loads and hold gas at high pressure. Most follow the **American Petroleum Institute** (API, founded 1919) and the matching ISO standards.

| Thread (example) | Geometry | Standards | Origin and why | Uses |
|---|---|---|---|---|
| API line pipe (2-11.5 LP) | 60°, NPT-like, taper 1:16 | API Spec 5B; ISO 10422 | API standardised Briggs-style pipe threads for the oilfield in the 1920s ⚠ | Line pipe, wellhead outlets, low-pressure connections. Current. |
| API round casing threads, short and long (STC, LTC; 9 5/8 LTC) | 60° with rounded crest and root, 8 TPI, taper 1:16 | API Spec 5B and 5CT; ISO 10422, ISO 11960 | Early API casing standards, 1920s–30s ⚠ | Casing worldwide. The spiral gap at crest and root is a leak path that thread compound must fill; limited gas-tightness. Current. |
| API tubing threads, non-upset and external-upset (2 7/8 EUE 8rd) | Round form, 10 TPI (small NUE) or 8 TPI; EUE has thickened (upset) ends so the threaded joint is as strong as the pipe | API Spec 5B | Production tubing | Very common production tubing. Current. |
| API buttress casing (BTC, BC) | Modified buttress, 5 TPI, taper 1:16 for sizes up to 13 3/8 inch and 1:12 for 16 inch and up ⚠ | API Spec 5B | Higher joint strength, close to the pipe body, for deep wells (1950s ⚠) | Casing worldwide. Not gas-tight without special compound or seal rings. Current. |
| API extreme-line (XL) | Integral joint with metal-to-metal seal and torque shoulder | API Spec 5B (later removed ⚠) | Early gas-tight integral joint | Largely replaced by premium connections. Legacy. |
| Rotary shouldered connections (NC50, 4 1/2 IF, 6 5/8 REG, FH) | V-form threads (V-0.038R, V-0.040, V-0.050) at 4 or 5 TPI on steep tapers (2 or 3 inch per foot ⚠); seal and load on the shoulder faces | API Spec 7-2; ISO 10424-2; drill pipe API Spec 5DP | Tool joints of the 1920s–50s; numbered connections (NC) introduced to rationalise the REG, IF and FH families ⚠ (NC38 shares the 3 1/2 IF thread) | Drill pipe, drill collars, bits, bottom-hole assemblies, water wells, geothermal. Universal in drilling. Current. |
| Premium connections | Proprietary; metal-to-metal seal, torque shoulder, often hooked or negative load flanks | Qualified to ISO 13679 / API RP 5C5 | First widely used gas-tight premium connection (VAM) introduced in France in 1965 ⚠ | High pressure and temperature wells, gas wells, offshore, carbon storage. Current. |
| Sucker rod (7/8 rod pin) | Rolled parallel thread, 10 TPI ⚠ | API Spec 11B | Rod pumping | Beam-pumped oil wells. Current. |
| Russian casing and tubing (round and trapezoidal; OTTM, OTTG ⚠) | Russian forms, some interchangeable with API | GOST 632, GOST 633; tool joints GOST 28487 ⚠ | Soviet standards | Russia and CIS. Current. |
| Rock-drill rope threads (R32, R38) | Rounded, coarse, left-hand | ISO 10208 ⚠ | Robust under percussion; coupling stays tight under rotation | Top-hammer drilling in tunnelling, quarrying, mining. Current. |
| T-threads (T38, T45, T51) and GT60 | Trapezoidal-type, left-hand | Maker conventions; ISO ⚠ | Easier to uncouple than rope threads | Bench and production drilling. Current. |
| Down-the-hole hammers | Usually API REG pins | API Spec 7-2 | Shared with oilfield practice | Water wells, quarries. Current. |
| Diamond core rods (BQ, NQ, HQ, PQ wireline) | Flush-joint trapezoidal threads, often tapered; the Q series began as one maker's wireline system (1950s ⚠) and became a de-facto standard | DCDMA sizes; ISO 3551 / ISO 10097 ⚠ | Wireline coring brings the core up without pulling the rods | Mineral exploration worldwide. Current. |
| Threaded rebar couplers (parallel or taper) | Parallel: bar end enlarged or rib-peeled, then thread rolled; taper: thread cut on the bar end | ISO 15835-1 to -3; India IS 16172; ASTM A1034; ACI 318 (Type 1 and Type 2) | Mechanical splices replace lapped bars where steel is congested or bars are long (1970s–80s ⚠) | High-rise, bridges, metro and nuclear structures; widely used in Indian metro and high-rise work. Current. |
| Hot-rolled thread bars | Coarse thread ribs rolled onto the bar during hot rolling, so any cut length is threaded | Proprietary systems with national approvals ⚠ | Germany, 1960s ⚠ | Ground anchors, soil nails, formwork tie rods, post-tensioning, rock bolts. Current. |

### 7.1 How oilfield threads seal and are controlled

- **Thread compound ("dope")** to API RP 5A3 / ISO 13678 fills the helical clearance of round and buttress threads and prevents galling.
- **Make-up** is controlled by position (the triangle stamp on buttress casing) or by torque, recorded with torque-turn charts on critical strings.
- **Galling** is prevented with phosphate coatings, copper or zinc plating and controlled make-up speed.
- **Gauging:** API working gauges are checked against reference masters traceable to API grand masters ⚠; threaders are licensed under the API Monogram programme.
- **Do not mate:** LTC with STC is possible (same form) but changes the joint rating; 8-round with buttress never; API tubing NUE and EUE are different threads; premium connections only with their own brand and type.

## 8. The catalogue: special-purpose threads

Special threads usually exist for **safety by incompatibility**: a connection is made deliberately different so the wrong gas, voltage or fluid cannot be connected.

### 8.1 Gas cylinders and gas equipment

| Thread (example) | Geometry | Standards | Origin and why | Uses, regions |
|---|---|---|---|---|
| 25E and 17E valve inlet taper | 55° Whitworth form, 14 TPI; steep taper (3 in 25 on diameter ⚠); 25E about 25.8 mm and 17E about 17.4 mm at the large end ⚠ | ISO 11363-1 (threads), ISO 11363-2 (gauges); India IS 3224 ⚠ | European practice from the early 20th century ⚠; the steep taper lets the valve seal and lock by wedging (with PTFE tape) | Industrial and medical cylinders in Europe, India, Asia, Africa. Current. |
| NGT (3/4-14 NGT) and NGS | 60° American gas taper (close to NPT, tighter tolerances) ⚠ | CGA V-7 ⚠ | US cylinder practice | North American cylinders. Current. |
| Parallel cylinder neck threads (M25x2, M18x1.5) | ISO metric parallel with an O-ring seal | ISO 15245-1 and -2; EN 144-1 (breathing apparatus valves) | Parallel threads avoid splitting composite or aluminium necks that a taper would wedge | Breathing apparatus, scuba (M25x2 in Europe), CNG and hydrogen vehicle cylinders. Current. |
| CGA valve outlets (CGA 540 oxygen) | Each gas family has its own diameter, pitch, hand and nipple: for example CGA 540 oxygen 0.903-14 right-hand internal; CGA 580 inert gases 0.965-14 right-hand internal; CGA 350 hydrogen and many flammables 0.825-14 left-hand; CGA 320 carbon dioxide; CGA 346 medical air; CGA 510 acetylene and propane (POL) 0.885-14 left-hand ⚠ verify each | CGA V-1 (ANSI/CGA) | Compressed Gas Association (USA, founded 1913) system, to stop wrong-gas connections | USA, Canada, much of the Americas. Current. |
| BS 341 outlets (5/8 BSP) | Whitworth 5/8 BSP family; right-hand for oxygen and inert gases, left-hand for fuel gases | BS 341-1 and -3 | British system | UK and former Commonwealth; some Indian cylinders ⚠. Current. |
| DIN 477-1 outlets (W21.8x1/14) | Whitworth-form threads with metric diameters ("W") and 14 TPI, plus G sizes; hand and diameter coded by gas ⚠ verify per-gas mapping | DIN 477-1 | German system (1920s–30s ⚠) | Germany, much of Europe and the Middle East. Current. |
| Other national outlet systems | NF E29-650 (France), UNI 11144 (Italy ⚠), JIS B 8246 (Japan), AS 2473 (Australia), IS 3224 (India), GB 15383 (China ⚠); ISO 5145 gives an international framework | As listed | Each country's legacy safety system | National. Current. |
| Scuba DIN valve (G 5/8, 200 and 300 bar) | G 5/8 parallel; O-ring on the regulator face; the 300 bar version is longer so a 200 bar regulator cannot be fitted | EN 144-3 ⚠ | German diving practice | Diving worldwide (alongside the yoke or A-clamp, which is not threaded). Current. |
| LPG POL (CGA 510) and ACME QCC Type 1 | POL: 0.885-14 left-hand with a brass nose; QCC: 1 5/16-5 Acme on the valve outside with a plastic hand nut | CGA V-1; ANSI Z21.81 | POL is named after the Prest-O-Lite company (early 1900s ⚠); QCC (1990s ⚠) added hand-tight connection, excess-flow and thermal shut-off | US barbecue and leisure cylinders. Current. |
| Indian domestic LPG | Valve screwed into the cylinder; the regulator clips on and is not threaded ⚠ | IS 8737 (valves) ⚠; IS 3224 | Bureau of Indian Standards and PESO approval | India. Current. |
| Camping gas cartridge (EN 417) | 7/16-28 UNEF (Lindal valve) | EN 417 | Screw-on cartridges for stoves | Worldwide outdoor stoves. Current. |
| 1 lb disposable propane | 1-20 UNEF ⚠ | US DOT and CGA ⚠ | US camping appliances | USA and Canada. Current. |
| Welding and cutting hose fittings | Right-hand for oxygen, left-hand with a groove on the nut for fuel gases: G 1/4 and G 3/8 (EN 560), 9/16-18 UNF "B" size and others (CGA E-1) ⚠ | EN 560 (ISO 3253); CGA E-1 | Colour plus hand coding against fires and explosions | Gas welding worldwide. Current. |

**Why left-hand for fuel gases:** a fitting that only turns the "wrong" way, often with a notch on the nut, cannot be connected to an oxygen or air line by habit. **Per-gas assignments must be confirmed against the current CGA, BS, DIN or IS standard before publishing.**

### 8.2 Electrical and electronic

| Thread (example) | Geometry | Standards | Origin and why | Uses |
|---|---|---|---|---|
| PG conduit and gland (Pg 13.5) | 80° flank angle, shallow, rounded; sizes Pg 7 to Pg 48 | DIN 40430 (withdrawn ⚠) | German steel armoured conduit ("Panzerrohr") of the early 1900s ⚠; the flat 80° form suits thin-walled tube | Cable glands and enclosures in Europe; replaced by metric since about 2000; still on older equipment. Legacy. |
| Metric conduit and cable-gland threads (M20x1.5) | ISO metric fine, 1.5 mm pitch | EN 60423 (conduit sizes), EN 62444 (cable glands) | European harmonisation | Europe, India, most of the world. Current. |
| NPT conduit (1/2 trade size) | NPT | UL 6 (rigid metal conduit), ANSI C80.1; US National Electrical Code | US rigid conduit from the early 1900s | USA, Canada; explosion-proof (hazardous area) equipment worldwide often has NPT entries. Current. |
| British conduit | Metric (M20x1.5 for 20 mm) under BS 4568; older inch "ET" conduit threads under BS 31 ⚠ | BS 4568, BS 31 | | UK. Current and legacy. |
| Edison screw lamp bases (E27, E26, E14, E12, E39/E40, E10) | Rolled round (knuckle-like) thread formed in the thin metal shell | IEC 60061-1; ANSI C81.61 | Thomas Edison's company, about 1880–81 ⚠; the screw gives a firm contact and easy replacement; the shell is wired to neutral so the exposed thread is not live | E27 in Europe, Asia and India (230 V); E26 in the Americas and Japan (120 V); E14 and E12 small lamps; E39/E40 street and high-bay. B22 bayonet (UK, India) is not threaded. Current. |
| D-system screw fuses (Diazed E16, E27, E33; Neozed) | Edison-type threads | IEC 60269-3 ⚠ | Germany, early 1900s ⚠ | Europe, older Indian installations. Legacy to current. |
| RF connector coupling threads | F-type 3/8-32 UNEF; N-type 5/8-24 UNEF; SMA 1/4-36 UNS; TNC 7/16-28 UNEF; 7/16 DIN M29x1.5; 4.3-10 M20x1 ⚠ | IEC 61169 series; MIL-STD-348 | N-type 1940s (Bell Labs ⚠); SMA 1960s ⚠ | TV, telecom, RF test. Current. |
| Circular sensor connectors (M8x1, M12x1, 7/8-16 UN) | Knurled coupling nut | IEC 61076-2-101 (M12), IEC 61076-2-104 (M8) | Industrial automation, 1980s ⚠ | Sensors and fieldbus worldwide. Current. |

### 8.3 Vehicles, tyres and bicycles

| Thread | Details | Standards | Notes |
|---|---|---|---|
| Spark plugs | M14x1.25 (most cars), M12x1.25, M10x1, M18x1.5 (older, taper seat), 7/8-18 (old aviation and marine) | ISO 28741 ⚠ | Seat (gasket or taper) and reach (length) must also match. |
| Oxygen (lambda) sensors | M18x1.5 | Industry practice | Near universal. |
| Glow plugs | M8x1, M10x1, M12x1.25 ⚠ | Industry practice | Diesel engines. |
| Wheel studs and nuts | M12x1.5, M12x1.25, M14x1.5, M14x1.25, 1/2-20 UNF, 9/16-18 UNF | Vehicle-maker standards | The seat (60° cone, radius or flat with washer) must match the wheel as well as the thread. |
| Spin-on oil filters | 3/4-16 UNF, M20x1.5, M22x1.5, 13/16-16 UN | Industry practice | |
| Oil drain plugs | M12x1.5, M14x1.5, M16x1.5, 1/2-20 UNF | Industry practice | |
| Tyre valves | Schrader (cars, most bicycles in India and the Americas): outer cap thread about 0.305 inch × 32 TPI ⚠; Presta (road bicycles): slimmer body with a captive nut ⚠; Dunlop/Woods (Europe, Asia, older Indian bicycles) | ISO 4570 (tyre valve threads) ⚠; ETRTO and TRA | Schrader: August Schrader, New York, 1891. Presta: France, 1890s ⚠. Dunlop/Woods: 1890s ⚠. |
| Bicycle bottom brackets | BSA (ISO) 1.370 × 24 TPI with left-hand drive side; Italian 36 × 24 TPI, both sides right-hand; French and Swiss M35x1; modern T47 (M47x1) | ISO 6695 ⚠ | Drive side left-hand so pedalling does not unscrew it (precession). |
| Bicycle pedals | 9/16-20 (adult cranks), 1/2-20 (one-piece cranks); left pedal left-hand | ISO 4210 series ⚠ | Rolling contact "precesses" a right-hand thread loose on the left side, so it is left-hand. |
| British Standard Cycle (BSC, CEI) | 60°, 26 TPI for most diameters | BS 811 ⚠ | Cycle Engineers' Institute, about 1902 ⚠. Legacy British bicycles and motorcycles. |
| Headsets and freewheels | 1 × 24 TPI headsets; 1.375 × 24 TPI freewheels (ISO/English), French M35x1 | Legacy | Replaced by threadless headsets and cassettes. |

### 8.4 Optics, photography, laboratory and medical

| Thread | Details | Standards | Origin and why | Uses |
|---|---|---|---|---|
| Tripod screws | 1/4-20 UNC (cameras), 3/8-16 UNC (heads and large cameras) | ISO 1222 | 19th-century British cameras used 1/4 and 3/8 inch Whitworth; UNC has the same TPI, so the change to 60° went unnoticed ⚠ | Every camera, light stand accessory and phone mount. |
| Leica thread mount (M39 LTM) | 39 mm × 26 TPI (pitch 0.977 mm), Whitworth form ⚠ | Maker standard | Leica, 1930 ⚠ | Rangefinder lenses. Not the same as M39x1 enlarger lenses (1.0 mm pitch). |
| M42 screw mount | M42x1 | De facto | Zeiss Ikon Contax S, 1949 ⚠ | 1950s–70s SLRs (Praktica, Pentax), adapters. |
| T-mount (T2) | M42x0.75 | De facto | Tamron, 1957 ⚠ | Telescopes, adapters. Not M42x1. |
| C-mount and CS-mount | 1-32 UN; flange 17.526 mm (C) or 12.526 mm (CS) | De facto | 16 mm cine cameras, 1920s–30s ⚠ | Machine vision, CCTV, microscope cameras. |
| S-mount | M12x0.5 | De facto | Board cameras | Small cameras. |
| Lens filters | M30.5x0.5, M37 to M82 and larger x0.75 | De facto | | Photography. |
| Microscope objective (RMS) | 0.800 inch × 36 TPI, Whitworth form | Royal Microscopical Society (1858 ⚠); ISO 8038 ⚠ | Interchangeable objectives | Microscopes; modern infinity systems also use M25x0.75 and M32x0.75. |
| Telescope accessories | 1.25 inch filter M28.5x0.6; 2 inch filter M48x0.75; SCT 2-24; T-thread M42x0.75 | De facto | | Astronomy. |
| Laboratory GL threads (GL45) | Round thread for glass bottles and tubes, GL14 to GL45 and larger | DIN 168-1 | German lab glass practice (GL45 bottles from the 1970s ⚠) | Lab bottles worldwide. |
| Vials and lab tubes | GPI/SPI-style finishes (8-425, 13-425, 24-400) | GPI / SPI ⚠ | | Sample vials. |
| Luer lock | 6 % Luer taper plus a two-start thread on the collar ⚠ | ISO 80369-7 (replaced ISO 594-1 and -2); ISO 80369-20 (tests) | Taper by Hermann Wülfing Luer (instrument maker in Paris, about 1896); threaded Luer-Lok patented by Fairleigh S. Dickinson (Becton Dickinson) in 1925 ⚠ | Syringes, infusion lines, catheters worldwide. |
| ENFit enteral and other ISO 80369 connectors | Thread and taper sizes deliberately incompatible with Luer | ISO 80369-3 (enteral) and other parts | 2010s patient safety: wrong-route tube misconnections | Feeding tubes, neuraxial lines. |
| Bone screws (HA, HB, HC, HD) | Asymmetric buttress-like profile; shallow for cortical bone (HA), deep for cancellous bone (HB) | ISO 5835; ASTM F543 | Swiss AO/ASIF group (founded 1958) standardised osteosynthesis screws ⚠ | Orthopaedic and trauma surgery. |
| Dental implant screws | Abutment screws about M1.4 to M2; implant body threads proprietary | ISO 14801 (fatigue testing) ⚠ | | Dentistry; no universal thread. |

### 8.5 Packaging and household

| Thread | Details | Standards | Origin and why | Uses |
|---|---|---|---|---|
| PET bottle neck PCO 1810 (28 mm) | Multi-start plastic thread with venting slots and tamper band ⚠ | Industry drawings (ISBT / ICBA) ⚠ | 1980s–90s ⚠ for carbonated drinks; "PCO" means plastic closure only | Carbonated soft drinks worldwide. Current. |
| PCO 1881 (28 mm) | Shorter, lighter neck (a few grams less PET) | ISBT / ICBA ⚠ | Mid-2000s ⚠ to save resin | Now the main carbonated-drink and water neck. Current. |
| Lightweight water necks (26/22, 29/25) and 38 mm three-start | Short necks for still water; wide hot-fill necks | Industry ⚠ | 2010s resin saving ⚠ | Water, juice, dairy. Current. |
| Tethered caps | Cap stays attached to the neck by a hinge band | Directive (EU) 2019/904 (from July 2024) | Reduce cap litter | EU drinks up to 3 L. Current. |
| GPI/SPI continuous-thread finishes (24-410, 28-400, 38-400) | First number = nominal diameter in mm; second = finish style: 400 about one turn (shallow), 410 about 1.5 turns, 415 about 2 turns (tall), 425 small closures | Glass Packaging Institute and SPI (now Plastics Industry Association) finish standards; ASTM D2911 ⚠ | US mid-20th century ⚠ | Pharmacy, cosmetics, household chemicals, lab. Current. |
| Mason jar (regular 70 mm, wide 86 mm) | Coarse continuous glass thread, two-piece lid | GPI 70G-450 and 86G-450 ⚠ | John Landis Mason, patent of 30 November 1858 | Home canning. Current. |
| Lug (twist-off) caps | Short interrupted threads on the jar engage lugs on the cap | GPI ⚠ | Mid-20th century ⚠ | Jam, sauces, baby food. Current. |
| Roll-on pilfer-proof (ROPP) aluminium caps (30x60 wine) | Plain aluminium shell; rollers form the thread into it on the bottling line, following the glass thread | Industry neck finishes (for example BVS for wine ⚠) | Europe, 1950s–70s ⚠ | Wine, spirits (common for Indian spirits), pharmaceuticals. Current. |
| Tap aerators | M22x1 male and M24x1 female (Europe, India, most of the world); 55/64-27 male and 15/16-27 female (USA) | Industry practice | | Basins and sinks. Current. |
| Showers | G 1/2 hoses and arms worldwide; USA 1/2 inch NPT arm with NPS-type heads ⚠ | ISO 228 / ASME B1.20.1 | | Bathrooms. Current. |
| US lamp parts | 1/8 IPS (3/8-27 straight) lamp pipe; 1/4-27 harp ⚠ | Industry practice | | US lamps. Current. |
| Microphone stands | 5/8-27 UNS (USA and most mics); 3/8 BSW (Europe), with adapters | Industry practice | | Audio. Current. |

## 9. Which threads are used the most

No body counts threads directly, so the answer is a reasoned estimate, not a measurement.

- **By value: fasteners, and within them ISO metric.** Market-research firms put the global industrial fastener market at roughly US$90–110 billion a year in 2024–25 ⚠ (estimates, not measured data). Outside the USA nearly all of it is ISO metric; the USA, one of the largest single markets, still uses mostly Unified inch except in cars and imported machinery. **ISO metric coarse is therefore the most used thread by value and by engineering importance.** Among sizes, M6, M8, M10 and M12 dominate machinery and vehicles, and M2 to M4 dominate electronics ⚠ (no global count exists).
- **By count of objects: probably the bottle neck.** Euromonitor estimated that about 480 billion plastic drinks bottles were sold worldwide in 2016 (reported by The Guardian, 2017), rising since. Almost all have a moulded screw neck, most of them one of a handful of 28 mm and 26 to 29 mm designs (PCO 1810, PCO 1881 and lightweight water necks). A single neck design made hundreds of billions of times a year is very likely the most-made thread on Earth ⚠ (inference from bottle volumes).
- **Pipe:** NPT and BSP (ISO 7 / ISO 228 and national copies) share the world roughly by geography, with NPT also dominating oil, gas and instrumentation everywhere.
- **Hydraulics:** JIC, ORFS and SAE ORB in North America; 24° cone (ISO 8434-1) and BSPP / metric ports in Europe, India and China; JIS in Japan and Korea.
- **Lamps:** E27 and E26 Edison bases on billions of lamps a year ⚠.
- **Photography:** 1/4-20 tripod screws on essentially every camera and mount.

### 9.1 Regional map

| Region | Fasteners | Pipe | Hydraulic | Gas cylinders | Electrical |
|---|---|---|---|---|---|
| USA and Canada | Unified inch; metric in cars | NPT, NPTF | JIC, ORFS, SAE ORB, SAE 45° | CGA V-1, NGT | NPT conduit, E26 |
| Latin America | Metric and inch | NPT mostly; BSP also used ⚠ | JIC and DIN | CGA and national ⚠ | E27 / E26 |
| UK | Metric (BSW, BSF, UNC legacy) | BSP (ISO 7, ISO 228) | BSPP, 24° cone, JIC | BS 341 | Metric glands, E27, E14, B22 |
| European Union | Metric | BSP (EN 10226, ISO 228) | 24° cone, ISO 6149, BSPP | DIN 477, NF, UNI and others | Metric glands (formerly PG), E27, E14 |
| Russia and CIS | Metric | GOST (BSP-equivalent) | GOST and 24° cone ⚠ | GOST ⚠ | E27 |
| Middle East | Metric | BSP for water, NPT in oil and gas | Mixed | DIN, BS and CGA by supplier ⚠ | E27, E14, B22 |
| India | Metric (IS 4218) | BSP (IS 554, IS 2643) for water and general; NPT in oil, gas, process and instruments | 24° cone and BSPP; JIC and ORFS on US designs | IS 3224, 25E inlets ⚠ | Metric glands, B22 and E27 |
| China | Metric (GB) | BSP (GB/T 7306, 7307) and 60° taper (GB/T 12716) | 24° cone, JIS, JIC | GB ⚠ | E27 |
| Japan and Korea | Metric (JIS) | JIS PT/PF (= BSP) | JIS 30° flare, ISO | JIS B 8246 | E26 (Japan) |
| Australia and New Zealand | Metric | BSP (AS 1722) | JIC, BSPP, 24° cone | AS 2473 | E27, B22 |

## 10. Fit, mating and sealing: the do-not-mate list

| Pair | Why they fool people | What happens |
|---|---|---|
| NPT and BSPT | Same 1:16 taper; 1/2 and 3/4 inch both 14 TPI | Screws in a few turns, seals badly, may blow out under pressure |
| BSPT (R) male into BSPP (G) female | Same 55° form and pitch | No seal unless designed as R into Rp; joint can loosen |
| NPT and NPSM | Same diameter and pitch | Swivel seat not made; leaks |
| GHT (3/4-11.5) and 3/4 NPT | Similar diameter | Cross-threads |
| JIC 37° and SAE 45° flare | Same thread at -4, -5, -8, -10 | Leaks at the seat |
| SAE ORB and JIC male | Same UNF thread | No O-ring seal; leaks |
| ISO 6149 and ISO 9974 / DIN 3852-1 | Same metric thread | Wrong seal; leaks or extrudes O-ring |
| 24° cone L and S series | Shared threads at several sizes | Tube and cone mismatch; blow-off risk |
| BSP 60° cone, JIS 30° and flat-face hose ends | Same G thread | Seat mismatch; leaks |
| M5 and 10-32 UNF; M20 and 3/4-10 UNC; M4 and 8-36 | Nearly equal pitch and diameter | Loose, weak joint that seems to tighten |
| BSW and UNC | Same TPI except 1/2 inch | Partial flank contact; weak |
| BSF and UNF | Similar sizes | Cross-threads |
| Acme (29°) and trapezoidal (30°) | Similar pitches (5 TPI and 5 mm) | Binds and wears |
| Leica M39 (26 TPI) and M39x1 | Same diameter | Binds after a few turns |
| T2 (M42x0.75) and M42x1 | Same diameter | Will not engage properly |
| Right-hand and left-hand gas outlets | Same size at times | Designed to be impossible: never force or adapt |
| 25E taper and NGT | Similar size | Different angle and taper: valve can eject |
| E26 and E27 lamps | One millimetre apart | Fit physically; check voltage and rating |

**Sealing rules of thumb**

| Thread type | Seal | Sealant |
|---|---|---|
| NPT, BSPT (R, Rc, Rp) | On the thread | PTFE tape, paste or anaerobic, approved for the fluid |
| NPTF Dryseal | Metal-to-metal on the thread | Optional |
| G (BSPP), metric parallel, UNF ports | Bonded washer, O-ring, sealing ring, cutting edge | None on the thread |
| Flare, cone, ferrule, ORFS | Metal seat or O-ring | None on the thread |
| Gas-cylinder inlets (25E, NGT) | On the taper | Oxygen-compatible tape or sealant only as the standard allows |
| Gas-cylinder outlets | Nipple, washer or O-ring | None |

## 11. How threads are made

| Method | How it works | Best for | Accuracy | Strength | Volume and cost | History |
|---|---|---|---|---|---|---|
| Single-point turning | A form tool follows the lead screw (or a CNC program) | One-offs, large or special forms, taper pipe threads, power screws | High | Cut (grain fibres interrupted) | Low to medium | Maudslay, c. 1800; CNC from the 1950s |
| Chasing and self-opening die heads | Multi-tooth chasers cut the full form, then open to withdraw | Pipe threads, bolts on automatic lathes | Medium to high | Cut | High | Die heads from the late 19th century ⚠ |
| Cutting taps | Hand and machine taps (taper, plug, bottoming); spiral-point for through holes, spiral-flute for blind holes | Internal threads up to about M30 | 6H / 2B routine | Cut | Very high | Screw plates and taps from the 16th century; spiral-point tap 1920s ⚠ |
| Forming (fluteless) taps | Displace metal instead of cutting; no chips | Ductile metals: aluminium, low-carbon and stainless steel | Good | Stronger internal thread | High | 1960s ⚠ |
| Dies (button dies, die stocks) | Fixed or adjustable die cut external threads | Small batches, site pipe threading | Medium | Cut | Low to medium | Ancient screw plates; ratchet pipe dies for site work |
| Thread milling | A rotating cutter moves in a helix (helical interpolation) | Large diameters, hard metals, blind holes, valuable parts; one tool covers many sizes | High | Cut | Medium | Common with 3-axis CNC from the 1980s–90s ⚠ |
| Thread whirling | A ring of cutters spins around slowly turning stock | Bone screws, long lead screws, extruder screws | High | Cut | Medium | Developed from the 1940s; common on Swiss-type lathes ⚠ |
| Thread rolling | Hardened dies (flat, cylindrical, planetary, or rolling heads) squeeze the form into the blank; no material removed | Most bolts, screws, studs, many lead screws and pipe nipples | 6g / 2A routine; fine finish | Fatigue strength higher by roughly 10–30 % ⚠ (compressive surface stress, unbroken grain flow) | Very high; planetary machines make hundreds to thousands of parts a minute ⚠ | US patents from the 1830s ⚠; flat-die machines late 19th century |
| Thread grinding | Single- or multi-rib wheels after hardening | Gauges, taps, ball screws, aerospace parts | Highest | Good finish; for fatigue, aerospace rolls after heat treatment instead | Low | Thread grinders from the 1920s ⚠ |
| Injection moulding | Unscrewing cores, collapsible cores or stripping | Plastic closures, fittings, housings | Tens of micrometres | Material-limited | Very high | 1950s onward ⚠ |
| Casting (die, investment) | Thread cast in, often finished by tapping | Coarse threads on castings | Low | Low | High | |
| Roll-on capping | Rollers form an aluminium cap onto the bottle thread | Wine, spirits, pharmaceuticals | Follows the glass | | Very high | 1950s–70s ⚠ |
| Additive manufacturing | Printed directly or later tapped or fitted with inserts | Prototypes, coarse threads | Low | Variable | Low | 2010s |
| EDM | Spark erosion of threads in hardened or very hard parts | Dies, carbide | High | | Low | |

**Strength notes.** Rolling work-hardens the thread and leaves compressive residual stress at the root, which is why rolled bolts last longer under cyclic load. Aerospace specifications require rolling **after** heat treatment for fatigue-critical bolts ⚠. Rolling needs ductile material (roughly above 12 % elongation ⚠) and a blank about the pitch diameter, not the major diameter.

**Volume.** Nearly all mass-produced fasteners are cold-headed from wire and then rolled; pipe threads are cut in workshops and on site; precision screws are ground; plastic threads are moulded.

### 11.1 How threads are checked

- **GO / NO-GO gauges.** Thread plug gauges for internal and ring gauges for external threads (Taylor's principle: the GO gauge checks the full form and length, the NO-GO gauge one element). Metric: ISO 1502. Unified: ASME B1.2, with acceptability systems 21, 22 and 23 in ASME B1.3.
- **Pipe threads:** L1 ring and plug gauges, accepted within plus or minus one turn of the basic position (ASME B1.20.1; ISO 7-2 for R/Rc). API threads use working gauges checked against masters.
- **Three-wire method** for pitch diameter: E = M − 3W + 0.866025 P for 60° threads (lead-angle correction ignored), best wire size W = 0.57735 P. For 55° threads: E = M − 3.1657 W + 0.9605 P, best wire 0.5637 P ⚠.
- **Pitch gauges** (screw pitch "combs") for identification; thread micrometers; optical comparators and profile projectors; CMMs and laser or vision thread scanners for production.
- **Coatings:** plating thickness eats the allowance; plate after threading only within the class allowance, or tap nuts oversize.
- **Repairs:** re-chase damaged threads; use wire thread inserts in soft metals.

## 12. Threads by industry

| Industry | Typical threads |
|---|---|
| Automotive | ISO metric coarse and fine; M14x1.25 spark plugs; M18x1.5 lambda sensors; M12x1.5 / M14x1.5 wheel studs; brake M10x1 bubble flare or 3/8-24 inverted flare; 3/4-16 and M20x1.5 oil filters; 1/8-27 NPTF sensors on US engines; Schrader valves |
| Aerospace | UNJ / UNJF and MJ bolts; AN / MS 37° flare; AS5202 ports; ANPT; wire thread inserts; ball and roller screws |
| Oil and gas | API line pipe, 8-round, buttress and premium connections; API rotary shouldered connections; NPT on instruments; 8-UN flange studs; high-pressure cone-and-thread; API sucker rods |
| Process, chemical, refining | NPT (small bore, limited by code), BSPT in some regions, 8-UN studs, instrument compression fittings, EN 837 / ASME B40.100 gauges |
| Plumbing and building services | BSP (R, Rc, Rp, G) or NPT; tap aerators M22 / M24; G 1/2 showers; GHT in North America; sprinklers 1/2 NPT or R 1/2 |
| Fire protection | NST / NH (USA), national hose threads, sprinkler heads on NPT or R threads |
| HVAC and refrigeration | SAE 45° flare; Schrader-type service valves; NPT |
| Hydraulics | JIC, ORFS, SAE ORB, ISO 6149, 24° cone, BSPP ISO 1179, JIS 30° |
| Pneumatics | G 1/8 to G 1/2, R, NPT, M5 |
| Electrical | PG and metric cable glands, NPT conduit, Edison screws, D-fuses, M8 / M12 connectors |
| Electronics | M2 to M4, 2-56, 4-40, 6-32; D-sub 4-40 or M3 jackscrews; RF connector threads |
| Medical | Luer lock (ISO 80369-7), other ISO 80369 connectors, ISO 5835 bone screws, DISS gas outlets |
| Food, beverage, dairy | PET necks (PCO 1810 / 1881), GPI / SPI finishes, ROPP caps; DIN 11851 round-thread dairy unions |
| Semiconductor and ultra-high purity | Mostly gasket face-seal fittings (not a thread type: the nut only clamps); tube compression fittings; taper pipe threads avoided in wetted high-purity lines ⚠ |
| Mining and construction | Rope and T threads, core-rod threads, threaded rebar couplers, hot-rolled thread bars, trapezoidal and round scaffold jacks |
| Machine tools and automation | Trapezoidal and Acme lead screws, ball screws, metric fasteners, M12 connectors |
| Photography, AV, optics | 1/4-20 and 3/8-16, 5/8-27, M42, T2, C-mount, filter threads, RMS |
| Bicycles | BSA 1.370 × 24, 9/16-20 pedals, Presta, Schrader and Dunlop valves |
| Gas industry | 25E and 17E, NGT, CGA / BS 341 / DIN 477 / IS 3224 outlets, ISO 15245, EN 560 welding |

## 13. Standards and who maintains them

### 13.1 Cross-reference of the main thread standards

| Thread | ISO | USA | UK / EN | Germany | Japan | China | Russia | India |
|---|---|---|---|---|---|---|---|---|
| Metric (general) | ISO 68-1, 261, 262, 724, 965 | ASME B1.13M | BS EN ISO adoptions ⚠ | DIN 13 | JIS B 0205 | GB/T 193, 196, 197 | GOST 24705, 16093 | IS 4218 |
| Unified inch | ISO 263, 725 | ASME B1.1 | BS 1768 / 1580 (withdrawn ⚠) | | ⚠ | ⚠ | | |
| UNJ / MJ | ISO 5855 (MJ) | ASME B1.15, SAE AS8879 | | | | | | |
| 55° taper pipe | ISO 7-1, 7-2 | | BS EN 10226 | DIN EN 10226 (DIN 2999 withdrawn) | JIS B 0203 | GB/T 7306 | GOST 6211 | IS 554 |
| 55° parallel pipe | ISO 228-1, 228-2 | | BS EN ISO 228-1 | DIN EN ISO 228-1 (DIN 259 withdrawn) | JIS B 0202 | GB/T 7307 | GOST 6357 | IS 2643 ⚠ |
| 60° taper pipe | | ASME B1.20.1 (NPT), B1.20.3 (NPTF) | | | | GB/T 12716 ⚠ | GOST 6111 ⚠ | (ASME used directly) |
| Trapezoidal / Acme | ISO 2901 to 2904 | ASME B1.5, B1.8 (Acme) | | DIN 103 | JIS B 0216 | GB/T 5796 | GOST 9484 | IS 7008 |
| Buttress | | ASME B1.9 | BS 1657 ⚠ | DIN 513, DIN 2781 | | ⚠ | GOST 10177 ⚠ | |
| Round | | | | DIN 405, DIN 20400 | | | | |
| Hydraulic connectors | ISO 8434-1 to -4, ISO 6149, ISO 1179, ISO 9974, ISO 11926 | SAE J514, J1453, J1926 | BS EN ISO adoptions | DIN 2353 (withdrawn), DIN 3852 | JIS B 8363 ⚠ | GB/T adoptions ⚠ | GOST ⚠ | IS adoptions ⚠ |
| Gas cylinder threads | ISO 11363, ISO 15245, ISO 5145 | CGA V-1, V-7 ⚠ | BS 341, EN 144 | DIN 477 | JIS B 8246 | GB ⚠ | GOST ⚠ | IS 3224 |
| Oilfield | ISO 10422, 10424-2, 11960, 13679 | API 5B, 5CT, 7-2, 11B, RP 5C5 | | | | | GOST 632, 633 | (API used directly) |
| Rebar couplers | ISO 15835 | ASTM A1034, ACI 318 | | | | | | IS 16172 |
| Lamp bases | IEC 60061-1 | ANSI C81.61 | | | | | | |
| Medical connectors | ISO 80369 series, ISO 5835 | ASTM F543 | | | | | | |

### 13.2 Who maintains them

- **ISO/TC 1 Screw threads** (basic metric and inch thread standards) and **ISO/TC 2 Fasteners**.
- **ISO/TC 5** (ferrous metal pipes and metallic fittings) for pipe threads ISO 7 and ISO 228 ⚠ (confirm the subcommittee).
- **ISO/TC 131/SC 4** connectors for fluid power; **ISO/TC 58** gas cylinders; **ISO/TC 67** oil and gas; **ISO/TC 210** medical small-bore connectors ⚠; **IEC** lamp caps and connectors.
- **USA:** ASME B1 committee (screw threads, including pipe threads), SAE (automotive, aerospace, hydraulic), API (oilfield), CGA (gas), NFPA (fire hose), UL (conduit).
- **National:** DIN (Germany), BSI (UK), AFNOR (France), JISC (Japan), SAC (China), Rosstandart (Russia), Standards Australia, **BIS** (India).

### 13.3 India in detail

- **Metrication.** The Standards of Weights and Measures Act 1956 started India's change to metric from 1958 ⚠; engineering standards from the Indian Standards Institution (ISI, founded 1947, BIS since 1986) moved to ISO metric threads in the 1960s.
- **Key Indian Standards** (verify current editions on the BIS portal): IS 4218 (ISO metric screw threads, several parts); IS 554 (pipe threads where pressure-tight joints are made on the threads: R, Rc, Rp, equivalent to ISO 7-1); IS 2643 (pipe threads where pressure-tight joints are not made on the threads: G, equivalent to ISO 228-1) ⚠; IS 1239 part 1 (steel tubes, threaded to IS 554); IS 1367 (technical supply conditions for threaded fasteners, aligned to ISO 898 and others); IS 7008 (trapezoidal threads); IS 3224 (valve fittings for compressed gas cylinders) ⚠; IS 8737 (LPG valves) ⚠; IS 16172 (couplers for mechanical splices of reinforcing bars) ⚠; SP 42 (BIS handbook cross-referencing Indian thread standards with BS, ANSI and DIN) ⚠ title and year.
- **Practice.** Building water and general plumbing: BSP (R into Rp is common in fittings; CPVC and UPVC adaptors use BSP). Oil, gas, petrochemicals and power plants built to US codes: NPT for small-bore and instruments, 8-UN studs on ASME flanges. Hydraulics: 24° cone and BSPP on Indian and European designs; JIC and ORFS on US-designed construction and farm equipment. Vehicles and rail: metric. Gas cylinders: 25E inlets and outlets per IS 3224 ⚠ with PESO approval; domestic LPG regulators clip on.
- **Manufacturing clusters** (reputation, not measured): Ludhiana and Jalandhar (fasteners, hand tools), Jamnagar (brass threaded parts, inserts, fittings), Rajkot (pumps, valves, castings, fittings), Chennai, Hosur, Bengaluru and Pune (automotive fasteners and fittings), Howrah (castings and fittings) ⚠.

## 14. Items to verify before publishing

1. Current editions of ISO 68-1, 261, 262, 724, 965; ASME B1.1, B1.15, B1.20.1, B1.20.3; ISO 7-1, ISO 228-1; EN 10226.
2. Indian Standards: IS 2643 part and edition; IS 554 edition; IS 3224 scope and outlet threads; IS 8737; IS 16172; SP 42 title and year.
3. Every gas-cylinder per-gas assignment (CGA V-1, BS 341, DIN 477, IS 3224) and the 25E / 17E taper rate and diameters.
4. Dates marked ⚠ in the timeline: Acme (1894–95), Ermeto (1930s), Heli-Coil (late 1930s), ORFS (1980s), PCO 1810 and 1881, Leica 1930, T-mount 1957, C-mount, Luer-Lok 1925, RMS 1858, BSP and BSF dates, DIN 13 and DIN 103 dates, VAM 1965, ball screw 1898 patents.
5. Fire hose thread pitches for each size (NFPA 1963).
6. 24° cone L and S thread overlaps and pressure ratings (ISO 8434-1).
7. JIS 30° flare seat geometry and standard number.
8. Tyre valve thread specifications (ISO 4570).
9. Hydraulic pressure figures quoted as typical.
10. Fastener market size and bottle-volume figures (estimates).

## Appendix A. Map to ThreadAtlas coverage

**Already on the site (25):** NPT, NPTF, BSPT, BSPP, NPSM, ISO metric coarse, ISO metric fine, UNC, UNF, BSW, BSF, SAE ORB, ISO 6149, DIN 3852-2 / ISO 1179, JIC 37°, SAE 45° flare, JIS 30° flare, 24° cone (DIN 2353 / ISO 8434-1), ORFS, EN 837 gauge, Acme, metric trapezoidal, BS 341 G5/8 outlet, DIN 477 W21.8x1/14, PG conduit.

**On the roadmap (18):** NPSC, NPSH, GHT garden hose, API 5B line pipe and casing, metric taper (DIN 158), NH / NST fire hose, UNEF, UNJ, BA, 8-UN constant pitch, SAE 45° inverted flare, Stub Acme, buttress, IS 3224 valve fittings, 25E valve inlet taper (ISO 11363), CGA valve outlets, round thread Rd (DIN 405), Edison lamp screw (E14, E27).

**Not yet planned, suggested in order of value to industrial users:**

| Priority | Thread | Why |
|---|---|---|
| 1 | ISO 9974 / DIN 3852-1 metric port | The dangerous twin of ISO 6149 |
| 2 | ISO bubble flare (M10x1, M12x1) | Common brake look-alike of inverted flare |
| 3 | AN 37° flare | Explains JIC's origin and the aerospace difference |
| 4 | API 8-round tubing (EUE, NUE) and buttress casing | Separate from line pipe; the most common oilfield threads |
| 5 | API rotary shouldered (NC, REG, IF) | Every drill string |
| 6 | Metric cable-gland thread (EN 62444) | Successor to PG |
| 7 | NGT 3/4-14 and ISO 15245 M25x2 cylinder necks | Complete the gas-cylinder set |
| 8 | Grease-fitting threads (1/4-28 SAE-LT, M6, M8, M10x1) | Everyday maintenance question |
| 9 | ISO 1478 tapping screws and wire thread inserts (STI) | Common buyer questions |
| 10 | MJ, UNS, UNR | Complete the fastener family |
| 11 | Tripod 1/4-20 and 3/8-16, mic 5/8-27, M42x1 / T2, C-mount, RMS | Popular consumer look-alikes |
| 12 | Luer lock (ISO 80369-7) and bone screws (ISO 5835) | Medical section, if wanted |
| 13 | PCO 1881 and GPI 400-series finishes | Packaging section, if wanted |
| 14 | Spark plug M14x1.25, wheel studs, oil-filter threads | Vehicle section, if wanted |
| 15 | Rebar couplers (IS 16172) and rock-drill rope threads | Construction and mining, India-relevant |

Note for the owner: the brief lists DIN 11851 dairy couplings as having no thread. The DIN 11851 union nut does use a round thread (Rd type) ⚠, so it could appear as a use on the planned round-thread page, while the coupling itself stays out of scope.

## Appendix B. Key references

Standards (titles as published by each body; check current editions): ISO 68-1, 261, 262, 724, 965 (metric); ISO 263, 725 (inch); ISO 5855 (MJ); ISO 1501 (miniature); ISO 1478 (tapping screws); ISO 7-1, 7-2, 228-1, 228-2 (pipe); EN 10226-1 to -3; ISO 2901 to 2904 (trapezoidal); ISO 3408 (ball screws); ISO 8434-1 to -4, 6149, 1179, 9974, 11926 (fluid power); ISO 11363, 15245, 5145 (gas cylinders); ISO 10422, 10424-2, 11960, 13679, 13678 (oil and gas); ISO 15835 (rebar couplers); ISO 1222 (tripods); ISO 80369-7, ISO 5835 (medical); IEC 60061-1 (lamp caps); IEC 61076-2-101 (M12 connectors); EN 60423, EN 62444 (conduit, glands); EN 837-1 (gauges); EN 144, EN 417, EN 560 (gas equipment); ASME B1.1, B1.2, B1.3, B1.5, B1.8, B1.9, B1.10M, B1.13M, B1.15, B1.20.1, B1.20.3, B1.20.7; ASME B40.100; SAE J512, J513, J514, J1453, J1926, AS8879, AS71051; API Spec 5B, 5CT, 7-2, 11B, RP 5A3, RP 5C5; CGA V-1, V-5; NFPA 1963; UL 6; DIN 13, 103, 158, 405, 477, 513, 2353, 3852, 40430, 168-1; BS 21, 84, 93, 341, 2779; JIS B 0202, B 0203, B 0205; GB/T 193, 7306, 7307; GOST 6211, 6357, 632, 633; IS 554, 2643, 4218, 1367, 7008, 3224, 16172, SP 42.

Books and papers: J. Whitworth, "A Uniform System of Screw Threads", Minutes of Proceedings of the Institution of Civil Engineers, 1841. W. Sellers, "On a System of Screw Threads and Nuts", Journal of the Franklin Institute, 1864. R. Briggs, paper on American pipe and pipe threads, Institution of Civil Engineers, 1882. National Bureau of Standards, Handbook H28, Screw-Thread Standards for Federal Services (1944 to 1969 editions). Machinery's Handbook (Industrial Press, current edition). R. L. Budynas and J. K. Nisbett, Shigley's Mechanical Engineering Design. R. L. Barrett, Fastener Design Manual, NASA RP-1228 (1990). J. W. Roe, English and American Tool Builders (1916). L. T. C. Rolt, Tools for the Job (1965). W. Rybczynski, One Good Turn: A Natural History of the Screwdriver and the Screw (2000). Euromonitor International plastic bottle estimate, reported in The Guardian, 28 June 2017.
