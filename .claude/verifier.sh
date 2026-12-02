#!/usr/bin/env bash
# Vérification du portfolio : export statique Next.js puis contrôles avant publication.
# Pas de typage (JavaScript), pas de lint ni de tests unitaires configurés : scripts/check.mjs porte les contrôles.
# Aucun secret, aucune base, aucun réseau requis hors polices Google au build.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -d node_modules ]; then
  npm ci --no-audit --no-fund
fi

npm run build
npm run check
echo "VERIFICATION OK"
