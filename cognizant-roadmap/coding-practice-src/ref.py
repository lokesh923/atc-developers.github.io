"""Reference solutions + test generation for the coding practice platform.
Each entry: key (set/id), function name, signature, reference, generator, statement fixes.
Writes questions.json. Every printed example must match the reference (asserted)."""
import json, math, random, re, string, sys
from collections import Counter

Q = {}


def q(key, fn, params, ret, gen, fix=None, ex=None):
    def deco(f):
        Q[key] = dict(fn=fn, params=params, ret=ret, ref=f, gen=gen, fix=fix or {}, ex=ex)
        return f
    return deco


R = random.Random
lower = string.ascii_lowercase


def rs(r, n, al=lower): return "".join(r.choice(al) for _ in range(n))
def ra(r, n, lo, hi): return [r.randint(lo, hi) for _ in range(n)]


def isprime_factors(n):
    s = set(); d = 2
    while d * d <= n:
        while n % d == 0: s.add(d); n //= d
        d += 1
    if n > 1: s.add(n)
    return s

# ======================================================================= SET 1


@q("1C01", "treasureCollection", ["String"], "int",
   lambda r, c: ("".join(r.choice("TA") for _ in range(r.randint(1, 4) if c else r.randint(5, 25))).__add__("") ,))
def _(K):
    s = K.index("S") if "S" in K else -1
    if s < 0: return 0
    vis = Counter(); L, Rr = 0, len(K) - 1
    while L <= s <= Rr:
        for i in range(L, Rr + 1):
            if K[i] == "T": vis[i] += 1
        L += 2; Rr -= 2
    return sum(1 for v in vis.values() if v >= 3)


def g_treasure(r, c):
    n = r.randint(1, 5) if c else r.randint(6, 25)
    t = [r.choice("TA") for _ in range(n)]
    t[r.randrange(n)] = "S"
    return ("".join(t),)


Q["1C01"]["gen"] = g_treasure

SIDES = {"S": 4, "T": 3, "H": 6, "P": 5}


@q("1C02", "laceRolls", ["int", "String[]", "int[]", "int"], "int",
   lambda r, c: (lambda n: (n, [r.choice("STHP") for _ in range(n)], ra(r, n, 1, 40), r.choice([50, 100, 120, 200])))(r.randint(1, 2) if c else r.randint(3, 8)))
def _(N, F, S, L):
    tot = sum(SIDES[f] * s for f, s in zip(F, S))
    return -(-tot // L)


@q("1C03", "mirrorRipple", ["int", "int[]"], "int[]",
   lambda r, c: (lambda n: (n, ra(r, n, 1, 20)))(r.randint(1, 2) if c else r.randint(3, 7)),
   fix={"ex_extra": True})
def _(N, A):
    M = N - 1; B = [0] * (2 * N - 1)
    s = sorted(A); B[M] = s[(N - 1) // 2]
    for i in range(1, N):
        rp = A[i] + abs(A[i] - A[N - i - 1]); B[M - i] = rp; B[M + i] = rp
    return B


@q("1C04", "gymSchedules", ["int"] * 6, "int",
   lambda r, c: (r.randint(1, 6), r.randint(1, 10), r.randint(1, 6), r.randint(1, 10), r.randint(1, 6), r.randint(1, 10)))
def _(X, A0, Y, B0, Z, C0):
    d = max(A0, B0, C0)
    while d <= 100000:
        if (d - A0) % X == 0 and (d - B0) % Y == 0 and (d - C0) % Z == 0: return d
        d += 1
    return -1


@q("1C05", "oddEvenDigits", ["int"], "int[]", lambda r, c: (r.randint(1, 99) if c else r.randint(1000, 99999999),))
def _(N):
    d = str(N); odd = [int(x) for x in d[0::2]]; even = [int(x) for x in d[1::2] if x != "0"]
    p = 1
    for e in even: p *= e
    res = sorted({x for x in odd if x != 0 and p % x == 0})
    return res or [0]


@q("1C06", "allGreen", ["int", "int", "int[][]"], "int",
   lambda r, c: (lambda n, t: (n, t, [[1 if r.random() < 0.8 else 0 for _ in range(t)] for _ in range(n)]))(*( (1, r.randint(1, 3)) if c else (r.randint(2, 4), r.randint(3, 7)))),
   fix={"note": "Time moments are numbered from 1. Return -1 if no such moment exists."})
def _(N, T, A):
    for t in range(T):
        if all(A[i][t] == 1 for i in range(N)): return t + 1
    return -1


@q("1C07", "electionResult", ["int", "String[]", "int[]"], "String",
   lambda r, c: (lambda n: (n, [r.choice("ABCD") for _ in range(n)], ra(r, n, 1, 60)))(r.randint(1, 2) if c else r.randint(3, 8)))
def _(n, P, V):
    tot = {}
    for p, v in zip(P, V): tot[p] = tot.get(p, 0) + v
    best = None
    for p in P:
        if best is None or tot[p] > tot[best]: best = p
    return f"{best} {tot[best]}"


@q("1C08", "upgradeString", ["String"], "String", lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(5, 14)),))
def _(S):
    return "".join(max(ch, chr(219 - ord(ch))) for ch in S)


@q("1C09", "neutralize", ["int", "int[]"], "int[]",
   lambda r, c: (lambda n: (n, ra(r, n, 1, 9)))(r.randint(1, 2) if c else r.randint(5, 12)))
def _(N, A):
    A = A[:]; i = 0
    while i < N:
        s = 0; done = False
        for j in range(i, N - 1):
            s += A[j]
            if s == A[j + 1]:
                for k in range(i, j + 2): A[k] = 0
                i = j + 2; done = True; break
        if not done: i += 1
    return A


@q("1C10", "compressString", ["String"], "String", lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(6, 18), "abcdeft"),))
def _(S):
    c = Counter(S); g = {}
    for ch, k in c.items(): g.setdefault(k, []).append(ch)
    return "".join(f"{k}({''.join(sorted(g[k]))})" for k in sorted(g, reverse=True))


@q("1C11", "countSegments", ["int", "int[]"], "int",
   lambda r, c: (lambda n: (n, ra(r, n, -9, 9)))(r.randint(1, 2) if c else r.randint(5, 12)))
def _(N, A):
    seg = 1
    for i in range(1, N):
        if (A[i] >= 0) != (A[i - 1] >= 0): seg += 1
    return seg


@q("1C12", "asciiWords", ["int", "String[]"], "String",
   lambda r, c: (lambda n: (n, [rs(r, r.randint(2, 7), string.ascii_letters) for _ in range(n)]))(r.randint(1, 2) if c else r.randint(3, 6)),
   fix={"note": "Return the highest-sum word followed by the lowest-sum word, separated by a single space. If several words share the highest (or lowest) sum, pick the first one."})
def _(N, W):
    sums = [sum(map(ord, w)) for w in W]
    hi = W[sums.index(max(sums))]; lo = W[sums.index(min(sums))]
    return f"{hi} {lo}"


