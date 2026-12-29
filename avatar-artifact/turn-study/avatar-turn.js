/* Study copy of the avatar drawing (round 11) with three ways to turn the body. The avatar itself is ../index.html.
   method: 'now' as today, 'slide' flat layers that slide, 'round' body parts with depth, 'drawn' the same body with a head drawn from the side */
'use strict';
let method = 'now', shading = false;
const $ = id => document.getElementById(id), {sqrt,sin,cos,PI,min,max,abs,round,floor,hypot,exp} = Math;

/* ---- Colours, dark to light, measured from the reference ---- */
const W = 200, H = 260, pal = [[0,0,0,0]], down = [0], ramps = {};
for (const [name, list] of Object.entries({
  hair:  ['#2e2030','#56455c','#83728a','#ad9db3','#d3c5d6','#eee3ee','#fffaff'],
  dress: ['#09070d','#13111a','#1e1a21','#2c2528','#3e3435','#56494a','#75686a'],
  tights:['#150d11','#271a1e','#3b282b','#533a3a','#70524d','#947268','#b89686'],
  skin:  ['#8e5a66','#bd8488','#dcaaa8','#f0cdc7','#fae5df','#fff6f1'],
  gold:  ['#5a2f10','#9a5f18','#d99a2b','#f3c455','#ffeaa0'],
  eye:   ['#1c1220','#3a2a40','#6a5874','#9b8aa6','#cfc3d6'],
  misc:  ['#0d070d','#ffffff','#b5383f','#e59a9c','#8e4452','#7a63c6','#e8707a','#74202e']
})) ramps[name] = list.map((h,i) => {pal.push([1,3,5].map(k => parseInt(h.slice(k,k+2),16)).concat(255)); down.push(name==='misc'||!i ? pal.length-1 : pal.length-2); return pal.length-1});
const [INK,WHITE,RED,BLUSH,LIP] = ramps.misc, X = {ink:INK};

/* ---- Drawing. `part` groups shapes: they share one outline and shapes inside it can be clipped to it ---- */
const buf = new Uint8Array(W*H), owner = new Uint8Array(W*H), dim = new Uint8Array(W*H);
let id = 0, box; const ids = {};
let shift = null; // while set, moves solid parts by whole pixels: (x, y) => [dx, dy]
const px = (x,y,c,clip) => {x = floor(x); y = floor(y); if (shift){const [u,v] = shift(x,y); x += u; y += v} if (x<0||y<0||x>=W||y>=H) return; const i = y*W+x; if (clip && owner[i]!==id) return;
  buf[i] = c; owner[i] = id; dim[i] = 0; if (x<box[0]) box[0]=x; if (y<box[1]) box[1]=y; if (x>box[2]) box[2]=x; if (y>box[3]) box[3]=y};
function part(name, draw, {line=X.ink, cast}={}){
  id++; ids[name] = id; box = [W,H,0,0]; const me = id; draw(); const [x0,y0,x1,y1] = box, edge = [];
  for (let y=max(0,y0-1);y<=min(H-1,y1+1);y++) for (let x=max(0,x0-1);x<=min(W-1,x1+1);x++){const i = y*W+x;
    if (owner[i]===me){ // shadow on the parts behind
      if (cast){const j = i+cast.y*W+cast.x; if (j<W*H && owner[j]!==me && !dim[j] && cast.on.some(n => ids[n]===owner[j])){buf[j] = down[buf[j]]; dim[j] = 1}}
    } else if (line && ((x&&owner[i-1]===me)||(x<W-1&&owner[i+1]===me)||(y&&owner[i-W]===me)||(y<H-1&&owner[i+W]===me))) edge.push(i)}
  for (const i of edge) buf[i] = line;
}
/* Closed smooth outline; a third value of 1 makes that point a sharp corner */
function smooth(p, closed=true){
  const out = [], n = p.length, at = i => closed ? p[(i+n)%n] : p[max(0,min(n-1,i))];
  for (let i=0;i<(closed?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2), k=b[3]?0:.5, l=c[3]?0:.5, steps=max(2,round(hypot(c[0]-b[0],c[1]-b[1])/1.5));
    for (let s=0;s<steps;s++){const t=s/steps,t2=t*t,t3=t2*t, h=[2*t3-3*t2+1,t3-2*t2+t,-2*t3+3*t2,t3-t2]; const v=[0,1,2].map(q => h[0]*(b[q]||0)+h[1]*k*((c[q]||0)-(a[q]||0))+h[2]*(c[q]||0)+h[3]*l*((d[q]||0)-(b[q]||0))); out.push(v)}}
  if (!closed) out.push([...p[n-1]]); return out;
}
/* Fills an outline. tone(c, x, y): c runs from 0 at the left edge to 1 at the right edge of each row */
let bend = null; // while set, moves every point of the shapes being drawn: (x, y) => [dx, dy]
const bent = p => bend ? p.map(q => {const [a,b] = bend(q[0],q[1]); return [q[0]+a,q[1]+b,...q.slice(2)]}) : p;
let dots_ = null; // where the pixel really lands, so the fine dots of the shading stay on the grid while a part turns
const still = tone => !bend || typeof tone!=='function' ? tone : (c,x,y) => {let u = x, v = y; for (let i=0;i<2;i++){const [a,b] = bend(u,v); u = x-a; v = y-b} dots_ = [x,y]; const k = tone(c,u,v); dots_ = null; return k}; // light stays attached to the cloth
function fill(points, tone, clip){
  tone = still(tone);
  const p = bent(smooth(points.map(q => [q[0],q[1],0,q[2]]))), ys = p.map(q => q[1]);
  for (let y=floor(min(...ys));y<=max(...ys);y++){const xs = [], Y = y+.5;
    for (let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length]; if ((a[1]<=Y)!==(b[1]<=Y)) xs.push(a[0]+(Y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
    xs.sort((a,b) => a-b);
    for (let i=0;i+1<xs.length;i+=2) for (let x=round(xs[i]);x<round(xs[i+1]);x++) px(x,y,typeof tone==='function' ? tone((x+.5-xs[i])/max(1,xs[i+1]-xs[i]),x,y) : tone, clip)}
}
/* Colour of a band pixel, looked up where the pixel was before the part turned */
function shade(tone, c, u, x, y, a, b, t, off){
  if (!bend) return tone(c,u,x,y);
  const dx = b[0]-a[0], dy = b[1]-a[1], l = hypot(dx,dy)||1; let nx = dy/l, ny = -dx/l; if (nx<0 || (nx===0&&ny<0)){nx = -nx; ny = -ny}
  dots_ = [x,y]; const k = tone(c,u,a[0]+dx*t+nx*off,a[1]+dy*t+ny*off); dots_ = null; return k;
}
/* A tapered band along a curve of [x, y, half width]. tone(c, u): c from -1 to 1 across, u from 0 to 1 along */
function band(points, tone, clip){
  const o = smooth(points,false), p = bent(o), n = p.length-1;
  for (let i=0;i<n;i++){const a=p[i],b=p[i+1], dx=b[0]-a[0], dy=b[1]-a[1], len=hypot(dx,dy)||1; let nx=dy/len, ny=-dx/len; if (nx<0 || (nx===0&&ny<0)) {nx=-nx; ny=-ny}
    for (let s=0;s<len;s+=.45){const t=s/len, x=a[0]+dx*t, y=a[1]+dy*t, w=max(.3,a[2]+(b[2]-a[2])*t), u=(i+t)/n;
      for (let q=0,m=Math.ceil(w/.22);q<=m;q++){const c = w*(2*q/m-1); px(x+nx*c, y+ny*c, typeof tone==='function' ? shade(tone,c/w,u,x+nx*c,y+ny*c,o[i],o[i+1],t,c) : tone, clip)}}}
}
const stamp = (rows, x, y, map) => {if (bend){const [u,v] = bend(x,y); x += round(u); y += round(v)} rows.forEach((r,j) => [...r].forEach((c,i) => map[c]!==undefined && px(x+i, y+j, map[c])));}
const BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5], grain = (x,y) => (BAYER[(floor(y)&3)*4+(floor(x)&3)]+.5)/16; // fine dots between two tones
const pick = (ramp, v) => ramps[ramp][max(0,min(ramps[ramp].length-1,floor(v)))];
/* Soft painted light: patches of [x, y, width, height, strength, angle] on a base tone */
const light = (ramp, base, patches, soft=.7) => (c,x,y) => {let v = base; for (const [px_,py,w,h,k,a=0] of patches){const X_ = x-px_, Y = y-py, u = (X_*cos(a)+Y*sin(a))/w, q = (Y*cos(a)-X_*sin(a))/h; v += k*exp(-(u*u+q*q))} return pick(ramp, v+(grain(...(dots_||[x,y]))-.5)*soft+.5)};
let seed = 5; const rnd = () => (seed = seed*16807%2147483647)/2147483647;

/* A bunch of hair along a spine of [x, y, half width], built from separate locks that each end in their own point.
   A lock is [o, half width, from, to, spread, tone]. o runs across the bunch: -1 is the outer, lit edge and 1 the inner,
   shaded edge. from and to are places along the spine, spread bends the tip away from the bunch, tone makes it lighter or darker */
function bunch(spine, side){
  const line = smooth(spine,false), N = line.length-1;
  const path = (o,from,to,spread=0) => Array.from({length:14},(_,i) => {const t = i/13, k = min(N,round((from+(to-from)*t)*N)), [x,y,w] = line[k], a = line[max(0,k-3)], b = line[min(N,k+3)], dx = b[0]-a[0], dy = b[1]-a[1], l = hypot(dx,dy)||1, off = (o*w+spread*t*t*t)*side;
    return [x+dy/l*off, y-dx/l*off]});
  const taper = (p,w,a=.12,b=.6) => p.map(([x,y],i) => {const t = i/(p.length-1); return [x,y,max(.3,w*(t<a ? .6+.4*t/a : t>b ? 1-((t-b)/(1-b))**1.4 : 1))]});
  const hair = (o,from,to,spread,tone,w=.5) => band(taper(path(o,from,to,spread),w,.1,.75), tone);
  const lock = ([o,w,from,to,spread,tone]) => {
    band(taper(path(o,from,to,spread),w), (c,u) => {const e = c*side, at = from+(to-from)*u, glow = exp(-(((at-.3)/.13)**2))+exp(-(((at-.68)/.12)**2));
      return pick('hair', (e<-.66 && at>.24 && o>-.6 ? 2.3 : e<-.3 ? 5.6 : e<.2 ? 6 : e<.45 ? 5 : e<.7 ? 3.6 : 2.2)+tone+(e<.3 ? glow*1.1-.4 : 0)-(at<.05 ? 1.6 : 0)-(u>.9 ? 1 : 0))});
    if (w>2.5) hair(o-.06, from+.3+rnd()*.1, to-.06, spread*.8, ramps.hair[tone<-1 ? 2 : 4], .6);                                  // one fine line inside each larger lock
  };
  return {base:(to=.8) => band(line.slice(0,floor(N*to)).map(([x,y,w],i,a) => [x,y,w*.8*min(1,(a.length-i)/12)]), ramps.hair[1]), lock, hair};
}

/* Single long hairs, each a list of points from root to tip, with a tone */
const wisps = (name, list) => part(name, () => {for (const [tone,...p] of list) band(p.map(([x,y],i) => [x,y,i>p.length-3 ? .3 : .55]), ramps.hair[tone])}, {line:0});

const ramp = (v,a,b) => {const k = max(0,min(1,(v-a)/(b-a))); return k*k*(3-2*k)};
/* Wind: still at the root, strongest at the tips, with the movement travelling down the hair */
const swing = (t, x0, y0, len, size, phase, lag=2.6) => (x,y) => {const d = hypot(x-x0,y-y0)/len, k = size*ramp(d,.12,1.15)*(.75+.25*sin(t*.43+phase)), a = t*1.75+phase-d*lag; return [k*(sin(a)+.25*sin(a*1.9)), k*.45*cos(a-.6)]};
/* Expressions: left and right eye, mouth with its corner, brows as [x, y, x, y], extra blush, breathing speed, seconds between blinks, eyes shut for this many drawings.
   Mouth letters: L lip, D inside of the mouth, 1 and 2 skin shades, B blush */
const moods = {
  calm: {eyes:[['..kkkkkkk.','.kkKbbbKkk','kk.bbaabc.','k.wWbaabcw','..wWWaacdw','..wbaaacdw','..wcbacdW.','...sddds..','...lllll..'],['.kkkkkkk..','kkKbbbKkk.','.cbbaabckk','wWbaabcw.k','wWWaacdw..','wbaaacdw..','.cbacdWw..','..sddds...','..lllll...']],
    mouth:[98,53,['1LL2','....','.22.']], brows:[], blush:0, breath:1, gap:[2.4,6], shut:1},
  smile: {eyes:[['..kkkkkkk.','.kkKbbbKkk','kk.bbaabc.','k.wWbaabcw','..wWWaacdw','..wbaacdW.','..lsdddsl.','...lllll..'],['.kkkkkkk..','kkKbbbKkk.','.cbbaabckk','wWbaabcw.k','wWWaacdw..','.baacdWw..','.lsdddsl..','..lllll...']],
    mouth:[96,52,['L......L','.LLLLLL.','..BBBB..','...22...']], brows:[], blush:1, breath:1, gap:[2.4,5.5], shut:1},
  surprised: {eyes:[['..kkkkkkk.','.kkwwwwwkk','kkwWbbbWwk','k.wbbaabcw','..WWWaabcw','..WWWaacdw','..wbaaacdw','..wWbacdW.','...wsdsw..','...lllll..'],['.kkkkkkk..','kkwwwwwkk.','kwWbbbWwkk','wbbaabcw.k','WWWaabcw..','WWWaacdw..','wbaaacdw..','.WbacdWw..','..wsdsw...','..lllll...']], up:1,
    mouth:[98,52,['.LL.','LDDL','LDDL','.LL.']], brows:[[88,36,90,35],[90,35,94,35],[103,35,107,35],[107,35,109,36]], blush:0, breath:1.7, gap:[3.5,7], shut:1},
  sad: {eyes:[['..eeeeekkk','.eeeekkKbk','.eekkKbbbc','.kkKbaabcw','kk.baaacdw','k.wWWaacdw','..wWcacdW.','..WsddWWs.','...lllll..'],['kkkeeeee..','kbKkkeeee.','cbbbKkkee.','wbbaabKkk.','wbaaacd.kk','wWWaacdw.k','.WcacdWw..','.WsddWWs..','..lllll...']],
    mouth:[97,53,['.LLLL.','L....L','..22..']], brows:[[88,38,94,35],[103,35,109,38]], blush:0, breath:.8, gap:[2,4.5], shut:3},
  sleepy: {eyes:[['..........','..eeeeeee.','.eeeeeeeee','.eeeeeeeee','...kkkkkkk','.kkKaabbk.','kk.baacds.','...sddds..','...lllll..'],['..........','.eeeeeee..','eeeeeeeee.','eeeeeeeee.','kkkkkkk...','.kbbaaKkk.','.sbaacd.kk','..sddds...','..lllll...']],
    mouth:[98,53,['.LL.','.DD.','.22.']], brows:[], blush:0, breath:.65, gap:[1.4,3.2], shut:9}};
/* Eyelids for a blink, used with every expression */
const lids = {
  half:[['..........','..eeeeeee.','.eeeeeeeee','.kkkkkkkk.','kkKbbbbKkk','k.wWaacdw.','..wbaacdw.','...sddds..','...lllll..'],['..........','.eeeeeee..','eeeeeeeee.','.kkkkkkkk.','kkKbbbbKkk','.wWaacdw.k','.wbaacdw..','..sddds...','..lllll...']],
  shut:[['..........','..........','...lllll..','..........','..........','k........k','kkk....kk.','..kkkkkk..','...l.l.l..'],['..........','..........','..lllll...','..........','..........','k........k','.kk....kkk','..kkkkkk..','..l.l.l...']]};

/* Breath, 0 empty to 1 full: 1.7 s in, 2.3 s out, 0.8 s rest */
const breathAt = t => {const s = t%4.8; return s<1.7 ? ramp(s,0,1.7) : 1-ramp(s,1.7,4)};
/* How a breath moves the body: shoulders and ribs lift, the ribs widen, the waist stretches, the hips stay */
const chest = b => (x,y) => [b*1.3*(x-100)/16*ramp(y,64,76)*(1-ramp(y,82,97)), -b*1.7*(1-ramp(y,82,108))];
const arm = (b,side) => (x,y) => [b*side*1.3*ramp(y,64,78)*(1-ramp(y,84,108)), -b*(1.7-1.1*ramp(y,82,112))];

/* ---- Skeleton. Bones keep their length and can only turn at joints. Positions are those of the standing pose; L is the left of the screen ---- */
const joints = {pelvis:[100,112], waist:[100,98], neck:[100,60], head:[100,18],
  shoulderL:[80,69], shoulderR:[120,69], hipL:[85.5,130], hipR:[114.7,130], kneeL:[79.4,171], kneeR:[116.6,171], ankleL:[73,212], ankleR:[119.4,212]};
const armRest = {stand:[[72,92],[53,108]], hips:[[59,95],[83,106]], up:[[78,94],[97,85]]};                                       // elbow and wrist, left side; the right side is the mirror image
const tailRest = {L:[[83,20],[77.5,22.5],[72,33],[64,45],[50,54.5],[35,63.5],[25,76],[22,90],[28,104]], R:[[117,20],[122.5,22.5],[128.6,33],[137.4,46],[145.6,59],[150,72],[149.6,86],[145,101]]};
/* How far each joint may turn, in degrees from the standing pose. Clockwise is positive. knee: how much of its length a leg may lose by bending towards the viewer */
const limits = {pelvis:[-12,12], waist:[-14,14], neck:[-15,15], forearm:[0,60], hip:[-28,28], tail:[-40,35], knee:[.82,1], look:[-2,2], lift:[0,8], sink:[0,9]};
const allow = (joint, v) => max(limits[joint][0],min(limits[joint][1],v));
const turn = ([x,y], a) => {const s = sin(a*PI/180), c = cos(a*PI/180); return [x*c-y*s,x*s+y*c]}, plus = (a,b) => [a[0]+b[0],a[1]+b[1]], minus = (a,b) => [a[0]-b[0],a[1]-b[1]], mix = (a,b,u) => [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u], far = (a,b) => hypot(a[0]-b[0],a[1]-b[1]);
const pivot = (from, to, a) => p => plus(to,turn(minus(p,from),a));                                                            // a stiff bone: turns by a and moves its joint
/* A stiff bone given by its two ends, before and after */
const between = (a,b,a2,b2,thin=1) => {const l = far(a,b), k = far(a2,b2)/l, ux = (b[0]-a[0])/l, uy = (b[1]-a[1])/l, l2 = far(a2,b2)||1, vx = (b2[0]-a2[0])/l2, vy = (b2[1]-a2[1])/l2;
  return ([x,y]) => {const dx = x-a[0], dy = y-a[1], m = (dx*ux+dy*uy)*k, n = (-dx*uy+dy*ux)*thin; return [a2[0]+vx*m-vy*n,a2[1]+vy*m+vx*n]}};
const toBone = (p,a,b) => {const dx = b[0]-a[0], dy = b[1]-a[1], t = max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy))); return [far(p,[a[0]+dx*t,a[1]+dy*t]),t]};
/* Two bones with a joint between them: each point follows the nearer bone, with a short soft zone at the joint */
const limb = ([a,b,c],[a2,b2,c2],zone=6,thin=1) => {const one = between(a,b,a2,b2,thin), two = between(b,c,b2,c2,thin); return p => mix(one(p),two(p),ramp(toBone(p,a,b)[0]-toBone(p,b,c)[0],-zone,zone))};
/* Where the elbow has to be when the shoulder and wrist are given */
const elbowAt = (s,w,upper,fore,side) => {const d = max(abs(upper-fore)+4,min(upper+fore-.5,far(s,w))), a = Math.acos((upper*upper+d*d-fore*fore)/(2*upper*d))*180/PI, l = far(s,w)||1; return plus(s,turn([(w[0]-s[0])/l*upper,(w[1]-s[1])/l*upper],-side*a))};
/* A chain of small bones, for a tail. angle(u) is the turn at u, 0 root to 1 tip */
const chain = (rest, root, turnAt) => {const table = Array.from({length:17},(_,i) => turnAt(i/16)), angle = u => {const k = max(0,min(15.999,u*16)), i = floor(k); return table[i]+(table[i+1]-table[i])*(k-i)}, n = rest.length-1, now = [root]; for (let i=0;i<n;i++) now.push(plus(now[i],turn(minus(rest[i+1],rest[i]),angle((i+.5)/n))));
  const map = p => {let best = [1e9,0,0]; for (let i=0;i<n;i++){const [d,t] = toBone(p,rest[i],rest[i+1]); if (d<best[0]) best = [d,i,t]} const [,i,t] = best, c = mix(rest[i],rest[i+1],t); return plus(mix(now[i],now[i+1],t),turn(minus(p,c),angle((i+t)/n)))};
  return {map,now}};

