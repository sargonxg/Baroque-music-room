# Hosting · static `dist/`

This app is a static site. Publish the contents of `dist/` after a local build.
No API keys, accounts, databases or build secrets are required for the shipped
artifact.

## Build

```sh
npm ci
npm run build
```

Upload **only** the files under `dist/` (not the repository root). Keep
`_headers` with the site if the host supports Cloudflare Pages / Netlify-style
header files so the Content-Security-Policy travels with the build.

## GitHub Pages

1. Build locally (or in Actions) so `dist/` is current.
2. Publish `dist/` as the Pages source — for example a `gh-pages` branch that
   contains only the built tree, or a workflow that uploads `dist/` with
   `actions/upload-pages-artifact`.
3. In the repository **Settings → Pages**, choose that source and wait for the
   deployment URL.
4. Optionally set GitHub **About → Website** to the live Pages URL. That field
   is owner-controlled and cannot be changed via git.

Pages serves public files; do not commit private notes or credentials into
`dist/`.


## Automated Pages workflow

This repository ships `.github/workflows/pages.yml`:

1. `npm ci`
2. `npm run smoke`
3. `npm run build`
4. Upload `dist/` via `actions/upload-pages-artifact` and deploy with `actions/deploy-pages`

Enable GitHub Pages (Settings → Pages → Source: **GitHub Actions**) once, then the workflow on `main` keeps the site updated. Set **About → Website** to the Pages URL manually after the first green deploy — that field is owner-controlled.

Local verify path remains [GOLDEN_PATH.md](GOLDEN_PATH.md) (`npm run smoke` → `npm run preview`).

## Any other static host

Copy `dist/` to Cloudflare Pages, Netlify, an S3/object bucket with static
website hosting, or a plain nginx/Caddy document root. Point the host at the
folder that contains `index.html`. Prefer hosts that honour `dist/_headers`
(or paste the same CSP into the host's header UI).

The included Workers Static Assets config (`wrangler.jsonc`) does not by itself
open a public route, mint credentials or set a spending cap — configure those
separately if you use Cloudflare.

## Local check before publishing

```sh
./scripts/preview.sh
```

Opens http://127.0.0.1:8771 with the same tree you would upload.
