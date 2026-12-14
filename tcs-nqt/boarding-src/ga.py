from fw import *
from gr import NAMES
A={}
def reg(f):A[f.__name__[2:]]=f;return f
@reg
def q_crt(r):
    a,b=r.sample([5,7,8,9,11,12],2)
    if math.gcd(a,b)!=1:return q_crt(r)
    ra,rb=r.randint(1,a-1),r.randint(1,b-1);ans=next(n for n in range(1,a*b+1) if n%a==ra and n%b==rb)
    return Q('Remainders',f'What is the smallest positive number that leaves remainder {ra} when divided by {a} and remainder {rb} when divided by {b}?',ans,[ans+a*b,ra+rb,ans-a if ans>a else ans+a],f'Numbers leaving remainder {ra} with {a}: {ra}, {ra+a}, {ra+2*a}, ... The first one that leaves {rb} with {b} is {ans}.','Hard')
@reg
def q_divsum(r):
    N=r.choice([12,18,20,24,28,30,36,40,45,48,60,72]);s=sum(d for d in range(1,N+1) if N%d==0)
    return Q('Number Theory',f'What is the sum of all positive divisors of {N}?',s,[s-N,s+1,N*2],f'List the divisors of {N} and add them: {s}.','Medium')
@reg
def q_wilson(r):
    p=r.choice([5,7,11,13,17,19,23]);return Q('Remainders',f'What is the remainder when {p-1}! is divided by {p}?',(math.factorial(p-1))%p,[1,0,p-2],f'By Wilson’s theorem, (p−1)! ≡ −1 (mod p) for prime p, so the remainder is {p-1}.','Hard')
@reg
def q_apsum(r):
    a=r.randint(2,9);d=r.randint(2,6);n=r.randint(10,40);s=n*(2*a+(n-1)*d)//2;assert s==sum(a+i*d for i in range(n))
    return Q('Sequences',f'Find the sum of the first {n} terms of the series {a}, {a+d}, {a+2*d}, ...',s,[n*(a+(n-1)*d),s+n,s-a],f'Sum = n/2 × [2a + (n−1)d] = {n}/2 × [{2*a} + {(n-1)*d}] = {s}.','Medium')
@reg
def q_gpsum(r):
    a=r.randint(1,4);q=r.choice([2,3]);n=r.randint(5,9);s=sum(a*q**i for i in range(n))
    return Q('Sequences',f'Find the sum of the first {n} terms of the series {a}, {a*q}, {a*q*q}, ...',s,[s+a,a*q**n,s-a*q],f'GP with ratio {q}: sum = a(r^n − 1)/(r − 1) = {a}({q}^{n} − 1)/{q-1} = {s}.','Medium')
@reg
def q_quad(r):
    p,q=r.sample(range(-9,10),2)
    if p==q:return q_quad(r)
    S,P=p+q,p*q
    return Q('Algebra',f'The roots of x² − ({S})x + ({P}) = 0 are integers. What is the absolute difference of the roots?' if True else '',abs(p-q),[abs(S),abs(P),abs(p-q)+1],f'Sum of roots = {S}, product = {P}, so the roots are {p} and {q}. Difference = {abs(p-q)}.','Medium')
