from build_coding import Q,run_all
import itertools
from collections import deque
# ---- Sample Q1: Minimum swaps to make binary string alternating
def ref(s):
    n=len(s);best=None
    for start in '01':
        mism=sum(1 for i,c in enumerate(s) if c!=str((int(start)+i)%2))
        if mism%2==0:
            v=mism//2;best=v if best is None else min(best,v)
    # swaps between any two positions: need equal count of 0s/1s to target
    out=[]
    for start in (0,1):
        t=''.join(str((start+i)%2) for i in range(n))
        if sorted(t)!=sorted(s):continue
        out.append(sum(1 for a,b in zip(s,t) if a!=b)//2)
    return min(out) if out else -1
def brute(s):
    n=len(s);goal={'01'*n,'10'*n};goal={''.join(str((st+i)%2) for i in range(n)) for st in (0,1)}
    d={s:0};dq=deque([s])
    while dq:
        u=dq.popleft()
        if u in goal:return d[u]
        for i in range(n):
            for j in range(i+1,n):
                if u[i]!=u[j]:
                    l=list(u);l[i],l[j]=l[j],l[i];v=''.join(l)
                    if v not in d:d[v]=d[u]+1;dq.append(v)
    return -1
Q.append(dict(name='Alternating Binary String – Minimum Swaps',tags='Advanced Coding,Strings,Greedy,Counting,Algorithms,TCS Coding,Programming',
 statement=['You are given a binary string <b>S</b> of length N. In one move you may pick <b>any two positions</b> (not necessarily adjacent) and swap their characters.','Find the <b>minimum number of swaps</b> needed to make S <b>alternating</b>, meaning no two neighbouring characters are equal (for example 0101 or 10101). If it is impossible, print -1.'],
 input=['The first line contains an integer N, the length of the string.','The second line contains the binary string S.'],output='Print a single integer: the minimum number of swaps, or -1 if it cannot be done.',
 constraints=['1 ≤ N ≤ 100000','S contains only the characters 0 and 1'],
 samples=[('4\n1100','1','Swap the characters at positions 2 and 3 to get 1010, which is alternating. One swap is enough.'),('3\n111','-1','Three 1s can never form an alternating string of length 3, so the answer is -1.')],
 gen=lambda r,small:(lambda n:''.join(r.choice('01') for _ in range(n)))(r.randint(1,8) if small else r.randint(1000,100000)),
 parse=lambda a:a.split('\n')[1],fmt=lambda s:f"{len(s)}\n{s}",ref=ref,brute=brute,
 edge=['0','1','01','10','00','0011','1010','1'*5+'0'*5],actual=False))
if __name__=='__main__':run_all()
