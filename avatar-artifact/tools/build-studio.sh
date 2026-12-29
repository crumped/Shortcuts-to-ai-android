#!/bin/sh
# Copies the drawing files beside the studio page, for publishing and for tests: build-studio.sh OUTDIR
set -e; d=$(cd "$(dirname "$0")/.." && pwd); mkdir -p "$1"; cp "$d"/next/engine.js "$d"/next/character.js "$d"/next/moves.js "$d"/studio/* "$1"/
