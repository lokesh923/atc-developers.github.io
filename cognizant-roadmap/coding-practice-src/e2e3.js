const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1366,height:768}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html?wandbox=http://127.0.0.1:8765');
  await p.click('#btnNext'); await p.click('.mode[data-m="practice"]'); await p.selectOption('#selLang', 'java'); await p.click('#btnStart');
  await p.click('#btnList'); await p.fill('#qSearch', 'mirror ripple'); await p.click('#qList button');
  console.log('editor starts with:', JSON.stringify(await p.evaluate(() => ed.getValue())));
  await p.screenshot({path:'n1.png'});
  await p.evaluate(() => ed.setValue(`import java.util.*;
public class Main {
  public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    int n = sc.nextInt(); int[] a = new int[n]; for (int i=0;i<n;i++) a[i]=sc.nextInt();
    int[] s = a.clone(); Arrays.sort(s); int M = n-1; int[] b = new int[2*n-1]; b[M] = s[(n-1)/2];
    for (int i=1;i<n;i++){ int rp = a[i] + Math.abs(a[i]-a[n-i-1]); b[M-i]=rp; b[M+i]=rp; }
    StringBuilder sb = new StringBuilder(); for (int x: b) sb.append(x).append(' ');
    System.out.println(sb.toString().trim());
  }
}`));
  await p.click('#btnSubmit'); await p.waitForFunction(() => !S.busy, null, {timeout:60000});
  console.log('array q:', await p.evaluate(() => $("resSum").innerText));
  await p.click('.tc .x'); await p.screenshot({path:'n2.png'});
  // python on a double question
  await p.selectOption('#lang', 'python');
  await p.click('#btnList'); await p.fill('#qSearch', 'sensor'); await p.click('#qList button');
  console.log('py start:', JSON.stringify(await p.evaluate(() => ed.getValue())));
  await p.evaluate(() => ed.setValue(`s = input().strip()\na, b = s.split('.')\nd = sorted(a + b, reverse=True)\nprint(''.join(d[:len(a)]) + '.' + ''.join(d[len(a):]))`));
  await p.click('#btnSubmit'); await p.waitForFunction(() => !S.busy, null, {timeout:60000});
  console.log('double q:', await p.evaluate(() => $("resSum").innerText + ' ' + [...document.querySelectorAll('.tc .s')].map(x=>x.innerText).join(',')));
  await p.click('#btnFinish'); await p.click('#btnNext'); await p.click('.mode[data-m="exam"]'); await p.click('#btnStart');
  console.log('exam', await p.evaluate(() => S.list.length + ' ' + $('timer').innerText));
  console.log('errors', errs); await b.close();
})();
