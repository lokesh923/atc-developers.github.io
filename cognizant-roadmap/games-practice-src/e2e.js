const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1366, height: 768}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8769/index.html'); await p.screenshot({path: 'g0.png', fullPage: true});
  for (const k of ['gap', 'switch', 'grid', 'inductive']) {
    await p.click(`[data-play="${k}"]`); await p.screenshot({path: 'i_' + k + '.png'}); await p.click('#iStart'); await p.waitForTimeout(200);
    await p.screenshot({path: 'p_' + k + '.png'});
    for (let i = 0; i < 8; i++) { await p.evaluate(() => answer(S.p.answer)); await p.waitForTimeout(500); }
    await p.evaluate(() => answer((S.p.answer + 1) % 2)); await p.waitForTimeout(1200);
    await p.screenshot({path: 'p2_' + k + '.png'});
    console.log(k, await p.evaluate(() => ({lvl: S.level + 1, score: S.score, solved: S.solved, tried: S.tried})));
    await p.evaluate(() => { S.end = Date.now(); }); await p.waitForTimeout(400);
    console.log(' result:', await p.evaluate(() => $("rScore").innerText + ' ' + $("rKpi").innerText.replace(/\s+/g, ' ')));
    await p.click('#rHub');
  }
  // motion: play by clicking along a BFS solution computed in page
  await p.click('[data-play="motion"]'); await p.click('#iStart'); await p.waitForTimeout(200); await p.screenshot({path: 'p_motion.png'});
  // move ball one step via keyboard if possible, then reset, then skip
  const before = await p.evaluate(() => S.m.moves);
  for (const k of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']) await p.keyboard.press(k);
  console.log('motion moves after arrows', before, '->', await p.evaluate(() => S.m.moves), 'best', await p.evaluate(() => S.p.best), 'check', await p.evaluate(() => GAMES.solveMotion(S.p, 20)));
  await p.click('#mReset'); console.log('reset moves', await p.evaluate(() => S.m.moves));
  // solve with an in-page BFS that records moves
  const solved = await p.evaluate(() => {
    const pz = S.p, w = pz.w; const rock = new Set(pz.rocks.map(([r, c]) => r * w + c)); const hole = pz.hole[0] * w + pz.hole[1];
    const st0 = {b: pz.ball[0] * w + pz.ball[1], k: pz.blocks.map(([r, c]) => r * w + c), path: []}; const key = s => s.b + '|' + s.k.slice().sort().join(',');
    const seen = new Set([key(st0)]); let q = [st0];
    while (q.length) { const nq = []; for (const s of q) { const occ = new Set(s.k.concat(s.b)); const pcs = [s.b].concat(s.k);
      for (let i = 0; i < pcs.length; i++) for (const [dr, dc] of [[0,1],[1,0],[0,-1],[-1,0]]) { const r = Math.floor(pcs[i] / w) + dr, c = pcs[i] % w + dc; if (r < 0 || c < 0 || r >= pz.h || c >= w) continue; const t = r * w + c; if (rock.has(t) || occ.has(t) || (i > 0 && t === hole)) continue;
        const ns = i === 0 ? {b: t, k: s.k, path: s.path.concat([[i, r, c]])} : {b: s.b, k: s.k.map((x, j) => j === i - 1 ? t : x), path: s.path.concat([[i, r, c]])};
        if (ns.b === hole) return ns.path; const kk = key(ns); if (!seen.has(kk)) { seen.add(kk); nq.push(ns); } } } q = nq; }
  });
  for (const [i, r, c] of solved) { await p.evaluate(([i, r, c]) => { S.m.sel = i === 0 ? 'ball' : 'b' + (i - 1); moveTo(r, c); }, [i, r, c]); }
  await p.waitForTimeout(300); console.log('motion solved in', solved.length, 'score', await p.evaluate(() => S.score + ' ' + S.solved));
  await p.waitForTimeout(700); await p.screenshot({path: 'p2_motion.png'});
  await p.click('#mSkip'); console.log('after skip tried', await p.evaluate(() => S.tried));
  await p.evaluate(() => { S.end = Date.now(); }); await p.waitForTimeout(400); await p.click('#rHub');
  // full section flow
  await p.click('#btnFull'); console.log('full first intro:', await p.evaluate(() => $("iTitle").innerText)); await p.click('#iStart');
  await p.evaluate(() => { S.end = Date.now(); }); await p.waitForTimeout(400);
  console.log('next btn:', await p.evaluate(() => $("rNext") && $("rNext").innerText));
  await p.screenshot({path: 'g1.png'});
  const m = await b.newPage({viewport: {width: 390, height: 844}}); await m.goto('http://127.0.0.1:8769/index.html'); await m.screenshot({path: 'm0.png', fullPage: true});
  await m.click('[data-play="motion"]'); await m.click('#iStart'); await m.waitForTimeout(200);
  console.log('mobile width', await m.evaluate(() => document.documentElement.scrollWidth)); await m.screenshot({path: 'm1.png'});
  await m.evaluate(() => { S.end = Date.now(); }); await m.waitForTimeout(300); await m.click('#rHub');
  await m.click('[data-play="switch"]'); await m.click('#iStart'); await m.waitForTimeout(200); await m.evaluate(() => { S.level = 10; next(); });
  console.log('mobile switch width', await m.evaluate(() => document.documentElement.scrollWidth)); await m.screenshot({path: 'm2.png'});
  console.log('errors', errs); await b.close();
})();
