import random,re,json,os,glob,collections,docx,csv,sys
sys.path.insert(0,'.')
import gq,gr,ga,gcode,hw
from fw import *
sys.path.insert(0,'../countdown-src')
from days import D
OUT='../graphy-boarding';os.makedirs(OUT,exist_ok=True)
GEN={}
GEN.update({k:('Quantitative Ability',f) for k,f in gq.G.items()})
GEN.update({k:('Reasoning Ability',f) for k,f in gr.R.items()})
GEN.update({k:('Advanced Quantitative Ability',f) for k,f in ga.A.items()})
GEN.update({k:('Advanced Coding (Output Prediction)',f) for k,f in gcode.C.items()})
SUBJ={'Quantitative Ability':'Quantitative Ability'}
# pools (handwritten) shuffled once
pr=random.Random(77)
POOL={n:getattr(hw,n)[:] for n in ['DAY1','VERB12','OOP','OSNET','HR','STRAT']}
for n in ['OOP','OSNET','HR','STRAT']:pr.shuffle(POOL[n])
SUBJPOOL={'DAY1':'Exam Pattern','VERB12':'Verbal Ability','OOP':'Technical Interview','OSNET':'Technical Interview','HR':'HR Interview','STRAT':'Exam Strategy'}
PLAN={
1:[('P','DAY1',10)],
2:[('G','unit',2),('G','remainder',1),('G','zeros',1),('G','lcm_bells',2),('G','hcf_rem',2),('G','factors',2)],
3:[('G','pct_succ',3),('G','pct_exp',2),('G','pl_cp',1),('G','pl_disc',2),('G','pl_mark',2)],
4:[('G','tsd_avg',2),('G','train',2),('G','boat',2),('G','tw_pair',1),('G','pipe',2),('G','tw_wage',1)],
5:[('G','ratio_split',2),('G','ratio_change',2),('G','avg_replace',2),('G','avg_w',1),('G','ci_si',2),('G','ci_amt',1)],
6:[('G','dice',2),('G','balls',1),('G','cards',1),('G','letters',1),('G','committee',1),('G','circular',1),('G','cyl',1),('G','melt',1),('G','tri',1)],
7:[('G','allig',2),('G','replace',2),('G','age',2),('G','age2',1),('G','simpl',2),('G','simpl2',1)],
8:[('G','series',4),('G','alpha',2),('G','code',2),('G','code_num',2)],
9:[('G','blood',5),('G','dir',3),('G','dir2',2)],
10:[('G','seat',5),('G','rank',1),('G','rank2',1),('G','rank3',1),('G','ds',2)],
11:[('G','syl',5),('G','clock',2),('G','cal',2),('G','cal2',1)],
12:[('P','VERB12',10)],
13:[('G','ds',5),('G','syl',5)],
14:[('G','venn',3),('G','venn3',2),('G','cube',3),('G','mirror',2)],
15:[('G','divsum',2),('G','digits',2),('G','factors',2),('G','zeros',1),('G','log',2),('G','wilson',1)],
16:[('G','crt',3),('G','wilson',1),('G','cyc',3),('G','quad',2),('G','ineq',1)],
17:[('P','STRAT',4),('S',None,4),('G','pct_succ',1),('G','tw_pair',1)],
18:[('G','stars',3),('G','derange',2),('G','cond',2),('G','letters',1),('G','committee',1),('G','circular',1)],
19:[('G','venn3',2),('G','di',3),('G','seat',3),('G','venn',2)],
20:[('G','syl',3),('G','ds',2),('G','dp',3),('G','coin',2)],
21:[('P','STRAT',4),('S',None,4),('G','series',1),('G','venn3',1)],
22:[('G','rec',3),('G','stack',2),('P','OOP',5)],
23:[('G','bfs',2),('G','bsearch',2),('G','kadane',1),('P','OOP',5)],
24:[('P','STRAT',3),('S',None,4),('G','allig',1),('G','syl',1),('G','di',1)],
25:[('SQL',None,6),('G','str_rle',2),('G','bubble',2)],
26:[('P','STRAT',3),('S',None,4),('G','cyc',1),('G','dp',1),('G','blood',1)],
27:[('P','OSNET',5),('P','HR',3),('G','bits',1),('G','loops',1)],
28:[('P','STRAT',2),('S',None,4),('P','HR',3),('P','OSNET',1)],
}
TOPIC_MAP={}
seen=set();alltexts=[]
# existing question texts for dedupe against already-published mocks
exist=set()
for f in glob.glob('../graphy/*.docx'):
    for p in docx.Document(f).paragraphs:
        if p.text.startswith('{QUESTION TEXT}'):exist.add(re.sub(r'\W+',' ',p.text[15:].lower()).strip())
