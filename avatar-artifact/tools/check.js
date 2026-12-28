/* node check.js OUTDIR   Checks the page and saves drawing.png, film.png, phone.png and desktop.png. Needs Playwright. */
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
        draw(); show(); const [one,q] = sheet(W,H); q.drawImage($('view'),0,0);
        const first = hash(); let bad = 0; const t = performance.now(); for (let i=0;i<600;i++){draw(); if (hash()!==first) bad++}
        return {bad,ms:(performance.now()-t)/600,film:film.toDataURL(),one:one.toDataURL()}});
      say(!r.bad,`same frame drawn 600 times, ${r.bad} differ`); say(r.ms<40,`${r.ms.toFixed(1)} ms per drawing`);
      save('film.png',r.film); save('drawing.png',r.one); await p.screenshot({path:path.join(out,'desktop.png')})}),
    open({viewport:{width:390,height:780},deviceScaleFactor:2},'phone', async p => {
      const a = await hash(p); await p.waitForTimeout(500); say(a!==await hash(p),'moves'); await p.click('#pause'); await p.waitForTimeout(150);
      const c = await hash(p); await p.waitForTimeout(400); say(c===await hash(p),'Pause stops it'); await p.screenshot({path:path.join(out,'phone.png')})}),
    open({viewport:{width:390,height:780},reducedMotion:'reduce'},'reduced motion', async p => {const a = await hash(p); await p.waitForTimeout(400); say(a===await hash(p),'starts still')})]);
  await b.close(); process.exitCode = failed ? 1 : 0;
})();
