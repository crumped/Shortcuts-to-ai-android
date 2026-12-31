'use strict';
/* Moves. at(T) gives the pose T seconds after the start.
   x, y: whole body; yaw: turn, positive to the right of the screen; hip, waist: lean; twist, bow: chest; head: [turn, nod, tilt]
   arm: left and right of the screen. at: wrist in the space of the chest, x is outwards; pole: where the elbow points; along, palm: directions of the hand
   foot: at: ankle; local: turns with the body; knee: turn of the knees ---- */
const SPIN = 5.6, spinYaw = T => {const t = ((T%SPIN)+SPIN)%SPIN; return -720*step(t,1.1,3)};
const HANG_ARM = {at:[47,101,9],pole:[.6,0,-1],along:[.8,.6,.1],palm:[-.3,.6,-.75],spread:.7,curl:.22,grip:0}, HIPS = {at:[27.5,86,5],pole:[1,.3,-.12],along:[-.72,.5,.45],palm:[-.5,.1,-.85],spread:.3,curl:.3,grip:.7,droop:4,follow:0};
const PRAY = {at:[3.4,86,20.5],pole:[1,.6,-.2],along:[-.1,-1,.1],palm:[-.97,0,-.26],spread:0,curl:0,grip:0,droop:6};
const mixPose = (a,b,k) => {if (typeof a==='number'&&typeof b==='number') return lerp(a,b,k); if (Array.isArray(a)&&Array.isArray(b)) return a.map((v,i) => mixPose(v,b[i],k)); if (a&&b&&typeof a==='object'){const o = {...b}; for (const n in a) o[n] = n in b ? mixPose(a[n],b[n],k) : a[n]; return o} return k<.5 ? a : b};
/* Between the prayer and open arms the hands go round in front of her, so the elbows never jam into the waist */
const sweep = (a,b,k,fore) => {const p = mixPose(a,b,k), out = sin(PI*k); p.at = [p.at[0],p.at[1]-3*out,p.at[2]+fore*out]; p.pole = V.add(p.pole,[.5*out,.3*out,0]); p.along = V.unit(V.add(p.along,[0,0,.04*fore*out])); p.palm = V.unit(V.add(p.palm,[0,0,-.7*out])); return p};
/* A blow with the halberd in both hands. swing(a): directions of the shaft and the edge at a degrees along the blow, 0 is up to the right of the screen, 90 towards the viewer and up to the left, 180 down to the left */
const BLOW = [V.unit([.62,-.76,-.2])]; BLOW.push(V.unit(V.sub([-.62,-.35,.7],V.mul(BLOW[0],V.dot([-.62,-.35,.7],BLOW[0])))));
const swing = (a,at,apart=12,flat=0) => {const c = cos(a*rad), s = sin(a*rad), [p,q] = flat ? BLOW.map(v => V.unit([v[0],v[1],v[2]*(1-flat)])) : BLOW;   // flat 1: the swing stays in the plane of the picture
  return {at,apart,up:V.add(V.mul(p,c),V.mul(q,s)),edge:V.add(V.mul(p,-s),V.mul(q,c))}}, READY = {...swing(-16,[2,86,27],15),scene:true};
