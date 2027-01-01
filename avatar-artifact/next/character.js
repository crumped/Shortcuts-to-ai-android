'use strict';
/* Who she is: shapes, paint, skeleton, hair and cloth. Moves are in moves.js and know nothing about this file except the names in a pose */
const KIND = Object.fromEntries('face ear gold bow hair tuft hood body sleeve tail hand tights shaft foot sole ring arm chain panel pin coat'.split(' ').map((n,i) => [n,i]));
/* Rows: [height, half width, front, back] */
const HEAD = [[17,0,1,1],[18.4,6.4,6,8],[22,11.2,10.6,13],[29,13.8,12.9,16],[36,14.1,13.3,16.6],[41,13.9,13,16],[46,13.6,12.9,14],[49.5,12.7,12.7,10.6],[52.5,10.8,12.2,7],[55.5,8.2,11.4,3],[58.2,5.3,10.7,1],[60,2.9,9.9,-1.8],[60.9,1.5,9,-4.6],[61.4,0,8.6,-7]];
/* The line of the face from the side, how far out at each height, read from the sheet: straight from the forehead to the eye, a long slope to a raised tip of the nose, a short way back under it, upper lip, mouth, lower lip, notch, a small chin that lies clearly behind the nose */
const PROFILE = [[41.5,13],[44,12.8],[45.8,12.85],[47.4,13.5],[49.2,14.55],[50.7,15.4],[51.2,15.25],[51.8,14.3],[52.5,13.3],[53.1,13.1],[53.9,13.2],[54.7,12.8],[55.2,12.4],[55.9,12.6],[56.5,12.3],[57.4,11.5],[58.4,11.45],[59.4,11.3],[60.2,10.7],[60.9,9.5],[61.4,8.2]];
const headAt = curve(HEAD), profile = y => {for (let i=1;i<PROFILE.length;i++){const [a,p] = PROFILE[i-1], [b,q] = PROFILE[i]; if (y>=a&&y<b) return p+(q-p)*(y-a)/(b-a)-headAt(y)[1]} return 0};
/* As in drawn animation, the face stays in the three-quarter view a little longer while the body turns on, then swings quickly into the profile: angle to the viewer in, correction out. Between 34 and 88 degrees only */
const faceHold = yaw => {const a = ((yaw+180)%360+360)%360-180, b = abs(a); return -Math.sign(a)*13*step(b,34,62)*(1-step(b,70,92))};
/* Looking up, the head tips back less than it would, or the chin flattens and the face turns into a box; the eyes do the rest */
const nodHold = a => a<0 ? -a*.62*step(-a,3,12) : 0;
const HAIR = [[15,0,1,1],[16.4,5.6,6,7.4],[20,11.2,11.4,13],[27,15.2,14.2,17],[35,16.2,14.8,17.6],[43,16,14.4,17],[50,15,14.4,15],[57,13.4,12.6,12]];
const HOOD = [[12.4,0,0,3],[13.6,6.6,6,10],[17,12.8,11.2,16.4],[23,17.8,15,20],[31,18.9,15.8,21.4],[42,19,15.8,21.4],[52,19.6,15,20.6],[62,23.4,13,19],[70,25.6,11,17.4],[80,26.6,8,17],[92,27.4,6,18],[106,28.6,6,20]];
const BODY = [[59.4,4.6,3.2,5.4],[63,5,3.4,5.8],[65.4,9,4.2,6.6],[67.4,13.4,5.4,7.6],[70,16.4,7.2,8.4],[74,16.6,9.6,9.2],[79,15.6,11.4,9.2],[84,13,10.4,8.8],[90,10.2,8.6,8.2],[97,10,8.2,8.2],[104,13.8,9.4,11],[110,17.6,10.8,14],[119,21.2,12.4,16.8],[127,22.8,13.6,17.8],[136,24.2,14.8,18.6],[145,25.6,16,19.6],[152,26.6,16.8,20.4]];
/* Fringe: [from, to, angle of the tip, height of the tip] */
const LOCKS = [[-20,10,-7,41.3],[-42,-20,-33,39.6],[10,44,27,40.2],[-61,-42,-52,43.4],[44,62,54,42],[-86,-58,-70,56],[58,86,70,56]];
const fringeAt = u => {const base = 36.8-2.2*exp(-(((u-10)/5)**2)); let y = base, w = 0; for (const [a,b,t,h] of LOCKS) if (u>a&&u<b){const k = 1-(u<t ? (t-u)/(t-a) : (u-t)/(b-t)), q = base+(h-base)*k**.85; if (q>y){y = q; w = (u-(a+b)/2)/(b-a)*2}} return [abs(u)>=84 ? 60 : y,w]};
const hoodAt = curve([[10,11],[17,10.4],[24,6.4],[34,4],[46,2.6],[56,2.6],[64,-1],[70,-3.6],[110,-4]]);
const TABLE = new Float32Array(721*4); for (let i=0;i<721;i++){TABLE.set(fringeAt(i/2-180),i*2); TABLE[(721+i)*2] = hoodAt(10+i/5)[0]}

