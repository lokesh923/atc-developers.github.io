from fw import *
import io,contextlib,signal
class TO(Exception):pass
def _h(*a):raise TO()
signal.signal(signal.SIGALRM,_h)
C={}
def reg(f):C[f.__name__[2:]]=f;return f
def run(code):
    buf=io.StringIO()
    signal.setitimer(signal.ITIMER_REAL,0.5)
    try:
        with contextlib.redirect_stdout(buf):exec(code,{})
    finally:signal.setitimer(signal.ITIMER_REAL,0)
    return buf.getvalue().strip()
def mk(r,topic,intro,code,muts,expl,diff='Medium'):
    ans=run(code);wr=[]
    for m in muts:
        try:o=run(m)
        except BaseException:continue
        if o!=ans and o not in wr and o!='':wr.append(o)
    k=1
    while len(wr)<3:
        for c in (str(int(ans)+k) if ans.lstrip('-').isdigit() else ans+'x'*k,):
            if c!=ans and c not in wr:wr.append(c)
        k+=1
    return Q(topic,f'{intro}\n\n{code}',ans,wr[:3],expl.replace('{ans}',ans),diff)
@reg
def q_kadane(r):
    a=[r.randint(-6,9) for _ in range(r.randint(6,8))]
    code=f"a = {a}\nbest = cur = a[0]\nfor x in a[1:]:\n    cur = max(x, cur + x)\n    best = max(best, cur)\nprint(best)"
    muts=[code.replace('max(x, cur + x)','cur + x'),code.replace('best = cur = a[0]','best = cur = 0'),code.replace('max(best, cur)','cur'),code.replace('cur + x)','x)')]
    return mk(r,'Arrays','What does this program print?',code,muts,'The code finds the maximum subarray sum (Kadane). Running it gives {ans}.','Medium')
@reg
def q_pairs(r):
    a=[r.randint(1,9) for _ in range(r.randint(6,8))];t=r.randint(8,14)
    code=f"a = {a}\nt = {t}\nc = 0\nfor i in range(len(a)):\n    for j in range(i + 1, len(a)):\n        if a[i] + a[j] == t:\n            c += 1\nprint(c)"
    muts=[code.replace('i + 1','i'),code.replace('== t','>= t'),code.replace('range(i + 1, len(a))','range(len(a))'),code.replace('c += 1','c += 2')]
    return mk(r,'Arrays','What is the output of the following code?',code,muts,'The code counts index pairs i < j whose sum is {t}. Output: {ans}.'.replace('{t}',str(t)),'Easy')
@reg
def q_str_rle(r):
    s=''.join(r.choice('aab') for _ in range(r.randint(7,10)))
    code=f"s = '{s}'\nout = ''\ni = 0\nwhile i < len(s):\n    j = i\n    while j < len(s) and s[j] == s[i]:\n        j += 1\n    out += s[i] + str(j - i)\n    i = j\nprint(out)"
    muts=[code.replace('str(j - i)','str(j - i + 1)'),code.replace('i = j','i += 1'),code.replace('out += s[i] + str(j - i)','out += str(j - i) + s[i]'),code.replace("while j < len(s) and s[j] == s[i]","while j < len(s) - 1 and s[j] == s[i]")]
    return mk(r,'Strings','What does this program print?',code,muts,'It compresses consecutive equal characters (run-length encoding). Output: {ans}.','Medium')
@reg
def q_vowel(r):
    w=r.choice(['education','algorithm','beautiful','programming','sequence','encyclopedia'])
    code=f"s = '{w}'\nc = 0\nfor ch in s:\n    if ch in 'aeiou':\n        c += 1\nprint(c)"
    muts=[code.replace("'aeiou'","'aeio'"),code.replace('c += 1','c += 2'),code.replace('c = 0','c = 1'),code.replace("ch in","ch not in")]
    return mk(r,'Strings','What is the output of the following code?',code,muts,'It counts the vowels in the word. Output: {ans}.','Easy')