/* Rows [time, values...]: from row to row, soft in and out; hard: rows whose way in starts slowly and stops dead */
const rows = (t,list,hard=[]) => {let i = 0; while (i<list.length-2&&t>=list[i+1][0]) i++; const a = list[i], b = list[i+1], u = clamp((t-a[0])/(b[0]-a[0])), k = hard.includes(i+1) ? u**1.7 : u*u*(3-2*u); return a.slice(1).map((v,j) => lerp(v,b[j+1],k))};
const pose = (o={}) => ({x:0,y:0,yaw:0,hip:0,hipYaw:0,waist:0,twist:0,bow:0,head:[0,0,0],arm:[HANG_ARM,HANG_ARM],foot:[{local:true,at:[-12,212,0],yaw:-16},{local:true,at:[12,212,0],yaw:16}],knee:0,skirt:0,wind:1,ring:0,ringYaw:0,halberd:0,carry:1,wield:0,weapon:READY,past:[],breath:0,gaze:[0,0],...o});
/* Repeating key poses [time, value], soft in and out */
const keys = (t, period, list) => {t = ((t%period)+period)%period; let a = list.at(-1), b = list[0], t0 = a[0]-period, t1 = b[0]; for (let i=0;i<list.length;i++) if (t>=list[i][0]){a = list[i]; b = list[(i+1)%list.length]; t0 = a[0]; t1 = i+1<list.length ? b[0] : b[0]+period} const u = step(t,t0,t1); return [lerp(a[1],b[1],u),a[1]===b[1] ? 0 : 4*u*(1-u)]};
/* Arms spread like wings: angle from hanging down, 90 is straight out; fore: that far in front of her, clear of flying hair */
const wing = (a,T,s,fore=0) => {const r = a*rad, k = 50; return {at:[15.4+k*sin(r),69+k*cos(r),3+fore+3*sin(T*1.7+s)],pole:[-.1,1,-.5],along:[sin(r*.8+.32),cos(r*.8+.32)*.8,.15],palm:[0,.75,-.65],spread:.9,curl:.22,grip:0,droop:9.5}};
const floating = (yaw, T, w, kL, kR, o) => pose({yaw,y:-9-4*sin(2*PI*T/SPIN*3),ring:1,ringYaw:yaw*.3+8*sin(T*.9),arm:[wing(w,T,0),wing(w+2*sin(T*2),T,1)],foot:[[-7,kL],[7,kR]].map(([x,k]) => ({local:true,at:[x,211-k*.75,-k*.9+2],yaw:x*.8,pitch:22+k*.5})),skirt:.8,wind:.5,...o});
/* Follow: she turns towards a point: eyes first, then the head, the body last. look.at is that point in the scene, or null */
const look = {at:null,head:0,nod:0,body:0,gaze:[0,0]}, resetLook = () => Object.assign(look,{at:null,head:0,nod:0,body:0,gaze:[0,0]});
function lookStep(dt){const a = look.at ? clamp(look.at[0]*.75,-72,72) : 0, n = look.at ? clamp((look.at[1]-44)*.16,-14,16) : 0, near = 1-exp(-dt*7), slow = 1-exp(-dt*3.2);
  look.head += (a-look.head)*near; look.nod += (n-look.nod)*near; look.body += (a*.55-look.body)*slow; look.gaze = [clamp((a-look.head)*.09+a*.008,-1.1,1.1),clamp((n-look.nod)*.12+n*.03,-.7,.8)]}
const TURN = 3.6, TURN_YAW = [[0,-35],[.18,-35],[.32,-46],[.38,-80],[.45,-95],[.52,-135],[.58,-162],[.65,-180],[.78,-210],[.85,-238],[.98,-318],[1.05,-385],[1.11,-430],[1.18,-498],[1.25,-535],[1.38,-568],[1.51,-610],[1.64,-662],[1.77,-712],[1.95,-722],[2.2,-720],[2.7,-720],[3.3,-755],[3.6,-755]];
const steps = (t, list) => {let i = 0; while (i<list.length-2&&t>=list[i+1][0]) i++; const at = k => list[clamp(k,0,list.length-1)], [a,b,c,d] = [at(i-1),at(i),at(i+1),at(i+2)], u = clamp((t-b[0])/(c[0]-b[0])), h = c[0]-b[0], m1 = i ? (c[1]-a[1])/(c[0]-a[0])*h : 0, m2 = i<list.length-2 ? (d[1]-b[1])/(d[0]-b[0])*h : 0; return (2*u**3-3*u*u+1)*b[1]+(u**3-2*u*u+u)*m1+(3*u*u-2*u**3)*c[1]+(u**3-u*u)*m2};
/* The blow goes from high over her left shoulder down to her right. The shaft always passes in front of her, on the side of the viewer, never through her: at (x, y, z of the grip) is in the scene, from the middle of the chest.
   Her left hand is the upper one, her right hand the lower one, both on the shaft all the time */
