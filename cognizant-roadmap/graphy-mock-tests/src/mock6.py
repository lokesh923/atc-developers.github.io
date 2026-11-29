import sys, math, itertools
from fractions import Fraction as F
from common import Mock, plt, COL
from matplotlib.patches import Circle, Polygon, Wedge
M = Mock(6, sys.argv[1] if len(sys.argv) > 1 else "out")

# Bubble chart
prods = {"A": (200, 30, 12), "B": (350, 18, 20), "C": (500, 12, 25), "D": (150, 45, 8), "E": (420, 15, 18)}
fig, ax = plt.subplots(figsize=(6.2, 4))
for (k, (x, y, m)), c in zip(prods.items(), COL):
    ax.scatter(x, y, s=m * 60, color=c, alpha=.6, edgecolor="k"); ax.text(x, y, k, ha="center", va="center", weight="bold")
ax.text(1.03, .5, "\n".join(f"{k}: Rs. {x}, {y}k units,\n    margin {m}%" for k, (x, y, m) in prods.items()), transform=ax.transAxes, va="center", fontsize=9, family="DejaVu Sans Mono")
ax.set_xlabel("Price per unit (Rs.)"); ax.set_ylabel("Units sold (thousands)"); ax.set_xlim(80, 580); ax.set_ylim(0, 58); ax.grid(alpha=.3)
ax.set_title("Price, sales and profit margin of five products\n(bubble size = profit margin)", fontsize=11)
p = M.save(fig, "bubble.png")
rev = {k: x * y for k, (x, y, m) in prods.items()}; best = max(rev, key=rev.get); assert best == "D" and sorted(rev.values())[-2] == 6300
M.add("di-bubble-revenue", "Data Interpretation – Bubble Chart",
      "The bubble chart shows the price and units sold of five products (bubble size shows profit margin). Which product earned the highest sales revenue?",
      ["D", "B", "E", "C"], "D",
      "Revenue = price × units (Rs. thousand): A 6,000, B 6,300, C 6,000, D 150 × 45 = 6,750, E 6,300. Highest is D. (Bubble size is not needed.)", "Medium", p)

# Ogive
up = [10, 20, 30, 40, 50, 60]; cf = [5, 17, 38, 60, 72, 80]
fig, ax = plt.subplots(figsize=(6, 3.8)); ax.plot([0] + up, [0] + cf, marker="o", color=COL[0])
for x, y in zip(up, cf): ax.annotate(y, (x, y), textcoords="offset points", xytext=(-12, 6), weight="bold")
ax.set_xlabel("Height (cm) – less than"); ax.set_ylabel("Cumulative number of plants"); ax.set_xticks([0] + up); ax.set_ylim(0, 90); ax.grid(alpha=.3)
ax.set_title("'Less than' cumulative frequency curve of 80 plants")
p = M.save(fig, "ogive.png")
assert cf[3] - cf[1] == 43
M.add("di-ogive-range", "Data Interpretation – Cumulative Frequency",
      "The graph shows the cumulative number of plants with height less than a given value. How many plants have a height of at least 20 cm but less than 40 cm?",
      ["43", "38", "22", "60"], "43",
      "Less than 40 cm = 60 plants; less than 20 cm = 17 plants. Between 20 and 40 cm = 60 − 17 = 43.", "Medium", p)

# Waterfall
steps = [("Opening", 50), ("Sales", 30), ("Salaries", -18), ("Rent", -12), ("Interest", 8), ("Tax", -15)]
fig, ax = plt.subplots(figsize=(6.4, 3.9)); run = 0
for i, (lab, v) in enumerate(steps):
    if i == 0: ax.bar(i, v, color=COL[0]); run = v; ax.text(i, v + 1.5, v, ha="center", weight="bold"); continue
    base = run if v > 0 else run + v
    ax.bar(i, abs(v), bottom=base, color=COL[2] if v > 0 else COL[3]); ax.text(i, base + abs(v) + 1.5, f"{v:+d}", ha="center", weight="bold"); run += v
