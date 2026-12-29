'use strict';
/* Head test: a hidden 3D model, drawn large and reduced to pixel art.
   Units are the pixels of the first avatar. x to her left hand side of the screen is negative, y goes down, z comes out of the face.
   1. loft, tube and ball build the shapes  2. raster finds what is visible, several samples per pixel
   3. paint gives each sample a material and a tone  4. reduce lets the samples vote and picks a palette colour, then adds shadows and outlines */
const {sin,cos,abs,sign,PI,min,max,sqrt,hypot,floor,round,exp} = Math, rad = PI/180;
const RAMPS = {
  hair:  ['#2e2030','#56455c','#83728a','#ad9db3','#d3c5d6','#eee3ee','#fffaff'],
  dress: ['#09070d','#13111a','#1e1a21','#2c2528','#3e3435','#56494a','#75686a'],
  skin:  ['#8e5a66','#bd8488','#dcaaa8','#f0cdc7','#fae5df','#fff6f1'],
  gold:  ['#5a2f10','#9a5f18','#d99a2b','#f3c455','#ffeaa0'],
  iris:  ['#1d0f16','#2c1820','#42242b','#7d4a4c'],
  lash:  ['#0d070d'], shine: ['#ffffff'], white: ['#e9dfe6','#ffffff'], lip: ['#8e4452'], blush: ['#e59a9c','#f0b9b4'], pin: ['#74202e','#b5383f','#e8707a'],
};
const MATS = Object.keys(RAMPS), M = Object.fromEntries(MATS.map((n,i) => [n,i])), RGB = MATS.map(n => RAMPS[n].map(h => [1,3,5].map(k => parseInt(h.slice(k,k+2),16))));
/* Small things that must survive the reduction count more than their area */
const VOTE = MATS.map(n => ({lash:1.7,iris:1.25,shine:2.6,lip:2.4,pin:1.6,gold:1.2}[n]||1));
const clamp = (v,a=0,b=1) => max(a,min(b,v)), step = (v,a,b) => {const k = clamp((v-a)/(b-a)); return k*k*(3-2*k)}, spow = (v,e) => sign(v)*abs(v)**e;
/* Smooth curve through rows [y, a, b, ...] */
function curve(rows){return y => {let i = 0; while (i<rows.length-2 && y>rows[i+1][0]) i++; const p = rows[max(0,i-1)], a = rows[i], b = rows[i+1], q = rows[min(rows.length-1,i+2)], h = b[0]-a[0], t = clamp((y-a[0])/h);
  return a.slice(1).map((_,k) => {k++; const m0 = i ? (b[k]-p[k])/(b[0]-p[0])*h : b[k]-a[k], m1 = i<rows.length-2 ? (q[k]-a[k])/(q[0]-a[0])*h : b[k]-a[k], t2 = t*t, t3 = t2*t; return (2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*b[k]+(t3-t2)*m1})}}

/* ---- Shapes: a grid of points, closed around, with normals pointing out ---- */
function grid(n, m, at, mid){
  const v = new Float32Array(n*m*8), tri = [];
  for (let i=0;i<n;i++) for (let j=0;j<m;j++){const p = at(i/(n-1),j/(m-1)); v.set([p[0],p[1],p[2],0,0,0,p[3],p[4]],(i*m+j)*8)}
  const P = (i,j) => {const k = (i*m+j)*8; return [v[k],v[k+1],v[k+2]]};
  for (let i=0;i<n;i++) for (let j=0;j<m;j++){
    const a = P(max(0,i-1),j), b = P(min(n-1,i+1),j), c = P(i,j ? j-1 : m-2), d = P(i,j<m-1 ? j+1 : 1), e = [b[0]-a[0],b[1]-a[1],b[2]-a[2]], f = [d[0]-c[0],d[1]-c[1],d[2]-c[2]];
    let N = [e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]], l = hypot(...N); const p = P(i,j), o = mid(i/(n-1));
    if (l<1e-6){N = [p[0]-o[0],p[1]-o[1],p[2]-o[2]]; l = hypot(...N)||1; if (l===1&&!N[0]&&!N[1]&&!N[2]) N = [0,i ? 1 : -1,0]}
    const s = N[0]*(p[0]-o[0])+N[1]*(p[1]-o[1])+N[2]*(p[2]-o[2])<0 ? -1/l : 1/l; v.set([N[0]*s,N[1]*s,N[2]*s],(i*m+j)*8+3);
    if (i<n-1&&j<m-1){const k = i*m+j; tri.push(k,k+1,k+m,k+1,k+m+1,k+m)}}
  return {v,tri};
}
/* Rows [y, half width, front, back]. u is the angle round the shape: 0 front, 90 her side at the right of the screen */
function loft(rows, {n=44,m=61,e=.86,push}={}){const f = curve(rows), y0 = rows[0][0], y1 = rows.at(-1)[0], ease = t => .5-.5*cos(PI*t)*.6-(.5-t)*.4;
  return grid(n,m,(s,t) => {const y = y0+(y1-y0)*clamp(ease(s)), [w,a,b] = f(y).map(q => q), th = -PI+2*PI*t, p = [max(0,w)*spow(sin(th),e),y,(a-b)/2+(a+b)/2*spow(cos(th),e),th/rad,y]; if (push) push(p); return p},
    s => {const y = y0+(y1-y0)*clamp(ease(s)), [,a,b] = f(y); return [0,y+(s<.04 ? 2 : s>.96 ? -2 : 0),(a-b)/2]})}
