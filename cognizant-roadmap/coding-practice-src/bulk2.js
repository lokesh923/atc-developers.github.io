const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const base = process.argv[2] || 'http://127.0.0.1:8765';
  const only = process.argv[3] ? process.argv[3].split(',') : null;
  const opts = process.env.HTTPS_PROXY ? {proxy:{server:process.env.HTTPS_PROXY, bypass:'127.0.0.1,localhost'}} : {};
  const b = await chromium.launch(opts); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html' + (base.includes('127.0.0.1') ? '?wandbox=' + base : ''));
  const sol = JSON.parse(fs.readFileSync('pysol2.json')); if (!base.includes('127.0.0.1')) await p.evaluate(() => window.__pace = 4000);
  const r = await p.evaluate(async ([sol, only]) => {
    const out = [];
    for (const q of QS){
      if (only && !only.includes(q.key)) continue;
      if (window.__pace) await new Promise(r => setTimeout(r, window.__pace));
      const x = await execute("python", sol[q.key], q.tests.map(t => t.stdin), () => {});
      if (x.compileError || x.fatal) { out.push([q.key, "CE " + (x.compileError || x.fatal)]); continue; }
      const bad = q.tests.map((t, i) => same(q, x.results[i].out, t) ? null : [i, x.results[i], t.out]).filter(Boolean);
      out.push([q.key, bad.length ? JSON.stringify(bad[0]).slice(0, 300) : ""]);
    }
    return out;
  }, [sol, only]);
  const f = r.filter(x => x[1]); console.log("checked", r.length, "failed", f.length); f.slice(0, 10).forEach(x => console.log(x[0], x[1]));
  console.log("pageerrors", errs); await b.close();
})();