ax.bar(len(steps), run, color="#cccccc", hatch="//", edgecolor="#777"); ax.text(len(steps), run + 1.5, "?", ha="center", weight="bold", fontsize=13)
ax.set_xticks(range(len(steps) + 1)); ax.set_xticklabels([s[0] for s in steps] + ["Closing"]); ax.set_ylim(0, 95); ax.set_ylabel("Rs. lakh")
ax.set_title("Cash flow of a company in a month (waterfall chart)")
p = M.save(fig, "waterfall.png")
close = sum(v for _, v in steps); assert close == 43 and F(close, 50) * 100 == 86
M.add("di-waterfall-closing", "Data Interpretation – Waterfall Chart",
      "The waterfall chart starts with the opening cash balance and shows each increase (green) and decrease (red) during the month. The closing balance is what percentage of the opening balance?",
      ["86%", "14%", "116%", "74%"], "86%",
      "Closing = 50 + 30 − 18 − 12 + 8 − 15 = 43 lakh. 43/50 × 100 = 86%.", "Medium", p)

# Pictograph
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]; icons = [3.5, 5, 2.5, 4, 6]
fig, ax = plt.subplots(figsize=(6, 3.4)); ax.set_aspect("equal"); ax.axis("off")
for r, (d, n) in enumerate(zip(days, icons)):
    y = 4 - r; ax.text(-0.4, y, d, ha="right", va="center", weight="bold")
    for k in range(int(n)): ax.add_patch(Circle((k * 1.1 + .5, y), .42, color=COL[1]))
    if n % 1: ax.add_patch(Wedge((int(n) * 1.1 + .5, y), .42, 90, 270, color=COL[1]))
ax.text(3.5, -1.1, "One full circle = 8 bicycles (half circle = 4)", ha="center", style="italic")
ax.set_xlim(-1.6, 7.2); ax.set_ylim(-1.6, 4.7); ax.set_title("Bicycles sold by a shop")
p = M.save(fig, "pictograph.png")
avg = F(sum(F(i).limit_denominator(2) for i in icons) * 8, 5); assert avg == F(168, 5)
M.add("di-pictograph-average", "Data Interpretation – Pictograph",
      "The pictograph shows the bicycles sold by a shop on five days. What is the average number of bicycles sold per day?",
      ["33.6", "21", "42", "30.4"], "33.6",
      "Circles: 3.5 + 5 + 2.5 + 4 + 6 = 21 → 21 × 8 = 168 bicycles. Average = 168/5 = 33.6.", "Easy", p)

# Parallel chords
fig, ax = plt.subplots(figsize=(4, 4)); ax.set_aspect("equal"); ax.axis("off")
ax.add_patch(Circle((0, 0), 13, fill=False, lw=2)); ax.plot([-12, 12], [5, 5], color=COL[0], lw=2.5); ax.plot([-5, 5], [-12, -12], color=COL[3], lw=2.5)
ax.plot(0, 0, "ko"); ax.text(-1.2, -1.8, "O", weight="bold"); ax.plot([0, 12], [0, 5], "k:", lw=1); ax.text(6.4, 1.6, "13 cm", fontsize=9)
ax.text(0, 6, "AB = 24 cm", ha="center", color=COL[0], weight="bold"); ax.text(0, -11, "CD = 10 cm", ha="center", color=COL[3], weight="bold")
ax.annotate("", (-9, 5), (-9, -12), arrowprops=dict(arrowstyle="<->")); ax.text(-8.6, -4, "?", fontsize=13, weight="bold")
ax.set_xlim(-14.5, 14.5); ax.set_ylim(-14.5, 14.5)
p = M.save(fig, "chords.png")
d1 = math.isqrt(13 ** 2 - 12 ** 2); d2 = math.isqrt(13 ** 2 - 5 ** 2); assert (d1, d2) == (5, 12) and d1 + d2 == 17
M.add("geo-parallel-chords", "Geometry – Circles (Figure)",
      "In a circle of radius 13 cm with centre O, two parallel chords AB = 24 cm and CD = 10 cm lie on opposite sides of the centre. What is the distance between the chords?",
      ["17 cm", "7 cm", "12 cm", "15 cm"], "17 cm",
      "Distance of a chord from the centre = √(r² − (half chord)²). AB: √(169 − 144) = 5 cm. CD: √(169 − 25) = 12 cm. Opposite sides → 5 + 12 = 17 cm.", "Medium", p)