const SLASH = 3.4, slashAt = t => {
  const [a] = rows(t,[[0,-16],[.2,-16],[.62,-30],[.98,-42],[1.22,-46],[1.4,150],[1.48,157],[1.75,154],[2.1,146],[2.5,92],[2.72,40],[3,-16],[3.4,-16]],[5]);
  const [px,py,pz,apart] = rows(t,[[0,2,86,27,15],[.2,2,86,27,15],[.62,11,78,27,14],[.98,19,73,24,13],[1.22,21,72,23,13],[1.31,5,68,34,13],[1.4,-12,89,33,14],[1.48,-13,91,32,14],[1.75,-13,92,32,14],[2.1,-7,89,32,14],[2.3,-1,86,32,14],[2.5,-13,81,31,14],[2.72,-12,82,31,15],[3,2,86,27,15],[3.4,2,86,27,15]]);
  const [yaw,twist,bow,waist,hip,x,y,hy,hn,ht] = rows(t,[[0,-14,-10,0,5,-4,1,3,10,2,-5],[.2,-14,-10,0,5,-4,1,3,10,2,-5],[.95,22,16,-5,9,6,-7,13,-34,3,7],[1.18,25,18,-7,9,7,-6,14,-38,3,8],[1.44,-34,-20,17,-7,-5,8,25,34,-6,-6],[1.75,-35,-21,18,-7,-5,8,26,35,-6,-6],[2.1,-31,-18,12,-6,-5,5,17,31,-4,-5],[2.6,-20,-13,3,1,-4,2,7,18,0,-4],[3,-14,-10,0,5,-4,1,3,10,2,-5],[3.4,-14,-10,0,5,-4,1,3,10,2,-5]]);
  const wide = step(t,.35,.75)*(1-step(t,2.7,3.05)), slide = 4*sin(PI*clamp((t-.35)/.4))+4*sin(PI*clamp((t-2.7)/.35)), go = step(t,1.12,1.38)*(1-step(t,2.2,2.75)), lift = sin(PI*clamp((t-1.1)/.28))*9+sin(PI*clamp((t-2.2)/.55))*5, back = step(t,.3,.9)*(1-step(t,1.2,1.42)), jolt = t>1.41&&t<1.62 ? sin((t-1.41)*95)*(1.62-t)*6 : 0;
  return pose({halberd:1,wield:1,weapon:{...swing(a,[px,py,pz],apart,step(t,2,2.3)*(1-step(t,2.65,3))),scene:true},yaw,twist,bow,waist,hip,x:x+jolt,y,head:[hy,hn,ht],gaze:[-.3,0],wind:1-3*step(t,1.3,1.5)*(1-step(t,1.9,2.6)),
    arm:[{...HANG_ARM,pole:[.8,.75,-.1],curl:1.05,spread:0,grip:.2,droop:6},{...HANG_ARM,pole:[.9,.7,-.1],curl:1.05,spread:0,grip:.2,droop:6}],
    foot:[{at:[lerp(-14-8*wide,-30,go),212-lift,lerp(5,17,go)],yaw:lerp(-22,-52,go)+14*back,pitch:-lift*1.2},{at:[lerp(17+12*wide,38,go),212-slide-6*go-5*sin(PI*go),-6-8*go],yaw:lerp(20,-18,go)+16*back,pitch:16*go}]})};
