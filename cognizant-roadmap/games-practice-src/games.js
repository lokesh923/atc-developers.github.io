/* Puzzle generators for the 5 games. Pure logic (no DOM) so they can be tested in node.
   level is 0-based (Level 1 = 0). Every puzzle has exactly one correct answer. */
(function (root) {
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const randPerm = n => shuffle([...Array(n).keys()]);
  const applyOp = (arr, op) => op.map(i => arr[i]);           // output[k] = input[op[k]]
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const code = op => op.map(i => i + 1).join("");
  const fixedPoints = op => op.filter((x, i) => x === i).length;
  const isRun = op => op.every((x, i) => i === 0 || x === op[i - 1] + 1) || op.every((x, i) => i === 0 || x === op[i - 1] - 1);
  const SYMS = 8;                                             // number of symbol designs available in the UI

  /* ---------------------------------------------------------------- Switch challenge
     Operators reorder a row of symbols: code 3142 means output k = input code[k].
     Variants: find the operator, find the output row, find the input row. Chains of 1-3 operators. */
  function goodOp(n, used) {
    for (let t = 0; t < 400; t++) {
      const p = randPerm(n);
      if (fixedPoints(p) > (n <= 4 ? 0 : 1)) continue;        // no lazy codes that leave symbols in place
      if (isRun(p)) continue;                                 // no 1234 / 4321 style codes
      if (used && used.has(code(p)) && t < 300) continue;     // avoid repeats within the session
      return p;
    }
    return randPerm(n);
  }
  function switchPuzzle(level, used) {
    used = used || new Set();
    const n = level < 2 ? 4 : level < 5 ? 5 : level < 9 ? 6 : 7;
    const chainLen = level < 2 ? 1 : level < 4 ? (Math.random() < 0.5 ? 1 : 2) : level < 8 ? 2 : (Math.random() < 0.5 ? 2 : 3);
    const variant = level < 1 ? "op" : pick(level < 3 ? ["op", "op", "out"] : ["op", "op", "out", "in"]);
    const input = shuffle([...Array(SYMS).keys()]).slice(0, n);
    const ops = [...Array(chainLen)].map(() => goodOp(n, used));
    ops.forEach(o => used.add(code(o)));
    const runAll = (inp, list) => list.reduce((a, o) => applyOp(a, o), inp);
    const output = runAll(input, ops);
    if (variant === "op") {
      const unknown = rnd(chainLen);
      const run = c => runAll(input, ops.map((o, i) => i === unknown ? c : o));
      const opts = [ops[unknown]]; let g = 0;
      while (opts.length < 4 && g++ < 2000) { const c = goodOp(n); if (!opts.some(o => same(o, c)) && !same(run(c), output)) opts.push(c); }
      const s = shuffle(opts);
      return {type: "switch", variant, n, input, output, ops, unknown, options: s.map(code), answer: s.findIndex(o => same(o, ops[unknown]))};
    }
    const target = variant === "out" ? output : input;
    const rows = [target]; let g = 0;
    while (rows.length < 4 && g++ < 2000) {
      let r = target.slice();
      if (Math.random() < 0.6 || chainLen === 1) { const i = rnd(n); let j = rnd(n); if (i === j) j = (i + 1) % n; [r[i], r[j]] = [r[j], r[i]]; if (Math.random() < 0.5) { const k = rnd(n), l = (k + 2) % n; [r[k], r[l]] = [r[l], r[k]]; } }
      else r = variant === "out" ? runAll(input, ops.slice().reverse()) : runAll(output, ops);
      if (!rows.some(x => same(x, r))) rows.push(r);
    }
    while (rows.length < 4) { const r = shuffle(target); if (!rows.some(x => same(x, r))) rows.push(r); }
    const s = shuffle(rows);
    return {type: "switch", variant, n, input, output, ops, rows: s, answer: s.findIndex(r => same(r, target))};
  }

  /* ---------------------------------------------------------------- Gap challenge (deductive grid) */
  function latin(n) {
    const base = [...Array(n)].map((_, r) => [...Array(n)].map((_, c) => (r + c) % n));
    const rows = randPerm(n), cols = randPerm(n), sym = shuffle([...Array(SYMS).keys()]).slice(0, n);
    return {grid: rows.map(r => cols.map(c => base[r][c])), sym};
  }
  function targetValues(grid, n, tr, tc, limit) {
    // DFS with bitmask candidates and "fewest candidates first"; returns the set of values the target can take
    const full = (1 << n) - 1, g = grid.map(r => r.slice());
    const rowM = Array(n).fill(0), colM = Array(n).fill(0);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (g[r][c] >= 0) { rowM[r] |= 1 << g[r][c]; colM[c] |= 1 << g[r][c]; }
    const found = new Set(); let nodes = 0, aborted = false;
    const pc = x => { let k = 0; while (x) { x &= x - 1; k++; } return k; };
    const solve = () => {
      if (found.size >= limit || aborted) return;
      if (++nodes > 60000) { aborted = true; return; }
      let br = -1, bc = -1, bm = 0, bn = 99;
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (g[r][c] < 0) {
        const m = full & ~(rowM[r] | colM[c]); const k = pc(m);
        if (k === 0) return;
        if (k < bn) { bn = k; br = r; bc = c; bm = m; }
      }
      if (br < 0) { found.add(g[tr][tc]); return; }
      for (let v = 0; v < n; v++) if (bm & (1 << v)) {
        g[br][bc] = v; rowM[br] |= 1 << v; colM[bc] |= 1 << v;
        solve();
        g[br][bc] = -1; rowM[br] &= ~(1 << v); colM[bc] &= ~(1 << v);
        if (found.size >= limit || aborted) return;
      }
    };
    // try each possible target value first so two different values are found quickly
    const tm = full & ~(rowM[tr] | colM[tc]);
    for (let v = 0; v < n && found.size < limit && !aborted; v++) if (tm & (1 << v)) {
      g[tr][tc] = v; rowM[tr] |= 1 << v; colM[tc] |= 1 << v;
      const before = found.size; nodes = 0; solve();
      g[tr][tc] = -1; rowM[tr] &= ~(1 << v); colM[tc] &= ~(1 << v);
      if (found.size === before && aborted) break;
    }
    return aborted ? new Set([0, 1]) : found;
  }
  function gapPuzzle(level) {
    const n = level < 3 ? 4 : level < 7 ? 5 : 6;
    const {grid: sol, sym} = latin(n);
    const tr = rnd(n), tc = rnd(n);
    const grid = sol.map(r => r.slice()); grid[tr][tc] = -1;
    const want = Math.min(n * n - n, (n === 4 ? 5 : n === 5 ? 9 : 14) + 2 * (level % 4));
    let blanks = 0;
    for (const i of shuffle([...Array(n * n).keys()])) {
      if (blanks >= want) break;
      const r = Math.floor(i / n), c = i % n; if (r === tr && c === tc) continue;
      const keep = grid[r][c]; grid[r][c] = -1;
      if (targetValues(grid, n, tr, tc, 2).size === 1) blanks++; else grid[r][c] = keep;
    }
    return {type: "gap", n, grid: grid.map(r => r.map(v => v < 0 ? -1 : sym[v])), tr, tc, choices: sym.slice().sort((a, b) => a - b), answer: sym[sol[tr][tc]]};
  }

  /* ---------------------------------------------------------------- Motion challenge (complex planning) */
  const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  function solveMotion(p, cap) {
    const {w, h, rocks, hole} = p; const rockSet = new Set(rocks.map(([r, c]) => r * w + c));
    const key = (ball, blocks) => ball + "|" + blocks.slice().sort((a, b) => a - b).join(",");
    const start = {ball: p.ball[0] * w + p.ball[1], blocks: p.blocks.map(([r, c]) => r * w + c)};
    const holeI = hole[0] * w + hole[1];
    const seen = new Set([key(start.ball, start.blocks)]); let q = [start], d = 0;
    while (q.length && d < cap) {
      if (seen.size > 40000) return -2;
      const nq = [];
      for (const s of q) {
        const occ = new Set(s.blocks.concat([s.ball])); const pieces = [s.ball].concat(s.blocks);
        for (let pi = 0; pi < pieces.length; pi++) {
          const at = pieces[pi], r = Math.floor(at / w), c = at % w;
          for (const [dr, dc] of DIRS) {
            const nr = r + dr, nc = c + dc; if (nr < 0 || nc < 0 || nr >= h || nc >= w) continue;
            const to = nr * w + nc; if (rockSet.has(to) || occ.has(to)) continue;
            if (pi > 0 && to === holeI) continue;
            const ns = pi === 0 ? {ball: to, blocks: s.blocks} : {ball: s.ball, blocks: s.blocks.map((b, j) => j === pi - 1 ? to : b)};
            if (ns.ball === holeI) return d + 1;
            const k = key(ns.ball, ns.blocks); if (seen.has(k)) continue; seen.add(k); nq.push(ns);
          }
        }
      }
      q = nq; d++;
    }
    return -1;
  }
  function motionPuzzle(level) {
    const w = level < 3 ? 5 : level < 7 ? 6 : 7, h = w;
    const minM = Math.min(3 + level, w === 5 ? 7 : w === 6 ? 10 : 12), maxM = Math.min(8 + level * 2, 18);
    const t0 = Date.now();
    for (let tries = 0; tries < 5000 && Date.now() - t0 < 700; tries++) {
      const cells = shuffle([...Array(w * h).keys()]);
      const at = i => [Math.floor(cells[i] / w), cells[i] % w];
      const nRocks = Math.floor(w * h * (0.16 + Math.min(0.12, level * 0.012))) + rnd(3);
      const nBlocks = w === 7 ? 2 + rnd(2) : 2 + Math.min(2, Math.floor(level / 3)) + rnd(2);
      let i = 0;
      const ball = at(i++), hole = at(i++);
      const rocks = [...Array(nRocks)].map(() => at(i++)), blocks = [...Array(nBlocks)].map(() => at(i++));
      const p = {type: "motion", w, h, ball, hole, rocks, blocks};
      const m = solveMotion(p, maxM + 1);
      const free = Math.abs(ball[0] - hole[0]) + Math.abs(ball[1] - hole[1]);
      if (m >= minM && m <= maxM && m > free) { p.best = m; return p; }
    }
    return motionPuzzle(Math.max(0, level - 1));
  }

  /* ---------------------------------------------------------------- Grid challenge (line figures on dot grids) */
  function segsOf(n) {
    const S = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (c + 1 < n) S.push([r, c, r, c + 1]);
      if (r + 1 < n) S.push([r, c, r + 1, c]);
      if (r + 1 < n && c + 1 < n) S.push([r, c, r + 1, c + 1]);
      if (r + 1 < n && c > 0) S.push([r, c, r + 1, c - 1]);
    }
    return S;
  }
  function gridPuzzle(level) {
    const n = level < 3 ? 3 : level < 8 ? 4 : 5;
    const all = segsOf(n).map((s, i) => i);
    const k = Math.min(all.length - 4, 4 + level + rnd(3));
    const chain = level >= 5 && Math.random() < 0.55;
    const opsList = chain ? [pick(["+", "-"]), pick(["+", "-"])] : [level < 2 ? "-" : pick(["+", "-"])];
    const figs = [shuffle(all).slice(0, k)];
    opsList.forEach(op => figs.push(op === "-" ? shuffle(figs[0]).slice(0, 1 + rnd(Math.max(1, Math.floor(k / 2)))) : shuffle(all).slice(0, 2 + rnd(Math.max(2, Math.floor(k / 2))))));
    let truth = figs[0].slice();
    opsList.forEach((op, i) => { const f = figs[i + 1]; truth = op === "-" ? truth.filter(x => !f.includes(x)) : [...new Set(truth.concat(f))]; });
    let C = truth.slice();
    if (Math.random() < 0.5) {
      if (C.length > 1 && Math.random() < 0.5) { const drop = pick(C); C = C.filter(x => x !== drop); }
      else C = C.concat(pick(all.filter(x => !C.includes(x))));
    }
    const eq = truth.length === C.length && truth.every(x => C.includes(x));
    return {type: "grid", n, segs: segsOf(n), figs, ops: opsList, C, answer: eq ? 0 : 1};
  }

  /* ---------------------------------------------------------------- Inductive reasoning
     "fits": five examples follow a hidden rule, pick the option that also follows it.
     "odd":  five figures, four follow the rule, pick the one that breaks it. */
  const SHAPES = ["circle", "square", "triangle", "hexagon"], COLORS = ["red", "blue", "green", "orange"], FILLS = ["solid", "outline", "striped"];
  const RULES = [];
  SHAPES.forEach(s => RULES.push({lvl: 0, txt: "Every figure uses " + s + "s.", f: x => x.shape === s}));
  COLORS.forEach(c => RULES.push({lvl: 0, txt: "Every figure is " + c + ".", f: x => x.color === c}));
  FILLS.forEach(fl => RULES.push({lvl: 1, txt: "Every figure is " + fl + ".", f: x => x.fill === fl}));
  [1, 2, 3, 4].forEach(k => RULES.push({lvl: 1, txt: "Every figure has exactly " + k + " shape" + (k > 1 ? "s" : "") + ".", f: x => x.count === k}));
  RULES.push({lvl: 2, txt: "Every figure has an odd number of shapes.", f: x => x.count % 2 === 1});
  RULES.push({lvl: 2, txt: "Every figure has an even number of shapes.", f: x => x.count % 2 === 0});
  SHAPES.forEach(s => RULES.push({lvl: 2, txt: "No figure uses " + s + "s.", f: x => x.shape !== s}));
  COLORS.forEach(c => RULES.push({lvl: 2, txt: "No figure is " + c + ".", f: x => x.color !== c}));
  RULES.push({lvl: 3, txt: "Circles are never outlined; shapes with corners always are.", f: x => (x.shape === "circle") !== (x.fill === "outline")});
  COLORS.forEach(c => FILLS.forEach(fl => RULES.push({lvl: 3, txt: "Every figure is " + c + " and " + fl + ".", f: x => x.color === c && x.fill === fl})));
  COLORS.forEach(c => SHAPES.forEach(s => RULES.push({lvl: 4, txt: "Every " + s + " is " + c + ", and only " + s + "s are " + c + ".", f: x => (x.shape === s) === (x.color === c)})));
  RULES.push({lvl: 4, txt: "More than 2 shapes only when they are circles.", f: x => (x.count > 2) === (x.shape === "circle")});
  RULES.push({lvl: 4, txt: "Solid figures have an even number of shapes; the others an odd number.", f: x => (x.fill === "solid") === (x.count % 2 === 0)});
  RULES.push({lvl: 4, txt: "Triangles always come in threes; other shapes never do.", f: x => (x.shape === "triangle") === (x.count === 3)});
  const randFig = () => ({shape: pick(SHAPES), color: pick(COLORS), fill: pick(FILLS), count: 1 + rnd(4)});
  const figKey = x => [x.shape, x.color, x.fill, x.count].join("/");
  function inductivePuzzle(level) {
    const maxL = Math.min(4, Math.floor(level / 2));
    const pool = RULES.filter(r => r.lvl <= maxL && r.lvl >= Math.max(0, maxL - 2));
    const variant = level >= 3 && Math.random() < 0.45 ? "odd" : "fits";
    const uniq = (cond, k) => { const out = [], keys = new Set(); let g = 0; while (out.length < k && g++ < 5000) { const x = randFig(); if (cond(x) && !keys.has(figKey(x))) { keys.add(figKey(x)); out.push(x); } } return out.length === k ? out : null; };
    for (let tries = 0; tries < 4000; tries++) {
      const rule = pick(pool);
      if (variant === "fits") {
        const ex = uniq(rule.f, 6); if (!ex) continue;
        const good = ex.pop();
        const bad = uniq(x => !rule.f(x), 3); if (!bad) continue;
        const alt = RULES.filter(r => r !== rule && ex.every(r.f));
        const opts4 = [good].concat(bad);
        if (alt.some(r => { const ok = opts4.filter(x => r.f(x)); return ok.length === 1 && ok[0] !== good; })) continue;
        const options = shuffle([good].concat(bad));
        return {type: "inductive", variant, examples: ex, options, answer: options.indexOf(good), rule: rule.txt};
      }
      const fol = uniq(rule.f, 4); if (!fol) continue;
      const odd = uniq(x => !rule.f(x), 1); if (!odd) continue;
      if (fol.some(f => figKey(f) === figKey(odd[0]))) continue;
      const figs = shuffle(fol.concat(odd)); const ans = figs.indexOf(odd[0]);
      const amb = RULES.some(r => { const fails = figs.map((f, i) => r.f(f) ? -1 : i).filter(i => i >= 0); return fails.length === 1 && fails[0] !== ans; });
      if (amb) continue;
      return {type: "inductive", variant, options: figs, answer: ans, rule: rule.txt};
    }
    return level > 0 ? inductivePuzzle(level - 1) : null;
  }

  root.GAMES = {gridPuzzle, switchPuzzle, gapPuzzle, motionPuzzle, solveMotion, inductivePuzzle, applyOp, code, SHAPES, COLORS, FILLS, RULES, SYMS};
})(typeof window !== "undefined" ? window : globalThis);
