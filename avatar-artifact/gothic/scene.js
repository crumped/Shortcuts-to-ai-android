'use strict';
/* The place she stands in: a red moon, black spires and a stone floor as one still picture, drawn once; embers, dust and cracks as a few small squares for every drawing.
   Units are those of the character. Each number in SCENE changes one thing */
const SCENE = {box:[-330,-150,660,440], moon:[-16,66,90], horizon:197, embers:46, dust:1, crack:1.7,
  right:[1,.42,.36,1], left:[.45,.35,.5,1],   /* light along her edge: the red of the moon away from the main light, a dim violet on its side */
  sky:['#12070d','#1a0b16','#261120','#35182d','#45223b','#573049'], face:['#74303f','#93404a','#c45a53','#d96a5c','#ef9079'], stone:['#12070d','#1b0c13','#281219','#371923','#48222d','#5b2e39'], far:['#1a0911','#240d17'],
  rock:['#1b0c13','#3f1d28','#6a3742','#a05c58','#f4c3a0'], rocks:14, slabs:12, shake:3.2,   /* broken floor: dark side to lit edge; how many fly, how many stand up; how far the picture shakes */
  fire:['#ffe2a6','#ffab5e','#f0562f','#a8263a','#5e1a2c'], cloud:['#9a6a70','#744650','#54303a']};
/* Her shadow on the floor */
const shadowOf = (p,density,box,g,c,bones,dark) => {const feet = bones ? bones.legs.map(l => l[2]) : null, wide = feet ? abs(feet[0][0]-feet[1][0])/2+20 : 34, up = clamp(-p.y/14), cx = ((feet&&wide>34 ? (feet[0][0]+feet[1][0])/2 : p.x)-box[0])*density, cy = (225-box[1])*density, rx = (max(34,wide)-12*up)*density, ry = (6.5-2*up)*density; g.fillStyle = c; for (let y=-floor(ry);y<=ry;y++){const w = round(rx*sqrt(1-(y/ry)**2)); g.fillRect(round(cx)-w,round(cy)+y,2*w,1)}
  /* darkest right under a sole that stands */
  if (feet&&dark) for (const [x,y] of feet) if (y>203&&!up){g.fillStyle = dark; for (let j=-2;j<=2;j++) g.fillRect(round((x-box[0]-13+abs(j)*2)*density),round(cy)+j-1,round((26-abs(j)*4)*density),1)}};
