"""Build the owner's technical review pack from threads/*.yaml.

Writes:
  review/THREADS-REVIEW.md  every thread's technical details, its render, and a review box
  review/review-log.csv     one row per thread for decisions (kept between runs)

Run from the repo root:  python -I scripts/review_pack.py
Decisions already in review-log.csv are preserved; new threads are added as Pending.
"""
import csv, glob, os, datetime
import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "review")
CSV = os.path.join(OUT, "review-log.csv")
FIELDS = ["slug", "thread", "family", "decision", "last_approved", "reviewer", "comments", "fields_to_fix"]
FAMILY = {
    "pipe": "Pipe and fitting threads", "fastener": "Fastener threads", "hydraulic_port": "Hydraulic and instrument ports",
    "flare": "Flare connections", "compression": "Cone and compression fittings", "face_seal": "Face-seal connections",
    "gauge_connection": "Gauge connections", "power_screw": "Power screw threads", "gas_cylinder": "Gas cylinder threads",
    "conduit": "Conduit threads", "other": "Other threads",
}
SEAL = {"flare_seat": "Flare seat", "cone_seat": "Cone seat", "port_chamfer": "O-ring in the port chamfer", "face": "Flat face",
        "shoulder_gasket": "Gasket or ring under the shoulder", "other": "A separate seat or gasket",
        "o_ring": "O-ring", "bonded_washer": "Bonded washer", "copper_washer": "Copper washer", "gasket": "Gasket", "cutting_edge": "Cutting edge"}


def deg(v):
    return v.replace(" deg", "°") if isinstance(v, str) else v


def cell(v):
    return ("–" if v in (None, "") else str(deg(v))).replace("|", "/").replace("\n", " ")


def load_log():
    if not os.path.exists(CSV):
        return {}
    with open(CSV, newline="", encoding="utf-8-sig") as f:
        return {r["slug"]: r for r in csv.DictReader(f)}