/* ---- Moves, measured from a video of the same character. at(T) gives the pose T seconds after the start.
   x: pelvis sideways, sink: pelvis down, pelvis, waist, neck: turn of that joint, look: face turned to a side, far: arm turned away from the viewer, shrugL and shrugR: shoulder down,
   footL, footR: ankle positions, liftL, liftR: foot off the floor, knee: knees sideways, forearmL and R: forearm swings open, tailL, tailR, veil: turn of the hair and veil ---- */
const REST = {x:0,sink:0,pelvis:0,waist:0,neck:0,look:0,far:0,shrugL:0,shrugR:0,footL:73,footR:119.4,liftL:0,liftR:0,knee:0,forearmL:0,forearmR:0,tailL:0,tailR:0,veil:0};
/* Repeating key poses [time, value], soft in and out. Gives the value and how far through a change it is */
const keys = (t, period, list) => {t = ((t%period)+period)%period; let a = list.at(-1), b = list[0], t0 = a[0]-period, t1 = b[0];
  for (let i=0;i<list.length;i++) if (t>=list[i][0]){a = list[i]; b = list[(i+1)%list.length]; t0 = a[0]; t1 = i+1<list.length ? b[0] : b[0]+period}
  const u = ramp(t,t0,t1); return [a[1]+(b[1]-a[1])*u, a[1]===b[1] ? 0 : 4*u*(1-u)]};
