const { chromium } = require('playwright');
const J = {
 ok: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); String s = sc.next();
        int c = 0;
        for (int i = 0; i < n / 2; i++) if (s.charAt(i) != s.charAt(n - 1 - i)) c++;
        System.out.println(c);
    }
}`,
 bufreader: `import java.io.*;
public class Solution {
    static int count(String s){ int c=0,n=s.length(); for(int i=0;i<n/2;i++) if(s.charAt(i)!=s.charAt(n-1-i)) c++; return c; }
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        br.readLine(); System.out.println(count(br.readLine().trim()));
    }
}`,
 staticScanner: `import java.util.*;
class Main {
    static Scanner sc = new Scanner(System.in);
    static int calls = 0;
    public static void main(String[] args) {
        calls++;
        int n = sc.nextInt(); String s = sc.next(); int c = 0;
        for (int i = 0; i < n / 2; i++) if (s.charAt(i) != s.charAt(n - 1 - i)) c++;
        System.out.println(c + calls - 1);
    }
}`,
 exit: `import java.util.*;
public class Main { public static void main(String[] a){ Scanner sc=new Scanner(System.in); int n=sc.nextInt(); String s=sc.next(); int c=0; for(int i=0;i<n/2;i++) if(s.charAt(i)!=s.charAt(n-1-i)) c++; System.out.println(c); System.exit(0); } }`,
 compile: `public class Main { public static void main(String[] a){ int x = 5 System.out.println(x); } }`,
 runtime: `public class Main { public static void main(String[] a){ int[] x = new int[1]; System.out.println(x[3]); } }`,
 loop: `public class Main { public static void main(String[] a){ while(true){} } }`,
 wrong: `public class Main { public static void main(String[] a){ System.out.println(1); } }`,
};
const C = {
 ok: `using System;
public class Program {
    public static void Main(string[] args) {
        int n = int.Parse(Console.ReadLine().Trim()); string s = Console.ReadLine().Trim();
        int c = 0; for (int i = 0; i < n / 2; i++) if (s[i] != s[n - 1 - i]) c++;
        Console.WriteLine(c);
    }
}`,
 staticField: `using System;
class Solution {
    static int calls = 0; static int[] memo = new int[5];
    static void Main() { calls++; memo[0]++;
        int n = int.Parse(Console.ReadLine()); string s = Console.ReadLine(); int c = 0;
        for (int i = 0; i < n / 2; i++) if (s[i] != s[n - 1 - i]) c++;
        Console.WriteLine(c + calls - 1 + memo[0] - 1); }
}`,
 exit: `using System; class P { static void Main(){ int n=int.Parse(Console.ReadLine()); string s=Console.ReadLine(); int c=0; for(int i=0;i<n/2;i++) if(s[i]!=s[n-1-i]) c++; Console.WriteLine(c); Environment.Exit(0);} }`,
 compile: `using System; class P { static void Main(){ int x = 5 Console.WriteLine(x); } }`,
 runtime: `using System; class P { static void Main(){ int[] a = new int[1]; Console.WriteLine(a[3]); } }`,
 loop: `using System; class P { static void Main(){ while(true){} } }`,
};
const PY = {
 ok: `n = int(input())\ns = input().strip()\nprint(sum(1 for i in range(n // 2) if s[i] != s[n - 1 - i]))`,
 sysread: `import sys\nd = sys.stdin.read().split()\nn, s = int(d[0]), d[1]\nprint(sum(s[i] != s[-1-i] for i in range(n//2)))\nsys.exit(0)`,
 syntax: `n = int(input()\nprint(n)`,
 runtime: `print(1/0)`,
 loop: `while True: pass`,
};
(async () => {
  const b = await chromium.launch({proxy:{server:process.env.HTTPS_PROXY, bypass:'127.0.0.1,localhost'}});
  const p = await b.newPage({viewport:{width:1366,height:768}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.click('#btnNext'); await p.click('.mode[data-m="practice"]'); await p.click('#btnStart');
  await p.click('#btnList'); await p.fill('#qSearch', 'palindrome'); await p.click('#qList button');
  const res = async () => { await p.click('#btnSubmit'); await p.waitForFunction(() => !S.busy, null, {timeout:120000}); return p.evaluate(() => $("resSum").innerText + " | " + [...document.querySelectorAll(".tc .s")].map(t => t.innerText).join(",") + " | " + (document.querySelector("#resBody .out.err") ? document.querySelector("#resBody .out.err").innerText.slice(0, 160).replace(/\n/g, " ⏎ ") : "")); };
  for (const [lang, set] of [["java", J], ["csharp", C], ["python", PY]]) {
    await p.selectOption('#lang', lang);
    for (const [k, code] of Object.entries(set)) { await p.waitForTimeout(2500); await p.evaluate(c => ed.setValue(c), code); const t0 = Date.now(); console.log(lang, k, ((Date.now() - t0) / 1000).toFixed(0) + "s", await res()); }
  }
  // custom input
  await p.selectOption('#lang', 'java'); await p.evaluate(c => ed.setValue(c), J.ok); await p.check('#chkCustom'); await p.fill('#custIn', '6\n100110\n');
  await p.click('#btnRun'); await p.waitForFunction(() => !S.busy, null, {timeout:120000}); console.log('custom', await p.evaluate(() => $("resBody").innerText.replace(/\s+/g, " ")));
  await p.screenshot({path:'r1.png'});
  console.log('errors', errs); await b.close();
})();