@reg
def q_rec(r):
    n=r.randint(5,9);k=r.choice(['fib','pow','dsum'])
    if k=='fib':code=f"def f(n):\n    if n <= 1:\n        return n\n    return f(n - 1) + f(n - 2)\nprint(f({n}))";muts=[code.replace('n <= 1','n <= 0'),code.replace('f(n - 2)','f(n - 1)'),code.replace('return n','return 1')]
    elif k=='pow':b=r.randint(2,4);code=f"def p(b, e):\n    if e == 0:\n        return 1\n    return b * p(b, e - 1)\nprint(p({b}, {n}))";muts=[code.replace('return 1','return 0'),code.replace('e - 1','e - 2') if False else code.replace('b * p','b + p'),code.replace('e == 0','e == 1')]
    else:v=r.randint(1000,99999);code=f"def d(n):\n    if n == 0:\n        return 0\n    return n % 10 + d(n // 10)\nprint(d({v}))";muts=[code.replace('n % 10','n % 100'),code.replace('return 0','return 1'),code.replace('n // 10','n // 100')]
    return mk(r,'Recursion','What does this program print?',code,muts,'Trace the recursion to the base case and add the results back. Output: {ans}.','Medium')
@reg
def q_stack(r):
    a=[r.randint(1,9) for _ in range(r.randint(5,7))]
    code=f"a = {a}\nres = [-1] * len(a)\nst = []\nfor i in range(len(a)):\n    while st and a[st[-1]] < a[i]:\n        res[st.pop()] = a[i]\n    st.append(i)\nprint(*res)"
    muts=[code.replace('<','<='),code.replace('res[st.pop()] = a[i]','res[st.pop()] = i'),code.replace('[-1]','[0]'),code.replace('a[st[-1]] < a[i]','a[st[-1]] > a[i]')]
    return mk(r,'Stacks','What does this program print?',code,muts,'It prints, for each element, the next greater element to its right (or -1). Output: {ans}.','Hard')
@reg
def q_dp(r):
    n=r.randint(5,10);code=f"n = {n}\nf = [0] * (n + 1)\nf[0] = 1\nfor i in range(1, n + 1):\n    f[i] += f[i - 1]\n    if i >= 2:\n        f[i] += f[i - 2]\nprint(f[n])"
    muts=[code.replace('f[0] = 1','f[0] = 0'),code.replace('i >= 2','i >= 3'),code.replace('f[i - 2]','f[i - 1]'),code.replace('f[n])','f[n - 1])')]
    return mk(r,'Dynamic Programming','What is the output of the following code?',code,muts,'This counts ways to climb {0} stairs taking 1 or 2 steps at a time. Output: {ans}.'.replace('{0}',str(n)),'Medium')
@reg
def q_coin(r):
    cs=sorted(r.sample([1,2,3,4,5,6,7],3));amt=r.randint(8,15)
    code=f"coins = {cs}\namt = {amt}\nINF = 10**9\ndp = [0] + [INF] * amt\nfor a in range(1, amt + 1):\n    for c in coins:\n        if c <= a:\n            dp[a] = min(dp[a], dp[a - c] + 1)\nprint(dp[amt])"
    muts=[code.replace('+ 1)','+ 2)'),code.replace('dp[a - c] + 1','dp[a - c]'),code.replace('min(','max(').replace('INF] * amt','0] * amt'),code.replace('c <= a','c < a')]
    return mk(r,'Dynamic Programming','What does this program print?',code,muts,'It finds the minimum number of coins needed for the amount. Output: {ans}.','Hard')