@q("1C13", "goodSegments", ["String"], "int", lambda r, c: (rs(r, r.randint(1, 2) if c else r.randint(5, 16), "aAbBzZ"),))
def _(S):
    cnt = 0; i = 0
    while i < len(S):
        j = i
        while j + 1 < len(S) and S[j + 1].isupper() == S[i].isupper(): j += 1
        if j - i + 1 > 1: cnt += 1
        i = j + 1
    return cnt


@q("1C14", "mountainPeak", ["int", "int[]"], "int",
   lambda r, c: (lambda n: (n, ra(r, n, 1, 9)))(r.randint(1, 3) if c else r.randint(6, 12)),
   fix={"note": "If there is no valid peak subarray, return 0."})
def _(N, A):
    best = 0
    for p in range(1, N - 1):
        if not (A[p - 1] < A[p] > A[p + 1]): continue
        l = p
        while l > 0 and A[l - 1] < A[l]: l -= 1
        rr = p
        while rr < N - 1 and A[rr + 1] < A[rr]: rr += 1
        best = max(best, sum(A[l:rr + 1]))
    return best


@q("1C15", "balancedSpan", ["int", "int[]"], "String",
   lambda r, c: (lambda n: (n, sorted(ra(r, n // 2, 1, 20)) + [30] + sorted(ra(r, n // 2, 1, 20), reverse=True) if r.random() < 0.7 else ra(r, n, 1, 30)))(r.choice([1, 2, 3]) if c else r.choice([5, 7, 9])))
def _(P, A):
    if P < 3 or P % 2 == 0: return "-1.00"
    m = P // 2
    if any(not (A[i] < A[i + 1]) for i in range(m)) or any(not (A[i] > A[i + 1]) for i in range(m, P - 1)): return "-1.00"
    left = sum(A[:m]) / m; right = sum(A[m + 1:]) / m
    return f"{A[m] - max(left, right):.2f}"


@q("1C16", "minimumCars", ["int", "int[]", "int[]"], "int",
   lambda r, c: (lambda n: (n, ra(r, n, 1, 9), ra(r, n, 2, 8)))(r.randint(1, 2) if c else r.randint(3, 6)))
def _(N, A, C):
    go = [(a, cap) for a, cap in zip(A, C) if a > 2]
    need = sum(a for a, _ in go); caps = sorted((cap for _, cap in go), reverse=True)
    if need == 0: return 0
    s = 0
    for i, cp in enumerate(caps):
        s += cp
        if s >= need: return i + 1
    return -1


@q("1C17", "decryptMessage", ["String"], "String",
   lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(8, 16), "abcxyz0123456789"),),
   fix={"note": "If no valid pair exists, return an empty string."})
def _(S):
    out = []; i = 0; want = 0  # 0: alpha-digit, 1: digit-alpha
    while i < len(S) - 1:
        a, b = S[i], S[i + 1]
        if (want == 0 and a.isalpha() and b.isdigit()) or (want == 1 and a.isdigit() and b.isalpha()):
            out.append(a + b); i += 2; want ^= 1
        else:
            i += 1
    return "".join(out)


@q("1C19", "countRainbow", ["String"], "int", lambda r, c: (rs(r, r.randint(1, 6) if c else r.randint(8, 30), "vibgyor"),))
def _(S): return min(S.count(ch) for ch in "vibgyor")


@q("1C20", "truckTime", ["int", "int[]"], "int",
   lambda r, c: (lambda n: (n, ra(r, n, 0, 60)))(r.randint(1, 2) if c else r.randint(3, 8)))
def _(N, A):
    load = 0; t = 0
    for w in A:
        if 5 <= w <= 50:
            load += w
            if load > 50: load = 0
        t += 5 * load
    return t


@q("1C21", "perfectBoxes", ["int", "int[]"], "int",
   lambda r, c: (lambda n: (n, ra(r, n, 1, 20)))(r.randint(1, 2) if c else r.randint(4, 12)))
def _(N, A):
    m = Counter(a % 3 for a in A)
    p = min(m[1], m[2])
    return m[0] + p + (abs(m[1] - m[2])) // 3


@q("1C22", "asciiMod", ["String"], "int", lambda r, c: (rs(r, r.randint(1, 2) if c else r.randint(5, 15)),))
def _(S):
    return sum(v for v in ((ord(ch) * k) % 5 for ch, k in Counter(S).items()) if v)


@q("1C23", "weightedScore", ["int", "int[]", "int[]"], "double",
   lambda r, c: (lambda n: (n, ra(r, n, 10, 100), ra(r, n, 1, 5)))(2 if c else r.randint(3, 7)))
def _(N, S, W):
    best = -1e18
    for i in range(N):
        a = b = 0
        for j in range(i, N):
            a += S[j] * W[j]; b += W[j]
            if j > i: best = max(best, a / b)
    return round(best, 2)


@q("1C24", "countVowelsCollected", ["String", "int"], "int",
   lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(6, 16)), r.randint(0, 6)))
def _(S, L):
    e = L; cost = 5; cnt = 0
    for ch in S:
        if ch in "aeiou":
            if e >= cost: e += cost; cost += 5; cnt += 1
        else:
            if e >= 1: e += 1
    return cnt


@q("1C25", "spinnerDigits", ["int", "int"], "int", lambda r, c: (r.randint(0, 9) if c else r.randint(10, 999), r.randint(0, 9)))
def _(N, K):
    seen = []; d = N % 10
    while d not in seen:
        seen.append(d); d = (d * K) % 10
    p = 1
    for x in seen: p *= x
    return p


@q("1C26", "specialDays", ["int"], "int", lambda r, c: (r.randint(1, 4) if c else r.randint(5, 200),))
def _(N): return sum(1 for d in range(1, N + 1) if d * (d + 1) // 2 % 5 == 0)


@q("1C27", "fieldTrip", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 50)))(r.randint(1, 2) if c else r.randint(3, 10)))
def _(N, A): return min(sum(1 for a in A if a % 2 == 0), sum(1 for a in A if a % 2))


@q("1C29", "getCount", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 0, 6)))(1 if c else r.randint(2, 4)))
def _(N, A):
    t = 0
    for k in A:
        p = 1
        for j in range(k, 0, -1):
            p *= j; t += p
    return t


@q("1C30", "minimumScore", ["int", "String"], "int", lambda r, c: (lambda n: (n, rs(r, n, "0123456789")))(r.randint(1, 2) if c else r.randint(3, 8)))
def _(N, S):
    d = sorted((int(x) for x in S), reverse=True); tot = sum(d); sc = 0
    for x in d:
        sc += tot; tot -= x
    return sc


@q("1C31", "minimumMoves", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 20)))(r.choice([1, 3]) if c else r.choice([5, 7, 9, 11])))
def _(N, A):
    mx = max(A); mid = N // 2; best = 10 ** 9
    for p, v in enumerate(A):
        if v == mx: best = min(best, 0 if p == 0 else abs(p - mid) + 1)
    return best


def g_choc(r, c):
    n = r.randint(1, 3) if c else r.randint(3, 6)
    return (" ".join(str(r.randint(1, 3)) for _ in range(n)), rs(r, r.randint(4, 16), "GGGR"))


