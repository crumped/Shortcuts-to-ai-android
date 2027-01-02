#!/bin/sh
# Puts the files of the studio page together, for publishing and for tests: build-studio.sh OUTDIR
# Each avatar becomes one script with its own names, so that both can be on the page: AVATARS.silver, AVATARS.gothic
set -e; d=$(cd "$(dirname "$0")/.." && pwd); mkdir -p "$1"; cp "$d"/studio/* "$1"/
pack(){ { echo "(window.AVATARS ||= {}).$1 = (() => {"; cat "$d/$2/engine.js" "$d/$2/character.js" "$d/$2/moves.js"; echo; echo "return {V,Mat,clamp,step,makeEngine,makeCharacter,PAINT,TABLE,MOVES,MOODS,mixPose,pose}})();"; } > "$3/avatar-$1.js"; }
pack silver next "$1"; pack gothic gothic "$1"