@reg
def q_bfs(r):
    R,Cc=4,5;g=[[1 if r.random()<.28 else 0 for _ in range(Cc)] for _ in range(R)];g[0][0]=g[R-1][Cc-1]=0
    code="from collections import deque\ng = "+str(g)+"\nR, C = 4, 5\nd = [[-1] * C for _ in range(R)]\nd[0][0] = 0\nq = deque([(0, 0)])\nwhile q:\n    x, y = q.popleft()\n    for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):\n        nx, ny = x + dx, y + dy\n        if 0 <= nx < R and 0 <= ny < C and g[nx][ny] == 0 and d[nx][ny] == -1:\n            d[nx][ny] = d[x][y] + 1\n            q.append((nx, ny))\nprint(d[R - 1][C - 1])"
    muts=[code.replace('d[x][y] + 1','d[x][y] + 2'),code.replace('g[nx][ny] == 0','g[nx][ny] == 1'),code.replace('((1,0),(-1,0),(0,1),(0,-1))','((1,0),(0,1))'),code.replace('R - 1][C - 1]','R - 1][C - 2]')]
    return mk(r,'Grids and BFS','The grid has 1 = wall and 0 = open cell. What does this program print? (-1 means unreachable.)',code,muts,'BFS from the top-left cell gives the shortest number of steps to the bottom-right cell. Output: {ans}.','Hard')
@reg
def q_bsearch(r):
    a=sorted(r.sample(range(1,40),r.randint(7,9)));t=r.choice(a)+r.choice([0,1,-1])
    code=f"a = {a}\nt = {t}\nlo, hi = 0, len(a)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if a[mid] < t:\n        lo = mid + 1\n    else:\n        hi = mid\nprint(lo)"
    muts=[code.replace('a[mid] < t','a[mid] <= t'),code.replace('lo = mid + 1','lo = mid'),code.replace('hi = mid','hi = mid - 1'),code.replace('len(a)\n','len(a) - 1\n',1)]
    return mk(r,'Binary Search','What does this program print?',code,muts,'It is a lower-bound search: it prints the first index whose value is not less than {t}. Output: {ans}.'.replace('{t}',str(t)),'Hard')
@reg
def q_bits(r):
    k=r.choice(['pop','xor','pow'])
    if k=='pop':n=r.randint(20,500);code=f"n = {n}\nc = 0\nwhile n:\n    n &= n - 1\n    c += 1\nprint(c)";muts=[code.replace('n &= n - 1','n //= 2'),code.replace('c += 1','c += 2'),code.replace('n &= n - 1','n -= 1')]
    elif k=='xor':a=[r.randint(1,9) for _ in range(5)];a=a+a[:2];code=f"a = {a}\nx = 0\nfor v in a:\n    x ^= v\nprint(x)";muts=[code.replace('x ^= v','x |= v'),code.replace('x ^= v','x += v'),code.replace('x ^= v','x &= v')]
    else:n=r.randint(1,200);code=f"n = {n}\nprint(n & (n - 1) == 0)";muts=[code.replace('== 0','!= 0'),code.replace('n & (n - 1)','n | (n - 1)'),code.replace('(n - 1)','(n + 1)')]
    return mk(r,'Bit Manipulation','What does this program print?',code,muts,'Trace the bit operations step by step. Output: {ans}.','Medium')
@reg
def q_loops(r):
    n=r.randint(4,7);code=f"c = 0\nfor i in range({n}):\n    for j in range(i, {n}):\n        if (i + j) % 2 == 0:\n            c += 1\nprint(c)"
    muts=[code.replace('range(i, ','range(0, '),code.replace('% 2 == 0','% 2 == 1'),code.replace('range(i, ','range(i + 1, '),code.replace('c += 1','c += 2')]
    return mk(r,'Loops and Complexity','What is the output of the following code?',code,muts,'Count the pairs (i, j) with i ≤ j and even sum. Output: {ans}.','Medium')
@reg
def q_bubble(r):
    a=r.sample(range(1,10),6);code=f"a = {a}\nsw = 0\nfor i in range(len(a)):\n    for j in range(len(a) - 1 - i):\n        if a[j] > a[j + 1]:\n            a[j], a[j + 1] = a[j + 1], a[j]\n            sw += 1\nprint(sw)"
    muts=[code.replace('a[j] > a[j + 1]','a[j] >= a[j + 1]').replace('sw += 1','sw += 2'),code.replace('sw += 1','sw += 2'),code.replace('len(a) - 1 - i','len(a) - 2 - i'),code.replace('>','<',1)]
    return mk(r,'Sorting','What does this program print?',code,muts,'The count of swaps in bubble sort equals the number of inversions. Output: {ans}.','Medium')