@q("1C32", "chocolateDistribution", ["String", "String"], "int", g_choc)
def _(S, C):
    req = [int(x) for x in S.split()]; pos = 0; sat = 0
    for k in req:
        while pos < len(C) and C[pos] == "R": pos += 1
        if pos + k <= len(C) and all(ch == "G" for ch in C[pos:pos + k]):
            sat += 1; pos += k
        else: break
    return sat


@q("1C33", "houseVisit", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 4)))(r.randint(1, 2) if c else r.randint(4, 12)))
def _(N, A):
    i = 1; cnt = 0
    while i <= N:
        cnt += 1; i += A[i - 1]
    return cnt


def g_profit(r, c):
    n = r.randint(1, 2) if c else r.randint(3, 8)
    B = ra(r, n, 5, 50); S = [b + r.randint(-10, 20) for b in B]
    return (n, B, S, r.randint(1, n))


@q("1C34", "maxProfit", ["int", "int[]", "int[]", "int"], "int", g_profit,
   fix={"note": "If every item gives a loss, buy nothing and return 0."})
def _(N, B, S, M):
    p = sorted((s - b for b, s in zip(B, S)), reverse=True)
    return sum(x for x in p[:M] if x > 0)


@q("1C35", "starSum", ["int"], "int", lambda r, c: (r.randint(1, 9) if c else r.randint(10, 3000),))
def _(N):
    def st(m):
        t = str(m); return sum(int(t[:i]) for i in range(1, len(t) + 1))
    return sum(1 for m in range(1, N + 1) if st(m) > N)


@q("1C36", "tripleJump", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 9)))(r.randint(1, 3) if c else r.randint(6, 14)))
def _(N, A):
    i = 0; cnt = 0
    while i + 2 < N:
        if (A[i] + A[i + 1] + A[i + 2]) % 3 == 0: cnt += 1; i += 3
        else: i += 1
    return cnt


@q("1C37", "balanceString", ["String"], "int", lambda r, c: (rs(r, 2 if c else r.choice([4, 6, 8, 10]), "LR"),))
def _(S):
    h = len(S) // 2
    return abs(S[:h].count("L") - S[h:].count("R"))


@q("1C38", "mirroredFreq", ["String"], "int", lambda r, c: (rs(r, r.randint(1, 2) if c else r.randint(6, 20), "abcde"),))
def _(S): return sum(1 for ch, k in Counter(S).items() if k == ord(ch) - 96)


@q("1C39", "normalizedRevenue", ["int[]", "int"], "int",
   lambda r, c: (lambda n: (ra(r, n, 20, 600), n))(r.randint(1, 2) if c else r.randint(5, 12)),
   fix={"title": "Normalized Revenue after Rebates and Fees", "st": [
       "A shop records the amounts (in rupees) of N bulk orders placed during the day in an integer array O. Before the revenue is added up, every order is normalized as follows:",
       "• Rebate: the order at index i (0-based) gets a rebate of (i % 7) * 3 rupees, so normalized = O[i] - (i % 7) * 3.",
       "• Fee: if the original amount O[i] is divisible by 11, a handling fee of 10 rupees is added to the normalized amount.",
       "Your task is to find and return an integer value representing the total normalized revenue collected after rebates and fees."],
       "partial_done": True})
def _(O, N):
    t = 0
    for i, o in enumerate(O):
        v = o - (i % 7) * 3
        if o % 11 == 0: v += 10
        t += v
    return t


@q("1C40", "divisibleSum", ["int", "int"], "int", lambda r, c: (r.randint(1, 2) if c else r.randint(3, 30), r.randint(1, 7)))
def _(N, X):
    A = list(range(1, N + 1))
    B = [A[i] + A[(i + 1) % N] for i in range(N)]
    return sum(b for b in B if b % X == 0)


@q("1C41", "countUniquePrimeFactors", ["int"], "int", lambda r, c: (r.randint(1, 9) if c else r.randint(100, 999999),))
def _(num):
    s = set(); step = 1; n = num
    while n > 0:
        s |= isprime_factors(n)
        t = str(n)
        t = t[1:] if step % 2 == 1 else t[:-1]
        n = int(t) if t else 0; step += 1
    return len(s)


@q("1C42", "divisorDigitDeltaLength", ["int"], "int", lambda r, c: (r.randint(1, 5) if c else r.randint(6, 500),),
   fix={"note": "D of 1 is 0. Count every distinct value that appears in the sequence, including the starting code and 0 if it is reached."})
def _(num):
    def D(n): return sum(d for d in range(1, n) if n % d == 0) if n > 1 else 0
    seen = []; n = num
    while n not in seen:
        seen.append(n)
        if n == 0: break
        n = abs(D(n) - sum(map(int, str(n))))
    return len(seen)


@q("1C43", "passedStudents", ["int", "int", "int[]"], "int",
   lambda r, c: (lambda n: (n, r.randint(1, 99999), ra(r, n, 1, 99999)))(1 if c else r.randint(3, 7)))
def _(N, M, A):
    md = set(str(M)); mn = min(int(x) for x in str(M)); cnt = 0
    for a in A:
        d = str(a)
        if all(x not in md for x in d) and sum(map(int, d)) > mn: cnt += 1
    return cnt


def g_manh(r, c):
    k = r.randint(1, 2) if c else r.randint(3, 7)
    return ("".join(r.choice(["L", "R", str(r.randint(1, 40))]) for _ in range(k)),)


@q("1C44", "findDistance", ["String"], "int", g_manh)
def _(S):
    dx, dy = [0, 1, 0, -1], [1, 0, -1, 0]; d = 0; x = y = 0
    for tok in re.findall(r"\d+|[LR]", S):
        if tok == "L": d = (d + 3) % 4
        elif tok == "R": d = (d + 1) % 4
        else: x += dx[d] * int(tok); y += dy[d] * int(tok)
    return abs(x) + abs(y)


def g_angle(r, c):
    parts = []
    for _ in range(1 if c else r.randint(2, 5)):
        parts.append(rs(r, r.randint(0, 2)))
        parts.append("<" + rs(r, r.randint(1, 3)) + ">")
    return ("".join(parts),)


@q("1C46", "angleSum", ["String"], "String", g_angle)
def _(S):
    return re.sub(r"<([a-z]+)>", lambda m: str(sum(ord(ch) - 96 for ch in m.group(1))), S)


@q("1C48", "divideString", ["String"], "int", lambda r, c: (rs(r, r.randint(1, 2) if c else r.randint(6, 20), "abcd"),),
   fix={"st": ["You are given a string S. You have to divide the string into subsequences such that every character of S is present in exactly one subsequence, and every subsequence has the same set of distinct characters (their frequencies can vary).",
               "Your task is to find and return the maximum possible number of subsequences into which you can divide the given string."], "partial_done": True})
def _(S): return min(Counter(S).values())


PET = {"f": 800, "t": 50, "c": 200, "b": 1200}


