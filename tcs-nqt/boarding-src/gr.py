from fw import *
import datetime,string
R={}
def reg(f):R[f.__name__[2:]]=f;return f
NAMES=['Asha','Ravi','Meera','Karan','Isha','Rohan','Divya','Nikhil','Sana','Vikram','Pooja','Arjun','Neha','Kabir','Tara','Manish']
# ---------- series
@reg
def q_series(r):
    t=r.choice(['ap','gp','sq','alt','diff2','fib'])
    if t=='ap':a=r.randint(2,20);d=r.randint(3,9);s=[a+i*d for i in range(6)];ans=s[5];ex=f'Common difference {d}, so the next term is {ans}.'
    elif t=='gp':a=r.randint(2,5);q=r.choice([2,3]);s=[a*q**i for i in range(6)];ans=s[5];ex=f'Each term is multiplied by {q}: next is {ans}.'
    elif t=='sq':k=r.randint(2,8);s=[(k+i)**2+r.choice([0]) for i in range(6)];ans=s[5];ex=f'These are squares of consecutive numbers {k}, {k+1}, ...; next is {k+5}² = {ans}.'
    elif t=='alt':a,b=r.randint(2,9),r.randint(30,50);d1,d2=r.randint(2,5),r.randint(3,7);s=[];x,y=a,b
    elif t=='diff2':a=r.randint(1,9);s=[a];d=r.randint(2,4)
    if t=='alt':
        s=[];x,y=a,b
        for i in range(3):s+= [x,y];x+=d1;y-=d2
        ans=s[5];s=s[:5]+[None];ex=f'Two interleaved series: +{d1} on odd places and −{d2} on even places. The missing term is {ans}.'
        seq=s[:5]
    elif t=='diff2':
        s=[a];d=r.randint(2,4);inc=r.randint(1,3)
        for i in range(5):s.append(s[-1]+d+i*inc)
        ans=s[5];seq=s[:5];ex=f'The differences are {", ".join(str(s[i+1]-s[i]) for i in range(4))}, rising by {inc} each time. The next difference is {s[5]-s[4]}, so the next term is {ans}.'
    elif t=='fib':
        a,b=r.randint(1,5),r.randint(2,7);s=[a,b]
        for i in range(4):s.append(s[-1]+s[-2])
        ans=s[5];seq=s[:5];ex='Each term is the sum of the previous two. Next = '+str(ans)+'.'
    else:seq=s[:5]
    return Q('Number Series',f'Find the next term: {", ".join(map(str,seq))}, ?',ans,[ans+1,ans-2,ans+seq[-1]-seq[-2] if t!='alt' else ans+3],ex,'Medium' if t in('ap','gp','sq') else 'Hard')
@reg
def q_alpha(r):
    L=string.ascii_uppercase;st=r.randint(0,8);d=r.randint(2,4);s=[L[st+i*d] for i in range(4)];nxt=L[st+4*d]
    return Q('Alphabet Series',f'Find the next letter: {", ".join(s)}, ?',nxt,[L[st+4*d-1],L[st+4*d+1],L[st+3*d+1]],f'The letters move forward by {d} places each time, so the next is {nxt}.','Easy')
# ---------- coding-decoding
@reg
def q_code(r):
    L=string.ascii_uppercase;w=r.choice(['CABLE','MANGO','TIGER','PLANT','RIVER','STONE','BRAIN','FLAME','CLOUD','HOUSE']);k=r.randint(1,4)
    t=r.choice(['shift','rev'])
    if t=='shift':
        enc=lambda s:''.join(L[(L.index(c)+k)%26] for c in s);tgt=r.choice(['DREAM','WATER','PRIDE','LIGHT'])
        return Q('Coding-Decoding',f'In a code, each letter is moved {k} places forward. {w} is written as {enc(w)}. How is {tgt} written in this code?',enc(tgt),[''.join(L[(L.index(c)-k)%26] for c in tgt),''.join(L[(L.index(c)+k+1)%26] for c in tgt),enc(tgt[::-1])],f'Move every letter {k} places forward: {tgt} becomes {enc(tgt)}.','Easy')
    pair=lambda c:L[25-L.index(c)]
    tgt=r.choice(['DREAM','WATER','PRIDE','LIGHT'])
    return Q('Coding-Decoding',f'In a certain code, A is written as Z, B as Y, C as X, and so on. How is {tgt} written in this code?',''.join(pair(c) for c in tgt),[''.join(L[(L.index(c)+1)%26] for c in tgt),tgt[::-1],''.join(pair(c) for c in tgt[::-1])],f'Each letter is replaced by its mirror letter in the alphabet (A↔Z). {tgt} becomes {"".join(pair(c) for c in tgt)}.','Medium')
