const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1366, height: 800}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8769/index.html'); await p.screenshot({path: 'h0.png', fullPage: true});
  for (const k of ['switch', 'gap', 'grid', 'inductive']) {
    await p.click(`[data-play="${k}"]`); await p.click('#iStart'); await p.waitForTimeout(200);
    const seen = new Set();
    for (let i = 0; i < 11; i++) {
      const v = await p.evaluate(() => S.p.variant || (S.p.ops ? S.p.ops.length : S.p.n));
      seen.add(String(v));
      if (i === 2 || i === 6 || i === 10) await p.screenshot({path: `s_${k}_${i}.png`});
      await p.evaluate(() => answer(S.p.answer)); await p.waitForTimeout(800);
    }
    await p.evaluate(() => answer(-5)); await p.waitForTimeout(400); await p.screenshot({path: `w_${k}.png`}); await p.waitForTimeout(1500);
    console.log(k, await p.evaluate(() => ({level: S.level + 1, score: S.score, solved: S.solved, tried: S.tried})), 'variants seen', [...seen].join(','));
    await p.evaluate(() => { S.end = Date.now(); }); await p.waitForTimeout(400);
    console.log(' result', await p.evaluate(() => $("rScore").innerText + ' | ' + $("rKpi").innerText.replace(/\s+/g, ' ')));
    await p.click('#rHub');
  }
  await p.click('[data-play="motion"]'); await p.click('#iStart'); await p.waitForTimeout(200);
  for (let lv = 0; lv < 8; lv++) {
    const path = await p.evaluate(() => {
      const pz = S.p, w = pz.w; const rock = new Set(pz.rocks.map(([r, c]) => r * w + c)); const hole = pz.hole[0] * w + pz.hole[1];
      const st0 = {b: pz.ball[0] * w + pz.ball[1], k: pz.blocks.map(([r, c]) => r * w + c), path: []}; const key = s => s.b + '|' + s.k.slice().sort((a, b) => a - b).join(',');
      const seen = new Set([key(st0)]); let q = [st0];
      while (q.length) { const nq = []; for (const s of q) { const occ = new Set(s.k.concat(s.b)); const pcs = [s.b].concat(s.k);
        for (let i = 0; i < pcs.length; i++) for (const [dr, dc] of [[0,1],[1,0],[0,-1],[-1,0]]) { const r = Math.floor(pcs[i] / w) + dr, c = pcs[i] % w + dc; if (r < 0 || c < 0 || r >= pz.h || c >= w) continue; const t = r * w + c; if (rock.has(t) || occ.has(t) || (i > 0 && t === hole)) continue;
          const ns = i === 0 ? {b: t, k: s.k, path: s.path.concat([[i, r, c]])} : {b: s.b, k: s.k.map((x, j) => j === i - 1 ? t : x), path: s.path.concat([[i, r, c]])};
          if (ns.b === hole) return ns.path; const kk = key(ns); if (!seen.has(kk)) { seen.add(kk); nq.push(ns); } } } q = nq; } });
    for (const [i, r, c] of path) await p.evaluate(([i, r, c]) => { S.m.sel = i === 0 ? 'ball' : 'b' + (i - 1); moveTo(r, c); }, [i, r, c]);
    if (lv === 6) await p.screenshot({path: 's_motion.png'});
    await p.waitForTimeout(1100);
  }
  console.log('motion', await p.evaluate(() => ({level: S.level + 1, board: S.p.w, best: S.p.best, score: S.score})));
  await p.screenshot({path: 's_motion2.png'});
  await p.evaluate(() => { S.end = Date.now(); }); await p.waitForTimeout(400); await p.click('#rHub');
  await p.screenshot({path: 'h1.png', fullPage: true});
  const m = await b.newPage({viewport: {width: 390, height: 844}}); await m.goto('http://127.0.0.1:8769/index.html'); await m.screenshot({path: 'hm.png', fullPage: true});
  for (const k of ['switch', 'gap', 'motion', 'inductive', 'grid']) { await m.click(`[data-play="${k}"]`); await m.click('#iStart'); await m.waitForTimeout(150); await m.evaluate(() => { S.level = 11; next(); }); await m.waitForTimeout(150);
    console.log('mobile', k, await m.evaluate(() => document.documentElement.scrollWidth)); if (k === 'switch') await m.screenshot({path: 'm_switch.png'}); await m.evaluate(() => { S.end = Date.now(); }); await m.waitForTimeout(300); await m.click('#rHub'); }
  console.log('errors', errs); await b.close();
})();
