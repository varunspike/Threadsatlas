# ThreadsAtlas

A free, open-source reference for industrial fitting threads: what each one is, how it seals, where it is used, and the look-alikes it must never be mated with.

Website: **[threadsatlas.com](https://threadsatlas.com)**

ThreadsAtlas is free to use, with no accounts or paywall, and always will be. The code is MIT and the data is CC BY 4.0, so anyone can reuse it. Any ads or sponsorships will only cover running costs, will be clearly labelled and will never change the data.

## What is in it

- **One page per fitting thread** (18 so far): pipe threads (NPT, NPTF, BSPT, BSPP, NPSM), hydraulic ports (SAE ORB, ISO 6149, ISO 9974, ISO 1179), flare, cone and face-seal tube fittings, gauge and gas cylinder connections. Every page has a red "Do not mate with" box, sizes, sealing guidance, standards (with the Indian equivalent) and sources.
- **Sources**: every published document behind the data, with the pages used and which thread pages rely on it (`sources.yaml`, shown at `/sources/`).
- **On-screen gauge**: calibrate your screen with a bank card, then hold a part up to a life-size drawing of the thread.
- **Compare**: put two threads side by side and see whether they will mate.
- **Identify**: four checks with a caliper and a pitch gauge.
- **Industries**: which threads you are likely to meet in each industry.

Always confirm a thread with a pitch gauge and caliper before you buy or fit a part, and follow the component maker's instructions for pressure, gas and oxygen service. See the [disclaimer](https://threadsatlas.com/terms/#disclaimer).

## Contributing

Anyone can help, with or without code:

- **Found a wrong value?** Open a [data correction issue](https://github.com/varunspike/Threadsatlas/issues/new?template=data-correction.md) with the right value and its source.
- **Missing a thread?** Open a [new thread issue](https://github.com/varunspike/Threadsatlas/issues/new?template=new-thread.md).
- **Want to edit a page?** Each thread is one YAML file in `threads/`. Change it and open a pull request.

The key rules: every number needs a cited source (a standard or published guide, with its edition and page), write in your own words (never paste from standards or catalogues), and mark anything you have not checked as unverified.

Read the full guide in [CONTRIBUTING.md](CONTRIBUTING.md), or the short version at [threadsatlas.com/contribute](https://threadsatlas.com/contribute/).

## Run it locally

You need Python 3 and Node (version in `.node-version`).

```bash
pip install -r requirements.txt
python -I validate.py
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`. Every merge to `main` is built and published to threadsatlas.com by Cloudflare Pages, and every pull request gets its own preview link.

No secrets are needed to build the site. Google Analytics runs only on the live site (its ID is a build setting on Cloudflare, not in the code) and only after a visitor accepts cookies.

## Project layout

| Path | What it holds |
| --- | --- |
| `threads/` | One YAML file per thread: the data behind every page |
| `schema/thread.schema.yaml` | The rules each thread file must follow |
| `roadmap.yaml` | Threads planned but not yet written |
| `industries.yaml` | Which threads each industry uses |
| `validate.py` | Checks every data file against the schema |
| `src/` | The Astro site: pages, components, styles and drawing code |
| `scripts/` | Render scripts for specimen images and link-preview cards |

## Contact

- Data errors and new threads: open an issue (links above).
- Copyright, privacy, security or anything else: **admin@threadsatlas.com**. Please report security problems by email rather than in a public issue.

## Licence

Code: [MIT](LICENSE). Thread data, written content and images: © 2026 ThreadsAtlas, under [CC BY 4.0](LICENSE-DATA.md). You may reuse them, including commercially, as long as you credit ThreadsAtlas and keep the notice on the images; see [LICENSE-DATA.md](LICENSE-DATA.md) for how.