def g_pet(r, c):
    k = r.randint(1, 2) if c else r.randint(2, 5)
    return ("".join(r.choice(["", str(r.randint(1, 5))]) + r.choice("ftcb") for _ in range(k)) + r.choice(["", str(r.randint(1, 99))]),)


@q("1C49", "petStoreCost", ["String"], "int", g_pet,
   fix={"st": ["A pet supply store uses specific unit symbols to represent quantities of different pet items:",
               "• 'f' = bags of dog food -> Rs 800 per unit.", "• 't' = litres of fish tank water -> Rs 50 per unit.",
               "• 'c' = cat toys -> Rs 200 per unit.", "• 'b' = boxes of pet treats -> Rs 1200 per unit.",
               "You are given a string S that encodes the list of pet items, where a number written just before a unit symbol is the quantity of that item. Your task is to find and return an integer value representing the total cost of all items in S.",
               "Note: If a unit appears without a number before it, it represents a single unit (quantity = 1). If a number is not followed by a valid unit, treat it as a plain number and add it directly to the total cost."], "partial_done": True})
def _(S):
    t = 0
    for num, u in re.findall(r"(\d*)([ftcb]?)", S):
        if not num and not u: continue
        if u: t += (int(num) if num else 1) * PET[u]
        else: t += int(num)
    return t


def g_sensor(r, c):
    a = r.randint(1, 9 if c else 9999); b = r.randint(1, 9 if c else 999)
    s = f"{a}.{b}"
    if s.endswith("0"): s = s[:-1] + "1"
    return (float(s),)


@q("1C50", "maxReading", ["double"], "double", g_sensor,
   fix={"st": ["A satellite sends numeric sensor readings in double format. To maximize compression efficiency, engineers want to rearrange all digits of each reading to form the largest possible value, while keeping the digit counts before and after the decimal point unchanged.",
               "You are given a positive decimal number N, which represents the sensor reading. You have to rearrange all its digits (before and after the decimal), while using all digits exactly once and keeping the same number of digits before and after the decimal point.",
               "Your task is to find and return a double value representing the maximum possible value formed by rearranging all the digits."], "partial_done": True})
def _(N):
    s = repr(N); a, b = s.split(".")
    d = sorted(a + b, reverse=True)
    return float("".join(d[:len(a)]) + "." + "".join(d[len(a):]))


def g_train(r, c):
    n = r.randint(1, 2) if c else r.randint(4, 9)
    return (n, ra(r, n, 1, 24), rs(r, n, "ABC"))


@q("1C51", "overlappingTrains", ["int", "int[]", "String"], "String", g_train,
   fix={"st": ["In a busy railway network, N trains are scheduled to travel across various routes. You are given an integer array A of length N, where A[i] is the arrival time (an hour between 1 and 24) of the i-th train, and a string S of length N, where S[i] is the route used by the i-th train.",
               "Once a train uses a route, that route remains busy for the next 3 hours. Two trains on the same route overlap if their arrival times differ by less than 3 hours; both of them are counted as overlapping trains.",
               "Your task is to find and return a space-separated string containing the indices (1-based) of all overlapping trains in ascending order. If no overlaps exist, return \"-1\"."], "partial_done": True})
def _(N, A, S):
    o = sorted({i + 1 for i in range(N) for j in range(N) if i != j and S[i] == S[j] and abs(A[i] - A[j]) < 3})
    return " ".join(map(str, o)) if o else "-1"


def g_cards(r, c):
    deck = [v for v in range(1, 14) for _ in range(4)]
    r.shuffle(deck)
    k = r.randint(0, 2) if c else r.randint(3, 8)
    for _ in range(k): deck.pop()
    for _ in range(r.randint(0, 3)): deck.append(r.randint(1, 13))
    deck.sort()
    return (len(deck), deck)


@q("1C28", "missingCards", ["int", "int[]"], "int[]", g_cards,
   fix={"st": ["A full deck of cards contains exactly 4 occurrences of every card numbered from 1 to 13 (52 cards). You are given the N cards of a deck in an integer array A. Some cards may be missing and some may appear extra times. Extra occurrences of a card are ignored.",
               "Your task is to find and return an integer array of the missing cards in ascending order, where a card that is missing k occurrences appears k times. If no card is missing, return {0}."], "partial_done": True})
def _(N, A):
    c = Counter(A); out = []
    for v in range(1, 14): out += [v] * max(0, 4 - c[v])
    return out or [0]


@q("1C47", "equilibriumIndex", ["String"], "int", lambda r, c: (rs(r, r.randint(1, 2) if c else r.randint(3, 9), "abcd"),),
   fix={"st": ["A wizard has a string S of lowercase letters. Each letter has a weight equal to its position in the alphabet (a = 1, b = 2, ..., z = 26).",
               "The wizard wants to find an equilibrium index i such that the sum of weights of all letters to the left of i equals the sum of weights of all letters to the right of i (the letter at i is not counted on either side).",
               "Your task is to find and return the first such index (1-based). If no such index exists, return -1."], "partial_done": True})
def _(S):
    w = [ord(c) - 96 for c in S]; tot = sum(w); left = 0
    for i, x in enumerate(w):
        if left == tot - left - x: return i + 1
        left += x
    return -1

# ======================================================================= SET 2


@q("2C01", "luckyNumber", ["int", "String"], "int", lambda r, c: (lambda s: (len(s), s))(rs(r, r.randint(1, 2) if c else r.randint(3, 10), string.ascii_uppercase)))
def _(L, N): return sum((i + 1) * ord(ch) for i, ch in enumerate(N) if (i + 1) % 2 or ord(ch) % 2)


@q("2C02", "largestContainerSize", ["int", "int", "int"], "int", lambda r, c: (r.randint(1, 10) if c else r.randint(10, 500), r.randint(1, 60), r.randint(1, 20)))
def _(L, C, K):
    for d in range(min(L, C), 0, -1):
        if L % d == 0 and L // d <= K: return d
    return -1


@q("2C03", "countMappings", ["String"], "int", lambda r, c: (rs(r, r.randint(1, 2) if c else r.randint(3, 10), "123456789"),),
   fix={"note": "Every single digit and every valid consecutive two-digit pair (<= 26) counts as one mapping, by position. For 226: 2, 2, 6, 22 and 26 give 5 mappings."})
def _(S): return len(S) + sum(1 for i in range(len(S) - 1) if int(S[i:i + 2]) <= 26)


def g_cipher(r, c):
    return (rs(r, r.randint(1, 2) if c else r.randint(4, 12)), r.randint(0, 30), r.randint(0, 30))


@q("2C04", "decodeMessage", ["String", "int", "int"], "String", g_cipher)
def _(S, X, Y):
    out = []
    for i, ch in enumerate(S):
        k = ord(ch) - 97
        k = (k - X) % 26 if (i + 1) % 2 == 1 else (k + Y) % 26
        out.append(chr(97 + k))
    return "".join(out)