/* Spine points [x, y, z, radius]; flat squeezes it front to back */
function tube(sp, {n=30,m=17,flat=.7}={}){const f = curve(sp.map((p,i) => [i,...p])), L = sp.length-1, at = s => f(s*L), T = s => {const a = at(max(0,s-.02)), b = at(min(1,s+.02)), d = [b[0]-a[0],b[1]-a[1],b[2]-a[2]], l = hypot(...d)||1; return d.map(q => q/l)};
  return grid(n,m,(s,t) => {const [x,y,z,r] = at(s), d = T(s), a = 2*PI*t; let A = [d[1],-d[0],0], l = hypot(A[0],A[1]); if (l<.05){A = [1,0,0]; l = 1} A = A.map(q => q/l); const B = [d[1]*A[2]-d[2]*A[1],d[2]*A[0]-d[0]*A[2],d[0]*A[1]-d[1]*A[0]], R = max(.02,r);
    return [0,1,2].map(k => [x,y,z][k]+R*(cos(a)*A[k]+flat*sin(a)*B[k])).concat(a/rad,s)},s => at(s))}
const ball = (c,r) => grid(9,13,(s,t) => {const a = PI*s, b = 2*PI*t; return [c[0]+r[0]*sin(a)*sin(b),c[1]-r[1]*cos(a),c[2]+r[2]*sin(a)*cos(b),b/rad,s]},() => c);

