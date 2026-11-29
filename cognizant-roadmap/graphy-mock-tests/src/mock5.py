import sys, math, heapq
import numpy as np
from fractions import Fraction as F
from common import Mock, plt, COL
from matplotlib.patches import Polygon, Rectangle, Wedge
M = Mock(5, sys.argv[1] if len(sys.argv) > 1 else "out")

# 100% stacked bar
off = ["P\n(800)", "Q\n(600)", "R\n(1,000)", "S\n(500)"]; tot = [800, 600, 1000, 500]
car = [30, 20, 35, 25]; metro = [45, 50, 40, 35]; bus = [25, 30, 25, 40]
fig, ax = plt.subplots(figsize=(6, 3.9)); bottom = np.zeros(4)
for arr, lab, c in [(car, "Car", COL[0]), (metro, "Metro", COL[1]), (bus, "Bus", COL[2])]:
    ax.bar(off, arr, bottom=bottom, color=c, label=lab)
    for i, v in enumerate(arr): ax.text(i, bottom[i] + v / 2, f"{v}%", ha="center", va="center", color="white", weight="bold")
    bottom += arr
ax.set_ylim(0, 100); ax.set_ylabel("% of employees"); ax.legend(ncol=3, loc="upper center", bbox_to_anchor=(.5, 1.13), fontsize=9)
ax.set_xlabel("Office (total employees)"); ax.set_title("How employees travel to work", pad=26)
p = M.save(fig, "stacked100.png")
mt = 800 * 45 // 100 + 1000 * 40 // 100; assert mt == 760
M.add("di-100pct-stacked", "Data Interpretation – 100% Stacked Bar",
      "The chart shows how the employees of four offices travel to work (total employees in brackets). How many employees of offices P and R together travel by Metro?",
      ["760", "720", "800", "850"], "760",
      "P: 45% of 800 = 360. R: 40% of 1,000 = 400. Together = 760.", "Easy", p)

# Scatter
pts = [(2, 45), (3, 52), (4, 74), (5, 68), (5, 78), (6, 72), (7, 80), (8, 85), (3, 71), (9, 90)]
fig, ax = plt.subplots(figsize=(6, 3.9)); ax.scatter(*zip(*pts), s=60, color=COL[0], zorder=3)
for x, y in pts: ax.annotate(f"({x}, {y})", (x, y), textcoords="offset points", xytext=(6, -12), fontsize=8)
ax.axhline(70, color=COL[3], ls=":", lw=1); ax.text(9.6, 70.8, "70", color=COL[3], fontsize=9)
ax.set_xlabel("Study hours per day"); ax.set_ylabel("Marks"); ax.set_xlim(1, 10.2); ax.set_ylim(40, 96); ax.grid(alpha=.3)
ax.set_title("Study hours and marks of 10 students")
p = M.save(fig, "scatter.png")
cnt = sum(1 for h, m in pts if h < 6 and m > 70); assert cnt == 3
M.add("di-scatter-condition", "Data Interpretation – Scatter Plot",
      "The scatter plot shows the daily study hours and the marks of 10 students. How many students scored more than 70 marks while studying fewer than 6 hours a day?",
      ["3", "2", "4", "5"], "3",
      "Students with fewer than 6 hours: (2,45), (3,52), (3,71), (4,74), (5,68), (5,78). Of these, more than 70 marks: (3,71), (4,74), (5,78) → 3.", "Easy", p)

# Pie in degrees
deg = {"Paper": 72, "Printing": 90, "Binding": 54, "Royalty": 54, "Transport": 36, "Promotion": 54}; assert sum(deg.values()) == 360
fig, ax = plt.subplots(figsize=(5.2, 4.3))
ax.pie(deg.values(), labels=[f"{k}\n{v}°" for k, v in deg.items()], colors=COL[:6], startangle=90, counterclock=False, wedgeprops=dict(edgecolor="white"))
ax.set_title("Cost of publishing a book\n(central angle of each sector in degrees)", fontsize=11)
p = M.save(fig, "pie_degrees.png")
roy = F(22500 * 54, 90); assert roy == 13500
M.add("di-pie-degrees", "Data Interpretation – Pie Chart (Degrees)",
      "The pie chart shows the costs of publishing a book, as central angles in degrees. If the printing cost is Rs. 22,500, how much is paid as royalty?",
      ["Rs. 13,500", "Rs. 15,000", "Rs. 12,000", "Rs. 16,200"], "Rs. 13,500",
      "Royalty : Printing = 54° : 90°. Royalty = 22,500 × 54/90 = Rs. 13,500.", "Medium", p)