const MOVES = {
  stand: {at:T => pose({head:[-5+3*sin(T*.5),.8*sin(T*.7),5+1.2*sin(T*.41)],hip:4+.8*sin(T*.6),waist:-7-1.2*sin(T*.6),yaw:8,x:-2,foot:[{local:true,at:[-9,212,7],yaw:-12},{local:true,at:[13,212,-7],yaw:22}]})},
  /* The halberd over the shoulders, one hand on it, the other arm loose, the weight on one leg */
  halberd: {at:T => {const s = sin(T*.6), q = sin(T*.5); return pose({halberd:1,yaw:-5,x:-.5+.6*s,y:4,hip:-14-.8*s,hipYaw:8,waist:20+1.1*s,twist:-7,head:[7+3*q,6,-12+sin(T*.4)],gaze:[-.1,-.5],
    arm:[{at:[37,83,5],pole:[0,1,.3],along:[.2,-1,-.1],palm:[.1,-.15,1],spread:.35,curl:.7,grip:.1,follow:1.3},{at:[49,97+.7*s,8],pole:[.7,.5,-.7],along:[.95,-.02+.05*q,.3],palm:[.05,.95,-.3],spread:1,curl:.14+.05*q,grip:0}],
    foot:[{local:true,at:[-17,203,-6],yaw:-26,pitch:20},{local:true,at:[0,208,7],yaw:10}],knee:18})}},
  guard: {at:T => pose({halberd:1,carry:0,yaw:-6,hip:-3+.6*sin(T*.6),waist:4+.8*sin(T*.6),head:[9+3*sin(T*.5),1,-4+sin(T*.4)],arm:[HIPS,{at:[38,80,12],pole:[.5,1,-.6],along:[.93,-.1,.34],palm:[-.34,0,.93],spread:0,curl:1.05,grip:.2,follow:.3}],foot:[{local:true,at:[-13,212,-5],yaw:-20},{local:true,at:[9,212,6],yaw:12}]})},
  /* Long wind-up over the shoulder, a step and the blow in an eighth of a second, a dead stop, slow way back */
  slash: {face:'fierce', at:T => {const t = ((T%SLASH)+SLASH)%SLASH, p = slashAt(t); if (t>1.31&&t<1.48){const end = min(t,1.42), from = max(1.24,end-.1)+(t>1.42 ? (t-1.42)*1.2 : 0); p.past = Array.from({length:9},(_,i) => slashAt(lerp(end,min(from,end-.004),i/8)))} return p}},
  follow: {at:T => {const s = look.body/40; return pose({yaw:look.body*.8,twist:look.body*.2,head:[look.head-look.body,look.nod,2*s],hip:-1.4*s,waist:1.5*s,x:2*s,gaze:look.gaze,arm:[HANG_ARM,HANG_ARM]})}},
  clap: {face:'smile', at:T => {const o = keys(T/1.25*10,10,[[0,0],[1.4,0],[4.6,1],[6.6,1],[9.4,0]])[0], s = sin(PI*T/1.25), hand = {at:[3.4+8*o,86-7*o,20.5-1*o],pole:[1,.75,-.25],along:[-.1+.3*o,-1,.12],palm:[-.97+.82*o,0,-.26+1.2*o],spread:.05+.2*o,curl:.1+.14*o,grip:0,droop:6.2};
    return pose({x:2*s,yaw:24*s,hip:-2*s,waist:3*s,bow:-2*(1-o),head:[4*s,3-6*o,3*s],arm:[hand,hand],foot:[{at:[-10+1.5*s,212,0],yaw:-12+12*s},{at:[10+1.5*s,212,0],yaw:12+12*s}],sing:o>.75 ? 2 : o>.25 ? 1 : 0})}},
  /* A turning step, timed from the first video: front, right for 3/8 s, front, left */
  dance: {face:'smile', at:T => {const t = T*8, s = keys(t,12,[[0,0],[1.6,1],[4.4,1],[6.2,0],[7,0],[8.6,-1],[10.6,-1]])[0], [fl,l] = keys(t,12,[[0,-9],[1.6,15],[4.6,15],[6,-9],[7.2,-9],[8.4,-3],[10.6,-3],[11.6,-9]]), [fr,g] = keys(t,12,[[.2,9],[1.4,3],[4.6,3],[5.8,9],[7,9],[8.6,-15],[10.6,-15],[12,9]]), a = abs(s);
    return pose({x:7*s,y:2.2*a,yaw:34*s,hip:-10*s,waist:16*s,bow:-3*a,head:[8*s,2*a,-11*s],arm:[HIPS,HIPS],foot:[{at:[fl,212-4*l,s>0 ? 7*a : -4*a],yaw:-14+44*s,pitch:14*l},{at:[fr,212-4*g,s<0 ? 7*a : -4*a],yaw:14+44*s,pitch:14*g}],knee:4*s,wind:-5.5*s})}},
  pray: {face:'calm', shut:true, at:T => {const s = sin(PI*T/1.4); return pose({x:4*s,y:1.2*s*s,yaw:12*s,hip:-3.5*s,waist:5*s,bow:3,head:[-3*s,9,-3*s],arm:[PRAY,PRAY],foot:[{at:[-9,212,0],yaw:-10},{at:[9,212,0],yaw:10}],knee:3*s,wind:.7})}},
  float: {face:'smile', at:T => {const k = list => keys(T,SPIN,list)[0]; return floating(34*sin(PI*T/SPIN),T,k([[0,80],[.7,50],[1.4,90],[2.1,86],[2.8,50],[3.5,84],[4.2,50],[4.9,90],[5.3,88]]),k([[0,0],[2.2,0],[3,16],[4,0]]),k([[0,16],[.8,2],[1.4,16],[2.2,0],[4.4,0],[5.1,16]]),{head:[-8*sin(PI*T/SPIN),2,2*sin(T)]})}},
  /* Timed from the third video: out of the prayer, two turns on the spot in a second and a half, arms low and open */
  turn: {face:'smile', at:T => {const t = ((T%TURN)+TURN)%TURN, yaw = steps(t,TURN_YAW), open = step(t,.28,.62)*(1-step(t,2.6,3.2)), rise = sin(PI*clamp((t-.25)/1.5)), arm = i => sweep(PRAY,wing(52+8*sin(PI*clamp((t-.3)/1.6))-4*step(t,1.7,2.3),T,i,14*rise),open,13);
    return pose({yaw,y:-1.5*rise,x:1.5*sin(yaw*rad),head:[t<.5 ? -8*step(t,.05,.3) : 6*step(t,1.45,1.6)*(1-step(t,1.7,2.1)),4*(1-open),0],arm:[arm(0),arm(1)],foot:[{local:true,at:[-7.5,212,1.5*rise],yaw:-9},{local:true,at:[7.5,212,-1.5*rise],yaw:9}],skirt:.4*rise,wind:.4})}},
  /* Timed from the second video: wings, two turns, wings */
  spin: {face:'smile', at:T => {const k = list => keys(T,SPIN,list)[0]; return floating(spinYaw(T),T,k([[0,84],[.35,50],[.75,92],[1.15,50],[2.9,50],[3.4,92],[4,50],[4.6,92],[5.1,86]]),k([[0,0],[3.2,0],[3.7,17],[4.3,0]]),k([[0,16],[.4,2],[.8,18],[1.2,0],[4.3,0],[4.8,18]]),{ringYaw:8*sin(T*.9)-34*sin(spinYaw(T)/2*rad),head:[0,1,0],...(fold => fold ? {arm:[0,1].map(i => sweep(wing(k([[0,84],[.35,50],[.75,92],[1.15,60],[2.9,50],[3.4,92],[4,50],[4.6,92],[5.1,86]]),T,i),PRAY,fold,5))} : {})(k([[0,0],[.85,0],[1.2,1],[1.9,1],[2.5,0]]))})}}};
