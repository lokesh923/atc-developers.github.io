const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html?wandbox=http://127.0.0.1:8765&py=server');
  const sol = JSON.parse(fs.readFileSync('pysol.json'));
  const r = await p.evaluate(async (sol) => {
    const stub = {java:{int:"return 7;",long:"return 7L;",double:"return 1.5;",String:'return "a b\\nc";',"int[]":"return new int[]{3,-1};","String[]":'return new String[]{"x","y"};'},
                  csharp:{int:"return 7;",long:"return 7L;",double:"return 1.5;",String:'return "a b\\nc";',"int[]":"return new int[]{3,-1};","String[]":'return new string[]{"x","y"};'}};
    const want = {int:"7",long:"7",double:"1.5",String:"a b\nc","int[]":"3,-1","String[]":"x,y"};
    const out = [];
    for (const q of QS){
      // python: real reference solution, all 8 must pass
      let x = await runWandbox("python", buildProgram("python", sol[q.key], q, q.tests));
      let pr = parseRun(x.stdout, 8); let pass = q.tests.filter((t, i) => same(q, pr.res[i], t.expected)).length;
      const bad = [];
      if (pass !== 8) bad.push("py " + pass + " " + JSON.stringify(pr.res) + x.stderr.slice(0, 300));
      for (const lang of ["java", "csharp"]){
        const code = template(q, lang).replace(/\s*(throw new \w+\("Method not implemented"\);)/, "\n        " + stub[lang][q.ret]);
        x = await runWandbox(lang, buildProgram(lang, code, q, q.tests));
        pr = parseRun(x.stdout, 8);
        if (x.compileError || !pr.res.every(v => v === want[q.ret])) bad.push(lang + " " + (x.compileError || JSON.stringify(pr) + x.stderr).slice(0, 400));
      }
      out.push([q.key, bad]);
    }
    return out;
  }, sol);
  const f = r.filter(x => x[1].length); console.log("checked", r.length, "failed", f.length); f.slice(0, 10).forEach(x => console.log(x[0], x[1].join("\n   ")));
  console.log("pageerrors", errs);
  await b.close();
})();