@q("2C05", "cyclicLetters", ["int", "String[]", "int"], "String",
   lambda r, c: (lambda n: (n, list(lower[:n]), r.randint(0, 4)))(r.randint(1, 2) if c else r.randint(3, 9)),
   fix={"st": ["You are organizing a word puzzle challenge for your class. The puzzle consists of an array of N lowercase letters arranged in a circle. You have to pick letters from this circular arrangement to form a new word, but instead of selecting the letters one by one, you skip K letters between each pick.",
               "Start by picking the first letter. After each pick, skip the next K letters that have not been picked yet (wrapping around to the beginning after the last letter) and pick the following one. Picked letters are removed from the circle. Continue until all N letters have been picked.",
               "Your task is to find and return the string formed by the letters selected following this cyclic selection pattern."], "partial_done": True})
def _(N, A, K):
    L = A[:]; i = 0; out = []
    while L:
        out.append(L.pop(i))
        if L: i = (i + K) % len(L)
    return "".join(out)


@q("2C06", "extendSequence", ["int", "int[]"], "int[]", lambda r, c: (r.randint(1, 6) if c else r.randint(7, 15), ra(r, 6, 1, 9)))
def _(N, S):
    s = S[:6]
    while len(s) < N: s.append(s[-1] + s[-2])
    return s[:N]


def g_sent(r, c):
    return (" ".join(rs(r, r.randint(1, 6), "abdeg") for _ in range(1 if c else r.randint(4, 9))),)


@q("2C07", "mostFrequentPair", ["String"], "String", g_sent,
   fix={"note": "Return a single pair: if several pairs share the maximum frequency, return the one that appears first in the sentence."})
def _(S):
    pairs = [w[0] + w[-1] for w in S.split()]
    c = Counter(pairs); m = max(c.values())
    return next(p for p in pairs if c[p] == m)


PRICE = [50, 30, 40, 25, 60, 80, 35, 55, 45, 90, 20, 75, 100, 65, 85]


def g_cart(r, c):
    cart = []; s = ""
    for _ in range(r.randint(1, 2) if c else r.randint(3, 7)):
        if cart and r.random() < 0.3:
            p = r.choice(cart) if r.random() < 0.85 else r.randint(1, 15); s += f"<{p}"
            if p in cart: cart.remove(p)
        else:
            p = r.randint(1, 15); cart.append(p); s += f">{p}"
    return (s,)


@q("2C08", "smartCartBill", ["String"], "int", g_cart)
def _(S):
    if not re.fullmatch(r"([<>]\d+)*", S): return -1
    cart = Counter()
    for op, num in re.findall(r"([<>])(\d+)", S):
        p = int(num)
        if not 1 <= p <= 15: return -1
        if op == ">": cart[p] += 1
        else:
            if cart[p] == 0: return -1
            cart[p] -= 1
    return sum(PRICE[p - 1] * k for p, k in cart.items())


def g_harm(r, c):
    s = ""
    for _ in range(1 if c else r.randint(2, 4)):
        if r.random() < 0.6:
            k = r.randint(1, 4); s += "".join(lower[:j] for j in range(2, 2 + k))
        else: s += rs(r, r.randint(1, 3), "abcx")
    return (s,)


@q("2C09", "harmonicPattern", ["String"], "int", g_harm,
   fix={"note": "If no harmonic pattern exists in S, return 0."})
def _(S):
    best = 0
    for i in range(len(S)):
        j = i; k = 2; ln = 0
        while S.startswith(lower[:k], j):
            j += k; ln += k; k += 1
        best = max(best, ln)
    return best


@q("2C10", "turboChase", ["int", "int[]", "int", "double"], "int",
   lambda r, c: (lambda n: (n, ra(r, n, 1, 9), r.randint(1, n), r.choice([0.1, 0.2, 0.5, 1.0, 1.5])))(1 if c else r.randint(2, 6)))
def _(N, A, X, S):
    t = round(S * 60); a = A[X - 1]
    return a * t * (t + 1) // 2


@q("2C11", "cableCost", ["int", "int", "int", "String"], "int",
   lambda r, c: (lambda s: (len(s), r.randint(1, 9), r.randint(1, 9), s))(rs(r, r.randint(1, 3) if c else r.randint(4, 12), "01")),
   fix={"st": ["Alice has a robot that arranges cables represented by a binary string S of length N. According to the new cable maintenance rules:",
               "• Every pair of positions i < j with S[i] = '0' and S[j] = '1' forms a '01' pattern and costs X rupees.",
               "• Every pair of positions i < j with S[i] = '1' and S[j] = '0' forms a '10' pattern and costs Y rupees.",
               "Alice can rearrange the cables in any order to minimize the total cost. Your task is to find and return an integer value representing the minimum total cost that Alice has to pay."], "partial_done": True})
def _(N, X, Y, S):
    z = S.count("0"); o = N - z
    return z * o * min(X, Y)


@q("2C12", "laserRounds", ["int", "int"], "int", lambda r, c: (r.choice([2, 4, 6]) if c else r.choice([2, 4, 6, 8, 10, 20]), r.randint(1, 5) if c else r.randint(6, 300)))
def _(X, H):
    d = 0; k = 0
    while d < H:
        k += 1; d += X // 2 if k <= 5 else X
    return k


@q("2C13", "makeUnique", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 6)))(r.randint(1, 3) if c else r.randint(4, 12)))
def _(N, S):
    k = 0
    while len(set(S[3 * k:])) != len(S[3 * k:]): k += 1
    return k


@q("2C14", "waiveLoan", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, -5, 12)))(r.randint(1, 2) if c else r.randint(4, 10)),
   fix={"note": "Only positive amounts can be waived. If no positive amount appears exactly once, return -1."})
def _(N, L):
    c = Counter(L); u = [v for v in L if v > 0 and c[v] == 1]
    return min(u) if u else -1


@q("2C15", "dopamineLevels", ["int", "int", "int", "int[]"], "String",
   lambda r, c: (lambda n: (n, 1, r.randint(2, 6), ra(r, n, 0, 9)))(1 if c else r.randint(3, 8)),
   fix={"note": "The maximum and minimum are taken over the levels reached after evaluating each element."})
def _(N, L, Rr, A):
    lv = 0; mx = -10 ** 9; mn = 10 ** 9
    for a in A:
        lv += 1 if L <= a <= Rr else -1
        mx = max(mx, lv); mn = min(mn, lv)
    return f"{mx} {mn}"


@q("2C16", "maxGold", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 15)))(r.randint(1, 2) if c else r.randint(4, 10)))
def _(N, A):
    a = b = 0
    for x in A: a, b = b, max(b, a + x)
    return b


@q("2C17", "adjustCookies", ["int", "int[]"], "int[]", lambda r, c: (lambda n: (n, ra(r, n, 0, 20)))(r.randint(1, 2) if c else r.randint(4, 8)),
   fix={"note": "Box positions are 1-based: box 1 is an odd-numbered slot."})
def _(N, A):
    out = []
    for i, a in enumerate(A):
        v = a * 2 if (i + 1) % 2 == 0 else a + 3
        if v % 3 == 0: v -= 1
        out.append(v)
    return out


