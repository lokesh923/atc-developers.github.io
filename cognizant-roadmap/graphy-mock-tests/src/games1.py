"""Game-Based Aptitude Mock Test 1 (Graphy Word format): 6 games x 5 questions, every question image-based.
Every answer is found by a solver here (brute force / BFS) and checked before the file is written."""
import sys, random, itertools, collections
from common import Mock, plt, COL
from matplotlib.patches import Circle, Rectangle, Polygon, RegularPolygon, FancyArrow

INTRO = ["Six games, 5 questions each, in increasing difficulty:",
         "Switch (find the code) · Gap (complete the grid) · Motion (fewest moves) · Grid (symmetry) · Inductive (odd one out) · Digit (fill the equation)."]
M = Mock(1, sys.argv[1] if len(sys.argv) > 1 else "out", subject="Game Based Aptitude", tag="games",
         fname="Cognizant_Games_Mock_Test", title="Game Based Aptitude", intro=INTRO)
rnd = random.Random(7)
SHAPES = ["circle", "square", "triangle", "star", "diamond", "hexagon"]
SCOL = {"circle": COL[0], "square": COL[1], "triangle": COL[2], "star": COL[3], "diamond": COL[6], "hexagon": COL[4]}


def shape(ax, kind, x, y, r=0.32, color=None, filled=True, lw=2):
    c = color or SCOL[kind]; kw = dict(fc=c if filled else "white", ec=c, lw=lw)
    if kind == "circle": p = Circle((x, y), r, **kw)
    elif kind == "square": p = Rectangle((x - r * .85, y - r * .85), 1.7 * r, 1.7 * r, **kw)
    elif kind == "triangle": p = RegularPolygon((x, y - r * .15), 3, radius=r * 1.15, **kw)
    elif kind == "diamond": p = RegularPolygon((x, y), 4, radius=r * 1.1, **kw)
    elif kind == "hexagon": p = RegularPolygon((x, y), 6, radius=r, **kw)
    else:
        import math
        pts = [(x + (r * 1.15 if i % 2 == 0 else r * .5) * math.sin(math.pi * i / 5), y + (r * 1.15 if i % 2 == 0 else r * .5) * math.cos(math.pi * i / 5)) for i in range(10)]
        p = Polygon(pts, **kw)
    ax.add_patch(p)


def canvas(w, h, fw=None):
    fig, ax = plt.subplots(figsize=(fw or w * .9, (fw or w * .9) * h / w)); ax.set_aspect("equal"); ax.axis("off"); ax.set_xlim(0, w); ax.set_ylim(0, h); return fig, ax

# ===================================================== 1. SWITCH
def apply(code, seq): return [seq[int(c) - 1] for c in code]
def perm_codes(n): return ["".join(p) for p in itertools.permutations("".join(str(i) for i in range(1, n + 1)))]

def row(ax, seq, y, x0=0.6, label=None):
    for i, s in enumerate(seq):
        ax.add_patch(Rectangle((x0 + i - .45, y - .45), .9, .9, fc="#f6f6f6", ec="#999"))
        shape(ax, s, x0 + i, y)
    if label: ax.text(x0 - .75, y, label, ha="right", va="center", fontsize=10, weight="bold")

def opbox(ax, x, y, text):
    ax.add_patch(Rectangle((x - 1, y - .3), 2, .6, fc="#fff3c4", ec="#b8860b", lw=1.5)); ax.text(x, y, text, ha="center", va="center", weight="bold", fontsize=12)

def switch_q(fmt, n, diff, two=False):
    syms = rnd.sample(SHAPES, n); codes = perm_codes(n)
    good = [c for c in codes if c != "".join(map(str, range(1, n + 1)))]
    c1 = rnd.choice(good)
    if two:
        c2 = rnd.choice(good); mid = apply(c1, syms); out = apply(c2, mid)
    else:
        out = apply(c1, syms)
    W = n + 2.2; fig, ax = canvas(W, 6.3 if two else 4.4, fw=5)
    ax.set_xlim(-0.9, W - 1.2)
    top = 5.6 if two else 3.7
    row(ax, syms, top, label="Input")
    cx = .6 + (n - 1) / 2
    if two:
        opbox(ax, cx, top - 1.1, c1); row(ax, ["?"] * 0 or mid, top - 2.2) if False else None
        for i in range(n): ax.add_patch(Rectangle((.6 + i - .45, top - 2.2 - .45), .9, .9, fc="#f6f6f6", ec="#999", ls="--")); ax.text(.6 + i, top - 2.2, "·", ha="center", va="center")
        opbox(ax, cx, top - 3.3, "?"); row(ax, out, top - 4.4, label="Output"); ans = c2
    else:
        opbox(ax, cx, top - 1.4, "?"); row(ax, out, top - 2.8, label="Output"); ans = c1
    p = M.save(fig, f"{fmt}.png")
    opts = [ans] + rnd.sample([c for c in codes if c != ans and (not two or apply(c, mid) != out) and (two or apply(c, syms) != out)], 3)
    return p, ans, opts, syms, out, (c1 if two else None)