@reg
def q_ineq(r):
    a=r.randint(2,5);b=r.randint(1,9);c=r.randint(20,60);lo=r.randint(-10,5)
    sol=[x for x in range(-200,200) if lo<a*x-b<=c]
    return Q('Algebra',f'How many integers x satisfy {lo} < {a}x − {b} ≤ {c}?',len(sol),[len(sol)+1,len(sol)-1,c//a],f'Solve {lo+b} < {a}x ≤ {c+b}. The integers are x = {sol[0]} to {sol[-1]}, which is {len(sol)} values.','Hard')
@reg
def q_stars(r):
    n=r.randint(6,14);k=r.choice([3,4]);cnt=sum(1 for t in itertools.product(range(n+1),repeat=k) if sum(t)==n) if k==3 else math.comb(n+k-1,k-1)
    assert cnt==math.comb(n+k-1,k-1)
    return Q('Permutation and Combination',f'How many non-negative integer solutions does x₁ + ' + ' + '.join(f'x{i+1}' for i in range(1,k)).replace('x2','x₂').replace('x3','x₃').replace('x4','x₄')+f' = {n} have?',cnt,[math.comb(n,k),math.comb(n-1,k-1),cnt+k],f'Stars and bars: C(n+k−1, k−1) = C({n+k-1}, {k-1}) = {cnt}.','Hard')
@reg
def q_derange(r):
    n=r.choice([3,4,5,6]);d=sum(1 for p in itertools.permutations(range(n)) if all(p[i]!=i for i in range(n)))
    return Q('Permutation and Combination',f'{n} letters are put into {n} addressed envelopes, one per envelope. In how many ways can all of them go into the wrong envelope?',d,[math.factorial(n)-1,math.factorial(n-1),d+n],f'These are derangements. D({n}) = {d}.','Hard')
@reg
def q_cond(r):
    s=r.randint(6,10);ev=[(a,b) for a in range(1,7) for b in range(1,7) if a+b==s];both=[e for e in ev if 6 in e]
    return Q('Probability',f'Two fair dice are rolled. Given that the sum is {s}, what is the probability that at least one die shows 6?',Fr(len(both),len(ev)),[Fr(len(both),36),Fr(len(ev),36),Fr(1,len(ev))],f'Given sum {s}, there are {len(ev)} outcomes; {len(both)} of them have a 6. Probability = {fmt(Fr(len(both),len(ev)))}.','Hard')
@reg
def q_digits(r):
    k=r.choice([7,9,11,13,17]);cnt=sum(1 for n in range(100,1000) if n%k==0)
    return Q('Number Theory',f'How many three-digit numbers are divisible by {k}?',cnt,[900//k,cnt+1,1000//k],f'Largest 3-digit multiple of {k} is {max(n for n in range(100,1000) if n%k==0)}, smallest is {min(n for n in range(100,1000) if n%k==0)}. Count = {cnt}.','Medium')
@reg
def q_log(r):
    a,b=r.choice([(2,32),(4,16),(8,8),(2,64),(16,4)]);k=int(math.log2(a*b))
    return Q('Logarithms',f'Find the value of log₂({a}) + log₂({b}).',k,[a+b,int(math.log2(a))*int(math.log2(b)),k+1],f'log₂a + log₂b = log₂(ab) = log₂({a*b}) = {k}.','Medium')
@reg
def q_di(r):
    yrs=[2021,2022,2023,2024];v=[r.randint(8,20)*10 for _ in yrs];i=r.randint(0,2)
    pc=Fr((v[i+1]-v[i])*100,v[i])
    return Q('Data Interpretation',f'A company’s sales (₹ lakh) were: '+', '.join(f'{y}: {x}' for y,x in zip(yrs,v))+f'. What is the percentage change in sales from {yrs[i]} to {yrs[i+1]}?',fmt(pc)+'%',[fmt(abs(Fr(v[i+1]-v[i])))+'%',fmt(pc*-1)+'%' if pc!=0 else '5%',fmt(Fr((v[i+1]-v[i])*100,v[i+1]))+'%'],f'Change = ({v[i+1]} − {v[i]}) / {v[i]} × 100 = {fmt(pc)}%.','Medium')
@reg
def q_cyc(r):
    a=r.choice([3,7,13,17,23]);n=r.randint(100,999)
    last=pow(a,n,100)
    return Q('Remainders',f'What are the last two digits of {a}^{n}?',f'{last:02d}',[f'{pow(a,n+1,100):02d}',f'{pow(a,n-1,100):02d}',f'{(a*n)%100:02d}'],f'Compute {a}^{n} mod 100 using the repeating cycle of its last two digits: {last:02d}.','Hard')
@reg
def q_seat(r):
    people=r.sample(NAMES,5);perm=list(range(5));r.shuffle(perm)  # perm[i]=position of person i (0..4 left to right)
    pos={p:perm[i] for i,p in enumerate(people)}
    def clue_pool():
        c=[]
        for a in people:
            for b in people:
                if a==b:continue
                if pos[a]+1==pos[b]:c.append(('imm',a,b,f'{a} sits immediately to the left of {b}'))
                if pos[a]<pos[b]:c.append(('left',a,b,f'{a} sits somewhere to the left of {b}'))
            if pos[a] in(0,4):c.append(('end',a,None,f'{a} sits at one of the two ends'))
            else:c.append(('notend',a,None,f'{a} does not sit at either end'))
            if pos[a]==2:c.append(('mid',a,None,f'{a} sits in the middle'))
        return c
    def ok(perm_,c):
        k,a,b,_=c;pa=perm_[a];pb=perm_[b] if b else None
        return {'imm':lambda:pa+1==pb,'left':lambda:pa<pb,'end':lambda:pa in(0,4),'notend':lambda:pa not in(0,4),'mid':lambda:pa==2}[k]()
    pool=clue_pool();r.shuffle(pool);chosen=[]
    allp=list(itertools.permutations(range(5)))
    idx={p:i for i,p in enumerate(people)}
    def sols(cl):
        n=0
        for pm in allp:
            q={p:pm[i] for i,p in enumerate(people)}
            if all(ok(q,c) for c in cl):n+=1
        return n
    for c in pool:
        chosen.append(c)
        if sols(chosen)==1:break
    else:return q_seat(r)
    if len(chosen)>6:return q_seat(r)
    target=r.choice(['who sits in the middle','who sits at the extreme left','who sits at the extreme right']);p={'who sits in the middle':2,'who sits at the extreme left':0,'who sits at the extreme right':4}[target]
    ans=[x for x in people if pos[x]==p][0]
    if p==2 and any(c[0]=='mid' for c in chosen):return q_seat(r)
    others=[x for x in people if x!=ans]
    return Q('Seating Arrangement',f'Five people ({", ".join(people)}) sit in a row (left and right below are as you see them looking at the row). '+'. '.join(c[3] for c in chosen)+f'. Find {target}.',ans,others[:3],'Only one arrangement satisfies all the clues (checked by trying every possible order). In it, '+ans+' is the answer.','Hard')