# Heat-map table
prod = ["P1", "P2", "P3", "P4"]; qs = ["Q1", "Q2", "Q3", "Q4"]
val = np.array([[120, 135, 140, 150], [80, 92, 104, 112], [200, 210, 225, 230], [60, 66, 75, 81]])
fig, ax = plt.subplots(figsize=(5.2, 3.4)); ax.imshow(val, cmap="YlOrRd", aspect="auto")
for i in range(4):
    for j in range(4): ax.text(j, i, val[i, j], ha="center", va="center", weight="bold", color="white" if val[i, j] >= 180 else "black")
ax.set_xticks(range(4)); ax.set_xticklabels(qs); ax.set_yticks(range(4)); ax.set_yticklabels(prod); ax.set_title("Units sold by product and quarter (heat map)")
p = M.save(fig, "heatmap.png")
gr = {p_: F(int(r[3] - r[0]), int(r[0])) for p_, r in zip(prod, val)}; best = max(gr, key=gr.get); assert best == "P2" and gr["P2"] == F(2, 5) and gr["P4"] == F(7, 20)
M.add("di-heatmap-growth", "Data Interpretation – Heat Map",
      "The heat map shows the units sold of four products in four quarters. Which product had the highest percentage growth from Q1 to Q4?",
      ["P2", "P4", "P1", "P3"], "P2",
      "Growth Q1 → Q4: P1 30/120 = 25%, P2 32/80 = 40%, P3 30/200 = 15%, P4 21/60 = 35%. Highest is P2. (P3 has the most units but the least growth.)", "Medium", p)

# Coordinate geometry
V = [(1, 1), (8, 2), (6, 7), (2, 5)]
fig, ax = plt.subplots(figsize=(4.6, 4.2)); ax.add_patch(Polygon(V, closed=True, fc="#dbe5f4", ec=COL[0], lw=2))
for (x, y), l in zip(V, "ABCD"): ax.plot(x, y, "o", color=COL[3]); ax.annotate(f"{l}({x}, {y})", (x, y), textcoords="offset points", xytext=(6, 6), weight="bold")
ax.set_xlim(0, 10); ax.set_ylim(0, 9); ax.set_xticks(range(11)); ax.set_yticks(range(10)); ax.grid(alpha=.4); ax.set_aspect("equal"); ax.set_title("Quadrilateral ABCD on a grid")
p = M.save(fig, "coord.png")
area = F(abs(sum(V[i][0] * V[(i + 1) % 4][1] - V[(i + 1) % 4][0] * V[i][1] for i in range(4))), 2); assert area == F(51, 2)
M.add("coord-quad-area", "Coordinate Geometry (Figure)",
      "Find the area of the quadrilateral ABCD shown on the grid, with A(1, 1), B(8, 2), C(6, 7) and D(2, 5). (1 unit = 1 cm)",
      ["25.5 cm²", "30 cm²", "28 cm²", "22.5 cm²"], "25.5 cm²",
      "Shoelace formula: ½ |(1×2 − 8×1) + (8×7 − 6×2) + (6×5 − 2×7) + (2×1 − 1×5)| = ½ |−6 + 44 + 16 − 3| = ½ × 51 = 25.5 cm².", "Medium", p)

