const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({proxy: {server: process.env.HTTPS_PROXY, bypass: '127.0.0.1,localhost'}}); const p = await b.newPage();
 await p.goto('file://' + __dirname + '/out/index.html');
 await p.evaluate(() => { document.getElementById('land').style.display = 'none'; document.getElementById('exam').style.display = 'flex'; document.getElementById('brief').hidden = true; setFrame(moduleHtml('coding', '?exam=1&lang=python')); });
 await p.waitForTimeout(2500); const fr = p.frames().find(f => f !== p.mainFrame());
 await fr.evaluate(() => { const q = S.list[0]; ed.setValue("import sys\nprint(sys.stdin.read().split()[0])"); });
 await fr.click('#btnRun'); await fr.waitForFunction(() => !S.busy, null, {timeout: 90000});
 console.log('python run from file:// ->', await fr.evaluate(() => $("resSum").innerText + ' | ' + $("resBody").innerText.replace(/\s+/g, ' ').slice(0, 160)));
 await b.close(); })();