/* ---- The model ---- */
const HEAD = [[17,0,1,1],[18.4,6.4,6,8],[22,11.2,10.6,13],[29,13.8,12.9,16],[36,14.1,13.3,16.6],[41,13.9,13,16],[46,13.5,12.9,14],[50,12.2,13,9],[53.4,9.6,12.7,3.6],[56.2,6.4,12.2,-2],[58,3.4,11.6,-6],[59,0,9.6,-9]];
const HAIR = [[15,0,1,1],[16.4,7,7,8],[20,12.4,12.2,13.6],[27,15.4,14.8,17],[35,16.2,15.6,17.6],[43,16,15.2,17],[50,15,14.4,15],[57,13.4,12.6,12]];
const HOOD = [[12.4,0,0,3],[13.6,8.4,7,11],[17,15,12,17],[23,19,15,20],[31,20.4,16,21.4],[42,20.6,16,21.4],[52,20.8,15,20.6],[62,22.4,13,19.6],[72,25.4,11,19],[90,30,9,19]];
const BODY = [[59.5,4.6,3.4,5.6],[63,5,3.6,6],[65.4,9,4.6,7],[67.4,15,5.6,8],[70,19.4,7,8.6],[74,21,9.4,8.6],[80,20,12,8],[90,17.4,11.4,8]];
/* Fringe: [from, to, angle of the tip, height of the tip] */
const LOCKS = [[-10,9,-1,46],[-36,-9,-20,42],[8,36,21,42],[-60,-34,-46,43],[34,60,46,43],[-86,-58,-71,53],[58,86,71,53]];
const fringeAt = u => {let y = 37.6, w = 0; for (const [a,b,t,h] of LOCKS) if (u>a&&u<b){const k = 1-(u<t ? (t-u)/(t-a) : (u-t)/(b-t)), q = 37.6+(h-37.6)*k**.75; if (q>y){y = q; w = (u-(a+b)/2)/(b-a)*2}} return [abs(u)>=84 ? 60 : y,w]};
const fringeTable = Array.from({length:1441},(_,i) => fringeAt(i/4-180)), fringe = u => fringeTable[round((clamp(u,-180,180)+180)*4)];
const hoodAt = curve([[10,11],[17,10.4],[24,6.4],[34,4],[46,2.6],[56,3.4],[64,2],[90,0]]), hoodTable = Array.from({length:801},(_,i) => hoodAt(10+i/10)[0]), hoodCut = y => hoodTable[round(clamp(y-10,0,80)*10)];
const noise = Array.from({length:256},(_,n) => {const s = sin(n*127.1+3.7)*43758.5453; return s-floor(s)}), hash = n => noise[n&255], strands = s => {const i = floor(s), f = s-i; return hash(i)*(1-step(f,.6,1))+hash(i+1)*step(f,.6,1)};

const still = [];
const add = (name, mesh, paint, o={}) => still.push({name,...mesh,paint,...o});
/* Tones run from 0 to 1. l is the light on the surface, -1 to 1 */
const soft = (l,a,b) => a+(b-a)*step(l,-.35,.8);
function hairTone(l, s, dark=0){return clamp(soft(l,.2,.9)+(strands(s)-.5)*.5-dark)}
const EX = 6.3, EY = 44.4, look = {blink:0,gx:0,gy:0};
function face(f){
  const {x,y,z,l} = f, s = sign(x)||1; f.mat = M.skin; f.tone = l<-.25 ? .56 : l<.02 ? .8 : 1; if (z<0){f.tone -= .2; return}
  const [edge] = fringe(Math.asin(clamp(abs(x)/14,0,1)**(1/.86))/rad*s); if (y<edge+1.5) f.tone = .62;                             // shadow of the fringe
  const d = abs(x)-EX, e = y-EY, open = 1-look.blink, top = (-2.9+.13*(d+.2)**2)*open+1.5*look.blink-.06*d*d*look.blink, low = 2.7-.1*d*d;
  if (d>-3.1&&d<3.5&&e>top-1.05&&e<top+.3 || d>2.5&&d<4.3&&e>top-.5&&e<top+.5) {f.mat = M.lash; f.tone = 0; return}
  if (open>.4&&e>top&&e<low&&abs(d)<2.75){const ix = x-s*EX+s*.15-look.gx, iy = e-.05-look.gy;
    if (((ix+.3)/.56)**2+((iy+.9)/1)**2<1){f.mat = M.shine; f.tone = 1; return}
    if ((ix/2.2)**2+(iy/2.85)**2<1){f.mat = M.iris; f.tone = clamp(.12+(iy+.4)*.36+(abs(ix)<.9&&iy<1 ? -.3 : 0)); return}
    f.mat = M.white; f.tone = 0; return}
  if (open>.4&&e>low&&e<low+.75&&abs(d)<1.9){f.tone = .45; return}
  if (abs(x)<3&&abs(y-(53.5-.075*x*x))<.44){f.mat = M.lip; f.tone = 0; return}
  if (((abs(x)-9)/2.1)**2+((y-50)/1)**2<1){f.mat = M.blush; f.tone = 1; return}
  if (hypot(x-.5,y-49.7)<.75) f.tone = .5;
}
add('face',loft(HEAD,{push:p => {const [x,y,z] = p; if (z<=0) return; p[2] += 1.9*exp(-((x/1.25)**2)-((y-48.3)/1.5)**2)+.5*exp(-((x/1.3)**2)-((y-45)/3)**2)+.45*exp(-((x/2.4)**2)-((y-53.4)/1.3)**2)-.7*exp(-(((abs(x)-6)/3)**2)-((y-43)/3)**2)}}),face);
for (const s of [-1,1]){
  add('ear',ball([s*14.2,45.6,-.6],[1.5,4,2.5]),f => {f.mat = M.skin; f.tone = f.l<0 ? .42 : .62});
  for (const [a,b] of [[-1.45,-1.45],[1.45,-1.45],[-1.45,1.45],[1.45,1.45]]) add('earring',ball([s*15+a*.9,54+b,4.4],[1.5,1.5,1]),f => {f.mat = M.gold; f.tone = soft(f.l,.25,1)});
  add('bow',ball([s*19.4,20.4,-1],[1.9,4,2.6]),f => {f.mat = M.dress; f.tone = soft(f.l,.1,.62)});
}
add('hair',loft(HAIR,{m:91}),f => {const {u,y,l} = f, [,w] = fringe(u); f.mat = M.hair; if (f.back){f.tone = .1; return} f.tone = hairTone(l,u/7.5+40,.34*abs(w)**4*step(y,24,38)-.16*exp(-(((y-27+4*cos(u*rad))/2.2)**2)));
  if (f.z>0&&(abs(f.x+9)<.75&&y>28.4&&y<34.6 || abs(f.x+9)<1.9&&y>30.2&&y<31.7)){f.mat = M.pin; f.tone = y<31.7 ? 1 : .5}},{clip:(x,y,z,u) => y<fringe(u)[0]});
