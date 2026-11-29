const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const ctx = {}; for (const f of ['bank1.js', 'bank2.js', 'bank3.js']) new Function('window', 'globalThis', fs.readFileSync(f, 'utf8'))(ctx, ctx);
  const sols = Object.fromEntries(ctx.WEB_BANK.map(q => [q.key, q.sol]));
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1366, height: 768}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8767/index.html');
  await p.screenshot({path: 'w0.png'});
  await p.click('#btnNext'); await p.click('.mode[data-m="practice"]'); await p.click('#btnStart');
  await p.click('#btnList'); await p.fill('#qSearch', 'simple counter'); await p.click('#qList button');
  await p.waitForTimeout(800); await p.screenshot({path: 'w1.png'});
  // edit through the editor docs like a candidate
  const patch = async (key) => p.evaluate(([sol]) => { sol.forEach(([f, a, b]) => { showFile(f); const v = ed.getValue(); ed.setValue(v.split(a).join(b)); }); showFile("html"); }, [sols[key]]);
  await patch('1W05');
  await p.click('#btnSubmit'); await p.waitForFunction(() => !S.busy, null, {timeout: 60000});
  console.log('counter submit:', await p.evaluate(() => $("vTests").innerText.replace(/\s+/g, " ").slice(0, 200)));
  await p.click('.otabs .t[data-v="vResult"]'); await p.waitForTimeout(900);
  const fr = p.frameLocator('#frame'); await fr.locator('#increment').click(); await fr.locator('#increment').click();
  console.log('live preview counter:', await fr.locator('#counter').innerText());
  await p.screenshot({path: 'w2.png'});
  // console capture
  await p.evaluate(() => { showFile("js"); ed.setValue(ed.getValue() + "\nconsole.log('hello from js'); undefinedFn();"); });
  await p.waitForTimeout(1200); await p.click('.otabs .t[data-v="vConsole"]');
  console.log('console:', await p.evaluate(() => $("cons").innerText.replace(/\n/g, " | ")));
  // full validation of all questions with the built runner
  const all = await p.evaluate(async (sols) => { const out = []; for (const q of QS) { const f = {html: q.html, css: q.css, js: q.js}; sols[q.key].forEach(([k, a, b]) => f[k] = f[k].split(a).join(b)); const r1 = await FE.runTests(f, q.tests); const r0 = await FE.runTests({html: q.html, css: q.css, js: q.js}, q.tests); out.push([q.key, r1.filter(x => x.ok).length + '/' + r1.length, r0.filter(x => x.ok).length]); } return out; }, sols);
  console.log('solutions not full:', all.filter(x => x[1].split('/')[0] !== x[1].split('/')[1]), 'starter passes:', all.filter(x => x[2] > 0).map(x => x[0] + ':' + x[2]).join(' '));
  // exam
  await p.click('#btnFinish'); await p.click('#btnNext'); await p.click('.mode[data-m="exam"]'); await p.click('#btnStart');
  console.log('exam:', await p.evaluate(() => S.list.length + ' ' + $("timer").innerText + ' ' + curQ().title));
  p.once('dialog', d => d.accept()); await p.click('#btnFinish'); await p.waitForSelector('#ovEnd:not([hidden])', {timeout: 30000});
  console.log('end:', await p.evaluate(() => $("endScore").innerText + ' ' + $("endRows").innerText.replace(/\s+/g, ' ').slice(0, 160)));
  const m = await b.newPage({viewport: {width: 390, height: 844}}); await m.goto('http://127.0.0.1:8767/index.html'); await m.click('#btnNext'); await m.click('#btnStart'); await m.waitForTimeout(500);
  console.log('mobile width', await m.evaluate(() => document.documentElement.scrollWidth)); await m.screenshot({path: 'w3.png'});
  console.log('errors', errs); await b.close();
})();