# Counting triangles
fig, ax = plt.subplots(figsize=(4.6, 3.8)); ax.set_aspect("equal"); ax.axis("off")
A = (4, 8); base = [0, 2, 4, 6, 8]; hy = 4
for bx in base: ax.plot([A[0], bx], [A[1], 0], "k", lw=1.6)
ax.plot([0, 8], [0, 0], "k", lw=1.6); ax.plot([2, 6], [hy, hy], "k", lw=1.6)
ax.set_xlim(-.5, 8.5); ax.set_ylim(-.5, 8.5)
p = M.save(fig, "triangles.png")
pts = {"A": A}
for i, bx in enumerate(base): pts[f"B{i}"] = (bx, 0); pts[f"H{i}"] = (A[0] + (bx - A[0]) / 2, hy)
lines = [{"A", f"H{i}", f"B{i}"} for i in range(5)] + [{f"B{i}" for i in range(5)}, {f"H{i}" for i in range(5)}]
def col(a, b): return any(a in L and b in L for L in lines)
tri = sum(1 for a, b, c in itertools.combinations(pts, 3) if col(a, b) and col(b, c) and col(a, c) and not any({a, b, c} <= L for L in lines))
assert tri == 20
M.add("count-triangles-figure", "Counting Figures",
      "How many triangles are there in the figure?", ["20", "10", "16", "24"], "20",
      "From the top vertex there are 5 lines, so any 2 of them form a triangle with a horizontal line: C(5,2) = 10 triangles with the base and 10 with the middle line. Total = 20.", "Hard", p)

# Speed-time graph
fig, ax = plt.subplots(figsize=(6, 3.5)); T = [0, 10, 40, 55]; Vv = [0, 20, 20, 0]
ax.plot(T, Vv, color=COL[0], lw=2, marker="o"); ax.fill_between(T, Vv, alpha=.15, color=COL[0])
ax.set_xticks(T); ax.set_yticks([0, 10, 20]); ax.set_xlabel("Time (seconds)"); ax.set_ylabel("Speed (m/s)"); ax.set_ylim(0, 26); ax.grid(alpha=.3)
ax.set_title("Speed–time graph of a car")
p = M.save(fig, "speed_time.png")
dist = F(1, 2) * 10 * 20 + 30 * 20 + F(1, 2) * 15 * 20; assert dist == 850
M.add("di-speed-time-area", "Speed, Time & Distance (Graph)",
      "The graph shows the speed of a car over 55 seconds. What total distance does the car travel?",
      ["850 m", "1,100 m", "700 m", "950 m"], "850 m",
      "Distance = area under the graph = ½ × 10 × 20 + 30 × 20 + ½ × 15 × 20 = 100 + 600 + 150 = 850 m.", "Medium", p)

