const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']});
  const p = await b.newPage({viewport: {width: 1366, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const U = 'http://127.0.0.1:8790/';
  await p.goto(U + 'full-exam/index.html'); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.screenshot({path: 'fe0.png', fullPage: true});
  await p.fill('#cName', 'Test Candidate');
  // keep quant, sql, web, mcq only
  for (const id of ['comm', 'games', 'coding']) await p.uncheck(`[data-inc="${id}"]`);
  await p.click('#btnBegin'); await p.waitForTimeout(300); await p.screenshot({path: 'fe1.png'});
  const f = () => p.frames().find(x => x.url().includes('exam=1'));
  const step = async (name, solve) => {
    await p.click('#btnGo'); await p.waitForTimeout(2500);
    const fr = f(); console.log('section', name, 'frame', fr && fr.url().replace(U, ''));
    await solve(fr);
    await p.waitForSelector('#btnNextSec', {timeout: 30000});
    console.log('  done card:', await p.evaluate(() => document.querySelector('.bcard').innerText.replace(/\s+/g, ' ').slice(0, 120)));
    if (name === 'quant') await p.screenshot({path: 'fe2.png'});
    await p.click('#btnNextSec'); await p.waitForTimeout(300);
  };
  await step('quant', async fr => { await fr.evaluate(() => { S.list.forEach((q, i) => { const k = i % 3 ? q.a : (q.a + 1) % 4; document.querySelector(`input[name="r_${q.id}"][value="${k}"]`).click(); }); }); fr.page().once('dialog', d => d.accept()); await fr.click('#btnSubmit'); });
  await step('sql', async fr => { await fr.waitForFunction(() => S.list.length === 2, null, {timeout: 20000}); await fr.evaluate(async () => { for (let i = 0; i < 2; i++) { go(i); ed.setValue(curQ().ref); await submit(); } }); fr.page().once('dialog', d => d.accept()); await fr.click('#btnFinish'); });
  await step('web', async fr => { await fr.evaluate(() => { S.files.html = S.files.html + ''; }); fr.page().once('dialog', d => d.accept()); await fr.click('#btnFinish'); });
  await step('mcq', async fr => { await fr.evaluate(() => { S.list.forEach(q => document.querySelector(`input[name="r_${q.id}"][value="${q.a}"]`).click()); }); fr.page().once('dialog', d => d.accept()); await fr.click('#btnSubmit'); });
  await p.waitForTimeout(800); await p.screenshot({path: 'fe3.png', fullPage: true});
  console.log('report:', await p.evaluate(() => document.getElementById('report').innerText.replace(/\s+/g, ' ').slice(0, 400)));
  // standalone auto-start checks
  for (const u of ['comm-practice/index.html?exam=1', 'games-practice/index.html?exam=1', 'coding-practice/index.html?exam=1&lang=python', 'mcq-cloud/index.html?exam=1']) {
    const q = await b.newPage(); q.on('pageerror', e => errs.push(u + ': ' + e.message)); await q.goto(U + u); await q.waitForTimeout(1500);
    console.log(u, '->', await q.evaluate(() => (document.querySelector('#micBtn') ? 'system check screen' : '') + (document.getElementById('ovIntro') && !document.getElementById('ovIntro').hidden ? 'game intro: ' + document.getElementById('iTitle').innerText : '') + (window.S && S.list && S.list.length ? 'started ' + S.list.length + ' qs ' + (S.lang || S.mode) : '')));
    await q.close();
  }
  const m = await b.newPage({viewport: {width: 390, height: 844}}); await m.goto(U + 'full-exam/index.html'); console.log('mobile width', await m.evaluate(() => document.documentElement.scrollWidth));
  console.log('errors', errs); await b.close();
})();
