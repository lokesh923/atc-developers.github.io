require('./games.js'); const G = globalThis.GAMES;
const used = new Set(); const codes = []; let bad = 0;
for (let L = 0; L < 14; L++) {
  const t = Date.now();
  const s = G.switchPuzzle(L, used), g = G.gapPuzzle(L), m = G.motionPuzzle(L), i = G.inductivePuzzle(L), d = G.gridPuzzle(L);
  // verify switch
  const run = (inp, ops) => ops.reduce((a, o) => G.applyOp(a, o), inp);
  let okS;
  if (s.variant === 'op') { const parse = c => [...c].map(x => +x - 1); const cnt = s.options.filter(c => run(s.input, s.ops.map((o, k) => k === s.unknown ? parse(c) : o)).join() === s.output.join()).length; okS = cnt === 1; codes.push(...s.options); }
  else { const tgt = s.variant === 'out' ? s.output : s.input; okS = s.rows.filter(r => r.join() === tgt.join()).length === 1 && s.rows[s.answer].join() === tgt.join(); }
  if (!okS) bad++;
  console.log(`L${L + 1} switch ${s.variant} n${s.n} chain${s.ops.length} ok=${okS} [${s.ops.map(G.code).join(' ')}] | gap ${g.n}x${g.n} blanks ${g.grid.flat().filter(x => x < 0).length} | motion ${m.w}x${m.h} best ${m.best} | ind ${i.variant} | grid ${d.n} ops ${d.ops.join('')} | ${Date.now() - t}ms`);
}
console.log('switch bad', bad, 'codes sample', codes.slice(0, 12).join(' '));
