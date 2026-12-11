# ThreadsAtlas

A free, open reference for industrial threads: what each one is, how it seals, where it is used, and the look-alikes it must never be mated with.

Website: [threadsatlas.com](https://threadsatlas.com) (launching soon)

## What is in it

- **One page per fitting thread** (18 so far): pipe threads (NPT, NPTF, BSPT, BSPP, NPSM), hydraulic ports (SAE ORB, ISO 6149, ISO 9974, ISO 1179), flare, cone and face-seal tube fittings, gauge and gas cylinder connections. Every page has a red "Do not mate with" box, sizes, sealing guidance, standards (with the Indian equivalent) and sources.
- **Sources**: every published document behind the data, with the pages used and which thread pages rely on it (`sources.yaml`, shown at `/sources/`).
- **On-screen gauge**: calibrate your screen with a bank card, then hold a part up to a life-size drawing of the thread.
- **Compare**: put two threads side by side and see whether they will mate.
- **Identify**: four checks with a caliper and a pitch gauge.
- **Industries**: which threads you are likely to meet in each industry.

Always confirm a thread with a pitch gauge and caliper before you buy or fit a part, and follow the component maker's instructions for pressure, gas and oxygen service.

## Contributing

Anyone can help, with or without code:

- **Found a wrong value?** Open a [data correction issue](https://github.com/varunspike/Threadatlas/issues/new?template=data-correction.md) with the right value and its source.
- **Missing a thread?** Open a [new thread issue](https://github.com/varunspike/Threadatlas/issues/new?template=new-thread.md).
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

`npm run build` writes the static site to `dist/`.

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

## Licence

Code: [MIT](LICENSE). Thread data, written content and images: © 2026 ThreadsAtlas, under [CC BY 4.0](LICENSE-DATA.md). You may reuse them, including commercially, as long as you credit ThreadsAtlas and keep the notice on the images; see [LICENSE-DATA.md](LICENSE-DATA.md) for how.