@q("2C18", "shootAndCount", ["int", "int", "int[]"], "int", lambda r, c: (lambda n: (n, r.randint(1, 6), ra(r, n, 1, 20)))(r.randint(1, 2) if c else r.randint(4, 10)))
def _(N, K, A): return sum(1 for a in A if a > K and a - K > K)


def g_s1s2(r, c):
    n = r.randint(2, 4) if c else r.randint(5, 10)
    return (r.randint(1, 2) if c else r.randint(2, 4), rs(r, n, "ab"), rs(r, n, "ab"))


@q("2C19", "alternatingStrings", ["int", "String", "String"], "int", g_s1s2,
   fix={"note": "Each T string starts with S1[i], then takes S2[i+1], S1[i+2] and so on. Count every starting index i separately. If K is larger than the length of the strings, return 0."})
def _(K, S1, S2):
    n = len(S1); cnt = 0
    for i in range(0, n - K + 1):
        t = "".join(S1[i + j] if j % 2 == 0 else S2[i + j] for j in range(K))
        if t in S1 or t in S2: cnt += 1
    return cnt


@q("2C20", "commonSubstrings", ["int", "String", "String"], "int",
   lambda r, c: (r.randint(1, 2), rs(r, r.randint(2, 4) if c else r.randint(5, 10), "abcd"), rs(r, r.randint(2, 4) if c else r.randint(5, 10), "abcd")))
def _(K, S1, S2): return sum(1 for s in {S1[i:i + K] for i in range(len(S1) - K + 1)} if s in S2)


def g_coins(r, c):
    n = r.randint(1, 2) if c else r.randint(3, 6)
    return (n, [f"Y{r.randint(0, 20):02d}-{r.randint(100, 999)}" for _ in range(n)], r.randint(0, 25))


@q("2C21", "bestCoin", ["int", "String[]", "int"], "String", g_coins,
   fix={"note": "A coin bought in year Yyy has gained 5 x (X - yy) dollars after X years (coins bought after year X gain nothing). If two coins have the same value, return the one that appears first."})
def _(N, R_, X):
    best = None; bv = -1
    for code in R_:
        yy = int(code[1:3]); v = int(code[4:]) + 5 * max(0, X - yy)
        if v > bv: bv = v; best = code
    return best


@q("2C22", "minCanCost", ["int", "int", "int"], "int", lambda r, c: (r.randint(1, 20), r.randint(1, 40), r.randint(1, 3) if c else r.randint(4, 60)))
def _(X, Y, Z):
    best = 10 ** 18
    for f in range(0, Z // 4 + 2):
        rem = max(0, Z - 4 * f); best = min(best, f * Y + (-(-rem // 2)) * X)
    return best


@q("2C23", "nailTime", ["int", "int", "int[]"], "int", lambda r, c: (lambda n: (n, r.randint(1, 6), ra(r, n, 1, 9)))(1 if c else r.randint(2, 7)),
   fix={"note": "Each beat drives a nail 1 inch. In single mode the robot works on one nail at a time, X beats per minute, and moves to the next nail at the start of the next minute. Return the smaller of the two times."})
def _(N, X, S): return min(sum(-(-s // X) for s in S), max(S))


@q("2C24", "uniqueWeights", ["int"], "int", lambda r, c: (r.randint(0, 2) if c else r.randint(3, 10),))
def _(Y):
    s = {0}
    for _ in range(Y): s = {w + 3 for w in s} | {w * 2 for w in s}
    return len(s)


def g_sym(r, c):
    n = r.randint(1, 2) if c else r.randint(3, 8)
    sy = [r.choice("!#$%&*+-=?@AZaz09") for _ in range(n)]
    return (sy, n, r.choice([ord(sy[0]) + ord(sy[-1]), r.randint(60, 200)]))


@q("2C25", "symbolPair", ["String[]", "int", "int"], "String", g_sym,
   fix={"note": "Two different symbols means two different positions. The first pair is the pair (i, j), i < j, with the smallest i, then the smallest j. Return the two symbols separated by a single space."})
def _(Sy, N, T):
    for i in range(N):
        for j in range(i + 1, N):
            if ord(Sy[i]) + ord(Sy[j]) == T: return f"{Sy[i]} {Sy[j]}"
    return "-1"


@q("2C26", "sortRedBlue", ["int", "String"], "int", lambda r, c: (lambda s: (len(s), s))(rs(r, r.randint(1, 3) if c else r.randint(4, 12), "RB")))
def _(N, S):
    runs = 1 + sum(1 for i in range(1, N) if S[i] != S[i - 1])
    return runs - 1 if "BR" in S else runs


@q("2C27", "specialKnights", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, r.sample(range(1, 50), n)))(r.randint(1, 2) if c else r.randint(4, 10)))
def _(N, A):
    return sum(1 for i in range(N) if sum(1 for j in range(i) if A[j] > A[i]) > sum(1 for j in range(i + 1, N) if A[j] > A[i]))


@q("2C28", "magicalRotation", ["int", "int[]"], "int[]", lambda r, c: (lambda n: (n, ra(r, n, 1, 20)))(r.randint(1, 2) if c else r.randint(4, 9)))
def _(N, A):
    A = A[:]
    if N % 2 == 0:
        idx = list(range(1, N, 2)); vals = [A[i] for i in idx]; vals = vals[1:] + vals[:1]
    else:
        idx = list(range(0, N, 2)); vals = [A[i] for i in idx]; vals = vals[-1:] + vals[:-1]
    for i, v in zip(idx, vals): A[i] = v
    return A


@q("2C29", "missingLetters", ["String"], "String", lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(10, 40)),))
def _(S):
    m = set(lower) - set(S); v = sum(1 for ch in m if ch in "aeiou")
    return f"{len(m) - v} {v}"


@q("2C30", "printingCost", ["String"], "int", lambda r, c: (str(r.randint(1, 99)) if c else str(r.randint(100, 10 ** 7)),),
   fix={"st": ["Max was appointed as the finance head of a country. The country prints currency in various denominations, and the cost of printing a note is calculated as (the number) divided by (the sum of its digits).",
               "Max wants to reduce this cost as much as possible by removing digits from the given number, with these conditions: digits cannot be shuffled (the remaining digits keep their order), leading zeros are allowed, and at least one non-zero digit must remain.",
               "Your task is to find and return an integer value representing the minimum number of digits that must be removed from the given number to bring the cost down to its minimum possible value."], "partial_done": True,
       "note": "Hint: a number is never smaller than its digit sum, so the lowest possible cost is 1."})
def _(S):
    best = None
    for p, ch in enumerate(S):
        if ch != "0":
            keep = 1 + S[:p].count("0")
            best = keep if best is None else max(best, keep)
    return len(S) - best


@q("2C31", "expandString", ["String"], "String", lambda r, c: (rs(r, r.randint(1, 2) if c else r.randint(3, 8), "abcde"),))
def _(S): return "-".join(ch * (S.index(ch) + 1) for ch in S)


@q("2C32", "collapseRepeats", ["String"], "String", lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(6, 15), "aab"),))
def _(S):
    s = re.sub(r"(.)\1+", "#", S)
    return re.sub(r"#+", "#", s)


def g_fruit(r, c):
    while True:
        s = rs(r, r.randint(3, 5) if c else r.randint(6, 18), "abcdef")
        v = Counter(s).values()
        if any(x % 2 for x in v) and any(x % 2 == 0 for x in v): return (s,)


@q("2C33", "fruitDifference", ["String"], "int", g_fruit)
def _(S):
    v = Counter(S).values()
    return abs(max(x for x in v if x % 2) - min(x for x in v if x % 2 == 0))


def g_words(r, c):
    return (" ".join(rs(r, r.randint(1, 7), "aeiobcdst") for _ in range(1 if c else r.randint(3, 7))),)


@q("2C34", "longestVowelWord", ["String"], "String", g_words)
def _(S):
    best = "00"
    for w in S.split():
        if len(w) % 2 == 0 and w[0].lower() in "aeiou" and (best == "00" or len(w) > len(best)): best = w
    return best


@q("2C35", "originalArray", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 6)))(r.randint(1, 2) if c else r.randint(5, 12)))
def _(N, A): return len(set(A))