const YAW = 34, turned = s => ({...REST,yaw:YAW*s,x:7*s,sink:2.5*s*s,pelvis:-3*s,waist:1*s,neck:5*s,look:round(1.7*s),far:s,shrugL:-1.2*s,shrugR:1.2*s,footL:s>0 ? 88+28*s : 88-8*s,footR:s>0 ? 112-8*s : 112+28*s,knee:2.5*s,tailL:-18+9*s,tailR:5+9*s,veil:3*s});
/* Half width of the body at each height, for the turn */
const girth = [[60,20],[65,21],[74,19],[83,14],[90,11],[97,10.6],[104,13],[110,16.7],[119,21],[127,24],[140,22]];
const widthAt = y => {let i = 0; while (i<girth.length-2 && y>girth[i+1][0]) i++; const [a,p] = girth[i], [b,q] = girth[i+1]; return p+(q-p)*max(0,min(1,(y-a)/(b-a)))};
/* Half depth of the body at each height, and how far forward it sits */
const depths = [[60,6,0],[66,8,-1],[78,12.5,2.5],[90,9,0],[97,8.5,0],[108,11,-1.5],[119,14,-3.5],[127,15,-3],[140,14,-2]];
const depthAt = y => {let i = 0; while (i<depths.length-2 && y>depths[i+1][0]) i++; const [a,...p] = depths[i], [c,...q] = depths[i+1], u = max(0,min(1,(y-a)/(c-a))); return p.map((v,k) => v+(q[k]-v)*u)};
/* Float and spin, timed from the second video: wings, two turns, wings. It repeats after SPIN seconds */
const SPIN = 5.6, spinYaw = T => -720*ramp(((T%SPIN)+SPIN)%SPIN,1.1,3), wrap = a => ((a+180)%360+360)%360-180;
const floating = (yaw, extra) => ({...REST,yaw:wrap(yaw),speed:0,wing:32,kneeL:0,kneeR:0,...extra});
const moves = {
  spin: {arms:'wings', face:'smile', at:T => {const speed = min(1,abs(spinYaw(min(SPIN-.001,T%SPIN+.03))-spinYaw(max(0,T%SPIN-.03)))/.06/560), k = list => keys(T,SPIN,list)[0];
    return floating(spinYaw(T),{speed,turnAt:spinYaw,wing:k([[0,70],[.35,26],[.75,88],[1.15,28],[2.9,24],[3.4,88],[4,26],[4.6,88],[5.1,80]]),kneeL:k([[0,0],[3.2,0],[3.7,15],[4.3,0]]),kneeR:k([[0,14],[.4,2],[.8,16],[1.2,0],[4.3,0],[4.8,16]])})}},
  round: {arms:'wings', face:'smile', at:a => floating(a,{turnAt:() => a,kneeR:4})},
  stand: {at:() => REST},
  clap: {arms:'up', face:'smile', at:T => {const o = keys(T/1.25*10,10,[[0,0],[1.4,0],[4.6,1],[6.6,1],[9.4,0]])[0], s = sin(PI*T/1.25);
    return {...REST,x:2*s,sink:1.5*(1-o),pelvis:-1.6*s,waist:2.4*s,neck:2.5*s-2*o,look:s>.5 ? 1 : s<-.5 ? -1 : 0,footL:84,footR:112,knee:1.5*s,forearmL:12*o,forearmR:36*o,tailL:-19+4*s,tailR:6+4*s,veil:-2*s,sing:o>.75 ? 2 : o>.25 ? 1 : 0}}},
  /* Step-touch: one foot joins the other, then the other steps out. Times are in eighths of a second */
  dance: {arms:'hips', face:'smile', at:T => {const t = T*8, s = keys(t,12,[[.8,1],[2.8,.05],[4,-.05],[6,-1],[7.4,-1],[9.2,-.05],[10.2,.05],[11.8,1]])[0];
    const [footL,l] = keys(t,12,[[2,110],[3,88],[4.9,88],[5.9,66],[7.6,66],[8.5,88],[9.8,88],[10.8,110]]), [footR,g] = keys(t,12,[[1,132],[2,110],[3.9,110],[4.9,88],[8.5,88],[9.4,110],[10.8,110],[11.8,132]]);
    return {...REST,x:11*s,sink:5*s*s,pelvis:-5*s,waist:1.5*s,neck:7*s,look:round(1.7*s),far:s,shrugL:-1.8*s,shrugR:1.8*s,footL,footR,liftL:5*l,liftR:5*g,knee:2.5*s,tailL:-18+16*s,tailR:5+14*s,veil:5*s}}},
  /* Turning step, timed from the video: front, right for 3/8 s, front, left. yaw is the turn of the whole body in degrees, positive to the right of the screen */
  turn: {arms:'hips', face:'smile', at:T => {const t = T*8, s = keys(t,12,[[0,0],[1.6,1],[4.4,1],[6.2,0],[7,0],[8.6,-1],[10.6,-1]])[0];
    const [footL,l] = keys(t,12,[[0,88],[1.6,116],[4.6,116],[6,88],[7.2,88],[8.4,96],[10.6,96],[11.6,88]]), [footR,g] = keys(t,12,[[.2,112],[1.4,104],[4.6,104],[5.8,112],[7,112],[8.6,84],[10.6,84],[12,112]]);
    return {...turned(s),footL,footR,liftL:4*l,liftR:4*g}}},
  angle: {arms:'hips', face:'smile', at:s => turned(s)},
  pray: {arms:'up', face:'calm', at:T => {const s = sin(PI*T);
    return {...REST,x:5*s,sink:2.2*s*s,pelvis:-4*s,waist:5.5*s,neck:-4*s,footL:86,footR:111,knee:3*s,tailL:-19+6*s,tailR:6+5*s,veil:2*s,lid:'shut'}}}};
let skeleton = {}, bones = false; // joints of the last drawing, for the Joints button and the checks
const songs = [[97,53,['L....L','.LLLL.','..22..']],[97,52,['LLLLLL','.LDDL.','..BB..']],[97,52,['LLLLLL','LDDDDL','LDBBDL','.LBBL.']]];

/* Shows the joints and bones of the last drawing on top of it */
function drawBones(){
  id = 250; const {pelvis,waist,neck,head,legs,chains,arms} = skeleton, bone = (a,b,c) => {const n = Math.ceil(far(a,b)*2); for (let i=0;i<=n;i++) px(...mix(a,b,i/n),c)}, joint = p => {for (let y=-1;y<2;y++) for (let x=-1;x<2;x++) px(round(p[0])+x,round(p[1])+y,x||y ? INK : WHITE)};
  const path = (list,c) => {list.forEach((p,i) => i && bone(list[i-1],p,c)); list.forEach(joint)};
  for (const n of ['L','R']){path(chains[n].now,ramps.misc[6]); if (arms[n]){bone(neck,arms[n].now[0],ramps.gold[3]); path(arms[n].now,ramps.gold[3])} bone(pelvis,legs[n].now[0],ramps.gold[3]); path(legs[n].now,ramps.gold[3])}
  path([pelvis,waist,neck,head],ramps.gold[4]);
}

