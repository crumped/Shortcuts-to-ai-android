#!/bin/bash
# new-avatar.sh NAME "Title" [BASE]   Sets up avatar-artifact/NAME as a copy of BASE (default gothic), with empty REFERENCE.md and PLAN.md.
# Opens standing, calm and on plain ground. Run from anywhere inside the repository. Never overwrites a folder.
set -euo pipefail
name=${1:-}; title=${2:-}; base=${3:-gothic}; here=$(cd "$(dirname "$0")/.." && pwd); root=$(cd "$here" && git rev-parse --show-toplevel)/avatar-artifact
[[ $name =~ ^[a-z][a-z0-9-]*$ && -n $title ]] || { echo 'Use: new-avatar.sh NAME "Title" [BASE]   NAME: small letters, digits, -'; exit 1; }
[[ $title =~ ^[^\<\>\&\"]+$ ]] || { echo 'The title must not hold < > & or "'; exit 1; }
[ -f "$root/$base/character.js" ] || { echo "No avatar in $root/$base. Is this the branch with the engine?"; exit 1; }
[ ! -e "$root/$name" ] || { echo "$root/$name exists already"; exit 1; }
mkdir "$root/$name"; cp "$root/$base"/{engine,character,moves}.js "$root/$base/index.html" "$root/$name/"
if [ -f "$root/$base/scene.js" ]; then cp "$root/$base/scene.js" "$root/$name/"; fi
TITLE=$title node - "$root/$name/index.html" <<'J'
const fs = require('fs'), f = process.argv[2], t = process.env.TITLE; let s = fs.readFileSync(f,'utf8');
const swap = (what, a, b, must=true) => {if (must&&!a.test(s)) console.log('LOOK: not found in index.html, change it by hand:',what); s = s.replace(a,b)};
swap('title',/<title>[^<]*<\/title>/,() => `<title>${t}</title>`); swap('heading',/<h1>[^<]*<\/h1>/,() => `<h1>${t}</h1>`);
swap('description',/(name="claude:search" content=")[^"]*/,(_,a) => `${a}${t}: a full-body pixel-art character that turns, moves and changes expression.`);
swap('picture text',/(id="view" role="img" aria-label=")[^"]*/,(_,a) => `${a}Pixel-art character: ${t}`);
swap('first move',/actor\.setMove\('[a-z]+'\)(; actor\.setMood\('[a-z]+'\))?; setup\(\)/,"actor.setMove('stand'); setup()",false);
if (/inScene = true/.test(s)){swap('scene off',/inScene = true/,'inScene = false'); swap('scene button',/id="scene" aria-pressed="true"/,'id="scene" aria-pressed="false"'); swap('plain ground',/class="stage" id="stage"/,'class="stage plain" id="stage"')}
fs.writeFileSync(f,s);
J
for f in REFERENCE PLAN; do TITLE=$title NAME=$name BASE=$base DAY=$(date -u +%F) node -e 'const e=process.env;process.stdout.write(require("fs").readFileSync(0,"utf8").replace(/@(TITLE|NAME|BASE|DATE)@/g,(_,k)=>k==="DATE"?e.DAY:e[k]))' < "$here/assets/$f.md" > "$root/$name/$f.md"; done
echo "avatar-artifact/$name is ready. It still looks like $base. Next: commit it (pair.sh compares with the last commit), fill REFERENCE.md, then stage 1."