# Pentagon angles
fig, ax = plt.subplots(figsize=(4.4, 3.8)); ax.set_aspect("equal"); ax.axis("off")
P5 = [(0, 0), (6, 0), (7.5, 4), (3, 7), (-1.5, 4)]
ax.add_patch(Polygon(P5, closed=True, fc="#e7f3e4", ec="k", lw=2))
for (x, y), t, o in [((0, 0), "105°", (.9, .5)), ((6, 0), "115°", (-1.6, .5)), ((7.5, 4), "120°", (-1.9, 0)), ((3, 7), "x", (-.15, -1.3)), ((-1.5, 4), "x + 30°", (.6, -.1))]:
    ax.text(x + o[0], y + o[1], t, fontsize=12, weight="bold")
ax.set_xlim(-2.5, 8.5); ax.set_ylim(-1, 8)
p = M.save(fig, "pentagon.png")
x = F(540 - 105 - 115 - 120 - 30, 2); assert x == 85
M.add("geo-polygon-angles", "Geometry – Polygons (Figure)",
      "The figure shows a pentagon with its interior angles marked. What is the value of x?",
      ["85°", "95°", "90°", "80°"], "85°",
      "Sum of interior angles of a pentagon = (5 − 2) × 180° = 540°. 105 + 115 + 120 + x + x + 30 = 540 → 2x = 170 → x = 85°.", "Easy", p)

# Window: rectangle + semicircle
fig, ax = plt.subplots(figsize=(3.6, 4)); ax.set_aspect("equal"); ax.axis("off")
ax.add_patch(Rectangle((0, 0), 14, 10, fc="#d6ecf7", ec="k", lw=2)); ax.add_patch(Wedge((7, 10), 7, 0, 180, fc="#d6ecf7", ec="k", lw=2))
ax.plot([0, 14], [10, 10], "k--", lw=1); ax.text(7, -1.6, "14 cm", ha="center"); ax.text(-0.6, 5, "10 cm", ha="right", va="center")
ax.set_xlim(-5, 16); ax.set_ylim(-3, 18.5)
p = M.save(fig, "window.png")
ar = 14 * 10 + F(1, 2) * F(22, 7) * 49; assert ar == 217
M.add("mens-composite-window", "Mensuration – Composite Figure",
      "A window is a rectangle 14 cm wide and 10 cm high with a semicircle on top, as shown. What is the area of the window? (Take π = 22/7)",
      ["217 cm²", "294 cm²", "179 cm²", "248 cm²"], "217 cm²",
      "Rectangle = 14 × 10 = 140 cm². Semicircle (r = 7) = ½ × 22/7 × 49 = 77 cm². Total = 217 cm².", "Medium", p)

# Route map
pos = {"A": (0, 2), "B": (3, 4), "C": (3.5, 0.5), "D": (6.5, 2.8), "E": (9, 1)}
E_ = {("A", "B"): 40, ("A", "C"): 70, ("B", "C"): 25, ("B", "D"): 60, ("C", "D"): 30, ("C", "E"): 85, ("D", "E"): 35}
fig, ax = plt.subplots(figsize=(6.2, 3.4)); ax.axis("off")
for (u, v), w in E_.items():
    (x1, y1), (x2, y2) = pos[u], pos[v]; ax.plot([x1, x2], [y1, y2], color="#777", lw=2, zorder=1)
    ax.text((x1 + x2) / 2, (y1 + y2) / 2, f"{w} km", fontsize=9, ha="center", va="center", bbox=dict(fc="white", ec="none", pad=1))
for k, (x, y) in pos.items(): ax.scatter(x, y, s=500, color=COL[0], zorder=2); ax.text(x, y, k, color="white", weight="bold", ha="center", va="center", zorder=3)
ax.set_xlim(-.6, 9.6); ax.set_ylim(-.2, 4.7); ax.set_title("Road map between five towns")
p = M.save(fig, "route.png")
G = {}
for (u, v), w in E_.items(): G.setdefault(u, []).append((v, w)); G.setdefault(v, []).append((u, w))
dist = {"A": 0}; pq = [(0, "A")]
while pq:
    d, u = heapq.heappop(pq)
    for v, w in G[u]:
        if d + w < dist.get(v, 1e9): dist[v] = d + w; heapq.heappush(pq, (d + w, v))
