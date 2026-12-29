/* node check-turn.js OUTDIR   Checks turn-study/index.html and saves turn-desktop.png, turn-phone.png and turn-cycle.png. Needs Playwright. */
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const out = path.resolve(process.argv[2]||'.'), url = 'file://'+path.resolve(__dirname,'../turn-study/index.html');
(async () => {
  fs.mkdirSync(out,{recursive:true}); const b = await chromium.launch(); let failed = 0;
  const say = (ok, what) => {if (!ok) failed++; console.log(ok ? 'ok  ' : 'FAIL', what)};
  const open = async (name, opts, f) => {const p = await b.newPage(opts), errors = []; p.on('pageerror',e => errors.push(e.message)); await p.route(/^https/,r => r.abort()); await p.goto(url); await f(p);
    say(!errors.length,`${name}: no script errors ${errors.join(' | ')}`); say(await p.evaluate(() => document.documentElement.scrollWidth<=innerWidth),`${name}: no sideways overflow`)};
  const look = p => p.evaluate(() => document.getElementById('c-drawn').toDataURL());
  await Promise.all([
    open('desktop',{viewport:{width:1280,height:900}}, async p => {
      const r = await p.evaluate(() => {let cut = 0, bad = 0, ms = 0, n = 0; const hash = () => buf.reduce((a,v) => (a*31+v)|0,7);
        for (const m of ['slide','round','drawn']) for (let i=0;i<36;i++){method = m; const t = performance.now(); draw(1,'',.3,'smile','turn',i/24); ms += performance.now()-t; n++; for (let y=0;y<H;y++) if (buf[y*W+4]||buf[y*W+187]) cut++}
        for (const s of [-1,1]){let first; for (let i=0;i<60;i++){draw(1,'',.3,'smile','angle',s); first ??= hash(); if (hash()!==first) bad++}}
        method = 'drawn'; shading = true; const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W*6; c.height = H*2; g.fillStyle = '#7a63c6'; g.fillRect(0,0,c.width,c.height);
        for (let i=0;i<12;i++){draw(1,'',.3,'smile','turn',i/8); for (let k=0;k<buf.length;k++) if (buf[k]){g.fillStyle = `rgb(${pal[buf[k]].slice(0,3)})`; g.fillRect(i%6*W+k%W,floor(i/6)*H+floor(k/W),1,1)}}
        return {cut,bad,ms:ms/n,url:c.toDataURL()}});
      fs.writeFileSync(path.join(out,'turn-cycle.png'),Buffer.from(r.url.split(',')[1],'base64'));
      say(!r.cut,`nothing is cut off at the sides (${r.cut})`); say(!r.bad,'same pose gives the same drawing'); say(r.ms<40,`${r.ms.toFixed(1)} ms per drawing`);
      await p.click('#play'); await p.locator('#angle').fill('34'); await p.screenshot({path:path.join(out,'turn-desktop.png'),fullPage:true})}),
    open('phone',{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true}, async p => {
      const a = await look(p); await p.waitForTimeout(700); say(a!==await look(p),'dance moves'); await p.click('#play'); const c = await look(p); await p.waitForTimeout(300); say(c===await look(p),'Pause stops it');
      const f = await p.locator('#c-drawn').boundingBox(); await p.mouse.move(f.x+f.width/2,f.y+80); await p.mouse.down(); await p.mouse.move(f.x+8,f.y+80,{steps:4}); await p.mouse.up(); say(await p.inputValue('#angle')==='-34','she follows a drag');
      const d = await look(p); await p.click('#dark'); say(d!==await look(p),'darker far side can be switched'); await p.click('#dark'); await p.screenshot({path:path.join(out,'turn-phone.png'),fullPage:true})}),
    open('reduced motion',{viewport:{width:390,height:844},reducedMotion:'reduce'}, async p => {const a = await look(p); await p.waitForTimeout(400); say(a===await look(p),'starts still')})]);
  await b.close(); process.exitCode = failed ? 1 : 0;
})();