def norm(t):return re.sub(r'\W+',' ',t.lower()).strip()
def build_day(n):
    rnd=random.Random(1000+n);qs=[]
    for kind,name,cnt in PLAN[n]:
        for _ in range(cnt):
            for tries in range(200):
                if kind=='G':
                    subj,f=GEN[name]
                    if name in gq.G:q=gq.make(name,rnd)
                    else:
                        for _t in range(60):
                            try:q=f(rnd);break
                            except AssertionError:continue
                elif kind=='P':
                    if not POOL[name]:raise RuntimeError('pool empty '+name)
                    q=POOL[name].pop(0) if name!='DAY1' and name!='VERB12' else POOL[name].pop(0);subj=SUBJPOOL[name]
                elif kind=='S':
                    f=rnd.choice(hw.STRATGEN);q=f(rnd);subj='Exam Strategy'
                else:
                    q=None
                    for _t in range(30):
                        try:q=hw.sql_q(rnd);break
                        except AssertionError:continue
                    subj='Technical Interview'
                key=norm(q['text'])
                if key in seen or key in exist:
                    if kind=='P':raise RuntimeError('dup in handwritten')
                    continue
                seen.add(key);q['subject']=subj;qs.append(q);break
            else:raise RuntimeError(('cannot make unique',n,name))
    rnd.shuffle(qs)
    return qs
def write(path,n,qs):
    d=docx.Document()
    pos=[0,1,2,3,0,1,2,3,0,1][:len(qs)];random.Random(n).shuffle(pos)
    theme=D[n-1]['theme']
    for k,(q,p) in enumerate(zip(qs,pos),1):
        w=q['wrong'][:];random.Random(n*100+k).shuffle(w);opts=w[:p]+[q['correct']]+w[p:]
        L=['{QUESTION BEGINS}',f'{{QUESTION NUMBER}} {k}',f"{{SUBJECT}} {q['subject']}",f"{{TOPIC}} Boarding Pass Day {n}: {q['topic']}",f'{{TAGS}} tcs nqt, boarding pass, day {n}, 28 day roadmap, daily quiz',"{QUESTION TYPE} SINGLECORRECT",f"{{QUESTION TEXT}} {q['text']}"]
        L+=[f'{{OPTION {i+1}}} {o}' for i,o in enumerate(opts)]+[f'{{OPTION {i}}}' for i in range(5,11)]
        L+=[f'{{RIGHT ANSWER}} {p+1}',f"{{EXPLANATION}} {q['expl']}",'{CORRECT MARKS} 1','{NEGATIVE MARKS} 0',f"{{DIFFICULTY}} {q['diff']}",'{QUESTION ENDS}','']
        for l in L:d.add_paragraph(l)
        q['pos']=p+1
    d.save(path)
index=[]
for n in range(1,29):
    qs=build_day(n);assert len(qs)==10,(n,len(qs))
    path=f'{OUT}/TCS_NQT_Boarding_Pass_Day_{n:02d}.docx';write(path,n,qs)
    # verify by re-reading
    P=[p.text for p in docx.Document(path).paragraphs]
    assert P.count('{QUESTION BEGINS}')==10
    idx=[i for i,t in enumerate(P) if t.startswith('{QUESTION TEXT}')]
    for i,q in zip(idx,qs):
        opts=[P[i+1+j].split('} ',1)[1] for j in range(4)];ra=int(P[i+17].split()[-1]) if False else None
        ans=[t for t in P[i:i+20] if t.startswith('{RIGHT ANSWER}')][0];ra=int(ans.split()[-1])
        assert opts[ra-1]==q['correct'] and len(set(opts))==4,(n,q)
    index.append((n,D[n-1]['date'].strftime('%a %d %b'),D[n-1]['theme'],collections.Counter(q['topic'] for q in qs)))
    print(n,D[n-1]['theme'],dict(collections.Counter(q['topic'] for q in qs)))
json.dump([(n,d,t,dict(c)) for n,d,t,c in index],open('index.json','w'))
print('total unique questions',len(seen))
