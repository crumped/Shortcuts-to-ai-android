'use strict';
/* Who she is: shapes, paint, skeleton, hair and cloth. Moves are in moves.js and know nothing about this file except the names in a pose */
const KIND = Object.fromEntries('face ear gold bow hair tuft hood body sleeve tail hand tights shaft foot sole ring arm chain panel'.split(' ').map((n,i) => [n,i]));
/* Rows: [height, half width, front, back] */
const HEAD = [[17,0,1,1],[18.4,6.4,6,8],[22,11.2,10.6,13],[29,13.8,12.9,16],[36,14.1,13.3,16.6],[41,13.9,13,16],[46,13.5,12.9,14],[50,12.2,13,9],[53.4,9.6,12.7,3.6],[56.2,6.4,12.2,-2],[58,3.4,11.6,-6],[59,0,9.6,-9]];
const HAIR = [[15,0,1,1],[16.4,7,7,8],[20,12.4,12.2,13.6],[27,15.4,14.8,17],[35,16.2,15.6,17.6],[43,16,15.2,17],[50,15,14.4,15],[57,13.4,12.6,12]];
const HOOD = [[12.4,0,0,3],[13.6,8.4,7,11],[17,14.2,12,17],[23,17.8,15,20],[31,18.9,15.8,21.4],[42,19,15.8,21.4],[52,19.6,15,20.6],[62,23.4,13,19],[70,25.6,11,17.4],[80,26.6,8,17],[92,27.4,6,18],[106,28.6,6,20]];
const BODY = [[59.4,4.6,3.2,5.4],[63,5,3.4,5.8],[65.4,9,4.2,6.6],[67.4,13.4,5.4,7.6],[70,16.4,7.2,8.4],[74,16.8,11,9.2],[79,15.8,14,9.2],[84,13.4,12.4,9],[90,10.8,9.2,8.4],[97,10.2,8.2,8.2],[104,13.8,9.2,10.8],[110,17.4,10.4,13.4],[119,21.4,12,16.8],[127,22.8,13.2,17.2],[136,23.4,13.8,17],[145,23.6,14,17]];
/* Fringe: [from, to, angle of the tip, height of the tip] */
const LOCKS = [[-6,20,5,42.9],[-30,-6,-14,42.1],[20,43,32,41.2],[-55,-30,-46,41.9],[43,60,51,42.6],[-86,-55,-71,53],[57,86,71,53]];
const fringeAt = u => {let y = 40, w = 0; for (const [a,b,t,h] of LOCKS) if (u>a&&u<b){const k = 1-(u<t ? (t-u)/(t-a) : (u-t)/(b-t)), q = 40+(h-40)*k**.75; if (q>y){y = q; w = (u-(a+b)/2)/(b-a)*2}} return [abs(u)>=84 ? 60 : y,w]};
const hoodAt = curve([[10,11],[17,10.4],[24,6.4],[34,4],[46,2.6],[56,2.6],[64,-1],[70,-3.6],[110,-4]]);
const TABLE = new Float32Array(721*4); for (let i=0;i<721;i++){TABLE.set(fringeAt(i/2-180),i*2); TABLE[(721+i)*2] = hoodAt(10+i/5)[0]}

