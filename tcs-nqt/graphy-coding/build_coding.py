"""Graphy coding-question builder.
Each question: title, tags, statement parts, ref solution, brute force, test generator.
Outputs per question: <n>_<slug>.html (paste in editor Source mode), tests as <n>_in/out files, plus all.csv and preview.html.
Every test output is produced by ref() and cross-checked against brute() on small inputs."""
import html,os,csv,random,itertools,re,json
OUT=os.path.join(os.path.dirname(__file__),'out');os.makedirs(OUT,exist_ok=True)
Q=[]
def slug(s):return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def problem_html(q):
    h=f"<h2>{html.escape(q['name'])}</h2>\n<h3>Problem Statement</h3>\n"+''.join(f"<p>{p}</p>\n" for p in q['statement'])
    h+="<h3>Input Format</h3>\n<ul>"+''.join(f"<li>{x}</li>" for x in q['input'])+"</ul>\n"
    h+="<h3>Output Format</h3>\n<p>"+q['output']+"</p>\n<h3>Constraints</h3>\n<ul>"+''.join(f"<li>{x}</li>" for x in q['constraints'])+"</ul>\n"
    for i,(a,b,why) in enumerate(q['samples'],1):
        h+=f"<h3>Sample {i}</h3>\n<p><b>Input</b></p>\n<pre>{html.escape(a)}</pre>\n<p><b>Output</b></p>\n<pre>{html.escape(b)}</pre>\n<p><b>Explanation:</b> {why}</p>\n"
    return h
def tests_dedup(tests):
    seen=set();o=[]
    for a,b in tests:
        if a not in seen:seen.add(a);o.append((a,b))
    return o
def chat_text(q):
    st=lambda x:html.unescape(re.sub(r'<[^>]+>','',x.replace('<sup>','^')))
    G='\n\n'   # one empty line between items
    S='\n\n\n'  # two empty lines between sections / after headings
    def items(L):return G.join(L)
    sec=[q['name'],'Problem Statement']
    body=[]
    for p in q['statement']:
        if p.startswith('<table'):
            rows=re.findall(r'<tr>(.*?)</tr>',p);body.append('\n'.join('  |  '.join(st(c) for c in re.findall(r'<t[hd]>(.*?)</t[hd]>',r)) for r in rows))
        elif p.startswith('<ol>'):body.append(items([f'{i}. '+st(x) for i,x in enumerate(re.findall(r'<li>(.*?)</li>',p),1)]))
        elif p.startswith('<ul>'):body.append(items([st(x) for x in re.findall(r'<li>(.*?)</li>',p)]))
        else:body.append(st(p))
    out=q['name']+S+'Problem Statement'+S+items(body)
    out+=S+'Input Format'+S+items([st(x) for x in q['input']])
    out+=S+'Output Format'+S+st(q['output'])
    out+=S+'Constraints'+S+items([st(x) for x in q['constraints']])
    for i,(a,b_,w) in enumerate(q['samples'],1):
        out+=S+f'Sample {i}'+S+'Input'+G+a+S+'Output'+G+b_+S+'Explanation: '+st(w)
    return out+'\n'
def build(q,n):
    rnd=random.Random(n*7919)
    small=[q['gen'](rnd,True) for _ in range(300)]
    for t in small:assert q['ref'](t)==q['brute'](t),(q['name'],t)
    for a,b,_ in q['samples']:assert str(q['ref'](q['parse'](a)))==b.strip(),(q['name'],a)
    tests=[(a,b) for a,b,_ in q['samples']]
    for t in q['edge']+[q['gen'](rnd,False) for _ in range(q.get('nbig',6))]+small[:q.get('nsmall',6)]:
        tests.append((q['fmt'](t),str(q['ref'](t))))
    seen=set();tt=[]
    for a,b in tests:
        if a not in seen:seen.add(a);tt.append((a,b))
    base=f"{n:02d}_{slug(q['name'])}"
    open(f'{OUT}/{base}.html','w').write(problem_html(q))
    plain=re.sub(r'\n+','\n',re.sub(r'<[^>]+>','',re.sub(r'</(p|h2|h3|li|pre|ul)>','\n',q and problem_html(q))))
    ttl=f"Actual Coding Q{n} (2026 Exam)"
    txt=f"TITLE:\n{ttl}\n\nTAGS:\n{q['tags']}\n\nPROBLEM:\n{html.unescape(plain)}\n"+''.join(f"\n===== TEST CASE # {i} =====\nInput:\n{a}\nOutput:\n{b}\n" for i,(a,b) in enumerate(tests_dedup(tests),1))
    open(f'{OUT}/{base}.txt','w').write(txt)
    open(f'{OUT}/{base}_chat.txt','w').write(chat_text(q))
    return dict(n=n,title=f"Actual Coding Q{n} (2026 Exam)",tags=q['tags'],base=base,tests=tt,html=problem_html(q))
def run_all():
    res=[build(q,i+1) for i,q in enumerate(Q)]
    with open(f'{OUT}/all_questions.csv','w',newline='') as f:
        w=csv.writer(f);w.writerow(['Title','Tags','Problem (HTML)','Test cases (count)'])
        for r in res:w.writerow([r['title'],r['tags'],r['html'],len(r['tests'])])
    with open(f'{OUT}/all_testcases.csv','w',newline='') as f:
        w=csv.writer(f);w.writerow(['Question','Test #','Input','Expected output'])
        for r in res:
            for i,(a,b) in enumerate(r['tests'],1):w.writerow([r['title'],i,a,b])
    pv='<meta charset=utf-8><style>body{font:15px sans-serif;max-width:820px;margin:20px auto}pre{background:#f3f3f3;padding:8px}.q{border:1px solid #ccc;padding:16px;margin:24px 0}</style>'
    for r in res:
        pv+=f"<div class=q><p><b>Title:</b> {html.escape(r['title'])}<br><b>Tags:</b> {html.escape(r['tags'])}</p>{r['html']}<p><i>{len(r['tests'])} test cases</i></p></div>"
    open(f'{OUT}/preview.html','w').write(pv)
    for r in res:print(r['n'],r['title'],len(r['tests']),'tests, verified')
    return res
