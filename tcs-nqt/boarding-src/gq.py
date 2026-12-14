from fw import *
G={}
def reg(f):G[f.__name__[2:]]=f;return f
def nm(r):return choose(r,['Asha','Ravi','Meera','Karan','Isha','Rohan','Divya','Nikhil','Sana','Vikram','Pooja','Arjun','Neha','Kabir','Tara','Manish'])
# ---------------- Number system
@reg
def q_unit(r):
    a=r.choice([2,3,4,7,8,9,12,13,14,17,18,19,22,23,27,29]);b=r.randint(20,199)
    ans=pow(a,b,10);return Q('Number System',f'What is the unit digit of {a}^{b}?',ans,[a%10,(a%10*b)%10,pow(a,b%4,10) if b%4 else pow(a,1,10)],f'Unit digits of powers repeat every 4. {b} mod 4 = {b%4}, so the unit digit of {a}^{b} is {ans}.','Medium')
@reg
def q_remainder(r):
    a=r.choice([2,3,5,6,7,8,10,11]);b=r.randint(30,200);m=r.choice([5,7,9,11,13])
    if math.gcd(a,m)!=1:m=7 if a%7 else 11
    ans=pow(a,b,m);assert ans==(a**b)%m
    return Q('Number System',f'Find the remainder when {a}^{b} is divided by {m}.',ans,[a%m,b%m,(a*b)%m],f'Use the cycle of {a}^k mod {m}. Computing {a}^{b} mod {m} gives {ans}.','Hard')
