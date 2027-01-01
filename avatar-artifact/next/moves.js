'use strict';
/* Moves. at(T) gives the pose T seconds after the start.
   x, y: whole body; yaw: turn, positive to the right of the screen; hip, waist: lean; twist, bow: chest; head: [turn, nod, tilt]
   arm: left and right of the screen. at: wrist in the space of the chest, x is outwards; pole: where the elbow points; along, palm: directions of the hand
   foot: at: ankle; local: turns with the body; knee: turn of the knees ---- */
const SPIN = 5.6, spinYaw = T => {const t = ((T%SPIN)+SPIN)%SPIN; return -720*step(t,1.1,3)};
const HANG_ARM = {at:[33,106,8],pole:[.6,0,-1],along:[.35,.95,.15],palm:[-.75,0,-.65],spread:.35,curl:.3,grip:0}, HIPS = {at:[20,97,8],pole:[1,.05,-.1],along:[-.85,.35,.4],palm:[-.45,.1,-.88],spread:.3,curl:.32,grip:.7,droop:4,follow:0};
const PRAY = {at:[3.4,86,20.5],pole:[1,.6,-.2],along:[-.1,-1,.1],palm:[-.97,0,-.26],spread:0,curl:0,grip:0,droop:6};
const mixPose = (a,b,k) => {if (typeof a==='number'&&typeof b==='number') return lerp(a,b,k); if (Array.isArray(a)&&Array.isArray(b)) return a.map((v,i) => mixPose(v,b[i],k)); if (a&&b&&typeof a==='object'){const o = {...b}; for (const n in a) o[n] = n in b ? mixPose(a[n],b[n],k) : a[n]; return o} return k<.5 ? a : b};
/* Between the prayer and open arms the hands go round in front of her, so the elbows never jam into the waist */
const sweep = (a,b,k,fore) => {const p = mixPose(a,b,k), out = sin(PI*k); p.at = [p.at[0],p.at[1]-3*out,p.at[2]+fore*out]; p.pole = V.add(p.pole,[.5*out,.3*out,0]); p.along = V.unit(V.add(p.along,[0,0,.04*fore*out])); p.palm = V.unit(V.add(p.palm,[0,0,-.7*out])); return p};
/* Rows [time, values...]: a smooth path through all rows that never swings past a value and does not halt on the way; hard: rows that are reached at full speed and stop dead */
const rows = (t,list,hard=[]) => {const n = list.length; let i = 0; while (i<n-2&&t>=list[i+1][0]) i++; const a = list[i], b = list[i+1], h = b[0]-a[0], u = clamp((t-a[0])/h), rise = (k,j) => (list[k+1][j]-list[k][j])/(list[k+1][0]-list[k][0]), at = (k,j) => {if (k<=0||k>=n-1) return 0; const p = rise(k-1,j), q = rise(k,j); return p*q>0 ? 2*p*q/(p+q) : 0};
  return a.slice(1).map((v,q) => {const j = q+1, w = b[j], m0 = hard.includes(i) ? 0 : at(i,j)*h, m1 = hard.includes(i+1) ? 1.9*(w-v) : at(i+1,j)*h; return (2*u**3-3*u*u+1)*v+(u**3-2*u*u+u)*m0+(3*u*u-2*u**3)*w+(u**3-u*u)*m1})};