assert dist["E"] == 130 and F(130, 52) == F(5, 2)
M.add("tsd-route-map", "Speed, Time & Distance (Map)",
      "The map shows the roads between five towns. A car goes from A to E by the shortest route at an average speed of 52 km/h. How long does the journey take?",
      ["2 h 30 min", "2 h 36 min", "2 h 15 min", "2 h 53 min"], "2 h 30 min",
      "Routes: A-B-C-D-E = 40 + 25 + 30 + 35 = 130 km (shortest); A-B-D-E = 135; A-C-D-E = 135; A-B-C-E = 150; A-C-E = 155. Time = 130/52 = 2.5 h = 2 h 30 min.", "Hard", p)

# ---------- text questions ----------
assert F(105, 100) ** 2 - 1 == F(1025, 10000)
M.add("pct-area-error", "Percentage – Measurement Error",
      "While measuring the side of a square, a 5% excess error is made. What is the percentage error in the calculated area?",
      ["10.25%", "10%", "5%", "11%"], "10.25%",
      "Area becomes 1.05² = 1.1025 times, so the error is 10.25%.", "Easy")

g = F(100, 10) / F(100, 12) - 1; assert g == F(1, 5)
M.add("pl-buy-n-sell-m", "Profit & Loss",
      "A vendor buys bananas at 12 for Rs. 100 and sells them at 10 for Rs. 100. What is his gain percentage?",
      ["20%", "16.67%", "25%", "18%"], "20%",
      "CP per banana = 100/12, SP = 100/10. Gain = (10 − 8.33)/8.33 = 1/5 = 20%.", "Easy")

P_ = F(6900) / (F(8, 100) * 2 + F(10, 100) * 3); assert P_ == 15000
M.add("si-changing-rate", "Simple Interest",
      "A sum earns a total simple interest of Rs. 6,900 in 5 years. The rate is 8% per annum for the first 2 years and 10% per annum for the next 3 years. What is the sum?",
      ["Rs. 15,000", "Rs. 14,000", "Rs. 16,000", "Rs. 13,800"], "Rs. 15,000",
      "Total interest rate over 5 years = 2 × 8% + 3 × 10% = 46%. 0.46P = 6900 → P = Rs. 15,000.", "Medium")

sal = F(40000, 10); rest = 40000 - sal; A_ = sal + rest * F(5, 8); assert A_ == 26500
M.add("partnership-working-partner", "Partnership",
      "A invests Rs. 50,000 and B invests Rs. 30,000 in a business. A manages it and gets 10% of the profit as salary; the rest is shared in the ratio of capital. Out of a profit of Rs. 40,000, how much does A get in all?",
      ["Rs. 26,500", "Rs. 25,000", "Rs. 22,500", "Rs. 28,000"], "Rs. 26,500",
      "Salary = 10% of 40,000 = 4,000. Remaining 36,000 shared 5 : 3 → A gets 22,500. Total for A = 4,000 + 22,500 = Rs. 26,500.", "Medium")

x_ = 2; assert F(15 - x_, 28 - x_) == F(20 - x_, 38 - x_)
M.add("ratio-subtract-to-proportion", "Ratio & Proportion",
      "What number must be subtracted from each of 15, 28, 20 and 38 so that the results are in proportion?",
      ["2", "3", "4", "5"], "2",
      "(15 − x)(38 − x) = (28 − x)(20 − x) → 570 − 53x = 560 − 48x → x = 2. Check: 13 : 26 = 18 : 36.", "Medium")

y = (50 - 3 * (0 + 1 + 2 + 3 + 4)) // 5; assert 5 * y + 30 == 50 and y == 4
M.add("ages-intervals-sum", "Ages",
      "Five children were born at intervals of 3 years each. The sum of their present ages is 50 years. How old is the youngest child?",
      ["4 years", "6 years", "8 years", "5 years"], "4 years",
      "Ages: y, y + 3, y + 6, y + 9, y + 12. Sum = 5y + 30 = 50 → y = 4 years.", "Easy")

