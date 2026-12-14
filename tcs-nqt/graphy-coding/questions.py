from build_coding import Q,run_all
from decimal import Decimal
from collections import defaultdict
def ref(tx):
    g=defaultdict(list)
    for i,(s,r,a,t) in enumerate(tx):g[(s,r,Decimal(a))].append((t,i))
    bad=set()
    for v in g.values():
        v.sort()
        for (t1,i1),(t2,i2) in zip(v,v[1:]):
            if t2-t1<=60:bad.add(i1);bad.add(i2)
    return '\n'.join(' '.join(map(str,tx[i])) for i in sorted(bad)) or 'None'
def brute(tx):
    bad=[i for i in range(len(tx)) if any(j!=i and tx[i][:2]==tx[j][:2] and Decimal(tx[i][2])==Decimal(tx[j][2]) and abs(tx[i][3]-tx[j][3])<=60 for j in range(len(tx)))]
    return '\n'.join(' '.join(map(str,tx[i])) for i in bad) or 'None'
def parse(a):
    L=a.strip().split('\n');n=int(L[0]);o=[]
    for l in L[1:n+1]:
        s,r,am,t=l.split();o.append((s,r,am,int(t)))
    return o
def gen(rnd,small):
    n=rnd.randint(1,9) if small else rnd.randint(2500,3000)
    names=['ANU','JON','RAM','SAM'] if small else [f'U{i}' for i in range(6)]
    amts=['100.00','200.50','300.00'] if small else ['10.00','10.50','99.99']
    span=150 if small else 100000
    return [(rnd.choice(names),rnd.choice(names),rnd.choice(amts),rnd.randint(0,span)) for _ in range(n)]
fmt=lambda tx:str(len(tx))+'\n'+'\n'.join(' '.join(map(str,x)) for x in tx)
Q.append(dict(name='Fraud Transaction Detection',
 tags='Advanced Coding,Hashing,Sorting,Strings,Simulation,Banking,TCS Coding,Programming',actual=True,
 statement=['You are given <b>N bank transactions</b>. Each transaction has four values: <b>Sender</b>, <b>Receiver</b>, <b>Amount</b> and <b>Timestamp</b> (in seconds).',
  'A transaction is considered <b>fraud</b> if there is <b>another</b> transaction such that:',
  '<ul><li>Sender, Receiver and Amount are the <b>same</b> in both, and</li><li>the <b>difference between their timestamps is ≤ 60 seconds</b>.</li></ul>',
  'Find and print all such <b>fraud transactions</b>. Both transactions of a matching pair are fraud. Print them in the same order in which they were given in the input, each exactly as it appeared. If there is no fraud transaction, print <b>None</b>.'],
 input=['The first line contains an integer N, the number of transactions.','Each of the next N lines contains: <b>Sender Receiver Amount Timestamp</b>, separated by single spaces.','Sender and Receiver are uppercase words, Amount has exactly two decimal places, Timestamp is an integer.'],
 output='Print every fraud transaction on its own line, in input order, in the format <b>Sender Receiver Amount Timestamp</b>. If there are none, print <b>None</b>.',
 constraints=['1 ≤ N ≤ 100000','1 ≤ length of Sender, Receiver ≤ 10 (uppercase letters or digits)','0.00 ≤ Amount ≤ 1000000.00 (exactly two decimal places)','0 ≤ Timestamp ≤ 1000000000','Transactions may not be sorted by timestamp. Two transactions can have the same timestamp.'],
 samples=[('5\nANU JON 200.50 1000\nANU JON 200.50 1050\nRAM SAM 300.00 2000\nANU JON 200.50 2000\nRAM SAM 300.00 2050',
  'ANU JON 200.50 1000\nANU JON 200.50 1050\nRAM SAM 300.00 2000\nRAM SAM 300.00 2050',
  'Transactions 1 and 2 (ANU → JON, 200.50) are 50 seconds apart, so both are fraud. Transactions 3 and 5 (RAM → SAM, 300.00) are 50 seconds apart, so both are fraud. Transaction 4 matches the same sender, receiver and amount as 1 and 2, but its timestamp 2000 is 950 seconds away, so it is not fraud.'),
  ('3\nANU JON 100.00 500\nANU JON 100.00 561\nANU JON 150.00 520','None','The first two are 61 seconds apart (more than 60), and the third has a different amount, so no transaction is fraud.')],
 gen=gen,parse=parse,fmt=fmt,ref=ref,brute=brute,
 edge=[[('A','B','1.00',5)],[('A','B','1.00',0),('A','B','1.00',60)],[('A','B','1.00',0),('A','B','1.00',61)],[('A','B','1.00',100),('A','B','1.00',100),('C','D','2.00',1)],[('A','B','1.00',50),('X','Y','5.00',9),('A','B','1.00',0),('A','B','1.00',110)],[('A','B','1.00',0),('B','A','1.00',10)]],nbig=4,nsmall=8))

# ---------------- Q2 Gym membership
PL={3:5000,6:7000,9:12000,12:15000}
def gref(m):
    INF=10**18;dp=[INF]*(m+1);dp[0]=0
    for i in range(1,m+1):
        for d,c in PL.items():
            if i>=d and dp[i-d]+c<dp[i]:dp[i]=dp[i-d]+c
    return dp[m] if dp[m]<INF else 'Error'
