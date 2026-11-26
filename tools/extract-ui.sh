#!/usr/bin/env bash
# Rebuild an editable UI tree from the built frontend shipped inside lncrawl.
#
#   lncrawl/server/web/assets/*.js  (vite build output, minified, 99 chunks)
#       -> ui/assets/*.js          (app chunks decompiled to readable ESM,
#                                   vendor chunks copied verbatim)
#
# The chunk graph is already plain relative ESM, so the result runs unbundled
# in a browser: no build step, edit a file and refresh.
set -uo pipefail

SRC="$1"
DEST="$2"
WCRACK="$3"   # path to the webcrack CLI

rm -rf "$DEST"
mkdir -p "$DEST/assets" "$DEST/icons"

# --- static files ---------------------------------------------------------
cp "$SRC"/*.svg        "$DEST"/ 2>/dev/null
cp "$SRC"/manifest.webmanifest "$SRC"/version "$DEST"/ 2>/dev/null
cp "$SRC"/*.html       "$DEST"/ 2>/dev/null
cp -r "$SRC"/icons/*   "$DEST"/icons/ 2>/dev/null

# Stylesheets keep their original names: the entry chunk hard-codes
# `assets/<Name>-<hash>.css` in its __vite__mapDeps preload table, so every
# route's CSS must stay reachable under /assets/<same name>.
cp "$SRC"/assets/*.css "$DEST"/assets/

# --- js chunks ------------------------------------------------------------
decompiled=0
copied=0
failed=0

for f in "$SRC"/assets/*.js; do
  base="$(basename "$f")"
  case "$base" in
    vendor-*)
      # React / antd / redux pre-bundles: hundreds of KB of library code,
      # nothing app-specific to edit. Copied as-is.
      cp "$f" "$DEST/assets/$base"; copied=$((copied + 1)); continue ;;
  esac

  out="$(mktemp -d)"
  if "$WCRACK" "$f" -o "$out" --force >/dev/null 2>&1 && [ -f "$out/deobfuscated.js" ]; then
    cp "$out/deobfuscated.js" "$DEST/assets/$base"
    decompiled=$((decompiled + 1))
  else
    cp "$f" "$DEST/assets/$base"
    failed=$((failed + 1))
    echo "FALLBACK (kept minified): $base"
  fi
  rm -rf "$out"
done

echo "decompiled=$decompiled copied=$copied fallback=$failed"