@reg
def q_code_num(r):
    L=string.ascii_uppercase;w=r.choice(['BAG','CAB','FED','HIDE','JOKE','LAKE','MADE','NAME','PAGE','RICE']);ans=sum(L.index(c)+1 for c in w)
    return Q('Coding-Decoding',f'If A=1, B=2, C=3 and so on, what is the sum of the letter values of the word {w}?',ans,[ans+1,ans-2,sum(L.index(c) for c in w)],f'Add the positions: {" + ".join(str(L.index(c)+1) for c in w)} = {ans}.','Easy')
# ---------- directions
@reg
def q_dir(r):
    x=y=0;dirs=[(0,1),(1,0),(0,-1),(-1,0)];names=['north','east','south','west'];d=r.randrange(4);steps=[];txt=[f'{r.choice(NAMES)} starts walking {names[d]}']
    a=r.choice([3,4,5,6,8,10]);x+=dirs[d][0]*a;y+=dirs[d][1]*a;txt[0]+=f' for {a} km'
    for i in range(2):
        turn=r.choice([1,-1]);d=(d+turn)%4;a=r.choice([3,4,5,6,8,12]);x+=dirs[d][0]*a;y+=dirs[d][1]*a;txt.append(f'turns {"right" if turn==1 else "left"} and walks {a} km')
    dist=math.hypot(x,y);ds=Fr(math.isqrt(x*x+y*y)) if math.isqrt(x*x+y*y)**2==x*x+y*y else None
    if ds is None:return q_dir(r)
    return Q('Directions',', '.join(txt)+'. How far is the person from the starting point (in a straight line)?',f'{int(ds)} km',[f'{abs(x)+abs(y)} km',f'{int(ds)+1} km',f'{abs(abs(x)-abs(y))} km'],f'Net displacement: {abs(x)} km {'east' if x>=0 else 'west'} and {abs(y)} km {'north' if y>=0 else 'south'}. Straight-line distance = √({abs(x)}²+{abs(y)}²) = {int(ds)} km.','Medium')