assert F(40 * 52 + 78 - 38, 40) == 53
M.add("avg-wrong-entry", "Averages",
      "The average of 40 numbers was found to be 52. Later it was found that the number 78 was wrongly copied as 38. What is the correct average?",
      ["53", "51", "52.5", "54"], "53",
      "The total was short by 78 − 38 = 40. Correct average = 52 + 40/40 = 53.", "Easy")

a_ = F(1, 14) * F(2, 3); assert 1 / a_ == 21
M.add("work-efficiency-ratio", "Time & Work – Efficiency",
      "A is twice as efficient as B. Working together they finish a job in 14 days. In how many days can A alone finish it?",
      ["21 days", "42 days", "28 days", "18 days"], "21 days",
      "Rates are 2 : 1, so A does 2/3 of the combined rate 1/14 → A's rate = 1/21. A alone takes 21 days.", "Easy")

d = F(12 * 8 * 15 * 2, 16 * 6); assert d == 30
M.add("work-mdh-chain", "Time & Work – Man-Days",
      "12 men working 8 hours a day build a wall in 15 days. How many days will 16 men working 6 hours a day take to build two such walls?",
      ["30 days", "15 days", "20 days", "24 days"], "30 days",
      "M₁H₁D₁/W₁ = M₂H₂D₂/W₂ → 12 × 8 × 15 / 1 = 16 × 6 × D / 2 → D = 30 days.", "Medium")

stop = F(60 - 45, 60) * 60; assert stop == 15
M.add("tsd-stoppage", "Speed, Time & Distance",
      "Without stoppages a bus runs at 60 km/h; including stoppages its average speed is 45 km/h. For how many minutes per hour does the bus stop?",
      ["15 minutes", "12 minutes", "20 minutes", "10 minutes"], "15 minutes",
      "The bus loses 15 km of travel each hour. At 60 km/h, 15 km takes 15 minutes. So it stops 15 minutes per hour.", "Easy")

t = F(410 - 50, 50 + 40); dA = 50 + 50 * t; assert t == 4 and dA == 250
M.add("tsd-meet-late-start", "Speed, Time & Distance – Meeting",
      "Towns X and Y are 410 km apart. A car leaves X for Y at 50 km/h. One hour later another car leaves Y for X at 40 km/h. How far from X do they meet?",
      ["250 km", "200 km", "228 km", "160 km"], "250 km",
      "In the first hour the first car covers 50 km; 360 km remain. They close it at 90 km/h in 4 h. Distance from X = 50 + 50 × 4 = 250 km.", "Medium")

w = F(1, 4) / (1 + F(1, 4)); assert w == F(1, 5)
M.add("mix-milkman-water-gain", "Mixtures – Profit by Adding Water",
      "A milkman sells his milk at the cost price but mixes water in it and gains 25%. What percentage of the mixture is water?",
      ["20%", "25%", "15%", "12.5%"], "20%",
      "Selling at cost price with a 25% gain means for every 1 litre of milk he sells 1.25 litres of mixture. Water = 0.25/1.25 = 20% of the mixture.", "Medium")

n = next(v for v in range(5, 2000) if all(v % k == 4 for k in (6, 9, 15, 18)) and v % 7 == 0); assert n == 364
M.add("num-remainder-and-divisible", "LCM & HCF",
      "What is the smallest number that leaves a remainder of 4 when divided by 6, 9, 15 or 18, but is exactly divisible by 7?",
      ["364", "184", "454", "274"], "364",
      "LCM(6, 9, 15, 18) = 90, so the number is 90k + 4. Try k = 1, 2, 3, 4: 94, 184, 274, 364. 364 = 7 × 52 is the first divisible by 7.", "Hard")

num = next(10 * a + b for a in range(1, 10) for b in range(10) if a + b == 9 and (10 * b + a) - (10 * a + b) == 27); assert num == 36
M.add("num-two-digit-reverse", "Number System – Digits",
      "The sum of the digits of a two-digit number is 9. When the digits are reversed, the number increases by 27. What is the number?",
      ["36", "63", "45", "27"], "36",
      "Let the number be 10a + b. a + b = 9 and 9(b − a) = 27 → b − a = 3. So a = 3, b = 6 → 36.", "Easy")

