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
    n=rnd.randint(1,9) if small else rnd.randint(15000,20000)
    names=['ANU','JON','RAM','SAM'] if small else [f'U{i}' for i in range(40)]
    amts=['100.00','200.50','300.00'] if small else [f'{x}.{y:02d}' for x in range(1,6) for y in (0,50)]
    span=150 if small else 3000000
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
if __name__=='__main__':run_all()
