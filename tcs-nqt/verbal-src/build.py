import random,json,re,docx,os,collections
from data import T
OUT='../graphy'
CORPUS=json.load(open('/tmp/claude-0/s/824035190473/scratchpad/verbal_corpus.json'))
tok=lambda s:set(re.findall(r'[a-z0-9]+',s.lower()))
def jac(a,b):A,B=tok(a),tok(b);return len(A&B)/max(1,len(A|B))
topics=list(T)
allq=[(t,i,q) for t in topics for i,q in enumerate(T[t])]
# ---- checks
for t,i,q in allq:
    st,ok,wr,ex,df=q
    assert st.count('___')==1,(st)
    assert len(set([ok]+wr))==4,(st)
    assert df in('Easy','Medium','Hard')
stems=[q[0] for _,_,q in allq]
assert len(set(stems))==120
for s in stems:
    for c in CORPUS:
        if 'EMAIL' in c:continue
        assert jac(s,c)<0.6,('too close to existing',s,c)
for i in range(120):
    for j in range(i+1,120):assert jac(stems[i],stems[j])<0.6,(stems[i],stems[j])
# also the stem+answer must not match an existing question's stem prefix
print('dedup checks passed: 120 unique, none close to the existing',len(CORPUS),'items')
def write(path,qs):
    d=docx.Document()
    for n,(t,q,pos) in enumerate(qs,1):
        st,ok,wr,ex,df=q
        r=random.Random(n*31+len(path));w=wr[:];r.shuffle(w);opts=w[:pos]+[ok]+w[pos:]
        L=['{QUESTION BEGINS}',f'{{QUESTION NUMBER}} {n}','{SUBJECT} Verbal Ability',f'{{TOPIC}} Sentence Completion: {t}','{TAGS} tcs nqt, verbal ability, 2027 pattern, sentence completion','{QUESTION TYPE} SINGLECORRECT',f'{{QUESTION TEXT}} {st}']
        L+=[f'{{OPTION {k+1}}} {o}' for k,o in enumerate(opts)]+[f'{{OPTION {k}}}' for k in range(5,11)]
        L+=[f'{{RIGHT ANSWER}} {pos+1}',f'{{EXPLANATION}} {ex}','{CORRECT MARKS} 1','{NEGATIVE MARKS} 0',f'{{DIFFICULTY}} {df}','{QUESTION ENDS}','']
        for l in L:d.add_paragraph(l)
    d.save(path)
summary=[]
for m in range(6):
    rr=random.Random(100+m);order=topics[:];rr.shuffle(order)
    pos=[0]*5+[1]*5+[2]*5+[3]*5;rr.shuffle(pos)
    qs=[(t,T[t][m],pos[k]) for k,t in enumerate(order)]
    path=f'{OUT}/TCS_NQT_Verbal_Mock_{m+2}.docx';write(path,qs)
    summary.append((path,qs))
# ---- verify written files by re-reading
for path,qs in summary:
    d=docx.Document(path);P=[p.text for p in d.paragraphs]
    assert P.count('{QUESTION BEGINS}')==20==P.count('{QUESTION ENDS}')
    ra=[int(p.split()[-1]) for p in P if p.startswith('{RIGHT ANSWER}')]
    ot=[p for p in P if p.startswith('{OPTION')]
    # re-derive: option text at RIGHT ANSWER index must equal the intended correct answer
    k=0
    for (t,q,pos) in qs:
        base=P.index(f'{{QUESTION TEXT}} {q[0]}')
        opts=[P[base+1+j].split('} ',1)[1] for j in range(4)]
        assert opts[ra[k]-1]==q[1] and len(set(opts))==4;k+=1
    print(os.path.basename(path),'20 Q ok, answer positions',dict(collections.Counter(ra)),'difficulty',dict(collections.Counter(q[4] for _,q,_ in qs)))
# ---- proofread dump
with open('proofread.txt','w') as f:
    for path,qs in summary:
        f.write('\n## '+os.path.basename(path)+'\n')
        for n,(t,q,pos) in enumerate(qs,1):f.write(f'{n}. [{t}] '+q[0].replace('___',q[1].upper())+'\n')