for (const s of [-1,1]) add('arm',tube([[s*13,66.5,-1,3],[s*17.5,69,-1,5.4],[s*21,76,-.6,5.6],[s*24,84,0,5.4],[s*27,92,1,5.4]],{n:16,flat:.95}),f => {f.mat = M.dress; f.tone = clamp(soft(f.l,.04,.6)+(strands(f.y/5+f.u/60)-.5)*.16)});
add('tuft',tube([[2.6,16,5,.9],[3.6,13,5.4,.9],[5.4,10.6,5.6,.2]],{n:8,m:9,flat:1}),f => {f.mat = M.hair; f.tone = .95});
add('hood',loft(HOOD,{m:73}),f => {const c = hoodCut(f.y); f.mat = M.dress; if (f.back){f.tone = .04; return} const fold = f.z<3 ? (strands(f.u/13+9)-.5)*.42*step(f.y,34,58)+.16*exp(-(((f.y-21)/5)**2)-(((abs(f.u)-60)/34)**2)) : 0; f.tone = f.z>c-1.3 ? .42 : clamp(soft(f.l,.12,.5)+fold)},{clip:(x,y,z) => z<hoodCut(y)});
add('body',loft(BODY,{e:.92}),f => {const {x,y,z,l} = f; const skin = z>0&&y>61.8&&y<73.2-.035*x*x&&abs(x)<12.6;
  if (y<61.8&&y>59.8 || !skin){f.mat = M.dress; f.tone = y<62 ? .15 : soft(l,.06,.6); if (z>0&&(abs(x)<.6&&y>73.4&&y<78.6 || abs(x)<1.7&&y>74.8&&y<76.1)){f.mat = M.gold; f.tone = .8}} else {f.mat = M.skin; f.tone = y<63.6 ? .55 : l<.1 ? .6 : l<.45 ? .8 : 1}});

