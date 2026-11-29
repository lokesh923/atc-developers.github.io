const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']}); const U = 'http://127.0.0.1:8790/'; const errs = [];
  const q = await b.newPage(); q.on('pageerror', e => errs.push(e.message));
  await q.goto(U + 'coding-practice/index.html?exam=1&lang=python'); await q.waitForTimeout(800);
  console.log('coding', await q.evaluate(() => S.list.length + ' ' + S.lang + ' ' + S.mode + ' ' + $("timer").innerText + ' landing hidden ' + $("ovStart").hidden));
  await q.evaluate(() => { window.msgs = []; addEventListener('message', e => msgs.push(e.data)); });
  q.once('dialog', d => d.accept()); await q.click('#btnFinish'); await q.waitForTimeout(500);
  console.log(' msg', await q.evaluate(() => JSON.stringify(msgs)));
  const g = await b.newPage(); g.on('pageerror', e => errs.push(e.message)); await g.goto(U + 'games-practice/index.html?exam=1');
  await g.evaluate(() => { window.msgs = []; addEventListener('message', e => msgs.push(e.data)); });
  for (let i = 0; i < 4; i++) { await g.click('#iStart'); await g.waitForTimeout(200); if (S_ok = true) await g.evaluate(() => { if (S.key !== 'motion') answer(S.p.answer); }); await g.waitForTimeout(900); await g.evaluate(() => { S.end = Date.now(); }); await g.waitForTimeout(500); if (i < 3) await g.click('#rNext'); }
  console.log('games msg', await g.evaluate(() => JSON.stringify(msgs)));
  const c = await b.newPage(); c.on('pageerror', e => errs.push(e.message)); await c.goto(U + 'comm-practice/index.html?exam=1'); await c.waitForTimeout(800);
  console.log('comm check screen', await c.evaluate(() => !!document.querySelector('#micBtn') && document.querySelector('#doneBtn') && true));
  console.log('errors', errs); await b.close();
})();
