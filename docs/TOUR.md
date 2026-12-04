# Tour · Baroque listening atlas

Verified on Node.js 20+ with the repository root as the working directory.

## Install and check

```sh
npm ci
npm test
```

`npm test` runs curated-hash checks, catalog/audio/notation tests, then builds and runs the CSP security suite.

## Build and open

```sh
npm run build
npm run dev
```

Open http://127.0.0.1:8000. `npm run dev` rebuilds `dist/` first, then serves it on loopback only.

Preview an already-built tree without rebuilding first (after `npm run build`):

```sh
npm run preview
```

Optional smoke assertion (build + key strings in `dist/`):

```sh
npm run smoke
```

## Five-minute listening path

1. On the atlas, search **Bach** or click Leipzig on the map.
2. In the composer panel, open a local study or scroll to **Listen with the score**.
3. Choose a curated complete selection, press **Listen**, then mute or solo a coloured voice.
4. Click a note on the score to seek; set an A–B loop under **Sound, tuning & looping**.
5. Prefer a recording? Use the exact-title YouTube search link (external; not streamed here).

## Static copy

```sh
npm ci
npm run build
```

Host only the contents of `dist/`. No account, API key or database is required.
