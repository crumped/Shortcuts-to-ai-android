/* node check-turn.js OUTDIR   Checks turn-study/index.html and saves turn-desktop.png, turn-ring.png and turn-phone.png. Needs Playwright. */
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const out = path.resolve(process.argv[2]||'.'), url = 'file://'+path.resolve(__dirname,'../turn-study/index.html');
(async () => {
  fs.mkdirSync(out,{recursive:true}); const b = await chromium.launch(); let failed = 0;
  const say = (ok, what) => {if (!ok) failed++; console.log(ok ? 'ok  ' : 'FAIL', what)};
  const open = async (name, opts, f) => {const p = await b.newPage(opts), errors = []; p.on('pageerror',e => errors.push(e.message)); await p.route(/^https/,r => r.abort()); await p.goto(url); await f(p);
    say(!errors.length,`${name}: no script errors ${errors.join(' | ')}`); say(await p.evaluate(() => document.documentElement.scrollWidth<=innerWidth),`${name}: no sideways overflow`)};
  const look = p => p.evaluate(() => $('big').toDataURL());
  await Promise.all([
    open('desktop',{viewport:{width:1280,height:900}}, async p => {
      await p.click('#play');
      const r = await p.evaluate(() => {let cut = 0, bad = 0, ms = 0, n = 0; const hash = () => buf.reduce((a,v) => (a*31+v)|0,7), edge = () => {for (let y=0;y<H;y++) if (buf[y*W]||buf[y*W+W-1]) cut++; for (let x=0;x<W;x++) if (buf[x]||buf[(H-1)*W+x]) cut++};
        for (let i=0;i<112;i++){const t = performance.now(); draw(i/20,'',.3,'smile','spin',i/20); ms += performance.now()-t; n++; edge()}
        for (let a=-180;a<180;a+=5) for (const m of ['calm','smile','surprised','sad','sleepy']){draw(1,'',.3,m,'round',a); edge()}
        for (const a of [0,90,180]){let first; for (let i=0;i<50;i++){draw(1,'',.3,'smile','round',a); first ??= hash(); if (hash()!==first) bad++}}
        return {cut,bad,ms:ms/n}});
      say(!r.cut,`nothing is cut off in the spin, at any angle, with any expression (${r.cut})`); say(!r.bad,'same pose gives the same drawing'); say(r.ms<40,`${r.ms.toFixed(1)} ms per drawing`);
      await p.screenshot({path:path.join(out,'turn-desktop.png'),fullPage:true}); await p.locator('#angle').fill('-60'); await p.locator('#big').screenshot({path:path.join(out,'turn-ring.png')})}),
    open('phone',{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true}, async p => {
      const a = await look(p); await p.waitForTimeout(500); say(a!==await look(p),'spin moves'); await p.waitForTimeout(700); await p.click('#play'); const c = await look(p); await p.waitForTimeout(300); say(c===await look(p),'Pause stops it');
      await p.locator('#angle').fill('0'); const f = await p.locator('#big').boundingBox(); await p.mouse.move(f.x+60,f.y+120); await p.mouse.down(); await p.mouse.move(f.x+160,f.y+120,{steps:4}); await p.mouse.up(); say(+await p.inputValue('#angle')>60,'a drag turns her');
      const d = await look(p); await p.click('#halo'); say(d!==await look(p),'ring can be switched off'); await p.click('#halo'); await p.click('#play'); const e = await look(p); await p.waitForTimeout(400); say(e!==await look(p),'Play starts again'); await p.screenshot({path:path.join(out,'turn-phone.png')})}),
    open('reduced motion',{viewport:{width:390,height:844},reducedMotion:'reduce'}, async p => {const a = await look(p); await p.waitForTimeout(400); say(a===await look(p),'starts still')})]);
  await b.close(); process.exitCode = failed ? 1 : 0;
})();