/* Hair tails. The tips repeat the turn later and fly outwards when she spins fast */
/* Each tail is a bundle of locks: [sideways, forwards, thickness, tone, how much further it swings] */
const BUNDLE = [[0,0,.8,.2,0],[-.62,.5,.55,.02,.012],[.6,.55,.52,.15,-.012],[-.15,.85,.42,-.05,.02],[.75,-.5,.5,.24,.03],[-.75,-.5,.5,.1,-.025]];
function tail(s, t, turnAt, fast){
  const r = [18.6,22,27,31,34.5,37,38], y = [20,21.4,32,47,64,82,100], w = [1.6,4,5.6,6.8,7.8,8.2,7.4];
  return BUNDLE.map(([ox,oz,th,dark,sw],n) => {
    const sp = r.map((R,i) => {const k = i/8, open = step(k,0,.45), a = (s*(94+20*k)+turnAt(t-.13*k*k**.3-sw*k)-s*3*sin(t*2.1+n)*k)*rad, Q = R+18*fast*k*k, W = w[i]*(1-.12*fast); return [Q*sin(a)+ox*W*open*.8,y[i]-22*fast*k*k+2*sin(t*1.75-k*2.4+n)*k,Q*cos(a)-1+oz*W*open*.7,W*(1-(1-th)*open)]});
    return {name:'tail'+s+n,...tube(sp,{n:22,m:13,flat:.8}),world:true,paint:f => {f.mat = M.hair; f.tone = hairTone(f.l,f.u/30+n*5+s*7+60+f.v,(f.v<.05 ? .3 : .02)+dark)}}});
}

