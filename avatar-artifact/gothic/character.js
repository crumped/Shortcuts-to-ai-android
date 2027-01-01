'use strict';
/* Who she is: shapes, paint, skeleton, hair and cloth. Moves are in moves.js and know nothing about this file except the names in a pose */
const KIND = Object.fromEntries('face ear gold bow hair tuft hood body sleeve tail hand tights shaft foot sole ring arm chain panel ribbon edge steel pole drape frill loop peplum lace cuff band lock smear spark'.split(' ').map((n,i) => [n,i]));
/* Rows: [height, half width, front, back] */
const HEAD = [[17,0,1,1],[18.4,6.4,6,8],[22,11.2,10.6,13],[29,13.8,12.9,16],[36,14.1,13.3,16.6],[41,13.9,13,16],[46,13.6,12.9,14],[49.5,12.7,12.7,10.6],[52.5,10.8,12.2,7],[55.5,8.2,11.4,3],[58.2,5.3,10.7,1],[60,2.9,9.9,-1.8],[60.9,1.5,9,-4.6],[61.4,0,8.6,-7]];
/* The line of the face from the side, how far out at each height, read from the sheet: straight from the forehead to the eye, a long slope to a raised tip of the nose, a short way back under it, upper lip, mouth, lower lip, notch, a small chin that lies clearly behind the nose */
const PROFILE = [[41.5,13],[44,12.8],[45.8,12.85],[47.4,13.5],[49.2,14.55],[50.7,15.4],[51.2,15.25],[51.8,14.3],[52.5,13.3],[53.1,13.1],[53.9,13.2],[54.7,12.8],[55.2,12.4],[55.9,12.6],[56.5,12.3],[57.4,11.5],[58.4,11.45],[59.4,11.3],[60.2,10.7],[60.9,9.5],[61.4,8.2]];
const headAt = curve(HEAD), profile = y => {for (let i=1;i<PROFILE.length;i++){const [a,p] = PROFILE[i-1], [b,q] = PROFILE[i]; if (y>=a&&y<b) return p+(q-p)*(y-a)/(b-a)-headAt(y)[1]} return 0};
/* As in drawn animation, the face stays in the three-quarter view a little longer while the body turns on, then swings quickly into the profile: angle to the viewer in, correction out. Between 34 and 88 degrees only */
const faceHold = yaw => {const a = ((yaw+180)%360+360)%360-180, b = abs(a); return -Math.sign(a)*13*step(b,34,62)*(1-step(b,70,92))};
/* The ears of the headdress never turn their thin edge to the viewer for long: in the half-turned views each one stays open a little longer, then swings over quickly. phi: angle of its flat side to the viewer; out: how far it turns on its root */
const earHold = phi => {const a = ((phi+180)%360+360)%360-180, b = abs(a); return Math.sign(a)*26*(step(b,95,104)*(1-step(b,114,150))-step(b,40,74)*(1-step(b,86,95)))};
const HAIR = [[15,0,1,1],[16.4,7,7,8],[20,12.4,12.2,13.6],[27,15.4,14.8,17],[35,16.2,15.6,17.6],[43,16,15.2,17],[50,15,14.4,15],[57,13.4,12.6,12]];
const HOOD = [[14.6,0,1,1],[16,7.4,7,8.6],[20,12.9,12,14.4],[27,16,14.8,17.8],[35,16.9,15.6,18.6],[43,17.2,15.2,18.6],[52,18,15,18.6],[62,20.4,13,18.6],[70,23,11,18],[80,24.4,8,18.5],[92,24,6,22],[106,25,6,36],[125,25,6,43],[152,21,5,45]];
const BODY = [[50,4.2,.5,6.2],[59.4,4.6,3.2,5.4],[63,5.2,3.8,5.8],[65.4,9,5,6.6],[67.4,13.4,6.4,7.6],[70,16,7.8,8.4],[74,16.2,9,9],[79,14.6,9.6,9],[84,12,9.1,8.7],[90,9.6,8.4,8.2],[97,9.8,8.4,8.4],[101,12,9.4,10],[107,16,12,13.4],[114,19,14.4,16],[124,21.6,16.6,18.4],[136,23.4,18.4,20],[148,24.8,19.6,21],[160,25.6,20.2,21.6]];
/* Fringe: one heavy block, cut straight; the side locks end in a slanting cut at the height of the mouth */
const lockAt = u => u<-27 ? .35 : u<-12 ? .05 : u<12 ? .3 : u<26 ? 0. : u<37 ? .1 : .5;
const fringeAt = u => {const a = abs(u); return [a>=118 ? 60 : a>101 ? 44.5 : a>50 ? 58.4-(a-50)*.13 : 38.8+.0004*u*u+lockAt(u),0]};
const hoodAt = curve([[10,1],[24,-1],[41,-1.5],[43.5,-7.4],[54,-7.4],[60,-4.4],[66,-3],[80,-3],[92,-8],[104,-28],[122,-35],[154,-37]]);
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
  float far = smoothstep(.2,.75,s*aside), ex = 6.3-2.5*far, fit = 1.-.22*far, d = (a0-ex)/fit, e = y-45.7, open = 1.-blink;
  /* From 30 degrees on the far eye is laid out as the viewer sees it, between the bridge of the nose and the edge of the face; from 62 degrees on the near eye becomes a wedge, open to the front */
  float S = min(abs(aside),1.), C = sqrt(1.-S*S), X = x*sign(aside)*C+z*S, rim = 14.*pow(C,1.86)+12.8*S*S-.3*smoothstep(.6,.75,S)+.45*smoothstep(.78,.84,S)*(1.-smoothstep(.9,.915,S)), bridge = 12.9*S+2.4*(1.-smoothstep(.5,.72,S)), slim = smoothstep(.5,.66,s*aside), side = smoothstep(.88,.96,-s*aside), few = slim*(1.-smoothstep(2.85,3.95,rim-bridge));   // few: hardly any room left, the iris fills the far eye
  d = mix(d,rim-bridge<1.3 ? 99. : (X-bridge)/(rim-mix(.85,.5,few)-bridge)*7.-3.2,slim); d = mix(d,(11.15-X)/.8-3.3,side);
  float px = ss*length(vec2(dFdx(R.y),dFdy(R.y))), room = (rim-bridge)/px;   // one finished pixel, and how many of them the far eye has
  float ym = y-1.4, yn = y-.9;                                                                                      // mouth and nose sit lower than the first drawing had them
  float fury = mood==5. ? 1. : 0., wide = mood==2. ? .7 : 0.;
  float top = (-3.1-wide+.1*pow(max(0.,-d-1.),2.)+.085*(d+.3)*(d+.3)-.1*d+(mood==3. ? .2*d+.3 : 0.)+fury*(1.-.33*d)+(mood==0. ? .35 : mood==1. ? .3 : 0.)+lid*2.1)*open+1.4*blink-.05*d*d*blink, low = 3.4-(mood==1. ? .55 : 0.)+wide*.4-.13*d*d-.06*d, thick = 1.05+.13*max(0.,d)-.6*wide;
  if (mood==4.) top = mix(top,-.75+.03*d*d,.8*open);                                                               // sleepy: the lid hangs low and nearly flat
  top = mix(top,(-2.9-wide+.02*(d+3.)+.024*(d+3.)*(d+3.)+(mood==3. ? .15*d : 0.)+fury*(.45-.2*d)+lid*1.7)*open+1.4*blink,side); low = mix(low,2.8-.12*(d+3.)-.03*(d+3.)*(d+3.),side); thick = mix(thick,1.1-.1*d,side);
  float ix = s*(d+.7*side)+s*(.25-.5*few)-gaze.x*(1.-few), iy = e+.1-gaze.y, rx = mix((mood==2. ? 1.75 : 2.35)-.15*side,3.3,few), q = pow(ix/rx,2.)+pow((iy-.15)/(mood==2. ? 2.9 : 3.5),2.);
  /* brows: thick inside, thin outside */
  float slope = mood==3. ? .26 : mood==4. ? .06 : mood==2. ? 0. : -.1-.28*fury, by = y-(41.-1.*wide+(mood==3. ? -.25 : mood==4. ? .5 : 0.)+.35*fury-(mood==0.&&s>0. ? .5 : 0.)-.25*side+slope*(1.-.8*side)*d+.05*(1.-slim)*d*d);
  float front = (1.-slim)*(1.-side); /* seen from the front: thin and short, one clear row above the lash */ if (front>0.&&mood!=4.) by = mix(by,y-(mood==2. ? 40.7 : mood==3. ? 40.95+.3*d : mood==1. ? 40.2-.06*d+.07*d*d : fury>0. ? 41.1-.4*d : 40.55-.2*d-(s>0. ? .1 : 0.)),front);
  if (d>-2.9-2.6*few+(.5+.3*(1.-fury))*front&&d<3.-(.8-.8*fury)*front&&mood!=2.&&abs(by)<(mood==2.||mood==3. ? .27 : mix(.36-.03*d*(1.-few),.27,front*(1.-fury)))) {mat = LASH;}
  else if (d>-3.3-1.1*side&&d<4.3&&e>top-thick*smoothstep(-3.6-1.6*side,-1.8-1.6*side,d)&&e<top+.12 || slim>.5&&few<.5&&d>2.7&&d<3.7&&e>top&&e<top+.7 || slim<.5&&d>3.1&&d<5.3&&abs(e-top-.1+.5*(d-3.1)*open)<.75-.3*(d-3.1)) {mat = LASH;}                  // lash with a wing at the outer corner
  else if (open>.4&&e>top&&e<low&&d>-3.2+side*.05*e*e&&d<4.-1.3*slim*(1.-few)){
    /* one tall light; a black ring all round; dark above with a few upright rays, pink below with a thin light arc */
    if (slim>.5&&(X<bridge+px||few>.3&&e>low-px)) {mat = LASH;}
    else if (few>.3&&room>2.3&&lid<.6&&X<bridge+2.*px&&iy>-2.6&&iy<-.6-(room<5. ? .3 : 0.)) {mat = SHINE; t = 1.;}   // turned far: one column of light
    else if (lid<.6&&(slim<.5||rim-bridge>2.)&&(few<.5 ? abs(ix+(mood==2. ? .7 : .8))<(mood==2. ? .32 : .55)&&abs(iy+1.45)<(mood==2. ? .8 : 1.15) : length(vec2((ix+.95)/.62,(iy+1.35)/1.15))<1.&&q<.45)) {mat = SHINE; t = 1.;}
    else if (q>.6-.27*few&&q<1. || few>.3&&room>3.3&&X>rim-1.35*px-.1) {mat = LASH;}   // turned far: the ring is closed by hand on both sides, before the light on the nose side
    else if (q<1.){mat = IRIS; t = length(vec2(ix/.6,(iy+.5)/1.3))<1. ? 0. : iy<.35 ? (iy>-1.&&abs(abs(ix)-.95)<.24 ? .5 : .25) : iy<.95 ? .5 : .75; if (abs(iy-1.35+.15*ix*ix)<.27) t = 1.; if (fury>0.&&iy>-.6&&t>.2&&t<.6) t = min(1.,t+.25); if (few>.3&&t<.5) t = .5;}
    else if (few<.3&&(side<.5||mood==2.||d>-.7||e<1.)) {mat = WHITE; t = e<top+1. ? 0. : 1.;} }
  else if (open>.4&&front>.5&&mood==1.&&e>=low&&e<low+.6&&abs(ix)<1.5) {mat = LASH;}   // smile: the lifted lower lid closes the ring
  else if (open>.4&&(front>.5 ? abs(e-(mood==1. ? 2.3 : 2.75)-wide*.4+.35*(d-1.9))<.3 : slim<.5&&e>low-.1&&e<low+.5)&&d>1.9-4.2*side&&d<3.6) {mat = LASH;}
  else if (open>.4&&abs(e-top+thick+.75)<.27&&d>-1.6&&d<3.6&&mood!=2.) t = .4;                                                                                          // fold of the lid
  else if (sing>1.5){ vec2 m = vec2(x/3.1,(ym-53.6)/1.9); if (dot(m,m)<1. && m.y>-.55){mat = LIP; t = m.y>.25 ? 1. : .5;} }
  else if (mood==2.){ vec2 m = vec2((side>.5 ? max(0.,12.6-X) : x)/3.,(ym-53.5)/1.35); float r = pow(abs(m.x),3.)+m.y*m.y; if (r<1.){ if (m.y>.15+.5*m.x*m.x) {mat = PIN; t = 1.;} else {mat = LIP; t = .5;} } }   // startled: wide and flat, with the tongue
  else if (sing>.5){ if (length(vec2(x/1.7,(ym-53.5)/.95))<1.){mat = LIP; t = .5;} }
  else if (mood==4.){ float k = side>.5 ? max(0.,12.4-X) : x; if (abs(k)<2.3&&abs(ym-53.5-.05*k*k)<.27) {mat = LASH;} else if (abs(k)<1.3&&ym>53.5&&ym<54.5-.2*k*k) {mat = PIN; t = 1.;} }                             // slack, the corners hang
  else if (mood==5.&&S>.5&&side<.5){ /* turned, the snarl is laid out as the viewer sees it: a wedge, open at the near end, the far corner pulled up, the tongue below */
    float u = (X-13.*S+3.6)/5.4, up = 52.8-1.5*u*u*u, h = 2.9*sqrt(clamp(u*3.6,0.,1.))*(1.-u); if (u>.2&&u<.75&&ym>=up+h&&ym<up+h+.5) {mat = PIN; t = 1.;} else if (u>0.&&u<1.05&&ym>up-.3&&ym<up+max(h,.3)) {mat = LIP; t = .5; if (u>.14&&u<.6&&ym>up+h*.58) {mat = PIN; t = .5;}} }
  else if (mood==1.){ /* a laugh: wide, corners up, deep and round below, filled by the tongue */
    float k = side>.5 ? clamp((12.7-X)/3.9,0.,2.) : (x+.1)/3.7, a = abs(k), up = side>.5 ? 53.3-1.4*k : 52.95-.75*k*k, dn = side>.5 ? 56.3-4.4*pow(k,1.5) : 52.2+4.1*pow(max(0.,1.-pow(a,2.5)),.62), tu = side>.5 ? 54.5-.5*k : 53.95+.5*k*k;
    if (a<1.&&ym>up-.3&&ym<dn){mat = LIP; t = .5; if (ym>tu&&ym<dn-.3&&a<.8) {mat = PIN; t = 1.;}}
    else if (side<.5&&a>=1.&&a<1.16&&abs(ym-51.95)<.35) mat = LASH; }
  else if (mood==1.||mood==5.){ float k = (x+.1)/(mood==1. ? 3. : 3.6), lift = fury*.95*k*mix(1.,sign(aside),smoothstep(.25,.5,S)), up = (mood==1. ? 52.5 : 52.9)-lift-.35*k*k, dn = 53.1-lift+(mood==1. ? 2.3 : 2.1)*(1.-k*k); if (side>.5) {k = clamp((12.4-X)/(mood==5. ? 3.7 : 3.2),-.9,2.); up = 52.7-.8*k; dn = mood==5. ? 55.3-3.1*k : 54.6-2.3*k;}
    if (side>.5&&mood==5.&&k<.7&&ym>=dn&&ym<dn+.5) {mat = PIN; t = 1.;}   // from the side: lower lip
    /* fierce from the front: the tongue, and the lower lip under the mouth */
    else if (abs(k)<1.&&ym>up-.25&&ym<dn&&(S<.6||side>.5||X<bridge+1.1)){mat = LIP; t = .5; if (side<.5&&ym>dn-1.05&&ym<dn-.2&&k>-.62&&k<.4) mat = PIN;}
    else if (side<.5&&S<.6&&k>-.55&&k<.5&&ym>=dn&&ym<dn+.5) {mat = PIN; t = 1.;}
    else if (side<.5&&(fury<.5||k>0.)&&abs(k)>=1.&&abs(k)<1.2&&(S<.6||X<bridge)&&abs(ym-52.4-.25*fury+lift+(2.-1.6*fury)*(abs(k)-1.))<.3) mat = LASH; }
  else if (mood==0.&&side<.5){ /* calm: a thin dark line rising to one side, the pink lower lip under it, narrower than the line */
    float k = x+.2, my = 53.95-.04*k-.2*max(0.,k)-.09*max(0.,k)*max(0.,k), w = 1.05*(1.-pow(abs(k+.3)/2.7,3.)); if (k>-3.&&k<3.1&&abs(ym-my)<.27) {mat = LASH;} else if (abs(k+.3)<2.7&&ym>my&&ym<my+.27+w) {mat = PIN; t = 1.;} }
  else if (mood==0.){ /* the same from the side: the line falls towards the lips */
    float k = 12.2-X; if (k<2.7&&abs(ym-53.7+.16*k)<.27) {mat = LASH;} else if (k<2.6&&ym>53.7-.16*k&&ym<54.9-.42*k) {mat = PIN; t = 1.;} }
  else { float my = mood==3. ? 53.2+.13*x*x : 53.6+.09*x*x*(x>0. ? -1.9 : -.1)+.05*x; if (side>.5) my = 53.6+(mood==3. ? .25 : -.22)*max(0.,11.8-X); if ((side>.5 ? X>9.8 : a0<2.9+(mood==0.&&x>0. ? .4 : 0.))&&abs(ym-my)<.4){mat = LIP; t = side>.5||a0<1.9||mood==0.&&x<0. ? .5 : 0.;} else if (abs(x)<1.3&&abs(ym-55.6)<.3) t = .8; }  // half a smile: one corner is up
  if (mat==SKIN){ /* nose: one short stroke, drawn; the light on its shape only counts when she is turned */
    if (y>lock+3.4&&y<57.+mix(2.*smoothstep(.8,.95,S),5.,smoothstep(.3,.45,S)*(1.-smoothstep(.88,.95,S)))&&a0<(s*aside<-.3 ? cheek : mix(4.5,10.,smoothstep(.2,.5,S)))) t = 1.;
    if (s*aside<-.3&&y>51.5&&z<jaw+1.4*(1.-smoothstep(.8,.95,S))) t = .42;
    if (S>.3&&S<.95) {float jl = under(12.*S-1.6-X); if (y>jl) t = .42; else if (y>jl-1.1) t = min(t,.6);}   // turned: a full, curved jaw with a soft edge, down to a small chin
    if (side>.5) {float ck = z+.55*(y-47.); /* from the side: a half tone under the cheekbone and along the jaw, a shadow under nose and lower lip, so the head is round */
      if (z<jaw+2.3&&y>50.) t = min(t,.6); if (y>52.6&&y<60.5&&ck<8.2-.12*pow(y-55.5,2.)&&ck>3.) t = min(t,.8); if (y>51.35&&y<52.6&&X>12.6) t = min(t,.6); if (y>57.&&y<57.9&&X>11.1) t = min(t,.6); if (y>49.9&&y<50.9&&X>13.4&&X<13.95) t = .42;}
    float sg = aside<0. ? -1. : 1., nk = x*sg*C+z*S-13.*S-mix(.4*sg,-.4,smoothstep(.2,.7,S))*C; if (S<.93&&abs(yn-50.)<.95&&abs(nk)<.27) {mat = BLUSH; t = 0.;} else if (S<.93&&abs(yn-50.5)<.4&&abs(nk+.5*(S>.25 ? 1. : sg))<.25) t = .42;   // laid out as the viewer sees it, so it stays one stroke at every angle
    if (mood==1.&&length(vec2((a0-8.1)/1.9,(y-50.9)/.85))<1.){mat = BLUSH; t = .5;} else if (y>59.2+.03*x*x) t = min(t,.6);
    if (mood==3.&&s*(aside>.2 ? -1. : 1.)>0.){ float h = e-4.75, q = length(vec2((d-1.2)/(h<0. ? .8*(1.+h/1.3) : .8),h/(h<0. ? 1.3 : .75))); if (h>-1.3&&q<1.) {mat = SHINE; t = d<1.2&&h<.2&&h>-.6 ? 1. : h>.15||d>1.6 ? 0. : .5;} } } }
} else if (kind==${KIND.ear}){ mat = SKIN; t = abs(z+4.6-.12*(y-46.8)*(y-46.8))<.36&&abs(y-46.8)<2. ? .42 : 1.;   // light rim, dark hollow
} else if (kind==${KIND.gold}){ mat = GOLD; t = soft(l,.25,1.);
} else if (kind==${KIND.chain}){ if (fract(v*9.)>.72) discard; mat = GOLD; t = soft(l,.35,1.);
} else if (kind==${KIND.ring}){ mat = GOLD; t = soft(l,.05,.8)-.22+.62*pow(abs(cos(radians(v*360.-222.))),5.)+.2*step(.86,fract(v*24.))*step(0.,-n.y*sign(cos(radians(v*360.))));
} else if (kind==${KIND.bow}){ mat = RED; t = cloth(l)+.1;
} else if (kind==${KIND.hair}){ vec2 f = fringe(u); if (u*aside<0.&&abs(u)<50.+21.*smoothstep(.55,.95,abs(aside))) f.x = min(f.x,40.6); if (u*aside>0.&&abs(u)>46.) f.x = min(f.x,mix(60.,40.6,smoothstep(.25,.6,abs(aside)))); if (y>=f.x) discard; mat = HAIR; if (back) t = .1; else {
    /* one thin curved light across the fringe with two short upright patches at each end; thin black lines of unequal length grow from the edge upwards */
    float a = abs(u), k = f.x-y; t = a<50. ? .7 : a<62. ? .62 : .5; if (l<-.15) t -= .16; if (z<-2.) t -= .1;
    float g = 9.; g = min(g,k<17. ? abs(u+27.-k*.1) : 9.); g = min(g,k<11. ? abs(u+12.+k*.1) : 9.); g = min(g,k<7. ? abs(u+7.+k*.1) : 9.); g = min(g,k<19. ? abs(u-12.+k*.25) : 9.); g = min(g,k<9. ? abs(u-26.) : 9.); g = min(g,k<14. ? abs(u-37.+k*.15) : 9.); if (z>-3.&&(g<1.1 || y>20.&&abs(a-50.-21.*(u*aside<0. ? smoothstep(.55,.95,abs(aside)) : 0.))<1.2)) t = .2;
    float arc = y-30.6+.0016*u*u; if (a<31.&&abs(arc)<.42) t = .84; if (abs(a-31.5)<1.7&&abs(arc)<1.6 || abs(a-39.+.3*arc)<3.&&abs(arc)<3.2) t = 1.;}
} else if (kind==${KIND.tuft}){ mat = HAIR; t = .7;
} else if (kind==${KIND.hood}){ mat = HAIR; if (z>=hood(y) || y>116.-9.*abs(sin(u*.13))) discard; if (back) t = .1; else {                                   // long hair down the back
    t = l>.3 ? .66 : l>-.05 ? .5 : .34; float q = mod(u+192.,24.)-12., r = 1.-q*q/150.; if (y<62.&&abs(abs(q)-12.)<.9) t = .2;
    float up = y-31.+.0009*(180.-abs(u))*(180.-abs(u)); r = 1.-abs(q-1.5)/13.5; if (up>-.5-1.4*r&&up<.7+3.6*r) t = 1.; else if (up>-1.6-2.*r&&up<1.6+9.*r*r) t = .84; }   // the light: one band of soft arcs, one for each lock
} else if (kind==${KIND.lock}){ mat = HAIR; float a = cos(radians(u)), d = seed*.16; t = l>.1 ? .66-d : l>-.25 ? .5-d : .34;                       // u round the lock, v down
    if (abs(a-.1-.35*sin(v*4.+seed*3.))<.05+.05*v&&v<.86) t = .2; if (v>.24&&v<.74&&a<-.1&&abs(a+.42-.2*sin(v*5.))<.3*sin((v-.24)*6.28)) t = .84; if (a>.72&&v>.3) t = .34;
} else if (kind==${KIND.body}){ bool front = z>0.; float a = abs(x), hem = 158.5-7.*abs(fract(u/12.+.5)*2.-1.); if (y>hem) discard; if (back) {mat = RED; t = .0;} else if (y<61.2) {mat = SKIN; t = l<.3 ? .22 : .42;}
  else if (y<63.+.5*sin(u*.35)) {mat = RED; t = fract(u/18.)<.3 ? .4 : .7;}                                                                        // wavy red edge of the high black collar
  else { t = cloth(l); float q = 0.;
    if (y<98.4||front&&a<5.6&&y<106.6-1.9*abs(a-2.8)){ if (y<65.6) t = .2;
      else if (front){ float k = (y-66.)/19., tie = y<79. ? 1.7+.3*(y-66.) : 5.6*(1.-(y-79.)/8.2), w = 3.1+.0135*(y-90.)*(y-90.), c = min(abs(y-89.4),abs(y-96.4)), zig = 80.6-1.3*a*.12+1.5*abs(fract(a/4.6)*2.-1.);
        if (y<87.4&&a<tie+.8) {float ch = y-79.+a*.75; if (a>tie) t = .0; else if (ch>0.&&ch<1.7) t = .0; else {mat = RED; t = ch>1. ? .4 : x<0. ? .4 : .2;}}      // broad tie to a point, with a black chevron
        else if (y<zig&&(y>75.6||a>6.8+.09*(y-66.)&&a<12.4)) {mat = RED; t = y>75.6&&y<76.4&&a<12.4 ? .4 : l>-.1 ? .7 : .4;}                         // two bands over the shoulders to a yoke with a zigzag edge
        else if (y<75.7&&a<12.4) t = .2;                                                                                                          // the openings beside the tie are closed with dark cloth
        else if (y>82.&&c<3.&&abs(a-c*1.4)<1.05&&a<4.8) {mat = RED; t = .7;}                                                                         // two red crosses
        else if (y>80.&&a<w) {mat = WHITE; t = a<.3 ? 0. : x>w-1. ? 0. : 1.;}                                                                      // white panel
        else if (y>80.&&a<w+.8) t = .0;
        else if (y>=zig&&y<zig+1.6) t = .2;
        else if (y>82.&&abs(a-6.9-.012*(y-90.)*(y-90.))<.4) t = .1; else if (y>82.&&a<6.9+.012*(y-90.)*(y-90.)) t = .6;                                                                                        // seam
        else q = fold(vec2(a,y),vec2(13.,83.),vec2(8.6,94.),2.6); }
      else if (y<81.6+1.5*abs(fract(u/22.)*2.-1.)&&y>75.6) {mat = RED; t = .4;}
    }
    else { /* the narrow skirt under the black one: a black point with two buttons in the middle, a red point on each side of it, behind them dark red pleats down to the zigzag */
      float k = (y-98.)/50., p = abs(fract(u/12.)*2.-1.), in_ = 8.6*(1.-k)+.2, out_ = k<.62 ? 4.+20.*k : 16.4*(1.-(k-.62)/.42)+1.4*(k-.62)/.42; bool one = front&&a<30.;
      if (one&&a<in_) {t = x<0. ? .5 : .4; if (a<.35) t = .1; if (length(vec2(x-1.9,min(abs(y-110.),abs(y-121.))))<1.25) t = length(vec2(x-1.9,min(abs(y-110.),abs(y-121.))))<.6 ? .4 : .0;}
      else if (one&&a<in_+.55) {t = .0;}
      else if (one&&a<out_) {mat = RED; t = a<in_+(out_-in_)*(x<0. ? .3 : .45) ? .4 : .7;}
      else {mat = RED; t = one&&a<out_+.6 ? .0 : p<.3 ? .2 : .4;} } 
    if (q<0.) t = max(t-.22,.1); else if (q>0.) t = min(t+.2,.9); }
} else if (kind==${KIND.sleeve}){ float a = mod(u+20.,72.)-36.; if (v<.86){ t = l>.35 ? .6 : l>-.25 ? .4 : .2; if (v>.12&&(abs(a)<13.*smoothstep(.45,.86,v)||abs(a-20.)<6.*smoothstep(.5,.1,v))) t = .2; }     // round puff, gathered at both ends
  else {mat = RED; t = l>-.1 ? .7 : .4;} if (back) t *= .4;
} else if (kind==${KIND.cuff}){ if (seed<.5) {float f = fract(u/60.); if (v>.9+.1*sin(f*6.283)) discard; t = back ? .0 : f<.3 ? .2 : f<.75 ? .6 : .4; if (v<.15) t = .1;}   // black frill under the band
  else {float f = abs(fract(u/120.+.25)*2.-1.); if (v<.3*(1.-f)) discard; t = back ? .0 : l>.3 ? .6 : l>-.25 ? .4 : .2; if (!back&&v<.3*(1.-f)+.05) t = .7;}                          // glove, wide and pointed at the elbow side
} else if (kind==${KIND.band}){ mat = RED; t = back ? .2 : seed>.5 ? (v<.12 ? .4 : v>.8 ? .4 : .7) : v<.16 ? .4 : u<.1||u>.9 ? .4 : .7;       // flat ribbon on the head
} else if (kind==${KIND.arm} || kind==${KIND.hand}){ mat = SKIN; t = l<-.2 ? .42 : l<.15 ? .62 : l<.4 ? .8 : 1.; if (kind==${KIND.hand}&&abs(seed)<.5&&z<.35&&y<4.8-.9*abs(x)*.5) {mat = DRESS; t = l>.2 ? .6 : .4;}   // the glove covers the back of the hand
  if (kind==${KIND.hand}&&abs(seed)>.5&&abs(seed)<4.5&&v>.2&&abs(n.z)<.88){float c = cos(radians(u))*sign(seed); if (c<-.45&&abs(seed)<3.5||c>.45&&abs(seed)>1.5) t = .1;}                                  // the line between two fingers
} else if (kind==${KIND.ribbon}){ mat = RED; float a = cos(radians(u)); if (v>1.-.17*(1.-abs(a))) discard; t = v<.2 ? .2 : a*seed>.25+.3*sin(v*5.) ? .6 : .4; if (a*seed<-.55) t = .2;       // tails of the bow, two points each
} else if (kind==${KIND.loop}){ mat = RED; float e = 1.-abs(2.*u-1.); if (back) t = .2; else { t = v>1.45-e ? .4 : .6; if (v<.16*e) t = .8; if (e<.75&&(abs(v-.35)<.09*(.75-e)||abs(v-.68)<.08*(.75-e))) t = .2; }   // loops of the bow: a flat ribbon folded once
} else if (kind==${KIND.drape}){ /* the outer skirt, three large folds a side (seed 0 to 2) and the red skirt under it (seed 3). u: across, v: down */
  if (seed>2.5) {mat = RED; float p = abs(fract(u*4.)*2.-1.); if (v>1.-.2*p) discard; t = back ? .0 : v<.42+.1*p ? .2 : v>.6&&fract(u*4.)>.7 ? .7 : .4;}
  else if (back) {mat = RED; t = .2;}
  else { t = .6; float w = clamp((v-.22)/.78,0.,1.);
    if (seed<.5) {t = u<.36 ? .6 : u<.56+.12*w ? .2 : .6; if (u>.36+.1*(1.-v)&&u<.4&&v<.3) t = .6; if (v>.15&&abs(u-.35)<.016) t = .78;}   // a flat panel to a hard corner, behind it a deep fold, then the gathered side
    else if (seed<1.5) {if (u<.3-.1*v||u>.86) t = .2; else if (w>0.&&u>.62-.05*w&&u<.62+.1*w) t = .2;}
    else {if (u<.1+.1*v) t = .2; if (w>0.&&(u>.4-.06*w&&u<.4+.1*w||u>.74-.03*w&&u<.74+.1*w)) t = .2;}
    if (v<.09) t = .2; }
} else if (kind==${KIND.frill}){ mat = RED; float f = fract(u*seed+.25); if (seed>8.) { /* square pleats at the ears */ f = fract(u*seed*.8); if (v>(f<.62 ? 1. : .72)) discard; t = back ? .4 : f<.12||f>.62 ? .3 : .7; if (v<.14) t = .2; } else if (v>.86+.14*sin(f*6.283)) discard; else {t = v<.12 ? .1 : back ? .2 : f<.12 ? .2 : f<.66 ? .7 : .4; if (!back&&abs(f-.6)<.05&&v>.3) t = .1;}
} else if (kind==${KIND.peplum}){ float f = abs(fract(u*21.)*2.-1.); if (v>1.-.36*f) discard; t = cloth(l); if (v>.44) {mat = RED; t = v>.92-.36*f ? .4 : .62;}
} else if (kind==${KIND.edge}){ float a = cos(radians(u))*seed; t = l>.1 ? .5 : .35; if (abs(a-.68)<.07&&v<.86||abs(a+.7)<.07&&v<.86) t = .1; else if (a>.72||a<-.75) t = .6; if (back||n.z<-.2) t = .35;       // ears of the headdress, a line inside along the edge
} else if (kind==${KIND.steel}){ mat = STEEL; /* the head of the halberd: 0 the blade, 1 the hook, 2 the point */
  if (seed<.5){ float e = 43.-.0105*(y-3.)*(y-3.)-x, w = 7.5-.06*abs(y-3.);                                                                     // e: distance from the cutting edge
    if (e<w){t = e<1.6 ? 1. : fract((y+x*.6)/19.)<.3 ? .8 : .6; } else if (e<w+1.1) t = .0; else {t = y<3.-.1*x ? .4 : .2; float c = abs(e-w-4.2);
      if (c<.75&&abs(y-4.)<24.||abs(y-4.)+abs(x-11.)*1.1<4.6&&abs(y-4.)+abs(x-11.)*1.1>2.6||abs(y-4.)<.7&&x>15.&&e>w+4.2) {mat = RED; t = .82;}} }
  else if (seed<1.5) t = y<(-x)*.75-4.5 ? .8 : .4; else t = x<0. ? .8 : abs(x)<.5 ? .2 : .55;
} else if (kind==${KIND.spark}){ mat = GOLD; t = v<.55&&u<.6 ? 1. : .5;
} else if (kind==${KIND.smear}){ float line = strands(u*13.+2.), fine = strands(u*31.+5.); if (v>.34+.72*line*(1.-.35*u)||u>.36&&fine>1.12-.85*(u-.36)-.55*v) discard;   // one thin hot edge; behind it red that darkens and breaks into strokes
  mat = RED; t = v<.2+.14*fine ? .82 : v<.42+.2*fine ? .6 : .4; if (u>.3&&fine<.3) t -= .2; if (u<.085-.085*v) {mat = GOLD; t = 1.;} else if (u<.13-.15*v) {mat = GOLD; t = .5;}
} else if (kind==${KIND.pole}){ mat = SHAFT; t = l>.25 ? .75 : l>-.2 ? .5 : .25;
  if (y>90.&&y<126.) {float q = fract((y+sin(radians(u))*2.2)/5.); if (q<.3) t = .0; else {mat = RED; t = l>.2 ? .4 : .2;}}                               // wrapped grip
} else if (kind==${KIND.panel}){ mat = HAIR; float a = cos(radians(u)); t = l>.2 ? .66 : l>-.2 ? .5 : .34; if (v>.12&&v<.8&&abs(a-.3)<.1) t = .2; if (v>.45&&v<.72&&abs(a+.35)<.28*sin((v-.45)*11.6)) t = .84;     // hair in front of the shoulder
} else if (kind==${KIND.tail}){ mat = HAIR; float a = cos(radians(u)); t = l>-.1 ? .66 : .5; if (abs(a+.1)<.09&&v>.08&&v<.9) t = .2; if (abs(a-.45)<.26*sin(v*3.14)&&fract(v*2.3+.2)<.55) t = .84;     // two loose ribbons of hair
} else if (kind==${KIND.tights}){ mat = TIGHTS; float a = cos(radians(u)), f = -sin(radians(u)), k = v-.5;                                      // a: across the leg, f: 1 on its front; the knee is at v = .5
  t = l>-.12 ? .6 : l>-.6 ? .4 : .2;
  if (v<.47&&abs(a+.42-.5*(v-.4))<.2*smoothstep(.485,.42,v)||k>.045&&abs(a+.36+.5*(k-.1))<.2*smoothstep(.045,.11,k)*smoothstep(.36,.2,k)) t = f>-.2 ? .8 : t; if (f<-.2&&k>.04&&abs(a-.4+.6*(k-.1))<.17*smoothstep(.045,.11,k)*smoothstep(.32,.17,k)) t = .8;   // one long light, broken at the knee
  if (f>.1&&k>-.035&&k<.05&&abs(a-.2+3.*k)<.17*(1.-abs(k-.005)/.045)) t = .2;                                                                        // the knee: one slanting mark
  if (f<-.4&&abs(k-.12*a)<.007&&abs(a)<.5) t = .2;                                                                                        // crease behind it
} else if (kind==${KIND.foot}){ mat = BOOT; if (back) t = .15; else {                                                                               // upper of the boot
  t = l>-.12 ? .6 : .4; if (z>3.2+.7*abs(y+1.)&&y<2.+.35*z&&x>1.5-.6*(y+4.)) t = .4; if (z>7.&&x>2.2+.3*(z-12.)) t = .4;                                  // shadow behind the ribbon and on the outer side of the toe
  if (z>8.&&z<14.5&&y<5.&&abs(x+2.4)<1.2-.25*abs(z-11.)) t = .8; if (y<-9.&&abs(z+1.-.25*(y+14.))<.9&&x<0.) t = .8;
  if (y>5.75) t = .0; if (z<-4.&&abs(x)<.4) t = .2; if (seed>1.02-v) t = max(0.,t-.2); }   // seed 0 to 1: the shadow of the near boot climbs up the far one
} else if (kind==${KIND.sole}){ mat = BOOT; t = l>.1&&!back ? .6 : .4; if (seed>1.5){ t = l>-.1 ? .6 : .4; if (v<.13) t = 0.; } else if (z<6.) t = .2; if (mod(seed,2.)>.5) t = max(0.,t-.2);     // seed from 2: the heel
} else if (kind==${KIND.lace}){ mat = BOOT; t = l>-.2 ? 1. : .8; if (seed>.5) t -= .2;
}
`;

/* The shapes were measured on the first avatar, whose body is too long. squash moves everything below the neck up; the paint keeps the old heights */
/* The head is drawn at its first size and made smaller; the legs are longer by LIFT: 5.5 heads tall, as in the videos */
const HEAD_SIZE = .8, LIFT = 8, HEAD_AT = 64;
const squash = y => y>60 ? 60+(y-60)*.85 : y;
function makeCharacter(){
  const parts = [], onHead = [], put = (s, head) => {parts.push(s); if (head) onHead.push(s); return s};
  const still = new Shape(8,9,KIND.tuft); tube(still,along([[2.6,16,5],[3.6,12.8,5.4],[6,10.2,5.6]],8),along([[1.1],[1.2],[.2]],8).map(q => q[0]),[1,0,0]); still.fixed = true;
  put(loft(KIND.face,HEAD,{n:84,m:61,push:p => {const [x,y,z] = p; if (z>0) p[2] += profile(y)*exp(-((x/(y<52.2 ? 1.4 : 2.8))**2))-.7*exp(-(((abs(x)-6)/3)**2)-((y-43)/3)**2)}}),1);
  put(loft(KIND.hair,HAIR,{n:36,m:91}),1); put(still,1); for (const s of [-1,1]) put(ball(KIND.ear,[s*13.9,47.2,-4.9],[1.2,3.4,2.1]),1);
  /* A small bow of flat ribbon: two loops that open outwards, two loose ends, a knot. Its own space: x across, y down, z to the front */
  const tie = (size,ends,head) => {const q = (pts,w,flat) => {const n = 8, o = put(new Shape(n,9,KIND.bow),head); tube(o,along(pts,n).map(p => V.mul(p,size)),along(w.map(v => [v*size]),n).map(v => v[0]),[0,1,0],flat); o.fixed = true; return o};
    return [...[-1,1].flatMap(s => [q([[0,0,.2],[s*1.6,-.1,.7],[s*3.6,-.3,.6],[s*4,-.35,.4]],[.7,1.2,2,1.7],.3),...(ends ? [q([[0,.2,0],[s*1.2,ends*.4,.3],[s*2.1,ends,.1]],[.6,.8,.95],.3)] : [])]),q([[-.9,0,.7],[0,0,.9],[.9,0,.7]],[.9,1.1,.9],.7)]};
  const headAt = curve(HAIR), onHair = (deg,y,out) => {const [w,a,b] = headAt(y); return ringPoint(w+out,a+out,b+out,y,deg*rad,.86)}, bows = [];
  const place_ = (list,m) => list.forEach(o => {o.matrix = m}), pin = (list,m) => {place_(list,m); list.forEach(o => {o.pin = m}); bows.push(list)};
  pin(tie(2.15,0,1),Mat.mul(Mat.move(0,14.6,8.2),Mat.pitch(-20)));
  for (const s of [-1,1]){
    const band = put(new Shape(16,7,KIND.band),1); {const at = v => [6+62*v**.85,lerp(14.9,37.5,v)], P3 = v => onHair(...at(v),1);
      sheet(band,(a,v) => {const c = P3(v), T = V.unit(V.sub(P3(v+.03),P3(max(0,v-.03)))), N = V.unit([c[0],(c[1]-30)*.8,c[2]]), W = V.unit(V.cross(N,T)), p = V.add(c,V.mul(W,(a-.5)*2*lerp(2.6,4.6,v))), g = max(15.2,p[1]); return onHair(s*atan2(p[0],p[2])/rad,g,1.1)},s)} band.fixed = true;   // flat bands, wider down to the temples
    /* the ear is a broad triangle, turned by 33 degrees so that it also has width from the side: its outer edge lies further back */
    const A = [cos(33*rad),0,-s*sin(33*rad)], EAR = [[s*11.2,26,1.5],[s*12.6,16,1],[s*15.4,7,0],[s*18.6,-2.5,-1],[s*22,-13,-2.4]], WIDE = [[12],[11.8],[9],[5.2],[.2]], ear = put(new Shape(20,17,KIND.edge,s),1); tube(ear,along(EAR,20),along(WIDE,20).map(q => q[0]),A.map(v => v*s),along([[5],[4.6],[3.6],[2.2],[.2]],20).map(q => q[0])); ear.fixed = true; ear.seed = 1; ear.side = s;
    const mid = curve(EAR.map((p,i) => [i,...p])), wide = curve(WIDE.map((p,i) => [i,...p])), frill = put(new Shape(4,81,KIND.frill,10),1);
    sheet(frill,(a,v) => {const k = 3.75-3.6*a, c = mid(k), w = wide(k)[0]; return V.add(c,V.add(V.mul(A,s*(w-.8+7.4*v*(.6+.4*sin(PI*min(1,a*1.6))))),[0,-1.6*v,0]))},s); frill.fixed = true; frill.side = s;
    pin(tie(1.05,5,1),Mat.mul(Mat.move(s*17.6,27.5,4.4),Mat.mul(Mat.yaw(s*35),Mat.roll(s*-55))))}
  const earrings = [-1,1].map(s => [[-1.45,-1.45],[1.45,-1.45],[-1.45,1.45],[1.45,1.45]].map(([a,b]) => put(ball(KIND.gold,[a,4.2+b*1.1,0],[1.65,1.65,1.1]))));
  /* Long hair: seven locks over the end of the hood. [angle from the middle of the back, end, half width, how far the end swings outwards] */
  const LOCKS = [[-72,170,9,15],[72,177,9,16],[-50,188,9.6,11],[50,181,9.6,11],[-25,186,10,7],[25,190,10,7],[0,178,10.4,0]].map(([deg,end,w,far],i) => ({deg,end,w,far,i,s:put(new Shape(26,13,KIND.lock,i%3/2))})), hairAt = curve(HOOD);
  const ENDS = [[2,[0,4],199,1.85,8],[6,[5],188,1.5,-3],[3,[1],177,1.4,-3]];
  const hood = put(loft(KIND.hood,HOOD,{n:44,m:65})), body = put(loft(KIND.body,BODY,{n:64,m:97,e:.92,push:p => {const k = step(p[1],108,150)*.06*cos(12*atan2(p[0],p[2])); p[0] *= 1+k; p[2] *= 1+k}}));
  /* The outer skirt: three large folds on each side, [from, to (degrees from the front), waves of the frill]. EDGE, with hard corners: [degrees, height of the edge, how far it stands off]; gathered up high at the side, low in front and behind */
  const FOLDS = [[25,72,3],[66,114,4],[104,184,5]], EDGE = [[8,122,.9],[36,144,1.04],[47,131,1.02],[57,135,1.08],[77,121,1.17],[88,116,1.2],[96,117,1.2],[108,127,1.18],[118,135,1.16],[136,137,1.12],[160,139,1.04],[184,139,1]], HEM = deg => {let i = 1; while (i<EDGE.length-1&&deg>EDGE[i][0]) i++; const A = EDGE[i-1], B = EDGE[i], q = (deg-A[0])/(B[0]-A[0]); return [lerp(A[1],B[1],q),lerp(A[2],B[2],q)]};
  const folds = [-1,1].flatMap(s => FOLDS.map((f,k) => ({s,f,k,cloth:put(new Shape(11,26,KIND.drape,k)),frill:put(new Shape(4,f[2]*10+1,KIND.frill,f[2]))}))), under = [-1,1].map(s => ({s,cloth:put(new Shape(8,33,KIND.drape,3))}));
  const peplum = put(new Shape(5,49,KIND.peplum)), puff = curve([[90,9.4,8.6,8.6],[93,12.5,10,11],[96.5,20,13.6,15.4],[101,26.4,17.6,20.6],[108,33.2,21.6,27],[117,37,23.6,32],[128,37.4,23.6,33.6],[142,34,21.8,33]]);
  const bow = [-1,1].map(s => ({s,low:put(new Shape(9,21,KIND.loop)),up:put(new Shape(7,17,KIND.loop)),end:put(new Shape(18,13,KIND.ribbon,s))}));
  const flatShape = (kind,rows,thick) => {const n = 24, f = curve(rows), pts = [], w = []; for (let i=0;i<n;i++){const y = lerp(rows[0][0],rows.at(-1)[0],i/(n-1)), [l,r] = f(y); pts.push([(l+r)/2,y,0]); w.push(max(.1,(r-l)/2))} const s = tube(new Shape(n,13,kind),pts,w,[1,0,0],w.map(v => min(thick,v))); s.fixed = true; return put(s)};
  /* The halberd in its own space: the shaft runs down y, the middle of the head is 0, the cutting edge points to x. The paint uses the same curves: bladeOut is the cutting edge */
  const bladeOut = y => 43-.0105*(y-3)*(y-3), bladeIn = y => y<-7 ? lerp(1,bladeOut(-29),clamp((-7-y)/22)**.72) : y>8 ? lerp(1,bladeOut(39),clamp((y-8)/31)**.62) : 1;
  const plate = (kind,y0,y1,left,right,thick,seed,n=40) => {const s = new Shape(n,13,kind,seed), mid = []; for (let i=0;i<n;i++){const y = lerp(y0,y1,i/(n-1)), l = left(y), r = right(y), w = max(.06,(r-l)/2), c = (l+r)/2; mid.push([c,y,0]); for (let j=0;j<13;j++){const a = 2*PI*j/12, p = [c+w*cos(a),y,min(thick,w)*sin(a)]; s.set(i,j,p,p,a/rad,i/(n-1))}} s.fixed = true; return put(s.close(mid))};
  const rod = (list,n) => {const f = curve(list), r = y => f(y)[0]; return plate(KIND.pole,list[0][0],list.at(-1)[0],y => -r(y),r,9,0,n)};
  const via = list => {const f = curve(list); return y => f(y)[0]};
  const halberd = [
    rod([[-15,1.9],[-12,3.6],[-9,3.2],[9,3.2],[12,3.8],[15,2]],28), rod([[14,2],[40,2],[43.4,2.2],[45,3.9],[47,4.2],[49,3.9],[50.6,2.2],[54,2],[86,2],[132,2],[135,2.2],[136.6,3.6],[138,3.6],[139.6,2.2],[146,2],[154,1.9],[155.6,3.4],[158,3.2],[160,2],[170,.1]],120),
    plate(KIND.steel,-29,39,bladeIn,bladeOut,1.6,0,64), plate(KIND.steel,-9,17,via([[-9,-1.5],[-5,-9],[0,-15],[5,-19.5],[10,-22.5],[17,-25]]),via([[-9,-1],[0,-1],[4,-3],[8,-11],[12,-18.5],[17,-24.9]]),1.4,1,30), plate(KIND.steel,-50,-13,via([[-50,-.1],[-40,-2.2],[-28,-4.6],[-23,-5.6],[-20,-2],[-13,-1.8]]),via([[-50,.1],[-40,2.2],[-28,4.6],[-23,5.6],[-20,2],[-13,1.8]]),1.3,2,40)];
  /* The smear of a fast blow: from the point to the inner corner of the blade, along the way the head has just come */
  const smear = put(new Shape(56,9,KIND.smear));
  /* A blow into the floor throws up a fan of splinters. P.blast: the place, and k from 0 to 1 while they fly out and thin. [degrees from the right, length, width] */
  const sparks = [[38,58,6],[66,40,5],[101,66,7],[132,54,6],[163,38,6]].map(([deg,len,w]) => ({c:cos(deg*rad),s:sin(deg*rad),len,w,shard:put(new Shape(8,5,KIND.spark))}));
  const chains = [0,1].map(() => put(new Shape(16,5,KIND.chain)));
  /* Hair tails: a bundle of locks each: [round the head, away from the head, thickness, length, tone]. The last one is a stray strand */
  const BUNDLE = [[0,0,1,1,.6]];
  const TONE = BUNDLE.map(b => b[4]), tails = [-1,1].map(s => ({s,nodes:null,locks:BUNDLE.slice(0,1).map((b,i) => put(new Shape(30,11,KIND.tail,TONE[i])))}));
  /* Hand: x across the palm, y to the fingertips, z out of the palm. Fingers: index, middle, ring, little, then the thumb */
  const palmShape = () => {const s = tube(new Shape(12,13,KIND.hand),along([[0,-1,0],[0,1,0],[0,3.4,0],[0,5.6,0],[0,7.2,0]],12),along([[1.7],[2],[3],[3.5],[2.9]],12).map(q => q[0]),[1,0,0],along([[1.5],[1.5],[1.5],[1.2],[.7]],12).map(q => q[0])); s.fixed = true; return s};
  const FINGERS = [[2.7,6,6.9],[.95,6.5,7.9],[-.85,6.3,7.3],[-2.55,5.5,5.7]];
  /* spread: fan, curl: bend of the joints, grip: 1 puts the thumb back, as on a hip */
  const fingerLine = (j, s, o, c, g) => {
    if (j===4) return [[1.2,.8,.2],[lerp(3+.5*o,3.4,g),lerp(3.4,2.4,g),.5],[lerp(3.7+1.9*o,4.7,g),lerp(6.2,4,g),.9+c*.6],[lerp(3.9+2.7*o,5.5,g),lerp(8.8,5.4,g),1+c*1.8]].map(p => [p[0]*s,p[1],p[2]]);
    const [x,y,len] = FINGERS[j], fan = (1.4-j)*.21*o, out = [[x*.85,y-1.6,0],[x,y,0]]; let p = out[1], a = 0; [[.46,.75],[.3,1.15],[.24,.8]].forEach(([l,b]) => {a += b*c*(1+.13*(j-1)); const q = l*len; p = [p[0]+sin(fan)*cos(min(a,1.5))*q,p[1]+cos(fan)*cos(a)*q,p[2]+sin(a)*q]; out.push(p)}); return out.map(p => [p[0]*s,p[1],p[2]])};
  const FINGER_R = along([[1],[1],[1],[.95],[.62]],12).map(q => q[0]), THUMB_R = along([[1.3],[1.25],[1],[.45]],12).map(q => q[0]);
  const panels = [-1,1].map(s => ({s,p:put(new Shape(30,13,KIND.panel,s+1))})), HAND = 1.2;
  const arms = [-1,1].map(s => ({s,frill:put(new Shape(5,33,KIND.cuff,0)),glove:put(new Shape(14,25,KIND.cuff,1)),bow:tie(1,0),wrist:tie(.95,0),sleeve:put(new Shape(20,17,KIND.sleeve,s>0 ? 1 : 0)),fore:put(new Shape(20,11,KIND.arm)),fingers:Array.from({length:5},(_,j) => put(new Shape(12,9,KIND.hand,s*(j+1)))),palm:put(palmShape()),cuff:null}));
  /* The boot, in the space of the foot: y down, z to the toe, the floor at FLOOR. rows: [y, half width, front, back], one ring for each. lean: heel higher than toe */
  const collar = tie(.85,4);
  const FLOOR = 11.6, TILT = .27, lean = (y,z) => -4.2*(1-step(z,-2,9))*step(y,-5,6.4);
  const rings = (kind,rows,m,e,push,seed) => {const s = new Shape(rows.length,m,kind,seed); s.rest = []; s.mid = rows.map(([y,,a,b]) => [0,y,(a-b)/2]); rows.forEach(([y,w,a,b],i) => {for (let j=0;j<m;j++){const th = -PI+2*PI*j/(m-1), p = push(ringPoint(w,a,b,y,th,e),th); s.rest.push(p); s.set(i,j,p,p,th/rad,i/(rows.length-1))}}); return s};
  const narrow = p => {p[0] *= (.8+.16*step(p[2],-4,6))*(1-.16*step(p[2],9,18)); return p};
  const cuff = curve([[0,7.4],[24,3.2],[66,-2.6],[100,-2.4],[150,-3.6],[180,-4.2]]);                                                            // V notch between two points in front, higher behind
  const boot = () => rings(KIND.foot,along([[-20,5.9,6.2,7.2],[-14,4.7,4.8,5.6],[-8,3.5,4.2,3.8],[-3.4,3.8,5.4,4.4],[-.4,4.3,9,5.4],[2,4.7,12.8,5.8],[3.6,5,15.8,6],[5.2,5.2,17,6],[6.8,5.2,17.1,5.8]],22),41,.8,(p,th) => {const y = p[1], k = 1-step(y,-20,-9), h = cuff(abs(th)/rad)[0]; narrow(p); p[1] += lean(y,p[2])+h*k; if (h<0) {p[0] *= 1-.03*h*k; p[2] *= 1-.03*h*k} return p});
  const platform = () => rings(KIND.sole,[[6.6,5.7,17.3,-.4],[7,5.9,17.6,-1.6],[9,5.7,17.5,-3.4],[11,5.3,17.1,-5],[FLOOR,5,16.7,-5.4],[FLOOR,.05,8,-7.9]],25,.8,p => {if (p[1]<8) p[1] += lean(6.4,p[2]); return narrow(p)});
  const heel = () => rings(KIND.sole,[[1.6,4.3,1.6,6.2],[4.2,3.7,-.6,6.2],[7.5,2.9,-1.6,5.8],[11.2,2.7,-1.6,5.8],[FLOOR,2.6,-1.7,5.7],[FLOOR,.05,-3.6,3.7]],17,.7,p => p,2);
  const legs = [-1,1].map(s => ({s,tights:put(new Shape(30,17,KIND.tights)),foot:put(boot()),sole:put(platform()),heel:put(heel()),laces:[put(new Shape(9,5,KIND.lace)),put(new Shape(9,5,KIND.lace))]}));
  const ring = put(new Shape(97,13,KIND.ring)); {const p = [], R = 86; for (let i=0;i<97;i++){const a = 2*PI*i/96; p.push([R*sin(a),70-R*cos(a),0])} tube(ring,p,p.map(() => 5.6),[0,0,1]); ring.fixed = true}
  /* outlines are drawn between groups, so parts of one thing share a number */
  let g = 0; const group = list => {g++; for (const s of list) s.group = g}; for (const s of parts) if (!s.group && ![...earrings.flat(),...chains].includes(s) && !arms.some(a => a.fingers.includes(s)||a.palm===s||a.fore===s) && !legs.some(l => l.foot===s||l.sole===s||l.heel===s||l.laces.includes(s))) group([s]); earrings.forEach(group); group(chains); arms.forEach(a => {group([a.palm,a.fore]); group(a.fingers.slice(0,4)); group(a.bow); group(a.wrist); group([a.fingers[4]])}); legs.forEach(l => {group([l.foot]); group([l.sole,l.heel]); group(l.laces)}); hood.group = parts[1].group; bows.forEach(group); group(collar); LOCKS.forEach(q => group([q.s])); panels.forEach(q => {q.p.group = hood.group}); [...earrings.flat(),...chains].forEach(s => {s.on = false}); halberd.forEach(s => {s.group = halberd[0].group});

  /* Two bones with a joint: where the joint is when both ends are given. pole: the side it points to */
  const joint = (a, c, l1, l2, pole) => {const v = V.sub(c,a), d = clamp(V.len(v),abs(l1-l2)+.5,l1+l2-.05), u = V.unit(v), k = (l1*l1+d*d-l2*l2)/(2*d), h = sqrt(max(0,l1*l1-k*k)), p = V.unit(V.sub(pole,V.mul(u,V.dot(pole,u)))); return [V.add(a,V.add(V.mul(u,k),V.mul(p,h))),V.add(a,V.mul(u,d))]};
  const UP = 26, FORE = 25.5, THIGH = 52.2, SHIN = 52.2, state = {yaw:null,lag:0,lagV:0,tip:0,tipV:0,skirt:0,skirtV:0,fall:[0,0],fallV:[0,0]}; let bones = {};
  /* Hair at rest, in the space of the head: distance from the middle and height */
  const HANG = [[16,33],[20,38],[25,47],[30.5,60],[35.5,75],[40,91],[44,109],[46.5,127],[47,146],[43,163]], THICK = [2,3.1,3.8,4,4,3.9,3.8,3.6,3.3,3];
  const hang = (s,i,H) => Mat.at(H,[s*HANG[i][0],HANG[i][1],-7-i*2.1]);

  /* The halberd held in both hands: at, its middle between the hands, in the space of the chest; up, to the head, and edge, in the scene */
  /* weapon.hands: how firmly each hand holds, 0 is free; loose: the shaft rolls through that hand, which keeps its own direction; plant 1: the lower end stands on the floor */
  const REACH = 58, LIES = 219, SHAFT_LOW = 174, GROUND = 226, chestOf = P => Mat.mul(Mat.mul(Mat.mul(Mat.mul(Mat.move(P.x,P.y,P.z||0),Mat.yaw(P.yaw)),Mat.move(0,-LIFT,0)),Mat.about([0,104,0],Mat.roll(P.hip),Mat.yaw(P.hipYaw))),Mat.about([0,92.3,0],Mat.roll(P.waist),Mat.yaw(P.twist),Mat.pitch(P.bow)));
  const wielded = P => {const w = P.weapon, up = V.unit(w.up), x = V.unit(V.sub(w.edge,V.mul(up,V.dot(w.edge,up)))), y = V.mul(up,-1), c = w.scene ? V.add(V.mul(Mat.at(chestOf(P),[0,80,0]),1),[w.at[0],w.at[1]-80,w.at[2]]) : Mat.at(chestOf(P),w.at); const reach = lerp(w.reach||REACH,SHAFT_LOW-(GROUND-c[1])/max(.5,-up[1]),w.plant||0); 
    /* inside: on the way into this move the axe may swing wider than the picture: then it is held a little further in */
    const ends = [c[0]+up[0]*(reach+53),c[0]+up[0]*reach+x[0]*31,c[0]-up[0]*(SHAFT_LOW-reach)], out = [min(...ends)+108,108-max(...ends)]; if (w.inside&&(out[0]<0||out[1]<0)) c[0] += out[0]<0&&out[1]<0 ? (out[1]-out[0])/2 : out[0]<0 ? -out[0] : out[1];
    return {up,c,m:Mat.axes(V.add(c,V.mul(up,reach)),x,y,V.cross(x,y))}};

  /* Places everything for a pose. dt: time since the last call, for hair and cloth; 0 puts them at rest */
  function place(P, dt, t){
    const ground = Mat.mul(Mat.move(P.x,P.y,P.z||0),Mat.yaw(P.yaw)), root = Mat.mul(ground,Mat.move(0,-LIFT,0)), pelvis = Mat.mul(root,Mat.about([0,104,0],Mat.roll(P.hip),Mat.yaw(P.hipYaw))), chest = Mat.mul(pelvis,Mat.about([0,92.3,0],Mat.roll(P.waist),Mat.yaw(P.twist),Mat.pitch(P.bow))), head = Mat.mul(chest,Mat.about([0,60,-2],Mat.yaw(P.head[0]+faceHold(P.yaw+P.twist+P.hipYaw+P.head[0])),Mat.roll(P.head[2]),Mat.pitch(P.head[1]))), skull = Mat.mul(head,Mat.about([0,60,-2],Mat.scale(HEAD_SIZE)));
    const b = P.breath, yaw = P.yaw, hYaw = P.yaw+P.twist+P.hipYaw+P.head[0];
    if (state.yaw===null || !dt){state.yaw = yaw; state.lag = state.skirt = state.tip = hYaw; state.lagV = state.skirtV = state.tipV = 0; tails.forEach(q => {q.nodes = null}); arms.forEach(a => {a.cuff = null})}
    const turn = yaw-state.yaw, jump = abs(turn)>180 ? round(turn/360)*360 : 0; state.lag += jump; state.skirt += jump; state.tip += jump; if (jump) tails.forEach(q => q.nodes && q.nodes.forEach(a => {a.a += jump})); state.yaw = yaw; const speed = max(dt ? clamp(abs(turn-jump)/dt/560) : 0,P.flare||0);   /* flare: a fall lifts hair and cloth like a turn */ state.speed = speed;
    for (let q=dt;q>1e-6;q-=1/60){const h = min(q,1/60); state.lagV += ((hYaw*.5+yaw*.5-state.lag)*70-state.lagV*9)*h; state.lag += state.lagV*h; state.tipV += ((hYaw*.5+yaw*.5-state.tip)*40-state.tipV*6.5)*h; state.tip += state.tipV*h; state.skirtV += ((yaw-state.skirt)*150-state.skirtV*14)*h; state.skirt += state.skirtV*h}
    /* When she leans far over, the long hair does not stay square to her back: it falls towards the ground, late, and swings out */
    {const dn = Mat.dir(chest,[0,1,0]), much = .8*step(hypot(dn[0],dn[2]),.14,.42), goal = [dn[0]*much,dn[2]*much*.6]; if (!dt||!state.fall){state.fall = goal; state.fallV = [0,0]} for (let q=dt;q>1e-6;q-=1/60){const h = min(q,1/60); goal.forEach((g,i) => {state.fallV[i] += ((g-state.fall[i])*45-state.fallV[i]*8)*h; state.fall[i] += state.fallV[i]*h})}}
    const veilTurn = clamp(state.lag-yaw,-38,38), tipTurn = 56*Math.tanh((state.tip-yaw)/56), late = y => lerp(veilTurn,tipTurn,step(y,95,185)), skirtTurn = clamp(state.skirt-yaw,-16,16);
    const view = hYaw+faceHold(hYaw); for (const s of onHead) s.matrix = s.pin ? Mat.mul(skull,s.pin) : s.side ? Mat.mul(skull,Mat.mul(Mat.move(0,0,(s.side*sin(view*rad)>0 ? 2.8 : -3)*step(abs(sin(view*rad)),.72,1)),Mat.about([s.side*13.5,0,.8],Mat.yaw(earHold(view+s.side*33))))) : skull; place_(collar,Mat.mul(chest,Mat.move(0,65.8,7.6)));
    earrings.forEach((e,i) => {const at = Mat.at(skull,[(i ? 1 : -1)*15,50,4.4]), m = Mat.mul(Mat.mul(Mat.move(...at),Mat.scale(.86)),Mat.mul(Mat.yaw(hYaw),Mat.roll(clamp(veilTurn*.6,-20,20)+2*sin(t*2+i)))); for (const s of e) s.matrix = m});
    legs.forEach((l,i) => {const s = l.s, f = P.foot[i], hip = Mat.at(pelvis,[s*10.4,117,0]), space = f.local ? ground : Mat.id, turn = f.local ? P.yaw : 0, goal = Mat.at(space,f.at), pole = Mat.dir(Mat.yaw(P.yaw+(P.knee||0)+s*9),[0,0,1]), [knee,ankle] = joint(hip,goal,THIGH,SHIN,pole);
      const pts = along([hip,V.mix(hip,knee,.3),V.mix(hip,knee,.72),knee,V.add(V.add(V.mix(knee,ankle,.34),V.mul(pole,-1.8)),V.mul(Mat.dir(Mat.yaw(P.yaw),[1,0,0]),s*1.3)),V.mix(knee,ankle,.7),ankle],30), r = along([[9.6],[8.9],[6.6],[4.9],[5.9],[3.6],[2]],30).map(q => q[0]), side = Mat.dir(Mat.yaw(P.yaw),[1,0,0]); tube(l.tights,pts,r,side); 
      const F = Mat.mul(Mat.move(...ankle),Mat.mul(Mat.yaw((f.yaw||0)+turn+s*6),Mat.pitch(f.pitch||0))), d = V.unit(V.sub(ankle,knee)), fore = Mat.dir(F,[0,0,1]), front = V.unit(V.sub(fore,V.mul(d,V.dot(fore,d)))), S = Mat.axes(ankle,V.cross(d,front),d,front);
      /* the feet are seen a little from above: what points to the viewer sinks, what points away rises. So the foot has length from the front, and the heel stands free from behind */
      const above = (p,k) => [p[0],p[1]+TILT*k*(p[2]-ankle[2]),p[2]], bend = p => {const k = step(p[1],-10,-2); return above(V.mix(Mat.at(S,p),Mat.at(F,p),k),k)}, rigid = p => above(Mat.at(F,p),1), across = Mat.dir(F,[1,0,0]);                       // the shaft follows the shin, the rest the foot
      warp(l.foot,bend); warp(l.sole,rigid); warp(l.heel,rigid);
      l.laces.forEach((q,i) => {const k = i ? 1 : -1; tube(q,along([[-3.8*k,-10,1.4],[-2.6*k,-8,3.5],[0,-5.4,5.2+i*.5],[2.9*k,-3.2,6.4],[4.7*k,-1.2,5.4],[6.4*k,1.6+i,5]],9).map(bend),[.7,.8,.85,.85,.85,.9,1,1.1,1.1],across,.5)});
      l.now = [hip,knee,ankle]});
    legs.forEach((l,i) => {const a = l.now[2], b = legs[1-i].now[2], far = (1-step(abs(a[0]-b[0]),13,20))*step(b[2]-a[2],3,9); l.foot.seed = l.sole.seed = far; l.heel.seed = far*.99+2; for (const q of l.laces) q.seed = far});

    /* Body: pelvis below, chest above, a soft bend between. The skirt swings after the hips and opens when she spins */
    const clear = (out,y,share) => {for (const {now:[h,k]} of legs){const q = clamp((out[1]-h[1])/(k[1]-h[1]||1),-.12), cx = lerp(h[0],k[0],q), cz = lerp(h[2],k[2],q), dx = out[0]-cx, dz = out[2]-cz, d = hypot(dx,dz)||1, least = (12.3-1.6*q)*share; if (d<least){const m = Mat.at(pelvis,[0,y,0]), ux = out[0]-m[0], uz = out[2]-m[2], u = hypot(ux,uz)||1; out[0] += ux/u*(least-d); out[2] += uz/u*(least-d)}} return out};
    warp(body,o => {const p = [o[0],squash(o[1]),o[2]], k = step(o[1],88,107), low = step(o[1],110,143), lift = b*1.5*(1-step(p[1],74,106)), wide = 1+b*.028*step(p[1],64,74)*(1-step(p[1],82,96)); let q = [p[0]*wide,p[1]-lift,p[2]*wide]; const a = V.mix(Mat.at(chest,q),Mat.at(pelvis,q),k); if (!low) return a;
      const r = Mat.at(Mat.mul(pelvis,Mat.yaw(skirtTurn*low)),[p[0]*(1+.3*speed*low),p[1]-5*speed*low,p[2]*(1+(p[2]>0 ? .06 : .4)*speed*low)+low*P.skirt+.6*low*sin(t*1.8+p[0]*.2)]); return clear(V.mix(a,r,low),p[1],step(o[1],104,126))});
    /* how far the long hair parts into strands: only at speed and only while it is seen from the side */
    const hairYaw = (yaw+.5*late(154))*rad, part = step(abs(tipTurn)/32,.15,1)*step(-Math.cos(hairYaw),.8,.25)*step(Math.cos(hairYaw),.95,.5);
    /* Standing, seen from the side or from behind, the long hair gathers to a narrower fall, so the bow shows beside it */
    const gather = step(Math.cos(hairYaw),.62,.12)*(1-min(1,speed*1.6)), slim = y => 1-gather*(.46*step(y,66,118)-.2*step(y,128,180));
    /* At speed and seen from behind it is no cloak: narrow over the shoulders, then the locks gather to strands with air between them. rush: how much */
    const rush = step(speed,.06,.5)*step(Math.cos(hairYaw),.5,-.5);
    const trail = o => {const y = o[1], p = [o[0],squash(y),o[2]], k = step(y,50,72), low = step(y,62,106+36*min(1,speed)), q = [p[0]*slim(y)*(1+.48*speed*low*step(y,84,140)-.2*rush*step(y,58,76)*(1-step(y,100,140)))+clamp(P.wind,-6,6)*.7*low*(1+.25*sin(t*1.5)),y-20*speed*step(y,84,176)-b*1.2*k,p[2]*(1+.5*speed*low)-low*(1+1.1*sin(t*1.6+p[0]*.11))]; const r = Mat.at(Mat.mul(chest,Mat.yaw(late(y)*low)),q), f = max(0,y-62)*step(y,62,96); r[0] -= state.fall[0]*f; r[2] -= state.fall[1]*f; return V.mix(Mat.at(skull,p),r,k)};
    /* Nothing hangs through the floor: what would reach below it lies on it and spreads out */
    const lie = p => {const e = p[1]-LIES; if (e<=0) return p; const x = p[0]-P.x; return [p[0]+(x<0 ? -1 : 1)*e*.9,LIES+1.5*Math.tanh(e/6),p[2]-e*.3]};
    /* long hair lies on the skirt, never in it */
    const over = p => lie(onSkirt(p)), onSkirt = p => {const q = Mat.unat(pelvis,p), k = step(q[1],94,118); if (!k||q[2]>12) return p; const d = hypot(q[0]/(37*k),q[2]/(34*k)); return d>=1||d<.05 ? p : Mat.at(pelvis,[q[0]/d,q[1],q[2]/d])};
    /* Standing and seen from behind, the long hair is no straight column: in at the waist, one soft S to the side, and below the bow the ends fan out, each with its own curve */
    const sway = (p,v,i) => {if (gather<=0) return p; const d = LOCKS[i].deg/72, f = gather*step(v,.3,1); p[0] += gather*(-3*step(v,.16,.5)+11*step(v,.45,1))+f*v**3*(d*12+[-3,-7,5,-3,-3,4,0][i]); p[1] += f*[-16,2,4,-10,10,0,14][i]; return p};
    warp(hood,trail);
    const flying = LOCKS.map(({deg,end,w,far,i,s}) => {const P1 = [], R = []; for (let q=0;q<26;q++){const v = q/25, y = lerp(54,end,v), f = step(v,.2,1)*v, [hw,ha,hb] = hairAt(min(y,130)), th = (180+deg*(1+.12*f))*rad, wave = sin(t*1.6-v*4.5+i*1.3), g = -4.4+8*step(v,0,.34)+(i%2 ? .8 : 0)+(i<4 ? 2.6 : 0)*step(v,.2,.62), o = ringPoint(hw+g,ha+g,hb+g,y,th,.86);
        o[0] += -Math.sign(deg)*far*(1-.45*speed)*step(v,.12,.8)*v**.6+(clamp(P.wind,-6,6)*1.5+2.6*wave)*f; o[2] -= f*(5+1.6*sin(t*1.3-v*3+i)); P1.push(sway(trail(o),v,i)); R.push(max(.45,w*(1+.5*speed*step(v,.2,.5)*(1-1.3*step(v,.5,.85)))*lerp(.5,1,step(v,0,.28))*(1-clamp((v-.5)/.5)**(2.1+1.6*part+1.7*rush))))} return {P1,R,x0:P1.map(p => p[0])}}), trailing = clamp(flying.reduce((m,l) => m+l.x0[25]-l.x0[0],0)/120,-1,1);
    /* Three strands: the locks left, in the middle and right. The one nearest to the viewer hangs low and close, those behind it stream further out and higher, so air shows between them */
    if (part>0) for (const [a,z] of [[-90,-40],[-30,30],[40,90]]){const own = LOCKS.map((l,i) => i).filter(i => LOCKS[i].deg>a&&LOCKS[i].deg<z), n = own.length;
      const tip = own.reduce((m,i) => flying[i].P1[25].map((x,c) => m[c]+x/n),[0,0,0]), back = clamp(-tip[2]/45,-1,1), out = trailing;
      own.forEach((i,r) => {const {P1,R} = flying[i]; P1.forEach((p,q) => {const v = q/25, f = part*step(v,.3,1)*v, mx = own.reduce((m,o) => m+flying[o].x0[q]/n,0); p[0] += (mx-p[0])*.45*f+out*f*(8+16*back); p[1] += f*(-10*back+(r-(n-1)/2)*8); R[q] = max(.45,R[q]*(1-.15*part*step(v,.3,.7)))})})}
    /* Standing, the locks do not each end in a point of their own: they close to three broad ends of unequal length, as one soft outline that falls to one side. [the leading lock, those that go with it, how low, how wide, how far to the side] */
    const calm_ = (1-min(1,speed*1.6))*step(Math.cos(hairYaw),.98,.66);
    if (calm_>0) for (const [lead,others,low,wide,aside] of ENDS){const L = flying[lead], all = [lead,...others], mid = L.P1.map((_,q) => [0,1,2].map(c => all.reduce((m,i) => m+flying[i].P1[q][c]*(i==lead ? 2 : 1),0)/(all.length+1))), y0 = L.P1[25][1];
      all.forEach((i,r) => {const {P1,R} = flying[i], own = P1[25][1]; P1.forEach((p,q) => {const v = q/25, f = calm_*step(v,.34,.95); p[0] += (mid[q][0]-p[0])*.86*f+aside*calm_*v**3; p[2] += (mid[q][2]-p[2])*.7*f+(r ? 2.5*f : 0); p[1] += calm_*v**2*(low-r*13-own);
        const w = r ? LOCKS[i].w*(1-clamp((v-.45)/.55)**1.8) : LOCKS[i].w*lerp(1,wide,step(v,.3,.62))*(1-clamp((v-.56)/.44)**1.9); R[q] = lerp(R[q],max(.45,w*lerp(.5,1,step(v,0,.28))),calm_)})})}
    /* Standing and seen from behind, the hair draws together over the knot of the bow, so a loop comes out on each side, and widens again below */
    if (gather>0) for (let q=0;q<26;q++){const v = q/25, f = .42*gather*step(v,.14,.36)*(1-step(v,.52,.85)), m = flying.reduce((n,l) => n+l.P1[q][0]/LOCKS.length,0), knot = Mat.at(pelvis,[0,108,-35])[0]; if (f) for (const {P1} of flying) P1[q][0] += (lerp(m,knot,.9)-P1[q][0])*f}
    if (rush>0) LOCKS.forEach(({deg},i) => {const {P1,R} = flying[i], k = deg/72, to = [-3,3,-1,1,-3,3,0][i]; P1.forEach((p,q) => {const v = q/25, f = rush*step(v,.3,1); p[0] += f*(-17*k*(1-1.25*step(v,.5,1))+to*5*v); p[1] += f*v*[-6,-2,2,8,-6,12,0][i]; R[q] = max(.45,R[q]*(1-.3*rush*step(v,.36,.6)*(1-step(v,.8,1))))})});
    LOCKS.forEach(({deg,end,s},i) => {const P1 = flying[i].P1.map(over), R = flying[i].R;
      const c = cos(deg*rad), e = sin(deg*rad); tube(s,P1,R,P1.map((_,q) => Mat.dir(Mat.mul(chest,Mat.yaw(late(lerp(54,end,q/25)))),[c,0,e])),.3)});
    /* Cloth round the hips. swing: how far a point follows the lag and the wind, 0 at the waist, 1 at the hem */
    /* From the side the far front panel would stand out before the near one as a thin torn edge: it goes back behind it */
    const ahead = Mat.dir(pelvis,[0,0,1])[0], hidden = s => step(-Mat.dir(pelvis,[s,0,0])[2],.5,.88), tuck = (p,s,f) => {const h = hidden(s)*min(1,f*1.8); return h ? [p[0]-ahead*17*h,p[1],p[2]] : p};
    const swing = (p,f) => Mat.at(Mat.mul(pelvis,Mat.yaw(skirtTurn*f)),[p[0]*(1+.26*speed*f),p[1]-6*speed*f,p[2]*(1+.34*speed*f)+f*P.skirt+.6*f*sin(t*1.8+p[0]*.2)]);
    const round_ = (deg,y,s,grow=0) => {const [w,a,b] = puff(y), c = cos(deg*rad); return [s*(w+grow)*sin(deg*rad),y,(c>0 ? a+grow : b+grow)*c]};
    const fall = (deg,v,s,grow=0) => {const [hem,off] = HEM(deg), c = cos(deg*rad), k = v**.8, out = (a,b) => lerp(a,b*off,k)+grow*k; return [s*out(9.4,33.5)*sin(deg*rad),91.5+(hem-91.5)*v**1.35,(c>0 ? out(8.6,23.6) : out(8.6,33))*c]};
    folds.forEach(({s,k,f:[from,to,waves],cloth,frill}) => {const at = (a,v) => fall(lerp(from-(k ? 0 : 9*(1-v)**2),to,a),v,s,k==1 ? -1.6 : (k ? 1-a : a)*1.6+(k ? 0 : a<.36 ? 2.6*a/.36 : a<.56 ? 2.6-4.6*(a-.36)/.2 : -2+3*(a-.56)/.44)*(1-hidden(s))), set = (p,v) => k>1 ? p : tuck(p,s,v);
      sheet(cloth,(a,v) => set(clear(swing(at(a,v),v),lerp(91.5,130,v),1.12*step(v,.3,.7)),v),-s);
      const a0 = k ? 0 : .56; sheet(frill,(a,v) => {const A = lerp(a0,1,a), p = at(A,1), D = V.unit(V.sub(at(min(1,A+.05),1),at(max(0,A-.05),1))), n = V.unit(V.sub([0,1,0],V.mul(D,D[1]))), r = V.unit([p[0],0,p[2]*1.3]), w = 3*v+1.9*v*sin(2*PI*a*waves), e = 1.1*v*cos(2*PI*a*waves); /* hangs square to the edge, in waves */ return set(clear(swing(p.map((c,i) => c+n[i]*(8.6*v-.8)+r[i]*w+D[i]*e),1),130,1.2),1)},-s)});
    under.forEach(({s,cloth}) => sheet(cloth,(a,v) => {const deg = lerp(26,182,a), y = lerp(96,150,v), k = sin(v*PI/2)**.7, c = cos(deg*rad); return tuck(clear(swing([s*lerp(10,29,k)*sin(deg*rad),y,lerp(9,c>0 ? 22.5 : 27,k)*c],v),y,1.1*step(v,.3,.7)),s,v*.4*step(c,-.2,.5))},-s));
    sheet(peplum,(a,v) => {const deg = lerp(16,344,a), front = max(0,cos(deg*rad)), y = 89+v*(9.5+5*front*front); return swing(round_(deg,y,1,1.7+.5*v),.1*v)},-1);
    const broad = d => {const [x,,z] = V.unit([d[0],0,d[2]]); if (abs(x)>.62) return d; const k = x<0 ? -1 : 1; return [.62*k,d[1],(z<0 ? -1 : 1)*.785]};   // cloth never shows only its edge
    /* Seen from the side the loops would point at the viewer like open pipes: there they fold back behind her, shorter, the far one higher. aside: how much; fold: turns a point of the loop round its root */
    /* Seen from behind, straight or obliquely, the whole bow opens across the view: a loop and a tail to each side, the knot under the hair. open_: how much */
    bow.forEach(({s,low,up,end}) => {const turn = Mat.mul(pelvis,Mat.yaw(skirtTurn*.6)), side = Mat.dir(turn,[s,0,0]), rear = Mat.dir(turn,[0,0,-1]), calm = 1-min(1,speed*1.6), aside = step(abs(side[2]),lerp(.5,.7,calm),.92), near = side[2]>0 ? 1 : 0, to = V.mix(side,rear,.84*aside), open_ = step(rear[2],.14,.36), was = atan2(to[0],to[2]), goal = atan2(-s,-.1), bend = was+open_*atan2(sin(goal-was),cos(goal-was))-atan2(side[0],side[2]), cb = cos(bend), sb = sin(bend), small = lerp(1-(.28+(near ? -.04*calm : .2))*aside,s>0 ? 1.2 : 1,open_), shut = 1-open_, lift_ = open_*(8+max(0,side[2])*20+14*(1-calm)), before = shut*near*max(calm,step(side[2],.5,.85))*step(side[2],.25,.7)*24;
      const fold = (root,e,p,k) => {const q = small*(1-k*aside*shut)*(k ? (1-.75*(1-calm)*step(rear[2],-.6,0))*(1-.8*open_) : 1), x = (p[0]-root[0])*q, z = (p[2]-root[2])*q, h = shut*aside*(k ? 8 : 11); return [root[0]+x*cb+z*sb-rear[0]*h,p[1]+shut*aside*((k ? 7 : -10*(1-calm))+(near ? 3+5*calm : 9*(1-calm))*e),root[2]-x*sb+z*cb+(near ? 26 : 0)*shut*aside*e+(k ? -10*open_ : lift_*step(e,.1,.6))+(k ? -16*calm*step(rear[2],.1,.4) : before*step(e,-.12,.12))]};   // before: standing, the near one and its tail come out from under the hair and lie on it
      const loop = (K_,T,B,k_,deep) => (a,v) => {const K = [K_[0]-7*open_,K_[1],K_[2]], k = k_*(1-.7*open_);const e = 1-abs(2*a-1), f = a<.5 ? 1 : -1, q = .5+(v-.5)*(1-.3*step(e,.55,1)), p = V.mix([s*K[0],K[1]+(v-.5)*k*(k_>9 ? 1-.6*calm : 1),K[2]],V.mix(T,B,q).map((c,i) => i ? c : s*c),e*(1-.2*abs(2*v-1)**3));   /* the ends are round, not square */ return fold(Mat.at(turn,[s*K[0],K[1],K[2]]),e,Mat.at(turn,[p[0]*(1+.12*speed*e),p[1]-5*speed*e+(s>0 ? -3 : 5)*open_*calm*e+.5*e*sin(t*1.7+s),p[2]+f*deep*sin(PI*e**1.5)*(.12+.88*sin(PI*v)**.7)]),k_<9 ? .35 : 0)};   // a cushion, nearly closed above and below
      sheet(low,loop([4,108,-35],[50,117,-25],[42,156,-29],10,7),-s); sheet(up,loop([3,95,-17],[25,76,-15],[26,95,-16],7,5),-s);
      const pts_ = along([[s*10,114,-37],[s*20,127,-37],[s*30,143,-35],[s*38,163,-32],[s*44,186,-28]],18).map((p,i) => {const f = i/17; return Mat.at(Mat.mul(pelvis,Mat.yaw(skirtTurn*1.4*f)),[p[0]*(1+.25*speed*f)+f*f*(1.5*sin(t*1.7+s)+P.wind),p[1]-16*speed*f,p[2]*(1+.2*speed*f)])}); const root = pts_[0], ob = open_*bend; const pts = pts_.map((p,i) => {const wide = s>0 ? 1+.45*open_*calm : 1, x = (p[0]-root[0])*wide, z = (p[2]-root[2])*wide, c = cos(ob), n = sin(ob); return [root[0]+x*c+z*n,p[1],root[2]-x*n+z*c+lift_*step(i,1,8)]}).map((p,i) => [p[0],p[1],p[2]+before*step(i,-2,2)*lerp(step(rear[2],-.35,0),1,calm)-(near ? shut*14*(1-calm)*step(rear[2],-.25,-.6)*step(i,0,5) : 0)-7*calm*step(rear[2],.5,.9)*step(i,7,14)]).map(lie); tube(end,pts,along([[5],[7],[8.4],[9.4],[10.4]],18).map(q => q[0]),broad(V.mix(Mat.dir(pelvis,[1,0,-s*.85]),[-1,0,-.2],open_)),.1)});
    if (0) chains.forEach((c,i) => {const pts = along([[-10-i*2,107,11],[-15.5,113+i*4,11.4+i],[-19.5,117+i*6,7],[-21.4,112+i*2,0]],16).map(p => Mat.at(pelvis,[p[0],squash(p[1])+.5*sin(t*2.3+i),p[2]])); tube(c,pts,pts.map(() => .62),[0,0,1])});

    const W = P.wield>0 ? wielded(P) : null;
    arms.forEach((a,i) => {const s = a.s, q = P.arm[i], shoulder = Mat.at(chest,[s*15.4,69-b*1.3-(q.shrug||0),-1]), free = Mat.at(chest,[s*q.at[0],q.at[1]-b*(q.follow??.6),q.at[2]]), grasp = W ? P.wield*(P.weapon.hands?.[i]??1) : 0, hold = W && (() => {const g = V.add(W.c,V.mul(W.up,s*P.weapon.apart)), v = V.sub(g,shoulder), roll = P.weapon.loose||0, own = n => V.unit(Mat.dir(chest,[s*q[n][0],q[n][1],q[n][2]])); let ay = V.unit(V.sub(v,V.mul(W.up,V.dot(v,W.up)))), az = V.cross(V.mul(W.up,s),ay); if (roll){ay = V.unit(V.mix(ay,own('along'),roll)); az = V.mix(az,own('palm'),roll); az = V.unit(V.sub(az,V.mul(ay,V.dot(az,ay))))} return {ay,az,at:V.sub(g,V.mul(V.add(V.mul(ay,6.4),V.mul(az,3.1)),HAND))}})(), goal = hold ? V.mix(free,hold.at,grasp) : free, [elbow,wrist] = joint(shoulder,goal,UP,FORE,Mat.dir(chest,[s*q.pole[0],q.pole[1],q.pole[2]])), d = V.unit(V.sub(wrist,elbow));
      /* the wide cuff hangs from the wrist like a small pendulum */
      const rest = V.add(wrist,[0,q.droop??6,0]); a.cuff ||= {p:rest,v:[0,0,0]}; for (let k=dt;k>1e-6;k-=1/60){const h = min(k,1/60); a.cuff.v = a.cuff.v.map((v,j) => v+((rest[j]-a.cuff.p[j])*150-v*13)*h); a.cuff.p = a.cuff.p.map((v,j) => v+a.cuff.v[j]*h)} let off = V.sub(a.cuff.p,wrist); if (V.len(off)>10) off = V.mul(off,10/V.len(off));
      const level = hypot(d[0],d[2]), side = V.unit(V.cross(d,abs(d[1])>.97 ? [0,0,1] : [0,1,0])), dn = V.cross(d,side), down = dn[1]<0 ? V.mul(dn,-1) : dn, swing = V.sub(off,V.sub(rest,wrist));
      /* a round puff to the middle of the upper arm, a red band, a black frill; then the bare elbow and a glove that starts wide */
      const arm = k => V.mix(shoulder,elbow,k), fa = k => V.mix(elbow,wrist,k), up = V.unit(V.sub(elbow,shoulder)), across = V.unit(V.cross(up,abs(up[1])>.97 ? [0,0,1] : [0,1,0])), bump = V.unit(V.add(Mat.dir(chest,[s*.55,-1,0]),[0,0,0])), lift = V.sub(bump,V.mul(up,V.dot(bump,up)));
      tube(a.sleeve,along([V.add(shoulder,Mat.dir(chest,[-s*4,-1,0])),V.add(arm(.06),V.mul(lift,.8)),V.add(arm(.24),V.mul(lift,1.6)),V.add(arm(.44),V.mul(lift,.6)),arm(.57),arm(.61),arm(.66)],20),along([[4.8],[7.6],[8.8],[8.2],[4.7],[4.1],[4.1]],20).map(q => q[0]),across);
      tube(a.frill,along([arm(.63),arm(.71),arm(.81)],5),along([[4],[5.4],[6.4]],5).map(q => q[0]),across);
      tube(a.fore,along([arm(.6),arm(.85),V.mix(arm(.97),fa(.05),.5),fa(.3),fa(.6),fa(.95),V.add(wrist,V.mul(d,1.4))],20),along([[3.2],[3.1],[2.9],[2.9],[2.5],[1.9],[1.6]],20).map(q => q[0]),side);
      tube(a.glove,along([fa(.36),fa(.56),fa(.8),fa(1.03)],14),along([[5],[4],[3],[2.6]],14).map(q => q[0]),side);
      {const face = (p,dir,out,axis,m) => {const z = V.unit(V.sub(dir,V.mul(axis,V.dot(dir,axis)))); return Mat.axes(V.add(p,V.mul(z,out)),V.cross(axis,z),axis,z)}, o = Mat.dir(chest,[s*.75,0,.65]); place_(a.bow,face(arm(.61),o,4,up)); place_(a.wrist,face(fa(.72),o,2.5,d))}
      const dirTo = v => V.unit(Mat.dir(chest,[s*v[0],v[1],v[2]])), ay0 = q.along ? dirTo(q.along) : d, ay = hold ? V.unit(V.mix(ay0,hold.ay,grasp)) : ay0; let az = q.palm ? dirTo(q.palm) : V.cross(side,ay0); if (hold) az = V.mix(az,hold.az,grasp); az = V.unit(V.sub(az,V.mul(ay,V.dot(az,ay)))); const ax = V.cross(ay,az), H = Mat.axes(wrist,ax,ay,az), o = q.spread??.5, c = q.curl??.25; a.palm.matrix = Mat.mul(H,Mat.scale(HAND));
      a.fingers.forEach((f,j) => tube(f,along(fingerLine(j,s,o,c,q.grip||0),12).map(p => Mat.at(H,V.mul(p,HAND))),j===4 ? THUMB_R : FINGER_R,ax));
      a.now = [shoulder,elbow,wrist]; a.grip = Mat.at(H,[0,6.4,3.1])});
    /* The halberd, which grows out of the hand. carry 1: over the shoulders, through the left hand and behind the neck, edge up. carry 0: upright in the right hand, end on the ground */
    {const k = P.carry, A = arms[0].grip, B = arms[1].grip, neck = Mat.at(chest,[0,56,-7.5]), up = V.unit(V.mix([0,-1,0],V.unit(V.sub(neck,A)),k)), edge = V.unit(V.mix([1,0,0],Mat.dir(chest,[0,-1,0]),k)), x = V.unit(V.sub(edge,V.mul(up,V.dot(edge,up)))), y = V.mul(up,-1), o = V.mix([B[0],52+P.y,B[2]],V.add(neck,V.mul(up,HEAD_AT)),k), m0 = Mat.axes(o,x,y,V.cross(x,y)), G = V.mix(B,A,k); let m = m0, H = G; if (W){const w = P.wield, n = V.unit(V.mix(up,W.up,w)), e = V.mix(x,[W.m[0],W.m[4],W.m[8]],w), ex = V.unit(V.sub(e,V.mul(n,V.dot(e,n)))), ey = V.mul(n,-1); m = Mat.axes(V.mix(o,[W.m[3],W.m[7],W.m[11]],w),ex,ey,V.cross(ex,ey)); H = V.mix(G,W.c,w)} const show = step(P.halberd,.05,.9), at = Mat.mul(Mat.mul(Mat.move(...H),Mat.scale(show)),Mat.move(...V.mul(H,-1))); for (const s of halberd){s.on = show>.02; s.matrix = show<1 ? Mat.mul(at,m) : m}
      state.grip = W ? arms.map((a,i) => (P.weapon.hands?.[i]??1)>.99 ? V.len(V.sub(a.grip,V.add(W.c,V.mul(W.up,a.s*P.weapon.apart)))) : 0) : null;   // a hand that let go is not measured
      for (const {c,s,len,w,shard} of sparks){shard.on = !!P.blast; if (!shard.on) continue; const {at,k} = P.blast, big = P.blast.hard??1, o = 1-(1-k)**2, from = 6+len*.4*o, long = big*len*(.5+.35*o)*(1-k*.6);
        sheet(shard,(a,v) => {const r = from+long*v, e = (a-.5)*w*(1-k*.7)*(v<.25 ? v*4 : (1-v)/.75); return [at[0]+c*r+s*e,at[1]-.8*(s*r-c*e),-50]})}
      const past = P.past; smear.on = !!W&&P.wield>.95&&past.length>1&&past.every(Boolean); if (smear.on){const ms = past.map(q => wielded(q).m); sheet(smear,(a,v) => {const f = v*(ms.length-1), i = min(ms.length-2,floor(f)), y = lerp(lerp(-24,-47,step(v,0,.16)),lerp(36,-40,v**.8),a), p = [lerp(30,4,min(1,v*3))*(1-.0004*y*y),y,0]; const e = V.add(V.mix(Mat.at(ms[i],p),Mat.at(ms[i+1],p),f-i),[0,0,-60]); return [clamp(e[0],-106,106),max(e[1],-30),e[2]]})   /* behind her, so the face stays free */
}}

    /* The sides of the veil: over the shoulder, and under a hand on the hip */
    panels.forEach(({s,p},i) => {const sway = sin(t*1.5+i), w = Mat.unat(chest,arms[i].now[2]), under = step(s*w[0],36,29)*step(w[1],76,84)*step(w[1],100,94)*step(w[2],-4,2);   // under: a hand on the hip lies over the lock
      const low = [[18.2,59.5,-3],[17.6,66,7.6],[18.6,77,12.4],[20.2,85,12],[17.6,92.5,12.4],[12.4,92.8,13],[9.6,87.5,13.4]].map(([x,y,z],k) => {const f = min(1,(k+1)/5), u = under*step(y,66,82); return Mat.at(Mat.mul(chest,Mat.yaw(veilTurn*f*.5)),[s*(x-1.5*u+6*speed*f)+sway*.5*f+clamp(P.wind,-6,6)*.4*f*f,y+(4*(1-f)-8*f*f)*speed,z-5.5*u-9*speed*f*f])});
      const top = [[14.6,21,-2],[18.4,33,-7],[19.6,48,-9.5]].map(([x,y,z]) => Mat.at(skull,[s*x,y,z-4*speed]));
      tube(p,along([...top,...low],30),along([[1],[2.4],[3.2],[3.4],[3.4],[3.3],[3],[2.4],[1.6],[.5]],30).map(q => q[0]),Mat.dir(chest,[1,0,-s*.35]),.42)});

    /* Hair: chains of points that fall, drag behind and stay out of the body */
    /* Each point of a ribbon follows the head by itself, the lower the later: a is its own turn, p its own place of the head. So a ribbon is always one soft curve; it streams to the back in a turn and trails in a lunge */
    const headAtNow = Mat.at(skull,[0,42,0]), trunk = y => {const A = Mat.at(chest,[0,66,-2]), B = Mat.at(pelvis,[0,104,-1]), k = clamp((y-A[1])/(B[1]-A[1]||1),0,1.25); return V.mix(A,B,k)}, soft = (v,m) => m*Math.tanh(v/m);
    tails.forEach(q => {const n = HANG.length; q.nodes ||= HANG.map(() => ({a:hYaw,w:0,h:headAtNow,v:[0,0,0],p:null}));
      q.nodes.forEach((o,i) => {const f = i/(n-1); for (let k=dt;k>1e-6;k-=1/60){const h = min(k,1/60), K = lerp(170,24,f**.7), D = lerp(19,6.2,f**.7); o.w += ((hYaw-o.a)*K-o.w*D)*h; o.a += o.w*h; o.v = o.v.map((v,j) => v+((headAtNow[j]-o.h[j])*K-v*D)*h); o.h = o.h.map((v,j) => v+o.v[j]*h)}
        const far = 1.1*max(0,HANG[i][1]-42), r0 = hang(q.s,i,head), late = (o.a-hYaw)*q.s, ang = q.s*(late>0 ? soft(late,66) : soft(late,16))*min(1,f*1.7), g = f*f*(P.wind*1.6+1.5*sin(t*1.5-f*3+q.s));
        const c0 = trunk(r0[1]), d = Mat.at(Mat.yaw(ang),V.sub(r0,c0)), wide = 1+speed*(.12*f+.3*sin(PI*f)); let p = [c0[0]+d[0]*wide-state.fall[0]*far+g,r0[1]-20*speed*f,c0[2]+d[2]*wide-state.fall[1]*far]; p = V.add(p,V.mul(V.sub(o.h,headAtNow).map(v => soft(v,20)),min(1,f*1.4)));
        if (i>1){const c = trunk(p[1]), dx = p[0]-c[0], dz = p[2]-c[2], r = hypot(dx,dz)||1, least = 19+min(8,i*1.3); if (r<least){p[0] = c[0]+dx/r*least; p[2] = c[2]+dz/r*least}
          const h = Mat.unat(head,p), k = step(h[1],92,72); if (k && h[2]>-9){h[2] = lerp(h[2],-9,k); p = Mat.at(head,h)}}   // the ribbons stay off the face
        o.p = p});
      let pts = q.nodes.map(a => lie(a.p)); for (let k=0;k<3;k++) pts = pts.map((p,i) => i<2||i>n-2 ? p : V.add(V.mul(p,.5),V.mul(V.add(pts[i-1],pts[i+1]),.25)));   // drawn as a soft curve: no corners in a fast blow
      const c = Mat.at(head,[0,42,-2]);
      /* across: round the head; away: square to the way the tail runs, so it also fans out when it flies sideways */
      const T = pts.map((p,i) => V.unit(V.sub(pts[min(n-1,i+1)],pts[max(0,i-1)])));
      q.locks.forEach((s,j) => {const [ox,oz,th,len] = BUNDLE[j], sp = [], rr = []; for (let i=0;i<n;i++){const p = pts[i], out = V.unit([p[0]-c[0],0,p[2]-c[2]]), across = [-q.s*out[2],0,q.s*out[0]], w = V.cross(across,T[i]), away = V.unit(V.dot(w,out)<0 ? V.mul(w,-1) : w), open = step(i,0,3.2), fan = step(i,4.5,9), W = THICK[i]*(1-.2*speed), sway = i*.12*sin(t*2+j*1.7+i*.5);
          sp.push(V.add(p,V.add(V.mul(across,ox*W*open*(.72+.5*fan)+sway),V.mul(away,oz*W*open*(.62+.3*fan)+fan*2.6*j+sway*.6)))); rr.push([W*(1-(1-th)*open)])}
        const f = curve(sp.map((p,i) => [i,...p])), g = curve(rr.map((p,i) => [i,...p])), P2 = [], R2 = []; for (let i=0;i<30;i++){const u = i/29; P2.push(f(u*len*(n-1))); R2.push(max(.6,g(u*len*(n-1))[0]*(1-clamp((u-.66)/.34)**1.8)))} tube(s,P2,R2,P2.map((_,i) => {const d = V.unit(V.sub(P2[min(29,i+1)],P2[max(0,i-1)])), x = V.cross(d,[0,0,1]); return V.len(x)<.15 ? [1,0,0] : x}),.5)})});
    const big = P.ring; ring.on = big>.05; ring.matrix = Mat.mul(Mat.move(0,P.y*.6+70*(1-big),-75),Mat.mul(Mat.yaw(P.ringYaw),[big,0,0,0, 0,big,0,0, 0,0,big,0]));
    bones = {arms:arms.map(a => a.now),legs:legs.map(l => l.now),spine:[Mat.at(pelvis,[0,104,0]),Mat.at(chest,[0,92.3,0]),Mat.at(chest,[0,60,-2]),Mat.at(skull,[0,18,-2])],tails:tails.map(q => q.nodes.map(a => a.p)),frames:{root:ground,pelvis,chest,head:skull}};
  }
  /* Feet that turn with the body become places in the scene, so two moves can be mixed */
  const settle = P => {const root = Mat.mul(Mat.move(P.x,P.y,P.z||0),Mat.yaw(P.yaw)); return {...P,foot:P.foot.map(f => f.local ? {...f,local:false,at:Mat.at(root,f.at),yaw:(f.yaw||0)+P.yaw} : f)}};
  return {parts,settle,place,state,get bones(){return bones},lengths:{UP,FORE,THIGH,SHIN}};
}