# Ratio line
yy = ["2021", "2022", "2023", "2024", "2025"]; ratio = [0.8, 1.2, 1.0, 1.5, 1.25]
fig, ax = plt.subplots(figsize=(6, 3.6)); ax.plot(yy, ratio, marker="D", color=COL[6], lw=2)
for x, y in zip(yy, ratio): ax.annotate(y, (x, y), textcoords="offset points", xytext=(0, 8), ha="center", weight="bold")
ax.axhline(1, color="#999", ls="--", lw=1); ax.set_ylim(0.5, 1.8); ax.set_ylabel("Exports ÷ Imports"); ax.grid(alpha=.3)
ax.set_title("Ratio of exports to imports of a company")
p = M.save(fig, "ratio_line.png")
exp24 = 240 * F(3, 2); imp25 = exp24 / F(5, 4); assert exp24 == 360 and imp25 == 288
M.add("di-ratio-line", "Data Interpretation – Ratio Graph",
      "The graph shows the ratio of exports to imports of a company. Imports in 2024 were Rs. 240 crore, and exports in 2025 were the same as in 2024. What were the imports in 2025?",
      ["Rs. 288 crore", "Rs. 300 crore", "Rs. 240 crore", "Rs. 270 crore"], "Rs. 288 crore",
      "Exports 2024 = 1.5 × 240 = 360 crore = exports 2025. Imports 2025 = 360/1.25 = Rs. 288 crore.", "Hard", p)

# ---------- text questions ----------
pop = 50000 * F(11, 10) * F(9, 10) * F(6, 5); assert pop == 59400
M.add("pct-population-three-years", "Percentage – Population",
      "The population of a town is 50,000. It increases by 10% in the first year, decreases by 10% in the second year and increases by 20% in the third year. What is the population after 3 years?",
      ["59,400", "60,000", "60,500", "58,800"], "59,400",
      "50,000 × 1.1 × 0.9 × 1.2 = 59,400.", "Easy")

assert F(15 - 12, 12) == F(1, 4)
M.add("pl-cp-of-x-sp-of-y", "Profit & Loss",
      "The cost price of 15 articles is equal to the selling price of 12 articles. What is the profit percentage?",
      ["25%", "20%", "30%", "33.33%"], "25%",
      "Let each CP = 1. SP of 12 = 15, so SP of 1 = 1.25. Profit = 25%.", "Easy")

pay = F(3, 4) * F(9, 10); assert 1 - pay == F(325, 1000)
M.add("disc-buy3-get1-extra", "Discount",
      "A store offers 'Buy 3, Get 1 free' and then gives an extra 10% off the bill. What is the effective discount on 4 items?",
      ["32.5%", "35%", "25%", "30%"], "32.5%",
      "You pay for 3 of 4 → 75% of the price. After an extra 10% off: 0.75 × 0.9 = 0.675. Effective discount = 32.5%.", "Medium")

x = F(6450) / (4 + F(5, 100) * (3 + 2 + 1)); assert x == 1500
M.add("si-equal-instalments", "Simple Interest – Instalments",
      "What equal annual instalment will repay a debt of Rs. 6,450 due in 4 years, at 5% per annum simple interest?",
      ["Rs. 1,500", "Rs. 1,612.50", "Rs. 1,450", "Rs. 1,600"], "Rs. 1,500",
      "Each instalment x earns interest until the due date: for 3, 2, 1 and 0 years. Total = 4x + x × 5% × (3 + 2 + 1) = 4.3x = 6450 → x = Rs. 1,500.", "Hard")

A_ = 60000 * 12; B_ = 80000 * 6 + 60000 * 6; shareA = F(26000 * A_, A_ + B_); assert shareA == 12000
M.add("partnership-withdrawal", "Partnership",
      "A invests Rs. 60,000 and B Rs. 80,000 at the start of a year. After 6 months B withdraws Rs. 20,000. Out of a year-end profit of Rs. 26,000, what is A's share?",
      ["Rs. 12,000", "Rs. 14,000", "Rs. 13,000", "Rs. 11,000"], "Rs. 12,000",
      "A = 60,000 × 12 = 7,20,000. B = 80,000 × 6 + 60,000 × 6 = 8,40,000. Ratio 6 : 7. A = 6/13 × 26,000 = Rs. 12,000.", "Medium")

mp = math.isqrt(8 * 18); tp = F(6 * 6, 4); assert mp == 12 and tp == 9 and mp + tp == 21
M.add("ratio-mean-third-proportional", "Ratio & Proportion",
      "What is the sum of the mean proportional between 8 and 18 and the third proportional to 4 and 6?",
      ["21", "24", "20", "18"], "21",
      "Mean proportional = √(8 × 18) = 12. Third proportional to 4 and 6 = 6²/4 = 9. Sum = 21.", "Medium")