@q("2C36", "greaterNeighbours", ["int", "int[]"], "int[]", lambda r, c: (lambda n: (n, ra(r, n, 1, 20)))(r.randint(3, 3) if c else r.randint(4, 9)))
def _(N, A):
    return [sum(1 for j in {(i - 1) % N, (i + 1) % N} if A[j] > A[i]) if N > 2 else 0 for i in range(N)]


@q("2C37", "partyMode", ["int"], "int", lambda r, c: (r.choice([0, 63]) if c else r.randint(1, 62),))
def _(x): return x ^ 0b10101


def g_chef(r, c):
    n = r.randint(1, 2) if c else r.randint(2, 5); m = r.randint(1, 2) if c else r.randint(2, 5)
    return (n, ra(r, n, 10, 500), m, ra(r, m, 1, 99))


@q("2C38", "decodeRecipe", ["int", "int[]", "int", "int[]"], "String", g_chef,
   fix={"st": ["You are a programmer for a chef who writes recipes using two arrays:", "• An array Q of size N with quantities (in grams).", "• An array I of size M with ingredient codes.",
               "The chef asked you to combine these two arrays into a single string, alternating between quantity and ingredient code, starting with the quantity (Q[1], I[1], Q[2], I[2], ...). If one array is longer, append its remaining values at the end. Values are separated by a single space.",
               "Your task is to find and return a string value representing the decoded recipe."], "partial_done": True})
def _(N, Qa, M, I):
    out = []
    for i in range(max(N, M)):
        if i < N: out.append(str(Qa[i]))
        if i < M: out.append(str(I[i]))
    return " ".join(out)


def g_sortlast(r, c):
    n = r.randint(2, 3) if c else r.randint(4, 8); m = r.randint(1, 2) if c else r.randint(2, 4)
    return (n, m, ra(r, n, 1, 20), ra(r, m, 0, n - 1))


@q("2C39", "relativeSort", ["int", "int", "int[]", "int[]"], "int[]", g_sortlast)
def _(N, M, A, B):
    A = A[:]
    for b in B:
        if b > 0: A[N - b:] = sorted(A[N - b:])
    return A


@q("2C40", "rotateVowels", ["String"], "String", lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(5, 12), "aeiouAEbcdtr"),))
def _(S):
    pos = [i for i, ch in enumerate(S) if ch in "aeiouAEIOU"]
    if not pos: return S
    v = [S[i] for i in pos]; k = (len(v) + 2) % len(v)
    v = v[-k:] + v[:-k] if k else v
    s = list(S)
    for i, ch in zip(pos, v): s[i] = ch
    return "".join(s)


def g_digits(r, c):
    return ("".join(r.choice([rs(r, r.randint(1, 2), "abc"), str(r.randint(0, 999))]) for _ in range(2 if c else r.randint(4, 8))),)


@q("2C41", "digitPairs", ["String"], "int", g_digits)
def _(S):
    d = re.findall(r"\d+", S)
    return sum(1 for a, b in zip(d, d[1:]) if a[-1] != b[0])


@q("2C42", "consonantWraps", ["String"], "String", lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(5, 14), "aeibcdlh"),))
def _(S):
    v = "aeiou"
    return str(sum(1 for i in range(1, len(S) - 1) if S[i] in v and S[i - 1] not in v and S[i + 1] not in v))


@q("2C43", "disorderIndex", ["int", "String"], "int", lambda r, c: (lambda s: (len(s), s))(rs(r, r.randint(1, 3) if c else r.randint(4, 12), "abcde")))
def _(N, S):
    srt = list(sorted(S)); used = [False] * N; t = 0
    for i, ch in enumerate(S):
        j = next(k for k in range(N) if srt[k] == ch and not used[k]); used[j] = True; t += abs(i - j)
    return t


@q("2C44", "stackPulse", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 9)))(r.randint(1, 2) if c else r.randint(4, 12)))
def _(N, A):
    st = []; t = 0
    for a in A:
        k = 0
        while st and a >= st[-1]: st.pop(); k += 1
        st.append(a); t += k
    return t


@q("2C45", "computeGapSum", ["String"], "int", lambda r, c: (rs(r, r.randint(1, 2) if c else r.randint(3, 12)),))
def _(S): return sum(ord(S[i + 1]) - ord(S[i]) for i in range(len(S) - 1))


@q("2C46", "smallestMissingEven", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 20)))(r.randint(1, 2) if c else r.randint(4, 10)),
   fix={"note": "If the array has no even numbers at all, return 2."})
def _(N, A):
    s = set(A); e = 2
    while e in s: e += 2
    return e


@q("2C47", "countValidTriples", ["int[]", "int"], "int", lambda r, c: (lambda n: (ra(r, n, 1, 8), n))(r.randint(1, 3) if c else r.randint(5, 12)))
def _(A, N): return sum(1 for i in range(N - 2) if A[i] + A[i + 2] == A[i + 1])


@q("2C48", "maxPallets", ["int", "int[]", "int"], "int", lambda r, c: (lambda n: (n, ra(r, n, 1, 10), r.randint(0, 5) if c else r.randint(5, 30)))(r.randint(1, 2) if c else r.randint(4, 9)))
def _(N, H, C):
    t = 0; k = 0
    for h in sorted(H):
        if t + h > C: break
        t += h; k += 1
    return k


def g_grid(r, c):
    n = 1 if c else r.randint(2, 4)
    return (rs(r, n * n, "aab"),)


@q("2C49", "uniformLines", ["String"], "int", g_grid)
def _(S):
    n = int(round(len(S) ** 0.5)); g = [S[i * n:(i + 1) * n] for i in range(n)]
    rows = sum(1 for row in g if len(set(row)) == 1)
    cols = sum(1 for j in range(n) if len({g[i][j] for i in range(n)}) == 1)
    return rows + cols


