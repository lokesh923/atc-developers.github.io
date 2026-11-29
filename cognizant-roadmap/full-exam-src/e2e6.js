const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const errs = [];
 for (const cl of ['C1', 'C2', 'C3']) {
  const p = await b.newPage({viewport: {width: 1366, height: 800}}); p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + __dirname + '/out/index.html'); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.click(`[data-cl="${cl}"]`); await p.fill('#cName', 'Lokesh');
  const flow = await p.evaluate(() => document.getElementById('timeline').innerText.replace(/\n+/g, ' | '));
  console.log(cl, flow);
  if (cl === 'C1') {
    for (const id of ['comm', 'quant', 'games', 'coding', 'sql', 'web', 'mcq']) await p.uncheck(`[data-inc="${id}"]`);
    await p.click('#btnBegin'); await p.click('#btnGo'); await p.waitForTimeout(2000);
    const fr = p.frames().find(f => f !== p.mainFrame());
    console.log(' genai frame:', await fr.evaluate(() => S.list.length + ' qs ' + TRACK.id + ' ' + $("cm").innerText + ':' + $("cs").innerText));
    await p.screenshot({path: 'one_genai.png'});
    await fr.evaluate(() => S.list.forEach(q => document.querySelector(`input[name="r_${q.id}"][value="${q.a}"]`).click()));
    p.once('dialog', d => d.accept()); await fr.click('#btnSubmit');
    await p.waitForSelector('#btnNextSec'); await p.click('#btnNextSec'); await p.waitForTimeout(600);
    console.log(' report:', await p.evaluate(() => document.getElementById('report').innerText.replace(/\s+/g, ' ').slice(0, 260)));
  }
  await p.close();
 }
 console.log('errors', errs); await b.close(); })();
