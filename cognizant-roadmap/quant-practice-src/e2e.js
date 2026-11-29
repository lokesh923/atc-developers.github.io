const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1366, height: 768}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8768/index.html'); await p.screenshot({path: 'q0.png'});
  await p.click('#btnNext'); await p.screenshot({path: 'q0b.png'}); await p.click('#btnStart');
  console.log('paper1:', await p.evaluate(() => S.list.length + ' ' + $("cm").innerText + ':' + $("cs").innerText + ' ' + S.list[1].id));
  await p.screenshot({path: 'q1.png'});
  await p.locator('#q1').scrollIntoViewIfNeeded(); await p.screenshot({path: 'q2.png'});
  await p.locator('#q10').scrollIntoViewIfNeeded(); await p.screenshot({path: 'q3.png'});
  // answer all correctly except 3, skip 2
  await p.evaluate(() => { S.list.forEach((q, i) => { if (i < 2) return; const k = i < 5 ? (q.a + 1) % 4 : q.a; document.querySelector(`input[name="r_${q.id}"][value="${k}"]`).click(); }); });
  await p.click('#grid button[data-go="0"]');
  console.log('count:', await p.evaluate(() => $("count").innerText));
  p.once('dialog', d => d.accept()); await p.click('#btnSubmit');
  console.log('end:', await p.evaluate(() => $("endScore").innerText + ' | ' + $("kpi").innerText.replace(/\s+/g, ' ')));
  await p.screenshot({path: 'q4.png'});
  await p.click('#btnReview'); await p.locator('#q2').scrollIntoViewIfNeeded(); await p.screenshot({path: 'q5.png'});
  // practice
  await p.evaluate(() => showLanding()); await p.click('#btnNext'); await p.click('.mode[data-m="practice"]'); await p.click('#btnStart');
  await p.selectOption('#fTopic', 'Data Interpretation'); console.log('DI filter:', await p.evaluate(() => $("fCount").innerText));
  await p.evaluate(() => { const q = S.list.find(x => x.fig === 'bars'); document.querySelector(`input[name="r_${q.id}"][value="${q.a}"]`).click(); document.querySelector(`[data-chk="${q.id}"]`).click(); });
  await p.locator('.exp').first().scrollIntoViewIfNeeded(); await p.screenshot({path: 'q6.png'});
  // random mock
  await p.evaluate(() => { S.mode = 'rnd'; startTest(); });
  console.log('random:', await p.evaluate(() => S.list.length + ' figs ' + S.list.filter(q => q.fig).length + ' unique ' + new Set(S.list.map(q => q.id)).size));
  const m = await b.newPage({viewport: {width: 390, height: 844}}); await m.goto('http://127.0.0.1:8768/index.html'); await m.click('#btnNext'); await m.click('#btnStart'); await m.locator('#q1').scrollIntoViewIfNeeded();
  console.log('mobile width', await m.evaluate(() => document.documentElement.scrollWidth)); await m.screenshot({path: 'q7.png'});
  console.log('errors', errs); await b.close();
})();