RULE = "The code tells where each output symbol comes from: the 1st digit is the input position that goes to the 1st output place, and so on."
for i, (n, diff) in enumerate([(4, "Easy"), (4, "Easy"), (4, "Medium"), (5, "Medium")]):
    p, ans, opts, syms, out, _ = switch_q(f"switch-{i + 1}", n, diff)
    assert apply(ans, syms) == out and sum(apply(o, syms) == out for o in opts) == 1
    M.add(f"switch-{i + 1}", "Switch Challenge",
          f"The operator '?' rearranges the input symbols into the output. Which code does the operator use? {RULE}",
          opts, ans, f"Output place 1 shows the input symbol from position {ans[0]}, place 2 from position {ans[1]}, and so on → code {ans}.", diff, p)
p, ans, opts, syms, out, c1 = switch_q("switch-5", 4, "Hard", two=True)
mid = apply(c1, syms); assert apply(ans, mid) == out and sum(apply(o, mid) == out for o in opts) == 1
M.add("switch-5", "Switch Challenge",
      f"The input passes through two operators. The first uses code {c1}. Which code does the second operator '?' use? {RULE}",
      opts, ans, f"First apply {c1} to get the middle row: {', '.join(mid)}. Comparing the middle row with the output gives the second code {ans}.", "Hard", p)

# ===================================================== 2. GAP (Latin square)
def latin(n):
    base = [[(r + c) % n for c in range(n)] for r in range(n)]
    rows = list(range(n)); cols = list(range(n)); rnd.shuffle(rows); rnd.shuffle(cols); sym = list(range(n)); rnd.shuffle(sym)
    return [[sym[base[r][c]] for c in cols] for r in rows]

def solutions(grid, n, limit=50):
    g = [r[:] for r in grid]; out = []
    def rec():
        if len(out) >= limit: return
        for r in range(n):
            for c in range(n):
                if g[r][c] is None:
                    for v in range(n):
                        if all(g[r][k] != v for k in range(n)) and all(g[k][c] != v for k in range(n)):
                            g[r][c] = v; rec(); g[r][c] = None
                    return
        out.append([x[:] for x in g])
    rec(); return out

GAP_USED = []
def gap_q(fmt, n, blanks, diff):
    while True:
        sol = latin(n); cells = [(r, c) for r in range(n) for c in range(n)]; rnd.shuffle(cells)
        g = [r[:] for r in sol]
        for (r, c) in cells[:blanks]: g[r][c] = None
        qr, qc = cells[0]
        if SHAPES[sol[qr][qc]] in GAP_USED: continue
        sols = solutions(g, n)
        if len({s[qr][qc] for s in sols}) == 1: break
    names = SHAPES[:n]; ans = names[sol[qr][qc]]; GAP_USED.append(ans)
    fig, ax = canvas(n, n, fw=3.2 + .25 * n)
    for r in range(n):
        for c in range(n):
            y = n - 1 - r
            ax.add_patch(Rectangle((c, y), 1, 1, fc="#fde2c8" if (r, c) == (qr, qc) else "white", ec="k", lw=1.5))
            if (r, c) == (qr, qc): ax.text(c + .5, y + .5, "?", ha="center", va="center", fontsize=20, weight="bold")
            elif g[r][c] is not None: shape(ax, names[g[r][c]], c + .5, y + .5, r=.3)
    ax.set_xlim(-.05, n + .05); ax.set_ylim(-.05, n + .05)
    p = M.save(fig, f"{fmt}.png")
    return p, ans, [x.capitalize() for x in names], len(sols)

