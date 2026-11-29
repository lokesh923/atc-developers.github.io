require('./games.js'); const G = globalThis.GAMES;
let t = Date.now();
for (let L = 0; L < 12; L++) {
  const s = G.switchPuzzle(L), g = G.gapPuzzle(L), m = G.motionPuzzle(L), i = G.inductivePuzzle(L), d = G.gridPuzzle(L);
  // verify switch answer
  const run = op => s.chain === 2 ? (s.unknownFirst ? G.applyOp(G.applyOp(s.input, op), s.known) : G.applyOp(G.applyOp(s.input, s.known), op)) : G.applyOp(s.input, op);
  const okS = s.options.filter(o => run(o).join() === s.output.join()).length === 1 && run(s.options[s.answer]).join() === s.output.join();
  const blanks = g.grid.flat().filter(x => x < 0).length;
  const okI = i.options.filter((o, k) => k === i.answer).length === 1;
  console.log('L' + L, 'switch n' + s.n + ' chain' + s.chain + ' ok=' + okS, '| gap n' + g.n + ' blanks ' + blanks, '| motion ' + m.w + 'x' + m.h + ' best ' + m.best + ' blocks ' + m.blocks.length, '| ind: ' + i.rule, '| grid ' + d.op + ' ans ' + d.answer + ' A' + d.A.length + ' B' + d.B.length + ' C' + d.C.length);
}
console.log('ms', Date.now() - t);
// timing of slow generators
t = Date.now(); for (let k = 0; k < 20; k++) G.motionPuzzle(8); console.log('motion L8 x20 ms', Date.now() - t);
t = Date.now(); for (let k = 0; k < 20; k++) G.gapPuzzle(9); console.log('gap L9 x20 ms', Date.now() - t);
t = Date.now(); for (let k = 0; k < 50; k++) G.inductivePuzzle(9); console.log('ind L9 x50 ms', Date.now() - t);
