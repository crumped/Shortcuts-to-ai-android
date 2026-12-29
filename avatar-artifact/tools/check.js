/* node check.js OUTDIR   Checks the page and saves drawing.png, film.png, faces.png, heads.png, follow.png, moves.png, dance.png, spin.png, phone.png and desktop.png. Needs Playwright. */
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const out = path.resolve(process.argv[2]||'.'), page = 'file://'+path.resolve(__dirname,'../index.html');
(async () => {
  fs.mkdirSync(out,{recursive:true}); const b = await chromium.launch(); let failed = 0; const abs_ = Math.abs;
  const say = (ok, what) => {if (!ok) failed++; console.log(ok ? 'ok  ' : 'FAIL', what)};
  const open = async (opts, name, f) => {const c = await b.newContext(opts), p = await c.newPage(), errors = []; p.setDefaultTimeout(15000); p.on('pageerror',e => errors.push(e.message));
    await p.route(/^https/,r => r.abort()); await p.goto(page); await f(p); say(!errors.length,`${name}: no script errors ${errors.join(' | ')}`);
    say(await p.evaluate(() => document.documentElement.scrollWidth<=innerWidth),`${name}: no sideways overflow`); await c.close()};
  const hash = p => p.evaluate(() => buf.reduce((a,v) => (a*31+v)|0,7));
  const save = (name, url) => fs.writeFileSync(path.join(out,name),Buffer.from(url.split(',')[1],'base64'));
  await Promise.all([
    open({viewport:{width:900,height:1060}},'desktop', async p => {
      const r = await p.evaluate(() => {
        run(false); const hash = () => buf.reduce((a,v) => (a*31+v)|0,7), sheet = (w,h) => {const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = w; c.height = h; g.imageSmoothingEnabled = false; g.fillStyle = '#7a63c6'; g.fillRect(0,0,w,h); return [c,g]};
        const [film,g] = sheet(W*10,H*4); for (let i=0;i<10;i++){draw(3+i*.36,['','','','half','','','shut','','',''][i],breathAt(i*.48)); show(); g.drawImage($('view'),0,SKY,W,H,(i%5)*W*2,floor(i/5)*H*2,W*2,H*2)}
        const names = Object.keys(moods), [faces,f] = sheet(names.length*320,400); names.forEach((n,i) => {draw(0,'',0,n); show(); f.drawImage($('view'),79,16+SKY,40,50,i*320,0,320,400)});
        const acts = Object.keys(moves).filter(n => n!=='stand' && n!=='follow'), [strip,k] = sheet(W*10,acts.length*373); let cut = 0;
        acts.forEach((n,row) => {for (let i=0;i<8;i++){const T = n==='spin' ? [.7,1.5,1.7,1.85,2,2.15,2.5,3.4][i] : n==='float' ? i*1.4 : n==='clap' ? i*.3125 : n==='pray' ? i*.25 : 3+i*.1875; draw(T,'',.3,moves[n].face,n,T); for (let y=0;y<H;y++) if (buf[y*W]||buf[y*W+W-1]) cut++; show(); k.drawImage($('view'),i*250,row*373,250,373)}});
        /* Skeleton: bones keep their length, joints stay inside their limits, feet on the floor do not slip */
        const wrong = new Set(), len = (a,b) => hypot(a[0]-b[0],a[1]-b[1]); let slow = 0;
        for (const n of acts.filter(n => moves[n].arms!=='wings')) for (let i=0;i<120;i++){
          const T = 4+i/20, P = moves[n].at(T), t1 = performance.now(); draw(T,'',.3,'calm',n,T); slow += performance.now()-t1; const {legs,arms,chains,waist,neck,head} = skeleton, test = (what,a,b,least,most=1.005) => {const k = a/b; if (!(k>=least && k<=most)) wrong.add(`${n} ${what} ${k.toFixed(2)}`)};
          test('chest',len(waist,neck),len(joints.waist,joints.neck),.995); test('neck',len(neck,head),len(joints.neck,joints.head),.995);
          for (const s of ['L','R']){const {rest,now} = legs[s]; test('thigh '+s,len(now[0],now[1]),len(rest[0],rest[1]),limits.knee[0]-.01,1.01); test('shin '+s,len(now[1],now[2]),len(rest[1],rest[2]),limits.knee[0]-.01,1.01);
            if (abs(now[2][0]-P['foot'+s])>.6 || abs(now[2][1]-(joints['ankle'+s][1]-P['lift'+s]))>.6) wrong.add(`${n} foot ${s} not where it should stand`);
            const a = arms[s], deep = (p,q) => hypot(...p.map((v,i) => v-q[i])); test('upper arm '+s,deep(a.deep[0],a.deep[1]),a.upperArm,.995); test('forearm '+s,deep(a.deep[1],a.deep[2]),a.foreArm,.97,1.03);
            const c = chains[s].now, q = tailRest[s]; for (let j=1;j<c.length;j++) test('tail '+s,len(c[j-1],c[j]),len(q[j-1],q[j]),.995)}
          for (const k of ['pelvis','waist','neck','look','sink']) if (P[k]<limits[k][0] || P[k]>limits[k][1]) wrong.add(`${n} ${k} over its limit`)}
        /* Float and spin: seen from any side, a bone may look shorter than it is, never longer, and nothing leaves the picture */
        for (const n of ['float','spin']) for (let i=0;i<112;i++){const T = i/(n==='spin' ? 20 : 10); draw(T,'',.3,'smile',n,T); for (const s of ['L','R']){const a = skeleton.arms[s].now, l = skeleton.legs[s].now; for (const [what,p,q,most] of [['upper arm',a[0],a[1],22],['forearm',a[1],a[2],22],['thigh',l[0],l[1],45],['shin',l[1],l[2],46]]) if (len(p,q)>most) wrong.add(`${n} ${what} ${len(p,q).toFixed(1)}`)}
          for (let y=0;y<H;y++) if (buf[y*W]||buf[y*W+W-1]) cut++; for (let x=0;x<W;x++) if (buf[(H-1)*W+x]) cut++}
        /* Heads from every side: each expression and a blink, and every angle is drawn whole */
        moves.view = {arms:'wings',at:a => floating(a,{turnAt:() => a})}; const [heads,hg] = sheet(12*150,6*160), views = [0,30,58,90,115,140,180,-140,-115,-90,-58,-30];
        [...names,'blink'].forEach((n,row) => views.forEach((a,i) => {draw(a,n==='blink' ? 'shut' : '',.3,n==='blink' ? 'calm' : n,'view',a); air = null; show(); hg.drawImage($('view'),63,SKY+8,75,80,i*150,row*160,150,160)}));
        let gaps = 0; for (let a=-180;a<180;a++){draw(a,'',.3,'calm','view',a); for (const [x,y] of [[100,30],[100,80]]) if (!buf[y*W+x]) gaps++} /* Fringe next to the eyes: how far it reaches past the face on each side, in pixels */
        const wide = []; for (const a of [-40,-34,-20,-8,0,8,20,34,40]){draw(a,'',.3,'calm','view',a); let far_ = 0; for (let y=42;y<56;y++){const xs = n => {const l = []; for (let x=0;x<W;x++) if (owner[y*W+x]===ids[n]) l.push(x); return l}, h = xs('hair'), f = xs('face'); if (h.length && f.length) far_ = max(far_,f[0]-h[0],h.at(-1)-f.at(-1))} if (far_>5) wide.push(`${a}: ${far_}`)} delete moves.view; air = null;
        /* Follow: she turns to the side of the finger, bones keep their length, feet stay, and the head settles without flickering */
        const [follow,fg] = sheet(5*200,3*260), lost = new Set(); let swaps = 0;
        [20,130,240].forEach((y,row) => [-20,70,100,130,220].forEach((x,col) => {resetLook(); look.at = [x,y]; for (let i=0;i<50;i++) lookStep(i*.08,.08); draw(4,'',.3,'calm','follow',3.92); show(); fg.drawImage($('view'),0,SKY,W,H,col*200,row*260,200,260);
          if (Math.sign(round(look.head/4))!==Math.sign(x-100) || (abs(x-100)>60 && abs(look.head)<30)) lost.add(`${x},${y}: ${look.head.toFixed(0)}`)}));
        resetLook(); let rnd = 7; const next = () => (rnd = rnd*16807%2147483647)/2147483647; for (let i=0;i<260;i++){if (i%9===0) look.at = [next()*260-30,next()*260]; lookStep(i*.08,.08); draw(i*.08,'',.3,'smile','follow',i*.08);
          for (const s of ['L','R']){const {rest,now} = skeleton.legs[s], a = skeleton.arms[s], deep = (p,q) => hypot(...p.map((v,k) => v-q[k])); for (const [what,k,least] of [['thigh',len(now[0],now[1])/len(rest[0],rest[1]),.81],['shin',len(now[1],now[2])/len(rest[1],rest[2]),.81],['upper arm',deep(a.deep[0],a.deep[1])/a.upperArm,.98],['forearm',deep(a.deep[1],a.deep[2])/a.foreArm,.98]]) if (k<least||k>1.02) wrong.add(`follow ${what} ${k.toFixed(2)}`); if (abs(now[2][0]-joints['ankle'+s][0])>.6||abs(now[2][1]-joints['ankle'+s][1])>.6) wrong.add('follow: foot slips')}
          for (let y=0;y<H;y++) if (buf[y*W]||buf[y*W+W-1]) cut++}
        for (let x=100;x<150;x+=.5){resetLook(); let was = 0; for (let i=0;i<60;i++){look.at = [x+(i%2),44]; lookStep(i*.08,.08); const now = abs(look.head)>13; if (i>30 && now!==was) swaps++; was = now}} resetLook();
        slow /= acts.filter(n => moves[n].arms!=='wings').length*120; const skeletonFaults = [...wrong];
        draw(); show(); const [one,q] = sheet(W,H); q.drawImage($('view'),0,-SKY);
        const first = hash(); let bad = 0; const t = performance.now(); for (let i=0;i<600;i++){draw(); if (hash()!==first) bad++}
        return {bad,ms:(performance.now()-t)/600,film:film.toDataURL(),faces:faces.toDataURL(),strip:strip.toDataURL(),cut,gaps,wide,follow:follow.toDataURL(),lost:[...lost],swaps,heads:heads.toDataURL(),skeletonFaults,slow,one:one.toDataURL()}});
      say(!r.bad,`same frame drawn 600 times, ${r.bad} differ`); say(r.ms<40,`${r.ms.toFixed(1)} ms per drawing`);
      save('film.png',r.film); save('heads.png',r.heads); save('follow.png',r.follow); say(!r.lost.length,`Follow turns her to the finger ${r.lost}`); say(!r.swaps,`Follow: the head does not flicker between drawings (${r.swaps})`); say(!r.gaps,`head and body are whole at all 360 angles (${r.gaps})`); say(!r.wide.length,`front hair stays close to the face on both sides ${r.wide}`); save('faces.png',r.faces); save('moves.png',r.strip); say(!r.skeletonFaults.length,`skeleton: bones keep their length, joints within limits ${r.skeletonFaults.slice(0,8).join('; ')}`); say(r.slow<40,`${r.slow.toFixed(1)} ms per drawing in the moves`); say(!r.cut,'no move touches the edge of the drawing'); save('drawing.png',r.one); await p.screenshot({path:path.join(out,'desktop.png')})}),
    open({viewport:{width:390,height:780},deviceScaleFactor:2},'phone', async p => {
      const tight = await p.evaluate(() => [...document.querySelectorAll('button')].filter(b => {const r = document.createRange(); r.selectNodeContents(b); return r.getBoundingClientRect().width>b.clientWidth-2}).map(b => b.textContent)); say(!tight.length,`button labels fit ${tight}`);
      const a = await hash(p); await p.waitForTimeout(500); say(a!==await hash(p),'moves'); await p.click('#pause'); await p.waitForTimeout(150);
      const c = await hash(p); await p.waitForTimeout(400); say(c===await hash(p),'Pause stops it');
      const wrong = await p.evaluate(() => avatar.moods.filter(n => {document.querySelector(`[data-mood=${n}]`).click(); return mood!==n || document.querySelectorAll('[data-mood][aria-pressed=true]').length!==1})); say(!wrong.length,`every expression button works while paused ${wrong}`);
      await p.click('#pause'); await p.click('[data-mood=smile]'); await p.waitForTimeout(600); say(await p.evaluate(() => mood)==='smile','expression changes while moving');
      for (const n of ['follow','clap','dance','pray','float','spin','stand']){await p.click(`[data-move=${n}]`); await p.waitForTimeout(450); say(await p.evaluate(() => move)===n && await p.locator('[data-move][aria-pressed=true]').count()===1 && await p.evaluate(() => document.querySelector('[data-mood][aria-pressed=true]').dataset.mood===(face||mood)),`${n} starts`); if (n==='dance'||n==='spin') await p.screenshot({path:path.join(out,n+'.png')})} await p.screenshot({path:path.join(out,'phone.png')})}),
    /* Real touches: one finger turns her and leaves the picture alone, two fingers zoom, letting go turns her back, and Stand drags as before */
    open({viewport:{width:390,height:780},deviceScaleFactor:2,hasTouch:true,isMobile:true},'touch', async p => {
      const t = await p.context().newCDPSession(p), send = (type,...pts) => t.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id) => ({x,y,id}))}), state = () => p.evaluate(() => ({head:look.head,cam:{...cam},move,at:look.at}));
      await p.tap('[data-move=follow]'); const c0 = (await state()).cam; await send('touchStart',[340,150]); await p.waitForTimeout(1100); let s = await state(); say(s.move==='follow' && s.head>25,`a finger on the right turns her right (${s.head.toFixed(0)})`); await p.screenshot({path:path.join(out,'touch.png')});
      await send('touchMove',[40,150]); await p.waitForTimeout(1300); s = await state(); say(s.head<-25,`moving it to the left turns her left (${s.head.toFixed(0)})`); say(JSON.stringify(s.cam)===JSON.stringify(c0),'the picture stays where it is');
      await send('touchEnd'); await p.waitForTimeout(3600); s = await state(); say(abs_(s.head)<2 && !s.at,`she turns back after letting go (${s.head.toFixed(1)})`);
      await send('touchStart',[150,200]); await send('touchStart',[150,200],[240,300]); for (let i=1;i<6;i++) await send('touchMove',[150-i*8,200-i*8],[240+i*8,300+i*8]); await send('touchEnd'); s = await state(); say(s.cam.z>c0.z,'two fingers still zoom');
      await p.tap('[data-move=stand]'); await p.waitForTimeout(600); const c1 = (await state()).cam; await send('touchStart',[200,200]); await send('touchMove',[240,230]); await send('touchEnd'); s = await state(); say(s.cam.x<c1.x && s.head===0,'Stand: dragging moves the picture')}),
    open({viewport:{width:900,height:900}},'mouse', async p => {await p.click('[data-move=follow]'); await p.mouse.move(860,200); await p.waitForTimeout(1200); say(await p.evaluate(() => look.head)>25,'the mouse turns her without pressing')}),
    open({viewport:{width:390,height:780},reducedMotion:'reduce'},'reduced motion', async p => {const a = await hash(p); await p.waitForTimeout(400); say(a===await hash(p),'starts still')})]);
  await b.close(); process.exitCode = failed ? 1 : 0;
})();