@reg
def q_zeros(r):
    n=r.randint(40,300);ans=sum(n//5**k for k in range(1,6))
    f=math.factorial(n);s=str(f);assert len(s)-len(s.rstrip('0'))==ans
    return Q('Number System',f'How many zeros are there at the end of {n}! ?',ans,[n//5,n//10,ans+1],f'Count the factors of 5: {n}//5 + {n}//25 + {n}//125 + ... = {ans}.','Medium')
@reg
def q_lcm_bells(r):
    a,b,c=sorted(r.sample([6,8,9,10,12,15,18,20,24,30],3));L=math.lcm(a,b,c)
    return Q('LCM and HCF',f'Three bells ring every {a}, {b} and {c} minutes. They ring together at 9:00 am. After how many minutes will they next ring together?',L,[a*b*c,math.lcm(a,b),L*2],f'The next common time is the LCM of {a}, {b}, {c} = {L} minutes.','Easy')
@reg
def q_hcf_rem(r):
    d=r.choice([7,9,11,12,13,15,16]);rem=r.randint(2,5)
    while rem>=d:rem-=1
    ks=sorted(r.sample(range(8,40),3));nums=[d*k+rem for k in ks];ans=d*math.gcd(*[k-ks[0] for k in ks[1:]]) if False else math.gcd(*[n-rem for n in nums])
    best=max(x for x in range(rem+1,max(nums)+1) if all(n%x==rem for n in nums))
    assert best==ans
    return Q('LCM and HCF',f'What is the greatest number that divides {nums[0]}, {nums[1]} and {nums[2]} leaving the same remainder {rem} in each case?',ans,[math.gcd(*nums),math.gcd(*[n-rem for n in nums[:2]])*1+0,ans+rem],f'Subtract the remainder: {[n-rem for n in nums]}. The HCF of these is {ans}.','Medium')
@reg
def q_factors(r):
    p,q=r.sample([2,3,5,7],2);a,b=r.randint(2,5),r.randint(1,4);N=p**a*q**b
    cnt=sum(1 for i in range(1,N+1) if N%i==0);assert cnt==(a+1)*(b+1)
    return Q('Number System',f'How many positive factors does {N} have?',cnt,[a*b,a+b+2,cnt+a],f'{N} = {p}^{a} × {q}^{b}. Number of factors = ({a}+1)({b}+1) = {cnt}.','Medium')
# ---------------- Percent / P&L
@reg
def q_pct_succ(r):
    x=r.choice([10,20,25,30,40,50]);y=r.choice([10,20,25,30,40,50]);up=r.random()<.5
    f=Fr(100+x,100)*Fr(100-y,100) if up else Fr(100-x,100)*Fr(100-y,100)
    ch=(f-1)*100
    txt=f'A price is increased by {x}% and then decreased by {y}%.' if up else f'A price is decreased by {x}% and then decreased by {y}% again.'
    ans=fmt(abs(ch))+'% '+('increase' if ch>0 else 'decrease') if ch!=0 else 'No change'
    wr=[fmt(abs(Fr(x-y)))+'% '+('increase' if x>y else 'decrease'),fmt(abs(ch)+5)+'% '+('increase' if ch>0 else 'decrease'),fmt(abs(ch))+'% '+('decrease' if ch>0 else 'increase')]
    return Q('Percentages',txt+' What is the net change in the original price?',ans,wr,f'Multiply the factors: net factor = {fmt(f)}, a change of {fmt(ch)}%.','Medium')
@reg
def q_pct_exp(r):
    p=r.choice([10,20,25,50]);ans=Fr(100*p,100+p)
    return Q('Percentages',f'The price of sugar rises by {p}%. By what percent must a family cut its consumption to keep the expenditure the same?',fmt(ans)+'%',[fmt(Fr(p))+'%',fmt(Fr(p*100,100-p))+'%',fmt(ans+2)+'%'],f'Reduction = p/(100+p) × 100 = {p}/{100+p} × 100 = {fmt(ans)}%.','Medium')
@reg
def q_pl_cp(r):
    cp=r.choice([400,500,640,800,1200,1500,2000]);pr=r.choice([10,15,20,25,30]);sp=cp*(100+pr)//100
    if cp*(100+pr)%100:return q_pl_cp(r)
    return Q('Profit and Loss',f'A trader sells an article for ₹{sp} at a profit of {pr}%. What is the cost price?',cp,[sp-sp*pr//100,sp-pr,cp+pr*10],f'CP = SP × 100/(100+{pr}) = {sp} × 100/{100+pr} = {cp}.','Easy')
@reg
def q_pl_disc(r):
    mp=r.choice([500,800,1000,1200,1500,2000]);d1=r.choice([10,20,25]);d2=r.choice([10,20,25])
    sp=Fr(mp)*Fr(100-d1,100)*Fr(100-d2,100)
    return Q('Profit and Loss',f'The marked price of an item is ₹{mp}. Two successive discounts of {d1}% and {d2}% are given. What is the selling price?',sp,[mp*(100-d1-d2)//100,mp*(100-d1)//100,sp+20],f'SP = {mp} × {100-d1}/100 × {100-d2}/100 = {fmt(sp)}.','Medium')
@reg
def q_pl_mark(r):
    cp=r.choice([200,400,500,800,1000]);mk=r.choice([20,25,40,50]);dc=r.choice([10,20,25]);sp=Fr(cp*(100+mk)*(100-dc),10000);pl=(sp-cp)*100/cp
    return Q('Profit and Loss',f'A shopkeeper marks goods {mk}% above cost price and allows a discount of {dc}%. Find his profit or loss percent.',fmt(abs(pl))+'% '+('profit' if pl>0 else 'loss'),[fmt(abs(Fr(mk-dc)))+'% profit',fmt(abs(pl)+5)+'% '+('profit' if pl>0 else 'loss'),fmt(abs(pl))+'% '+('loss' if pl>0 else 'profit')],f'Net factor = {100+mk}/100 × {100-dc}/100 = {fmt(Fr(100+mk,100)*Fr(100-dc,100))}, so {fmt(pl)}%.','Hard')
# ---------------- TSD / TW
@reg
def q_tsd_avg(r):
    a,b=sorted(r.sample([20,30,40,50,60,24,36],2));ans=Fr(2*a*b,a+b)
    return Q('Time, Speed and Distance',f'A car covers the first half of a journey at {a} km/h and the second half at {b} km/h. What is its average speed?',fmt(ans)+' km/h',[fmt(Fr(a+b,2))+' km/h',fmt(ans+3)+' km/h',fmt(Fr(a*b,a+b))+' km/h'],f'For equal distances, average speed = 2ab/(a+b) = 2×{a}×{b}/{a+b} = {fmt(ans)} km/h.','Medium')
@reg
def q_train(r):
    v=r.choice([36,54,72,90]);L=r.choice([100,120,150,200]);P=r.choice([200,250,300,400]);t=Fr((L+P)*18,v*5)
    return Q('Time, Speed and Distance',f'A train {L} m long runs at {v} km/h. How many seconds does it take to cross a platform {P} m long?',fmt(t)+' s',[fmt(Fr(L*18,v*5))+' s',fmt(Fr(P*18,v*5))+' s',fmt(t+5)+' s'],f'Distance = {L}+{P} = {L+P} m. Speed = {v}×5/18 m/s. Time = {fmt(t)} s.','Medium')
@reg
def q_boat(r):
    s=r.choice([4,5,6,8,10]);c=r.choice([1,2,3]);d=r.choice([24,30,36,48,60]);t1=Fr(d,s+c);t2=Fr(d,s-c)
    return Q('Time, Speed and Distance',f'A boat goes at {s} km/h in still water and the river flows at {c} km/h. How much time does it take to go {d} km downstream and come back?',fmt(t1+t2)+' hours',[fmt(Fr(2*d,s))+' hours',fmt(t1)+' hours',fmt(t2)+' hours'],f'Downstream speed {s+c}, upstream speed {s-c}. Time = {d}/{s+c} + {d}/{s-c} = {fmt(t1+t2)} hours.','Hard')
@reg
def q_tw_pair(r):
    a,b=r.sample([6,8,10,12,15,20,24,30],2);t=Fr(a*b,a+b)
    return Q('Time and Work',f'A can do a job in {a} days and B in {b} days. Working together, how many days will they take?',fmt(t)+' days',[fmt(Fr(a+b,2))+' days',fmt(Fr(a*b,a+b+1))+' days',fmt(t+1)+' days'],f'Together per day = 1/{a} + 1/{b} = {fmt(Fr(a+b,a*b))}. Days = {fmt(t)}.','Easy')
@reg
def q_pipe(r):
    a=r.choice([6,8,10,12]);b=r.choice([12,15,20,24,30]);lk=a+r.choice([2,4,6]);
    while lk==a:lk+=1
    rate=Fr(1,a)-Fr(1,lk)
    if rate<=0:return q_pipe(r)
    return Q('Time and Work',f'A pipe fills a tank in {a} hours. A leak empties the full tank in {lk} hours. If both work, how long to fill the empty tank?',fmt(1/rate)+' hours',[fmt(Fr(a+lk,2))+' hours',fmt(Fr(a*lk,a+lk))+' hours',fmt(1/rate+1)+' hours'],f'Net rate = 1/{a} − 1/{lk} = {fmt(rate)}. Time = {fmt(1/rate)} hours.','Medium')
@reg
def q_tw_wage(r):
    a,b=r.sample([6,8,10,12,15],2);w=r.choice([900,1200,1500,1800,2400]);sa=Fr(w)*Fr(1,a)/(Fr(1,a)+Fr(1,b))
    return Q('Time and Work',f'A can finish a job in {a} days and B in {b} days. They are paid ₹{w} together for the job. What is A’s share?',sa,[Fr(w,2),w-sa,Fr(w*a,a+b)],f'Shares are in the ratio of work done, 1/{a} : 1/{b} = {b} : {a}. A gets {b}/{a+b} of {w} = {fmt(sa)}.','Medium')
# ---------------- Ratio / avg / interest
@reg
def q_ratio_split(r):
    a,b,c=sorted(r.sample(range(2,9),3));k=r.choice([60,90,120,150,180,200]);tot=(a+b+c)*k
    return Q('Ratio and Proportion',f'₹{tot} is divided among {nm(r)}, {nm(r)} and {nm(r)} in the ratio {a}:{b}:{c}. What is the largest share?',c*k,[b*k,tot//c,(a+b)*k],f'One part = {tot}/{a+b+c} = {k}. Largest share = {c} × {k} = {c*k}.','Easy')
@reg
def q_ratio_change(r):
    a,b=r.choice([(3,5),(2,3),(4,7),(5,6),(3,4)]);x=r.choice([5,10,15]);k=r.choice([4,5,6,10])
    A,B=a*k,b*k;newA=A+x;newB=B+x;g=Fr(newA,newB)
    return Q('Ratio and Proportion',f'Two numbers are in the ratio {a}:{b}. When {x} is added to each, they become {newA} and {newB}. What is their sum before adding?',A+B,[newA+newB,A*B//k if False else (a+b)*k+x,(a+b)*(k+1)],f'Let the numbers be {a}k and {b}k. Then {a}k + {x} = {newA} gives k = {k}. The sum is {(a+b)*k}.','Medium')
@reg
def q_avg_replace(r):
    n=r.choice([5,6,8,10]);avg=r.randint(30,60);d=r.randint(2,6);old=r.randint(20,40);new=old+n*d
    return Q('Averages',f'The average age of {n} people is {avg}. When one person aged {old} is replaced, the average rises by {d}. What is the age of the new person?',new,[old+d,old+n,avg+d],f'Total rises by {n}×{d} = {n*d}. New age = {old} + {n*d} = {new}.','Medium')
@reg
def q_avg_w(r):
    n1,n2=r.sample([10,15,20,25,30,40],2);a1,a2=r.sample(range(40,90),2);ans=Fr(n1*a1+n2*a2,n1+n2)
    return Q('Averages',f'In section A, {n1} students average {a1} marks. In section B, {n2} students average {a2}. What is the average of all students?',ans,[Fr(a1+a2,2),Fr(n1*a1+n2*a2,n1+n2)+1,Fr(n1*a2+n2*a1,n1+n2)],f'Total marks = {n1*a1}+{n2*a2} = {n1*a1+n2*a2}. Average = {fmt(ans)}.','Medium')
@reg
def q_ci_si(r):
    P=r.choice([4000,5000,8000,10000,20000]);R=r.choice([5,10,20]);diff=Fr(P*R*R,10000)
    return Q('Simple and Compound Interest',f'What is the difference between compound interest and simple interest on ₹{P} for 2 years at {R}% per annum?',diff,[Fr(P*R,100),diff*2,Fr(P*R,100)*2-diff],f'For 2 years, CI − SI = P × (R/100)² = {P} × {R*R}/10000 = {fmt(diff)}.','Medium')
@reg
def q_ci_amt(r):
    P=r.choice([8000,10000,16000,20000]);R=r.choice([5,10,20,25]);n=r.choice([2,3]);A=Fr(P)*Fr(100+R,100)**n
    return Q('Simple and Compound Interest',f'₹{P} is invested at {R}% compound interest per annum. What will be the amount after {n} years?',A,[P*(100+R*n)//100,A-P,A+P//10],f'A = P(1+R/100)^n = {P} × ({100+R}/100)^{n} = {fmt(A)}.','Medium')
# ---------------- Probability, P&C, mensuration
@reg
def q_dice(r):
    s=r.randint(4,10);fav=sum(1 for a in range(1,7) for b in range(1,7) if a+b==s)
    return Q('Probability',f'Two fair dice are thrown. What is the probability that the sum is {s}?',Fr(fav,36),[Fr(fav+1,36),Fr(fav,12),Fr(1,s)],f'There are {fav} favourable outcomes out of 36, so {fmt(Fr(fav,36))}.','Easy')
@reg
def q_balls(r):
    R,B=r.randint(3,7),r.randint(3,7);p=Fr(R,R+B)*Fr(R-1,R+B-1)
    return Q('Probability',f'A bag has {R} red and {B} blue balls. Two balls are drawn one after another without replacement. What is the probability that both are red?',p,[Fr(R,R+B)**2,Fr(R*(R-1),(R+B)*(R+B)),Fr(R,R+B)+Fr(R-1,R+B-1)],f'P = {R}/{R+B} × {R-1}/{R+B-1} = {fmt(p)}.','Medium')
@reg
def q_cards(r):
    pick=choice=r.choice([('a king',4),('a heart',13),('a face card',12),('a red card',26)]);return Q('Probability',f'One card is drawn from a well-shuffled pack of 52 cards. What is the probability of getting {pick[0]}?',Fr(pick[1],52),[Fr(pick[1],51),Fr(pick[1]+1,52),Fr(pick[1],13)],f'There are {pick[1]} such cards out of 52: {fmt(Fr(pick[1],52))}.','Easy')
@reg
def q_letters(r):
    w=r.choice(['LEVEL','SUCCESS','BANANA','APPLE','TOMATO','MISSISSIPPI'][:5]);from collections import Counter
    c=Counter(w);ans=math.factorial(len(w))
    for v in c.values():ans//=math.factorial(v)
    s=set(''.join(p) for p in itertools.permutations(w)) if len(w)<=7 else None
    if s is not None:assert len(s)==ans
    return Q('Permutation and Combination',f'How many distinct arrangements can be made from the letters of the word {w}?',ans,[math.factorial(len(w)),ans*2,ans+len(w)],f'{len(w)}! divided by the factorial of each repeated letter count = {ans}.','Medium')
@reg
def q_committee(r):
    m,w=r.randint(5,8),r.randint(4,6);a,b=r.choice([(2,2),(3,2),(2,3),(3,1)]);ans=math.comb(m,a)*math.comb(w,b)
    return Q('Permutation and Combination',f'A committee of {a+b} is chosen from {m} men and {w} women with exactly {a} men. In how many ways?',ans,[math.comb(m+w,a+b),math.comb(m,a)+math.comb(w,b),math.perm(m,a)*math.comb(w,b)],f'C({m},{a}) × C({w},{b}) = {math.comb(m,a)} × {math.comb(w,b)} = {ans}.','Medium')
@reg
def q_circular(r):
    n=r.randint(5,8);return Q('Permutation and Combination',f'In how many ways can {n} people sit around a circular table?',math.factorial(n-1),[math.factorial(n),math.factorial(n-2),math.factorial(n-1)//2],f'Circular arrangements = (n−1)! = {n-1}! = {math.factorial(n-1)}.','Easy')
@reg
def q_cyl(r):
    rr=r.choice([7,14,21]);h=r.choice([5,10,15,20]);v=Fr(22,7)*rr*rr*h
    return Q('Mensuration',f'Find the volume of a cylinder of radius {rr} cm and height {h} cm (use π = 22/7).',fmt(v)+' cm³',[fmt(Fr(22,7)*rr*h)+' cm³',fmt(v/3)+' cm³',fmt(2*Fr(22,7)*rr*(rr+h))+' cm³'],f'V = πr²h = 22/7 × {rr}² × {h} = {fmt(v)} cm³.','Easy')
@reg
def q_melt(r):
    R=r.choice([3,6,9]);k=r.choice([1,2,3]);n=Fr(R**3,(k)**3) if False else None
    r2=R//3 if R%3==0 else 1;cnt=Fr(R**3,r2**3)
    return Q('Mensuration',f'A metal sphere of radius {R} cm is melted and recast into small spheres of radius {r2} cm. How many small spheres are made?',cnt,[R//r2,(R//r2)**2,cnt+r2],f'Spheres = (R/r)³ = ({R}/{r2})³ = {fmt(cnt)}.','Medium')
@reg
def q_tri(r):
    t=r.choice([(3,4,5),(5,12,13),(8,15,17),(7,24,25),(9,40,41)]);k=r.choice([1,2,3]);a,b,c=[x*k for x in t];s=Fr(a+b+c,2);area=(s*(s-a)*(s-b)*(s-c))**Fr(1,2) if False else Fr(a*b,2)
    import math as m;hs=m.sqrt(float(s*(s-a)*(s-b)*(s-c)));assert abs(hs-float(area))<1e-6
    return Q('Mensuration',f'The sides of a triangle are {a} cm, {b} cm and {c} cm. What is its area?',fmt(area)+' cm²',[fmt(a*b)+' cm²',fmt(Fr(a*b*c,6))+' cm²',fmt(area+k)+' cm²'],f'{a}² + {b}² = {c}², so it is a right triangle. Area = ½ × {a} × {b} = {fmt(area)}.','Medium')
# ---------------- Mixtures / ages / simplification
@reg
def q_allig(r):
    c1,c2=r.sample([20,30,40,50,60,70,80],2);c1,c2=min(c1,c2),max(c1,c2);m=r.randint(c1+5,c2-5);
    if (m-c1)%5:m=c1+((m-c1)//5+1)*5
    if m>=c2:return q_allig(r)
    a=Fr(c2-m,m-c1)
    return Q('Mixtures and Alligation',f'In what ratio should milk costing ₹{c1} per litre be mixed with milk costing ₹{c2} per litre to get a mixture worth ₹{m} per litre?',f'{(c2-m)//math.gcd(c2-m,m-c1)}:{(m-c1)//math.gcd(c2-m,m-c1)}',[f'{(m-c1)//math.gcd(c2-m,m-c1)}:{(c2-m)//math.gcd(c2-m,m-c1)}',f'{c2-c1}:{m}',f'{m}:{c1}'],f'Alligation: cheaper : dearer = ({c2}−{m}) : ({m}−{c1}) = {c2-m} : {m-c1}.','Medium')
@reg
def q_replace(r):
    V=r.choice([40,60,80,100,120]);x=r.choice([10,20,30]);n=r.choice([2,3]);left=Fr(V)*(1-Fr(x,V))**n
    if x>=V:return q_replace(r)
    return Q('Mixtures and Alligation',f'A vessel holds {V} litres of pure milk. {x} litres are removed and replaced with water; this is done {n} times in total. How much milk is left?',fmt(left)+' litres',[fmt(V-x*n)+' litres',fmt(left+x)+' litres',fmt(Fr(V)*(1-Fr(x,V)))+' litres'],f'Milk left = V(1 − x/V)^n = {V} × ({V-x}/{V})^{n} = {fmt(left)} litres.','Hard')
@reg
def q_age(r):
    a=r.randint(20,35);b=a-r.randint(5,12);n=r.randint(4,10);ratio=Fr(a+n,b+n)
    return Q('Ages',f'{nm(r)} is {a} years old and {nm(r)} is {b} years old. What will be the ratio of their ages after {n} years?',f'{ratio.numerator}:{ratio.denominator}',[f'{Fr(a,b).numerator}:{Fr(a,b).denominator}',f'{a+n}:{b}',f'{a}:{b+n}'],f'After {n} years the ages are {a+n} and {b+n}, ratio {ratio.numerator}:{ratio.denominator}.','Easy')
@reg
def q_age2(r):
    ch=r.randint(6,14);fa=ch*r.choice([3,4,5]);n=r.randint(4,12);tot=fa+n+ch+n
    k=r.choice([2,3]);
    # father is k times son after y years: y=(fa-k*ch)/(k-1)
    y=Fr(fa-k*ch,k-1)
    if y<=0 or y.denominator!=1:return q_age2(r)
    return Q('Ages',f'A father is {fa} years old and his son is {ch}. After how many years will the father be exactly {k} times as old as the son?',int(y),[fa-ch,int(y)+k,fa//ch],f'Let it be y years. {fa}+y = {k}({ch}+y) gives y = {int(y)}.','Medium')
@reg
def q_simpl(r):
    a,b,c=r.randint(12,48),r.randint(3,9),r.randint(5,20);d=r.randint(2,6)
    e=a*b-c*d;return Q('Simplification',f'Simplify: {a} × {b} − {c} × {d}',e,[(a*b-c)*d,a*(b-c)*d if False else a*b-c+d,e+10],f'By BODMAS: {a*b} − {c*d} = {e}.','Easy')
@reg
def q_simpl2(r):
    a=r.choice([53,67,73,86,94,58,62]);b=100-a if r.random()<.5 else 100-a+0;b=100-a
    ans=a*a-b*b;return Q('Simplification',f'Find the value of {a}² − {b}².',ans,[a*a+b*b,(a-b)*(a-b),ans+100],f'a² − b² = (a+b)(a−b) = {a+b} × {a-b} = {ans}.','Medium')
def make(name,r):
    f=G[name]
    for _ in range(50):
        try:return f(r)
        except AssertionError:continue
    raise RuntimeError(name)