function makeScene(density){
  const [X,Y,W,H] = SCENE.box, w = round(W*density), h = round(H*density), still = document.createElement('canvas'); still.width = w; still.height = h;
  const noise = (a,b) => {const s = sin(a*127.1+b*311.7)*43758.5453; return s-floor(s)}, smooth = (x,y) => {const i = floor(x), j = floor(y), u = step(x-i,0,1), v = step(y-j,0,1); return lerp(lerp(noise(i,j),noise(i+1,j),u),lerp(noise(i,j+1),noise(i+1,j+1),u),v)};
  {const g = still.getContext('2d'), im = g.createImageData(w,h), d = im.data, rgb = l => l.map(c => [1,3,5].map(k => parseInt(c.slice(k,k+2),16))), sky = rgb(SCENE.sky), face = rgb(SCENE.face), stone = rgb(SCENE.stone), far = rgb(SCENE.far), [mx,my,mr] = SCENE.moon, hz = SCENE.horizon;
    const B = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5], pick = (l,v,i,j,soft=.34) => l[clamp(floor(v*(l.length-1)+.5+(B[(j&3)*4+(i&3)]/15-.5)*soft),0,l.length-1)];   // flat bands that meet in a narrow pattern
    /* spires from the left to the right: [middle, half width, top, cross] */
    const SPIRES = [[-262,15,118,1],[-232,26,158,0],[-196,10,132,1],[-158,7,168,1],[-128,17,160,0],[-104,8,137,1],[92,9,150,1],[117,20,163,0],[150,12,112,1],[176,24,148,0],[204,9,128,1],[246,18,160,0],[276,11,134,1]];
    const built = (x,y) => {if (y>hz-5-4*smooth(x/17,3)) return true; for (const [m,r,top,cross] of SPIRES){const a = abs(x-m), roof = top+r*2.1; if (y>=roof ? a<r*.8 : y>top && a<(y-top)/2.1*.95) return !(a<r*.16&&y>roof+8&&y<roof+20-a*2); if (cross&&(a<.7&&y>top-9&&y<=top||a<2.6&&abs(y-top+6)<.7)) return true} return false};
    for (let j=0;j<h;j++) for (let i=0;i<w;i++){const x = X+(i+.5)/density, y = Y+(j+.5)/density, rim = step(W/2-abs(x),0,150)*step(y-Y,0,90)*step(Y+H-y,0,44); let c;
      if (y<hz){const r = hypot(x-mx,y-my), streak = smooth(x/46+7,y/5.5)*step(y,40,hz-40); 
        if (built(x,y)) c = rim<.25 ? sky[0] : pick(far,step(y,120,hz)*rim,i,j);
        else if (r<mr && (streak<.66||y<118)){const spot = smooth(x/21+3,y/17+9)*.7+smooth(x/8,y/7)*.3; c = pick(face,clamp(.78-.5*step((x-mx)*.35+(y-my)*.94,0,84)-(spot>.6&&hypot(x-4,y-22)>56 ? .19 : 0)+(r>mr-2.2 ? .2 : 0)),i,j,.16)}
        else c = pick(sky,rim*clamp(.2+.5*step(y,-60,hz)+.6*exp(-max(0,r-mr)/38)-(r<mr ? .28 : 0)+.16*(smooth(x/60,y/9)-.5)),i,j)}
      else {const k = (y-hz+7)/26, row = 5.2*Math.log(k*4), col = (x-4)/(k*25)+(floor(row)&1 ? .5 : 0), joint = abs(row-round(row))<.05/k**.3+.03 || abs(col-round(col))<.022, slab = noise(floor(row),floor(col)), pool = exp(-((x/120)**2+((y-224)/30)**2)), glint = exp(-(((x-mx)/95)**2))*(1-step(y,hz,hz+22));
        c = pick(stone,rim*clamp(.17+.5*pool+.42*glint+.13*(slab-.5)-(joint ? .27 : 0)+.07*(smooth(x/5,y/2)-.5)),i,j)}
      d.set(c,(j*w+i)*4); d[(j*w+i)*4+3] = 255}
    g.putImageData(im,0,0)}
  const bits = Array.from({length:SCENE.embers},(_,i) => ({x:lerp(-175,175,noise(i,1)),life:lerp(4.5,9,noise(i,2)),at:noise(i,3),sway:lerp(4,15,noise(i,4)),big:noise(i,5)>.75 ? 3 : 2,front:i%6===0}));
  let hits = [], puffs = [], was = null, clock = 0;
  /* A puff: place, speed, size, how long */
  const puff = (x,y,vx,vy,r,life) => {if (SCENE.dust) puffs.push({x,y,vx,vy,r:r*SCENE.dust,life,age:0,seed:round(x*7+r*31)})};
  const s = {still,density,
    clear(){hits = []; puffs = []; was = null},
    /* P.blast starts a crack; a foot that comes down raises dust */
    step(dt,p,bones){clock += dt; for (const q of puffs){q.age += dt; q.x += q.vx*dt; q.y += q.vy*dt; q.vx *= exp(-3.2*dt); q.vy *= exp(-2*dt)} puffs = puffs.filter(q => q.age<q.life); for (const q of hits) q.age += dt; hits = hits.filter(q => q.age<SCENE.crack);
      if (p.blast && !hits.some(q => q.age<.5)){const [x,y] = p.blast.at, seed = round(clock*10), hard = p.blast.hard??1; hits.push({x,y,age:p.blast.k*.2,seed,hard}); for (let i=0;i<16;i++){const side = i&1 ? 1 : -1, n = noise(i,seed); puff(x+side*(8+12*n),y+1-3*noise(i,7),side*(50+120*n)*hard,-(2+9*noise(i,8))*hard,5+7*noise(i,9)*hard,.5+.5*noise(i,6))}}
      const feet = bones.legs.map(l => l[2]); if (was&&dt) feet.forEach(([x,y],i) => {const v = (y-was[i][1])/dt; if (y>209&&y<216&&was[i][1]<y-1.2&&v>24) for (let k=0;k<4;k++) puff(x+(k-1.5)*5,223,(k-1.5)*(16+min(v,160)*.12),-5-3*k%2,2+min(v,160)*.016,.34+.07*k)}); was = feet},
    /* The blow shakes the picture for a third of a second: [x, y] in units */
    get shake(){const q = hits.at(-1); if (!q||q.age>.34) return [0,0]; const a = SCENE.shake*q.hard*(1-q.age/.34)**2; return [a*.6*sin(q.age*97+1),a*cos(q.age*78)]},
    /* and lights her from below on its side */
    get edge(){const q = hits.at(-1), k = q ? q.hard*(1-step(q.age,.05,.55)) : 0; return [SCENE.right,SCENE.left.map((v,i) => lerp(v,[1,.72,.4,1][i],min(1,k*1.2)))]},
    /* layer 0 behind her, 1 in front. box(x, y, width, height, colour): x and y in units, sizes in art pixels */
    draw(layer,box){
      if (!layer) for (const q of hits){const k = q.age/SCENE.crack, grow = min(1,.35+q.age*9), pool = (1-step(k,.1,.8))*min(1,q.age*12); for (let j=-9;j<=9;j++){const n = round(54*q.hard*pool*sqrt(1-(j/10)**2)*density*(1-.12*(j&1))); if (n) box(q.x-n/density,q.y+j*.75*q.hard,2*n,1,j&1 ? '#4a1f26' : '#5e2a2c')}
        const heat = k<.07 ? 0 : k<.2 ? 1 : k<.48 ? 2 : k<.74 ? 3 : 4;
        for (let i=0;i<9;i++){const a = (i+.3*noise(i,q.seed))/9*2*PI, n = round((30+46*noise(i,q.seed+1))*q.hard*density*grow); let x = q.x, y = q.y, b = a; for (let j=0;j<n;j++){if (j%round(7*density)===0) b = a+(noise(i+9,j+q.seed)-.5)*1.5; x += cos(b)/density; y += sin(b)*.3/density; const thick = j<n*.3 ? 3 : j<n*.7 ? 2 : 1; box(x,y+thick/density,thick,1,'#12070d'); box(x,y,thick,thick,SCENE.fire[min(4,heat+(j>n*.7 ? 1 : 0))])}}}
      for (const q of hits) if (q.age<.75) for (let i=0;i<20;i++){if ((i%3===0)!==!!layer) continue; const a = lerp(200,340,noise(i,q.seed+3))*rad, v = lerp(50,165,noise(i,q.seed+4))*q.hard, t = q.age, life = lerp(.3,.75,noise(i,q.seed+5)); if (t>life) continue; const y = q.y+sin(a)*v*t+210*t*t; if (y<q.y+4) box(q.x+cos(a)*v*t,y,t<life*.5 ? 2 : 1,t<life*.5 ? 2 : 1,SCENE.fire[min(3,floor(t/life*4))])}
      if (!layer) for (const q of puffs){const k = q.age/q.life, n = floor(q.r*(1+1.3*sqrt(k))*density/2), c = SCENE.cloud[k<.3 ? 0 : k<.65 ? 1 : 2];   /* low wisps with a ragged top, broken up at the end */
        for (let a=-n;a<=n;a++){const u = smooth(a/3.5+40,q.seed), t = round(q.r*density*(1-k*.5)*(1-(a/(n+1))**2)*(.35+.75*u)); if (t>0 && u>k*.9-.25){const X = q.x+a*2/density; box(X,q.y+1.5-t/density,2,t,c); if (k<.5) box(X,q.y+1.5-t/density,2,1,'#b98a8c')}}}
      for (const q of hits){const c = SCENE.rock, t = q.age, gone = step(t,SCENE.crack-.45,SCENE.crack);
        /* a ring of light runs out over the floor */
        if (!layer&&t<.2){const r = (14+330*t)*q.hard, n = round(r*density); for (let i=-n;i<=n;i+=2){const e = sqrt(1-(i/n)**2)*r*.2, w = t<.1 ? 2 : 1; for (const s of [-1,1]) if (noise(i,q.seed+s)>t*3.4) box(q.x+i/density,q.y+2+s*e,2,w,SCENE.fire[t<.07 ? 0 : t<.14 ? 1 : 2])}}
        /* slabs of the floor stand up round the blow, leaning away from it, and sink at the end */
        for (let i=0;i<SCENE.slabs;i++){const front = i%3===2; if (front!==!!layer) continue; const u = (i+.5)/SCENE.slabs*2-1, x = front ? q.x-14-28*noise(i,q.seed+20)*q.hard : q.x+(u*58-6)*q.hard, y = q.y+(front ? 7 : 1-5*(1-abs(u))), high = (front ? 6 : 13+25*(1-abs(u))*(.5+.5*noise(i,q.seed+21)))*q.hard*min(1,.3+t*16)*(1-gone), wide = (front ? 5.5 : 5+5*noise(i,q.seed+22))*(.5+.5*q.hard), lean = sign(x-q.x)*(.35+.4*noise(i,q.seed+23)), n = round(high*density);
          for (let j=0;j<n;j++){const k = j/n, half = wide*(k<.55 ? 1-.25*k : .86*(1-(k-.55)/.45*(.55+.45*noise(i,3)))), a = round((x+lean*j/density-half)*density), e = round((x+lean*j/density+half)*density), lit = round((e-a)*.42), Y = y-j/density, inner = x<q.x; if (e<=a) continue; box(a/density,Y,e-a,1,c[k<.22 ? 0 : 1]); if (k<.22) continue; if (inner) box((e-lit)/density,Y,lit,1,c[t<.5 ? 3 : 2]); else box(a/density,Y,lit,1,c[t<.5 ? 3 : 2]); box((inner ? e-1 : a)/density,Y,1,1,t<.7 ? SCENE.fire[t<.25 ? 1 : 2] : c[3]); box((inner ? a : e-1)/density,Y,1,1,c[0]); if (j>n-3) box(a/density,Y,e-a,1,c[t<.5 ? 4 : 3])}}
        /* stones fly, fall, hop once and lie */
        for (let i=0;i<SCENE.rocks;i++){const front = i%5===4; if (front!==!!layer) continue; const left = front||noise(i,q.seed+30)>.2, a = (left ? lerp(104,160,noise(i,q.seed+31)) : lerp(48,84,noise(i,q.seed+31)))*rad, v = lerp(150,340,noise(i,q.seed+32))*(.35+.65*q.hard), G = 420, land = 2*v*sin(a)/G, r = lerp(2.5,8,noise(i,q.seed+33)**1.6)*(.5+.5*q.hard)*(1-gone), hop = land*.38; let k = min(t,land+hop), up = t<land ? v*sin(a)*t-G/2*t*t : t<land+hop ? v*sin(a)*.38*(t-land)-G/2*(t-land)**2 : 0; const x = q.x+cos(a)*v*(min(k,land)+.45*max(0,k-land)), y = q.y+(front ? 7 : 1)-max(0,up), n = round(r*density); if (n<1) continue;
          const flip = floor(k*16)+i, mid = [.3,.55,.7,.45][flip&3], tip = [-.25,.2,.3,-.1][flip&3]; for (let j=0;j<n;j++){const b = (j+.5)/n, half = n*.72*(1-abs(b-mid)*(b<mid ? .9/mid*.6 : .5/(1-mid))), m = x+(b-mid)*tip*n/density, w = round(2*half); if (w<1) continue; const X = m-half/density, Y = y-(n-j)/density, lit = round(w*(.75-.5*b)); box(X,Y,w,1,c[b>.75 ? 0 : 1]); if (b<=.75) box(X,Y,lit,1,c[t<.6 ? 3 : 2]); if (j<n*.16) box(X,Y,w,1,c[t<.6 ? 4 : 3])}}}
      for (const q of bits) if (q.front===!!layer){const k = (clock/q.life+q.at)%1, x = q.x+q.sway*sin(k*9+q.at*30), y = 232-k*(230+40*q.at), n = k>.75 ? 1 : q.big; if (sin(clock*7+q.at*50)>-.8) box(x,y,n,n,SCENE.fire[k<.3 ? 1 : k<.66 ? 2 : 3])}}};
  return s}