/* What each kind of surface looks like. l light -1 to 1; x y z resting place; u angle round the shape; t tone 0 to 1; discard cuts a hole */
const PAINT = `
if (kind==${KIND.face}){ /* turned, the far eye and the nose are decided once for each finished pixel, at its middle, so their thin edges stay whole; everywhere else the vote of the samples gives fuller strokes */
  vec2 mid = vec2(ss*.5-.5)-mod(floor(gl_FragCoord.xy),ss); vec3 Rm = R+dFdx(R)*mid.x+dFdy(R)*mid.y; if (z>0.&&Rm.z>0.&&abs(aside)>.3&&Rm.y>42.2&&Rm.y<52.2&&Rm.x*sign(aside)>-2.||abs(aside)>.955&&z>4.&&Rm.z>4.&&Rm.y>39.&&Rm.y<(mood==3. ? 48. : 56.5)) {x = Rm.x; y = Rm.y; z = Rm.z;}
  mat = SKIN; t = l<-.12&&(z<0.||y>58.) ? .42 : l<.08 ? .62 : 1.;
  float jaw = 1.2*(y-49.5)-8.4; /* the jaw line from the side, chin to ear */ if (z<0.) {float S0 = min(abs(aside),1.); t = z<jaw||S0>.3&&S0<.99&&y>under(12.*S0-1.6-x*sign(aside)*sqrt(1.-S0*S0)-z*S0) ? .42 : 1.;} else {float s = x<0. ? -1. : 1., ang = degrees(asin(pow(clamp(abs(x)/14.,0.,1.),1.163)))*s, a0 = abs(x);
  /* shadows drawn by hand: the fringe throws one clean band down to the lashes; the side locks shade the cheeks */
  float lock = fringe(ang-3.).x; if (s*aside<0.&&abs(ang)<53.+21.*smoothstep(.55,.95,abs(aside))) lock = min(lock,40.6); if (y<lock+3.4) t = min(t,.42); float cheek = 11.6-(s>0. ? 2.6+.35*max(0.,y-49.) : 0.)*(1.-smoothstep(.3,.6,abs(aside)))+1.75*smoothstep(.55,.95,-s*aside)-(s>0. ? .8 : 0.)*(1.-smoothstep(.3,.6,abs(aside))); if (a0>cheek) t = min(t,.6);
  /* aside: turn to the viewer, -1 to 1. On the far side of a turned face the eye moves in and gets narrower */
  float far = smoothstep(.2,.75,s*aside), ex = 6.3-2.5*far, fit = 1.-.22*far, d = (a0-ex)/fit/1.08, e = (y-45.7)/1.08, open = 1.-blink;
  /* From 30 degrees on the far eye is laid out as the viewer sees it, between the bridge of the nose and the edge of the face; from 62 degrees on the near eye becomes a wedge, open to the front */
  float S = min(abs(aside),1.), C = sqrt(1.-S*S), X = x*sign(aside)*C+z*S, rim = 14.*pow(C,1.86)+12.8*S*S-.3*smoothstep(.6,.75,S)+.45*smoothstep(.78,.84,S)*(1.-smoothstep(.9,.915,S)), bridge = 12.9*S+2.4*(1.-smoothstep(.5,.72,S)), slim = smoothstep(.5,.66,s*aside), side = smoothstep(.88,.96,-s*aside), few = slim*(1.-smoothstep(2.85,3.95,rim-bridge));   // few: hardly any room left, the iris fills the far eye
  d = mix(d,rim-bridge<1.3 ? 99. : (X-bridge)/(rim-mix(.85,.5,few)-bridge)*7.-3.2,slim); d = mix(d,(11.15-X)/.8-3.3,side);
  float sg = aside<0. ? -1. : 1., mx = mix(x,(X-(13.-1.2*smoothstep(.4,.8,S))*S)*sg/mix(1.,.6,S),smoothstep(.25,.45,S));   // mx: across the mouth, laid out as the viewer sees it once she is turned, so its line never breaks
  float px = ss*length(vec2(dFdx(R.y),dFdy(R.y))), room = (rim-bridge)/px;   // one finished pixel, and how many of them the far eye has
  float ym = y-1.4, yn = y-.9;                                                                                      // mouth and nose sit lower than the first drawing had them
  float fury = mood==5. ? 1. : mood==0. ? .4 : 0., wide = mood==2. ? .45 : 0., hard = mood==0.||mood==5. ? 1. : mood==1. ? .6 : mood==3. ? .5 : 0.;   // hard: calm and fierce, a heavy, nearly flat lid that falls to the nose
  float top = (-3.1-wide+.1*pow(max(0.,-d-1.),2.)+.085*(d+.3)*(d+.3)-.1*d+(mood==3. ? .2*d+.3 : 0.)+fury*(1.-.33*d)+(mood==0. ? .35 : mood==1. ? .3 : 0.)+lid*2.1)*open+1.4*blink-.05*d*d*blink, low = 3.4-(mood==1. ? .55 : 0.)+wide*.4-.13*d*d-.06*d, thick = 1.05+.13*max(0.,d)-.6*wide;
  if (hard>0.) {top = (-1.25-(mood==1. ? .6 : mood==3. ? .75 : 0.)+.045*d*d-(mood==3. ? -.16 : .17)*d+fury*(.3-.1*d)+lid*.8)*open+1.4*blink-.05*d*d*blink; low -= .3; thick = 1.15+.1*max(0.,d);}
  if (mood==4.) top = mix(top,-.75+.03*d*d,.8*open);                                                               // sleepy: the lid hangs low and nearly flat
  top = mix(top,(-2.9-wide+.02*(d+3.)+.024*(d+3.)*(d+3.)+(mood==3. ? .15*d : 0.)+fury*(.45-.2*d)+lid*1.7+hard*(1.1-.08*d))*open+1.4*blink,side); low = mix(low,2.8-.12*(d+3.)-.03*(d+3.)*(d+3.),side); thick = mix(thick,1.1-.1*d,side);
  float ix = s*(d+.7*side)+s*(.25-.5*few)-gaze.x*(1.-few), iy = e+.1-gaze.y, rx = mix((mood==2. ? 1.75 : 2.35)-.15*side,3.3,few), q = pow(ix/rx,2.)+pow((iy-.15)/(mood==2. ? 2.9 : 3.5),2.);
  /* brows: thick inside, thin outside */
  float slope = mood==3. ? .26 : mood==4. ? .06 : mood==2. ? 0. : -.1-.28*fury, by = y-(41.-1.*wide+(mood==3. ? -.25 : mood==4. ? .5 : 0.)+.35*fury-(mood==0.&&s>0. ? .5 : 0.)-.25*side+slope*(1.-.8*side)*d+.05*(1.-slim)*d*d+hard*.7);
  float front = (1.-slim)*(1.-side); /* seen from the front: thin and short, one clear row above the lash */ if (front>0.&&mood!=4.) by = mix(by,y-(mood==2. ? 40.7 : mood==3. ? 40.95+.3*d : mood==1. ? 40.2-.06*d+.07*d*d : hard>0. ? 42.05-(.34+.1*fury)*d-(mood==0.&&s>0. ? .45 : 0.) : 40.55-.2*d),front);
  if (d>-2.9-2.6*few+(.5+.3*(1.-fury))*front&&d<3.+(hard>0. ? .6 : -.8)*front&&mood!=2.&&abs(by)<(mood==2.||mood==3. ? .27 : hard>0. ? .52-.07*max(0.,d+.5)*(1.-few) : mix(.36-.03*d*(1.-few),.27,front))) {mat = LASH;}
  else if (d>-3.3-1.1*side&&d<4.3&&e>top-thick*smoothstep(-3.6-1.6*side,-1.8-1.6*side,d)&&e<top+.12 || slim>.5&&few<.5&&d>2.7&&d<3.7&&e>top&&e<top+.7 || slim<.5&&d>3.1&&d<5.3+hard*.5&&abs(e-top-.1+(.5+.12*hard)*(d-3.1)*open)<.75+.2*hard-(.3-.08*hard)*(d-3.1)) {mat = LASH;}                  // lash with a wing at the outer corner
  else if (open>.4&&e>top&&e<low&&d>-3.2+side*.05*e*e&&d<4.-1.3*slim*(1.-few)){
    /* one tall light; a black ring all round; dark above with a few upright rays, pink below with a thin light arc */
    if (slim>.5&&(X<bridge+px||few>.3&&e>low-px)) {mat = LASH;}
    else if (few>.3&&room>2.3&&lid<.6&&X<bridge+2.*px&&iy>-2.6&&iy<-.6-(room<5. ? .3 : 0.)) {mat = SHINE; t = 1.;}   // turned far: one column of light
    else if (lid<.6&&(slim<.5||rim-bridge>2.)&&(few<.5 ? abs(ix+(mood==2. ? .7 : .8))<(mood==2. ? .32 : .55)&&abs(iy+1.45-1.15*hard)<(mood==2. ? .8 : 1.15-.3*hard) : length(vec2((ix+.95)/.62,(iy+1.35)/1.15))<1.&&q<.45)) {mat = SHINE; t = 1.;}
    else if (q>.6-.27*few&&q<1. || few>.3&&room>3.3&&X>rim-1.35*px-.1) {mat = LASH;}   // turned far: the ring is closed by hand on both sides, before the light on the nose side
    else if (q<1.){mat = IRIS; t = length(vec2(ix/.6,(iy+.5-.6*hard)/1.3))<1. ? 0. : iy<.35 ? (iy>-1.&&abs(abs(ix)-.95)<.24 ? .5 : .25) : iy<.95 ? .5 : .75; if (abs(iy-1.35+.15*ix*ix)<.27) t = 1.; if (fury>0.&&iy>-.6&&t>.2&&t<.6) t = min(1.,t+.25); if (few>.3&&t<.5) t = .5;}
    else if (few<.3&&(side<.5||mood==2.||d>-.7||e<1.)) {mat = WHITE; t = e<top+1. ? 0. : 1.;} }
  else if (open>.4&&front>.5&&mood==1.&&e>=low&&e<low+.6&&abs(ix)<1.5) {mat = LASH;}   // smile: the lifted lower lid closes the ring
  else if (open>.4&&front<.5&&(front>.5 ? abs(e-(mood==1. ? 2.3 : 2.75)-wide*.4+.35*(d-1.9))<.3 : slim<.5&&e>low-.1&&e<low+.5)&&d>1.9-4.2*side&&d<3.6) {mat = LASH;}
  else if (open>.4&&e>=low&&e<low+.5&&d>-1.8&&d<3.4&&side<.5&&few<.5) t = .2;   // the lower lid
  else if (open>.4&&abs(e-top+thick+.75)<.27&&d>-1.6&&d<3.6&&mood!=2.) t = .4;                                                                                          // fold of the lid
  else if (sing>1.5){ vec2 m = vec2(x/3.1,(ym-53.6)/1.9); if (dot(m,m)<1. && m.y>-.55){mat = LIP; t = m.y>.25 ? 1. : .5;} }
  else if (mood==2.){ vec2 m = vec2((side>.5 ? max(0.,12.6-X) : x)/3.,(ym-53.5)/1.35); float r = pow(abs(m.x),3.)+m.y*m.y; if (r<1.){ if (m.y>.15+.5*m.x*m.x) {mat = PIN; t = 1.;} else {mat = LIP; t = .5;} } }   // startled: wide and flat, with the tongue
  else if (sing>.5){ if (length(vec2(x/1.7,(ym-53.5)/.95))<1.){mat = LIP; t = .5;} }
  else if (mood==4.){ float k = side>.5 ? max(0.,12.4-X) : mx; if (abs(k)<2.3&&abs(ym-53.5-.05*k*k)<.27) {mat = LASH;} else if (abs(k)<1.3&&ym>53.5&&ym<54.5-.2*k*k) {mat = PIN; t = 1.;} }                             // slack, the corners hang
  else if (mood==1.){ /* a laugh: wide, corners up, deep and round below, filled by the tongue */
    float k = side>.5 ? clamp((12.7-X)/3.1,0.,2.) : (x+.1)/2.4, a = abs(k), up = side>.5 ? 53.3-1.2*k : 53.05-.6*k*k, dn = side>.5 ? 55.3-3.1*pow(k,1.5) : 52.5+1.9*pow(max(0.,1.-pow(a,2.5)),.62), tu = side>.5 ? 54.1-.4*k : 53.95+.4*k*k;
    if (a<1.&&ym>up-.3&&ym<dn){mat = LIP; t = .5; if (ym>tu&&ym<dn-.3&&a<.8) {mat = PIN; t = 1.;}}
    else if (side<.5&&a>=1.&&a<1.24&&abs(ym-52.15)<.35) mat = LASH; }
  else if (mood==5.&&side<.5){ /* fierce from the front: a shut smirk, one unbroken line with one corner up, the lower lip below */
    float k = (mx+.1)/3.9, up = 53.7-.7*k-1.15*max(0.,k)*max(0.,k); if (abs(k)<1.&&abs(ym-up)<.36+.16*max(0.,k)) {mat = LASH;} else if (abs(k+.05)<.4&&ym>up+.4&&ym<up+1.35) {mat = PIN; t = k>.2 ? 0. : 1.;} }
  else if (mood==1.||mood==5.){ float k = (x+.1)/(mood==1. ? 3. : 3.6), lift = fury*.95*k*mix(1.,sign(aside),smoothstep(.25,.5,S)), up = (mood==1. ? 52.5 : 52.9)-lift-.35*k*k, dn = 53.1-lift+(mood==1. ? 2.3 : 2.1)*(1.-k*k); if (side>.5) {k = clamp((12.4-X)/(mood==5. ? 3.7 : 3.2),-.9,2.); up = mood==5. ? 53.5-1.05*k : 52.7-.8*k; dn = mood==5. ? 54.5-1.9*k : 54.6-2.3*k;}
    if (side>.5&&mood==5.) {k = 12.6-X; up = 53.9-.2*k-.09*max(0.,k)*max(0.,k); if (k<4.2&&abs(ym-up)<.36) {mat = LASH;} else if (k<2.2&&ym>up&&ym<up+1.3-.3*k) {mat = PIN; t = 1.;}}
    else if (side>.5&&mood==5.&&k<.7&&ym>=dn&&ym<dn+.5) {mat = PIN; t = 1.;}   // from the side: lower lip
    /* fierce from the front: the tongue, and the lower lip under the mouth */
    else if (abs(k)<1.&&ym>up-.25&&ym<dn&&(S<.6||side>.5||X<bridge+1.1)){mat = LIP; t = .5; if (side<.5&&ym>dn-1.05&&ym<dn-.2&&k>-.62&&k<.4) mat = PIN;}
    else if (side<.5&&S<.6&&k>-.55&&k<.5&&ym>=dn&&ym<dn+.5) {mat = PIN; t = 1.;}
    else if (side<.5&&(fury<.5||k>0.)&&abs(k)>=1.&&abs(k)<1.2&&(S<.6||X<bridge)&&abs(ym-52.4-.25*fury+lift+(2.-1.6*fury)*(abs(k)-1.))<.3) mat = LASH; }
  else if (mood==0.&&side<.5){ /* calm: a thin dark line rising to one side, the pink lower lip under it, narrower than the line */
    float k = mx+.2, my = 54.05-.05*k-(.24*max(0.,k)+.13*max(0.,k)*max(0.,k))*(1.-.5*smoothstep(.3,.65,S)), w = 1.45*(1.-pow(abs(k+.1)/2.3,2.)); if (k>-2.9&&k<3.5&&abs(ym-my)<.28+.1*max(0.,k)) {mat = LASH;} else if (abs(k+.1)<1.45&&ym>my+.35&&ym<my+.5+.6*w) {mat = PIN; t = k>.7 ? 0. : 1.;} }
  else if (mood==0.){ /* the same from the side: the line falls towards the lips */
    float k = 12.2-X; if (k<2.7&&abs(ym-53.7+.16*k)<.27) {mat = LASH;} else if (k<2.6&&ym>53.7-.16*k&&ym<54.9-.42*k) {mat = PIN; t = 1.;} }
  else { float my = mood==3. ? 53.2+.13*x*x : 53.6+.09*x*x*(x>0. ? -1.9 : -.1)+.05*x; if (side>.5) my = 53.6+(mood==3. ? .25 : -.22)*max(0.,11.8-X); if ((side>.5 ? X>9.8 : a0<2.9+(mood==0.&&x>0. ? .4 : 0.))&&abs(ym-my)<.4){mat = LIP; t = side>.5||a0<1.9||mood==0.&&x<0. ? .5 : 0.;} else if (abs(x)<1.3&&abs(ym-55.6)<.3) t = .8; }  // half a smile: one corner is up
  if (mat==SKIN){ /* nose: one short stroke, drawn; the light on its shape only counts when she is turned */
    if (t!=.2&&t!=.4){float yy = y-49.; /* planes, painted on the face: light from her upper right. A hard shadow from the temple, in under the cheekbone and down to the chin; lit: cheekbone, ridge of the nose, chin */
      float edge = yy<0. ? 9.9+.06*yy*yy : yy<1.4 ? 9.9 : 9.9-1.5*(yy-1.4)+.085*(yy-1.4)*(yy-1.4), dark = x-edge-3.2*smoothstep(.35,.7,-aside);
      t = .8; if (dark>0.) t = .6; if (dark>1.3+9.*smoothstep(.35,.7,-aside)) t = .42; if (x<0.&&a0>12.3-.42*max(0.,yy)) t = .6;
      if (mood!=1.&&side<.5&&length(vec2((x+7.9)/2.1,(yy-1.7+.5*(x+7.9))/.95))<1.||length(vec2((x+.9)/2.1,(y-58.7)/.95))<1.||abs(x+.25)<.62&&y>46.&&y<50.4) t = 1.;
      if (x>.7&&x<2.9-.3*abs(y-46.)&&y>lock&&y<49.6) t = .6; if (S<.6&&y>51.5&&y<52.2&&x>-.3&&x<1.7) t = .42;                                       // the shaded side of the nose, up into the corner of the eye
      if (mood!=2.&&mood!=1.&&abs(mx)<1.7&&abs(ym-56.)<.42) t = .6;                            // under the lower lip
      if (y<lock+3.3) t = min(t,.6); if (y<lock+2.5) t = .42; }
    if (s*aside<-.3&&y>51.5&&z<jaw+1.4*(1.-smoothstep(.8,.95,S))) t = .42;
    if (S>.3&&S<.95) {float jl = under(12.*S-1.6-X); if (y>jl) t = .42; else if (y>jl-1.1) t = min(t,.6);}   // turned: a full, curved jaw with a soft edge, down to a small chin
    if (side>.5) {float ck = z+.55*(y-47.); /* from the side: a half tone under the cheekbone and along the jaw, a shadow under nose and lower lip, so the head is round */
      if (z<jaw+3.2+.2*(y-50.)&&y>49.5) t = min(t,.6); if (z<jaw+1.2&&y>51.) t = .42; if (length(vec2((z-7.6)/1.9,(y-50.1-.45*(z-7.6))/.9))<1.||X>12.2+.5*(y-46.5)&&y>46.5&&y<50.2) t = 1.; if (y>52.6&&y<60.5&&ck<8.2-.12*pow(y-55.5,2.)&&ck>3.) t = min(t,.6); if (y>51.35&&y<52.6&&X>12.6) t = min(t,.6); if (y>57.&&y<57.9&&X>11.1) t = min(t,.6); if (y>49.9&&y<50.9&&X>13.4&&X<13.95) t = .42;}
    if (tilt>.02) {float under_ = z-jaw-1.-16.*tilt; if (y>50.5&&under_<0.) t = .42; else if (y>50.5&&under_<1.1) t = min(t,.6);}   // tilt: how far she looks up; then the underside of the jaw shows, in shadow, and the face keeps its point
    float nk = x*sg*C+z*S-13.*S-mix(.4*sg,-.4,smoothstep(.2,.7,S))*C; if (S<.93&&abs(yn-50.)<.95&&abs(nk)<.27) {mat = BLUSH; t = 0.;} else if (S<.93&&abs(yn-50.5)<.4&&abs(nk+.5*(S>.25 ? 1. : sg))<.25) t = .42;   // laid out as the viewer sees it, so it stays one stroke at every angle
    if (mood==1.&&length(vec2((a0-8.1)/1.9,(y-50.9)/.85))<1.){mat = BLUSH; t = .5;} else if (y>59.2+.03*x*x) t = min(t,.6);
    if (mood==3.&&s*(aside>.2 ? -1. : 1.)>0.){ float h = e-4.75, q = length(vec2((d-1.2)/(h<0. ? .8*(1.+h/1.3) : .8),h/(h<0. ? 1.3 : .75))); if (h>-1.3&&q<1.) {mat = SHINE; t = d<1.2&&h<.2&&h>-.6 ? 1. : h>.15||d>1.6 ? 0. : .5;} } } }
} else if (kind==${KIND.ear}){ mat = SKIN; t = abs(z+4.6-.12*(y-46.8)*(y-46.8))<.36&&abs(y-46.8)<2.||abs(aside)<.4 ? .42 : 1.;   // light rim, dark hollow
} else if (kind==${KIND.gold}){ mat = GOLD; t = soft(l,.25,1.);
} else if (kind==${KIND.chain}){ if (fract(v*9.)>.72) discard; mat = GOLD; t = soft(l,.35,1.);
} else if (kind==${KIND.ring}){ mat = GOLD; t = soft(l,.05,.8)-.22+.62*pow(abs(cos(radians(v*360.-222.))),5.)+.2*step(.86,fract(v*24.))*step(0.,-n.y*sign(cos(radians(v*360.))));
} else if (kind==${KIND.bow}){ t = cloth(l);
} else if (kind==${KIND.hair}){ vec2 f = fringe(u+sign(u)*7.*smoothstep(26.,56.,abs(u))*smoothstep(.3,.65,-sign(u)*aside)); if (u*aside<0.&&abs(u)>40.) f.x = max(f.x,fringe(u).x);   // turned, the near side lock comes forward over the empty cheek
     if (u*aside>0.&&abs(u)>(abs(aside)>.4 ? 24. : 46.)) f.x = min(f.x,mix(60.,40.4,smoothstep(.25,.6,abs(aside)))); if (y>=f.x) discard; mat = HAIR; if (back) t = .1; else {
    /* one large light patch, calm sides, few dark lines that grow from the edge upwards */
    float a = abs(u), k = f.x-y; t = a<46. ? .84 : a<64. ? .67 : .5; if (k<15.-7.*abs(f.y)&&f.y>.12) t -= .17; if (k<9.&&f.y>.6) t -= .17; if (k<1.1) t = min(t,.5);   // each lock has a shaded right half, darker towards its edge
     if (l<-.15) t -= .16; if (z<-2.) t -= .1;
    float arc = y-26.+.0011*u*u, w = mod(u+63.,21.)-10.5; if (a<56.&&arc>-2.-.02*abs(w)&&arc<3.6-.045*w*w) t = 1.;                     // one band of light, a soft arc for each lock
    float g = 9.; g = min(g,k<21. ? abs(u+20.+k*.3) : 9.); g = min(g,k<12. ? abs(u-10.-k*.2) : 9.); g = min(g,k<8. ? abs(u+34.+k*.2) : 9.); g = min(g,k<7. ? abs(u-29.) : 9.); g = min(g,k<24. ? abs(u-44.-k*.2) : 9.); g = min(g,k<18. ? abs(u+43.+k*.25) : 9.); g = min(g,k<26. ? abs(u+61.) : 9.); g = min(g,k<26. ? abs(u-61.) : 9.); if (z>-3.&&g<1.5) t = .34; }
} else if (kind==${KIND.tuft}){ mat = HAIR; t = .95;
} else if (kind==${KIND.hood}){ float c = hood(y); if (z>=c || y>101.+2.6*sin(u*.075+1.)+1.6*sin(u*.031)) discard; if (back) t = y>60.&&abs(mod(u+6.*sin(y*.05),26.)-13.)<(y-60.)*.07 ? .2 : 0.; else {
    t = l>.62-.02*max(0.,y-24.)*step(0.,-z)&&y<58.-14.*strands(u/11.) ? .4 : .2; if (abs(u)>66.&&y>26.){float a = mod(u+180.+7.*sin(y*.06),40.)-20., w = (y-26.)*.21; float q = pleat(a,w); if (q<0.) t = .0; else if (q>0.) t = l>-.1 ? .6 : .4;}   // long folds, wider towards the hem
    if (z>c-1.4&&y<62.) t = l>0. ? .6 : .4; float cy = y-80., w = .5+.5*smoothstep(2.,9.,max(abs(cy)*.72,abs(x)));
    if (z<-4.&&(abs(x)<2.3*w+.6&&cy>-11.&&cy<15. || abs(cy+3.)<2.3*w+.5&&abs(x)<8.6)) {mat = RED; t = l>.0 ? .66 : .34;}                                                       // a red cross on her back, wider at its ends
    if (y>99.2+2.6*sin(u*.075+1.)+1.6*sin(u*.031)) {mat = STEEL; t = l>0. ? .5 : .25;} }
} else if (kind==${KIND.body}){ bool front = z>0.; if (y>147.-1.1*strands(u/14.) || front && abs(abs(x)-13.5)<(y-137.)*.15) discard; if (back) {t = 0.;} else {
    bool skin = front&&y>63.1&&y<71.9-.038*x*x&&abs(x)<11.4; if (front&&!skin&&y>63.4&&y<73.1-.036*x*x&&abs(x)<12.6) {mat = WHITE; t = l>-.1 ? 1. : 0.;} else if (skin){mat = SKIN; t = y<65.2 ? .42 : y<66.2 ? .62 : l<.2 ? .6 : l<.97 ? .8 : 1.; if (y>66.&&abs(abs(x)-2.2-(y-66.)*.9)<.42&&y<69.4) t = .6;}
    else {t = y<63.2 ? .2 : front&&y<84. ? (l>.5 ? .6 : l>.05 ? .4 : .2) : cloth(l); vec2 p = vec2(x,y); float a = abs(x), q = 0.;
      if (front){ float under = 82.6+.05*pow(a-7.,2.); if (y>under&&y<under+3.4&&a<14.) t = .2; if (pow((a-6.+(x<0. ? -1.2 : 1.2))/3.,2.)+pow((y-76.)/1.3,2.)<1.) t = .8;                     // bust: shadow below, light above
        q += fold(p,vec2(-14.,88.),vec2(1.,95.),2.6)+fold(p,vec2(13.,92.),vec2(-1.,100.),2.6)+fold(p,vec2(-15.,100.),vec2(3.,104.),2.4)+fold(p,vec2(17.,106.),vec2(1.,111.),2.8);
vec2 b = vec2(x+.016*(y-108.)*(y-108.)*.5,y), c = vec2(x-.016*(y-108.)*(y-108.)*.5,y);                       // skirt: long curved folds from the hips
        q += fold(b,vec2(-15.,108.),vec2(2.,139.),2.6)+fold(b,vec2(-5.,107.),vec2(9.,130.),2.)+fold(c,vec2(17.,112.),vec2(2.,141.),2.8); if (abs(abs(abs(x)-13.5)-(y-137.)*.15)<.8&&y>137.) q = -1.;
      } else if (y>96.) q = pleat(mod(u+4.*sin(y*.07),34.)-17.,(y-96.)*.24);
      if (q<0.) t = max(t-.22,.2); else if (q>0.) t = min(t+.2,.8); float wrap = x-9.+.0075*(y-106.)*(y-106.); if (front&&y>107.) {if (abs(wrap)<.75) {mat = STEEL; t = l>.2 ? .5 : .25;} else if (wrap>0.&&wrap<3.2) t = .1;} if (y>144.6&&z>1.) {mat = STEEL; t = l>.1 ? .5 : .25;}
    float top = 83.6+(front ? .035*(a-6.)*(a-6.)-1.6*smoothstep(3.,0.,a) : 1.);                                                            // red leather corset from under the bust to the belt: seams, a lit side, steel clasps; straps over the chest
    if (y>top&&y<99.5){mat = WINE; t = l>.55 ? .8 : l>.12 ? .6 : l>-.25 ? .4 : .2; float k = (y-top)/16.; if (y<top+1.3) {mat = BOOT; t = .8;} else if (front){if (abs(a-5.6+1.6*k)<.45) t = .1; if (a<1.5) {mat = BOOT; t = .3; if (abs(mod(y-85.2,3.6)-1.2)<.75) {mat = STEEL; t = x<.2 ? 1. : .6;}}} else if (abs(mod(u+15.,30.)-15.)<2.) t = .1;}
    else if (y<=top&&y>70.){float s = a-9.2-.16*(y-76.); if (abs(s)<1.25) {mat = BOOT; t = s*sign(x)<-.3 ? .85 : .5; if (front&&abs(y-74.6)<1.5) {mat = STEEL; t = abs(y-74.6)<.6&&abs(s)<.6 ? .1 : .8;}}}
    float b1 = y-99.-.10*x, b2 = y-107.+.26*x; bool hole = false; if (abs(b2)<1.9) {mat = BOOT; t = b2<-.9 ? .8 : .5; if (front&&abs(mod(x+2.,5.)-2.5)<.7&&abs(b2)<.7) {mat = STEEL; t = .75;}} if (abs(b1)<2.5) {mat = BOOT; t = b1<-1.3 ? .8 : .5;}
    if (front&&abs(x+1.)<3.4&&abs(b1)<3.2) {if (abs(x+1.)>2.1||abs(b1)>1.9) {mat = STEEL; t = b1<0. ? 1. : .6;} else {mat = BOOT; t = .1;}}
    if (front&&(abs(x)<.6&&y>73.4&&y<78.6||abs(x)<1.7&&y>74.8&&y<76.1)){mat = GOLD; t = .8;} } }
} else if (kind==${KIND.sleeve}){ if (back) {t = .0; if (v>.6) {float k = abs(mod(u+20.*v,52.)-26.); if (v>.955) {mat = STEEL; t = .5;} else {mat = RED; t = v<.83+.03*sin(radians(u*3.)) || k<9. ? .1 : .4;}}} else { t = cloth(l); float k = max(0.,v-.5);                                                    // folds fan out from the elbow to the cuff
    float q = pleat(mod(u+k*110.+seed*20.,72.)-36.,k*46.); if (v<.5&&v>.12) q = pleat(mod(u+v*300.,120.)-60.,13.*sin((v-.12)*8.2)); if (abs(v-.5-.035*sin(radians(u*2.+40.)))<.014) q = -1.;
    if (q<0.) t = max(t-.22,.2); else if (q>0.) t = min(t+.2,.8); if (v>.95) {mat = STEEL; t = l>.1 ? .5 : .25;} else if (v>.9) t = .2;
    if (abs(v-.5)<.034) {mat = BOOT; t = v<.482 ? (l>.1 ? .8 : .6) : .3;} else if (v>.534&&v<.56) t = .1; }   // a leather strap under the elbow
} else if (kind==${KIND.arm} || kind==${KIND.hand}){ mat = SKIN; t = l<-.2 ? .42 : l<.15 ? .62 : l<.86 ? .8 : 1.;
  if (kind==${KIND.hand}&&(abs(seed)<.5||abs(seed)<4.5&&v<.34||abs(seed)>4.5&&v<.4)) {mat = BOOT; t = l>.35 ? .6 : l>-.2 ? .4 : .2;}
  if (kind==${KIND.hand}&&abs(seed)>.5&&abs(seed)<4.5&&v>.2&&abs(n.z)<.88){float c = cos(radians(u))*sign(seed); if (c<-.45&&abs(seed)<3.5||c>.45&&abs(seed)>1.5) t = .1;}                                  // the line between two fingers
} else if (kind==${KIND.panel}){ float a = cos(radians(u)), f = -sin(radians(u)); t = f<-.1 ? 0. : l>.15 ? .3 : .2;                      // a side of the veil: long folds that open towards the hem
  if (f>-.1&&v>.3){float q = a-.1+.1*sin(v*4.+seed), w = .16*(v-.3); if (abs(q-.4)<w||abs(q+.35)<w) t = 0.; else if (abs(q-.4-w*1.5)<w*.5||abs(q+.35-w*1.5)<w*.5) t = .4;} if (abs(a)>.86&&f>-.5) t = .8; if (v>.965) {mat = STEEL; t = .35;}
} else if (kind==${KIND.tail}){ mat = HAIR; float a = cos(radians(u)), k = seed*7.3;                                                 // seed is the tone of the lock, the same in both tails
  t = seed; if (l<-.25) t -= .17; if (v<.07) t -= .34; else if (v<.12) t -= .17;
  if (seed>.6&&v>.16&&v<.66&&abs(a+.25-.3*sin(v*6.+k))<.5*sin((v-.16)*6.28)) t = .97;                                                 // one light, closed at both ends
  if (a>1.05-.45*smoothstep(.1,.45,v)+.12*sin(v*4.+k)) t -= .17; if (seed>.6&&abs(a+.62-.15*sin(v*5.+k))<.07*smoothstep(.22,.4,v)*smoothstep(.95,.7,v)) t -= .34; if (seed>.6&&a>1.1-.24*smoothstep(.2,.5,v)) t -= .17;                                                                             // the shaded edge of the blade, so each lock stands clear of the next
  if (abs(a-.2+.25*sin(v*5.+k))<.085*smoothstep(.16,.36,v)*smoothstep(.95,.7,v)) t -= .34;                                             // one parting that runs toward the tip
} else if (kind==${KIND.tights}){ mat = TIGHTS; float a = cos(radians(u)), f = -sin(radians(u)), k = v-.5;                                      // a: across the leg, f: 1 on its front; the knee is at v = .5
  t = l>-.12 ? .6 : l>-.6 ? .4 : .2;
  if (v<.47&&abs(a+.42-.5*(v-.4))<.15*smoothstep(.485,.38,v)*smoothstep(.2,.34,v)||k>.045&&abs(a+.36+.5*(k-.1))<.2*smoothstep(.045,.11,k)*smoothstep(.36,.2,k)) t = f>-.2 ? .8 : t; if (f<-.2&&k>.04&&abs(a-.4+.6*(k-.1))<.17*smoothstep(.045,.11,k)*smoothstep(.32,.17,k)) t = .8;   // one long light, broken at the knee
  if (f>.1&&k>.02&&k<.05&&abs(k-.036+.05*abs(a+.1))<.006&&a>-.55&&a<.45) t = .4;                                                                        // the knee: one short soft line under the cap
  if (f<-.4&&abs(k-.12*a)<.007&&abs(a)<.5) t = .2;                                                                                        // crease behind it
  if (v<.2) t = max(.2,t-.2); else if (v>.262&&v<.296||v>.33&&v<.352) {mat = BOOT; t = l>.1 ? .4 : .2; if (f>.3&&v<.3&&abs(a)<.26) {mat = STEEL; t = abs(a)<.12 ? .1 : .8;}}                                                         // in the shade of the skirt; the band round the thigh
} else if (kind==${KIND.foot}){ mat = BOOT; float a = abs(x); if (back) t = .15; else {                                                    // black boot: shaft with straps and laces, clear toe
  t = l>.35 ? .6 : l>-.15 ? .4 : .2; if (z>7.&&x>2.2+.3*(z-12.)) t = .2;
  if (y<-9.&&z<1.&&abs(x+3.6)<.9) t = .6;                                                                                                // the calf: one long soft light
  if (z<-2.&&y<-3.&&abs(x)<.55) t = .0; else if (z<-2.&&y<-3.&&x<0.&&x>-1.5) t = .6;                                                      // the seam down the back
  float q = y+1.2-.3*z, r = y+24.-.12*z;                                                                                                   // two broad straps: under the calf and over the instep
  if (abs(r)<2.2||abs(q)<2.1&&y<4.5) {float e = abs(r)<2.2 ? r/2.2 : q/2.1; t = e>.62 ? .0 : l>-.1 ? .6 : .4; if (e<-.5&&l>.1) t = .8; if (a>3.4&&abs(z-1.)<1.9) {mat = STEEL; t = abs(z-1.)<.7&&abs(e)<.35 ? .0 : .6;}}
  float w = 4.3-.07*(y+34.); if (y<-8.&&z>1.&&a<w-max(0.,y+14.)*.45) {mat = STEEL; float in_ = w-max(0.,y+14.)*.45-a; t = in_<.8 ? .5 : x<-.2 ? .38 : .12; if (abs(x+.1)<.5) t = .7; if (abs(y+21.)<.5) t = .0;}   // the shin plate: a ridge, a lit and a dark side
  if (z>10.6&&y>.6) {mat = STEEL; t = x<-.5&&y<4. ? .7 : l>.1 ? .45 : .2;}                                                                // steel toe
  if (v<.05) {mat = BOOT; t = l>-.2 ? .8 : .6;} else if (v<.08) t = .0; if (y>5.3) {mat = BOOT; t = .0;} if (seed>1.02-v) t = max(0.,t-.2); }   // seed 0 to 1: the shadow of the near boot climbs up the far one
} else if (kind==${KIND.sole}){ mat = BOOT; t = l>.1&&!back ? .6 : .4; if (seed>1.5){ t = l>-.1 ? .6 : .4; if (v<.13) t = 0.; } else if (z<6.) t = .2; if (mod(seed,2.)>.5) t = max(0.,t-.2);     // seed from 2: the heel
} else if (kind==${KIND.coat}){ float hem = .9+.1*abs(fract(u*2.)*2.-1.)-.16*smoothstep(.25,.0,u); if (v>hem) discard;                                    // the long split skirt: u from its front edge to the middle of the back
  if (back) {if (v<.2) discard; mat = RED; float k = abs(fract(u*2.6+.15+.12*v)-.5), w = .05+.13*v; t = v<.5 ? .2 : k<w ? .2 : k>.5-.07*v ? .8 : .5; if (v>hem-.035) {mat = STEEL; t = .25;}} else {t = l>.25 ? .6 : l>-.2 ? .4 : .2; float w = .04+.15*v; if (abs(u-.3-.05*v)<w*.5||abs(u-.66-.04*v)<w*.55) t = .2; else if (abs(u-.42-.09*v)<.02+.02*v) t = .8; if (v>hem-.035||u<.035) {mat = STEEL; t = l>0. ? .5 : .25;}
    float e = (u-.93)*seed*(30.+30.*v), k = abs(fract(v*9.)-.5)*4.-1.; if (v<.62&&abs(e)<3.4) {t = .1; if (abs(e)>2.4) {mat = BOOT; t = .8;} else if (abs(e-2.2*k)<.7) {mat = RED; t = .6;}}}   // red lacing down the middle of the back
} else if (kind==${KIND.pin}){ mat = RED; t = l>.2 ? .72 : .4;
}
`;