const pose = (o={}) => ({x:0,y:0,yaw:0,hip:0,hipYaw:0,waist:0,twist:0,bow:0,head:[0,0,0],arm:[HANG_ARM,HANG_ARM],foot:[{local:true,at:[-12,212,0],yaw:-16},{local:true,at:[12,212,0],yaw:16}],knee:0,skirt:0,wind:1,ring:0,ringYaw:0,breath:0,gaze:[0,0],...o});
/* Repeating key poses [time, value], soft in and out */
const keys = (t, period, list) => {t = ((t%period)+period)%period; let a = list.at(-1), b = list[0], t0 = a[0]-period, t1 = b[0]; for (let i=0;i<list.length;i++) if (t>=list[i][0]){a = list[i]; b = list[(i+1)%list.length]; t0 = a[0]; t1 = i+1<list.length ? b[0] : b[0]+period} const u = step(t,t0,t1); return [lerp(a[1],b[1],u),a[1]===b[1] ? 0 : 4*u*(1-u)]};
/* Arms spread like wings: angle from hanging down, 90 is straight out; fore: that far in front of her, clear of flying hair */
const wing = (a,T,s,fore=0) => {const r = a*rad, k = 50; return {at:[15.4+k*sin(r),69+k*cos(r),3+fore+3*sin(T*1.7+s)],pole:[-.1,1,-.5],along:[sin(r*.8+.32),cos(r*.8+.32)*.8,.15],palm:[0,.75,-.65],spread:.9,curl:.22,grip:0,droop:9.5}};
const floating = (yaw, T, w, kL, kR, o) => pose({yaw,y:-9-4*sin(2*PI*T/SPIN*3),ring:1,ringYaw:yaw*.3+8*sin(T*.9),arm:[wing(w,T,0),wing(w+2*sin(T*2),T,1)],foot:[[-7,kL],[7,kR]].map(([x,k]) => ({local:true,at:[x,211-k*.75,-k*.9+2],yaw:x*.8,pitch:22+k*.5})),skirt:.8,wind:.5,...o});
const TURN = 3.6, TURN_YAW = [[0,-35],[.18,-35],[.32,-46],[.38,-80],[.45,-95],[.52,-135],[.58,-162],[.65,-180],[.78,-210],[.85,-238],[.98,-318],[1.05,-385],[1.11,-430],[1.18,-498],[1.25,-535],[1.38,-568],[1.51,-610],[1.64,-662],[1.77,-712],[1.95,-722],[2.2,-720],[2.7,-720],[3.3,-755],[3.6,-755]];
const steps = (t, list) => {let i = 0; while (i<list.length-2&&t>=list[i+1][0]) i++; const at = k => list[clamp(k,0,list.length-1)], [a,b,c,d] = [at(i-1),at(i),at(i+1),at(i+2)], u = clamp((t-b[0])/(c[0]-b[0])), h = c[0]-b[0], m1 = i ? (c[1]-a[1])/(c[0]-a[0])*h : 0, m2 = i<list.length-2 ? (d[1]-b[1])/(d[0]-b[0])*h : 0; return (2*u**3-3*u*u+1)*b[1]+(u**3-2*u*u+u)*m1+(3*u*u-2*u**3)*c[1]+(u**3-u*u)*m2};
/* Stand: the weight on one leg, the hip out over it, the other knee loose and its foot a little forward. Now and then she shifts to the other leg (loose foot back, weight over, the other foot out), looks aside or lays a hand on the cross at her chest.
   REST: [second, what, size]; after REST_END it starts again. Feet are planted: they stay where they are while the body moves over them */
