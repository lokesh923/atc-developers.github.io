// open the single file directly from disk (file://), like the user does
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required']});
  const p = await b.newPage({viewport: {width: 1366, height: 800}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 150)); });
  await p.goto('file://' + __dirname + '/out/index.html'); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.fill('#cName', 'Lokesh'); await p.click('#btnBegin'); await p.waitForTimeout(300);
  const fr = () => p.frames().find(f => f !== p.mainFrame());
  const go = async () => { await p.click('#btnGo'); await p.waitForTimeout(2500); };
  const next = async (name) => { await p.waitForSelector('#btnNextSec', {timeout: 60000}); console.log(' ', name, '->', await p.evaluate(() => document.querySelector('.bcard .big').innerText)); await p.click('#btnNextSec'); await p.waitForTimeout(300); };
  // 1 communication: check that it opens and mic check works, then skip
  await go(); console.log('comm frame:', await fr().evaluate(() => !!document.querySelector('#micBtn') ? 'mic check screen' : document.body.innerText.slice(0, 80)));
  await fr().click('#micBtn'); await p.waitForTimeout(1500); console.log(' mic ok:', await fr().evaluate(() => window.CCL.st.micOK));
  await p.screenshot({path: 'one_comm.png'});
  p.once('dialog', d => d.accept()); await p.click('#btnSkip'); await p.waitForTimeout(300);
  // 2 quant
  await go(); console.log('quant:', await fr().evaluate(() => S.list.length + ' qs, timer ' + $("cm").innerText + ':' + $("cs").innerText)); await p.screenshot({path: 'one_quant.png'});
  await fr().evaluate(() => S.list.forEach((q, i) => document.querySelector(`input[name="r_${q.id}"][value="${i % 4 ? q.a : (q.a + 1) % 4}"]`).click()));
  p.once('dialog', d => d.accept()); await fr().click('#btnSubmit'); await next('quant');
  // 3 games
  await go(); for (let i = 0; i < 4; i++) { await fr().click('#iStart'); await p.waitForTimeout(300); await fr().evaluate(() => { if (S.key !== 'motion') answer(S.p.answer); }); await p.waitForTimeout(900); await fr().evaluate(() => { S.end = Date.now(); }); await p.waitForTimeout(500); if (i < 3) await fr().click('#rNext'); }
  await next('games');
  // 4 coding (java on the real online compiler)
  await go(); console.log('coding:', await fr().evaluate(() => S.list.length + ' qs ' + S.lang + ' ' + $("timer").innerText));
  await p.screenshot({path: 'one_coding.png'});
  p.once('dialog', d => d.accept()); await fr().click('#btnFinish'); await next('coding');
  // 5 sql
  await go(); await fr().waitForFunction(() => S.list.length === 2, null, {timeout: 20000});
  await fr().evaluate(async () => { go(0); ed.setValue(curQ().ref); await submit(); }); await p.screenshot({path: 'one_sql.png'});
  p.once('dialog', d => d.accept()); await fr().click('#btnFinish'); await next('sql');
  // 6 web
  await go(); await p.waitForTimeout(1000); await p.screenshot({path: 'one_web.png'}); p.once('dialog', d => d.accept()); await fr().click('#btnFinish'); await next('web');
  // 7 mcq
  await go(); await fr().evaluate(() => S.list.forEach(q => document.querySelector(`input[name="r_${q.id}"][value="${q.a}"]`).click())); p.once('dialog', d => d.accept()); await fr().click('#btnSubmit');
  await p.waitForSelector('#btnNextSec', {timeout: 30000}); await p.click('#btnNextSec'); await p.waitForTimeout(800);
  console.log('report:', await p.evaluate(() => document.getElementById('report').innerText.replace(/\s+/g, ' ').slice(0, 330)));
  await p.screenshot({path: 'one_report.png', fullPage: true});
  console.log('errors', errs); await b.close();
})();