odd = [33 + 2 * k for k in range(-3, 4)]; assert sum(odd) == 7 * 33 and max(odd) == 39
M.add("avg-consecutive-odd", "Averages",
      "The average of 7 consecutive odd numbers is 33. What is the largest of them?",
      ["39", "41", "37", "45"], "39",
      "The middle (4th) number equals the average, 33. The largest is 3 steps of 2 higher: 33 + 6 = 39.", "Easy")

tot = (F(1, 12) + F(1, 15) + F(1, 20)) / 2; a_ = tot - F(1, 15); assert tot == F(1, 10) and 1 / a_ == 30
M.add("work-pairwise-rates", "Time & Work",
      "A and B together can do a job in 12 days, B and C together in 15 days, and C and A together in 20 days. In how many days can A alone do it?",
      ["30 days", "20 days", "60 days", "40 days"], "30 days",
      "Adding: 2(A + B + C) = 1/12 + 1/15 + 1/20 = 1/5, so A + B + C = 1/10. A = 1/10 − (B + C) = 1/10 − 1/15 = 1/30 → 30 days.", "Medium")

t = F(20) / (F(4, 3) - 1); assert t == 60
M.add("tsd-fraction-of-speed", "Speed, Time & Distance",
      "Walking at 3/4 of his usual speed, a man reaches his office 20 minutes late. What is his usual time to reach the office?",
      ["60 minutes", "45 minutes", "80 minutes", "75 minutes"], "60 minutes",
      "At 3/4 speed, time becomes 4/3 of usual. Extra 1/3 of usual time = 20 min → usual time = 60 minutes.", "Easy")

c = sum(1 for n in range(1, 501) if n % 3 == 0 or n % 5 == 0); assert c == 233
M.add("num-divisible-3-or-5", "Number System – Counting",
      "How many numbers from 1 to 500 are divisible by 3 or 5?", ["233", "266", "200", "250"], "233",
      "Divisible by 3: 166. By 5: 100. By both (15): 33. Total = 166 + 100 − 33 = 233.", "Medium")

assert sum(k * k for k in range(1, 21)) == 2870
M.add("num-sum-of-squares", "Number System – Series Sum",
      "What is the value of 1² + 2² + 3² + … + 20²?", ["2870", "2970", "2670", "4410"], "2870",
      "Σn² = n(n + 1)(2n + 1)/6 = 20 × 21 × 41/6 = 2870.", "Easy")

xs = [x for x in range(-10, 11) if x + 3 == 5 * (x - 1)]; assert xs == [2]
M.add("alg-exponent-equation", "Indices & Surds",
      "If 2^(x + 3) = 32^(x − 1), what is x?", ["2", "3", "1", "4"], "2",
      "32 = 2⁵, so 2^(x + 3) = 2^(5x − 5) → x + 3 = 5x − 5 → x = 2.", "Easy")

assert sum(3 * 2 ** k for k in range(8)) == 765
M.add("gp-sum", "Progressions",
      "What is the sum of the first 8 terms of the series 3 + 6 + 12 + 24 + …?", ["765", "768", "381", "1533"], "765",
      "Geometric series with a = 3, r = 2: S₈ = 3(2⁸ − 1)/(2 − 1) = 3 × 255 = 765.", "Easy")

f = lambda x: 2 * x + 3; g = lambda x: x * x - 1; assert f(g(3)) - g(f(1)) == -5
M.add("alg-function-composition", "Functions",
      "If f(x) = 2x + 3 and g(x) = x² − 1, what is f(g(3)) − g(f(1))?", ["−5", "5", "−13", "11"], "−5",
      "g(3) = 8 → f(8) = 19. f(1) = 5 → g(5) = 24. 19 − 24 = −5.", "Medium")

