/* node check-grip.js [DIR]   For moves in which both hands hold the halberd (wield): the hands stay on the shaft, apart from each other, and the shaft never runs through the trunk. DIR: default gothic */
const fs = require('fs'), vm = require('vm'), path = require('path'), dir = path.resolve(process.argv[2]||path.join(__dirname,'../gothic')), box = vm.createContext({Math,Float32Array,Uint16Array,console,document:{},result:null});
vm.runInContext(['engine','character','moves'].map(f => fs.readFileSync(path.join(dir,f+'.js'),'utf8')).join('\n')+`
;{const she = makeCharacter(), pole = she.parts.find(s => s.kind===KIND.pole&&s!==undefined), out = [];
for (const name in MOVES){let off = 0, close = 99, clear = 99, when = 0, n = 0; for (let i=0;i<240;i++){const t = i/40, P = MOVES[name].at(t); P.breath = 0; she.place(P,i ? 1/40 : 0,t); if (!(P.wield>.99)) continue; n++;
  const b = she.bones, [low,,top] = b.spine; off = max(off,...she.state.grip); close = min(close,V.len(V.sub(b.arms[0][2],b.arms[1][2])));
  for (let y=30;y<170;y+=2) for (let k=0;k<=10;k++){const d = V.len(V.sub(Mat.at(pole.matrix,[0,y,0]),V.mix(low,top,.12+k*.07))); if (d<clear){clear = d; when = t}}}
  if (n) out.push({name,off,close,clear,when})}
result = out}`,box);
let bad = 0; for (const r of box.result){const ok = r.off<2&&r.close>14&&r.clear>9; if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL',`${r.name}: hands at most ${r.off.toFixed(1)} off the shaft, wrists at least ${r.close.toFixed(0)} apart, shaft at least ${r.clear.toFixed(1)} from the middle of the trunk (${r.when.toFixed(2)} s; wanted: 2, 14, 9)`)}
process.exit(bad ? 1 : 0);