for i, (n, b, diff) in enumerate([(4, 7, "Easy"), (4, 9, "Medium"), (4, 10, "Medium"), (5, 13, "Medium"), (5, 16, "Hard")]):
    p, ans, names, ns = gap_q(f"gap-{i + 1}", n, b, diff)
    M.add(f"gap-{i + 1}", "Gap Challenge",
          f"Each row and each column of the grid must contain each of these {n} symbols exactly once: {', '.join(x.lower() for x in names)}. Which symbol goes in the cell marked '?'?",
          names, ans.capitalize(), f"Check the row and the column of '?': the only symbol that is missing from both (and keeps the rest of the grid solvable) is the {ans}.", diff, p)

# ===================================================== 3. MOTION
DIRS = [(1, 0), (-1, 0), (0, 1), (0, -1)]
def bfs(W, H, walls, ball, blocks, hole, cap=200000):
    start = (ball, frozenset(blocks)); seen = {start: 0}; q = collections.deque([start])
    while q:
        st = q.popleft(); d = seen[st]; b, bl = st
        if b == hole: return d
        occ = set(bl) | walls | {b}
        movers = [("ball", b)] + [("blk", x) for x in bl]
        for kind, (x, y) in movers:
            for dx, dy in DIRS:
                nx, ny = x + dx, y + dy
                if not (0 <= nx < W and 0 <= ny < H) or (nx, ny) in occ: continue
                if kind == "blk" and (nx, ny) == hole: continue
                ns = ((nx, ny), bl) if kind == "ball" else (b, (bl - {(x, y)}) | {(nx, ny)})
                if ns not in seen:
                    seen[ns] = d + 1
                    if len(seen) > cap: return None
                    q.append(ns)
    return None

def motion_q(fmt, W, H, nwall, nblk, lo, hi, diff):
    while True:
        cells = [(x, y) for x in range(W) for y in range(H)]; rnd.shuffle(cells)
        ball, hole = cells[0], cells[1]; walls = set(cells[2:2 + nwall]); blocks = set(cells[2 + nwall:2 + nwall + nblk])
        if abs(ball[0] - hole[0]) + abs(ball[1] - hole[1]) < 3: continue
        d = bfs(W, H, walls, ball, blocks, hole)
        if d is not None and lo <= d <= hi and d > abs(ball[0] - hole[0]) + abs(ball[1] - hole[1]): break
    fig, ax = canvas(W, H, fw=.75 * W + .6)
    for x in range(W):
        for y in range(H):
            fc = "#7a7a7a" if (x, y) in walls else "#f3f3f3"
            ax.add_patch(Rectangle((x, y), 1, 1, fc=fc, ec="#bbb"))
    for (x, y) in blocks: ax.add_patch(Rectangle((x + .08, y + .08), .84, .84, fc=COL[1], ec="#a0521b", lw=1.5))
    ax.add_patch(Circle((hole[0] + .5, hole[1] + .5), .32, fc="black")); ax.add_patch(Circle((ball[0] + .5, ball[1] + .5), .3, fc=COL[0], ec="navy", lw=1.5))
    ax.set_xlim(-.05, W + .05); ax.set_ylim(-.05, H + .05)
    p = M.save(fig, f"{fmt}.png")
    return p, d, abs(ball[0] - hole[0]) + abs(ball[1] - hole[1])

MRULE = ("Move the blue ball into the black hole in the fewest moves. In one move you can push the ball or any orange block one cell "
         "up, down, left or right into an empty cell. Grey cells are fixed walls. Blocks cannot enter the hole.")
used = set()
for i, (W, H, nw, nb, lo, hi, diff) in enumerate([(4, 4, 2, 2, 4, 6, "Easy"), (4, 4, 2, 4, 5, 8, "Medium"), (5, 4, 3, 5, 6, 9, "Medium"), (5, 5, 4, 7, 7, 11, "Hard"), (5, 5, 3, 9, 8, 13, "Hard")]):
    while True:
        p, d, man = motion_q(f"motion-{i + 1}", W, H, nw, nb, lo, hi, diff)
        if d not in used: used.add(d); break
    opts = [str(d), str(d + 1), str(d - 1), str(d + 2)]
    M.add(f"motion-{i + 1}", "Motion Challenge", MRULE + " What is the minimum number of moves?",
          opts, str(d), f"The ball is {man} cells from the hole, but blocks are in the way and must be moved aside. A full search of all positions shows the shortest solution takes {d} moves.", diff, p)