def main():
    os.makedirs(OUT, exist_ok=True)
    threads = []
    for p in sorted(glob.glob(os.path.join(ROOT, "threads", "*.yaml"))):
        with open(p, encoding="utf-8") as f:
            threads.append(yaml.safe_load(f))
    order = list(FAMILY)
    threads.sort(key=lambda t: (order.index(t["core"]["family"]), t["core"]["name"]))
    log = load_log()
    names = {t["core"]["slug"]: deg(t["core"]["name"]) for t in threads}
    nm = lambda ref: names.get(ref, deg(ref))

    # ---- CSV: keep existing decisions, add new threads as Pending ----
    rows = []
    for t in threads:
        c = t["core"]
        r = log.get(c["slug"], {})
        rows.append({
            "slug": c["slug"], "thread": deg(c["name"]), "family": FAMILY[c["family"]],
            "decision": r.get("decision") or "Pending", "last_approved": r.get("last_approved", ""),
            "reviewer": r.get("reviewer", ""), "comments": r.get("comments", ""), "fields_to_fix": r.get("fields_to_fix", ""),
        })
    with open(CSV, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    status = {r["slug"]: r for r in rows}

    # ---- Markdown ----
    today = datetime.date.today().isoformat()
    L = []
    a = L.append
    counts = {k: sum(1 for r in rows if r["decision"] == k) for k in ("Approved", "Not approved", "Pending")}
    a("# ThreadsAtlas technical review pack")
    a("")
    a(f"Generated {today} from `threads/*.yaml`, the same data the site shows. {len(threads)} threads.")
    a(f"Review status: **{counts['Approved']} approved**, **{counts['Not approved']} not approved**, **{counts['Pending']} pending**.")
    a("")
    a("## How to review")
    a("")
    a("1. Read each thread below. Check every number against the standard you trust (the sources are listed for each thread). Items marked ⚠ are already flagged as not yet verified on the site.")
    a("2. Record your decision in **`review/review-log.csv`** (opens in Excel or Google Sheets), one row per thread:")
    a("   - `decision`: `Approved`, `Not approved` or `Pending`")
    a("   - `last_approved`: date you approved it (YYYY-MM-DD)")
    a("   - `reviewer`: your name")
    a("   - `comments`: what is wrong or what you checked it against")
    a("   - `fields_to_fix`: which items need changing, e.g. `sizes G3/4; do-not-mate reason 2`")
    a("3. Send the CSV back (or commit it). Regenerating this document keeps your decisions and shows them in each review box. Approved threads can then be marked as reviewed on the site.")
    a("")
    a("You can also write directly in the review box under each thread if you prefer to review on paper or in this file.")
    a("")
    a("## Contents")
    a("")
    fam = None
    for i, t in enumerate(threads, 1):
        c = t["core"]
        if c["family"] != fam:
            fam = c["family"]
            a(f"- **{FAMILY[fam]}**")
        a(f"  - [{i}. {deg(c['name'])}](#{c['slug']}) — {status[c['slug']]['decision']}")
    a("")

    for i, t in enumerate(threads, 1):
        c, m, x, meta = t["core"], t.get("modules", {}) or {}, t.get("extras", {}) or {}, t["meta"]
        unv = meta.get("unverified_fields", []) or []
        flag = lambda path: " ⚠" if any(path == u or path.startswith(u + ".") for u in unv) else ""
        a("---")
        a("")
        a(f'<a id="{c["slug"]}"></a>')
        a(f"## {i}. {deg(c['name'])}")
        a("")
        a(f'<img src="../public/showcase/{c["slug"]}.webp" alt="Render of {cell(c["name"])}" width="190" align="right">')
        a("")
        a(f"**{FAMILY[c['family']]}** · page: `/threads/{c['slug']}/` · data file: `threads/{c['slug']}.yaml` · data status: {meta['status']}, last updated {meta['last_verified']}")
        a("")
        a(f"> {deg(c['summary'])}")
        a("")
        if c.get("aliases"):
            a(f"Also called: {', '.join(deg(v) for v in c['aliases'])}")
            a("")
        a("### Key facts")
        a("")
        a("| Item | Value |")
        a("|---|---|")
        a(f"| Form | {'Tapered' if c['geometry'] == 'tapered' else 'Parallel'}{flag('core.geometry')} |")
        a(f"| Thread angle | {c['angle_deg']}° included" + (f" ({deg(c['angle_note'])})" if c.get('angle_note') else "") + f"{flag('core.angle_deg')} |")
        if c.get("crest_root"):
            a(f"| Crests and roots | {cell(c['crest_root'])}{flag('core.crest_root')} |")
        hand = {"right": "Right-hand", "left": "Left-hand", "both": "Right- and left-hand"}[c.get("handedness", "right")]
        a(f"| Hand | {hand} |")
        ps, pl, cn, fa = m.get("pipe_sealing"), m.get("parallel_seal"), m.get("connection"), m.get("fastener")
        if ps:
            a(f"| Taper | {cell(ps['taper']['ratio'])}" + (f", half-angle {ps['taper']['half_angle_deg']}°" if ps['taper'].get('half_angle_deg') else "") + f"{flag('modules.pipe_sealing.taper')} |")
            a(f"| Seals on | {cell(ps.get('seals_on'))} |")
        if pl:
            a(f"| Seals with | {', '.join(SEAL.get(s, s) for s in pl['seal_type'])}{flag('modules.parallel_seal')} |")
        if cn:
            a(f"| Seals on | {SEAL.get(cn.get('seal_location'), '–')}, not the thread{flag('modules.connection')} |")
            a(f"| Holding thread | {cell(cn['retention_thread'])} |")
            if cn.get("seat_angle_deg") is not None:
                a(f"| Seat angle | {cn['seat_angle_deg']}°{flag('modules.connection.seat_angle_deg')} |")
        a("")

        sizes = c.get("sizes", []) or []
        if sizes:
            a(f"### Sizes{flag('core.sizes')}")
            a("")
            a("| Size | Major Ø mm | Major Ø in | TPI | Pitch mm | Tap drill mm | Stress area mm² | Note |")
            a("|---|---|---|---|---|---|---|---|")
            for s in sizes:
                p = s.get("pitch_mm")
                pit = cell(p) if p is not None else (f"{25.4 / s['tpi']:.3f}*" if s.get("tpi") else "–")
                a(f"| {cell(s['designation'])} | {cell(s.get('major_dia_mm'))} | {cell(s.get('major_dia_in'))} | {cell(s.get('tpi'))} | {pit} | {cell(s.get('tap_drill_mm'))} | {cell(s.get('stress_area_mm2'))} | {cell(s.get('note')) if not s.get('angle_deg') else (str(s['angle_deg']) + '° thread' + ('; ' + cell(s.get('note')) if s.get('note') else ''))} |")
            if any(s.get("pitch_mm") is None and s.get("tpi") for s in sizes):
                a("")
                a("\\* Pitch calculated as 25.4 ÷ TPI.")
            a("")

        if c.get("mates_with"):
            a(f"### Mates with{flag('core.mates_with')}")
            a("")
            for mw in c["mates_with"]:
                a(f"- **{nm(mw['thread'])}**" + (f": {deg(mw['fit_note'])}" if mw.get("fit_note") else ""))
            a("")
        if c.get("do_not_mate"):
            a(f"### Do not mate with{flag('core.do_not_mate')}")
            a("")
            a("| # | Thread | Severity | Reason |")
            a("|---|---|---|---|")
            for k, d in enumerate(c["do_not_mate"], 1):
                a(f"| {k} | {cell(nm(d['thread']))} | {d['severity'].capitalize()} | {cell(d['reason'])} |")
            a("")

        if ps:
            a("### Sealing")
            a("")
            for s in ps["sealant"]:
                a(f"- **{deg(s['type'])}**" + (f": {deg(s['note'])}" if s.get("note") else "") + flag("modules.pipe_sealing.sealant"))
            if ps.get("makeup"):
                a(f"- **Make-up:** {deg(ps['makeup'])}{flag('modules.pipe_sealing.makeup')}")
            for mc in ps.get("media_cautions", []) or []:
                a(f"- **Caution:** {deg(mc)}")
            a("")
        if pl:
            a("### Sealing")
            a("")
            for k in ("seat_note", "port_note", "torque_note"):
                if pl.get(k):
                    a(f"- **{k.split('_')[0].capitalize()}:** {deg(pl[k])}")
            a("")
        if cn:
            a("### How it seals")
            a("")
            a(f"- {deg(cn['seal_mechanism'])}{flag('modules.connection.seal_mechanism')}")
            if cn.get("seat_angle_note"):
                a(f"- **Seat angle:** {deg(cn['seat_angle_note'])}{flag('modules.connection.seat_angle_note')}")
            if cn.get("sealant_note"):
                a(f"- **Sealant:** {deg(cn['sealant_note'])}")
            for ck in cn.get("check_before_use", []) or []:
                a(f"- **Check:** {deg(ck)}")
            a("")
        if fa:
            a("### Fastener data")
            a("")
            a(f"- **Property classes:** {', '.join(str(v) for v in fa['property_classes'])}{flag('modules.fastener.property_classes')}")
            if fa.get("tolerance_classes"):
                a(f"- **Tolerance classes:** {', '.join(fa['tolerance_classes'])}")
            for k, label in (("torque_note", "Torque"), ("locking_notes", "Locking")):
                if fa.get(k):
                    a(f"- **{label}:** {deg(fa[k])}")
            a("")

        if x.get("identification"):
            a("### How to identify it")
            a("")
            for k, v in enumerate(x["identification"], 1):
                a(f"{k}. {deg(v)}")
            a("")
        notes = (x.get("material_cautions") or []) + (x.get("notes") or []) + (x.get("legacy_notes") or [])
        if notes:
            a("### Cautions and notes")
            a("")
            for v in notes:
                a(f"- {deg(v)}{flag('extras.notes') if v in (x.get('notes') or []) else ''}")
            a("")

        a(f"### Standards{flag('core.standards')}")
        a("")
        for s in c["standards"]:
            a(f"- **{s['designation']}**" + (f" ({s['body']})" if s.get("body") else "") + (f", edition {s['edition']}" if s.get("edition") else "") + (f": {deg(s['note'])}" if s.get("note") else ""))
        if c.get("india_equivalent"):
            a(f"- **India:** {deg(c['india_equivalent'])}{flag('core.india_equivalent')}")
        a("")
        a(f"**Industries:** {', '.join(c['industries'])}  ")
        if c.get("regions"):
            a(f"**Regions:** {', '.join(c['regions'])}")
        a("")
        a("### Sources")
        a("")
        reg = {x["id"]: x for x in yaml.safe_load(open(os.path.join(ROOT, "sources.yaml")))["sources"]}
        for s in meta["sources"]:
            if "ref" in s:
                d = reg.get(s["ref"], {})
                a(f"- {deg(d.get('publisher', s['ref']).split(',')[0])}, {deg(d.get('title', ''))}, {d.get('edition', '')}, {s.get('pages', '')}" + (f" — confirms: {deg(s['supports'])}" if s.get("supports") else ""))
                continue
            ed = s.get("edition")
            a(f"- {deg(s['title'])}" + (" — edition not yet recorded" if not ed or str(ed).lower().startswith("add") else f", edition {ed}"))
        a("")
        if unv:
            a(f"**⚠ Flagged as not yet verified on the site:** {', '.join('`' + u + '`' for u in unv)}")
            a("")
        r = status[c["slug"]]
        box = lambda v: "☒" if r["decision"] == v else "☐"
        a("### Review")
        a("")
        a("| | |")
        a("|---|---|")
        a(f"| Decision | {box('Approved')} Approved &nbsp; {box('Not approved')} Not approved &nbsp; {box('Pending')} Pending |")
        a(f"| Last approved | {r['last_approved'] or ' '} |")
        a(f"| Reviewer | {r['reviewer'] or ' '} |")
        a(f"| Comments | {cell(r['comments']) if r['comments'] else ' '} |")
        a(f"| Fields to fix | {cell(r['fields_to_fix']) if r['fields_to_fix'] else ' '} |")
        a("")

    with open(os.path.join(OUT, "THREADS-REVIEW.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(L) + "\n")
    print(f"wrote review/THREADS-REVIEW.md ({len(threads)} threads) and review/review-log.csv")


if __name__ == "__main__":
    main()