const REST_END = 76, REST = [[5.5,'look',1],[11,'shift'],[18.5,'hair'],[26,'shift'],[33,'look',-1],[39.5,'shift'],[46,'look',-.7],[51.5,'hair'],[60,'shift'],[67.5,'look',.8]];
const LOOSE = {at:[39.5,105,3],pole:[.8,.1,-1],along:[.12,1,.2],palm:[-.8,.1,-.5],spread:.25,curl:.45,grip:0,droop:4}, LAID = {at:[19,103,17],pole:[1,.3,-.4],along:[-.55,.8,.22],palm:[-.3,.15,-.95],spread:.35,curl:.3,grip:0,droop:4};
const PROUD = {...HIPS,at:[20.5,96,7]};
const STROKE = [{...LAID,at:[13,86,20],pole:[1,.7,-.1],along:[-.75,-.65,.05],palm:[-.3,0,-.95],spread:.15,curl:.3},{...LAID,at:[12.5,84.5,20],pole:[1,.5,-.2],along:[-.75,-.65,.05],palm:[-.3,0,-.95],spread:.1,curl:.35}];
const standAt = T => {const t = ((T%REST_END)+REST_END)%REST_END; let w = 1, side = 1, fore = [0,1], hop = [0,0], aside = 0, lift = 0, down = 0, dip = 0;
  for (const [at,what,size] of REST){const u = t-at; if (u<0) break; if (what==='shift'){const old = side>0 ? 1 : 0, back = step(u,.05,.6), out = step(u,1.5,2.15); w = lerp(side,-side,step(u,.45,1.75)); dip = sin(PI*clamp((u-.3)/1.6)); fore = []; hop = []; fore[old] = 1-back; fore[1-old] = out; hop[old] = sin(PI*clamp((u-.05)/.55)); hop[1-old] = sin(PI*clamp((u-1.5)/.65)); side = -side} else if (what==='look') aside = size*step(u,0,.9)*(1-step(u,2.3,3.5)); else {lift = step(u,0,1.1)*(1-step(u,2.7,3.9)); down = step(u,1.2,2.6)}}
  const over = (w+1)/2, s = sin(T*.61), q = sin(T*.37+1), yaw = 1+6*w+1.2*q-3*aside, x = -6.5*w+.6*s, y = 3+1.2*dip, root = Mat.mul(Mat.move(x,y,0),Mat.yaw(yaw-2)), feet = [-1,1].map((i,k) => [i*(13+5*fore[k]),212-3.5*hop[k],lerp(-3,11,fore[k]),i*lerp(12,33,fore[k]),7*hop[k]]);
  return pose({yaw,x,y,hip:11.5*w+.7*s,hipYaw:3*w,waist:-17.5*w-1.1*s,twist:-4*w-3*aside,head:[-4-3*w+2*q+20*aside,-4.5+.8*sin(T*.7)+9*lift,11*w+1.2*s-3*aside],gaze:[.5*aside,.1*lift],knee:0,
    arm:[{...LOOSE,at:[42+5*over+1.5*s,104-7*over,5+5*over+2.5*q]},mixPose(PROUD,mixPose(STROKE[0],STROKE[1],down),lift)],foot:feet.map(([a,b,c,d,e]) => ({local:true,at:Mat.unat(root,[a,b,c]),yaw:d+2-yaw,pitch:e}))})};
/* Follow: the whole body goes for a point, one part after the other: eyes, head, chest and arm, hips, at last the feet. look.at is that point in the scene, or null.
   springs: [stiffness, damping] of each part, the slower ones swing over softly. Feet are planted in the scene; beyond about 45 degrees she turns on the spot with one real step of each foot.
   Without a point she looks about and goes back to stand: act is 1 while she follows and 0 in stand; rest is the time in stand */
