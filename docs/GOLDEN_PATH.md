# Golden path · smoke → preview

Canonical inspect path for Baroque music room. Advantage: [ADVANTAGE.md](ADVANTAGE.md). Hosting: [HOSTING.md](HOSTING.md).

```sh
npm ci
npm run smoke
npm run preview
```

Preview serves the built `dist/` (port **8771** by convention in this portfolio). Pages deploy uploads the same `dist/` artefact.

## Boundaries

- Showcase app; CSP/security smoke must stay green.
- Website URL on the GitHub repo is set manually after the first green Pages deploy.
