#!/usr/bin/env bash
# Build dist/ and serve it on loopback for a short audit pass.
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${PORT:-8771}"
export PORT

node scripts/build.mjs

URL="http://127.0.0.1:${PORT}"
echo ""
echo "Baroque atlas preview: ${URL}"
echo "Serve-only of dist/ on 127.0.0.1 (Ctrl+C to stop)."
echo ""

exec node scripts/dev.mjs --dist