const SPRINGS = {head:[130,18],nod:[130,18],chest:[52,10],lean:[30,7.9],up:[46,10],down:[38,9.4],near:[40,11],hx:[60,10.5],hy:[60,10.5],side:[38,11.5],hips:[26,7.6],x:[20,7],far:[46,11]};
const look = {}, resetLook = (rest=0) => {Object.assign(look,{at:null,gaze:[0,0],act:0,rest,gone:9,last:1,arm:1,stance:0,wish:0,wait:0,walk:null,feet:null,home:true,vel:{}}); for (const n in SPRINGS) look[n] = look.vel[n] = 0; look.hx = 40; look.hy = 90; look.side = 1}; resetLook();
const planted = p => {const root = Mat.mul(Mat.move(p.x,p.y,p.z||0),Mat.yaw(p.yaw)); return p.foot.map(f => f.local ? {at:Mat.at(root,f.at),yaw:(f.yaw||0)+p.yaw,pitch:f.pitch||0} : f)};
/* where a foot stands when she faces s degrees: the one on the side of the point leads, a little forward and turned out */
const footFor = (i,s) => {const e = i ? 1 : -1, lead = e*s>0 ? 1 : 0, c = cos(s*rad), n = sin(s*rad), x = e*(s ? 13.5 : 11.5), z = s ? (lead ? 5 : -4) : e*1.5; return {at:[s*.45+x*c+z*n,212,z*c-x*n],yaw:s+e*(lead ? 20 : 14),pitch:0}};
function lookStep(dt){
  const L = look, on = !!L.at; if (on){if (L.gone) L.gone = 0} else L.gone += dt;
  const about = !on&&L.gone<2.6, [fx,fy] = on ? [clamp(L.at[0],-112,112),clamp(L.at[1],-40,265)] : about ? [L.gone<.35 ? 30*L.last : L.gone<1.45 ? -34*L.last : 16*L.last,46] : [0,44];
  if (on&&abs(fx)>6) L.last = sign(fx); if (on&&abs(fx)>14) L.arm = sign(fx);
  const busy = on||about||L.walk||!L.home; L.act = clamp(L.act+(busy ? dt/.45 : -dt/.9)); if (L.act>0&&busy) L.rest = 0; else L.rest += dt;
  const A = atan2(fx*.85,42)/rad, N = atan2(fy-42,95)/rad, k = clamp(fx/95,-1,1), near = on ? (1-step(abs(fx),14,46))*step(fy,20,50)*(1-step(fy,120,175)) : 0;
  const goal = {head:A,nod:N*(N<0 ? .62 : .54),lean:k,up:step(-fy,-30,28),down:clamp((fy-95)/150),near,side:L.arm,hx:on ? fx : 40*L.last,hy:on ? fy : 100,chest:clamp(A*.8,L.hips-26,L.hips+26),hips:clamp(A*.58,L.stance-24,L.stance+24),x:L.stance*.45+14*k,far:abs(k)};
  for (let q=dt;q>1e-6;q-=1/120){const h = min(q,1/120); for (const n in SPRINGS){const [s,d] = SPRINGS[n]; L.vel[n] += ((goal[n]-L[n])*s-L.vel[n]*d)*h; L[n] += L.vel[n]*h}}
  L.gaze = [clamp((A-L.head)*.05+A*.007,-1.1,1.1),clamp((N-L.nod)*.018+min(0,N)*.022,-.8,.8)];
  /* the feet: a wish to turn must last a moment; then the leading foot goes, and when it is down the other one */
  if (!L.feet||!L.act&&!L.walk) L.feet = planted(standAt(L.rest));
  const wish = !on ? 0 : abs(A)>45 ? round(A*.62/6)*6 : abs(A)<24||A*L.stance<0 ? 0 : L.stance; L.wait = abs(wish-L.stance)>10 ? L.wait+dt : 0;
  if (!L.walk&&(L.wait>.16||!on&&L.gone>1.6&&!L.home)){const first = wish-L.stance>0 ? 1 : 0; L.stance = wish; L.wait = 0; L.walk = {t:0,first,from:L.feet,to:on ? [0,1].map(i => footFor(i,wish)) : planted(standAt(0))}; L.home = !on}
  if (L.walk){const w = L.walk; w.t += dt; L.feet = w.from.map((a,i) => {const b = w.to[i], u = clamp((w.t-(i===w.first ? 0 : .3))/.3), m = step(u,0,1), up = sin(PI*u); return {at:[lerp(a.at[0],b.at[0],m),lerp(a.at[1],b.at[1],m)-7*up,lerp(a.at[2],b.at[2],m)],yaw:lerp(a.yaw,b.yaw,m),pitch:lerp(a.pitch,b.pitch,m)+16*up}}); if (w.t>=.6) L.walk = null}
}
const followAt = T => {
  const L = look, rest = standAt(L.rest), act = step(L.act,0,1); if (!L.feet) return rest;
  const s = sin(T*.9), {lean,down,near} = L, up = clamp(L.up,0,1.1), side = clamp(L.side,-1,1), bow = 30*down-11*up-8*near, hip = -9*lean+.5*s, waist = 25*lean*(1-.35*down)-.8*s;
  const p = {x:L.x+.5*s,y:3+25*down-14*up,z:-9*down-3*near,yaw:L.hips,hip,hipYaw:0,waist,twist:L.chest-L.hips,bow,head:[L.head-L.chest,clamp(L.nod-bow*.9,-13,18),7*lean-2*side*(1-abs(lean))],gaze:L.gaze,knee:0};
  const pelvis = Mat.mul(Mat.mul(Mat.move(p.x,p.y,p.z),Mat.yaw(p.yaw)),Mat.mul(Mat.move(0,-8,0),Mat.about([0,104,0],Mat.roll(hip))));
  /* on tiptoe, and the heel of the leg without weight comes up; then she sinks just so far that both feet reach the floor */
  const foot = L.feet.map((f,i) => {const free = clamp((i ? -1 : 1)*lean)*3.5, rise = max(12*up,free); return {...f,at:[f.at[0],f.at[1]-rise,f.at[2]],pitch:f.pitch+rise*3.4}});
  let sink = 0; foot.forEach((f,i) => {const h = Mat.at(pelvis,[(i ? 1 : -1)*10.4,117,0]), flat = hypot(h[0]-f.at[0],h[2]-f.at[2]); sink = max(sink,f.at[1]-sqrt(max(0,103.6**2-flat*flat))-h[1])}); p.y += sink;
  const chest = Mat.mul(Mat.mul(Mat.move(0,sink,0),pelvis),Mat.about([0,92.3,0],Mat.roll(waist),Mat.yaw(p.twist),Mat.pitch(bow)));
  /* the hand on the side of the point reaches for it and stops short of it; the other arm goes out the other way for balance */
  p.arm = [-1,1].map(e => {const root = Mat.at(chest,[e*15.4,69,-1]), to = V.sub([L.hx+e*((1-L.far)*(44*step(70-L.hy,0,50)+30*down)+38*down*L.far),L.hy-50*down*L.far,lerp(50-26*up,22,L.far)],root), d = V.len(to), go = V.unit(to), long = clamp(d-12,24,50), at = Mat.unat(chest,V.add(root,V.mul(go,long))), o = Mat.at(chest,[0,0,0]), dir = V.sub(Mat.unat(chest,V.add(o,go)),[0,0,0]), my = step(e*side,-.5,.8)*(1-.45*near);
    const swing = abs(lean)*.6*(1-down)+down*.15+up*.4, calm = {...LOOSE,at:[43+7*swing,104-15*swing,4+13*down],along:[.12+.6*swing,1-.45*swing,.2],spread:.3,curl:.4};
    return mixPose(calm,{at:[max(e*at[0],6),at[1],max(at[2],8)],pole:[.75,1,-.5],along:[e*dir[0],dir[1],dir[2]],palm:[-.25,.8,-.5],spread:.45,curl:.2,grip:0,droop:5},my)});
  const q = pose({...p,foot}); if (act>=1) return q; const r = {...mixPose(rest,q,act),foot:L.feet.map((f,i) => ({...f,at:V.mix(f.at,foot[i].at,act),pitch:lerp(f.pitch,foot[i].pitch,act)}))}; return r};