/* The shapes were measured on the first avatar, whose body is too long. squash moves everything below the neck up; the paint keeps the old heights */
/* The head is drawn at its first size and made smaller; the legs are longer by LIFT: 5.5 heads tall, as in the videos */
const HEAD_SIZE = .84, LIFT = 8;
/* The top of the head is lower than it was measured: everything above the brows moves down, so the eyes sit near 60% of the head. The paint keeps the old heights */
const CROWN = .85, crown = y => y<42 ? 42-(42-y)*CROWN : y;
const lowered = s => {for (let k=1;k<s.data.length;k+=11) s.data[k] = crown(s.data[k]); return s};
const squash = y => y>60 ? 60+(y-60)*.85 : y;
function makeCharacter(){
  const coat = [-1,1].map(s => ({s,cloth:null})), pins = [], PIN_AT = Mat.mul(Mat.move(-9.4,crown(27.6),13.4),Mat.mul(Mat.yaw(-34),Mat.roll(-14)));
  const parts = [], onHead = [], put = (s, head) => {parts.push(s); if (head) onHead.push(s); return s};
  const still = new Shape(8,9,KIND.tuft); tube(still,along([[2.6,16,5],[3.6,12.8,5.4],[6,10.2,5.6]].map(([a,b,c]) => [a,b+crown(16)-16,c]),8),along([[1.1],[1.2],[.2]],8).map(q => q[0]),[1,0,0]); still.fixed = true;
  put(lowered(loft(KIND.face,HEAD,{n:84,m:61,push:p => {const [x,y,z] = p; if (z>0) p[2] += profile(y)*exp(-((x/(y<52.2 ? 1.4 : 2.8))**2))-.7*exp(-(((abs(x)-6)/3)**2)-((y-43)/3)**2)}})),1);
  put(lowered(loft(KIND.hair,HAIR,{n:36,m:91})),1); put(still,1);
  for (const s of [-1,1]){put(ball(KIND.ear,[s*13.9,47.2,-4.9],[1.2,3.4,2.1]),1); put(ball(KIND.bow,[s*18.6,crown(23.6),-7.2],[3.1,6.2,6.2]),1)}
  for (const [a,b] of [[[-2.5,-1],[2.5,-1]],[[0,-3.3],[0,4.2]]]){const o = put(new Shape(6,7,KIND.pin),1); tube(o,along([[a[0],a[1],0],[b[0],b[1],0]],6).map(p => Mat.at(PIN_AT,p)),[.85,.85,.85,.85,.85,.85],[0,0,1]); o.fixed = true; pins.push(o)}   // red cross in the fringe
  const earrings = [-1,1].map(s => [[-1.45,-1.45],[1.45,-1.45],[-1.45,1.45],[1.45,1.45]].map(([a,b]) => put(ball(KIND.gold,[a,4.2+b*1.1,0],[1.65,1.65,1.1]))));
  const hood = put(loft(KIND.hood,HOOD,{n:44,m:65})), body = put(loft(KIND.body,BODY,{n:56,m:73,e:.92}));
  coat.forEach(q => {q.cloth = put(new Shape(20,25,KIND.coat,q.s))});
  const chains = [0,1].map(() => put(new Shape(16,5,KIND.chain)));
  /* Hair tails: a bundle of locks each: [round the head, away from the head, thickness, length, tone]. The last one is a stray strand */
  /* ... and the hook of its end: outward (+) or inward (-), in units. Few big blades of clearly uneven length, dark ones under light ones */
  const BUNDLE = [[.05,0,.62,.76,.5,-3],[-.72,.5,.42,1,.84,7],[.55,-.6,.44,.84,.5,-8],[.82,.42,.4,.86,.84,3],[-.85,-.3,.42,.9,.67,-8],[-.05,-.95,.4,.7,.34,-8],[.05,.95,.4,.93,.84,5],[-.35,1.05,.32,.7,.67,5],[.5,-1.1,.2,.88,.5,-11]];
  const TONE = BUNDLE.map(b => b[4]), tails = [-1,1].map(s => ({s,nodes:null,locks:BUNDLE.map((b,i) => put(new Shape(30,13,KIND.tail,TONE[i])))}));
  /* Hand: x across the palm, y to the fingertips, z out of the palm. Fingers: index, middle, ring, little, then the thumb */
  const palmShape = () => {const s = tube(new Shape(12,13,KIND.hand),along([[0,-1,0],[0,1,0],[0,3.4,0],[0,5.6,0],[0,7.2,0]],12),along([[1.7],[2],[3],[3.5],[2.9]],12).map(q => q[0]),[1,0,0],along([[1.5],[1.5],[1.5],[1.2],[.7]],12).map(q => q[0])); s.fixed = true; return s};
  const FINGERS = [[2.7,6,6.9],[.95,6.5,7.9],[-.85,6.3,7.3],[-2.55,5.5,5.7]];
  /* spread: fan, curl: bend of the joints, grip: 1 puts the thumb back, as on a hip */
  const fingerLine = (j, s, o, c, g) => {
    if (j===4) return [[1.2,.8,.2],[lerp(3+.5*o,3.4,g),lerp(3.4,2.4,g),.5],[lerp(3.7+1.9*o,4.7,g),lerp(6.2,4,g),.9+c*.6],[lerp(3.9+2.7*o,5.5,g),lerp(8.8,5.4,g),1+c*1.8]].map(p => [p[0]*s,p[1],p[2]]);
    const [x,y,len] = FINGERS[j], fan = (1.4-j)*.21*o, out = [[x*.85,y-1.6,0],[x,y,0]]; let p = out[1], a = 0; [[.46,.75],[.3,1.15],[.24,.8]].forEach(([l,b]) => {a += b*c*(1+.13*(j-1)); const q = l*len; p = [p[0]+sin(fan)*cos(min(a,1.5))*q,p[1]+cos(fan)*cos(a)*q,p[2]+sin(a)*q]; out.push(p)}); return out.map(p => [p[0]*s,p[1],p[2]])};
  const FINGER_R = along([[1],[1],[1],[.95],[.62]],12).map(q => q[0]), THUMB_R = along([[1.3],[1.25],[1],[.45]],12).map(q => q[0]);
  const panels = [-1,1].map(s => ({s,p:put(new Shape(16,13,KIND.panel,s+1))})), HAND = 1.18;
  const arms = [-1,1].map(s => ({s,sleeve:put(new Shape(20,17,KIND.sleeve,s>0 ? 1 : 0)),fore:put(new Shape(8,11,KIND.arm)),fingers:Array.from({length:5},(_,j) => put(new Shape(12,9,KIND.hand,s*(j+1)))),palm:put(palmShape()),cuff:null}));
  /* The boot, in the space of the foot: y down, z to the toe, the floor at FLOOR. rows: [y, half width, front, back], one ring for each. lean: heel higher than toe */
  const FLOOR = 11.6, TILT = .27, lean = (y,z) => -4.2*(1-step(z,-2,9))*step(y,-5,6.4);
  const rings = (kind,rows,m,e,push,seed) => {const s = new Shape(rows.length,m,kind,seed); s.rest = []; s.mid = rows.map(([y,,a,b]) => [0,y,(a-b)/2]); rows.forEach(([y,w,a,b],i) => {for (let j=0;j<m;j++){const th = -PI+2*PI*j/(m-1), p = push(ringPoint(w,a,b,y,th,e),th); s.rest.push(p); s.set(i,j,p,p,th/rad,i/(rows.length-1))}}); return s};
  const narrow = p => {p[0] *= (.8+.16*step(p[2],-4,6))*(1-.16*step(p[2],9,18)); return p};
  const boot = () => rings(KIND.foot,along([[-34,7.9,7.4,9],[-33.2,8,7.5,9.2],[-26,7.5,6.9,9.3],[-18,6,5.9,7.2],[-10,4.3,5.1,4.6],[-4,4.7,6.6,5],[-.8,5.7,10,6.2],[1.6,6.1,13.6,6.6],[3.2,6.5,16.2,6.8],[4.8,6.6,17.4,6.8],[6,6.6,17.5,6.6]],34),41,.8,p => {const y = p[1]; narrow(p); p[1] += lean(y,p[2])-step(y,-18,-33)*(p[2]>0 ? 4*(1-min(1,abs(p[0])/6.5)) : -1.2); return p});   // the top rises to a point in front
  const platform = () => rings(KIND.sole,[[5.2,6.9,18.3,-.2],[5.7,7.2,18.7,-1.6],[8.4,7.1,18.7,-3.2],[10.8,6.7,18.2,-4.6],[FLOOR,6.4,17.7,-5],[FLOOR,.05,8,-7.9]],25,.72,p => {if (p[1]<7.5) p[1] += lean(6.4,p[2]); return narrow(p)});
  const heel = () => rings(KIND.sole,[[1.4,5.3,2,7.2],[4.2,4.9,.2,7.2],[7.5,4.5,-.4,7],[11.2,4.4,-.4,7],[FLOOR,4.3,-.5,6.9],[FLOOR,.05,-3.6,3.7]],17,.6,p => p,2);
  const legs = [-1,1].map(s => ({s,tights:put(new Shape(37,21,KIND.tights)),foot:put(boot()),sole:put(platform()),heel:put(heel())}));
  const ring = put(new Shape(97,13,KIND.ring)); {const p = [], R = 86; for (let i=0;i<97;i++){const a = 2*PI*i/96; p.push([R*sin(a),70-R*cos(a),0])} tube(ring,p,p.map(() => 5.6),[0,0,1]); ring.fixed = true}
  /* outlines are drawn between groups, so parts of one thing share a number */
  let g = 0; const group = list => {g++; for (const s of list) s.group = g}; group(coat.map(q => q.cloth)); for (const s of parts) if (!s.group && ![...earrings.flat(),...chains].includes(s) && !arms.some(a => a.fingers.includes(s)||a.palm===s||a.fore===s) && !legs.some(l => l.foot===s||l.sole===s||l.heel===s)) group([s]); earrings.forEach(group); group(pins); group(chains); arms.forEach(a => {group([a.palm,a.fore]); group(a.fingers.slice(0,4)); group([a.fingers[4]])}); legs.forEach(l => {group([l.foot]); group([l.sole,l.heel])});

  /* Two bones with a joint: where the joint is when both ends are given. pole: the side it points to */
  const joint = (a, c, l1, l2, pole) => {const v = V.sub(c,a), d = clamp(V.len(v),abs(l1-l2)+.5,l1+l2-.05), u = V.unit(v), k = (l1*l1+d*d-l2*l2)/(2*d), h = sqrt(max(0,l1*l1-k*k)), p = V.unit(V.sub(pole,V.mul(u,V.dot(pole,u)))); return [V.add(a,V.add(V.mul(u,k),V.mul(p,h))),V.add(a,V.mul(u,d))]};
  /* The leg from hip (row 0) over the knee (row 6) to the ankle (row 12): half width, half depth, forward, outward. Full thigh, narrow above the knee, the cap in front, the calf behind */
  const LEG = [[10,10,0,0],[10,10.2,.5,.3],[9.1,9.6,.7,.4],[7.9,8.3,.6,.3],[6.7,7,.3,.1],[5.9,6.2,.2,0],[5.6,6,.3,0],[5.2,5.6,-.1,0],[5,5.5,-.8,.3],[4.4,5,-1,.2],[3.2,3.6,-.6,.1],[2.6,2.8,0,0],[1.8,1.8,0,0]];
  const UP = 26, FORE = 25.5, THIGH = 52.2, SHIN = 52.2, state = {fall:[0,0],yaw:null,lag:0,lagV:0,skirt:0,skirtV:0}; let bones = {};
  /* Hair at rest, in the space of the head: distance from the middle and height */
  const HANG = [[14.3,31.6,-7],[20,29,-9],[26.9,32.5,-11.5],[33.7,41.4,-15],[40.5,54,-18.5],[47.5,69,-21],[53.5,86,-22.5],[56.5,104,-23],[54,121,-22],[46,136,-20]], THICK = [3,6,8.6,11,13.4,15.6,16.8,16.4,13.6,9];
  const hang = (s,i,H) => Mat.at(H,[s*HANG[i][0],HANG[i][1],HANG[i][2]]);

  /* Places everything for a pose. dt: time since the last call, for hair and cloth; 0 puts them at rest */
  function place(P, dt, t){
    const ground = Mat.mul(Mat.move(P.x,P.y,P.z||0),Mat.yaw(P.yaw)), root = Mat.mul(ground,Mat.move(0,-LIFT,0)), pelvis = Mat.mul(root,Mat.about([0,104,0],Mat.roll(P.hip),Mat.yaw(P.hipYaw))), chest = Mat.mul(pelvis,Mat.about([0,92.3,0],Mat.roll(P.waist),Mat.yaw(P.twist),Mat.pitch(P.bow))), head = Mat.mul(chest,Mat.about([0,60,-2],Mat.yaw(P.head[0]+faceHold(P.yaw+P.twist+P.hipYaw+P.head[0])),Mat.roll(P.head[2]),Mat.pitch(P.head[1]+nodHold(P.head[1]+P.bow)))), skull = Mat.mul(head,Mat.about([0,60,-2],Mat.scale(HEAD_SIZE)));
    const b = P.breath, yaw = P.yaw, hYaw = P.yaw+P.twist+P.hipYaw+P.head[0];
    if (state.yaw===null || !dt){state.yaw = yaw; state.lag = state.skirt = hYaw; state.lagV = state.skirtV = 0; tails.forEach(q => {q.nodes = null}); arms.forEach(a => {a.cuff = null})}
    const turn = yaw-state.yaw, jump = abs(turn)>180 ? round(turn/360)*360 : 0; state.lag += jump; state.skirt += jump; if (jump) tails.forEach(q => q.nodes && q.nodes.forEach(a => {a.a += jump})); state.yaw = yaw; const speed = dt ? clamp(abs(turn-jump)/dt/560) : 0; state.speed = speed;
    for (let q=dt;q>1e-6;q-=1/60){const h = min(q,1/60); state.lagV += ((hYaw*.5+yaw*.5-state.lag)*70-state.lagV*9)*h; state.lag += state.lagV*h; state.skirtV += ((yaw-state.skirt)*150-state.skirtV*14)*h; state.skirt += state.skirtV*h}
    const veilTurn = clamp(state.lag-yaw,-38,38), skirtTurn = clamp(state.skirt-yaw,-16,16);
    for (const s of onHead) s.matrix = skull;
    earrings.forEach((e,i) => {const at = Mat.at(skull,[(i ? 1 : -1)*15,50,4.4]), m = Mat.mul(Mat.mul(Mat.move(...at),Mat.scale(.6)),Mat.mul(Mat.yaw(hYaw),Mat.roll(clamp(veilTurn*.6,-20,20)+2*sin(t*2+i)))); for (const s of e) s.matrix = m});
    legs.forEach((l,i) => {const s = l.s, f = P.foot[i], hip = Mat.at(pelvis,[s*10.4,117,0]), space = f.local ? ground : Mat.id, turn = f.local ? P.yaw : 0, goal = Mat.at(space,f.at), pole = Mat.dir(Mat.yaw(P.yaw+(P.knee||0)+s*9),[0,0,1]), [knee,ankle] = joint(hip,goal,THIGH,SHIN,pole);
      const side = Mat.dir(Mat.yaw(P.yaw),[1,0,0]), leg = along(LEG,37), at = along([0,1,2,3,4,5,6].map(i => [[0,.3,.72,1,1.34,1.7,2][i]]),37).map(q => q[0]);
      tube(l.tights,leg.map(([,,fw,out],i) => V.add(V.add(at[i]<1 ? V.mix(hip,knee,max(0,at[i])) : V.mix(knee,ankle,min(1,at[i]-1)),V.mul(pole,fw)),V.mul(side,s*out))),leg.map(q => q[0]),side,leg.map(q => q[1])); 
      const F = Mat.mul(Mat.move(...ankle),Mat.mul(Mat.yaw((f.yaw||0)+turn+s*6),Mat.pitch(f.pitch||0))), d = V.unit(V.sub(ankle,knee)), fore = Mat.dir(F,[0,0,1]), front = V.unit(V.sub(fore,V.mul(d,V.dot(fore,d)))), S = Mat.axes(ankle,V.cross(d,front),d,front);
      /* the feet are seen a little from above: what points to the viewer sinks, what points away rises. So the foot has length from the front, and the heel stands free from behind */
      const above = (p,k) => [p[0],p[1]+TILT*k*(p[2]-ankle[2]),p[2]], bend = p => {const k = step(p[1],-10,-2); return above(V.mix(Mat.at(S,p),Mat.at(F,p),k),k)}, rigid = p => above(Mat.at(F,p),1), across = Mat.dir(F,[1,0,0]);                       // the shaft follows the shin, the rest the foot
      warp(l.foot,bend); warp(l.sole,rigid); warp(l.heel,rigid);
      l.now = [hip,knee,ankle]});
    legs.forEach((l,i) => {const a = l.now[2], b = legs[1-i].now[2], far = (1-step(abs(a[0]-b[0]),13,20))*step(b[2]-a[2],3,9); l.foot.seed = l.sole.seed = far; l.heel.seed = far*.99+2});


    /* Cloth before (side 1) or behind (-1) the legs: at least as far out as the round of the thigh at that place; a raised thigh is longer in depth */
    const over = (p,side,share,more=0) => {const q = Mat.unat(pelvis,p); for (const {now:[h,k]} of legs){const a = Mat.unat(pelvis,h), b = Mat.unat(pelvis,k), u = (q[1]-a[1])/max(12,b[1]-a[1]); if (u<-.25||u>1) continue; const w = max(0,u), r = 12.4-2.4*w+more, dx = q[0]-lerp(a[0],b[0],w); if (abs(dx)>=r) continue; const slope = (b[2]-a[2])/max(12,b[1]-a[1]), z = lerp(a[2],b[2],w)+side*sqrt(r*r-dx*dx)*sqrt(1+slope*slope); if (side*(z-q[2])>0) q[2] = lerp(q[2],z,share)} return Mat.at(pelvis,q)};
    /* Body: pelvis below, chest above, a soft bend between. The skirt swings after the hips and opens when she spins */
    warp(body,o => {const p = [o[0],squash(o[1]),o[2]], k = step(o[1],88,107), low = step(o[1],110,143), lift = b*1.5*(1-step(p[1],74,106)), wide = 1+b*.028*step(p[1],64,74)*(1-step(p[1],82,96)); let q = [p[0]*wide,p[1]-lift,p[2]*wide]; const a = V.mix(Mat.at(chest,q),Mat.at(pelvis,q),k); if (!low) return a;
      const r = Mat.at(Mat.mul(pelvis,Mat.yaw(skirtTurn*low)),[p[0]*(1+.3*speed*low),p[1]-5*speed*low,p[2]*(1+.4*speed*low)+low*P.skirt+.6*low*sin(t*1.8+p[0]*.2)]); const out = V.mix(a,r,low); for (const {now:[h,k]} of legs){const q = clamp((out[1]-h[1])/(k[1]-h[1]||1),-.12), cx = lerp(h[0],k[0],q), cz = lerp(h[2],k[2],q), dx = out[0]-cx, dz = out[2]-cz, d = hypot(dx,dz)||1, least = (12.3-1.6*q)*step(o[1],104,126); if (d<least){const m = Mat.at(pelvis,[0,p[1],0]), ux = out[0]-m[0], uz = out[2]-m[2], u = hypot(ux,uz)||1; out[0] += ux/u*(least-d); out[2] += uz/u*(least-d)}} return o[1]<147.5 ? over(out,o[2]<0 ? -1 : 1,step(o[1],94,104)) : out});
    warp(hood,o => {const y = o[1], p = [o[0],squash(crown(y)),o[2]], k = step(y,50,72), low = step(y,62,106), q = [p[0]*(1+.7*speed*low)+clamp(P.wind,-6,6)*.7*low*(1+.25*sin(t*1.5)),y-17*speed*low-b*1.2*k,p[2]*(1+.5*speed*low)-low*(1+1.1*sin(t*1.6+p[0]*.11))]; return V.mix(Mat.at(skull,p),Mat.at(Mat.mul(chest,Mat.yaw(veilTurn*low)),q),k)});
    coat.forEach(({s,cloth}) => sheet(cloth,(a,v) => {const deg = lerp(74-10*v,188,a), c_ = cos(deg*rad), f = v**1.2, out = sin(v*PI/2), fold = v*(1.9*sin(a*15+1+s*.5)+1.2*sin(a*26+s*1.3))*step(1-a,0,.12), wave = 1.6*f*sin(t*1.7-v*3+a*4+s);
      const p = [s*(lerp(15.2,33,out)+fold)*sin(deg*rad)*(1+.45*speed*f),squash(103)+v*82-26*speed*f*f,(c_>0 ? 11 : lerp(13,31,out)+fold)*c_*(1+.5*speed*f)-4*f+wave]; p[0] += clamp(P.wind,-6,6)*1.2*f*f+wave*.6;
      const q = Mat.at(Mat.mul(pelvis,Mat.yaw(clamp(state.lag-yaw,-38,38)*f+skirtTurn*(1-f)*v)),p); return v<.6 ? over(q,-1,1-step(v,.35,.6)) : q},-s));
    chains.forEach((c,i) => {const pts = along([[-10-i*2,107,11],[-15.5,113+i*4,11.4+i],[-19.5,117+i*6,7],[-21.4,112+i*2,0]],16).map(p => Mat.at(pelvis,[p[0],squash(p[1])+.5*sin(t*2.3+i),p[2]+1.5])).map((p,i) => i<13 ? over(p,1,1,2.2) : p); tube(c,pts,pts.map(() => .62),[0,0,1])});

    arms.forEach((a,i) => {const s = a.s, q = P.arm[i], shoulder = Mat.at(chest,[s*15.4,69-b*1.3-(q.shrug||0),-1]), goal = Mat.at(chest,[s*q.at[0],q.at[1]-b*(q.follow??.6),q.at[2]]), [elbow,wrist] = joint(shoulder,goal,UP,FORE,Mat.dir(chest,[s*q.pole[0],q.pole[1],q.pole[2]])), d = V.unit(V.sub(wrist,elbow));
      /* the wide cuff hangs from the wrist like a small pendulum */
      const rest = V.add(wrist,[0,q.droop??6,0]); a.cuff ||= {p:rest,v:[0,0,0]}; for (let k=dt;k>1e-6;k-=1/60){const h = min(k,1/60); a.cuff.v = a.cuff.v.map((v,j) => v+((rest[j]-a.cuff.p[j])*150-v*13)*h); a.cuff.p = a.cuff.p.map((v,j) => v+a.cuff.v[j]*h)} let off = V.sub(a.cuff.p,wrist); if (V.len(off)>10) off = V.mul(off,10/V.len(off));
      const level = hypot(d[0],d[2]), side = V.unit(V.cross(d,abs(d[1])>.97 ? [0,0,1] : [0,1,0])), dn = V.cross(d,side), down = dn[1]<0 ? V.mul(dn,-1) : dn, swing = V.sub(off,V.sub(rest,wrist));
      /* a level arm shows the cuff as a tall bell that hangs below the wrist */
      const W = [3.4,5.8,5.4,4.7,6.3,lerp(10,8.8,level),lerp(13.6,11.4,level)], T = [3.2,5.5,5.2,4.6,6,8.6,11].map((v,k) => lerp(v,[3.4,5.8,5.6,5,7.6,12,15][k],level)), mid = [V.add(shoulder,Mat.dir(chest,[-s*4,-1.6,0])),V.mix(shoulder,elbow,.12),V.mix(shoulder,elbow,.55),V.mix(V.mix(shoulder,elbow,.9),V.mix(elbow,wrist,.1),.5),V.mix(elbow,wrist,.4),V.mix(elbow,wrist,.72),V.mix(elbow,wrist,.98)];
      tube(a.sleeve,along(mid.map((p,k) => V.add(p,V.add(V.mul(down,max(0,T[k]-6)*level),V.mul(swing,max(0,k-3)/3)))),20),along(W.map(v => [v]),20).map(q => q[0]),side,along(T.map(v => [v]),20).map(q => q[0])); tube(a.fore,along([V.mix(elbow,wrist,.5),wrist,V.add(wrist,V.mul(d,1.4))],8),[2.6,2.5,2.4,2.2,2,1.9,1.9,1.6],side);
      const dirTo = v => V.unit(Mat.dir(chest,[s*v[0],v[1],v[2]])), ay = q.along ? dirTo(q.along) : d; let az = q.palm ? dirTo(q.palm) : V.cross(side,ay); az = V.unit(V.sub(az,V.mul(ay,V.dot(az,ay)))); const ax = V.cross(ay,az), H = Mat.axes(wrist,ax,ay,az), o = q.spread??.5, c = q.curl??.25; a.palm.matrix = Mat.mul(H,Mat.scale(HAND));
      a.fingers.forEach((f,j) => tube(f,along(fingerLine(j,s,o,c,q.grip||0),12).map(p => Mat.at(H,V.mul(p,HAND))),j===4 ? THUMB_R : FINGER_R,ax));
      a.now = [shoulder,elbow,wrist]});

    /* The sides of the veil: over the shoulder when the arm hangs, outside it when the elbow goes out, behind it when the arm is spread */
    panels.forEach(({s,p},i) => {const e = Mat.unat(chest,arms[i].now[1]), a = atan2(s*e[0]-15,e[1]-69)/rad, back = step(a,34,56), wide = back*(1-step(a,62,84)), blow = clamp(P.wind,-6,6)*s, z = v => lerp(v,-7+wide*5,back), sway = sin(t*1.5+i);
      const low = [[17.4+back*2+wide*3,60,z(3.4)],[19+back*4+wide*7,69,z(4.6)],[20.4+back*5+wide*10,79+5*(back-wide),z(2)],[22+back*6+wide*12,91+10*(back-wide),z(-3)]].map(([x,y,z],k) => {const f = (k+1)/4, q = Mat.at(Mat.mul(chest,Mat.yaw(veilTurn*f*(1-.7*speed))),[s*x,y,z-13*speed*f]); return V.add(q,[s*clamp(blow*1.6,-3,6)*f*f+sway*.7*f+s*8*speed*f,-12*speed*f,-4*speed*f])});
      const top = [[12.6,21,0],[17.4,33,-2],[19.4,46,-5]].map(([x,y,z]) => Mat.at(skull,[s*x,crown(y),z-4*speed]));
      tube(p,along([...top,...low],16),along([[1],[2.4],[3.2],[4],[4.8],[5.8],[6.8]],16).map(q => q[0]),Mat.dir(chest,[1,0,-s*.35]),along([[.6],[.8],[.9],[1],[1],[1],[1]],16).map(q => q[0]))});

    /* Hair: chains of points that fall, drag behind and stay out of the body */
    /* Each point of a ribbon follows the head by itself, the lower the later: a is its own turn, p its own place of the head. So a ribbon is always one soft curve; it streams to the back in a turn and trails in a lunge */
    const headAtNow = Mat.at(skull,[0,42,0]), trunk = y => {const A = Mat.at(chest,[0,66,-2]), B = Mat.at(pelvis,[0,104,-1]), k = clamp((y-A[1])/(B[1]-A[1]||1),0,1.25); return V.mix(A,B,k)}, soft = (v,m) => m*Math.tanh(v/m);
    tails.forEach(q => {const n = HANG.length; q.nodes ||= HANG.map(() => ({a:hYaw,w:0,h:headAtNow,v:[0,0,0],p:null}));
      q.nodes.forEach((o,i) => {const f = i/(n-1); for (let k=dt;k>1e-6;k-=1/60){const h = min(k,1/60), K = lerp(170,24,f**.7), D = lerp(19,6.2,f**.7); o.w += ((hYaw-o.a)*K-o.w*D)*h; o.a += o.w*h; o.v = o.v.map((v,j) => v+((headAtNow[j]-o.h[j])*K-v*D)*h); o.h = o.h.map((v,j) => v+o.v[j]*h)}
        const r0 = hang(q.s,i,head), late = (o.a-hYaw)*q.s, ang = q.s*(late>0 ? soft(late,78) : soft(late,24))*min(1,f*1.7), g = f*f*(P.wind*1.6+1.5*sin(t*1.5-f*3+q.s));
        const c0 = trunk(r0[1]), d = Mat.at(Mat.yaw(ang),V.sub(r0,c0)), wide = 1+speed*(.12*f+.3*sin(PI*f)); let p = [c0[0]+d[0]*wide+g,r0[1]-20*speed*f,c0[2]+d[2]*wide]; p = V.add(p,V.mul(V.sub(o.h,headAtNow).map(v => soft(v,20)),min(1,f*1.4)));
        if (i>1){const c = trunk(p[1]), dx = p[0]-c[0], dz = p[2]-c[2], r = hypot(dx,dz)||1, least = 19+min(8,i*1.3); if (r<least){p[0] = c[0]+dx/r*least; p[2] = c[2]+dz/r*least}
          const h = Mat.unat(head,p), k = step(h[1],92,72); if (k && h[2]>-9){h[2] = lerp(h[2],-9,k); p = Mat.at(head,h)}}   // the ribbons stay off the face
        o.p = p});
      let pts = q.nodes.map(a => a.p); for (let k=0;k<2;k++) pts = pts.map((p,i) => i<2||i>n-2 ? p : V.add(V.mul(p,.5),V.mul(V.add(pts[i-1],pts[i+1]),.25))); const c = Mat.at(head,[0,42,-2]);
      /* across: round the head; away: square to the way the tail runs, so it also fans out when it flies sideways */
      const T = pts.map((p,i) => V.unit(V.sub(pts[min(n-1,i+1)],pts[max(0,i-1)])));
      q.locks.forEach((s,j) => {const [ox,oz,th,len,,hook] = BUNDLE[j], sp = [], rr = []; for (let i=0;i<n;i++){const p = pts[i], out = V.unit([p[0]-c[0],0,p[2]-c[2]]), across = [-q.s*out[2],0,q.s*out[0]], w = V.cross(across,T[i]), away = V.unit(V.dot(w,out)<0 ? V.mul(w,-1) : w), open = step(i,0,3.2), fan = step(i,4.5,9), W = THICK[i]*(1-.2*speed), sway = i*.12*sin(t*2+j*1.7+i*.5);
          sp.push(V.add(p,V.add(V.mul(across,ox*W*open*(.6+.34*fan)+sway),V.mul(away,oz*W*open*(.62+.38*fan)+hook*clamp((i/(n-1)/len-.5)/.5,0,1.1)**2.2*(1-.5*speed)+sway*.6)))); rr.push([W*(1-(1-th)*open)*(1-.3*open)])}
        const f = curve(sp.map((p,i) => [i,...p])), g = curve(rr.map((p,i) => [i,...p])), P2 = [], R2 = []; for (let i=0;i<30;i++){const u = i/29; P2.push(f(u*len*(n-1))); R2.push(max(j>6 ? .6 : .95,g(u*len*(n-1))[0]*(1-clamp((u-.5)/.5)**2.4)*(1+.22*sin(PI*clamp((u-.25)/.6)))))} tube(s,P2,R2,[c[2]-pts[4][2],0,pts[4][0]-c[0]],1.2)})});
    const big = P.ring; ring.on = big>.05; ring.matrix = Mat.mul(Mat.move(0,P.y*.6+70*(1-big),-75),Mat.mul(Mat.yaw(P.ringYaw),[big,0,0,0, 0,big,0,0, 0,0,big,0]));
    bones = {arms:arms.map(a => a.now),legs:legs.map(l => l.now),spine:[Mat.at(pelvis,[0,104,0]),Mat.at(chest,[0,92.3,0]),Mat.at(chest,[0,60,-2]),Mat.at(skull,[0,crown(18),-2])],tails:tails.map(q => q.nodes.map(a => a.p)),frames:{root:ground,pelvis,chest,head:skull}};
  }
  /* Feet that turn with the body become places in the scene, so two moves can be mixed */
  const settle = P => {const root = Mat.mul(Mat.move(P.x,P.y,P.z||0),Mat.yaw(P.yaw)); return {...P,foot:P.foot.map(f => f.local ? {...f,local:false,at:Mat.at(root,f.at),yaw:(f.yaw||0)+P.yaw} : f)}};
  return {parts,settle,place,state,get bones(){return bones},lengths:{UP,FORE,THIGH,SHIN}};
}
