const init = require('./vendor/sql-wasm.js');
const C = require('./compat.js'), Sc = require('./schemas.js'), {QUESTIONS} = require('./questions.js');
init().then(SQL => {
  let bad = 0;
  for (const q of QUESTIONS) {
    const counts = [];
    for (const seed of [1, 2, 3]) {
      const db = new SQL.Database(); C.register(db); Sc.build(db, q.schema, seed);
      try { const r = C.runSQL(db, q.ref); counts.push(r.values.length);
        if (r.columns.length !== q.cols.length) { console.log("COLS", q.key, r.columns); bad++; }
        if (seed === 1 && process.argv[2] === q.key) console.log(r.columns, r.values);
      } catch (e) { console.log("ERR", q.key, e.message); bad++; }
      db.close();
    }
    if (counts.some(c => c === 0) && !/COUNT|AVG/.test(q.ref.slice(0, 40))) console.log("EMPTY", q.key, counts);
    if (process.argv[2] === "all") console.log(q.key, counts.join(" "));
  }
  console.log("done", QUESTIONS.length, "bad", bad);
});