/* Arms low and open, palms to the front, fingers bent like claws */
const claw = (a,T,s) => ({...wing(a,T,s,4),pole:[.5,.3,-1],along:[.55,.75,.35],palm:[-.15,-.25,.95],spread:.7,curl:.42,droop:6});
/* A hanging leg, toes down; k: how far its knee is drawn up in front of her */
const drawn = (e,k) => ({local:true,at:[e*lerp(6.5,8,k),lerp(212,186,k),lerp(-1,-5,k)],yaw:e*lerp(6,14,k),pitch:lerp(26,40,k)});
/* Forearms crossed in front of the corset, one before the other */
const CROSSED = [0,1].map(i => ({at:[-5,86+3*i,19+4*i],pole:[1,.5,-.2],along:[-.8,-.5,.1],palm:[-.2,.1,-.97],spread:.15,curl:.5,grip:.3,droop:4}));
const THROWN = {at:[46,97,10],pole:[.4,-.2,-1],along:[.6,.75,.2],palm:[-.2,.35,-.9],spread:.7,curl:.25,grip:0,droop:6}, CLAP = 1.9;
/* The proud stance with planted feet, for moves on the spot; she settles into it in the first second */
const swagger = (T,o) => {const s = sin(T*.9), w = step(T,.05,1.2); return pose({x:-6.5*w+.7*s,y:3*w,hip:11.5*w+.7*s,hipYaw:3,foot:[{at:[-13,212,-3],yaw:-12},{at:[18.5,212,10],yaw:34}],...o,waist:(o.waist||0)*w})};
const MOVES = {
  stand: {at:standAt},
  follow: {at:followAt},
  /* Slow and mocking: the weight on one leg, chin down, the hands snap together and part without haste */
  clap: {face:'fierce', at:T => {const t = ((T%CLAP)+CLAP)%CLAP, o = rows(t,[[0,0],[.3,0],[1.05,1],[1.5,1.06],[1.72,0],[CLAP,0]],[4])[0], s = sin(2*PI*T/(2*CLAP)), jolt = Math.exp(-7*t)*sin(PI*clamp(t/.3)), hand = i => ({at:[3.4+10*o+(i ? 2 : -2),90-4*o-(i ? 2*o : 0),21],pole:[1,.35,-.3],along:[-.25+.3*o,-.95,.25],palm:[-.97+.5*o,0,-.26+.75*o],spread:.05+.15*o,curl:.1+.16*o,grip:0,droop:4});
    return swagger(T,{yaw:7+4*s,waist:-22+1.5*s,bow:3+2.5*jolt,twist:-3*s,head:[-9-3*s,5+4*jolt,10+2*s],arm:[hand(0),hand(1)],gaze:[.25,-.1]})}},
  /* A turning step: front, a hit to the right, front, a hit to the left. Each hit is reached fast and held; one hand stays on the hip, the other arm is thrown down and out */
  dance: {face:'fierce', at:T => {const t = ((T*8%12)+12)%12, s = rows(t,[[0,0],[1.5,1.08],[2.2,1],[4.6,.96],[6,0],[7.5,-1.08],[8.2,-1],[10.6,-.96],[12,0]])[0], [fl,l] = keys(t,12,[[0,-10],[1.5,17],[4.6,17],[6,-10],[6.6,-10],[7.6,-4],[10.6,-4],[11.6,-10]]), [fr,g] = keys(t,12,[[.5,10],[1.5,4],[4.6,4],[5.6,10],[6.4,10],[7.6,-17],[10.6,-17],[12,10]]), a = abs(s), hit = e => step(e*s,.25,1);
    return pose({x:8*s,y:4*a,yaw:36*s,hip:-13*s,waist:21*s,twist:-9*s,bow:4*a,head:[2*s,3+3*a,-13*s],arm:[mixPose(HIPS,THROWN,hit(-1)),mixPose(HIPS,THROWN,hit(1))],foot:[{at:[fl,212-5*l,s>0 ? 8*a : -5*a],yaw:-16+46*s,pitch:16*l},{at:[fr,212-5*g,s<0 ? 8*a : -5*a],yaw:16+46*s,pitch:16*g}],knee:4*s,wind:-6.5*s})}},
  pray: {face:'calm', shut:true, at:T => {const s = sin(PI*T/2.2); return swagger(T,{yaw:5+5*s,waist:-20-1.5*s,bow:6,head:[-5-2*s,11,7+2*s],arm:[PRAY,PRAY],wind:.7})}},
  /* She hangs in the ring like a threat: chin down, arms low and open with bent fingers, one knee drawn up */
  float: {face:'fierce', at:T => {const k = list => keys(T,SPIN,list)[0], n = k([[0,0],[2.2,0],[2.9,1],[5,1]]), w = k([[0,44],[1.4,56],[2.8,42],[4.2,56]]), b = sin(PI*T/SPIN); return floating(26*b,T,w,0,0,{hip:lerp(-7,7,n),waist:lerp(9,-9,n),bow:5,head:[-10*b,7,lerp(-7,7,n)],gaze:[0,-.2],arm:[claw(w,T,0),claw(w,T,1)],foot:[drawn(-1,1-n),drawn(1,n)]})}},
  /* Two turns on the spot in a second and a half, on one planted boot: the other knee is drawn up, one hand stays on the hip, the other arm is thrown out.
     She starts and lands with the weight on one leg; the thrown arm comes home late, to the cross at her chest */
  turn: {face:'fierce', at:T => {const t = ((T%TURN)+TURN)%TURN, yaw = steps(t,TURN_YAW), go = step(t,.1,.5), fast = go*(1-step(t,1.45,1.95)), rise = sin(PI*clamp((t-.2)/1.6)), up = step(t,.2,.55)*(1-step(t,1.3,1.72)), land = 1-step(t,0,.75)*(1-step(t,1.35,2.2)), hit = Math.exp(-5*max(t-1.8,0))*step(t,1.55,1.8), out = step(t,0,.36)*(1-step(t,2.6,3.3)), low = 3.5*land+2.5*hit;
    return pose({yaw,y:-1.5*rise+low,x:1.5*sin(yaw*rad)*fast-6*land,hip:lerp(-4,13,land),waist:lerp(7,-23,land),bow:3+3*hit,head:[t<.5 ? -8*step(t,.05,.3) : 6*step(t,1.45,1.6)*(1-step(t,1.7,2.1)),4+3*hit,9*land],
      arm:[HIPS,sweep(LAID,mixPose({...THROWN,at:[49,98,9]},wing(68,T,1,6),fast),out,2)],foot:[{local:true,at:[lerp(-4,-12,land),212-low,-2*land],yaw:-12},{local:true,at:[lerp(17.5,7,up),212-low-24*up,lerp(8,-3,up)],yaw:lerp(32,16,up),pitch:34*up}],skirt:.4*rise,wind:.4})}},
  /* Timed from the second video: wings, two turns, wings */
  spin: {face:'fierce', at:T => {const k = list => keys(T,SPIN,list)[0], fold = k([[0,0],[.7,0],[1.15,1],[2.3,1],[2.95,0]]), w = k([[0,56],[.7,70],[1.15,52],[2.5,52],[3.05,74],[3.8,58],[5,54]]), up = k([[0,.8],[.7,0],[1.2,.25],[2.6,.25],[3.05,1],[4.9,.9]]);
    return floating(spinYaw(T),T,w,0,0,{ringYaw:8*sin(T*.9)-34*sin(spinYaw(T)/2*rad),bow:lerp(4,7,fold),hip:6*up,waist:-8*up,head:[0,6,5*up],gaze:[0,-.2],arm:[0,1].map(i => mixPose(claw(w,T,i),CROSSED[i],fold)),foot:[drawn(-1,0),drawn(1,up)]})}}};
