# Baroque · A listening atlas


**Verify in ~10 minutes:** [docs/GOLDEN_PATH.md](docs/GOLDEN_PATH.md)
[Why this repo](docs/ADVANTAGE.md)

[![CI](https://github.com/sargonxg/Baroque-music-room/actions/workflows/validate.yml/badge.svg)](https://github.com/sargonxg/Baroque-music-room/actions/workflows/validate.yml)

A quiet listening desk for Baroque keyboard study: explore **102 composers** on a
historical European map, then follow a complete score while you listen.

The curated desk has **50 pieces or named
movements: 30 Bach Inventions/Sinfonias and 20 selections across seven other
composers**. The catalog also keeps 510 linked works and 45 additional local
MIDI movements, including Bach's six Partitas.

## Run locally

Node.js 20 or later. No account, API key, database or recording subscription.

```sh
git clone https://github.com/sargonxg/Baroque-music-room.git
cd Baroque-music-room
npm ci
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:8000.

| Command | What it does |
| --- | --- |
| `npm ci` | Install dependencies (includes OpenSheetMusicDisplay 2.3.0) |
| `npm test` | Curated hashes, catalog/audio/notation checks, then CSP build tests |
| `npm run build` | Writes a static site into `dist/` |
| `npm run dev` | Rebuilds and serves `dist/` on http://127.0.0.1:8000 |
| `npm run preview` | Builds and serves `dist/` on http://127.0.0.1:8771 (`./scripts/preview.sh`) |
| `npm run smoke` | Builds and asserts `dist/` plus key UI strings |

A five-minute walkthrough with the same commands lives in [docs/TOUR.md](docs/TOUR.md).
Static publish steps: [docs/HOSTING.md](docs/HOSTING.md). Normal builds and playback
are offline; external edition and recording links need the internet. Serve over
HTTP for separately loaded scores.

## Code navigation for agents

Run `python scripts/refresh_graph.py` (or `python3`) with Python 3.11.5–3.14 and uv installed. The pinned Graphify runner indexes first-party runtime code and writes a local graph to a temporary folder outside the checkout. See [AGENTS.md](AGENTS.md) for when to refresh and how to use it.

## Try a listening study

Choose a composer on the map or in the directory. Filter by origin, musical
tradition or period. At the listening desk, choose a complete piece, press
Listen, and follow its coloured source-derived score. Click a note to seek;
mute or solo a line, slow a passage or set an A–B loop. Try harpsichord or piano.
The exact-title YouTube search link opens recorded performances separately.

The 50 curated selections use complete MusicXML study editions from pinned
Mutopia authored sources. OpenSheetMusicDisplay 2.3.0 engraves the score locally
and loads only at the listening desk. The free renderer is used with this
project's own local Web Audio transport, not its sponsored audio service.

Bach colours identify two or three **source-defined independent voices**.
Other selections distinguish source staves, which may contain multiple voices.
The additional 45 MIDI movements keep explicitly labelled MIDI-derived notation;
source tracks are not silently promoted to musical voices. The six-bar BWV 825
study remains available as a separate short example.

Source spelling, meter, rests, pickups and written-out repeats are retained in
the curated study scores. Layout and automatic beaming are modern. Editorial
marks are not all reproduced; grace notes remain visible but are unsounded,
and ornament signs are not realised by synthesis. This is a keyboard study,
not a concert recording or a historically authentic instrument simulation.

## Data and reproducibility

- `data/curated-fifty.json`: 50 pieces, edition links, sources, rights and hashes.
- `assets/curated/`: complete compressed MusicXML, study MIDI and timed note data.
- `data/curated-source-validation.json`: independent authored-source coverage checks.
- `data/composers.json` and `data/works.json`: the 102-composer/510-work atlas.
- `data/catalogue.json`: the 45 earlier source-MIDI movements.

The new assets contain 31,293 source score noteheads. Compact timing rows retain
stable note IDs, quarter offsets, measure boundaries and voice attribution;
only the selected piece is expanded in the browser. All 150 generated assets
rebuild byte-for-byte from the pinned authored sources. An ordinary build makes
no source downloads. See [data/curated-README.md](data/curated-README.md) for the
optional Python importer's reproduction commands and exact limitations.

The c. 1700 territory map is schematic. A dot identifies one working city, not
a modern nationality or birthplace. Shared-city composers remain accessible
through the directory; transitional figures, including Bach's sons, are labelled.

## Deploy a static copy

```sh
npm ci
npm run build
```

Upload only `dist/`. Step-by-step for GitHub Pages or any static host:
[docs/HOSTING.md](docs/HOSTING.md). The included Workers Static Assets
configuration disables workers.dev and version previews until you configure your
own route. Whole-host Cloudflare Access is separate from the app's security
headers. Nothing here provisions a database, activates a paid service or
establishes a spending cap.

**Owner note:** package and GitHub About currently point at this README
(`…/Baroque-music-room#readme`), not a separate live demo. A public demo URL
must be set in GitHub **About → Website**; that field cannot be changed via git.

## Rights and checks

Original runtime code is MIT; the historical map retains GPL-3.0. The optional
Python importer is GPL-3.0-or-later. Each converted music asset retains its
edition's PD, CC BY or CC BY-SA terms and named typesetter credit. The retained
OSMD licence travels with its pinned local bundle. See ATTRIBUTION.md.

`npm test` checks all 50 source/score/MIDI hashes, safe compressed-score entries,
source-note coverage, timing bounds, catalog filters, audio lifecycle, looping,
source notation and the emitted CSP. Browser captures and score alignment are
recorded separately; structural tests do not certify audible fidelity.

## Current browser view

![European composer atlas and a complete source-derived Bach score](docs/screenshots/authored-score-desktop.webp)

[Phone popup using the same score adapter](docs/screenshots/personal-popup-mobile.webp).
Captured in Chromium CI on November 12, 2026, in the personal-site integration;
the header's return link belongs to that host. This capture predates a text-only
correction of the intro count from 45 legacy movements to 50 complete listening
selections. All 50 authored scores rendered with full source-note alignment in
that run. Viewport emulation and audio lifecycle tests do not certify physical
devices, screen-reader use or concert fidelity.