@q("2C50", "squareLetters", ["String"], "String", lambda r, c: (rs(r, r.randint(1, 3) if c else r.randint(4, 12), "abcdipy"),))
def _(S):
    out = []
    for i, ch in enumerate(S):
        p = ord(ch) - 96; k = int(math.isqrt(p))
        if k * k != p: out.append(ch); continue
        nb = [S[j] for j in (i - 1, i + 1) if 0 <= j < len(S)]
        out.append(ch if any(ord(x) - 96 == k for x in nb) else chr(96 + k))
    return "".join(out)


@q("2C51", "peakDays", ["int", "int[]"], "int", lambda r, c: (lambda n: (n, ra(r, n, -5, 9)))(r.randint(1, 2) if c else r.randint(4, 10)))
def _(N, A): return sum(1 for i in range(1, N - 1) if A[i] > A[i - 1] and A[i] > A[i + 1])


@q("2C52", "inventorySteps", ["int", "int"], "int", lambda r, c: (r.randint(0, 5), r.randint(1, 5)) if c else (r.randint(1, 1000), r.randint(2, 50)))
def _(X, Y): return min(X % Y, Y - X % Y)


def g_ab(r, c):
    n = r.randint(1, 2) if c else r.randint(3, 8); m = r.randint(1, 2) if c else r.randint(3, 8)
    return (n, ra(r, n, -5, 6), m, ra(r, m, -5, 6))


@q("2C53", "countCommonCards", ["int", "int[]", "int", "int[]"], "int", g_ab,
   fix={"st": ["Alice and Bob are very fond of collecting cards, which have different numbers on them; each number denotes a different type of card. You are given Alice's deck A (size N) and Bob's deck B (size M).",
               "Your task is to find and return the sum of all distinct card values that appear in both decks and whose frequency is less than or equal to 2 in each deck. If there is no such common card, return the sum of the first cards collected by Alice and Bob (A[1] + B[1]).",
               "Note: The value of cards can be negative."],
       "in": ["input1 : An integer value N, representing the size of Alice's deck.", "input2 : An integer array A, representing Alice's cards.", "input3 : An integer value M, representing the size of Bob's deck.", "input4 : An integer array B, representing Bob's cards."], "partial_done": True})
def _(N, A, M, B):
    ca, cb = Counter(A), Counter(B)
    com = [v for v in ca if v in cb and ca[v] <= 2 and cb[v] <= 2]
    return sum(com) if com else A[0] + B[0]


@q("3C01", "palindromeMismatch", ["int", "String"], "int", lambda r, c: (lambda s: (len(s), s))(rs(r, r.randint(1, 2) if c else r.randint(3, 15), "01")))
def _(N, S): return sum(1 for i in range(N // 2) if S[i] != S[N - 1 - i])


EXTRA = {"3C01": {"id": "C01", "set": "Latest", "title": "Binary String Palindrome Check",
  "st": ["You are given a binary string S of length N consisting only of the characters '0' and '1'. A string is a palindrome if it reads the same from left to right and from right to left.",
         "Compare the characters at positions i and N-1-i (0-based) for every i in the first half of the string. Each position pair where the two characters are different is called a mismatch.",
         "Your task is to find and return an integer value representing the number of mismatched pairs in S, i.e. the minimum number of characters that must be changed to make S a palindrome."],
  "in": ["input1 : An integer value N, representing the length of the string.", "input2 : A string value S, representing the binary string."],
  "out": "Return an integer value representing the number of mismatched pairs.",
  "ex": [{"in": ["input1 : 5", "input2 : 11101"], "out": "1"}, {"in": ["input1 : 4", "input2 : 1001"], "out": "0"}]}}

# ======================================================================= build
def parse_val(s, t):
    s = s.strip()
    if t in ("int", "long"): return int(s)
    if t == "double": return float(s)
    if t == "String": return s
    if t == "int[]": return [int(x) for x in s.strip("{}() ").replace(" ", "").split(",") if x != ""]
    if t == "String[]": return [x.strip() for x in s.strip("{}() ").split(",")]
    raise ValueError(t)


def parse_out(s, t):
    s = s.split(" (")[0].strip()
    if t == "int[]": return [int(x) for x in s.strip("{}").split(",")]
    if t == "int": return int(s)
    if t == "double": return float(s)
    return s


def main(src1, src2, out):
    rows = {}
    for tag, path in (("1", src1), ("2", src2)):
        for l in open(path):
            d = json.loads(l); rows[tag + d["id"]] = d
    rows.update(EXTRA)
    data = []; problems = 0
    for key in sorted(Q, key=lambda k: (k[0], int(k[2:]))):
        spec = Q[key]; d = dict(rows[key]); fx = spec["fix"]
        for k in ("st", "in", "title"):
            if k in fx: d[k] = fx[k]
        r = random.Random(hash(key) % 10 ** 6 + 7)
        tests = []
        # examples from the source (only those with complete inputs/outputs)
        exs = []; expl = []
        for e in d.get("ex", []):
            if "partial_done" in fx: break
            try:
                vals = [parse_val(x.split(":", 1)[1], t) for x, t in zip(e["in"], spec["params"])]
                if len(vals) != len(spec["params"]): continue
                got = spec["ref"](*vals)
                if "worked out" not in e["out"] and "not visible" not in e["out"]:
                    exp = parse_out(e["out"], spec["ret"])
                    ok = abs(got - exp) < 0.01 if spec["ret"] == "double" else got == exp
                    if not ok:
                        print("MISMATCH", key, e["in"], e["out"], "->", got); problems += 1
                exs.append(vals); expl.append(e.get("expl", ""))
            except Exception as ex:
                print("skip example", key, e["in"], ex)
        while len(exs) < 2:
            exs.append(list(spec["gen"](r, False)))
        cats = ["Basic Test Case 1", "Basic Test Case 2", "Basic Test Case 3", "Basic Test Case 4", "Necessary Test Case 1", "Necessary Test Case 2", "Corner Test Case 1", "Corner Test Case 2"]
        inputs = exs[:2] + [list(spec["gen"](r, False)) for _ in range(4)] + [list(spec["gen"](r, True)) for _ in range(2)]
        for name, args in zip(cats, inputs):
            tests.append({"name": name, "args": args, "expected": spec["ref"](*[a[:] if isinstance(a, list) else a for a in args])})
        st = list(d["st"])
        if fx.get("note"): st.append("Note: " + fx["note"])
        data.append({"key": key, "set": {"1": "Set 1", "2": "Set 2", "3": "Latest"}[key[0]], "title": d["title"], "tag": d.get("set", ""), "fn": spec["fn"], "params": spec["params"], "ret": spec["ret"],
                     "st": st, "in": d["in"] if len(d["in"]) == len(spec["params"]) else [f"input{i + 1} : {t}" for i, t in enumerate(spec["params"])],
                     "out": d["out"], "completed": bool(fx.get("partial_done")), "tests": tests, "expl": (expl + ["", ""])[:2]})
    json.dump(data, open(out, "w"), indent=0)
    print(len(data), "questions,", problems, "example mismatches")


if __name__ == "__main__":
    main(*sys.argv[1:4])
