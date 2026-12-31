#!/bin/bash
# [AV=gothic] pair.sh OUTDIR   AV: the folder of the avatar, default next. The last commit against the working files, same moments. Makes OUTDIR/judge/X_*.png and Y_*.png (shuffled), OUTDIR/key.txt (which is which: not for the judge)
# and OUTDIR/before.png and after.png for the studio.
set -e; T=$(cd "$(dirname "$0")" && pwd); mkdir -p "$1/old" "$1/judge"; R=$(cd "$1" && pwd); A=${AV:-next}
for f in engine character moves; do git -C "$T" show HEAD:./../$A/$f.js > "$R/old/$f.js"; done
if [ $((RANDOM%2)) = 0 ]; then a="$R/old" b="$T/../$A"; echo "X=before Y=after" > "$R/key.txt"; else a="$T/../$A" b="$R/old"; echo "X=after Y=before" > "$R/key.txt"; fi
draw(){ SRC=$1 node "$T/pictures.js" "$2" "$3" "$4" "$5" "$6" | { grep -v '^place ms' || true; }; }
for v in "X $a" "Y $b"; do set -- $v
  draw $2 "$R/judge/$1_full.png" "clap:2.4,dance:3.4,dance:4.3,pray:2,spin:4.6,spin:1.5" 6 "-95,-10,190,245" 1.3 &
  draw $2 "$R/judge/$1_zoom.png" "dance:3.4,pray:2,spin:4.6,stand:2,clap:1.9" 5 "-50,8,100,130" 2.6 &
  draw $2 "$R/judge/$1_sides.png" "stand:2@45,stand:2@90,stand:2@135,stand:2@180,stand:2@270,spin:2.4" 6 "-85,-10,170,245" 1.3 &
  draw $2 "$R/judge/$1_face.png" "stand:2,stand:2:smile,stand:2:${MOOD:-surprised},stand:2:sad,stand:2@30,stand:2@50,stand:2@-50,stand:2@82" 4 "-22,12,44,50" 2.2 &
  draw $2 "$R/judge/$1_boots.png" "stand:2,stand:2@45,stand:2@90,stand:2@180,dance:3.4" 5 "-32,172,64,54" 2.6 &
  draw $2 "$R/judge/$1_turn.png" "turn:3.88,turn:3.98,turn:4.05,turn:4.25,turn:4.47,turn:4.65,turn:4.97,turn:5.09,turn:5.17,turn:5.5" 5 "-85,-2,170,232" 1.5 &
  wait
done
# the whole figure, for the first glance
for v in "X $a" "Y $b"; do set -- $v; draw $2 "$R/judge/$1_whole.png" "${WHOLE:-stand:2,dance:3.4},stand:2@50,stand:2@90,stand:2@180" 5 "-110,-34,220,264" 1.5 & done; wait
L="stand:2,stand:2@45,stand:2@90,stand:2@180,dance:3.4,spin:2,turn:4.65"
draw "$R/old" "$R/before.png" "$L" 7 "-85,-2,170,232" 1 & draw "$T/../$A" "$R/after.png" "$L" 7 "-85,-2,170,232" 1 & wait
if command -v convert >/dev/null; then for f in before after; do convert "$R/$f.png" -dither None -colors 220 "PNG8:$R/$f.png"; done; fi; ls "$R/judge" "$R"
