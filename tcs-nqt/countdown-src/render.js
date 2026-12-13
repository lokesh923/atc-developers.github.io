const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/countdown.html');await p.waitForTimeout(800);
const r=await p.evaluate(()=>[...document.querySelectorAll('.page')].map((e,i)=>{let mx=0;e.querySelectorAll('*').forEach(c=>{if(c.closest('.ft'))return;mx=Math.max(mx,c.getBoundingClientRect().bottom-e.getBoundingClientRect().top)});return [i+1,Math.round(mx/3.7795),e.scrollHeight>e.clientHeight+1]}));
console.log(JSON.stringify(r.filter(x=>x[1]>288||x[2])), 'pages',r.length);
await p.pdf({path:'../TCS-NQT-2027-Countdown-Roadmap.pdf',width:'210mm',height:'297mm',printBackground:true,preferCSSPageSize:true});await b.close()})();
