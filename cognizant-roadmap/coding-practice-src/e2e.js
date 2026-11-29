const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1366,height:768}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html?wandbox=http://127.0.0.1:8765&py=server');
  await p.screenshot({path:'s0.png'});
  await p.click('#btnNext'); await p.click('.mode[data-m="practice"]'); await p.selectOption('#selLang', 'java'); await p.click('#btnStart');
  await p.click('#btnList'); await p.fill('#qSearch', 'palindrome'); await p.click('#qList button');
  const setCode = async (body) => p.evaluate(b => { const v = ed.getValue(); ed.setValue(v.replace(/\/\/ Write code here\.\.\.[\s\S]*?\n    \}\n\}/, "// Write code here...\n" + b + "\n    }\n}")); }, body);
  const res = async (btn) => { await p.click(btn); await p.waitForFunction(() => !S.busy, null, {timeout:60000}); return p.evaluate(() => $("resSum").innerText + " | " + [...document.querySelectorAll(".tc")].map(t => t.innerText.replace(/\s+/g," ")).join(" ; ") + " | " + ($("resBody").querySelector(".out") ? $("resBody").querySelector(".out").innerText.slice(0,200) : "")); };
  // check read-only region holds
  const before = await p.evaluate(() => ed.getValue());
  await p.evaluate(() => { ed.setCursor({line:5, ch:2}); });
  await p.keyboard.type('zzz');
  console.log('readonly kept:', (await p.evaluate(() => ed.getValue())) === before);
  await setCode("        int c = 0;\n        for (int i = 0; i < input1 / 2; i++) if (input2.charAt(i) != input2.charAt(input1 - 1 - i)) c++;\n        return c;");
  console.log('JAVA sample', await res('#btnRun'));
  console.log('JAVA submit', await res('#btnSubmit'));
  await p.screenshot({path:'s1.png'});
  await setCode("        return 1;");
  console.log('JAVA wrong', await res('#btnSubmit'));
  await setCode("        int x = 5 \n        return x;");
  console.log('JAVA compile err', await res('#btnRun'));
  await setCode("        int[] a = new int[1]; return a[3];");
  console.log('JAVA runtime', await res('#btnRun'));
  await setCode("        System.out.println(\"debug \" + input2); return 0;");
  console.log('JAVA print', await res('#btnRun'));
  await p.check('#chkCustom'); await p.fill('#cust input[data-i="0"]', '6'); await p.fill('#cust input[data-i="1"]', '100110');
  console.log('JAVA custom', await res('#btnRun')); await p.uncheck('#chkCustom');
  // C#
  await p.selectOption('#lang', 'csharp');
  await setCode("        int c = 0;\n        for (int i = 0; i < input1 / 2; i++) if (input2[i] != input2[input1 - 1 - i]) c++;\n        return c;");
  console.log('CS submit', await res('#btnSubmit'));
  // Python
  await p.selectOption('#lang', 'python');
  await p.evaluate(() => ed.setValue(ed.getValue().replace("        pass", "        return sum(1 for i in range(input1 // 2) if input2[i] != input2[-1 - i])")));
  console.log('PY submit', await res('#btnSubmit'));
  await p.evaluate(() => ed.setValue(ed.getValue().replace(/        return sum.*/, "        return 1/0")));
  console.log('PY runtime', await res('#btnRun'));
  await p.evaluate(() => ed.setValue(ed.getValue().replace(/        return 1\/0/, "        while True: pass")));
  console.log('PY tle', await res('#btnRun'));
  await p.screenshot({path:'s2.png'});
  // exam mode
  await p.click('#btnFinish'); await p.click('#btnNext'); await p.click('.mode[data-m="exam"]'); await p.selectOption('#selLang', 'java'); await p.click('#btnStart');
  console.log('exam qs', await p.evaluate(() => S.list.length + " " + $("timer").innerText + " " + $("qTitle").innerText));
  console.log('stub submit', await res('#btnSubmit'));
  p.once('dialog', d => d.accept()); await p.click('#btnFinish');
  await p.waitForTimeout(300); await p.screenshot({path:'s3.png'});
  console.log('end', await p.evaluate(() => $("endScore").innerText + " " + $("endRows").innerText.replace(/\n/g, " ")));
  const m = await b.newPage({viewport:{width:390,height:844}}); await m.goto('http://127.0.0.1:8765/index.html'); await m.screenshot({path:'s5.png', fullPage:true}); await m.click('#btnNext'); await m.click('#btnStart'); await m.screenshot({path:'s4.png'});
  console.log('mobile overflow', await m.evaluate(() => document.documentElement.scrollWidth));
  console.log('errors', errs); await b.close();
})();