def gbrute(m):
    from functools import lru_cache
    @lru_cache(None)
    def f(r):
        if r==0:return 0
        b=None
        for d,c in PL.items():
            if r>=d:
                x=f(r-d)
                if x is not None and (b is None or x+c<b):b=x+c
        return b
    v=f(m);return 'Error' if v is None else v
Q.append(dict(name='Gym Membership – Minimum Total Cost',
 tags='Advanced Coding,Dynamic Programming,Coin Change,Unbounded Knapsack,Algorithms,TCS Coding,Programming',actual=True,
 statement=['A gym offers the following membership plans:','<table border="1" cellpadding="6" cellspacing="0"><tr><th>Duration (months)</th><th>Cost (₹)</th></tr><tr><td>3</td><td>5000</td></tr><tr><td>6</td><td>7000</td></tr><tr><td>9</td><td>12000</td></tr><tr><td>12</td><td>15000</td></tr></table>',
  'Given an input <b>number of months</b>, print the <b>total cost</b>. You may buy any plan any number of times, and the plan durations must add up to <b>exactly</b> the given number of months. Print the <b>minimum</b> total cost.','If the input <b>cannot be formed</b> using these plans, print <b>"Error"</b>.'],
 input=['A single integer M, the number of months.'],output='Print a single integer: the minimum total cost in ₹. If M cannot be formed using these plans, print <b>Error</b>.',
 constraints=['1 ≤ M ≤ 1000000'],
 samples=[('15','19000','15 = 6 + 6 + 3 costs 7000 + 7000 + 5000 = 19000. Other ways cost more: 12 + 3 = 20000, 9 + 6 = 19000 (tie), 3 × 5 = 25000.'),
  ('12','14000','Buying the 12-month plan costs 15000, but two 6-month plans (6 + 6) cost only 14000. The minimum is 14000.'),
  ('7','Error','Every plan is a multiple of 3 months, so 7 months can never be formed.')],
 gen=lambda r,small:r.randint(1,45) if small else r.randint(900000,1000000),
 parse=lambda a:int(a.strip()),fmt=lambda m:str(m),ref=gref,brute=gbrute,
 edge=[1,2,3,4,6,9,12,18,21,27,1000000,999999,999996,999993],nbig=3,nsmall=8))

# ---------------- Q3 Sort pairs
def sref(p):return ', '.join(f'{a} {b}' for a,b in sorted(p))
def sbrute(p):
    p=list(p)
    for i in range(len(p)):
        for j in range(len(p)-1-i):
            x,y=p[j],p[j+1]
            if x[0]>y[0] or (x[0]==y[0] and x[1]>y[1]):p[j],p[j+1]=y,x
    return ', '.join(f'{a} {b}' for a,b in p)
def sparse(a):
    L=a.strip().split('\n');return [tuple(map(int,c.split())) for c in L[1].split(',')]
def sgen(r,small):
    n=r.randint(1,8) if small else r.randint(2500,3000)
    lo,hi=(-4,4) if small else (-10**9,10**9)
    if not small:return [(r.choice([r.randint(lo,hi),r.randint(-50,50)]),r.randint(lo,hi)) for _ in range(n)]
    return [(r.randint(lo,hi),r.randint(lo,hi)) for _ in range(n)]
Q.append(dict(name='Sort the Pairs',
 tags='Advanced Coding,Sorting,Pairs,Custom Comparator,Arrays,TCS Coding,Programming',actual=True,
 statement=['You are given <b>N pairs</b> of integers. Sort them as follows:','<ul><li>By the <b>first element</b> of the pair, in <b>ascending</b> order.</li><li>If the first elements are equal, sort by the <b>second element</b>, in <b>ascending</b> order.</li></ul>','Print the sorted pairs. Pairs that are exactly equal are all kept (nothing is removed).'],
 input=['The first line contains an integer N, the number of pairs.','The second line contains the N pairs separated by a comma and a space. Each pair is written as two integers separated by a space, for example: 3 6, 2 4, 7 8'],
 output='Print the sorted pairs on a single line, in the same style as the input: each pair as two integers separated by a space, and the pairs separated by a comma and a space.',
 constraints=['1 ≤ N ≤ 100000','−1000000000 ≤ each integer ≤ 1000000000','Pairs may repeat. First elements may repeat.'],
 samples=[('3\n3 6, 2 4, 7 8','2 4, 3 6, 7 8','The first elements are 3, 2 and 7. In ascending order they are 2, 3, 7, so the pairs are 2 4, 3 6, 7 8.'),
  ('5\n5 2, 1 9, 5 -3, 1 4, 5 2','1 4, 1 9, 5 -3, 5 2, 5 2','The pairs with first element 1 come first, ordered by second element: 1 4 then 1 9. The pairs with first element 5 follow, ordered by second element: -3, 2, 2. The repeated pair 5 2 is kept twice.')],
 gen=sgen,parse=sparse,fmt=lambda p:f"{len(p)}\n"+', '.join(f'{a} {b}' for a,b in p),ref=sref,brute=sbrute,
 edge=[[(1,1)],[(0,0),(0,0)],[(2,1),(1,2)],[(-5,3),(-5,-3),(-6,0)],[(10**9,-10**9),(-10**9,10**9),(10**9,10**9)],[(3,3),(3,2),(3,1),(3,0)]],nbig=4,nsmall=8))
if __name__=='__main__':run_all()
