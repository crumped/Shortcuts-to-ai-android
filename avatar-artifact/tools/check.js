/* node check.js OUTDIR   Checks the page and saves drawing.png, film.png, faces.png, moves.png, phone.png and desktop.png. Needs Playwright. */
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
        const [film,g] = sheet(W*10,H*4); for (let i=0;i<10;i++){draw(3+i*.36,['','','','half','','','shut','','',''][i],breathAt(i*.48)); show(); g.drawImage($('view'),(i%5)*W*2,floor(i/5)*H*2,W*2,H*2)}
        const names = Object.keys(moods), [faces,f] = sheet(names.length*320,400); names.forEach((n,i) => {draw(0,'',0,n); show(); f.drawImage($('view'),79,16,40,50,i*320,0,320,400)});
        const acts = Object.keys(moves).filter(n => n!=='stand'), [strip,k] = sheet(W*10,acts.length*325); let cut = 0;
        acts.forEach((n,row) => {for (let i=0;i<8;i++){const T = 4+i*.2; draw(T,'',.3,moves[n].face,n,T); for (let y=0;y<H;y++) if (buf[y*W]||buf[y*W+W-1]) cut++; show(); k.drawImage($('view'),i*250,row*325,250,325)}});
        draw(); show(); const [one,q] = sheet(W,H); q.drawImage($('view'),0,0);
        const first = hash(); let bad = 0; const t = performance.now(); for (let i=0;i<600;i++){draw(); if (hash()!==first) bad++}
        return {bad,ms:(performance.now()-t)/600,film:film.toDataURL(),faces:faces.toDataURL(),strip:strip.toDataURL(),cut,one:one.toDataURL()}});
      say(!r.bad,`same frame drawn 600 times, ${r.bad} differ`); say(r.ms<40,`${r.ms.toFixed(1)} ms per drawing`);
      save('film.png',r.film); save('faces.png',r.faces); save('moves.png',r.strip); say(!r.cut,'no move touches the edge of the drawing'); save('drawing.png',r.one); await p.screenshot({path:path.join(out,'desktop.png')})}),
    open({viewport:{width:390,height:780},deviceScaleFactor:2},'phone', async p => {
      const a = await hash(p); await p.waitForTimeout(500); say(a!==await hash(p),'moves'); await p.click('#pause'); await p.waitForTimeout(150);
      const c = await hash(p); await p.waitForTimeout(400); say(c===await hash(p),'Pause stops it');
      const wrong = await p.evaluate(() => avatar.moods.filter(n => {document.querySelector(`[data-mood=${n}]`).click(); return mood!==n || document.querySelectorAll('[data-mood][aria-pressed=true]').length!==1})); say(!wrong.length,`every expression button works while paused ${wrong}`);
      await p.click('#pause'); await p.click('[data-mood=smile]'); await p.waitForTimeout(600); say(await p.evaluate(() => mood)==='smile','expression changes while moving');
      for (const n of ['clap','dance','pray','stand']){await p.click(`[data-move=${n}]`); await p.waitForTimeout(450); say(await p.evaluate(() => move)===n && await p.locator('[data-move][aria-pressed=true]').count()===1 && await p.evaluate(() => document.querySelector('[data-mood][aria-pressed=true]').dataset.mood===(face||mood)),`${n} starts`); if (n==='dance') await p.screenshot({path:path.join(out,'dance.png')})} await p.screenshot({path:path.join(out,'phone.png')})}),
    open({viewport:{width:390,height:780},reducedMotion:'reduce'},'reduced motion', async p => {const a = await hash(p); await p.waitForTimeout(400); say(a===await hash(p),'starts still')})]);
  await b.close(); process.exitCode = failed ? 1 : 0;
})();
