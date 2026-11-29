/* Puzzle generators for the 4 games. Pure logic (no DOM) so they can be tested in node. */
(function (root) {
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const perms = n => { const out = []; const go = (p, rest) => { if (!rest.length) return out.push(p); rest.forEach((x, i) => go(p.concat(x), rest.slice(0, i).concat(rest.slice(i + 1)))); }; go([], [...Array(n).keys()]); return out; };
  const applyOp = (arr, op) => op.map(i => arr[i]);           // output[k] = input[op[k]]
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

  /* ---------------------------------------------------------------- Switch challenge
     Symbols pass through operator boxes. An operator is a code like 3142: the k-th output symbol is the
     input symbol at position code[k]. The player picks the operator that turns the input row into the output row. */
  function switchPuzzle(level) {
    const n = level < 4 ? 4 : level < 8 ? 5 : 6;
    const chain = level >= 3 ? (level >= 9 ? 2 : (Math.random() < 0.6 ? 2 : 1)) : 1;
    const P = perms(n).filter(p => !p.every((x, i) => x === i));
    for (let tries = 0; tries < 200; tries++) {
      const input = shuffle([...Array(6).keys()]).slice(0, n);
      const known = chain === 2 ? P[rnd(P.length)] : null;
      const answer = P[rnd(P.length)];
      const unknownFirst = chain === 2 && Math.random() < 0.5;
      const run = op => unknownFirst ? applyOp(applyOp(input, op), known) : applyOp(chain === 2 ? applyOp(input, known) : input, op);
      const output = run(answer);
      // three distractors that give a different output
      const opts = [answer]; let guard = 0;
      while (opts.length < 4 && guard++ < 500) { const c = P[rnd(P.length)]; if (!opts.some(o => same(o, c)) && !same(run(c), output)) opts.push(c); }
      if (opts.length < 4) continue;
      const shuffled = shuffle(opts);
      return {n, input, output, known, unknownFirst, chain, options: shuffled, answer: shuffled.findIndex(o => same(o, answer)), code: o => o.map(i => i + 1).join("")};
    }
  }

  /* ---------------------------------------------------------------- Gap challenge
     Latin-square grid: every symbol once per row and column. Some cells are shown, one cell has "?".
     The givens are chosen so that only one symbol can go in "?". */
  function latin(n) {
    const base = [...Array(n)].map((_, r) => [...Array(n)].map((_, c) => (r + c) % n));
    const rows = shuffle([...Array(n).keys()]), cols = shuffle([...Array(n).keys()]), sym = shuffle([...Array(n).keys()]);
    return rows.map(r => cols.map(c => sym[base[r][c]]));
  }
  function targetValues(grid, n, tr, tc, limit) {      // distinct values the target can take over all completions
    const g = grid.map(r => r.slice()); const found = new Set(); const cells = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (g[r][c] < 0) cells.push([r, c]);
    const ok = (r, c, v) => { for (let k = 0; k < n; k++) if (g[r][k] === v || g[k][c] === v) return false; return true; };
    let nodes = 0;
    const solve = i => {
      if (found.size >= limit || nodes++ > 200000) return;
      if (i === cells.length) { found.add(g[tr][tc]); return; }
      const [r, c] = cells[i];
      for (let v = 0; v < n; v++) if (ok(r, c, v)) { g[r][c] = v; solve(i + 1); g[r][c] = -1; if (found.size >= limit) return; }
    };
    // put target first so different target values are explored early
    const ti = cells.findIndex(([r, c]) => r === tr && c === tc); [cells[0], cells[ti]] = [cells[ti], cells[0]];
    solve(0);
    return found;
  }
  function gapPuzzle(level) {
    const n = level < 5 ? 4 : 5;
    const sol = latin(n);
    const tr = rnd(n), tc = rnd(n);
    const grid = sol.map(r => r.slice());
    grid[tr][tc] = -1;
    const wantBlank = Math.min(n * n - n - 1, (n === 4 ? 4 : 7) + level);
    let blanks = 0;
    for (const [r, c] of shuffle([...Array(n * n).keys()].map(i => [Math.floor(i / n), i % n]))) {
      if (blanks >= wantBlank) break;
      if (r === tr && c === tc) continue;
      const keep = grid[r][c]; grid[r][c] = -1;
      if (targetValues(grid, n, tr, tc, 2).size === 1) blanks++; else grid[r][c] = keep;
    }
    return {n, grid, tr, tc, answer: sol[tr][tc]};
  }

  /* ---------------------------------------------------------------- Motion challenge
     Grid with a ball, a hole, fixed rocks and movable blocks. One move = one piece (ball or block) moves one
     cell into an empty neighbour. Blocks cannot enter the hole. Goal: ball into the hole in the fewest moves. */
  const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  function solveMotion(p, cap) {
    const {w, h, rocks, hole} = p; const rockSet = new Set(rocks.map(([r, c]) => r * w + c));
    const key = (ball, blocks) => ball + "|" + blocks.slice().sort((a, b) => a - b).join(",");
    const start = {ball: p.ball[0] * w + p.ball[1], blocks: p.blocks.map(([r, c]) => r * w + c)};
    const holeI = hole[0] * w + hole[1];
    const seen = new Map([[key(start.ball, start.blocks), 0]]); let q = [start], d = 0;
    while (q.length && d < cap) {
      if (seen.size > 40000) return -2;
      const nq = [];
      for (const s of q) {
        const occ = new Set(s.blocks.concat([s.ball]));
        const pieces = [s.ball].concat(s.blocks);
        for (let pi = 0; pi < pieces.length; pi++) {
          const at = pieces[pi], r = Math.floor(at / w), c = at % w;
          for (const [dr, dc] of DIRS) {
            const nr = r + dr, nc = c + dc; if (nr < 0 || nc < 0 || nr >= h || nc >= w) continue;
            const to = nr * w + nc; if (rockSet.has(to) || occ.has(to)) continue;
            if (pi > 0 && to === holeI) continue;
            const ns = pi === 0 ? {ball: to, blocks: s.blocks} : {ball: s.ball, blocks: s.blocks.map((b, j) => j === pi - 1 ? to : b)};
            if (ns.ball === holeI) return d + 1;
            const k = key(ns.ball, ns.blocks); if (seen.has(k)) continue; seen.set(k, d + 1); nq.push(ns);
          }
        }
      }
      q = nq; d++;
    }
    return -1;
  }
  function motionPuzzle(level) {
    const w = level < 4 ? 5 : 6, h = w;
    const minM = Math.min(4 + level, 8), maxM = Math.min(7 + level * 2, 13);
    const t0 = Date.now();
    for (let tries = 0; tries < 4000 && Date.now() - t0 < 1500; tries++) {
      const cells = shuffle([...Array(w * h).keys()]);
      const at = i => [Math.floor(cells[i] / w), cells[i] % w];
      const nRocks = 4 + rnd(3) + Math.min(4, Math.floor(level / 2)), nBlocks = 2 + Math.min(2, Math.floor(level / 3)) + rnd(2);
      let i = 0;
      const ball = at(i++), hole = at(i++);
      const rocks = [...Array(nRocks)].map(() => at(i++)), blocks = [...Array(nBlocks)].map(() => at(i++));
      const p = {w, h, ball, hole, rocks, blocks};
      const m = solveMotion(p, maxM + 1);
      const free = Math.abs(ball[0] - hole[0]) + Math.abs(ball[1] - hole[1]);
      if (m >= minM && m <= maxM && m > free) { p.best = m; return p; }
    }
    return motionPuzzle(Math.max(0, level - 1));
  }


  /* ---------------------------------------------------------------- Grid challenge
     Dot grids with line segments. The player checks if  A − B = C  (or  A + B = C) is correct.
     Minus removes B's segments from A; plus combines both figures. */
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
    const n = level < 5 ? 3 : 4;
    const all = segsOf(n).map((s, i) => i);
    const op = level < 3 ? "-" : (Math.random() < 0.5 ? "-" : "+");
    const k = Math.min(all.length - 2, 3 + Math.floor(level / 2) + rnd(2));
    let A, B, C;
    if (op === "-") { A = shuffle(all).slice(0, k + 2); B = shuffle(A).slice(0, 1 + rnd(Math.max(1, Math.floor(A.length / 2)))); C = A.filter(x => !B.includes(x)); }
    else { A = shuffle(all).slice(0, 2 + rnd(k)); B = shuffle(all).slice(0, 2 + rnd(k)); C = [...new Set(A.concat(B))]; }
    const correct = Math.random() < 0.5;
    if (!correct) {
      const inC = C.length && Math.random() < 0.5;
      if (inC) { const drop = C[rnd(C.length)]; C = C.filter(x => x !== drop); }
      else { const extra = shuffle(all.filter(x => !C.includes(x)))[0]; C = C.concat(extra); }
    }
    const truth = op === "-" ? A.filter(x => !B.includes(x)) : [...new Set(A.concat(B))];
    const eq = truth.length === C.length && truth.every(x => C.includes(x));
    return {n, segs: segsOf(n), A, B, C, op, answer: eq ? 0 : 1};
  }

  /* ---------------------------------------------------------------- Inductive reasoning
     Each figure: shape, colour, fill and count. Five example figures follow a hidden rule.
     Exactly one of the four options also follows it. */
  const SHAPES = ["circle", "square", "triangle", "hexagon"], COLORS = ["red", "blue", "green", "orange"], FILLS = ["solid", "outline", "striped"];
  const SIDES = {circle: 0, square: 4, triangle: 3, hexagon: 6};
  const RULES = [];
  SHAPES.forEach(s => RULES.push({lvl: 0, txt: "Every figure uses " + s + "s.", f: x => x.shape === s}));
  COLORS.forEach(c => RULES.push({lvl: 0, txt: "Every figure is " + c + ".", f: x => x.color === c}));
  FILLS.forEach(fl => RULES.push({lvl: 0, txt: "Every figure is " + fl + ".", f: x => x.fill === fl}));
  [1, 2, 3, 4].forEach(k => RULES.push({lvl: 1, txt: "Every figure has exactly " + k + " shape" + (k > 1 ? "s" : "") + ".", f: x => x.count === k}));
  RULES.push({lvl: 2, txt: "Every figure has an odd number of shapes.", f: x => x.count % 2 === 1});
  RULES.push({lvl: 2, txt: "Every figure has an even number of shapes.", f: x => x.count % 2 === 0});
  RULES.push({lvl: 3, txt: "Shapes with straight sides are always outlined; circles never are.", f: x => (x.shape === "circle") !== (x.fill === "outline")});
  COLORS.forEach(c => SHAPES.forEach(s => RULES.push({lvl: 4, txt: "Every " + s + " is " + c + " (other shapes are not).", f: x => (x.shape === s) === (x.color === c)})));
  COLORS.forEach(c => FILLS.forEach(fl => RULES.push({lvl: 3, txt: "Every figure is " + c + " and " + fl + ".", f: x => x.color === c && x.fill === fl})));
  RULES.push({lvl: 4, txt: "Number of shapes is more than 2 only when they are circles.", f: x => (x.count > 2) === (x.shape === "circle")});
  const randFig = () => ({shape: SHAPES[rnd(4)], color: COLORS[rnd(4)], fill: FILLS[rnd(3)], count: 1 + rnd(4)});
  const figKey = x => [x.shape, x.color, x.fill, x.count].join("/");
  function inductivePuzzle(level) {
    const maxL = Math.min(4, Math.floor(level / 2));
    const pool = RULES.filter(r => r.lvl <= maxL && r.lvl >= Math.max(0, maxL - 2));
    for (let tries = 0; tries < 3000; tries++) {
      const rule = pool[rnd(pool.length)];
      const ex = []; const keys = new Set(); let g = 0;
      while (ex.length < 5 && g++ < 4000) { const x = randFig(); if (rule.f(x) && !keys.has(figKey(x))) { keys.add(figKey(x)); ex.push(x); } }
      if (ex.length < 5) continue;
      // no other rule may explain all five examples
      const alt = RULES.filter(r => r !== rule && ex.every(r.f));
      let good; g = 0; do { good = randFig(); } while ((!rule.f(good) || keys.has(figKey(good))) && g++ < 4000);
      if (!rule.f(good)) continue;
      const bad = []; g = 0;
      while (bad.length < 3 && g++ < 4000) { const x = randFig(); if (!rule.f(x) && !bad.some(b => figKey(b) === figKey(x))) bad.push(x); }
      if (bad.length < 3) continue;
      // every alternative rule must fail on the correct option or pass on a distractor (so it cannot point to a different answer)
      if (alt.some(r => !r.f(good) || bad.some(b => r.f(b)))) continue;
      const options = shuffle([good].concat(bad));
      return {examples: ex, options, answer: options.indexOf(good), rule: rule.txt};
    }
  }

  root.GAMES = {gridPuzzle, switchPuzzle, gapPuzzle, motionPuzzle, solveMotion, inductivePuzzle, applyOp, SIDES, SHAPES, COLORS, FILLS, RULES};
})(typeof window !== "undefined" ? window : globalThis);
