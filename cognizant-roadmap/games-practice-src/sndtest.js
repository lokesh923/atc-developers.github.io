const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({args: ['--autoplay-policy=no-user-gesture-required']}); const p = await b.newPage({viewport: {width: 1366, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8769/index.html');
  await p.click('[data-play="switch"]'); await p.click('#iStart'); await p.waitForTimeout(1200);
  console.log('music playing', await p.evaluate(() => SND.playing));
  await p.evaluate(() => answer(S.p.answer)); await p.waitForTimeout(900); await p.evaluate(() => answer(-3)); await p.waitForTimeout(500);
  await p.click('.gtop [data-snd="music"]'); console.log('after toggle', await p.evaluate(() => SND.playing + ' ' + JSON.stringify(SND.pref)));
  await p.click('.gtop [data-snd="music"]'); await p.waitForTimeout(500);
  await p.screenshot({path: 'snd.png'});
  await p.evaluate(() => { S.end = Date.now() + 11000; }); await p.waitForTimeout(12500);
  console.log('after end music', await p.evaluate(() => SND.playing), 'result open', await p.evaluate(() => !$("ovResult").hidden));
  console.log('errors', errs); await b.close();
})();