/* What each kind of surface looks like. l light -1 to 1; x y z resting place; u angle round the shape; t tone 0 to 1; discard cuts a hole */
const PAINT = `
if (kind==${KIND.face}){ mat = SKIN; t = l<-.25 ? .56 : l<.02 ? .8 : 1.;
  if (z<0.) t -= .2; else {float s = x<0. ? -1. : 1.; if (y<fringe(degrees(asin(pow(clamp(abs(x)/14.,0.,1.),1.163)))*s).x+1.5) t = .62;
  /* narrow, calm eyes under a nearly straight lash bar */
  /* drawn as an artist would: on the far side of a turned face the eye moves in and gets narrower. aside: turn to the viewer, -1 to 1 */
  float far = smoothstep(.2,.75,s*aside), ex = 6.4-2.7*far, fit = 1.-.2*far, d = (abs(x)-ex)/fit, e = y-44.5, open = 1.-blink, wide = mood==2. ? .9 : 0., top = (-2.45-wide+.06*(d-.1)*(d-.1)+(mood==3. ? .22*d+.35 : 0.)+lid*1.7)*open+1.2*blink-.05*d*d*blink, low = 2.6+wide*.5-.1*d*d, ix = (x-s*ex)/fit+s*.2-gaze.x, iy = e-.1-gaze.y;
  if (d>-3.&&d<4.3&&e>top-1.1&&e<top+(d<-2. ? -.45 : .1) || d>3.2&&d<4.4&&e>top-.6&&e<top+1.1*open) {mat = LASH;}
  else if (open>.4&&e>top&&e<low&&abs(d)<3.4){ if (lid<.6&&abs(ix+.42+s*.05)<.5&&abs(iy+.8)<.5) mat = SHINE; else if (pow(ix/2.15,2.)+pow((iy-.15)/(2.8+wide*.5),2.)<1.){mat = IRIS; t = .2+(iy+.6)*.3+(abs(ix)<.8&&iy<.9 ? -.3 : 0.);} else mat = WHITE;}
  else if (open>.4&&e>low&&e<low+.7&&abs(d-.4)<1.7) t = .42;
  else if (sing>1.5 || mood==2.){ vec2 m = vec2(x/(mood==2. ? 1.7 : 3.1),(y-53.4)/(mood==2. ? 1.8 : 1.9)); if (dot(m,m)<1. && (mood==2. || m.y>-.55)){mat = LIP; t = m.y>.25 ? 1. : .5;} }
  else if (sing>.5 || mood==4.){ if (length(vec2(x/1.7,(y-53.3)/.95))<1.){mat = LIP; t = .5;} }
  else { float a = abs(x), my = mood==1. ? (a<2.1 ? 53.7 : 52.9) : mood==3. ? (a<1.7 ? 53. : 53.8) : 53.3; if (a<(mood==0. ? 2.1 : 3.2)&&abs(y-my)<.42){mat = LIP; t = 0.;} }
  if (mat==SKIN){ if (mood==1.&&pow((abs(x)-9.2)/1.9,2.)+pow((y-49.6)/.8,2.)<1.){mat = BLUSH; t = 0.;} else if (length(vec2(x-.5,y-49.6))<.7) t = .55; else if (y>55.6+.02*x*x) t = min(t,.6);
    if (mood==3.&&s>0.&&length(vec2(d-1.6,e-4.2))<.7){mat = SHINE;} } }
} else if (kind==${KIND.ear}){ mat = SKIN; t = l<0. ? .42 : .62;
} else if (kind==${KIND.gold}){ mat = GOLD; t = soft(l,.25,1.);
} else if (kind==${KIND.chain}){ if (fract(v*9.)>.72) discard; mat = GOLD; t = soft(l,.35,1.);
} else if (kind==${KIND.ring}){ mat = GOLD; t = soft(l,.05,.8)-.22+.62*pow(abs(cos(radians(v*360.-222.))),5.)+.2*step(.86,fract(v*24.))*step(0.,-n.y*sign(cos(radians(v*360.))));
} else if (kind==${KIND.bow}){ t = cloth(l);
} else if (kind==${KIND.hair}){ vec2 f = fringe(u); if (u*aside>0.&&abs(u)>46.) f.x = min(f.x,mix(60.,40.6,smoothstep(.25,.6,abs(aside)))); if (y>=f.x) discard; mat = HAIR; if (back) t = .1; else {
    /* one large light patch, calm sides, few dark lines that grow from the edge upwards */
    float a = abs(u), k = f.x-y; t = a<34. ? .8 : a<62. ? .66 : .52; if (abs(u+6.)<29.&&y>20.+6.*strands(u/7.+3.)&&y<39.-13.*strands(u/5.5+20.)) t = .97; if (l<-.15) t -= .16; if (z<-2.) t -= .1;
    float g = 9.; g = min(g,k<20. ? abs(u+31.+k*.25) : 9.); g = min(g,k<9. ? abs(u+7.+k*.2) : 9.); g = min(g,k<13. ? abs(u-21.-k*.2) : 9.); g = min(g,k<22. ? abs(u-44.-k*.25) : 9.); g = min(g,k<24. ? abs(u+56.+k*.2) : 9.); g = min(g,k<26. ? abs(u-59.) : 9.); g = min(g,abs(a-79.)); if (z>-3.&&g<1.9) t = k<5. ? .3 : .42; }
} else if (kind==${KIND.tuft}){ mat = HAIR; t = .95;
} else if (kind==${KIND.hood}){ float c = hood(y); if (z>=c || y>101.+2.6*sin(u*.075+1.)+1.6*sin(u*.031)) discard; if (back) t = y>60.&&abs(mod(u+6.*sin(y*.05),26.)-13.)<(y-60.)*.07 ? .2 : 0.; else {
    t = l>.62-.02*max(0.,y-24.)*step(0.,-z)&&y<58.-14.*strands(u/11.) ? .4 : .2; if (abs(u)>66.&&y>26.){float a = mod(u+180.+7.*sin(y*.06),40.)-20., w = (y-26.)*.21; float q = pleat(a,w); if (q<0.) t = .0; else if (q>0.) t = l>-.1 ? .6 : .4;}   // long folds, wider towards the hem
    if (z>c-1.4&&y<62.) t = l>0. ? .6 : .4; if (y>99.) t = max(t,.4); }
} else if (kind==${KIND.body}){ bool front = z>0.; if (y>143.-1.3*strands(u/14.) || front && abs(abs(x)-13.)<(y-131.)*.13) discard; if (back) {t = 0.;} else {
    bool skin = front&&y>61.6&&y<73.2-.035*x*x&&abs(x)<12.4; if (skin){mat = SKIN; t = y<64.4 ? .42 : y<65.6 ? .62 : l<.1 ? .6 : l<.45 ? .8 : 1.; if (y>66.&&abs(abs(x)-2.2-(y-66.)*.9)<.42&&y<69.4) t = .6;}
    else {t = y<61.8 ? .2 : cloth(l); vec2 p = vec2(x,y); float a = abs(x), q = 0.;
      if (front){ float under = 82.6+.05*pow(a-7.,2.); if (y>under&&y<under+3.4&&a<14.) t = .2; if (pow((a-6.+(x<0. ? -1.2 : 1.2))/3.,2.)+pow((y-76.)/1.3,2.)<1.) t = .8;                     // bust: shadow below, light above
        q += fold(p,vec2(-14.,88.),vec2(1.,95.),2.6)+fold(p,vec2(13.,92.),vec2(-1.,100.),2.6)+fold(p,vec2(-15.,100.),vec2(3.,104.),2.4)+fold(p,vec2(17.,106.),vec2(1.,111.),2.8);
vec2 b = vec2(x+.016*(y-108.)*(y-108.)*.5,y), c = vec2(x-.016*(y-108.)*(y-108.)*.5,y);                       // skirt: long curved folds from the hips
        q += fold(b,vec2(-15.,108.),vec2(2.,139.),2.6)+fold(b,vec2(-5.,107.),vec2(9.,130.),2.)+fold(c,vec2(17.,112.),vec2(2.,141.),2.8); if (abs(abs(abs(x)-13.)-(y-131.)*.13)<.8&&y>131.) q = -1.;
      } else if (y>96.) q = pleat(mod(u+4.*sin(y*.07),34.)-17.,(y-96.)*.24);
      if (q<0.) t = max(t-.22,.2); else if (q>0.) t = min(t+.2,.8); if (y>140.2&&y<141.3) t = .6;
    if (front&&(abs(x)<.6&&y>73.4&&y<78.6||abs(x)<1.7&&y>74.8&&y<76.1)){mat = GOLD; t = .8;} } }
} else if (kind==${KIND.sleeve}){ if (back) t = v>.93 ? .4 : abs(mod(u+20.*v,52.)-26.)<13.*v ? .2 : .0; else { t = cloth(l); float k = max(0.,v-.5);                                                    // folds fan out from the elbow to the cuff
    float q = pleat(mod(u+k*110.+seed*20.,72.)-36.,k*46.); if (v<.5&&v>.12) q = pleat(mod(u+v*300.,120.)-60.,13.*sin((v-.12)*8.2)); if (abs(v-.5-.035*sin(radians(u*2.+40.)))<.014) q = -1.;
    if (q<0.) t = max(t-.22,.2); else if (q>0.) t = min(t+.2,.8); if (v>.955) t = l>-.2 ? .6 : .4; }
} else if (kind==${KIND.arm} || kind==${KIND.hand}){ mat = SKIN; t = l<-.2 ? .42 : l<.15 ? .62 : l<.4 ? .8 : 1.;
  if (kind==${KIND.hand}&&abs(seed)>.5&&abs(seed)<4.5&&v>.2&&abs(n.z)<.88){float c = cos(radians(u))*sign(seed); if (c<-.45&&abs(seed)<3.5||c>.45&&abs(seed)>1.5) t = .1;}                                  // the line between two fingers
} else if (kind==${KIND.panel}){ float a = cos(radians(u)), f = -sin(radians(u)); t = f<-.1 ? 0. : l>.15 ? .3 : .2;                      // a side of the veil: long folds that open towards the hem
  if (f>-.1&&v>.3){float q = a-.1+.1*sin(v*4.+seed), w = .16*(v-.3); if (abs(q-.4)<w||abs(q+.35)<w) t = 0.; else if (abs(q-.4-w*1.5)<w*.5||abs(q+.35-w*1.5)<w*.5) t = .4;} if (abs(a)>.86&&f>-.5) t = .8; else if (v>.97) t = .4;
} else if (kind==${KIND.tail}){ mat = HAIR; /* seed is the tone of the lock, the same in both tails */
  t = seed+.08*smoothstep(-.2,.6,l)-.13*smoothstep(0.,-.6,l)-.1*smoothstep(.86,1.,v); if (v<.05) t -= .3; else if (v<.08+.09*hash(floor(u/30.)+seed*9.)) t -= .18;
  float r = floor(u/90.)+seed*50., w = mod(u+seed*400.+sin(v*6.+seed*20.)*16.,90.)-45., on = fract(v*1.7+hash(r)); if (abs(w)<13.*smoothstep(.0,.12,on)*smoothstep(.72,.5,on)&&v>.1&&v<.85) t -= .32; else if (w>9.&&w<22.) t += .1;
} else if (kind==${KIND.tights}){ mat = TIGHTS; float a = cos(radians(u)), f = -sin(radians(u)), k = v-.5;                                      // a: across the leg, f: 1 on its front; the knee is at v = .5
  t = l>.0 ? .6 : l>-.4 ? .4 : .2; if (f<.1&&l>.8&&(k<-.1||k>.06&&k<.2)) t = .8; if (v<.44&&f>0.&&abs(a+.3-.5*(v-.2))<.52-.44*smoothstep(.22,.46,v)+.05*sin(v*60.)) t = .8;                                        // light on the front of the thigh, ending in a point
  if (f>.1){ if (abs(a+.2+4.*(k+.03))<.3*smoothstep(.045,.0,k)&&k>-.07&&k<.045) t = .8; else if (k>.0&&k<.07&&abs(k-.05+.05*abs(a+.1))<.008&&a>-.5&&a<.4) t = .4; }  // kneecap and the V below it
  if (k>.07&&f>0.&&abs(a+.34)<.17-.9*abs(k-.17)) t = .8; if (f<-.3&&abs(a+.1-7.*k)<.36-6.*abs(k)) t = .4;                                                         // light along the shin, crease behind the knee
  if (v<.195) t -= .16; else if (v<.225) {mat = DRESS; t = cloth(l)-.1;}
} else if (kind==${KIND.shaft}){ float a = cos(radians(u)), f = -sin(radians(u)); t = l>.45 ? .4 : l>-.1 ? .3 : .1;
  if (f>.25&&abs(a)<.34){ t = .1; float s = fract(v*6.); if (s<.42&&v>.08) t = .8; }                                                           // tongue and laces
  if (v<.07) t = l>-.2 ? .6 : .4; if (f<.4&&(abs(v-.8+.06*a)<.025||abs(v-.62-.08*a)<.02&&a>-.5)) t = .0; else if (f<.4&&l>.0&&(abs(v-.73+.06*a)<.025||abs(v-.55-.08*a)<.02)) t = .6; if (f<-.985&&v>.1) t = .05;                                                                    // rim, one crease at the ankle
} else if (kind==${KIND.foot}){ float a = cos(radians(u)), f = -sin(radians(u)); t = l>.3 ? .4 : l>-.2 ? .25 : .1; if (f>.3&&v>.66&&v<.86&&abs(a+.25)<.3) t = .8; if (abs(v-.6)<.025&&f>-.2) t = .0;
} else if (kind==${KIND.sole}){ float f = -sin(radians(u)); t = f>.12&&f<.62&&v>.3 ? .6 : l>.35 ? .2 : .0; }
`;