assert F(345 - 3, 990) == F(19, 55)
M.add("num-recurring-decimal", "Number System – Decimals",
      "Which fraction is equal to 0.3454545… (where 45 repeats)?", ["19/55", "345/999", "23/66", "38/99"], "19/55",
      "0.3(45 repeating) = (345 − 3)/990 = 342/990 = 19/55.", "Hard")

ad = (4920 - 90 * 40) // 60; assert 150 * ad + 90 * (40 - ad) == 4920 and ad == 22
M.add("alg-tickets-word", "Linear Equations",
      "Adult tickets cost Rs. 150 and child tickets cost Rs. 90. A total of 40 tickets were sold for Rs. 4,920. How many adult tickets were sold?",
      ["22", "18", "24", "20"], "22",
      "150a + 90(40 − a) = 4920 → 60a = 1320 → a = 22.", "Easy")

assert math.factorial(7) // (2 * 2) == 1260
M.add("pnc-repeated-letters", "Permutation & Combination",
      "In how many different ways can the letters of the word BALLOON be arranged?",
      ["1260", "2520", "5040", "630"], "1260",
      "7 letters with L twice and O twice: 7!/(2! × 2!) = 5040/4 = 1260.", "Medium")

pr = F(1, 2) * F(4, 7) + F(1, 2) * F(2, 7); assert pr == F(3, 7)
M.add("prob-choose-bag", "Probability",
      "Bag I has 4 red and 3 blue balls; Bag II has 2 red and 5 blue balls. A bag is chosen at random and one ball is drawn from it. What is the probability that the ball is red?",
      ["3/7", "2/7", "4/7", "5/14"], "3/7",
      "P(red) = ½ × 4/7 + ½ × 2/7 = 2/7 + 1/7 = 3/7.", "Medium")

shown = 3 * 60 + 40; actual = (12 * 60 - shown) % 720; assert actual == 8 * 60 + 20
M.add("clock-mirror", "Clocks – Mirror Image",
      "The mirror image of a clock shows the time 3:40. What is the actual time?",
      ["8:20", "9:20", "8:40", "7:20"], "8:20",
      "Actual time = 11:60 − 3:40 = 8:20.", "Easy")

ser = [n ** 3 - n for n in range(1, 7)]; assert ser == [0, 6, 24, 60, 120, 210]
M.add("series-cube-minus-n", "Number Series",
      "Find the next number: 0, 6, 24, 60, 120, ?", ["210", "180", "216", "196"], "210",
      "Terms are n³ − n: 1−1, 8−2, 27−3, 64−4, 125−5, so next = 216 − 6 = 210.", "Medium")

bowl = F(2, 3) * F(21, 2) ** 3; glass = F(7, 2) ** 2 * 7; assert bowl / glass == 9
M.add("mens-hemisphere-to-glasses", "Mensuration – Volume",
      "A hemispherical bowl of internal radius 10.5 cm is full of juice. The juice is poured into cylindrical glasses of radius 3.5 cm and height 7 cm. How many glasses can be filled?",
      ["9", "8", "12", "6"], "9",
      "Bowl = ⅔ π (10.5)³ = 771.75π. Glass = π (3.5)² × 7 = 85.75π. 771.75/85.75 = 9 glasses.", "Medium")

sol = [x for x in range(-20, 21) if -3 < 2 * x - 1 <= 9]; assert sol == [0, 1, 2, 3, 4, 5]
M.add("alg-inequality-count", "Inequalities",
      "How many integers x satisfy −3 < 2x − 1 ≤ 9?", ["6", "5", "7", "4"], "6",
      "Add 1: −2 < 2x ≤ 10 → −1 < x ≤ 5. Integers: 0, 1, 2, 3, 4, 5 → 6 integers.", "Easy")

M.finish()
