'use strict';
/* Drawing: 3D shapes in, pixel art out. Runs on the graphics chip in three steps.
   1. surface: every sample gets a material, a tone, a part number and a depth   2. vote: the samples of one pixel choose its material
   3. ink: palette colour, contact shadows, outlines and light from the edge
   Units are the pixels of the first avatar: x to the right of the screen, y down, z towards the viewer. x 0 is the middle of the body */
const {sin,cos,abs,sign,PI,min,max,sqrt,hypot,floor,round,exp,atan2} = Math, rad = PI/180;
const clamp = (v,a=0,b=1) => max(a,min(b,v)), step = (v,a,b) => {const k = clamp((v-a)/(b-a)); return k*k*(3-2*k)}, spow = (v,e) => sign(v)*abs(v)**e, lerp = (a,b,k) => a+(b-a)*k;
/* Smooth curve through rows [t, a, b, ...] */
function curve(rows){return y => {let i = 0; while (i<rows.length-2 && y>rows[i+1][0]) i++; const p = rows[max(0,i-1)], a = rows[i], b = rows[i+1], q = rows[min(rows.length-1,i+2)], h = b[0]-a[0], t = clamp((y-a[0])/h), t2 = t*t, t3 = t2*t, out = [];
  for (let k=1;k<a.length;k++){const m0 = i ? (b[k]-p[k])/(b[0]-p[0])*h : b[k]-a[k], m1 = i<rows.length-2 ? (q[k]-a[k])/(q[0]-a[0])*h : b[k]-a[k]; out.push((2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*m0+(3*t2-2*t3)*b[k]+(t3-t2)*m1)} return out}}
/* Vectors and 3 x 4 matrices, stored as three rows */
const V = {add:(a,b) => [a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub:(a,b) => [a[0]-b[0],a[1]-b[1],a[2]-b[2]], mul:(a,k) => [a[0]*k,a[1]*k,a[2]*k], dot:(a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross:(a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], len:a => hypot(a[0],a[1],a[2]), unit:a => V.mul(a,1/(V.len(a)||1)), mix:(a,b,k) => [lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)]};
const Mat = {id:[1,0,0,0, 0,1,0,0, 0,0,1,0], move:(x,y,z) => [1,0,0,x, 0,1,0,y, 0,0,1,z], scale:k => [k,0,0,0, 0,k,0,0, 0,0,k,0],
  mul(a,b){const o = []; for (let r=0;r<3;r++) for (let c=0;c<4;c++) o.push(a[r*4]*b[c]+a[r*4+1]*b[4+c]+a[r*4+2]*b[8+c]+(c===3 ? a[r*4+3] : 0)); return o},
  yaw:a => {const s = sin(a*rad), c = cos(a*rad); return [c,0,s,0, 0,1,0,0, -s,0,c,0]}, pitch:a => {const s = sin(a*rad), c = cos(a*rad); return [1,0,0,0, 0,c,s,0, 0,-s,c,0]}, roll:a => {const s = sin(a*rad), c = cos(a*rad); return [c,-s,0,0, s,c,0,0, 0,0,1,0]},
  about:([x,y,z],...list) => [Mat.move(x,y,z),...list,Mat.move(-x,-y,-z)].reduce(Mat.mul), axes:(o,x,y,z) => [x[0],y[0],z[0],o[0], x[1],y[1],z[1],o[1], x[2],y[2],z[2],o[2]],
  /* back: undoes a turn, unat: undoes a turn and a shift */
  back:(m,p) => [m[0]*p[0]+m[4]*p[1]+m[8]*p[2],m[1]*p[0]+m[5]*p[1]+m[9]*p[2],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]], unat:(m,p) => Mat.back(m,[p[0]-m[3],p[1]-m[7],p[2]-m[11]]),
  at:(m,p) => [m[0]*p[0]+m[1]*p[1]+m[2]*p[2]+m[3],m[4]*p[0]+m[5]*p[1]+m[6]*p[2]+m[7],m[8]*p[0]+m[9]*p[1]+m[10]*p[2]+m[11]], dir:(m,p) => [m[0]*p[0]+m[1]*p[1]+m[2]*p[2],m[4]*p[0]+m[5]*p[1]+m[6]*p[2],m[8]*p[0]+m[9]*p[1]+m[10]*p[2]]};

/* ---- Shapes. Each is a grid closed around. A vertex holds place, normal, resting place (for the paint) and u, v ---- */
class Shape {
  constructor(n,m,kind,seed=0){this.n = n; this.m = m; this.kind = kind; this.seed = seed; this.data = new Float32Array(n*m*11); this.matrix = Mat.id; this.fixed = false; this.on = true;
    const t = []; for (let i=0;i<n-1;i++) for (let j=0;j<m-1;j++){const k = i*m+j; t.push(k,k+1,k+m,k+1,k+m+1,k+m)} this.index = new Uint16Array(t)}
  set(i,j,p,r,u,v){const d = this.data, k = (i*this.m+j)*11; d[k] = p[0]; d[k+1] = p[1]; d[k+2] = p[2]; d[k+6] = r[0]; d[k+7] = r[1]; d[k+8] = r[2]; d[k+9] = u; d[k+10] = v}
  /* mid[i] is the middle of ring i; normals point away from it */
  close(mid){const {n,m,data:d} = this; for (let i=0;i<n;i++){const A = max(0,i-1)*m, B = min(n-1,i+1)*m, C = i*m, o = mid[i]; for (let j=0;j<m;j++){
      const a = (A+j)*11, b = (B+j)*11, c = (C+(j ? j-1 : m-2))*11, e = (C+(j<m-1 ? j+1 : 1))*11, k = (C+j)*11, ex = d[b]-d[a], ey = d[b+1]-d[a+1], ez = d[b+2]-d[a+2], fx = d[e]-d[c], fy = d[e+1]-d[c+1], fz = d[e+2]-d[c+2], ox = d[k]-o[0], oy = d[k+1]-o[1], oz = d[k+2]-o[2];
      let x = ey*fz-ez*fy, y = ez*fx-ex*fz, z = ex*fy-ey*fx, l = hypot(x,y,z); if (l<1e-5){x = ox; y = oy; z = oz; l = hypot(x,y,z)||1} if (x*ox+y*oy+z*oz<0) l = -l; d[k+3] = x/l; d[k+4] = y/l; d[k+5] = z/l}} this.fresh = true; return this}
}
/* Oval rings along y. rows: [y, half width, front, back]. warp may move a point: (place, angle, y) => place */
const ringPoint = (w,a,b,y,th,e) => [max(0,w)*spow(sin(th),e),y,(a-b)/2+(a+b)/2*spow(cos(th),e)];
function loft(kind, rows, {n=40,m=49,e=.86,push,seed}={}){const s = new Shape(n,m,kind,seed), f = curve(rows), y0 = rows[0][0], y1 = rows.at(-1)[0], mid = []; s.rest = [];
  for (let i=0;i<n;i++){const t = i/(n-1), y = y0+(y1-y0)*(t*.45+.55*(.5-.5*cos(PI*t))), [w,a,b] = f(y); mid.push([0,y+(i<2 ? 2 : i>n-3 ? -2 : 0),(a-b)/2]); for (let j=0;j<m;j++){const th = -PI+2*PI*j/(m-1), p = ringPoint(w,a,b,y,th,e); if (push) push(p); s.rest.push(p); s.set(i,j,p,p,th/rad,y)}}
  s.mid = mid; s.fixed = true; return s.close(mid)}
/* Moves every point of a loft: warp(p) => place */
function warp(s, f){const {n,m,rest} = s; for (let i=0;i<n;i++) for (let j=0;j<m;j++){const k = i*m+j, p = f(rest[k],i), q = k*11; s.data[q] = p[0]; s.data[q+1] = p[1]; s.data[q+2] = p[2]} s.fixed = false; s.close(s.mid.map((p,i) => f(p,i)))}
/* A tube along points. rad(i) thickness, side: a direction that stays across the tube, flat: thickness along the third axis, as a share of thick or one number per ring */
function tube(s, pts, thick, side, flat=1){const {n,m} = s; for (let i=0;i<n;i++){const a = pts[max(0,i-1)], b = pts[min(n-1,i+1)], d = V.unit(V.sub(b,a)), sd = side[0].length ? side[i] : side; let A = V.sub(sd,V.mul(d,V.dot(sd,d))); A = V.unit(V.len(A)<.05 ? V.cross(d,[0,0,1]) : A); const B = V.cross(d,A), r = max(.03,thick[i]);
    for (let j=0;j<m;j++){const t = 2*PI*j/(m-1), c = cos(t)*r, e = sin(t)*(flat.length ? flat[i] : r*flat), p = pts[i], q = [p[0]+A[0]*c+B[0]*e,p[1]+A[1]*c+B[1]*e,p[2]+A[2]*c+B[2]*e]; s.set(i,j,q,[c,i/(n-1),e],t/rad,i/(n-1))}} return s.close(pts)}
/* An open piece of cloth. at(a, v) => place, a: across, v: down, both 0 to 1. side 1 or -1: which way it faces, so left and right can be mirrored */
function sheet(s, at, side=1){const {n,m,data:d} = s; for (let i=0;i<n;i++) for (let j=0;j<m;j++){const a = j/(m-1), v = i/(n-1), p = at(a,v); s.set(i,j,p,p,a,v)}
  for (let i=0;i<n;i++) for (let j=0;j<m;j++){const g = (i,j) => (clamp(i,0,n-1)*m+clamp(j,0,m-1))*11, a = g(i-1,j), b = g(i+1,j), c = g(i,j-1), e = g(i,j+1), k = g(i,j), D = o => [d[b+o]-d[a+o],d[e+o]-d[c+o]], [ex,fx] = D(0), [ey,fy] = D(1), [ez,fz] = D(2), x = ey*fz-ez*fy, y = ez*fx-ex*fz, z = ex*fy-ey*fx, l = (hypot(x,y,z)||1)*side; d[k+3] = x/l; d[k+4] = y/l; d[k+5] = z/l}
  s.fresh = true; return s}
function ball(kind,c,r,seed,n=9,m=13){const s = new Shape(n,m,kind,seed); for (let i=0;i<n;i++) for (let j=0;j<m;j++){const a = PI*i/(n-1), b = 2*PI*j/(m-1), p = [c[0]+r[0]*sin(a)*sin(b),c[1]-r[1]*cos(a),c[2]+r[2]*sin(a)*cos(b)]; s.set(i,j,p,p,b/rad,i/(n-1))} s.fixed = true; return s.close(Array(n).fill(c))}
/* Even points on a smooth line through a few points; k gives extra values at the same places */
function along(points, n){const f = curve(points.map((p,i) => [i,...p])), out = []; for (let i=0;i<n;i++) out.push(f(i/(n-1)*(points.length-1))); return out}

/* ---- Colours, dark to light, from the first avatar ---- */
const RAMPS = {
  hair:  ['#2f2236','#5a4a62','#8b7c96','#b3a8bd','#d6cedd','#eee8f2','#fdfbff'], dress: ['#08080b','#111016','#1d1b24','#302d3a','#4d4859','#787386'],
  skin:  ['#70434a','#a8686c','#cd9088','#e6b6a6','#f8dccf','#fff2ea'], gold:  ['#5a2f10','#9a5f18','#d99a2b','#f3c455','#ffeaa0'], iris:  ['#1a0c10','#3c1a1a','#74361f','#b9692f','#f2b765'],
  lash:  ['#261519'], shine: ['#8d8db8','#d9dcf0','#ffffff'], white: ['#c9b8c0','#fbf7f6'], lip: ['#a06a62','#74202e','#c0505a'], blush: ['#c08478','#f3bfb4','#e9aca2'], pin: ['#c4606c','#e28a90'], tights: ['#120d14','#1f1722','#2c2230','#3b2e40','#655367','#85718a'],
  red:   ['#3a0a14','#8c1c2c','#c9363f','#f07a78'], steel: ['#1c1e26','#4a5060','#8d95a5','#c9d0dc','#f7fafd'], boot: ['#08080b','#121116','#1d1b21','#2e2b34','#5a5664','#9a95a6'], wine: ['#1e070d','#430f1b','#681626','#932637','#c95560']};
const MATS = Object.keys(RAMPS), M = Object.fromEntries(MATS.map((n,i) => [n,i]));
/* Small things that must survive the reduction count more than their area */
const VOTE = MATS.map(n => ({lash:1.7,iris:1.25,shine:2.6,lip:2.2,pin:1.6,gold:1.25}[n]||1));

const VERT = `#version 300 es
in vec3 p,n,r; in vec2 uv; uniform vec4 m0,m1,m2; uniform vec4 frame; out vec3 N,R; out vec2 U; out float Z;
void main(){vec4 q = vec4(p,1.); vec3 w = vec3(dot(m0,q),dot(m1,q),dot(m2,q)); N = vec3(dot(m0.xyz,n),dot(m1.xyz,n),dot(m2.xyz,n)); R = r; U = uv; Z = w.z; gl_Position = vec4((w.x-frame.x)*frame.z,(w.y-frame.y)*frame.w,-w.z/300.,1.);}`;
const QUAD = `#version 300 es
void main(){vec2 p = vec2(gl_VertexID&1,gl_VertexID>>1); gl_Position = vec4(p*4.-1.,0.,1.);}`;
const surface = paint => `#version 300 es
precision highp float; in vec3 N,R; in vec2 U; in float Z; out vec4 o;
uniform int kind; uniform float aside, tilt, part, seed, blink, mood, lid, sing, warm; uniform vec2 gaze; uniform float ss; uniform highp sampler2D table;
${MATS.map((n,i) => `const float ${n.toUpperCase()} = ${i}.;`).join('')}
float hash(float i){return fract(sin(mod(i,256.)*12.71+3.7)*437.585);}
float strands(float s){float i = floor(s), f = s-i; return mix(hash(i),hash(i+1.),smoothstep(.6,1.,f));}
float soft(float l,float a,float b){return mix(a,b,smoothstep(-.35,.8,l));}
/* cloth in three flat planes; fold: a wedge from a (wide) to b (a point), -1 on its dark side, 1 on its light side */
float cloth(float l){return l>.62 ? .6 : l>.0 ? .4 : .2;}
/* the jaw of a turned face: height of its edge, by the distance from the chin towards the ear */ float under(float k){k = max(k,0.); return 61.-.28*k-.024*k*k;}
float fold(vec2 p, vec2 a, vec2 b, float w){vec2 d = b-a; float n = length(d), k = dot(p-a,d)/(n*n), s = (d.x*(p.y-a.y)-d.y*(p.x-a.x))/n; if (k<0.||k>1.) return 0.; w *= 1.-k; return s>0.&&s<w ? -1. : s<0.&&s>-w*.55 ? 1. : 0.;}
float pleat(float a, float w){return a>0.&&a<w ? -1. : a<=0.&&a>-w*.5 ? 1. : 0.;}
vec2 fringe(float u){return texelFetch(table,ivec2(int(clamp((u+180.)*2.,0.,720.)),0),0).xy;}
float hood(float y){return texelFetch(table,ivec2(int(clamp((y-10.)*5.,0.,720.)),1),0).x;}
void main(){vec3 n = normalize(N); bool back = n.z<0.; float l = dot(back ? -n : n,normalize(vec3(-.42,-.6,.68))), x = R.x, y = R.y, z = R.z, u = U.x, v = U.y, mat = DRESS, t = .3;
${paint}
o = vec4((mat+.5)/16.,clamp(t,0.,1.),part/255.,(Z+128.)/256.);}`;
const REDUCE = `#version 300 es
precision highp float; uniform highp sampler2D src; uniform int ss; uniform float vote[16]; out vec4 o;
void main(){ivec2 b = ivec2(gl_FragCoord.xy)*ss; float sum[16], tone[16], near[16], own[16]; for (int i=0;i<16;i++){sum[i] = 0.; tone[i] = 0.; near[i] = -1.; own[i] = 0.;} float n = 0.;
for (int j=0;j<ss;j++) for (int i=0;i<ss;i++){vec4 s = texelFetch(src,b+ivec2(i,j),0); if (s.z==0.) continue; n += 1.; int m = int(s.x*16.); sum[m] += vote[m]; tone[m] += s.y*vote[m]; if (s.w>near[m]){near[m] = s.w; own[m] = s.z;}}
if (n<float(ss*ss)*.5){o = vec4(0.); return;} int m = 0; for (int i=1;i<16;i++) if (sum[i]>sum[m]) m = i; o = vec4((float(m)+.5)/16.,tone[m]/sum[m],own[m],near[m]);}`;
const INK = `#version 300 es
precision highp float; uniform highp sampler2D src; uniform sampler2D pal; uniform float count[16]; uniform vec4 glow; uniform vec4 flash; uniform vec4 edgeR, edgeL; out vec4 o;
vec4 at(ivec2 p){ivec2 s = textureSize(src,0); return p.x<0||p.y<0||p.x>=s.x||p.y>=s.y ? vec4(0.) : texelFetch(src,p,0);}
void main(){ivec2 p = ivec2(gl_FragCoord.xy); vec4 c = at(p); if (c.z==0.){o = vec4(0.); return;} if (flash.a>0.){o = vec4(flash.rgb,1.); return;} int m = int(c.x*16.); float top = count[m]-1., v = floor(c.y*top+.5); v = clamp(v,0.,top);
if (top>=4.){bool e[4] = bool[4](false,false,false,false), ink = false, shade = false, over = false, rim = false; ivec2 d[4] = ivec2[4](ivec2(-1,0),ivec2(1,0),ivec2(0,-1),ivec2(0,1)); for (int i=0;i<4;i++){vec4 q = at(p+d[i]); if (q.z==0.){ink = true; e[i] = true;} else if (q.z!=c.z && q.w>c.w+.0047 && !(m==${M.skin} && int(q.x*16.)==m && c.y<.5 && q.y<.5)){shade = true; if (int(q.x*16.)==m) over = true;}}
  if (glow.a>0. && !ink) for (int i=1;i<3;i++) if (at(p+ivec2(int(sign(glow.x))*i,0)).z==0.) rim = true;
  /* a thin light on lit cloth, just inside the outline */
  if (m==${M.dress} && !ink && c.y>.34 && at(p+ivec2(-2,0)).z==0.) rim = true;
  /* hair of one or two pixels keeps its colour: an outline would eat it */
  if (m==${M.hair} && ink){bool L = at(p-ivec2(1,0)).z==0., R = at(p+ivec2(1,0)).z==0., U = at(p-ivec2(0,1)).z==0., D = at(p+ivec2(0,1)).z==0.; if (L&&R || U&&D){o = vec4(texelFetch(pal,ivec2(int(clamp(v-1.,2.,4.)),m),0).rgb,1.); return;} if ((L&&at(p+ivec2(2,0)).z==0.)||(D&&at(p-ivec2(0,2)).z==0.)){o = vec4(texelFetch(pal,ivec2(int(clamp(v,2.,5.)),m),0).rgb,1.); return;} if ((R&&at(p-ivec2(2,0)).z==0.)||(U&&at(p+ivec2(0,2)).z==0.)){o = vec4(texelFetch(pal,ivec2(1,m),0).rgb,1.); return;}}
  /* in the scene her outline carries light, or black would melt into the dark */
  if (ink && edgeR.a>0. && (e[0]||e[1]||e[3])){o = vec4(e[1] ? edgeR.rgb : edgeL.rgb,1.); return;}
  if (ink) v = 0.; else if (shade) v = m==${M.skin} ? min(v,over ? 1. : 2.) : max(0.,v-2.); else if (rim) v = min(top,v+1.+(m==${M.dress} && v<3. ? 1. : 0.));}
o = vec4(texelFetch(pal,ivec2(int(v),m),0).rgb,1.);}`;

/* box: [left, top, width, height] of the scene. density: pixels per unit. ss x ss samples per pixel */
function makeEngine({box, density, ss, paint, table}){
  const w = round(box[2]*density), h = round(box[3]*density), canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true}); if (!gl) return null; canvas.width = w; canvas.height = h;
  const program = (a,b) => {const p = gl.createProgram(); for (const [k,s] of [[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]]){const q = gl.createShader(k); gl.shaderSource(q,s); gl.compileShader(q); if (!gl.getShaderParameter(q,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); gl.attachShader(p,q)} ['p','n','r','uv'].forEach((q,i) => gl.bindAttribLocation(p,i,q)); gl.linkProgram(p); if (!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; return {p,u:n => u[n] ??= gl.getUniformLocation(p,n)}};
  const texture = (w,h,inner,format,type,data) => {const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,inner,w,h,0,format,type,data); for (const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE); return t};
  const target = (w,h,deep) => {const t = texture(w,h,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,null), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,f); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0); if (deep){const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER,r); gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r)} return {t,f}};
  const A = program(VERT,surface(paint)), B = program(QUAD,REDUCE), C = program(QUAD,INK), big = target(w*ss,h*ss,true), small = target(w,h), pal = new Uint8Array(8*16*4); MATS.forEach((n,i) => RAMPS[n].forEach((c,j) => pal.set([1,3,5].map(k => parseInt(c.slice(k,k+2),16)).concat(255),(i*8+j)*4)));
  const palT = texture(8,16,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,pal), tabT = texture(721,2,gl.RG32F,gl.RG,gl.FLOAT,table), empty = gl.createVertexArray(), pad = a => new Float32Array(16).map((_,i) => a[i]||1);
  const load = s => {if (!s.vao){s.vao = gl.createVertexArray(); s.vb = gl.createBuffer(); gl.bindVertexArray(s.vao); gl.bindBuffer(gl.ARRAY_BUFFER,s.vb); gl.bufferData(gl.ARRAY_BUFFER,s.data,s.fixed ? gl.STATIC_DRAW : gl.DYNAMIC_DRAW); [[3,0],[3,3],[3,6],[2,9]].forEach(([c,o],i) => {gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i,c,gl.FLOAT,false,44,o*4)}); const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,s.index,gl.STATIC_DRAW)} else {gl.bindVertexArray(s.vao); if (s.fresh){gl.bindBuffer(gl.ARRAY_BUFFER,s.vb); gl.bufferSubData(gl.ARRAY_BUFFER,0,s.data)}} s.fresh = false};
  /* o.view: a matrix for looking from another side; mood, blink, gaze and the rest go to the paint */
  function render(shapes, o={}){
    gl.bindFramebuffer(gl.FRAMEBUFFER,big.f); gl.viewport(0,0,w*ss,h*ss); gl.enable(gl.DEPTH_TEST); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); gl.useProgram(A.p); gl.uniform4f(A.u('frame'),box[0]+box[2]/2,box[1]+box[3]/2,2/box[2],-2/box[3]);
    for (const k of ['blink','mood','lid','sing']) gl.uniform1f(A.u(k),o[k]||0); gl.uniform2f(A.u('gaze'),...(o.gaze||[0,0])); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tabT); gl.uniform1i(A.u('table'),0); gl.uniform1f(A.u('ss'),ss);
    shapes.forEach((s,i) => {if (!s.on) return; load(s); gl.uniform1i(A.u('kind'),s.kind); gl.uniform1f(A.u('seed'),s.seed||0); gl.uniform1f(A.u('part'),s.group||i+1); const q = o.view ? Mat.mul(o.view,s.matrix) : s.matrix; gl.uniform1f(A.u('tilt'),max(0,-q[6]/(hypot(q[2],q[6],q[10])||1))); gl.uniform1f(A.u('aside'),q[10]>-.2 ? q[2]/(hypot(q[2],q[10])||1) : 0); for (let r=0;r<3;r++) gl.uniform4f(A.u('m'+r),...q.slice(r*4,r*4+4)); gl.drawElements(gl.TRIANGLES,s.index.length,gl.UNSIGNED_SHORT,0)});
    gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(empty); gl.viewport(0,0,w,h); gl.bindFramebuffer(gl.FRAMEBUFFER,small.f); gl.useProgram(B.p); gl.bindTexture(gl.TEXTURE_2D,big.t); gl.uniform1i(B.u('src'),0); gl.uniform1i(B.u('ss'),ss); gl.uniform1fv(B.u('vote'),pad(VOTE)); gl.drawArrays(gl.TRIANGLES,0,3);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.useProgram(C.p); gl.bindTexture(gl.TEXTURE_2D,small.t); gl.uniform1i(C.u('src'),0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,palT); gl.uniform1i(C.u('pal'),1); gl.uniform1fv(C.u('count'),pad(MATS.map(n => RAMPS[n].length))); gl.uniform4f(C.u('glow'),...(o.glow||[0,0,0,0])); gl.uniform4f(C.u('flash'),...(o.flash||[0,0,0,0])); gl.uniform4f(C.u('edgeR'),...(o.edge?.[0]||[0,0,0,0])); gl.uniform4f(C.u('edgeL'),...(o.edge?.[1]||[0,0,0,0])); gl.drawArrays(gl.TRIANGLES,0,3); gl.activeTexture(gl.TEXTURE0);
    return canvas}
  return {w,h,box,density,canvas,render,lost:() => gl.isContextLost()};
}