/* ---- Drawing ---- */
function makeView(W, H, x0, y0, k=1, ss=4){
  const w = round(W*k), h = round(H*k), w_ = w*ss, h_ = h*ss, N = w_*h_, K = k*ss, zb = new Float32Array(N), who = new Int16Array(N), at = new Float32Array(N*8), bk = new Uint8Array(N), out = new Uint8ClampedArray(w*h*4), big = new Uint8ClampedArray(N*4);
  const own = new Int16Array(w*h), dep = new Float32Array(w*h), mat = new Uint8Array(w*h), ton = new Float32Array(w*h);
  function raster(p, idx, c, s){
    if (p.world){c = 1; s = 0} const {v,tri,clip} = p, n = v.length/8, S = new Float32Array(n*3);
    for (let i=0;i<n;i++){const x = v[i*8], z = v[i*8+2]; S[i*3] = (x*c+z*s-x0)*K-.5; S[i*3+1] = (v[i*8+1]-y0)*K-.5; S[i*3+2] = z*c-x*s}
    for (let q=0;q<tri.length;q+=3){const a = tri[q], b = tri[q+1], d = tri[q+2], ax = S[a*3], ay = S[a*3+1], bx = S[b*3], by = S[b*3+1], dx = S[d*3], dy = S[d*3+1], A = (bx-ax)*(dy-ay)-(by-ay)*(dx-ax); if (abs(A)<1e-9) continue;
      const a8 = a*8, b8 = b*8, d8 = d*8, nz = (v[a8+5]+v[b8+5]+v[d8+5])*c-(v[a8+3]+v[b8+3]+v[d8+3])*s, X0 = max(0,Math.ceil(min(ax,bx,dx))), X1 = min(w_-1,floor(max(ax,bx,dx))), Y0 = max(0,Math.ceil(min(ay,by,dy))), Y1 = min(h_-1,floor(max(ay,by,dy)));
      for (let y=Y0;y<=Y1;y++) for (let x=X0;x<=X1;x++){const B = ((x-ax)*(dy-ay)-(y-ay)*(dx-ax))/A, D = ((bx-ax)*(y-ay)-(by-ay)*(x-ax))/A, C = 1-B-D; if (B<-1e-6||D<-1e-6||C<-1e-6) continue;
        const z = C*S[a*3+2]+B*S[b*3+2]+D*S[d*3+2], i = y*w_+x; if (z<=zb[i]) continue;
        if (clip&&!clip(0,C*v[a8+1]+B*v[b8+1]+D*v[d8+1],C*v[a8+2]+B*v[b8+2]+D*v[d8+2],C*v[a8+6]+B*v[b8+6]+D*v[d8+6])) continue;
        zb[i] = z; who[i] = idx; bk[i] = nz<0 ? 1 : 0; const o = i*8; for (let j=0;j<8;j++) at[o+j] = C*v[a8+j]+B*v[b8+j]+D*v[d8+j]}}
  }
  /* yaw in degrees, positive turns her to the right of the screen */
  function render({yaw=0,t=0,turnAt=() => yaw,fast=0,blink=0,gx=0,gy=0,raw=false}={}){
    zb.fill(-1e9); who.fill(-1); Object.assign(look,{blink,gx,gy}); const c = cos(yaw*rad), s = sin(yaw*rad), parts = [...still,...tail(-1,t,turnAt,fast),...tail(1,t,turnAt,fast)]; parts.forEach((p,i) => raster(p,i,c,s));
    const L = [-.42,-.6,.68], f = {}, sum = new Float32Array(MATS.length), ts = new Float32Array(MATS.length), nz_ = new Float32Array(MATS.length), no_ = new Int16Array(MATS.length), names = {}, group = parts.map(p => names[p.name] ??= Object.keys(names).length+1), nm = new Int16Array(N), tn = new Float32Array(N);
    for (let i=0;i<N;i++){if (who[i]<0) continue; const p = parts[who[i]], j = i*8, C = p.world ? 1 : c, S = p.world ? 0 : s, l = hypot(at[j+3],at[j+4],at[j+5])||1, nx = at[j+3]/l, nz = at[j+5]/l, sg = bk[i] ? -1 : 1;
      f.x = at[j]; f.y = at[j+1]; f.z = at[j+2]; f.u = at[j+6]; f.v = at[j+7]; f.back = bk[i]; f.l = sg*((nx*C+nz*S)*L[0]+at[j+4]/l*L[1]+(nz*C-nx*S)*L[2]);
      if (raw){const g = 60+150*step(f.l,-.6,1); big[i*4] = g; big[i*4+1] = g*.97; big[i*4+2] = g*1.04; big[i*4+3] = 255} p.paint(f); nm[i] = f.mat; tn[i] = f.tone}
    if (raw){for (let i=0;i<N;i++) if (who[i]<0) big[i*4+3] = 0; return {w:w_,h:h_,data:big}}
    out.fill(0);
    /* Samples of one pixel vote for the material; the winner's average tone picks the colour */
    for (let y=0;y<h;y++) for (let x=0;x<w;x++){const o = y*w+x; own[o] = 0; let n = 0; sum.fill(0); ts.fill(0); nz_.fill(-1e9);
      for (let b=0;b<ss;b++) for (let a=0;a<ss;a++){const i = (y*ss+b)*w_+x*ss+a; if (who[i]<0) continue; n++; const m = nm[i]; sum[m] += VOTE[m]; ts[m] += tn[i]*VOTE[m]; if (zb[i]>nz_[m]){nz_[m] = zb[i]; no_[m] = group[who[i]]}}
      if (n<ss*ss*.5) continue; let m = 0; for (let q=1;q<sum.length;q++) if (sum[q]>sum[m]) m = q; mat[o] = m; ton[o] = clamp(ts[m]/sum[m]); dep[o] = nz_[m]; own[o] = no_[m]}
    for (let y=0;y<h;y++) for (let x=0;x<w;x++){const o = y*w+x; if (!own[o]) continue; const m = mat[o], R = RGB[m], top = R.length-1; let v = round(ton[o]*top+((x+y)&1 ? .08 : -.08)*(m===M.dress ? 1 : 0)); v = clamp(v,0,top);
      if (top>=4){let ink = false, shade = false; for (const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]]){const X = x+a, Y = y+b; if (X<0||Y<0||X>=w||Y>=h) continue; const q = Y*w+X; if (!own[q]) ink = true; else if (own[q]!==own[o]&&dep[q]>dep[o]+1.2) shade = true}
        if (ink) v = 0; else if (shade) v = m===M.skin ? min(v,2) : max(0,v-2)}
      const [r,g,b] = R[v]; out[o*4] = r; out[o*4+1] = g; out[o*4+2] = b; out[o*4+3] = 255}
    return {w,h,data:out};
  }
  return {w,h,render};
}
if (typeof module!=='undefined') module.exports = {makeView};
