const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const t of ['java', 'python', 'csharp', 'cloud', 'genai']) {
    const p = await b.newPage({viewport: {width: 1366, height: 768}}); p.on('pageerror', e => errs.push(t + ': ' + e.message));
    await p.goto(`http://127.0.0.1:8770/mcq-${t}/index.html`); if (t === 'java') await p.screenshot({path: 'x0.png'});
    await p.click('#btnNext'); await p.click('#btnStart');
    const info = await p.evaluate(() => S.list.length + ' ' + $("cm").innerText + ':' + $("cs").innerText + ' figs ' + S.list.filter(q => q.fig).length + ' code ' + S.list.filter(q => q.code).length + ' topics ' + new Set(S.list.map(q => q.topic)).size);
    await p.evaluate(() => S.list.forEach((q, i) => { const k = i === 0 ? (q.a + 1) % q.o.length : q.a; document.querySelector(`input[name="r_${q.id}"][value="${k}"]`).click(); }));
    p.once('dialog', d => d.accept()); await p.click('#btnSubmit');
    const res = await p.evaluate(() => $("endScore").innerText);
    // check shuffled positions vary
    const pos = await p.evaluate(() => S.list.map(q => S.ord[q.id].indexOf(q.a)).join(''));
    await p.click('#btnReview');
    const fi = await p.evaluate(() => S.list.findIndex(q => q.fig)); if (fi >= 0) { await p.locator('#q' + fi).scrollIntoViewIfNeeded(); await p.screenshot({path: `fig_${t}.png`}); }
    const ci = await p.evaluate(() => S.list.findIndex(q => q.code)); if (ci >= 0) { await p.locator('#q' + ci).scrollIntoViewIfNeeded(); await p.screenshot({path: `code_${t}.png`}); }
    // practice
    await p.evaluate(() => showLanding()); await p.click('#btnNext'); await p.click('.mode[data-m="practice"]'); await p.click('#btnStart');
    await p.selectOption('#fType', 'fig'); const nf = await p.evaluate(() => $("fCount").innerText);
    console.log(t, '|', info, '| score', res, '| answer positions', pos, '| practice figs', nf);
    await p.close();
  }
  const m = await b.newPage({viewport: {width: 390, height: 844}}); await m.goto('http://127.0.0.1:8770/mcq-java/index.html'); await m.click('#btnNext'); await m.click('#btnStart');
  await m.evaluate(() => { const i = S.list.findIndex(q => q.code); document.getElementById('q' + i).scrollIntoView(); });
  console.log('mobile width', await m.evaluate(() => document.documentElement.scrollWidth)); await m.screenshot({path: 'xm.png'});
  console.log('errors', errs); await b.close();
})();
