/* node check.js OUTDIR   Checks the page and saves drawing.png, film.png, faces.png, heads.png, moves.png, dance.png, spin.png, phone.png and desktop.png. Needs Playwright. */
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const out = path.resolve(process.argv[2]||'.'), page = 'file://'+path.resolve(__dirname,'../index.html');
(async () => {
  fs.mkdirSync(out,{recursive:true}); const b = await chromium.launch(); let failed = 0;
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
        const acts = Object.keys(moves).filter(n => n!=='stand'), [strip,k] = sheet(W*10,acts.length*373); let cut = 0;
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
        let gaps = 0; for (let a=-180;a<180;a++){draw(a,'',.3,'calm','view',a); for (const [x,y] of [[100,30],[100,80]]) if (!buf[y*W+x]) gaps++} delete moves.view; air = null;
        slow /= acts.filter(n => moves[n].arms!=='wings').length*120; const skeletonFaults = [...wrong];
        draw(); show(); const [one,q] = sheet(W,H); q.drawImage($('view'),0,-SKY);
        const first = hash(); let bad = 0; const t = performance.now(); for (let i=0;i<600;i++){draw(); if (hash()!==first) bad++}
        return {bad,ms:(performance.now()-t)/600,film:film.toDataURL(),faces:faces.toDataURL(),strip:strip.toDataURL(),cut,gaps,heads:heads.toDataURL(),skeletonFaults,slow,one:one.toDataURL()}});
      say(!r.bad,`same frame drawn 600 times, ${r.bad} differ`); say(r.ms<40,`${r.ms.toFixed(1)} ms per drawing`);
      save('film.png',r.film); save('heads.png',r.heads); say(!r.gaps,`head and body are whole at all 360 angles (${r.gaps})`); save('faces.png',r.faces); save('moves.png',r.strip); say(!r.skeletonFaults.length,`skeleton: bones keep their length, joints within limits ${r.skeletonFaults.slice(0,8).join('; ')}`); say(r.slow<40,`${r.slow.toFixed(1)} ms per drawing in the moves`); say(!r.cut,'no move touches the edge of the drawing'); save('drawing.png',r.one); await p.screenshot({path:path.join(out,'desktop.png')})}),
    open({viewport:{width:390,height:780},deviceScaleFactor:2},'phone', async p => {
      const a = await hash(p); await p.waitForTimeout(500); say(a!==await hash(p),'moves'); await p.click('#pause'); await p.waitForTimeout(150);
      const c = await hash(p); await p.waitForTimeout(400); say(c===await hash(p),'Pause stops it');
      const wrong = await p.evaluate(() => avatar.moods.filter(n => {document.querySelector(`[data-mood=${n}]`).click(); return mood!==n || document.querySelectorAll('[data-mood][aria-pressed=true]').length!==1})); say(!wrong.length,`every expression button works while paused ${wrong}`);
      await p.click('#pause'); await p.click('[data-mood=smile]'); await p.waitForTimeout(600); say(await p.evaluate(() => mood)==='smile','expression changes while moving');
      for (const n of ['clap','dance','pray','float','spin','stand']){await p.click(`[data-move=${n}]`); await p.waitForTimeout(450); say(await p.evaluate(() => move)===n && await p.locator('[data-move][aria-pressed=true]').count()===1 && await p.evaluate(() => document.querySelector('[data-mood][aria-pressed=true]').dataset.mood===(face||mood)),`${n} starts`); if (n==='dance'||n==='spin') await p.screenshot({path:path.join(out,n+'.png')})} await p.screenshot({path:path.join(out,'phone.png')})}),
    open({viewport:{width:390,height:780},reducedMotion:'reduce'},'reduced motion', async p => {const a = await hash(p); await p.waitForTimeout(400); say(a===await hash(p),'starts still')})]);
  await b.close(); process.exitCode = failed ? 1 : 0;
})();