/* The shapes were measured on the first avatar, whose body is too long. squash moves everything below the neck up; the paint keeps the old heights */
/* The head is drawn at its first size and made smaller; the legs are longer by LIFT: 5.5 heads tall, as in the videos */
const HEAD_SIZE = .8, LIFT = 8;
const squash = y => y>60 ? 60+(y-60)*.85 : y;
function makeCharacter(){
  const parts = [], onHead = [], put = (s, head) => {parts.push(s); if (head) onHead.push(s); return s};
  const still = new Shape(8,9,KIND.tuft); tube(still,along([[2.6,16,5],[3.6,12.8,5.4],[6,10.2,5.6]],8),along([[1.1],[1.2],[.2]],8).map(q => q[0]),[1,0,0]); still.fixed = true;
  put(loft(KIND.face,HEAD,{n:44,m:61,push:p => {const [x,y,z] = p; if (z>0) p[2] += 1.9*exp(-((x/1.25)**2)-((y-48.3)/1.5)**2)+.5*exp(-((x/1.3)**2)-((y-45)/3)**2)+.45*exp(-((x/2.4)**2)-((y-53.4)/1.3)**2)-.7*exp(-(((abs(x)-6)/3)**2)-((y-43)/3)**2)}}),1);
  put(loft(KIND.hair,HAIR,{n:36,m:91}),1); put(still,1);
  for (const s of [-1,1]){put(ball(KIND.ear,[s*14.2,45.6,-.6],[1.5,4,2.5]),1); put(ball(KIND.bow,[s*19.4,20.4,-1],[1.9,4,2.6]),1)}
  const earrings = [-1,1].map(s => [[-1.45,-1.45],[1.45,-1.45],[-1.45,1.45],[1.45,1.45]].map(([a,b]) => put(ball(KIND.gold,[a,4.2+b*1.1,0],[1.65,1.65,1.1]))));
  const hood = put(loft(KIND.hood,HOOD,{n:44,m:65})), body = put(loft(KIND.body,BODY,{n:56,m:73,e:.92}));
  const chains = [0,1].map(() => put(new Shape(16,5,KIND.chain)));
  /* Hair tails: a bundle of locks each: [round the head, away from the head, thickness, length, tone]. The last one is a stray strand */
  const BUNDLE = [[0,-.1,.58,.84,.56],[0,.6,.46,.9,.86],[-.6,.2,.46,.93,.76],[.6,.2,.46,.86,.7],[.1,-.75,.4,.84,.42],[0,1.02,.33,.96,.96],[.55,.78,.31,1,.84],[-.55,.82,.3,.92,.72],[.9,-.1,.3,.96,.7],[-.9,-.1,.3,.91,.5],[.35,-.55,.27,1,.6],[-.4,-.95,.25,.89,.46],[.2,.36,.26,.98,.66],[-.15,.95,.3,.84,.84],[.3,1.2,.07,.93,.8]];
  const TONE = BUNDLE.map(b => b[4]), tails = [-1,1].map(s => ({s,nodes:null,locks:BUNDLE.map((b,i) => put(new Shape(22,11,KIND.tail,TONE[i])))}));
  /* Hand: x across the palm, y to the fingertips, z out of the palm. Fingers: index, middle, ring, little, then the thumb */
  const palmShape = () => {const s = tube(new Shape(12,13,KIND.hand),along([[0,-1,0],[0,1,0],[0,3.4,0],[0,5.6,0],[0,7.2,0]],12),along([[1.7],[2],[3],[3.5],[2.9]],12).map(q => q[0]),[1,0,0],along([[1.5],[1.5],[1.5],[1.2],[.7]],12).map(q => q[0])); s.fixed = true; return s};
  const FINGERS = [[2.7,6,6.9],[.95,6.5,7.9],[-.85,6.3,7.3],[-2.55,5.5,5.7]];
  /* spread: fan, curl: bend of the joints, grip: 1 puts the thumb back, as on a hip */
  const fingerLine = (j, s, o, c, g) => {
    if (j===4) return [[1.2,.8,.2],[lerp(3+.5*o,3.4,g),lerp(3.4,2.4,g),.5],[lerp(3.7+1.9*o,4.7,g),lerp(6.2,4,g),.9+c*.6],[lerp(3.9+2.7*o,5.5,g),lerp(8.8,5.4,g),1+c*1.8]].map(p => [p[0]*s,p[1],p[2]]);
    const [x,y,len] = FINGERS[j], fan = (1.4-j)*.21*o, out = [[x*.85,y-1.6,0],[x,y,0]]; let p = out[1], a = 0; [[.46,.75],[.3,1.15],[.24,.8]].forEach(([l,b]) => {a += b*c*(1+.13*(j-1)); const q = l*len; p = [p[0]+sin(fan)*cos(min(a,1.5))*q,p[1]+cos(fan)*cos(a)*q,p[2]+sin(a)*q]; out.push(p)}); return out.map(p => [p[0]*s,p[1],p[2]])};
  const FINGER_R = along([[1],[1],[.98],[.9],[.45]],12).map(q => q[0]), THUMB_R = along([[1.3],[1.25],[1],[.45]],12).map(q => q[0]);
  const panels = [-1,1].map(s => ({s,p:put(new Shape(16,13,KIND.panel,s+1))})), HAND = 1.06;
  const arms = [-1,1].map(s => ({s,sleeve:put(new Shape(20,17,KIND.sleeve,s>0 ? 1 : 0)),fore:put(new Shape(8,11,KIND.arm)),fingers:Array.from({length:5},(_,j) => put(new Shape(12,9,KIND.hand,s*(j+1)))),palm:put(palmShape()),cuff:null}));
  const legs = [-1,1].map(s => ({s,tights:put(new Shape(30,17,KIND.tights)),shaft:put(new Shape(10,15,KIND.shaft)),foot:put(new Shape(12,13,KIND.foot)),sole:put(new Shape(12,13,KIND.sole)),heel:put(new Shape(5,11,KIND.sole))}));
  const ring = put(new Shape(97,13,KIND.ring)); {const p = [], R = 86; for (let i=0;i<97;i++){const a = 2*PI*i/96; p.push([R*sin(a),70-R*cos(a),0])} tube(ring,p,p.map(() => 5.6),[0,0,1]); ring.fixed = true}
  /* outlines are drawn between groups, so parts of one thing share a number */
  let g = 0; const group = list => {g++; for (const s of list) s.group = g}; for (const s of parts) if (!s.group && ![...earrings.flat(),...chains].includes(s) && !arms.some(a => a.fingers.includes(s)||a.palm===s||a.fore===s) && !legs.some(l => l.foot===s||l.shaft===s||l.sole===s||l.heel===s)) group([s]); earrings.forEach(group); group(chains); arms.forEach(a => {group([a.palm,a.fore]); group(a.fingers.slice(0,4)); group([a.fingers[4]])}); legs.forEach(l => {group([l.foot,l.shaft]); group([l.sole,l.heel])});

  /* Two bones with a joint: where the joint is when both ends are given. pole: the side it points to */
  const joint = (a, c, l1, l2, pole) => {const v = V.sub(c,a), d = clamp(V.len(v),abs(l1-l2)+.5,l1+l2-.05), u = V.unit(v), k = (l1*l1+d*d-l2*l2)/(2*d), h = sqrt(max(0,l1*l1-k*k)), p = V.unit(V.sub(pole,V.mul(u,V.dot(pole,u)))); return [V.add(a,V.add(V.mul(u,k),V.mul(p,h))),V.add(a,V.mul(u,d))]};
  const UP = 26, FORE = 25.5, THIGH = 52.2, SHIN = 52.2, state = {yaw:null,lag:0,lagV:0,skirt:0,skirtV:0}; let bones = {};
  /* Hair at rest, in the space of the head: distance from the middle and height */
  const HANG = [[14.4,30],[17.5,28],[21.5,31.5],[25.5,41],[28.5,54],[31.5,68],[34.5,85],[34.8,102],[31.5,119],[25,135]], THICK = [3,7,10.4,12.4,13.8,14.8,15.2,15.2,13.8,10];
  const hang = (s,i,H) => Mat.at(H,[s*HANG[i][0],HANG[i][1],-7-i*2.1]);

  /* Places everything for a pose. dt: time since the last call, for hair and cloth; 0 puts them at rest */
  function place(P, dt, t){
    const ground = Mat.mul(Mat.move(P.x,P.y,P.z||0),Mat.yaw(P.yaw)), root = Mat.mul(ground,Mat.move(0,-LIFT,0)), pelvis = Mat.mul(root,Mat.about([0,104,0],Mat.roll(P.hip),Mat.yaw(P.hipYaw))), chest = Mat.mul(pelvis,Mat.about([0,92.3,0],Mat.roll(P.waist),Mat.yaw(P.twist),Mat.pitch(P.bow))), head = Mat.mul(chest,Mat.about([0,60,-2],Mat.yaw(P.head[0]),Mat.roll(P.head[2]),Mat.pitch(P.head[1]))), skull = Mat.mul(head,Mat.about([0,60,-2],Mat.scale(HEAD_SIZE)));
    const b = P.breath, yaw = P.yaw, hYaw = P.yaw+P.twist+P.hipYaw+P.head[0];
    if (state.yaw===null || !dt){state.yaw = yaw; state.lag = state.skirt = hYaw; state.lagV = state.skirtV = 0; tails.forEach(q => {q.nodes = null}); arms.forEach(a => {a.cuff = null})}
    const turn = yaw-state.yaw, jump = abs(turn)>180 ? round(turn/360)*360 : 0; state.lag += jump; state.skirt += jump; state.yaw = yaw; const speed = dt ? clamp(abs(turn-jump)/dt/560) : 0; state.speed = speed;
    for (let q=dt;q>1e-6;q-=1/60){const h = min(q,1/60); state.lagV += ((hYaw*.5+yaw*.5-state.lag)*70-state.lagV*9)*h; state.lag += state.lagV*h; state.skirtV += ((yaw-state.skirt)*150-state.skirtV*14)*h; state.skirt += state.skirtV*h}
    const veilTurn = clamp(state.lag-yaw,-38,38), skirtTurn = clamp(state.skirt-yaw,-16,16);
    for (const s of onHead) s.matrix = skull;
    earrings.forEach((e,i) => {const at = Mat.at(skull,[(i ? 1 : -1)*15,50,4.4]), m = Mat.mul(Mat.mul(Mat.move(...at),Mat.scale(.86)),Mat.mul(Mat.yaw(hYaw),Mat.roll(clamp(veilTurn*.6,-20,20)+2*sin(t*2+i)))); for (const s of e) s.matrix = m});
    legs.forEach((l,i) => {const s = l.s, f = P.foot[i], hip = Mat.at(pelvis,[s*10.4,117,0]), space = f.local ? ground : Mat.id, turn = f.local ? P.yaw : 0, goal = Mat.at(space,f.at), pole = Mat.dir(Mat.yaw(P.yaw+(P.knee||0)+s*9),[0,0,1]), [knee,ankle] = joint(hip,goal,THIGH,SHIN,pole);
      const pts = along([hip,V.mix(hip,knee,.3),V.mix(hip,knee,.72),knee,V.add(V.add(V.mix(knee,ankle,.34),V.mul(pole,-1.8)),V.mul(Mat.dir(Mat.yaw(P.yaw),[1,0,0]),s*1.1)),V.mix(knee,ankle,.7),ankle],30), r = along([[10],[9.3],[7.3],[5.9],[7.1],[5],[3.8]],30).map(q => q[0]), side = Mat.dir(Mat.yaw(P.yaw),[1,0,0]); tube(l.tights,pts,r,side); 
      const F = Mat.mul(Mat.move(...ankle),Mat.mul(Mat.yaw((f.yaw||0)+turn+s*6),Mat.pitch(f.pitch||0))), d = V.unit(V.sub(ankle,knee)), top = V.mix(knee,ankle,.55);
      tube(l.shaft,along([top,V.mix(top,ankle,.6),V.add(ankle,V.mul(d,3))],10),along([[6.3],[5.5],[4.7],[5]],10).map(q => q[0]),side);
      tube(l.foot,along([[0,-.6,-5.6],[0,-.4,-2],[0,1.8,3],[0,4.6,8],[0,6,12.6]],12).map(p => Mat.at(F,p)),along([[3.4],[5.6],[5.9],[6.6],[6.3],[.1]],12).map(q => q[0]),Mat.dir(F,[1,0,0]),[3.2,4.2,4.9,5.1,5.2,5.4,5.5,5.3,5,4.6,3.6,.1]);
      tube(l.sole,along([[0,3,-6.4],[0,3.4,-2.6],[0,5.8,1.6],[0,8.8,6],[0,8.7,14]],12).map(p => Mat.at(F,p)),along([[3.6],[4.6],[5.2],[6.9],[6.7],[.1]],12).map(q => q[0]),Mat.dir(F,[1,0,0]),.42); tube(l.heel,[[0,1.6,-4.2],[0,4,-4.6],[0,7,-5],[0,10,-5.3],[0,11.4,-5.3]].map(p => Mat.at(F,p)),[4,3.6,3.1,2.9,3],Mat.dir(F,[1,0,0]),.85);
      l.now = [hip,knee,ankle]});

    /* Body: pelvis below, chest above, a soft bend between. The skirt swings after the hips and opens when she spins */
    warp(body,o => {const p = [o[0],squash(o[1]),o[2]], k = step(o[1],88,107), low = step(o[1],110,143), lift = b*1.5*(1-step(p[1],74,106)), wide = 1+b*.028*step(p[1],64,74)*(1-step(p[1],82,96)); let q = [p[0]*wide,p[1]-lift,p[2]*wide]; const a = V.mix(Mat.at(chest,q),Mat.at(pelvis,q),k); if (!low) return a;
      const r = Mat.at(Mat.mul(pelvis,Mat.yaw(skirtTurn*low)),[p[0]*(1+.3*speed*low),p[1]-5*speed*low,p[2]*(1+.4*speed*low)+low*P.skirt+.6*low*sin(t*1.8+p[0]*.2)]); const out = V.mix(a,r,low); for (const {now:[h,k]} of legs){const q = clamp((out[1]-h[1])/(k[1]-h[1]||1),-.12), cx = lerp(h[0],k[0],q), cz = lerp(h[2],k[2],q), dx = out[0]-cx, dz = out[2]-cz, d = hypot(dx,dz)||1, least = (12.3-1.6*q)*step(o[1],104,126); if (d<least){const m = Mat.at(pelvis,[0,p[1],0]), ux = out[0]-m[0], uz = out[2]-m[2], u = hypot(ux,uz)||1; out[0] += ux/u*(least-d); out[2] += uz/u*(least-d)}} return out});
    warp(hood,o => {const y = o[1], p = [o[0],squash(y),o[2]], k = step(y,50,72), low = step(y,62,106), q = [p[0]*(1+.7*speed*low)+clamp(P.wind,-6,6)*.7*low*(1+.25*sin(t*1.5)),y-17*speed*low-b*1.2*k,p[2]*(1+.5*speed*low)-low*(1+1.1*sin(t*1.6+p[0]*.11))]; return V.mix(Mat.at(skull,p),Mat.at(Mat.mul(chest,Mat.yaw(veilTurn*low)),q),k)});
    chains.forEach((c,i) => {const pts = along([[-10-i*2,107,11],[-15.5,113+i*4,11.4+i],[-19.5,117+i*6,7],[-21.4,112+i*2,0]],16).map(p => Mat.at(pelvis,[p[0],squash(p[1])+.5*sin(t*2.3+i),p[2]])); tube(c,pts,pts.map(() => .62),[0,0,1])});

    arms.forEach((a,i) => {const s = a.s, q = P.arm[i], shoulder = Mat.at(chest,[s*15.4,69-b*1.3-(q.shrug||0),-1]), goal = Mat.at(chest,[s*q.at[0],q.at[1]-b*(q.follow??.6),q.at[2]]), [elbow,wrist] = joint(shoulder,goal,UP,FORE,Mat.dir(chest,[s*q.pole[0],q.pole[1],q.pole[2]])), d = V.unit(V.sub(wrist,elbow));
      /* the wide cuff hangs from the wrist like a small pendulum */
      const rest = V.add(wrist,[0,q.droop??6,0]); a.cuff ||= {p:rest,v:[0,0,0]}; for (let k=dt;k>1e-6;k-=1/60){const h = min(k,1/60); a.cuff.v = a.cuff.v.map((v,j) => v+((rest[j]-a.cuff.p[j])*150-v*13)*h); a.cuff.p = a.cuff.p.map((v,j) => v+a.cuff.v[j]*h)} let off = V.sub(a.cuff.p,wrist); if (V.len(off)>10) off = V.mul(off,10/V.len(off));
      const level = hypot(d[0],d[2]), side = V.unit(V.cross(d,abs(d[1])>.97 ? [0,0,1] : [0,1,0])), dn = V.cross(d,side), down = dn[1]<0 ? V.mul(dn,-1) : dn, swing = V.sub(off,V.sub(rest,wrist));
      /* a level arm shows the cuff as a tall bell that hangs below the wrist */
      const W = [3.4,5.5,5,5,6.2,8.4,10.4], T = [3.2,5.2,4.8,4.8,5.8,7.4,8.6].map((v,k) => lerp(v,[3.4,5.6,5.4,5.8,8.6,13,15.6][k],level)), mid = [V.add(shoulder,Mat.dir(chest,[-s*4,-1.6,0])),V.mix(shoulder,elbow,.12),V.mix(shoulder,elbow,.55),V.mix(V.mix(shoulder,elbow,.9),V.mix(elbow,wrist,.1),.5),V.mix(elbow,wrist,.4),V.mix(elbow,wrist,.72),V.mix(elbow,wrist,.98)];
      tube(a.sleeve,along(mid.map((p,k) => V.add(p,V.add(V.mul(down,max(0,T[k]-6)*level),V.mul(swing,max(0,k-3)/3)))),20),along(W.map(v => [v]),20).map(q => q[0]),side,along(T.map(v => [v]),20).map(q => q[0])); tube(a.fore,along([V.mix(elbow,wrist,.5),wrist,V.add(wrist,V.mul(d,1.4))],8),[2.6,2.5,2.4,2.2,2,1.9,1.9,1.6],side);
      const dirTo = v => V.unit(Mat.dir(chest,[s*v[0],v[1],v[2]])), ay = q.along ? dirTo(q.along) : d; let az = q.palm ? dirTo(q.palm) : V.cross(side,ay); az = V.unit(V.sub(az,V.mul(ay,V.dot(az,ay)))); const ax = V.cross(ay,az), H = Mat.axes(wrist,ax,ay,az), o = q.spread??.5, c = q.curl??.25; a.palm.matrix = Mat.mul(H,Mat.scale(HAND));
      a.fingers.forEach((f,j) => tube(f,along(fingerLine(j,s,o,c,q.grip||0),12).map(p => Mat.at(H,V.mul(p,HAND))),j===4 ? THUMB_R : FINGER_R,ax));
      a.now = [shoulder,elbow,wrist]});

    /* The sides of the veil: over the shoulder when the arm hangs, outside it when the elbow goes out, behind it when the arm is spread */
    panels.forEach(({s,p},i) => {const e = Mat.unat(chest,arms[i].now[1]), a = atan2(s*e[0]-15,e[1]-69)/rad, back = step(a,34,56), wide = back*(1-step(a,62,84)), blow = clamp(P.wind,-6,6)*s, z = v => lerp(v,-7+wide*5,back), sway = sin(t*1.5+i);
      const low = [[17.4+back*2+wide*3,60,z(3.4)],[19+back*4+wide*7,69,z(4.6)],[20.4+back*5+wide*10,79+5*(back-wide),z(2)],[22+back*6+wide*12,91+10*(back-wide),z(-3)]].map(([x,y,z],k) => {const f = (k+1)/4, q = Mat.at(Mat.mul(chest,Mat.yaw(veilTurn*f*(1-.7*speed))),[s*x,y,z-13*speed*f]); return V.add(q,[s*clamp(blow*1.6,-3,6)*f*f+sway*.7*f+s*8*speed*f,-12*speed*f,-4*speed*f])});
      const top = [[12.6,21,0],[17.4,33,-2],[19.4,46,-5]].map(([x,y,z]) => Mat.at(skull,[s*x,y,z-4*speed]));
      tube(p,along([...top,...low],16),along([[1],[2.4],[3.2],[4],[4.8],[5.8],[6.8]],16).map(q => q[0]),Mat.dir(chest,[1,0,-s*.35]),along([[.6],[.8],[.9],[1],[1],[1],[1]],16).map(q => q[0]))});

    /* Hair: chains of points that fall, drag behind and stay out of the body */
    tails.forEach(q => {const n = HANG.length, rest = HANG.map((_,i) => hang(q.s,i,head)), seg = rest.map((p,i) => i ? V.len(V.sub(p,rest[i-1])) : 0); if (!q.nodes) q.nodes = rest.map(p => ({p,o:p}));
      const goal = rest, moved = turn-jump, fast = step(speed,.45,.85); for (let k=dt;k>1e-6;k-=1/60){const h = min(k,1/60), back = Mat.about([P.x,0,P.z||0],Mat.yaw(-moved*(k-h)/dt)), rest = fast ? goal.map(p => Mat.at(back,p)) : goal;   // a fast turn is walked through in small steps
        q.nodes.forEach((a,i) => {if (i<2){a.o = a.p = rest[i]; return} const f = i/(n-1), wind = P.wind*(1.2+sin(t*1.5-f*3+q.s))*f*f*1.25, vel = V.mul(V.sub(a.p,a.o),1-.055-.03*f-.045*fast), pull = lerp(.17,.018,f**.6)*(1-.55*speed); let p = V.add(a.p,vel); p = V.add(p,V.mul(V.sub(rest[i],p),pull)); p[0] += wind*h*2.4; p[1] += 24*h*h*60*f*.12*(1-.95*fast); a.o = a.p; a.p = p});
        for (let i=3;i<n;i++){const u = q.nodes[i], a = q.nodes[i-1].p, d = V.unit(V.sub(a,q.nodes[i-2].p)), e = V.unit(V.sub(u.p,a)), sharp = step(V.dot(d,e),.92,.6); if (sharp){const go = V.mul(V.sub(V.add(a,V.mul(d,seg[i])),u.p),.55*sharp); u.p = V.add(u.p,go); u.o = V.add(u.o,go)}}   // no sharp kinks
        for (let it=0;it<4;it++) for (let i=2;i<n;i++){const a = q.nodes[i-1], c = q.nodes[i], v = V.sub(c.p,a.p), l = V.len(v)||1, e = (l-seg[i])/l; if (i===2) c.p = V.sub(c.p,V.mul(v,e)); else {c.p = V.sub(c.p,V.mul(v,e*.6)); a.p = V.add(a.p,V.mul(v,e*.4))}}
        q.nodes.forEach((a,i) => {if (i<2) return; const c = Mat.at(root,[0,a.p[1]-P.y,-2]), dx = a.p[0]-c[0], dz = a.p[2]-c[2], r = hypot(dx,dz)||1, least = 20+min(8,i*1.3)+4*fast; if (r<least){a.p = [c[0]+dx/r*least,a.p[1],c[2]+dz/r*least]}})}
      const pts = q.nodes.map(a => a.p), c = Mat.at(head,[0,42,-2]);
      /* across: round the head; away: square to the way the tail runs, so it also fans out when it flies sideways */
      const T = pts.map((p,i) => V.unit(V.sub(pts[min(n-1,i+1)],pts[max(0,i-1)])));
      q.locks.forEach((s,j) => {const [ox,oz,th,len] = BUNDLE[j], sp = [], rr = []; for (let i=0;i<n;i++){const p = pts[i], out = V.unit([p[0]-c[0],0,p[2]-c[2]]), across = [-q.s*out[2],0,q.s*out[0]], w = V.cross(across,T[i]), away = V.unit(V.dot(w,out)<0 ? V.mul(w,-1) : w), open = step(i,0,3.2), fan = step(i,4.5,9), W = THICK[i]*(1-.2*speed), sway = i*.12*sin(t*2+j*1.7+i*.5);
          sp.push(V.add(p,V.add(V.mul(across,ox*W*open*(.72+.5*fan)+sway),V.mul(away,oz*W*open*(.62+.3*fan)+fan*2.6*sin(floor(j/3)*2.3)+sway*.6)))); rr.push([W*(1-(1-th)*open)])}
        const f = curve(sp.map((p,i) => [i,...p])), g = curve(rr.map((p,i) => [i,...p])), P2 = [], R2 = []; for (let i=0;i<22;i++){const u = i/21; P2.push(f(u*len*(n-1))); R2.push(max(j===14 ? .62 : .85,g(u*len*(n-1))[0]*(1-step(u,.62+.03*(j%4),1.04)**1.9)))} tube(s,P2,R2,[c[2]-pts[4][2],0,pts[4][0]-c[0]],.8)})});
    const big = P.ring; ring.on = big>.05; ring.matrix = Mat.mul(Mat.move(0,P.y*.6+70*(1-big),-17*(1-abs(sin(P.ringYaw*rad)))),Mat.mul(Mat.yaw(P.ringYaw),[big,0,0,0, 0,big,0,0, 0,0,big,0]));
    bones = {arms:arms.map(a => a.now),legs:legs.map(l => l.now),spine:[Mat.at(pelvis,[0,104,0]),Mat.at(chest,[0,92.3,0]),Mat.at(chest,[0,60,-2]),Mat.at(skull,[0,18,-2])],tails:tails.map(q => q.nodes.map(a => a.p)),frames:{root:ground,pelvis,chest,head:skull}};
  }
  /* Feet that turn with the body become places in the scene, so two moves can be mixed */
  const settle = P => {const root = Mat.mul(Mat.move(P.x,P.y,P.z||0),Mat.yaw(P.yaw)); return {...P,foot:P.foot.map(f => f.local ? {...f,local:false,at:Mat.at(root,f.at),yaw:(f.yaw||0)+P.yaw} : f)}};
  return {parts,settle,place,state,get bones(){return bones},lengths:{UP,FORE,THIGH,SHIN}};
}
