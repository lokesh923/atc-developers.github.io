// node build.js out/index.html  — builds the single-file page; renders Output Preview images from the reference solutions.
const fs = require('fs'), path = require('path'); const H = __dirname;
const { chromium } = require('playwright');
const rd = f => fs.readFileSync(path.join(H, f), 'utf8');
const safe = s => s.replace(/<\/script/gi, '<\\/script');
(async () => {
  global.window = undefined;
  const ctx = {}; ctx.globalThis = ctx;
  for (const f of ['bank1.js', 'bank2.js', 'bank3.js']) new Function('window', 'globalThis', rd(f))(ctx, ctx);
  new Function('window', 'globalThis', 'document', rd('runner.js'))(ctx, ctx, undefined);
  const bank = ctx.WEB_BANK;
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 760, height: 460}});
  const data = [];
  for (const q of bank) {
    const sol = ctx.FE.applySol(q);
    await p.setContent(ctx.FE.buildDoc(sol, 'test'), {waitUntil: 'load'}); await p.waitForTimeout(150);
    const img = await p.screenshot({type: 'jpeg', quality: 68});
    data.push({key: q.key, set: q.set, title: q.title, intro: q.intro, obj: q.obj, cons: q.cons || [], html: q.html, css: q.css, js: q.js, tests: q.tests, preview: 'data:image/jpeg;base64,' + img.toString('base64')});
  }
  await b.close();
  let out = rd('app.html');
  const parts = {'/*CM_CSS*/': rd('vendor/cm.css'), '/*CM_JS*/': safe(rd('vendor/cm_web.js')), '/*RUNNER*/': safe(rd('runner.js')), '/*QDATA*/': safe(JSON.stringify(data))};
  for (const [k, v] of Object.entries(parts)) { const i = out.indexOf(k); if (i < 0) throw new Error('missing ' + k); out = out.slice(0, i) + v + out.slice(i + k.length); }
  fs.mkdirSync(path.dirname(path.resolve(process.argv[2])), {recursive: true});
  fs.writeFileSync(process.argv[2], out); console.log(process.argv[2], Math.round(out.length / 1024), 'KB', data.length, 'questions');
})();