/* Expressions: number for the paint, blush, breathing speed, seconds between blinks, drawings with the eyes shut */
const MOODS = {calm:{id:0,breath:1,gap:[2.4,6],shut:2}, smile:{id:1,breath:1,gap:[2.4,5.5],shut:2}, surprised:{id:2,breath:1.7,gap:[3.5,7],shut:1}, sad:{id:3,breath:.8,gap:[2,4.5],shut:4}, fierce:{id:5,breath:1.25,gap:[4,8],shut:1}, sleepy:{id:4,lid:.95,breath:.65,gap:[1.4,3.2],shut:12}};
const breathAt = t => {const s = t%4.8; return s<1.7 ? step(s,0,1.7) : 1-step(s,1.7,4)};
/* Drives one figure: time, breath, blinks, expression, the change from one move to the next */
function makeActor(she){
  const a = {move:'stand',mood:'calm',face:'',clock:0,start:0,breath:0,blink:[],next:2,from:null,mix:1,pose:null,drawing:null,
    setMove(n){if (!MOVES[n]||n===a.move) return !!MOVES[n]; if (a.pose){const w = ((a.pose.yaw+180)%360+360)%360-180; a.from = {...a.pose,foot:a.pose.foot.map(f => ({...f,yaw:f.yaw-(a.pose.yaw-w)})),ringYaw:0,yaw:w}; a.mix = 0} a.move = n; a.start = a.clock; a.face = MOVES[n].face||''; resetLook(); return true},
    setMood(n){if (!MOODS[n]) return false; if (n!==(a.face||a.mood)) a.blink = [.5,1,1,.5]; a.mood = n; a.face = ''; return true},
    step(dt){a.clock += dt; const m = MOODS[a.face||a.mood], mv = MOVES[a.move], T = a.clock-a.start; a.breath += dt*m.breath; if (a.move==='follow') lookStep(dt); let p = she.settle(mv.at(T)); p.breath = breathAt(a.breath);
      if (a.mix<1){a.mix = min(1,a.mix+dt/.5); const k = step(a.mix,0,1); if (k<1) p = {...mixPose(a.from,p,k),breath:p.breath}}
      if (dt && a.clock>a.next){a.blink.push(.5,...Array(m.shut).fill(1),.5); if (Math.random()<.2) a.blink.push(0,.5,1,.5); a.next = a.clock+m.gap[0]+Math.random()*(m.gap[1]-m.gap[0])}
      const blink = mv.shut ? 1 : a.blink.shift()||0; a.pose = p; she.place(p,dt,a.clock); a.drawing = {mood:m.id,lid:max(m.lid||0,0),blink,sing:p.sing||0,gaze:p.gaze}; return p}};
  return a}