# ===================================================== 4. GRID (symmetry)
def rand_grid(n, k):
    g = [[0] * n for _ in range(n)]
    for (r, c) in rnd.sample([(r, c) for r in range(n) for c in range(n)], k): g[r][c] = 1
    return g
def vsym(g): return all(r == r[::-1] for r in g)
def hsym(g): return g == g[::-1]
def rsym(g): return g == [r[::-1] for r in g[::-1]]
def make_sym(n, kind):
    g = [[0] * n for _ in range(n)]
    for r in range(n):
        for c in range(n):
            if rnd.random() < .33:
                g[r][c] = 1
                if kind in ("v", "both"): g[r][n - 1 - c] = 1
                if kind in ("h", "both"): g[n - 1 - r][c] = 1
                if kind == "both": g[n - 1 - r][n - 1 - c] = 1
                if kind == "rot": g[n - 1 - r][n - 1 - c] = 1
    return g
def spoil(g):
    n = len(g); h = [r[:] for r in g]; r, c = rnd.randrange(n), rnd.randrange(n); h[r][c] ^= 1; return h

def draw_panels(fmt, gs, n, axis=None):
    fig, axs = plt.subplots(1, 4, figsize=(7.6, 2.3))
    for ax, g, l in zip(axs, gs, "ABCD"):
        ax.set_aspect("equal"); ax.axis("off")
        for r in range(n):
            for c in range(n): ax.add_patch(Rectangle((c, n - 1 - r), 1, 1, fc=COL[0] if g[r][c] else "white", ec="#888"))
        if axis == "v": ax.plot([n / 2, n / 2], [-.3, n + .3], color=COL[3], ls="--", lw=1.5)
        if axis == "h": ax.plot([-.3, n + .3], [n / 2, n / 2], color=COL[3], ls="--", lw=1.5)
        ax.set_xlim(-.4, n + .4); ax.set_ylim(-.4, n + .4); ax.set_title(l, weight="bold")
    return M.save(fig, f"{fmt}.png")

def grid_q(fmt, n, test, kind, axis, diff, text, expl, want_true=True):
    while True:
        good = make_sym(n, kind)
        if not test(good) or sum(map(sum, good)) < n: continue
        bad = [spoil(good) for _ in range(3)]
        if not want_true: break
        if all(not test(b) for b in bad) and len({str(b) for b in bad}) == 3: break
    if not want_true:   # three symmetric, one not
        sy = [make_sym(n, kind) for _ in range(3)]
        if not all(test(s) for s in sy): return grid_q(fmt, n, test, kind, axis, diff, text, expl, False)
        bad1 = spoil(sy[0])
        if test(bad1) or len({str(x) for x in sy}) < 3: return grid_q(fmt, n, test, kind, axis, diff, text, expl, False)
        panels = sy + [bad1]
    else:
        panels = [good] + bad
    order = list(range(4)); rnd.shuffle(order); panels = [panels[k] for k in order]
    target = order.index(0 if want_true else 3); ans = "ABCD"[target]
    assert sum((test(p_) == want_true) for p_ in panels) == 1 and (test(panels[target]) == want_true)
    p = draw_panels(fmt, panels, n, axis)
    M.add(fmt, "Grid Challenge (Symmetry)", text, ["A", "B", "C", "D"], ans, expl.format(ans=ans), diff, p, fixed=True)

grid_q("grid-vertical", 5, vsym, "v", "v", "Easy", "Which grid is symmetric about the dashed vertical line (its left half is a mirror image of its right half)?",
       "Fold grid {ans} along the dashed line: every shaded cell meets a shaded cell. In each other grid one cell has no mirror partner.")
grid_q("grid-horizontal", 5, hsym, "h", "h", "Easy", "Which grid is symmetric about the dashed horizontal line (top half mirrors the bottom half)?",
       "Fold grid {ans} along the dashed line: the top and bottom halves match exactly. The others each have one unmatched cell.")
grid_q("grid-not-symmetric", 6, vsym, "v", "v", "Medium", "Three of the grids are symmetric about the dashed vertical line. Which grid is NOT symmetric?",
       "In grid {ans} one shaded cell has no shaded mirror cell on the other side of the line, so it is not symmetric.", want_true=False)