function draw(t=0, lid='', b=0, mood='calm', move='stand', T=0){
  const M = moods[mood], pose = moves[move].at, P = pose(T), yaw = method==='now' ? 0 : P.yaw||0, sn = sin(yaw*PI/180), cs = cos(yaw*PI/180), F = yaw<0 ? -1 : 1, solid = method==='round'||method==='drawn', aside = solid && abs(yaw)>11, drawnHead = method==='drawn' && abs(yaw)>13, nearSide = F>0 ? 'L' : 'R', farSide = F>0 ? 'R' : 'L', arms = moves[move].arms, J = joints, both = (...f) => (x,y) => f.reduce((a,g) => {const [u,v] = g(x,y); return [a[0]+u,a[1]+v]},[0,0]);
  const go = (map, first) => (x,y) => {let p = [x,y]; if (first) p = plus(p,first(x,y)); const q = map(p); return [q[0]-x,q[1]-y]};                    // a bone as a bend, after breathing or wind
  lid = P.lid||lid;
  /* The turn. rot moves a point that lies z in front of the axis. bodyTurn slides the front of the body around it while the outline only gets narrower, bust and hip come forward */
  const rot = ([x,y],z=0) => solid ? [100+(x-100)*cs+z*sn,y] : [x,y];
  const bodyTurn = ([x,y]) => {if (!solid) return [x,y]; const w = widthAt(y), deep = y<62 ? 6 : max(9,w*.7), d = x-100, u = max(-1.05,min(1.05,d/w)), hump = (a,b,c) => ramp(y,a,b)*(1-ramp(y,b,c));
    return [100+d*sqrt(cs*cs+(deep*sn/w)**2)+sn*deep*.8*(1-u*u)+sn*6*max(0,u*F)*hump(68,79,90)-sn*4*max(0,-u*F)*hump(104,121,140),y]};
  const hipAt = n => {const [x,y] = J['hip'+n]; return solid ? [100+(x-100)*(1-.42*abs(sn)/.56),y] : [x,y]};
  const chestZ = method==='slide' ? 5*sn : 0;
  /* Spine: pelvis, chest and head are stiff; the dress folds only in a short zone at the waist */
  const pa = allow('pelvis',P.pelvis), ca = pa+allow('waist',P.waist), ha = ca+allow('neck',P.neck), at0 = pivot(J.pelvis,plus(J.pelvis,[P.x,0]),pa),
    reach = max(...['L','R'].map(n => {const h = at0(hipAt(n)), l = far(J['hip'+n],J['knee'+n])+far(J['knee'+n],J['ankle'+n])-.05; return J['ankle'+n][1]-P['lift'+n]-sqrt(l*l-(P['foot'+n]-h[0])**2)-h[1]})), // legs spread wide pull the body down
    pelvis = pivot(J.pelvis,plus(J.pelvis,[P.x,allow('sink',max(P.sink,reach))]),pa), waist = pelvis(J.waist), chestBone = pivot(J.waist,waist,ca), neck = chestBone(J.neck), headBone = pivot(J.neck,neck,ha);
  const torso = p0 => {const p = bodyTurn(p0); return mix(chestBone(p),pelvis(p),ramp(p[1],91,107))}, upper = go(p => plus(chestBone(bodyTurn(p)),[chestZ,0])), hx = round(neck[0]-J.neck[0]+(solid ? 4*sn : 0)), hy = round(neck[1]-J.neck[1]), hs = sin(ha*PI/180);
  const head = (x,y) => {const u = round(-(y-60)*hs); return [hx+u,hy+round((x+u-100)*hs)]};                                                      // turns the face without losing a pixel
  /* Legs: the foot is placed first, then the knee goes where two bones of fixed length allow it */
  const legs = {}; for (const n of ['L','R']){const rest = [J['hip'+n],J['knee'+n],J['ankle'+n]], hip = pelvis(hipAt(n)), a1 = far(rest[0],rest[1]), a2 = far(rest[1],rest[2]);
    const swing_ = a => Math.atan2(a[0]-hip[0],a[1]-hip[1])*180/PI, ankle = [P['foot'+n],rest[2][1]-allow('lift',P['lift'+n])], side = allow('hip',swing_(ankle)), d = max(limits.knee[0]*(a1+a2),min(a1+a2,far(hip,ankle)));
    const end = plus(hip,[sin(side*PI/180)*d,cos(side*PI/180)*d]), slack = a1+a2-d, knee = plus(mix(hip,end,a1/(a1+a2)),[max(-3,min(3,P.knee))*min(1,slack/3),0]); legs[n] = {rest,now:[hip,knee,end],map:limb(rest,[hip,knee,end],5)}}
  /* Tails and veil: every bone of the chain does what the head did a little earlier, later towards the tip */
  const tail = n => chain(tailRest[n],headBone(tailRest[n][0]),u => {const Q = pose(T-.06-u*.26); return allow('tail',Q['tail'+n]*(.55+.65*u))}), chains = {L:tail('L'),R:tail('R')};
  const veilTurn = pose(T-.15).veil, veil = p => {const q = mix(headBone(p),chestBone(p),ramp(p[1],44,64)), c = chestBone([p[0]<100 ? 82 : 118,62]); return plus(c,turn(minus(q,c),veilTurn*ramp(p[1],62,84)))};
  const axis = headBone([100,20])[0], hairTurn = map => solid ? p => {const q = map(p), d = q[0]-axis, k = min(1,abs(sn)/.56); return [axis+(d*F>0 ? F*(abs(d)*(1-k)+(9+.5*abs(d))*k) : d*cs-(4+.3*abs(d))*sn),q[1]]} : p => {const q = map(p); return method==='slide' ? [q[0]-6*sn,q[1]] : q};
  const veilMap = solid ? p => {const q = veil(p), d = q[0]-axis; return [axis+d*cs-(5+(d*F>0 ? .35*abs(d) : 0))*sn,q[1]]} : veil;
  const D = ramps.dress, line = (p,tone,w=.5) => band(p.map(([x,y,v]) => [x,y,v||w]),tone,true);
  /* Head seen from the side she turns to. Drawn once, facing right, and mirrored for the left; without the hairpin there, which sits on one temple only.
     Positions of ear, eyes, chin and hair edge are measured from the video. Every expression works on it */
  const sideHead = () => {
    const S = ramps.skin, E = ramps.eye; bend = null;
    shift = (x,y) => {const X_ = F<0 ? 199-x : x, [u,v] = head(X_,y); return [X_-x+u,v]};
    part('hood', () => fill([[84,62],[79.6,55],[78.6,43],[80,30],[85.4,20.6],[93,16.2],[101,15.2],[108,16.8],[113.4,20.5],[117,29],[117.4,44],[115.6,58],[108,62],[96,61]], light('dress',1,[[89,19,7,2.4,2.4,-.5],[80.6,38,1.6,10,1.7]])), {cast:{on:['tailL','tailR','collar'],x:0,y:1}});
    part('earringFar', () => stamp(['.3.','434','321','.2.'],109,53,{4:ramps.gold[4],3:ramps.gold[3],2:ramps.gold[2],1:ramps.gold[1]}));
    part('face', () => {
      fill([[88,30],[87,43],[88.4,47.6],[91.6,51.6],[96,55],[100.6,57.8],[103.6,58.6],[106.4,57],[109,53.8],[110.8,50.4],[111.2,46.6],[110.4,42.6],[111,30],[100,24]], light('skin',4.3,[[89.4,49,3.4,5,-1.3],[101,57,6,1.3,-1],[96,50.6,6,3.2,.7],[101,42.4,13,1.6,-.9]],.45));
      for (const [x,y] of [[93,50],[94,50],[95,50],[94,51],[95,51],[109,50],[110,49]]) px(x,y,S[2],true); px(94,50,BLUSH,true); px(96,51,BLUSH,true);
      if (M.blush) for (const [x,y] of [[92,49],[94,49],[93,50],[95,50],[92,51],[94,51],[109,49],[108,50],[110,50]]) px(x,y,BLUSH,true);
      px(106,48,S[2]); px(106,49,S[2]); px(105,50,S[1]);
      const mouth = P.sing!==undefined ? songs[P.sing] : M.mouth, rows = mouth[2].map(r => r.length>6 ? r.slice(0,-1) : r); stamp(rows,mouth[0]+5,mouth[1]+1,{L:LIP,D:ramps.misc[7],B:BLUSH,1:S[1],2:S[2]});
    }, {line:S[0], cast:{on:['neck','collar','tie'],x:1,y:3}});
    part('ear', () => {fill([[89,40.4],[85.4,39.6],[83.4,42],[83.8,46],[86,49.6],[88.6,49.8]], S[3]); for (const [x,y,c] of [[85,42,1],[86,42,1],[86,43,1],[87,44,1],[86,45,2],[87,46,2],[84,41,4]]) px(x,y,S[c])}, {line:S[0]});
    part('hair', () => {
      fill([[88.4,41],[86.4,37],[86.4,31],[89.4,24.6],[95.4,20.4],[102.4,18.8],[109.4,20],[115,24.6],[118.2,33],[118.6,47],[117,54,1],[114.6,48],[112.6,42],[107,42.4],[101,41.6],[97.6,39],[95.6,34.6],[92.6,38.4]],
        light('hair',4.9,[[105,28,8,5,1.5],[102,19.8,12,1.7,-2.4],[117,34,2.2,13,-1.6],[90,31,3.4,8,-1.5,.4],[96,23,5,2,.8,-.5]],.5));
      const V = (x,apex,w,lean,t) => band([[x-lean,apex,.25],[x-lean*.4,(apex+42)/2,w*.45],[x,42,w]], (c,u) => ramps.hair[u<.3 ? 3 : c<-.2 ? t+1 : t]);
      V(100.6,32,.8,-2,1); V(103.8,34.5,.8,-.8,2); V(107,31,.8,-.3,1); V(110,34,.9,.3,1);
      /* strands drawn back from the parting to the ear, and the fringe falling forward */
      for (const [t,...p] of [[3,[101,20.6],[93.6,25],[89.6,32],[88.8,39]],[2,[102,21],[96,26],[92,32],[91,38]],[6,[101.6,20.8],[95,25.4],[90.8,32],[90,38]],[3,[103,21],[98,27],[96,33],[97,38]],[6,[104,22],[100,28],[99,36]],[6,[105.6,22],[104,30],[105,39]],[6,[107.6,23],[108.6,31],[108.6,39]],[4,[109.4,24],[111,31],[111.6,40]]]) line(p.map(([x,y],i,a) => [x,y,i===0||i===a.length-1 ? .25 : .5]),ramps.hair[t]);
      band([[111,24,.8],[114,33,1.7],[114.4,44,1.4],[113.4,51,.4]], (c,u) => pick('hair',5.2+(c>.4 ? -2 : 0)-(u>.85 ? 1 : 0))); band([[114.4,26,.6],[117,35,1.1],[117.2,46,.9],[116.6,53,.4]], (c,u) => pick('hair',3.2-(u>.85 ? 1 : 0)));
      if (F<0) for (const [t,w,...p] of [[4,1.6,[97,25],[91,31],[89.6,38],[90.4,46]],[6,1.2,[99,26],[94,32],[92.4,38],[93,43]]]) band(p.map(([x,y],i) => [x,y,i===3 ? .35 : w]),ramps.hair[t]);  // on this side the hair covers the temple
    }, {line:ramps.hair[0], cast:{on:['face','ear'],x:0,y:1}});
    id = ids.face;
    {const m = {k:INK,K:E[1],w:S[5],W:WHITE,s:E[4],a:E[0],b:E[1],c:E[2],d:E[3],l:S[2],e:S[3]}, [l,q] = lid ? lids[lid] : M.eyes, y = lid || !M.up ? 40 : 39;
      for (const d of [-1,1,0]) for (const [x0,y0,x1,y1] of M.brows) for (let x=x0;x<=x1;x++) if (x+4<112) px(x+4,round(y0+(y1-y0)*(x-x0)/(x1-x0))+d,ramps.hair[d ? 5 : 0]);
      stamp(l,91,y,m); stamp(q.map(r => r.slice(1,-2)),104,y,m)}
    id = max(...Object.values(ids));
    if (F>0) part('pin', () => stamp(['..h..','..r..','hrgrr','..r..','..r..','..d..'],91,30,{r:RED,h:ramps.misc[6],d:ramps.misc[7],g:ramps.gold[4]}), {line:ramps.hair[0]});
    part('bowNear', () => fill([[80.8,18.6],[83.6,17.8],[84.4,21.4],[83.6,25.6],[81,26],[80,22]], light('dress',1.6,[[82,20.6,1.4,2.4,2.4]])));
    part('earringNear', () => stamp(['...3...','..434..','.3.3.2.','4433321','.3.2.1.','..322..','...2...','...1...'],83,51,{4:ramps.gold[4],3:ramps.gold[3],2:ramps.gold[2],1:ramps.gold[1]}));
  };
  const frontHead = () => {
  shift = head;
  /* Front head: with depth the features slide around it, as flat layers only the face moves */
  const slide = method==='slide' ? 4*sn : 0, headTurn = solid ? (x,y) => {const u = max(-1,min(1,(x-100)/19)); return [sn*11*(1-u*u),0]} : null, at = (x,y) => headTurn ? round(headTurn(x,y)[0]) : round(slide);
  bend = headTurn;
  part('hood', () => fill([[82.6,58],[80.6,44],[81.4,30],[86.6,20.5],[94,16.4],[100,15.6],[106,16.4],[114,20.5],[118.8,30],[119.4,44],[117.6,58],[111,62],[104,60],[96,60],[89,62]], light('dress',1,[[92,18,7,2.4,2.4,-.3],[82,38,1.4,9,1.6],[117.8,38,1.2,9,1.2]])), {cast:{on:['tailL','tailR','collar'],x:0,y:1}});
  part('ear', () => {fill([[87,41],[83.4,40.6],[82,43.6],[83,47.6],[85.4,50.4],[88,50]], ramps.skin[3]); for (const [x,y,c] of [[84,43,1],[84,44,1],[85,45,1],[84,46,2],[85,47,2],[83,42,4],[84,49,-1],[84,50,-2]]) px(x,y,c<0 ? ramps.gold[c===-1 ? 3 : 2] : ramps.skin[c])}, {line:ramps.skin[0]});
  part('face', () => { // turned a little towards the right of the screen
    fill([[85.6,29],[85.4,43],[86.2,48.6],[88.8,52],[92.6,54.8],[96.6,57],[99.4,58.2],[102,57],[105.4,54.8],[108.8,51.8],[110.8,48],[111.4,42],[111,30],[99,24]],
      light('skin',4.2,[[110.4,50,2.6,6,-1.3],[102,56.4,6,1.3,-1],[92,50.6,6,3.4,.6],[98.6,42.4,13,1.6,-.9]],.45));
    for (const [x,y] of [[87,50],[88,50],[89,50],[90,50],[88,51],[89,51],[106,50],[107,50],[108,50],[107,51]]) px(x+at(x,y),y,ramps.skin[2],true); px(88,50,BLUSH,true); px(90,51,BLUSH,true); px(107,50,BLUSH,true);
    const look = method==='now' ? allow('look',P.look) : at(100,50); px(100+look,49,ramps.skin[2]); px(100+look,50,ramps.skin[1]);
    if (M.blush) for (const [x,y] of [[87,49],[89,49],[88,50],[90,50],[87,51],[89,51],[106,49],[108,49],[107,50],[109,50],[106,51],[108,51]]) px(x,y,BLUSH,true);
    const mouth = P.sing!==undefined ? songs[P.sing] : M.mouth; bend = null; stamp(mouth[2],mouth[0]+look,mouth[1],{L:LIP,D:ramps.misc[7],B:BLUSH,1:ramps.skin[1],2:ramps.skin[2]}); bend = headTurn;
  }, {line:ramps.skin[0], cast:{on:['neck','collar','tie'],x:1,y:3}});
  part('hair', () => {
    fill([[90.4,40],[89,34],[86,31.5],[85.4,28],[88.6,23.4],[94,20.6],[100,19.6],[107,20.8],[113.4,25],[116.6,33],[116.8,46],[114.6,49],[112.8,42],[109,41.4],[100,41.4],[94,41.4]],
      light('hair',4.9,[[98,27.5,9,5,1.5],[100,20.4,13,1.7,-2.6],[115.6,33,2.2,13,-1.4],[86.6,29,2,4,-1.2]],.5));
    const V = (x,apex,w,lean,t) => {const h = 41.5-apex; band([[x-lean,apex,.25],[x-lean*.4,apex+h*.5,w*.45],[x,41.5,w]], (c,u) => ramps.hair[u<.3 ? 3 : c<-.2 ? t+1 : t])}; // gaps that open downwards
    V(92.8,31.5,.8,-.5,1); V(96.4,34.5,.9,-.2,2); V(99.8,30.5,.8,0,1); V(103.4,34,1,.2,1); V(106.8,30,.8,.4,1); V(110.6,32.5,.9,.6,1);
    for (const [x,a,b,l,t] of [[94.6,28,34,-.4,4],[101.6,27,35,.1,4],[108.6,28,36,.6,3],[90.8,29,38,-.8,6],[92.4,25,33,-.7,6],[107.4,25,33,.5,6],[95.4,24,32,-.4,6],[97.2,29,40,-.2,6],[101,28,39,0,6],[105,33,40,.2,6],[102.8,23.6,31,.2,6]]) line([[x-l,a,.25],[x-l*.3,(a+b)/2,.45],[x,b,.25]],ramps.hair[t]);
    const L = (p,w,t) => band(smooth(p.map(([x,y]) => [x,y,0]),false).map((q,i,a) => {const u = i/(a.length-1); return [q[0],q[1],max(.35,w*(u<.6 ? 1 : 1-(u-.6)/.4))]}), (c,u) => pick('hair', t+(c>.4 ? -2 : c<-.6 ? -1 : 0)-(u>.85 ? 1 : 0)));
    L([[109.8,24],[112.8,32],[113,49.5]],1.7,5.4); L([[112.8,26],[115.8,34],[115.8,47]],1.1,3.4);                                 // lock beside the right eye
    L([[88,25],[84.8,31],[84,41]],.9,3.6); L([[89.6,25],[88.4,32],[89.4,39.4]],1,5);                                             // strands round the bare temple
  }, {line:ramps.hair[0], cast:{on:['face','ear'],x:0,y:1}});
  id = ids.face;                                                                                                               // eyes sit over the fringe, joined by one dark line
  {const E = ramps.eye, m = {k:INK,K:E[1],w:ramps.skin[5],W:WHITE,s:E[4],a:E[0],b:E[1],c:E[2],d:E[3],l:ramps.skin[2],e:ramps.skin[3]};
    for (let x=96;x<102;x++) px(x,41,ramps.hair[2]);
    const [l,q] = lid ? lids[lid] : M.eyes, y = lid || !M.up ? 40 : 39;
    const brow = (d, c) => {for (const [x0,y0,x1,y1] of M.brows) for (let x=x0;x<=x1;x++) px(x,round(y0+(y1-y0)*(x-x0)/(x1-x0))+d,ramps.hair[c])};
    for (const d of [-2,-1,1,2]) brow(d,5); brow(0,0);
    const cut = solid && abs(yaw)>11, near = (rows,n) => cut && n===farSide ? rows.map(r => n==='R' ? r.slice(0,-2) : '..'+r.slice(2)) : rows, lookL = method==='now' ? Math.sign(P.look) : at(91,44), lookR = method==='now' ? lookL : at(107,44); bend = null; stamp(near(l,'L'),86+lookL,y,m); stamp(near(q,'R'),102+lookR,y,m); bend = headTurn}                                                                                           // light hair around a brow keeps it apart from the gaps in the fringe
  bend = headTurn; id = max(...Object.values(ids));
  part('pin', () => stamp(['..h..','..r..','hrgrr','..r..','..r..','..d..'],86,30,{r:RED,h:ramps.misc[6],d:ramps.misc[7],g:ramps.gold[4]}), {line:ramps.hair[0]});           // red cross with a gold centre
  for (const [n,x] of [['bowL',82.4],['bowR',117.6]]) part(n, () => aside && n==='bow'+farSide ? 0 : fill([[x-1.2,17.8],[x+1.2,17.4],[x+1.6,21],[x+1.2,25],[x-1,25.4],[x-1.6,21.6]], light('dress',1.6,[[x-.6,20,1.2,2.4,2.4]])));
  for (const [n,x] of [['earringL',85],['earringR',114]]) part(n, () => solid && n==='earring'+farSide && aside ? 0 : stamp(['...3...','..434..','.3.3.2.','4433321','.3.2.1.','..322..','...2...','...1...'],x-3,51,{4:ramps.gold[4],3:ramps.gold[3],2:ramps.gold[2],1:ramps.gold[1]}));
  bend = null; };
  /* ---- Full turn. Seen from any side: yaw 0 front, 90 her face points to the right of the screen, 180 back.
     Every height of the body is an oval: half width from `girth`, half depth and how far forward it sits from `depthAt` ---- */
  const spinFigure = () => {
    const deg = PI/180, D = ramps.dress, S = ramps.skin, turnAt = P.turnAt, side = abs(yaw)>58 && abs(yaw)<118, back = abs(yaw)>=118, oval = y => {const w = widthAt(y), [d,c] = depthAt(y); return [w,d,c,hypot(w*cs,d*sn)]};
    const outline = (x,y) => {const [w,,c,h] = oval(y); return [100+c*sn+(x-100)/w*h-x,0]};                                    // the edge of the body
    const surface = (x,y) => {const [w,d,c] = oval(y), a = Math.asin(max(-1,min(1,(x-100)/w)))/deg, v = max(-90,min(90,a+yaw)), f = (v-yaw)*deg; return [100+c*sn+w*sin(f)*cs+d*cos(f)*sn-x,0]}; // a thing on the front of the body
    const at3 = (x,y,z) => [100+x*cs+z*sn,y,z*cs-x*sn], chestB = chest(b), sway = sin(t*2.1);
    const line = (p,tone,w=.5) => band(p.map(([x,y,v]) => [x,y,v||w]),tone,true);
    buf.fill(0); owner.fill(0); dim.fill(0); id = 0; for (const n in ids) delete ids[n]; seed = 5;

    /* Hair tails hang from both sides of the head. The tips repeat the turn later and fly outwards while she spins */
    const tail = (n, s) => {const u = [0,.06,.16,.3,.45,.6,.75,.88,1], r = [16,21,26.5,30,33.5,36,37,35.5,32], y = [20,22,33,48,64,80,96,109,121], w = [1.4,3.8,5.2,6,7,7.8,7.4,5.8,2.2], fast = P.speed; let z = 0;
      const spine = u.map((k,i) => {const a = (s*96+turnAt(T-.13*k*k**.3)-(s*3*sway*k))*deg, R_ = r[i]+16*fast*k*k; if (i>2&&i<7) z += R_*cos(a)/4; return [100+R_*sin(a),y[i]-24*fast*k*k+2*sin(t*1.75-k*2.4)*k,w[i]*(1-.12*fast)]});
      const lit = spine[4][0]<100 ? 1 : -1;
      return {z,draw:() => part('tail'+n, () => {const H_ = bunch(spine,lit); H_.base(.84); [[-.95,1.5,.08,.84,-3,-1.2],[-.72,3,0,.93,-1.5,-.3],[-.34,3.4,0,1,0,.5],[.08,3.3,0,.98,.5,.1],[.45,2.8,0,.92,2.5,-.8],[.72,2.2,.06,.86,5,-1.4],[.95,1.5,.3,.74,6,-1.9],[.6,1.5,.5,.97,3.5,-.9]].sort((a,b) => a[0]-b[0]).forEach(H_.lock);
        for (const [o,a,c,k] of [[-.55,.12,.7,3],[.27,.06,.84,1],[.6,.14,.8,1]]) H_.hair(o,a,c,0,ramps.hair[k],.65)}, {line:ramps.hair[0],cast:{on:['veil','dress','hood'],x:1,y:2}})}};
    const tails = [tail('L',-1),tail('R',1)].sort((a,b) => a.z-b.z);

    /* The veil hangs over her back, from 100 to 260 degrees around her */
    const veilShape = () => {const rows = [[22,14],[32,18.4],[44,19],[56,20.5],[66,25],[78,28.5],[90,31]], reach = (y,r,k) => {const v = turnAt(T-.05*k)-yaw, all = [100,120,140,160,180,200,220,240,260].map(a => (r+7*P.speed*k*k)*sin((a+yaw+v)*deg)*(1-.25*abs(sn))); return [min(...all),max(...all),y-5*P.speed*k*k]};
      const e = rows.map(([y,r],i) => reach(y,r,i/6)), n = e.at(-1), hem = [.8,.55,.3].map((k,i) => [100+n[0]+(n[1]-n[0])*k,n[2]+[1,4,2][i]]);
      fill([...e.map(([a,,y]) => [100+a-.5,y]),...hem.reverse(),...e.map(([,c,y]) => [100+c+.5,y]).reverse()].map((q,i) => i===6||i===10 ? [...q,1] : q), light('dress',1.25,[[88,50,5,16,1],[110,64,4,18,.9,-.1],[94,78,4,12,1.4,.2],[104,34,9,8,.8]]));
      for (const [k,c] of [[.22,4],[.34,0],[.6,3],[.7,0],[.84,0]]) line(e.slice(2).map(([a,q,y]) => [100+a+(q-a)*k,y+1,.5]),D[c])}, veil = () => part('veil',veilShape);

    /* Legs float: both feet hang down, one knee comes up */
    const legOf = (n,s) => {const lift = s>0 ? P.kneeR : P.kneeL, hip = at3(s*9.5,130,-1), knee = at3(s*8.6,170-lift*.8,1.5+lift*1.1), foot_ = at3(s*(7.6-.12*lift),211-lift*1.35,-1-lift*.35);
      return {n,z:hip[2]*2+foot_[2],foot:foot_,rest:[J['hip'+n],J['knee'+n],J['ankle'+n]],now:[hip,knee,foot_].map(q => q.slice(0,2)),draw(){
        const {rest,now} = this, m = s<0 ? 1 : -1, X_ = x => s<0 ? x : 200-x;
        bend = null; const [h,k,f] = now, q = (a,c,v,w,off=0) => [a[0]+(c[0]-a[0])*v+off,a[1]+(c[1]-a[1])*v,w], calf = -2.2*sn;
        part('leg'+n, () => {band([q(h,k,0,8.8),q(h,k,.35,8.2),q(h,k,.55,6.6),q(h,k,.78,5.5),q(h,k,1,4.8,sn),q(k,f,.24,4.9,calf),q(k,f,.55,4,calf*.6),q(k,f,1,2.7)], (c,u,x,y) => light('tights',2.3-abs(c+.2)*1.7,[[h[0]-3,h[1]+17,4,9,2.4],[k[0]-1.5,k[1],2.4,4,1.8],[k[0]-2.4,k[1]+14,2,8,1.4]])(c,x,y));
          line([q(h,k,.5,2.3,-8.4),q(h,k,.52,2.3),q(h,k,.5,2.3,8.4)],D[1]); line([q(h,k,.47,.4,-6),q(h,k,.49,.5,-1),q(h,k,.47,.4,3)],D[3])}, {cast:{on:['leg'+(n==='L' ? 'R' : 'L')],x:1,y:0}});
        /* Boots: from the side with toe and heel, from the front with the toe hanging down, from the back with the heel */
        const [x,y] = f, d = sn<0 ? -1 : 1, sideways = abs(sn)>.5, G = pts => pts.map(([a,c,e]) => [x+a*(sideways ? d : 1),y+c,e]);
        part('boot'+n, () => {
          if (sideways){fill(G([[-4.6,20,1],[-1.6,20,1],[-1.4,29,1],[-4.4,29,1]]),D[0]); fill(G([[-3.2,18],[3,17],[7.6,22.4],[11.4,25.6],[11.8,29.4,1],[3.6,29.4,1],[-.6,24],[-4.4,22.6]]),light('dress',1.8,[[x+d*6,y+23,4,2,2.6]],.4)); line(G([[3.4,29.2],[11.6,29.2]]),D[0],.9)}
          else {fill(G([[-3.4,17],[3.4,17],[4.4,24],[4,30],[1.6,32],[-1.6,32],[-4,30],[-4.4,24]]),light('dress',1.5,[[x-1.4,y+25,2.2,3,back ? 0 : 2.4]],.4)); if (back) fill(G([[-2.2,23,1],[2.2,23,1],[1.9,32,1],[-1.9,32,1]]),D[0])}
          band([[x,y-7,3.7],[x,y+2,3.3],[x,y+11,3.3],[x,y+19,3.6]], (c,u,a,e) => light('dress',2.5-abs(c+.2)*1.7,[[x-1.2,y,1,6,1.6],[x-1.2,y+11,1,4,1.2]],.4)(c,a,e));
          for (const [dy,k] of [[-3,.7],[3,.7],[9,.8],[15,.9]]){line([[x-3.2,y+dy+1.2],[x,y+dy+1.2+k],[x+3.2,y+dy+1.2]],D[0]); line([[x-3.2,y+dy],[x,y+dy+k],[x+3.2,y+dy]],D[3])}
        }, {cast:{on:['legL','legR'],x:0,y:1}})}}};
    const legs = [legOf('L',-1),legOf('R',1)].sort((a,c) => a.z-c.z);

    /* Arms open like wings: `wing` is the angle away from the body. The bell sleeve hangs from the arm */
    const armOf = (n,s) => {const A = P.wing*deg, B_ = (P.wing+4)*deg, up = -1.4*b, z0 = P.speed*-3, sh = at3(s*18.6,68.5+up,-1), el = at3(s*(18.6+20*sin(A)),68.5+up+20*cos(A),1+z0), wr = at3(s*(18.6+20*sin(A)+19*sin(B_)),68.5+up+20*cos(A)+19*cos(B_),5+z0*2);
      return {n,z:el[2]+wr[2],now:[sh,el,wr].map(q => q.slice(0,2)),draw(){
        const dx = wr[0]-sh[0], dy = wr[1]-sh[1], l = hypot(dx,dy)||1, ux = dx/l, uy = dy/l, o = dx<0 ? -1 : 1, nx = -uy*o, ny = ux*o, flat = abs(ux), V = (q,along,down,g=0,c) => [q[0]+ux*along+nx*down,q[1]+uy*along+ny*down+g,c];  // down: towards the underside of the arm
        bend = null; part('hand'+n, () => {const g = (along,down,w) => [...V(wr,along,down).slice(0,2),w];
          band([g(-2,-1,1.9),g(4,-1,2.3),g(8,-1.6,1.7)],(c) => c*o>.4 ? S[3] : S[4]); band([g(7,-3,.8),g(13,-5.4-2*flat,.4)],S[4]); band([g(7,-1.8,.8),g(14,-2.6,.4)],S[4]); band([g(7,-.4,.8),g(13,.6,.4)],S[3]); band([g(4,.6,.7),g(8,3.4,.4)],S[4])}, {line:S[0]});
        const gust = (sway*.8+1.2*sin(t*3.1+s))*(1+P.speed);
        part('sleeve'+n, () => {
          fill([V(sh,-1,-4.6),V(el,-3,-5.4),V(wr,-4,-5.6),V(wr,3.6,-5.4,0,1),V(wr,4.6,2,2,1),V(wr,2,6.4,5*flat+gust*.4,1),V(wr,1,8.2,9*flat+gust,1),V(wr,-2.6,8.6,9*flat+gust,1),V(wr,-5,9.2,12*flat+gust,1),V(wr,-9,8.4,7*flat+gust*.6),V(el,1,7),V(el,-6,6.4),V(sh,5,5.6),V(sh,-2,4)],
            light('dress',1.6,[[...V(sh,6,-2).slice(0,2),7,2.4,2.2,Math.atan2(uy,ux)],[...V(el,8,-2.4).slice(0,2),9,1.8,2,Math.atan2(uy,ux)],[...V(el,3,4).slice(0,2),6,1.6,-1.4,Math.atan2(uy,ux)],[...V(wr,-3,5).slice(0,2),3,6,1.3]],.42));
          line([V(el,2,1),V(wr,-7,4),V(wr,-4.5,8.6,8*flat)].map(q => q.slice(0,2)),D[0]); line([V(el,6,-.5),V(wr,-4,2),V(wr,-1.6,7.4,7*flat)].map(q => q.slice(0,2)),D[4]); line([V(sh,8,2),V(el,-2,1)].map(q => q.slice(0,2)),D[0]); line([V(wr,3.4,-4.6),V(wr,4.2,1.8,2)].map(q => q.slice(0,2)),D[5]);
        }, {cast:{on:['dress','veil','tailL','tailR'],x:1,y:1}})}}};
    const arms = [armOf('L',-1),armOf('R',1)].sort((a,c) => a.z-c.z);

    const body = () => {
      bend = null; if (!back) part('neck', () => {const nx = 100+2.5*sn; fill([[nx-4.4,50],[nx+4.4,50],[nx+4.4,62],[nx+6,68],[nx-6,68],[nx-4.4,62]],light('skin',3.4,[[nx+3,56,3,8,-1.6]]))});
      bend = (x,y) => {const [u,v] = chestB(x,y), [a] = outline(x,y); return [a+u*abs(cs),v]};
      const shape = [[79.5,65,1],[86,63.6],[93,62.4],[100,62.2],[107,62.4],[114,63.6],[121,65.5,1],[119,74],[113.8,83],[111,90],[110.6,97.5],[113,104.5],[116.8,110.5],[121.4,119],[124.4,127],[122.8,135.6,1],[118.6,137],[116.4,136.6,1],[113.4,124,1],[110.8,138.8,1],[99,140.2],[85,139.4,1],[82.8,126.6,1],[80.4,136.8,1],[78,135.8,1],[76.4,127.5],[79.4,118.5],[83.4,110.5],[87.2,104.5],[89.4,97.5],[89,90],[86.2,83],[81,74]];
      if (back||side) shape.splice(18,0) , shape.splice(shape.findIndex(q => q[0]===113.4),1), shape.splice(shape.findIndex(q => q[0]===82.8),1);
      part('dress', () => {fill(shape, light('dress',1.7,back ? [[92,80,6,8,1],[90,120,6,10,2],[109,122,5,9,1.4],[100,112,3,20,-1.2]] : [[95,78,9,5,2.3],[107.5,78,5.5,4.4,1.3],[100,88,14,2.2,-1.4],[92.6,98,3,9,1.5],[90.6,117,4.4,13,2.3,.22],[97.4,113,5,11,1.4],[109.6,99,3.4,12,-.8],[105,130,11,8,-1.7,-.55],[118.6,117,2.2,8,1.4,-.42]],.42));
        bend = (x,y) => {const [u,v] = chestB(x,y), [a] = surface(x,y); return [a+u*abs(cs),v]};
        if (!back){
          fill([[86.4,64.4,1],[91,60],[100,59],[109,60],[113.6,64.4,1],[111.5,68.4],[106.5,72],[100,73.4],[93,72],[88,68.4]],light('skin',4.5,[[108,69,6,3,-1.2],[100,65,4,3,-1.6],[91,65,5,2,.8]]),true);
          line([[87.4,87.6,.3],[93,90.2,.6],[100,90.8,.5],[107,90,.6],[113,87,.3]],D[0]); line([[113,112,.3],[107,115.6,.4],[101.4,121,.4],[98.4,127,.3]],D[4]); line([[114.6,112.6,.4],[108,116.8,.7],[102.4,122.4,.7],[99,130,.4]],D[1]);
          if (!side) for (const [x,k] of [[97.4,3],[98.6,1],[99.8,4],[101,1],[102.2,3],[103.4,1]]) line([[x,92.4,.3],[x+.2,106-abs(x-100)*1.6,.3]],D[k]);
          const m = {w:ramps.hair[6],s:ramps.hair[4],d:ramps.hair[2]}; if (yaw>-50) stamp(['..s..','.dws.','swwws','.sws.','d.s.s'],87,106,m); if (yaw<50) stamp(['s..','.w.','..s'],109,105,m);
        } else {line([[100,92,.3],[100,124,.3]],D[0]); line([[88,108,.3],[94,112,.5],[100,113,.4],[106,112,.5],[112,108,.3]],D[3])}
      }, {cast:{on:['legL','legR'],x:1,y:3}});
      if (!back){part('tie', () => {const nx = 100+2.5*sn; bend = null; band([[nx-5,59.4,1.2],[nx,60.4,1.2],[nx+5,59.4,1.2]],D[2]); bend = surface; line([[99.8,61,1.2],[99.7,66,1],[99.6,70,.8]],D[1])}, {line:0});
        bend = null; const gx = round(100+surface(100,71)[0]); part('pendant', () => stamp(side ? ['43','43','32','32','21'] : ['4433','4332','3322','3221','2211'],gx-(side ? (F>0 ? 0 : 2) : 3),69,{4:ramps.gold[4],3:ramps.gold[3],2:ramps.gold[2],1:ramps.gold[1]}))}
      bend = null};

    /* Heads: front, turned, side and back */
    const profile = () => {
      const E = ramps.eye; bend = null; shift = (x,y) => {const X_ = F<0 ? 199-x : x, [u,v] = head(X_,y); return [X_-x+u-(F*2),v]};
      part('hood', () => fill([[106,17],[99,15.2],[91,16.8],[84.6,22],[81.4,31],[81,44],[82.4,56],[87,62],[98,62],[101,50],[104,30]],light('dress',1,[[90,19,7,2.4,2.4,-.5],[84,38,2,10,1.5],[90,46,2,9,1.1]])));
      part('face', () => {fill([[97,34],[111,34],[111.4,43],[111.8,46],[114,49,1],[112,50.4,1],[112.6,52.2],[111.6,53.4],[111.8,55],[110,58],[106,58],[100,55],[96.6,49]],light('skin',4.3,[[100,50,3,6,-1.4],[106,57,5,1.2,-1]],.45));
        for (const [x,y] of [[104,50],[105,50],[106,50],[105,51]]) px(x,y,M.blush ? BLUSH : S[2],true);
        const open = P.sing||mood==='surprised'; px(110,53,LIP,true); px(111,53,LIP,true); px(109,mood==='smile' ? 52 : 53,LIP,true); if (open) px(110,54,ramps.misc[7],true)}, {line:S[0],cast:{on:['neck','dress','tie'],x:-1,y:2}});
      part('ear', () => {fill([[99.6,40.6],[96.2,40.4],[95,43],[96,48],[98.4,50],[100,48]],S[3]); px(97,43,S[1]); px(97,44,S[1]); px(98,46,S[2])}, {line:S[0]});
      part('hair', () => {
        fill([[95.6,42],[93.4,34],[95.4,25],[100.6,20],[106.6,19],[111.6,22],[114.4,28],[115.2,36],[113.8,42.4,1],[111.4,39],[110,42.6,1],[107.6,39.4],[105.6,42.8,1],[103.4,41],[103,52,1],[100.6,49],[99.6,42]],light('hair',4.8,[[106,27,6,5,1.5],[103,20,9,1.7,-2.2],[97,33,2.4,9,-1.6]],.5));
        for (const [k,...p] of [[3,[104,21],[99,28],[97.6,38]],[2,[105,21.6],[101.4,29],[101.4,40]],[6,[106,21.6],[104,30],[103.8,39]],[3,[107.6,22],[108,31],[107.4,38]],[6,[109,23],[111,31],[110.6,38]],[3,[110.6,24],[113,32],[113,39]],[4,[101.6,40],[102,45],[102.4,50]]]) line(p.map(([x,y],i) => [x,y,i===1 ? .55 : .3]),ramps.hair[k])}, {line:ramps.hair[0],cast:{on:['face','ear'],x:0,y:1}});
      id = ids.face; {const m = {k:INK,K:E[1],w:S[5],W:WHITE,s:E[4],a:E[0],b:E[1],c:E[2],d:E[3],l:S[2],e:S[3]}, rows = lid ? lids[lid][0] : M.eyes[0]; stamp(rows.map(r => r.slice(2,8)),105,lid||!M.up ? 40 : 39,m)}
      id = max(...Object.values(ids));
      part('earringNear', () => stamp(['..3..','.434.','43332','.322.','..2..','..1..'],95,51,{4:ramps.gold[4],3:ramps.gold[3],2:ramps.gold[2],1:ramps.gold[1]}));
      shift = null};
    const behind = () => {bend = null; part('hood', () => {veilShape(); shift = head; fill([[83,60],[81,44],[81.6,30],[86.6,20.5],[94,16.2],[100,15.4],[106,16.2],[113.4,20.5],[118.4,30],[119,44],[117,60],[108,66],[92,66]],light('dress',1.1,[[93,24,8,5,1.7,-.3],[88,44,2.4,14,1.2],[110,40,3,14,.9]]));
      line([[92,30,.3],[90,44,.5],[89,62,.4]],D[0]); line([[104,26,.3],[106,42,.5],[107,62,.4]],D[0]); line([[98,28,.3],[98,46,.4],[97,62,.3]],D[3])}); shift = null};
    const headNow = () => {bend = null; if (back) behind(); else if (side) profile(); else {ids.collar = ids.dress; if (drawnHead) sideHead(); else frontHead(); bend = null; shift = null}};

    skeleton = {pelvis:[100,112],waist:[100,98],neck:[100+2*sn,60],head:[100+2*sn,18],legs:{},arms:{},chains:{L:{now:[]},R:{now:[]}}};
    for (const l of legs) skeleton.legs[l.n] = l; for (const a of arms) skeleton.arms[a.n] = a;
    /* What is further away is drawn first */
    const near = 9, tailsBehind = tails.filter(q => q.z<=near && !back), tailsFront = tails.filter(q => q.z>near || back);
    if (back){tails.filter(q => q.z<-near).forEach(q => q.draw()); legs.forEach(q => q.draw()); arms.forEach(q => q.draw()); body(); behind(); tailsFront.filter(q => q.z>=-near).forEach(q => q.draw())}
    else {tailsBehind.forEach(q => q.draw()); if (!side) veil(); if (side) arms[0].draw(); legs.forEach(q => q.draw()); body(); if (side){veil(); arms[1].draw()} else arms.forEach(q => q.draw()); if (side){headNow(); tailsFront.forEach(q => q.draw())} else {tailsFront.forEach(q => q.draw()); headNow()}}
    bend = null; shift = null;
  };
  if (P.turnAt){spinFigure(); return}
  skeleton = {pelvis:pelvis(J.pelvis),waist,neck,head:headBone(J.head),legs,chains,arms:{}};
  buf.fill(0); owner.fill(0); dim.fill(0); id = 0; for (const n in ids) delete ids[n]; seed = 5;

  /* Twin tails, fastened high on the head */
  const windL = swing(t,82,20,92,4.2,0), windR = swing(t,118,20,88,3.6,1.3), looseL = swing(t,82,20,92,5.4,-.5,3), looseR = swing(t,118,20,88,4.6,.8,3);
  const drawVeil = () => {
  /* Veil: falls behind the shoulders, one corner blown out to the left */
  bend = (x,y) => {const k = 2.4*ramp(y,46,82)*max(ramp(84-x,4,28),.6*ramp(x,122,137)), a = t*1.75-y*.03+(x>100 ? 1.4 : .5); return [k*sin(a), k*.5*cos(a*1.1)]};
  bend = go(veilMap,bend);
  part('veil', () => {
    fill([[84,24],[100,16],[118,24],[121,44],[126,58],[133,72],[139,88,1],[129,90],[118,84],[84,84],[74,79],[66,77.5],[59,78],[54.5,83,1],[56,73],[60,65.5],[69,59],[76,49],[79,36]],
      light('dress',1.3,[[66,69,9,4,1.9,-.5],[60,73,4,3,1.2],[74,58,3,10,1,.4],[127,72,3,14,1.3,-.4],[121,54,2,9,1.1]]));
    line([[78,52,.4],[73,64,.9],[62,76,.4]],D[0]); line([[81,58,.4],[79,68,.8],[71,77,.4]],D[0]); line([[122,56,.4],[128,72,.8],[134,88,.4]],D[0]); line([[76,55,.3],[70,65,.6],[60,72,.3]],D[4]);
  });
  bend = null;

  bend = null;};
  const drawTailL = () => {
  {const L = bunch([[83,20,1.4],[77.5,22.5,3.8],[72,33,5],[64,45,5.6],[50,54.5,6.6],[35,63.5,8],[25,76,9],[22,90,7.4],[28,104,2.6]], 1);
    bend = go(hairTurn(chains.L.map),looseL); wisps('looseL', [[0,[62,41],[43,46.5],[25,52],[12.5,61],[7.5,73],[7.5,87]], [1,[40,50],[24,56],[13.5,66],[10,78],[11.5,93]], [0,[34,56],[20,68],[15,84],[18,100],[22,107]],
      [1,[58,58],[49,68],[44.5,79],[45.5,89],[50,95]], [2,[52,62],[43,74],[38.5,84],[38,93],[40.5,100]], [0,[40,72],[34.5,88],[33,99],[35.5,107]], [1,[24,90],[25.5,102],[31,110],[38,114]]]);
    bend = go(hairTurn(chains.L.map),windL); part('tailL', () => {L.base(.84); [[-.95,1.5,.08,.84,-3,-1.2],[-.72,3,0,.93,-1.5,-.3],[-.34,3.4,0,1,0,.5],[.08,3.3,0,.98,.5,.1],[.45,2.8,0,.92,2.5,-.8],[.72,2.2,.06,.86,5,-1.4],[.95,1.5,.3,.74,6,-1.9],[.6,1.5,.5,.97,3.5,-.9]].sort((a,b) => a[0]-b[0]).forEach(L.lock);
      for (const [o,a,b,t] of [[-.55,.12,.7,3],[.27,.06,.84,1],[.6,.14,.8,1]]) L.hair(o,a,b,0,ramps.hair[t],.65)}, {line:ramps.hair[0], cast:{on:['veil'],x:1,y:2}})}
  bend = null;};
  const drawTailR = () => {
  {const R = bunch([[117,20,1.4],[122.5,22.5,3.8],[128.6,33,5],[137.4,46,5.4],[145.6,59,6.4],[150,72,7.4],[149.6,86,6.6],[145,101,2.4]], -1);
    bend = go(hairTurn(chains.R.map),looseR); wisps('looseR', [[1,[137,39],[150,49],[160,62],[164,76],[162.5,92]], [0,[146,53],[158.5,67],[161.5,82],[159,97],[153.5,107]], [1,[152,80],[155,94],[153,106],[147,114]],
      [1,[134,54],[138,66],[137.5,78],[133.5,87]], [2,[139,64],[140.5,80],[138,94],[132,103]]]);
    bend = go(hairTurn(chains.R.map),windR); part('tailR', () => {R.base(.84); [[-.95,1.5,.1,.86,-2.5,-1.4],[-.7,2.7,0,.95,-1.5,-.7],[-.3,3,0,1,0,.3],[.1,2.8,0,.97,1,-.5],[.5,2.6,0,.92,3,-1.4],[.8,2,.12,.85,4,-1.9],[.7,1.4,.5,.98,3,-1.2]].sort((a,b) => a[0]-b[0]).forEach(R.lock);
      for (const [o,a,b,t] of [[-.52,.1,.78,3],[.3,.06,.86,1],[.64,.16,.8,1]]) R.hair(o,a,b,0,ramps.hair[t],.65)}, {line:ramps.hair[0], cast:{on:['veil'],x:1,y:2}})}
  bend = null;};
  if (!aside){drawVeil(); drawTailL(); drawTailR()} else {F>0 ? drawTailR() : drawTailL(); drawVeil(); F>0 ? drawTailL() : drawTailR()}
  /* Legs: sheer tights, so skin shows through where the leg faces the light */
  const legR = () => {
  bend = go(legs.R.map);
  part('legR', () => {
    band([[115,130,9],[115.2,145,8.3],[114.8,153,6.5],[115,161,5.3],[116.4,171,4.7],[118.6,181,4.7],[119.4,194,3.8],[119.4,212,2.6]], (c,u,x,y) => light('tights',2.1-abs(c+.15)*1.7,[[114,146,4,9,2.6],[116,163,2.6,9,1.9],[116.5,171.5,2.4,3,1.6],[118,184,2,8,1.5]])(c,x,y));
    line([[106,151.6,2.3],[125.5,150.6,2.3]],D[1]); line([[108,150,.4],[113,150.3,.5],[117,150,.4]],D[3]);
    line([[112.8,156,.3],[113.8,166,.6],[115.6,176,.3]],ramps.tights[4]); line([[118,158,.3],[119.4,170,.5],[121.4,186,.3]],ramps.tights[1]); line([[117,184,.3],[118,194,.5],[118.4,202,.3]],ramps.tights[4]);
  });
  bend = null;};
  const legL = () => {
  bend = go(legs.L.map);
  part('legL', () => {
    band([[85,130,9],[84.6,145,8.2],[83.2,153,6.5],[82,161,5.6],[79.4,171,4.7],[77,181,4.8],[74.8,194,3.9],[73,212,2.7]], (c,u,x,y) => light('tights',2.3-abs(c+.2)*1.7,[[81,146,4,9,2.8],[78.5,163,2.6,9,2.1],[76.5,171.5,2.4,3,1.7],[74.5,184,2,8,1.6]])(c,x,y));
    line([[74,150.4,2.3],[94,152.6,2.3]],D[1]); line([[77,149.2,.4],[81,149.7,.5],[85,150.2,.4]],D[3]);
    line([[80.6,156,.3],[78.6,166,.6],[76.4,176,.3]],ramps.tights[4]); line([[85.6,158,.3],[82.4,170,.5],[79,186,.3]],ramps.tights[1]); line([[73.6,184,.3],[72.6,194,.5],[72,202,.3]],ramps.tights[4]);
  }, {cast:{on:['legR'],x:1,y:0}});
  bend = null;};
  if (aside && F<0){legL(); legR()} else {legR(); legL()}
  bend = null;
  /* Short narrow boots with straps, a thick sole and a block heel */
  const boot = (name, shaft, foot, sole, heel, lit, straps) => part(name, () => {
    fill(sole, D[1]); fill(heel, D[0]);
    band(shaft, (c,u,x,y) => light('dress',2.5-abs(c+.2)*1.7,lit,.4)(c,x,y)); fill(foot, light('dress',1.4,lit,.4));
    line([[shaft[0][0]-4,204.4,.5],[shaft[0][0]+4,204.8,.5]],D[4]);
    for (const [x0,x1,y,dip] of straps){line([[x0,y+1.3,.5],[(x0+x1)/2,y+1.3+dip,.5],[x1,y+1.3,.5]],D[0]); line([[x0,y,.5],[(x0+x1)/2,y+dip,.5],[x1,y,.5]],D[3]); line([[x0+1.2,y+dip*.5,.3],[x0+2.4,y+dip*.8,.3]],D[6])}
  }, {cast:{on:['legL','legR'],x:0,y:1}});
  /* The toes point where the body points */
  const foot = n => {const [u,v] = minus(legs[n].now[2],J['ankle'+n]).map(round), flip = aside && (n==='L')===(F>0), c = round(2*J['ankle'+n][0]); return x => [u+(flip ? c-2*x : 0),v]};
  const bootR = () => {
  shift = foot('R');
  boot('bootR', [[119.4,204.5,3.4],[119.2,212,2.9],[119.2,220,2.9],[119.4,229,3.6]], [[116.2,222],[122.6,222],[123.6,229],[124,237,1],[115,237,1],[115.4,229]], [[114.6,236,1],[124.4,236,1],[124.4,240.4,1],[114.6,240.4,1]], [[116.6,240,1],[122.6,240,1],[122.6,241.4,1],[116.6,241.4,1]],
    [[118,211,.9,6,1.5],[118,219,.9,4,1.2],[118.2,234.4,2.4,1.8,2.8],[122.8,232,1,5,-1]], [[116,122.8,208.6,.7],[116.3,122.2,214.4,.7],[116,122.8,224.2,.8],[115.6,123.4,229.4,.9]]);
  };
  const bootL = () => {
  shift = foot('L');
  boot('bootL', [[73.4,204.5,3.5],[72.8,212,3],[72.6,220,3],[72.8,229,3.7]], [[69.6,222],[75.8,222],[76.4,230],[76.6,237,1],[65,237.6,1],[64.4,234.6],[67.2,229.6]], [[64.2,236.4,1],[70.8,236.4,1],[71.6,239.6,1],[64.2,240.4,1]], [[72.8,236,1],[77,236,1],[76.6,241,1],[73.2,241,1]],
    [[71.6,211,.9,6,1.7],[71.4,219,.9,4,1.3],[68,233,2.8,1.4,3,-.35],[75.8,232,1,5,-1]], [[70,77,208.8,.7],[69.8,76,214.6,.7],[69.6,76,224.2,.8],[68,76.4,229.6,.9]]);
  };
  if (aside && F<0){bootL(); bootR()} else {bootR(); bootL()}
  shift = null;

  /* Neck and the wide pale collar */
  bend = upper;
  part('neck', () => fill([[95.5,50],[104.5,50],[104.5,60],[107,66],[93,66],[95.5,60]], light('skin',3.6,[[103,56,3,8,-1.6],[100,56,7,2.5,-1.6]])));
  part('collar', () => {
    fill([[85.6,63.5,1],[93,62.6],[97,64],[100,65.5],[103,64],[107,62.6],[113.6,63.5,1],[111.5,68],[106.5,71.8],[100,73],[93,71.8],[88,68]], light('skin',4.5,[[108,69,6,3,-1.2],[100,66,3,2,-1.3],[91,65,5,2,.8]]));
    line([[91,65.2,.3],[96,66.4,.4],[98.5,68.5,.3]],ramps.skin[3]); line([[109,65.2,.3],[104,66.4,.4],[101.5,68.5,.3]],ramps.skin[3]);
  }, {line:D[0]});

  /* Arms of the moves, drawn for the left of the screen and mirrored for the right */
  const moveArm = (side,n) => {
    const m = list => list.map(([x,y,...k]) => [side<0 ? x : 200-x,y,...k]), glow = list => light('dress',side<0 ? 1.75 : 1.55,list.map(([x,y,w,h,k,a=0]) => side<0 ? [x,y,w,h,k,a] : [200-x,y,w,h,k,-a]),.42), S = ramps.skin, cast = {on:['dress','veil','tailL','tailR','collar'],x:1,y:1};
    const mirror = p => side<0 ? p : [200-p[0],p[1]], rest = [J['shoulder'+n],...armRest[arms].map(mirror)], shoulder = plus(chestBone(rest[0]),[-side*max(0,side*P.far)*3,P['shrug'+n]]), upperArm = far(rest[0],rest[1]), foreArm = far(rest[1],rest[2]);
    if (arms==='hips'){
      /* The hand rests on the hip bone, the elbow follows. An arm turned away from the viewer looks shorter */
      const k = 1-.14*max(0,side*P.far), wrist = pelvis(rot(rest[2],3)), hinge = solid ? plus(chestBone(rot(rest[0],-1)),[0,P['shrug'+n]]) : shoulder, elbow = solid ? plus(mix(chestBone(rot(rest[1],-9)),pelvis(rot(rest[1],-9)),.6),[0,P['shrug'+n]*.5]) : elbowAt(shoulder,wrist,upperArm*k,foreArm*k,side), now = [hinge,elbow,wrist], thin = solid ? 1-.45*max(0,side*sn) : 1;
      skeleton.arms[n] = {rest,now}; bend = go(p => pelvis(rot(p,3)));
      part('hand'+n, () => {fill(m([[80,103.6],[86,104],[90.6,106.4],[92.6,109.6,1],[89.4,110],[90.8,113,1],[86.6,112.2],[84,110],[80,109.6]]),light('skin',4.4,[[side<0 ? 84 : 116,109.6,5,1.6,-1.4]],.4)); line(m([[86,107.4,.3],[89.6,109.4,.3]]),S[2]); line(m([[85.4,109.4,.3],[88.4,112,.3]]),S[2])}, {line:S[0],cast});
      bend = go(limb(rest,now,7,thin),arm(b*.7,side));
      part('sleeve'+n, () => {fill(m([[80,65.4],[85,68.5],[84,77.5],[78.4,86],[71.6,93],[77,98.6],[83.4,102.4,1],[82,109.6,1],[77,112],[73.4,116.4,1],[70,114.6,1],[65.6,119.4,1],[61.4,114.6],[56.4,106],[54,97],[57,88],[63.6,79.6],[70.4,72.6],[75.6,67.4]]),
        glow([[76,71.6,5,2.2,2.3,-.75],[64.4,83,6,2,2.3,-.85],[58.6,97,1.8,7,2,-.15],[69,88,6,1.4,-1.4,-.8],[66,99,1.3,9,-1.5,-.55],[71,103,7,1.4,1.7,.55],[69,110,5,1.4,-1.2,.6],[63.4,107,1.2,7,1.3,-.5],[79.6,106,1.6,4,-1.3]]))}, {cast});
    } else {
      /* The upper arm hangs from the shoulder, the forearm swings around the elbow */
      const swingOut = side*allow('forearm',P['forearm'+n]), elbow = plus(shoulder,turn(minus(rest[1],rest[0]),ca)), wrist = plus(elbow,turn(minus(rest[2],rest[1]),ca+swingOut)), now = [shoulder,elbow,wrist];
      skeleton.arms[n] = {rest,now};      bend = go(limb(rest,now,7),arm(b*.7,side));
      part('sleeve'+n, () => {fill(m([[80,65.4],[85,68.5],[86.6,76],[89.6,81],[94,80.4,1],[99.4,85.4,1],[98,92],[95,98.6,1],[91.6,98],[87.6,104.4,1],[82,102.6],[75.4,99.6],[71.4,92],[71.6,81],[75.4,70]]),
        glow([[77.4,74,1.8,8,2.4,.2],[74.6,89,1.7,7,2.1,-.1],[83,85,1.4,8,-1.7,-.35],[88,90,8,1.8,2,-.6],[90.4,96,6,1.3,-1.4,-.7],[83.6,97,5,2,1.4,-.5],[96.6,86,2,4,-1.2],[80,95,1,6,-1.2,-.5]]))}, {cast});
      bend = go(pivot(rest[2],wrist,ca+swingOut*.85));
      part('hand'+n, () => {fill([[100,84.4,1],[100,68],[100+side*1.2,65],[100+side*2.6,66.4],[100+side*3.4,72],[100+side*5,75.4],[100+side*5.4,80.6],[100+side*4.4,84.6,1]],light('skin',side<0 ? 4.9 : 4.1,[[100+side*4.6,82,2,5,-1.2]],.4)); line([[100+side*1.8,67.4,.3],[100+side*2,75,.3]],S[1]); line([[100+side*3.4,75.6,.3],[100+side*3,80,.3]],S[1])}, {line:ramps.hair[0],cast:{...cast,on:[...cast.on,'tie','pendant','sleeve'+n]}});
    }
    bend = null; shift = null;
  };
  if (arms && aside) moveArm(F,farSide);

  bend = go(torso);
  part('slits', () => {fill([[111,119],[118,119],[118,139],[110,139]],ramps.tights[3]); fill([[80,124],[86,124],[86,139],[79,139]],ramps.tights[4])}, {line:0});

  /* Dress: one smooth front panel, warm where it is lit and blue-black in shadow, with a single diagonal fold and open slits */
  bend = go(torso,chest(b));
  part('dress', () => {
    fill([[79.5,65,1],[86,64.5,1],[88.5,68.6],[93,72.2],[100,73.6],[106.5,72.2],[111.5,68.6],[114,64.5,1],[121,65.5,1],[119,74],[113.8,83],[111,90],[110.6,97.5],[113,104.5],[116.8,110.5],[121.4,119],[124.4,127],[122.8,135.6,1],[118.6,137],[116.4,136.6,1],[113.4,122,1],[110.8,138.8,1],[99,140.2],[85,139.4,1],[82.8,125.6,1],[80.4,136.8,1],[78,135.8,1],[76.4,127.5],[79.4,118.5],[83.4,110.5],[87.2,104.5],[89.4,97.5],[89,90],[86.2,83],[81,74]],
      light('dress',1.8,[[95,78,9,5,2.3],[107.5,78,5.5,4.4,1.3],[100,88,14,2.2,-1.4],[92.6,98,3,9,1.5],[90.6,117,4.4,13,2.3,.22],[97.4,113,5,11,1.4],[109.6,99,3.4,12,-.8],[105,130,11,8,-1.7,-.55],[118.6,117,2.2,8,1.4,-.42],[120.6,129,2.2,5,.9],[79.4,127,1.8,7,1.5,.15],
        [92,94.6,5.4,.9,-1.5,.3],[93.6,100.4,6,.9,-1.4,.38],[108,97,4.6,.8,-1.2,-.4],[91,106,5,.8,-1.1,-.5],[90,70,4,3,.7]],.42));
    line([[87.4,87.6,.3],[93,90.2,.6],[100,90.8,.5],[107,90,.6],[113,87,.3]],D[0]);                                              // seam under the bust
    for (const [x,t] of [[97.4,3],[98.6,1],[99.8,4],[101,1],[102.2,3],[103.4,1]]) line([[x,92.4,.3],[x+.2,106-abs(x-100)*1.6,.3]],D[t]);     // fine ribs
    line([[99.8,75.4,.3],[99.9,86,.3]],D[1]);
    line([[113,112,.3],[107,115.6,.4],[101.4,121,.4],[98.4,127,.3]],D[4]); line([[114.6,112.6,.4],[108,116.8,.7],[102.4,122.4,.7],[99,130,.4]],D[1]);    // the diagonal fold
    line([[89,110,.3],[86,119,.6],[84.2,126,.3]],D[0]); line([[84.6,127,.3],[86.2,138,.4]],D[4]); line([[112.6,123,.3],[110,137.4,.4]],D[3]);
    const m = {w:ramps.hair[6],s:ramps.hair[4],d:ramps.hair[2]};                                                                 // small silver ornaments
    stamp(['..s..','.dws.','swwws','.sws.','d.s.s'],...[86,106],m); stamp(['s..','.w.','..s'],109,105,m); stamp(['.s','wd','.s'],82,122,m); stamp(['w'],111,109,m); stamp(['s'],88,113,m);
  }, {cast:{on:['legL','legR'],x:1,y:3}});
  bend = null;

  /* Small flat hands, pale silver on top */
  const hand = (name, s, x) => part(name, () => {const P = (a,b,w) => [x+s*a,b,w], S = ramps.skin, A = ramps.hair;
    band([P(-4,108.4,1.4),P(0,108.6,1.4),P(3,109,1.3),P(5,109.3,1)], (c) => c>.3 ? A[3] : S[5]);
    band([P(4,108.2,.4),P(8,107.9,.4),P(12,108.2,.3)], S[5]); band([P(4,109.4,.4),P(8,109.6,.4),P(13,110.6,.3)], A[2]); band([P(4,110.2,.4),P(8,110.8,.4),P(12,112.2,.3)], S[4]); band([P(3,111,.4),P(6,112,.3),P(8.4,113.4,.3)], A[3]);
    band([P(1.6,107.2,.5),P(4,105.6,.4),P(6.4,105,.3)], S[4]);
  }, {line:ramps.hair[1]});
  if (!arms){
  for (const [n,k] of [['L',p => p],['R',p => [200-p[0],p[1]]]]){const rest = [J['shoulder'+n],...armRest.stand.map(k)]; skeleton.arms[n] = {rest,now:rest}}
  bend = arm(b,-1); hand('handL',-1,53); bend = arm(b,1); hand('handR',1,148); bend = null;

  /* Bell sleeves: long soft folds and a ragged hem that droops to a point */
  const sleeve = (name, outline, base, folds, on) => part(name, () => fill(outline, light('dress',base,folds,.42)), {cast:{on,x:1,y:1}});
  bend = (x,y) => {const k = 1.7*ramp(y,88,122), a = t*1.75-y*.035, [u,v] = arm(b,-1)(x,y); return [k*sin(a)+u, k*.3*cos(a)+v]};
  sleeve('sleeveL', [[80,65.4],[85,68.5],[84.4,77],[80.4,86],[77.2,95],[74.4,103],[71.2,112],[69,119],[67,125,1],[65,119,1],[63,121,1],[60.6,115.4,1],[57.4,116.8,1],[55.4,112.8,1],[52,113.4,1],[50.4,107],[52.6,103],[60,99],[66.8,94],[71.4,87],[74.2,79],[76.4,70]], 1.75,
    [[78,74,1.7,8,2.4,.2],[73,89,1.5,8,2.3,.5],[62,102.4,1.7,8,2.1,.95],[66.6,103,1,12,-1.7,.45],[72.8,101,1.3,13,-1.5,.33],[70,109,1,10,1.6,.3],[63.4,110,.9,7,1.3,.45],[60,111,.8,6,-1.4,.5],[54,107,1.4,4,1.2,.5],[76.6,85.6,4,.9,-1.6,-.5],[73.6,89.6,4,.7,-1.1,-.5],[80.6,80,1.6,6,-1,.3],[68,120,2,4,-1,.2]], ['dress','legL','veil','tailL','handL']);
  bend = (x,y) => {const k = 1.5*ramp(y,88,122), a = t*1.75-y*.035+.9, [u,v] = arm(b,1)(x,y); return [k*sin(a)+u, k*.3*cos(a)+v]};
  sleeve('sleeveR', [[120.4,65.4],[116,68.5],[116.4,77],[119.6,86],[122.8,95],[125.6,103],[128.6,112],[130.6,119],[132.2,125,1],[133.6,119.6,1],[136.4,121.4,1],[138.6,115.6,1],[142.4,117,1],[144,112.6,1],[148,113.2,1],[149.6,107],[147.4,103],[140,99],[133.2,94],[128.6,87],[125.8,79],[123.6,70]], 1.6,
    [[121,75,1.5,7,1.9,-.2],[125.4,89,1.4,8,1.9,-.45],[138,102.6,1.6,7,1.5,-.9],[132.4,103,1,12,-1.4,-.45],[126.4,100,1.1,11,-1.2,-.32],[129.4,107,.9,10,1.3,-.28],[136,110,.9,7,1.2,-.42],[140,111,.8,6,-1.2,-.5],[122.4,85.6,4,.9,-1.4,.5],[126,90,4,.7,-1,.5],[131,120,2,4,-.8,-.2],[122.4,69,2,1.6,1.4]], ['dress','legR','veil','tailR','handR']);
  }

  /* Choker, tie and square pendant */
  bend = upper;
  part('tie', () => {band([[95,59.6,1.1],[100,60.8,1.1],[105,59.6,1.1]], D[2]); band([[100,60,1.3],[99.8,66,1.1],[99.6,70,.9]], D[1]); line([[96,59.2,.3],[99,60,.3]],D[5])}, {line:0});
  part('pendant', () => stamp(['4433','4332','3322','3221','2211'],97,69,{4:ramps.gold[4],3:ramps.gold[3],2:ramps.gold[2],1:ramps.gold[1]}));
  bend = null;

  if (arms) for (const [side,n] of [[1,'R'],[-1,'L']]) if (!aside || n===nearSide) moveArm(side,n);

  /* Head: hood behind, face, ear, then the hair and the front edge of the hood */
  if (drawnHead) sideHead(); else frontHead();
  bend = null; shift = null;
  /* Depth shading: everything on the far side one step darker */
  if (shading && aside) for (const n of ['leg','boot','sleeve','hand','tail','loose']){const k = ids[n+farSide]; if (k) for (let i=0;i<buf.length;i++) if (owner[i]===k) buf[i] = down[buf[i]]}
}

/* A gold ring upright behind her. It turns with her, so its far half is behind her and its near half passes in front.
   put(x, y, colour) receives the pixels of one half */
function ring(yaw, front, put){
  const sn = sin(yaw*PI/180), cs = cos(yaw*PI/180), G = ramps.gold, R_ = 78;
  for (let i=0;i<900;i++){const a = i/900*2*PI, side = R_*cos(a), z = -side*sn-16*cs; if ((z>0)!==front) continue;
    const x = 100+side*cs-16*sn, y = 74+R_*sin(a), glow = max(0,cos(a*2+yaw*PI/90))**3;
    for (let v=-4;v<=4;v++) for (let u=-4;u<=4;u++){const d = hypot(u,v); if (d>4.3) continue; const e = u*cos(a)*cs+v*sin(a), tone = d>3.4 ? INK : G[max(1,min(4,round(2.4-(u+v)*.32+glow*1.2-(front ? 0 : .3))))]; put(round(x+u),round(y+v),tone,d>3.4 ? 1 : 2,e)}}
}