/* Expressions: number for the paint, blush, breathing speed, seconds between blinks, drawings with the eyes shut */
const MOODS = {calm:{id:0,lid:.22,breath:1,gap:[2.4,6],shut:2}, smile:{id:1,breath:1,gap:[2.4,5.5],shut:2}, surprised:{id:2,breath:1.7,gap:[3.5,7],shut:1}, sad:{id:3,breath:.8,gap:[2,4.5],shut:4}, fierce:{id:5,lid:.1,breath:1.25,gap:[4,8],shut:1}, sleepy:{id:4,lid:.95,breath:.65,gap:[1.4,3.2],shut:12}};
const breathAt = t => {const s = t%4.8; return s<1.7 ? step(s,0,1.7) : 1-step(s,1.7,4)};
/* Drives one figure: time, breath, blinks, expression, the change from one move to the next */
function makeActor(she){
  const a = {move:'stand',mood:'calm',face:'',clock:0,start:0,breath:0,blink:[],next:2,from:null,mix:1,pose:null,drawing:null,
    setMove(n){if (!MOVES[n]||n===a.move) return !!MOVES[n]; if (a.pose){const w = ((a.pose.yaw+180)%360+360)%360-180; a.from = {...a.pose,foot:a.pose.foot.map(f => ({...f,yaw:f.yaw-(a.pose.yaw-w)})),ringYaw:0,yaw:w}; a.mix = 0} const old = a.move, rest = old==='stand' ? a.clock-a.start : old==='follow'&&!look.act ? look.rest : 0; a.move = n; a.start = a.clock-(n==='stand' ? rest : 0); a.face = MOVES[n].face||''; resetLook(n==='follow' ? rest : 0); return true},
    setMood(n){if (!MOODS[n]) return false; if (n!==(a.face||a.mood)) a.blink = [.5,1,1,.5]; a.mood = n; a.face = ''; return true},
    step(dt){a.clock += dt; const m = MOODS[a.face||a.mood], mv = MOVES[a.move], T = a.clock-a.start; a.breath += dt*m.breath; if (a.move==='follow') lookStep(dt); let p = she.settle(mv.at(T)); p.breath = breathAt(a.breath);
      if (a.mix<1){a.mix = min(1,a.mix+dt/.58); const k = step(a.mix,0,1); if (k<1) p = {...mixPose(a.from,p,k),breath:p.breath}}
      if (dt && a.clock>a.next){a.blink.push(.5,...Array(m.shut).fill(1),.5); if (Math.random()<.2) a.blink.push(0,.5,1,.5); a.next = a.clock+m.gap[0]+Math.random()*(m.gap[1]-m.gap[0])}
      const blink = mv.shut ? 1 : a.blink.shift()||0; a.pose = p; she.place(p,dt,a.clock); a.drawing = {mood:m.id,lid:max(m.lid||0,0),blink,sing:p.sing||0,gaze:p.gaze}; return p}};
  return a}
