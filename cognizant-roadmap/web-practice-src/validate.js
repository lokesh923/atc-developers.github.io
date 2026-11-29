const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + __dirname + '/harness.html');
  const out = await p.evaluate(async (only) => {
    const r = [];
    for (const q of WEB_BANK) {
      if (only && !only.split(',').includes(q.key)) continue;
      let sol; try { sol = FE.applySol(q); } catch (e) { r.push([q.key, 'PATCH ' + e.message]); continue; }
      const a = await FE.runTests({html: q.html, css: q.css, js: q.js}, q.tests);
      const s = await FE.runTests(sol, q.tests);
      r.push([q.key, q.title, 'starter ' + a.filter(x => x.ok).length + '/' + a.length + ' [' + a.filter(x => x.ok).map(x => x.name).join('; ') + ']', 'solution ' + s.filter(x => x.ok).length + '/' + s.length, s.filter(x => !x.ok).map(x => x.name + ' :: ' + x.err).join(' | ')]);
    }
    return r;
  }, process.argv[2] || null);
  out.forEach(x => console.log(x.join('  ')));
  console.log('keys', out.length, 'pageerrors', errs);
  await b.close();
})();