@reg
def q_dir2(r):
    names=['north','east','south','west'];d=r.randrange(4);turns=[r.choice([90,-90,180]) for _ in range(3)];txt=f'A person faces {names[d]}. They turn '
    parts=[];dd=d
    for t in turns:
        dd=(dd+t//90)%4;parts.append(f'{"right" if t==90 else "left" if t==-90 else "back (180°)"}')
    return Q('Directions',txt+', then '.join(parts)+f'. Which direction are they now facing?',names[dd],[n for n in names if n!=names[dd]],f'Right adds a quarter turn clockwise, left subtracts, 180° reverses. Final direction: {names[dd]}.','Easy')
# ---------- ranking
@reg
def q_rank(r):
    n=r.randint(30,60);a=r.randint(5,15);b=r.randint(8,20);return Q('Ranking',f'In a row of students, {nm(r)} is {a}th from the left and {b}th from the right. How many students are in the row?',a+b-1,[a+b,a+b+1,a+b-2],f'Total = {a} + {b} − 1 = {a+b-1}.','Easy')
def nm(r):return choose(r,NAMES)
@reg
def q_rank2(r):
    n=r.randint(30,50);p=r.randint(8,20);return Q('Ranking',f'In a class of {n} students, Asha ranks {p}th from the top. What is her rank from the bottom?',n-p+1,[n-p,n-p+2,p],f'Rank from bottom = {n} − {p} + 1 = {n-p+1}.','Easy')
@reg
def q_rank3(r):
    n=r.randint(25,45);a=r.randint(6,14);b=r.randint(4,10);gap=n-a-b+1
    return Q('Ranking',f'In a queue of {n} people, Ravi is {a}th from the front and Meera is {b}th from the back. How many people are between them? (Ravi is ahead of Meera.)',gap-... if False else n-a-b,[n-a-b+1,n-a-b-1,a+b],f'Ravi has {a-1} people ahead and Meera has {b-1} behind. Between them = {n} − {a} − {b} = {n-a-b}.','Medium')
# ---------- clock / calendar
@reg
def q_clock(r):
    h=r.randint(1,11);m=r.choice([10,15,20,30,40,45,50]);ang=abs(30*h-5.5*m);ang=min(ang,360-ang)
    return Q('Clock',f'What is the angle between the hands of a clock at {h}:{m:02d}?',fmt(ang)+'°',[fmt(abs(30*h-6*m))+'°',fmt(ang+15)+'°',fmt(360-ang if ang!=180 else 90)+'°'],f'Angle = |30h − 5.5m| = |30×{h} − 5.5×{m}| = {fmt(abs(30*h-5.5*m))}°; take the smaller angle: {fmt(ang)}°.','Medium')
@reg
def q_mirror(r):
    h=r.randint(1,11);m=r.choice([10,15,20,25,35,40,45,50]);tot=h*60+m;mir=(12*60-tot)%(12*60);mh,mm=divmod(mir,60);mh=12 if mh==0 else mh
    return Q('Mirror Images',f'The time shown on a clock is {h}:{m:02d}. What time does its mirror image show?',f'{mh}:{mm:02d}',[f'{(12-h)%12 or 12}:{m:02d}',f'{h}:{(60-m)%60:02d}',f'{(mh%12)+1}:{mm:02d}'],f'Mirror time = 11:60 − {h}:{m:02d}, which gives {mh}:{mm:02d}.','Medium')
@reg
def q_cal(r):
    y=r.randint(2001,2030);m=r.randint(1,12);d=r.randint(1,28);dt=datetime.date(y,m,d);k=r.choice([10,45,100,200]);t=dt+datetime.timedelta(days=k)
    return Q('Calendar',f'{dt.strftime("%d %B %Y")} was a {dt.strftime("%A")}. What day of the week will it be after {k} days?',t.strftime('%A'),[x for x in ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'] if x!=t.strftime('%A')][:3],f'{k} days = {k//7} weeks and {k%7} odd days. Counting {k%7} days from {dt.strftime("%A")} gives {t.strftime("%A")}.','Medium')
@reg
def q_cal2(r):
    y=r.choice([1996,2000,2004,2008,2012,2016,2020,2024,1900,2100,2200,1800]);leap=(y%4==0 and y%100!=0) or y%400==0
    return Q('Calendar',f'Which statement about the year {y} is correct?',f'It is {"" if leap else "not "}a leap year',[f'It is {"not " if leap else ""}a leap year',f'It has {365 if leap else 366} days',f'It has 364 days'],f'A year divisible by 4 is a leap year, except century years which must be divisible by 400. {y}: {"leap" if leap else "not leap"}.','Easy')
# ---------- syllogism (brute force over 3 sets)
def holds(stmt,model):
    kind,A,B=stmt;a,b=model[A],model[B]
    if kind=='all':return a<=b
    if kind=='some':return bool(a&b)
    if kind=='no':return not(a&b)
    if kind=='somenot':return bool(a-b)
def follows(premises,concl,nonempty=False):
    # enumerate models: each of 7 non-empty regions of 3 sets present or not (2^7), plus allow elements only in none (ignore)
    regs=[(i,j,k) for i in(0,1) for j in(0,1) for k in(0,1) if (i,j,k)!=(0,0,0)];cats=['X','Y','Z']
    ok=True;any_model=False
    for mask in range(1<<7):
        model={c:set() for c in cats}
        for idx,rg in enumerate(regs):
            if mask>>idx&1:
                for ci,c in enumerate(cats):
                    if rg[ci]:model[c].add(idx)
        if nonempty and not all(model[c] for c in cats):continue
        if all(holds(p,model) for p in premises):
            any_model=True
            if not holds(concl,model):ok=False;break
    return ok
@reg
def q_syl(r):
    nouns=r.choice([('pens','books','chairs'),('doctors','teachers','artists'),('cats','dogs','birds'),('roses','flowers','plants'),('cars','buses','trucks')]);m={'X':nouns[0],'Y':nouns[1],'Z':nouns[2]}
    kinds=['all','some','no'];txt={'all':'All {a} are {b}','some':'Some {a} are {b}','no':'No {a} are {b}','somenot':'Some {a} are not {b}'}
    while True:
        p1=(r.choice(kinds),'X','Y');p2=(r.choice(kinds),'Y','Z')
        cands=[(k,a,b) for k in ['all','some','no','somenot'] for a,b in[('X','Z'),('Z','X')]]
        c=r.choice(cands)
        if any(follows([p1,p2],cc) for cc in cands):break
    def S(s):return txt[s[0]].format(a=m[s[1]],b=m[s[2]])
    # pick two conclusions: one that follows, one that doesn't
    stable=[cc for cc in cands if follows([p1,p2],cc)==follows([p1,p2],cc,True)]
    fl=[cc for cc in stable if follows([p1,p2],cc)];nf=[cc for cc in stable if not follows([p1,p2],cc)]
    out=r.choice(['one','one','both','neither'])
    if out=='both':
        if len(fl)<2:return q_syl(r)
        pair=r.sample(fl,2)
    elif out=='neither':
        if len(nf)<2:return q_syl(r)
        pair=r.sample(nf,2)
    else:
        if not fl or not nf:return q_syl(r)
        pair=[r.choice(fl),r.choice(nf)];r.shuffle(pair)
    f1,f2=follows([p1,p2],pair[0]),follows([p1,p2],pair[1])
    ans={(True,False):'Only I follows',(False,True):'Only II follows',(True,True):'Both follow',(False,False):'Neither follows'}[(f1,f2)]
    return Q('Syllogism',f'Statements: {S(p1)}. {S(p2)}.\nConclusions: I. {S(pair[0])}.  II. {S(pair[1])}.',ans,['Only I follows','Only II follows','Both follow','Neither follows'],f'Check every possible Venn diagram consistent with the statements. A conclusion follows only if it is true in all of them. Result: {ans.lower()}.','Hard') if False else Q('Syllogism',f'Statements: {S(p1)}. {S(p2)}. Conclusions: I. {S(pair[0])}. II. {S(pair[1])}.',ans,[x for x in['Only I follows','Only II follows','Both follow','Neither follows'] if x!=ans],f'A conclusion follows only if it is true in every Venn diagram that fits the statements. Checked: {ans.lower()}.','Hard')
# ---------- data sufficiency (brute force)
@reg
def q_ds(r):
    x,y=r.randint(2,9),r.randint(2,9)
    while x==y:y=r.randint(2,9)
    cons={'sum':lambda a,b:a+b==x+y,'diff':lambda a,b:a-b==x-y,'prod':lambda a,b:a*b==x*y,'xgt':lambda a,b:a>b,'bigx':lambda a,b:a==x}
    names={'sum':f'x + y = {x+y}','diff':f'x − y = {x-y}','prod':f'x × y = {x*y}','xgt':'x is greater than y' if x>y else 'x is smaller than y','bigx':f'x = {x}'}
    if x<=y:cons['xgt']=lambda a,b:a<b
    pool=r.sample(list(cons),2);S1,S2=pool;domain=[(a,b) for a in range(1,12) for b in range(1,12) if a!=b]
    target=r.choice(['x','y']);val=lambda a,b:a if target=='x' else b
    def suff(cs):
        sol=[(a,b) for a,b in domain if all(cons[c](a,b) for c in cs)];return len({val(a,b) for a,b in sol})==1
    s1,s2,both=suff([S1]),suff([S2]),suff([S1,S2])
    if s1 and s2:ans='Each statement alone is sufficient'
    elif s1:ans='Statement I alone is sufficient'
    elif s2:ans='Statement II alone is sufficient'
    elif both:ans='Both statements together are needed'
    else:ans='Even both together are not sufficient'
    opts=['Statement I alone is sufficient','Statement II alone is sufficient','Both statements together are needed','Even both together are not sufficient','Each statement alone is sufficient']
    if not (s1 or s2 or both or True):return q_ds(r)
    wr=[o for o in opts if o!=ans]
    if ans=='Each statement alone is sufficient':wr=opts[:3]
    elif 'Each statement alone is sufficient' in wr:wr.remove('Each statement alone is sufficient')
    return Q('Data Sufficiency',f'x and y are different positive integers less than 12. What is the value of {target}?\nStatement I: {names[S1]}.\nStatement II: {names[S2]}.',ans,wr,f'Test all pairs of positive integers below 12 that satisfy the statements. Statement I alone leaves {"one" if s1 else "more than one"} possible value; Statement II alone leaves {"one" if s2 else "more than one"}; together {"one" if both else "more than one"}.','Hard')
# ---------- cubes / venn
@reg
def q_cube(r):
    n=r.choice([3,4,5,6]);k=r.choice(['three','two','one','none'])
    cnt={'three':8,'two':12*(n-2),'one':6*(n-2)**2,'none':(n-2)**3}[k]
    # verify by brute force
    c=0
    for x in range(n):
        for y in range(n):
            for z in range(n):
                faces=(x in(0,n-1))+(y in(0,n-1))+(z in(0,n-1))
                if faces==({'three':3,'two':2,'one':1,'none':0}[k]):c+=1
    assert c==cnt
    return Q('Cubes and Dice',f'A solid cube of side {n} cm is painted on all faces and cut into {n**3} small cubes of side 1 cm. How many small cubes have exactly {k} faces painted?' if k!='none' else f'A solid cube of side {n} cm is painted on all faces and cut into {n**3} small cubes of side 1 cm. How many small cubes have no face painted?',cnt,[6*(n-2)**2,12*(n-2),8*(n-2)],f'For a cube of side n: 8 corner cubes (3 faces), 12(n−2) edge cubes (2 faces), 6(n−2)² face cubes (1 face), (n−2)³ inner cubes (0 faces). Answer: {cnt}.','Medium')
@reg
def q_venn(r):
    a,b,both=r.randint(20,40),r.randint(20,40),r.randint(5,15);tot=a+b-both+r.randint(3,12)
    return Q('Venn Diagrams',f'In a group of {tot} people, {a} like tea, {b} like coffee and {both} like both. How many like neither?',tot-(a+b-both),[tot-a-b,tot-a,tot-(a+b-both)+both],f'Like at least one = {a}+{b}−{both} = {a+b-both}. Neither = {tot} − {a+b-both} = {tot-(a+b-both)}.','Easy')
@reg
def q_venn3(r):
    a,b,c=r.randint(30,50),r.randint(30,50),r.randint(30,50);ab,bc,ac=r.randint(8,15),r.randint(8,15),r.randint(8,15);abc=r.randint(2,6);u=a+b+c-ab-bc-ac+abc
    return Q('Venn Diagrams',f'In a survey, {a} like cricket, {b} like football and {c} like hockey. {ab} like cricket and football, {bc} football and hockey, {ac} cricket and hockey, and {abc} like all three. How many like at least one game?',u,[a+b+c-ab-bc-ac,a+b+c,u+abc],f'Inclusion–exclusion: {a}+{b}+{c} − {ab} − {bc} − {ac} + {abc} = {u}.','Hard')
# ---------- blood relations via family tree
def relation(tree,x,y):
    g=tree['g'];par=tree['par'];sp=tree['sp']
    def parents(p):return par.get(p,[])
    def children(p):return [c for c in par if p in par[c]]
    def sib(p):return [s for s in par if s!=p and par[s] and par[s]==par[p]] if par.get(p) else []
    G=lambda p,m,f:m if g[p]=='M' else f
    if y in parents(x):return G(y,'father','mother')
    if x in parents(y):return G(x,'father','mother')  # x is parent of y
    return None
def build_family(r):
    names=r.sample(NAMES,9);gp1,gp2,p1,p1s,p2,p2s,c1,c2,c3=names
    g={gp1:'M',gp2:'F',p1:'M',p1s:'F',p2:r.choice('MF'),p2s:None,c1:r.choice('MF'),c2:r.choice('MF'),c3:r.choice('MF')}
    g[p2s]='F' if g[p2]=='M' else 'M'
    par={p1:[gp1,gp2],p2:[gp1,gp2],c1:[p1,p1s],c2:[p1,p1s],c3:[p2,p2s]}
    return dict(g=g,par=par,names=names)
@reg
def q_blood(r):
    f=build_family(r);g=f['g'];par=f['par'];gp1,gp2,p1,p1s,p2,p2s,c1,c2,c3=f['names']
    kind=r.choice(['uncle','cousin','niece','grand','sibling'])
    def sex(p,m,fe):return m if g[p]=='M' else fe
    desc=f'{gp1} and {gp2} are a couple with two children, {p1} (male) and {p2} ({"male" if g[p2]=="M" else "female"}). {p1} is married to {p1s} and they have two children, {c1} ({"male" if g[c1]=="M" else "female"}) and {c2} ({"male" if g[c2]=="M" else "female"}). {p2} is married to {p2s} and they have a child, {c3} ({"male" if g[c3]=="M" else "female"}).'
    if kind=='uncle':
        # relation of p2 to c1: if p2 male uncle else aunt
        ans=sex(p2,'Uncle','Aunt');q=f'How is {p2} related to {c1}?';wr=['Father','Brother','Grandfather'] if g[p2]=='M' else ['Mother','Sister','Grandmother']
        ex=f'{p2} is the sibling of {c1}’s father {p1}, so {p2} is {c1}’s {ans.lower()}.'
        wr=['Cousin','Brother','Father'] if g[p2]=='M' else ['Cousin','Sister','Mother']
    elif kind=='cousin':
        ans='Cousin';q=f'How is {c3} related to {c1}?';wr=['Brother','Nephew/Niece','Uncle/Aunt'];ex=f'{c3}’s parent {p2} is a sibling of {c1}’s parent {p1}, so they are cousins.'
    elif kind=='niece':
        ans=sex(c1,'Nephew','Niece');q=f'How is {c1} related to {p2}?';wr=['Cousin','Son/Daughter','Grandson/Granddaughter'];ex=f'{c1} is the child of {p2}’s sibling {p1}, so {c1} is {p2}’s {ans.lower()}.'
        wr=['Cousin','Son' if g[c1]=='M' else 'Daughter','Grandson' if g[c1]=='M' else 'Granddaughter']
    elif kind=='grand':
        ans=sex(gp1,'Grandfather','Grandmother');q=f'How is {gp1} related to {c3}?';wr=['Father','Uncle','Great-grandfather'];ex=f'{gp1} is the father of {c3}’s parent {p2}, so {gp1} is {c3}’s grandfather.';ans='Grandfather'
    else:
        ans='Brother-in-law' if False else sex(c2,'Brother','Sister');q=f'How is {c2} related to {c1}?';wr=['Cousin','Father' if g[c2]=='M' else 'Mother','Nephew' if g[c2]=='M' else 'Niece'];ex=f'{c1} and {c2} have the same parents {p1} and {p1s}, so {c2} is {c1}’s {ans.lower()}.'
    return Q('Blood Relations',desc+' '+q,ans,wr,ex,'Medium')
