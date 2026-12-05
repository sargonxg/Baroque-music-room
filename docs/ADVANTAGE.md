# Advantage

A source-linked Baroque listening atlas you can audit offline: composer geography, curated scores, and MIDI studies with provenance receipts — not a streaming product.

## Verify in minutes

```sh
npm ci
npm test
npm run smoke
./scripts/preview.sh
```

`./scripts/preview.sh` (also `npm run preview`) rebuilds `dist/` and serves it at
**http://127.0.0.1:8771**. Override with `PORT=…` if needed.

### What an auditor should notice in ~2 minutes

1. **Atlas with receipts** — search Bach or open Leipzig; composer panel cites
   local studies rather than a grey streaming catalog.
2. **Score + transport** — under Listen with the score, a curated piece loads
   engraved MusicXML with mute/solo voices and note-click seek (no third-party
   player iframe).
3. **Empty/error honesty** — break a filter or leave a panel idle; status text
   stays explicit instead of silent blank chrome.
4. **Static CSP build** — `dist/_headers` ships a hash-locked policy without
   `unsafe-inline`; smoke already asserted the artifact.

Publishing the same `dist/` tree: [HOSTING.md](HOSTING.md). Walkthrough:
[TOUR.md](TOUR.md).