n_ = next(n for n in range(4, 50) if n * (n - 3) // 2 == 54); assert n_ == 12
M.add("pnc-polygon-diagonals", "Permutation & Combination",
      "A polygon has 54 diagonals. How many sides does it have?", ["12", "9", "11", "14"], "12",
      "Diagonals = n(n − 3)/2 = 54 → n² − 3n − 108 = 0 → (n − 12)(n + 9) = 0 → n = 12.", "Medium")

assert sum(1 for a in range(1, 11) for b in range(1, 11) if 10 - a - b >= 1) == math.comb(9, 2) == 36
M.add("pnc-identical-distribution", "Permutation & Combination",
      "In how many ways can 10 identical chocolates be given to 3 children so that every child gets at least one?",
      ["36", "66", "45", "28"], "36",
      "Give one to each first; then share the remaining 7 freely, or directly use C(n − 1, r − 1) = C(9, 2) = 36.", "Hard")

assert F(3, 7) * F(2, 7) == F(6, 49)
M.add("prob-odds", "Probability – Odds",
      "The odds against event A are 4 : 3 and the odds in favour of event B are 2 : 5. If A and B are independent, what is the probability that both happen?",
      ["6/49", "5/49", "12/49", "1/7"], "6/49",
      "Odds against A 4 : 3 → P(A) = 3/7. Odds in favour of B 2 : 5 → P(B) = 2/7. P(both) = 3/7 × 2/7 = 6/49.", "Medium")

assert F(math.comb(6, 2) * math.comb(4, 2), math.comb(10, 4)) == F(3, 7)
M.add("prob-committee-exact", "Probability",
      "A group of 4 students is chosen at random from 6 boys and 4 girls. What is the probability that it has exactly 2 girls?",
      ["3/7", "2/7", "1/2", "4/7"], "3/7",
      "Favourable = C(6,2) × C(4,2) = 15 × 6 = 90. Total = C(10,4) = 210. Probability = 90/210 = 3/7.", "Medium")

meet = sum(1 for k in range(0, 100) if F(720 * k, 11) < 1440); assert meet == 22
M.add("clock-coincide-per-day", "Clocks",
      "How many times do the hour hand and the minute hand of a clock coincide in a day (24 hours)?",
      ["22", "24", "11", "44"], "22",
      "The hands coincide every 720/11 minutes, i.e. 11 times in 12 hours (not 12, because 11:00–1:00 has only one meeting at 12). In 24 hours: 22 times.", "Easy")

ser = [p * p for p in (2, 3, 5, 7, 11, 13)]; assert ser == [4, 9, 25, 49, 121, 169]
M.add("series-prime-squares", "Number Series",
      "Find the next number: 4, 9, 25, 49, 121, ?", ["169", "144", "196", "225"], "169",
      "These are squares of primes: 2², 3², 5², 7², 11², so next = 13² = 169.", "Easy")

side = 36 // 3; assert F(side * side, 4) == 36
M.add("mens-equilateral-perimeter", "Mensuration – Triangles",
      "The perimeter of an equilateral triangle is 36 cm. What is its area?", ["36√3 cm²", "48√3 cm²", "72 cm²", "54√3 cm²"], "36√3 cm²",
      "Side = 12 cm. Area = (√3/4) × 12² = 36√3 cm².", "Easy")

fr = {"5/7": F(5, 7), "7/9": F(7, 9), "9/11": F(9, 11), "4/5": F(4, 5)}; assert max(fr, key=fr.get) == "9/11"
M.add("num-largest-fraction", "Number System – Fractions",
      "Which of these fractions is the largest: 5/7, 7/9, 9/11, 4/5?", ["9/11", "4/5", "7/9", "5/7"], "9/11",
      "As decimals: 5/7 ≈ 0.714, 7/9 ≈ 0.778, 4/5 = 0.8, 9/11 ≈ 0.818. Largest = 9/11.", "Easy")

M.finish()