grid_q("grid-both-axes", 6, lambda g: vsym(g) and hsym(g), "both", None, "Hard", "Which grid is symmetric about BOTH its vertical and its horizontal centre lines?",
       "Only grid {ans} matches when folded left-to-right and also top-to-bottom. Each other grid fails at one cell.")
grid_q("grid-rotation", 6, rsym, "rot", None, "Hard", "Which grid looks exactly the same after it is turned upside down (rotated by 180°)?",
       "In grid {ans}, every shaded cell has a shaded partner at the opposite position through the centre, so a 180° turn leaves it unchanged.")

# ===================================================== 5. INDUCTIVE (odd one out)
ATTR = ["shape", "count", "fill", "color"]
def ind_q(fmt, rule, diff):
    def vals():
        t = [{} for _ in range(5)]
        sh = rnd.sample(["circle", "square", "triangle", "star"], 3)
        for a in ATTR:
            if a == rule: continue
            if a == "shape": pat = [sh[0], sh[0], sh[1], sh[1], sh[2]]  # no 4-1 split
            elif a == "count": pat = rnd.sample([1, 2, 3, 4, 5], 5) if rule != "parity" else None
            elif a == "fill": pat = [True, True, True, False, False]
            else: pat = [COL[0], COL[0], COL[3], COL[3], COL[2]]
            if pat is None: continue
            rnd.shuffle(pat)
            for i in range(5): t[i][a] = pat[i]
        return t, sh
    t, sh = vals(); odd = rnd.randrange(5)
    if rule == "shape":
        main, other = rnd.sample(["circle", "square", "triangle", "star", "hexagon"], 2)
        for i in range(5): t[i]["shape"] = other if i == odd else main
    elif rule == "fill":
        for i in range(5): t[i]["fill"] = i != odd
    elif rule == "color":
        for i in range(5): t[i]["color"] = COL[1] if i == odd else COL[0]
    elif rule == "parity":
        odds = rnd.sample([1, 3, 5], 3) + [rnd.choice([1, 3, 5])]; ev = rnd.choice([2, 4])
        cnts = odds[:]; cnts.insert(odd, ev)
        for i in range(5): t[i]["count"] = cnts[i]
    elif rule == "sides":   # number of shapes equals the number of sides of the shape (circle excluded)
        sides = {"triangle": 3, "square": 4, "hexagon": 6}
        for i in range(5):
            s_ = rnd.choice(list(sides)); t[i]["shape"] = s_; t[i]["count"] = sides[s_] if i != odd else sides[s_] - 1
    # ambiguity check: no other attribute (or parity) singles out exactly one tile
    def singles(key):
        c = collections.Counter(key(x) for x in t); return [i for i in range(5) if c[key(t[i])] == 1] if sorted(c.values()) == [1, 4] else []
    keys = {"shape": lambda x: x["shape"], "fill": lambda x: x["fill"], "color": lambda x: x["color"], "parity": lambda x: x["count"] % 2, "count": lambda x: x["count"]}
    flagged = {k: singles(f) for k, f in keys.items()}
    others = [k for k, v in flagged.items() if v and v != [odd] and not (rule == "sides" and k in ("count", "parity"))]
    if others or (rule != "sides" and flagged.get(rule if rule != "parity" else "parity") != [odd]): return ind_q(fmt, rule, diff)
    if rule == "sides" and any(x["count"] + (1 if i == odd else 0) != {"triangle": 3, "square": 4, "hexagon": 6}[x["shape"]] for i, x in enumerate(t)): return ind_q(fmt, rule, diff)
    fig, axs = plt.subplots(1, 5, figsize=(8.4, 2.1))
    for ax, x, l in zip(axs, t, "ABCDE"):
        ax.set_aspect("equal"); ax.axis("off"); ax.set_xlim(0, 3); ax.set_ylim(0, 3)
        ax.add_patch(Rectangle((0.05, 0.05), 2.9, 2.9, fc="white", ec="#999"))
        n = x["count"]; pos = [(.75 + (k % 3) * .75, 2.2 - (k // 3) * .9) for k in range(n)]
        if n <= 3: pos = [(.6 + k * .9 if n == 3 else 1.5 + (k - (n - 1) / 2) * .9, 1.5) for k in range(n)]
        for (px, py) in pos: shape(ax, x["shape"], px, py, r=.28, color=x.get("color", COL[0]), filled=x.get("fill", True))
        ax.set_title(l, weight="bold")
    p = M.save(fig, f"{fmt}.png"); ans = "ABCDE"[odd]
    return p, ans

IND = {"shape": ("Four figures use the same kind of shape; figure {a} uses a different shape.", "Easy"),
       "color": ("Four figures have shapes of the same colour; figure {a} has a different colour. Shape, number and fill are mixed in all figures, so they are not the rule.", "Easy"),
       "fill": ("In four figures the shapes are solid (filled); in figure {a} they are hollow.", "Medium"),
       "parity": ("Count the shapes: four figures have an odd number of shapes, figure {a} has an even number.", "Medium"),
       "sides": ("In four figures the number of shapes equals the number of sides of the shape (3 triangles, 4 squares, 6 hexagons). Figure {a} breaks this rule.", "Hard")}
for rule, (ex, diff) in IND.items():
    p, ans = ind_q(f"inductive-{rule}", rule, diff)
    M.add(f"inductive-{rule}", "Inductive Logical Thinking",
          "Four of the five figures follow the same rule. Which figure does NOT follow the rule?", ["A", "B", "C", "D", "E"], ans, ex.format(a=ans), diff, p)

# ===================================================== 6. DIGIT
TEMPL = [("(a + b) × c", lambda a, b, c, d: (a + b) * c, 3), ("a × b − c", lambda a, b, c, d: a * b - c, 3),
         ("a × b + c − d", lambda a, b, c, d: a * b + c - d, 4), ("a × (b + c) − d", lambda a, b, c, d: a * (b + c) - d, 4),
         ("(a − b) × c + d", lambda a, b, c, d: (a - b) * c + d, 4)]
def digit_q(fmt, idx, diff, want_sols):
    expr, f, k = TEMPL[idx]; cand = []
    for T in range(5, 160):
        sols = [s for s in itertools.permutations(range(1, 10), k) if f(*(list(s) + [0] * (4 - k))) == T]
        if not (want_sols[0] <= len(sols) <= want_sols[1]): continue
        for pos in range(k):
            vals = {s[pos] for s in sols}
            if len(vals) == 1: cand.append((T, pos, vals.pop(), len(sols)))
    T, pos, val, ns = rnd.choice(cand)
    boxes = ["□"] * k; letters = "abcd"[:k]
    shown = expr
    fig, ax = plt.subplots(figsize=(6, 1.4)); ax.axis("off"); ax.set_xlim(0, 10); ax.set_ylim(0, 2)
    toks = []; i = 0
    for ch in expr:
        if ch in letters: toks.append(("box", letters.index(ch)))
        elif ch != " ": toks.append(("t", ch))
    toks += [("t", "="), ("t", str(T))]
    x = .3
    for kind, v in toks:
        if kind == "box":
            ax.add_patch(Rectangle((x, .45), 1, 1.1, fc="#fde2c8" if v == pos else "white", ec="k", lw=2))
            if v == pos: ax.text(x + .5, 1, "?", ha="center", va="center", fontsize=20, weight="bold")
            x += 1.25
        else:
            w = .55 * len(v) + .1
            ax.text(x + w / 2, 1, v, ha="center", va="center", fontsize=20); x += w + .15
    ax.set_xlim(0, x + .2)
    p = M.save(fig, f"{fmt}.png")
    others = rnd.sample([d for d in range(1, 10) if d != val], 3)
    sol_ex = [s for s in itertools.permutations(range(1, 10), k) if f(*(list(s) + [0] * (4 - k))) == T][0]
    return p, val, others, T, ns, sol_ex

for i, (diff, ws) in enumerate([("Easy", (1, 4)), ("Easy", (2, 8)), ("Medium", (2, 12)), ("Hard", (2, 60)), ("Hard", (2, 40))]):
    p, val, others, T, ns, ex = digit_q(f"digit-{i + 1}", i, diff, ws)
    M.add(f"digit-{i + 1}", "Digit Challenge",
          "Fill every box with a different digit from 1 to 9 so that the equation is true (brackets are worked out first). Which digit must go in the box marked '?'?",
          [str(val)] + [str(o) for o in others], str(val),
          f"Trying all possibilities gives {ns} valid way(s) to fill the boxes (for example {', '.join(map(str, ex))}), and in every one of them the '?' box holds {val}.", diff, p)

M.finish()
