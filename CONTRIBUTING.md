# Contributing to ThreadsAtlas

ThreadsAtlas is a free, open reference for industrial threads. Anyone can help, and you do not need to write code to do it.

Thread data goes into real pipework, hydraulics and gas systems. A wrong number can mean a leak or a failed joint, so the rules below are strict. They are there to keep the data safe to use, not to keep people out.

The same guide, in shorter form, is on the site at [threadsatlas.com/contribute](https://threadsatlas.com/contribute/).

## Ways to help

| You want to | Do this |
| --- | --- |
| Report a wrong or missing value | Open a [data correction issue](https://github.com/varunspike/Threadsatlas/issues/new?template=data-correction.md). No code needed. |
| Ask for a thread that has no page yet | Check `roadmap.yaml` and the [thread list](https://threadsatlas.com/threads/) first, then open a [new thread issue](https://github.com/varunspike/Threadsatlas/issues/new?template=new-thread.md). |
| Fix or add a thread yourself | Edit the YAML file and open a pull request (see below). |
| Improve the website | Open a pull request against the site code in `src/`. |

## The rules for data

1. **Every number needs a source.** Name the standard, its edition (year) and, where you can, the table or clause. Add it to `meta.sources` in the thread's file.
2. **Write in your own words.** Standards, catalogues and supplier guides are copyrighted. Do not paste their text, tables or drawings. Cite the standard, give the values, and explain them yourself.
3. **Cite published documents, with the page.** Standards and published supplier guides (for example the Swagelok and Parker guides already listed) can be cited with their edition and page. Every document is registered once in `sources.yaml` and shown on the site's Sources page (`/sources/`). Add a new document there first, then cite it from a thread with `{ ref: <id>, pages: "...", supports: "what it confirms" }`. Memory, forums and the research notes in `research/` are not sources.
4. **Say what you have not checked.** If you are not sure of a value, add its path (for example `core.sizes`) to `meta.unverified_fields`. The page then shows "Not yet verified" next to it. Never guess.
5. **Fitting threads only.** ThreadsAtlas covers the threads of pipe, tube, hose, port, gauge and gas-cylinder connections. General bolt and screw threads are out of scope (a fitting's own nut thread is shown on that fitting's page), and so are connections without a thread (metal face-seal fittings, PFA flare systems, sanitary clamp unions).
6. **Own illustrations only.** The drawings are generated from each thread's data. Do not add images taken from catalogues, standards or other websites.
7. **Paid placements never change the data.** Ads, sponsorships and affiliate links, where the site has them, are labelled and kept apart from the thread data. Do not add product or shop links to a thread file.
8. **Explain anything that affects mating or sealing.** If your change touches `do_not_mate`, `mates_with` or how a thread seals, say why in the pull request, with the source.

## How a thread page is made

Each thread is one YAML file in `threads/`, named after its slug (for example `threads/npt.yaml`). The site builds the page from it. The rules for the file are in `schema/thread.schema.yaml`.

A file has four parts:

- `core`: required for every thread. Name, slug, aliases, one-line summary, family, `tapered` or `parallel`, flank angle, standards, Indian equivalent, regions, industries, sizes, what it mates with and what it must **not** be mated with.
- `modules`: extra data for some families. Pipe threads need `pipe_sealing` (tapered) or `parallel_seal` (parallel). Fastener threads need `fastener`. Hydraulic ports, flare, compression, face-seal, gauge and gas cylinder connections need `connection` (what seals, where, seat angle, what the thread does). Only add a new module when a real thread needs one.
- `extras`: material cautions, notes and identification tips.
- `meta`: status (`draft` or `reviewed`), reviewer, date last verified (`YYYY-MM-DD`), sources and unverified fields. A source is either a standard (`title`, `edition`) or a reference to `sources.yaml` (`ref`, `pages`, `supports`).

Tips:

- Start by copying a file from the same family, then change it.
- Sizes give the outside diameter (`major_dia_mm` or `major_dia_in`) and the pitch (`pitch_mm` or `tpi`).
- Each `do_not_mate` entry has a `thread` (a slug, or a plain name for a thread without a page), a `severity` (`critical` or `caution`) and a `reason` in plain words.
- A new thread starts as `status: draft`. It becomes `reviewed` only when a named reviewer has checked it against the standard.
- When you add a thread that is listed in `roadmap.yaml`, delete its line there. Add it to `industries.yaml` where it belongs.

## Check your change

You need Python 3 and Node (the version is in `.node-version`).

```bash
pip install -r requirements.txt
python -I validate.py
```

```bash
npm install
npm run dev
```

`validate.py` checks every thread file against the schema. `npm run dev` runs the site locally so you can look at your page; `npm run build` makes the full static site in `dist/`.

If you added or renamed a thread, also regenerate its studio render and its link-preview card (both need Playwright):

```bash
node scripts/render-specimens.mjs
node scripts/render-og.mjs
```

## Pull requests

- Make a branch from `main`. Keep one thread or one topic per pull request.
- In the description, say what changed, list your sources (standard, edition, table or clause) and say what you could not verify.
- The checks run `validate.py` and the site build on every pull request. Both must pass.
- One or two named reviewers check the change against the standard before it is merged. The reviewer then sets `meta.status: reviewed`, `meta.reviewer` and `meta.last_verified`.

## Website code

The site is built with Astro 5 and plain CSS. The only third-party script is Google Analytics, loaded after a visitor accepts cookies; do not add other third-party scripts, fonts or embeds (and if one is ever needed, update `/privacy/` and `/cookies/` first). If you change the design, keep to these rules:

- Legibility first. All sizes in rem, so the site's text-size setting works.
- Red is only for "do not mate". Use amber for other warnings.
- No all-caps labels (the Showcase page is the one exception) and no arrows on links.
- Check your change at 390 px and 1280 px wide, at text size 100% and 150%, in light and dark mode, with no sideways scrolling.
- Respect "reduce motion": nothing should move when it is on.

## Licence

The code is under the [MIT licence](LICENSE). The thread data, written content and images are under the [Creative Commons Attribution 4.0 licence (CC BY 4.0)](LICENSE-DATA.md). By opening a pull request you agree that your contribution is published under the MIT licence if it is code, and under CC BY 4.0 if it is data, written content or an image.

## Be kind

Be patient with new contributors and assume good intent. When people disagree about a value, the standard decides, so cite it.
