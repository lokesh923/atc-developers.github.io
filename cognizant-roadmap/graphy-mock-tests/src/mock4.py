import sys, math, calendar
from fractions import Fraction as F
from common import Mock, plt, COL
from matplotlib.patches import Rectangle, Wedge, Ellipse, Polygon
M = Mock(4, sys.argv[1] if len(sys.argv) > 1 else "out")

# Area chart
mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]; users = [40, 55, 50, 70, 85, 100]
fig, ax = plt.subplots(figsize=(6.2, 3.6)); ax.fill_between(range(6), users, color=COL[4], alpha=.5); ax.plot(range(6), users, color=COL[0], marker="o")
for i, v in enumerate(users): ax.text(i, v + 3, v, ha="center", weight="bold")
ax.set_xticks(range(6)); ax.set_xticklabels(mon); ax.set_ylim(0, 115); ax.set_ylabel("Active users (thousands)"); ax.set_title("Monthly active users of a learning app")
p = M.save(fig, "area.png")
cnt = sum(1 for a, b in zip(users, users[1:]) if F(b - a, a) > F(1, 5)); assert cnt == 3
M.add("di-area-growth-count", "Data Interpretation – Area Chart",
      "The area chart shows the monthly active users of an app. In how many months did the users increase by more than 20% over the previous month?",
      ["3", "2", "4", "5"], "3",
      "Feb +37.5%, Mar −9.1%, Apr +40%, May +21.4%, Jun +17.6%. More than 20% in Feb, Apr and May → 3 months.", "Medium", p)

# Multi-line percent profit
yr = ["2021", "2022", "2023", "2024", "2025"]; data = {"Company A": [20, 25, 30, 22, 28], "Company B": [15, 28, 36, 30, 25], "Company C": [10, 18, 24, 32, 40]}
fig, ax = plt.subplots(figsize=(6.4, 4.6))
for (k, v), c, mk in zip(data.items(), COL, "os^"):
    ax.plot(yr, v, marker=mk, color=c, label=k)
tb = ax.table(cellText=[v for v in data.values()], rowLabels=list(data), colLabels=yr, loc="bottom", cellLoc="center", bbox=[0, -0.5, 1, 0.4])
tb.auto_set_font_size(False); tb.set_fontsize(9)
for (r_, c_), cell in tb.get_celld().items():
    if c_ == -1 and r_ > 0: cell.get_text().set_color(COL[r_ - 1]); cell.get_text().set_weight("bold")
ax.set_xticklabels([])
ax.set_ylabel("Profit %"); ax.set_ylim(0, 46); ax.legend(fontsize=8, ncol=3, loc="upper left"); ax.grid(alpha=.3)
ax.set_title("Profit % = (Income − Expenditure) / Expenditure × 100")
p = M.save(fig, "multiline.png")
inc = 50 * F(136, 100); assert inc == 68
M.add("di-multiline-profit-pct", "Data Interpretation – Multiple Line Graph",
      "The graph shows the yearly profit percentage of three companies. If Company B's expenditure in 2023 was Rs. 50 crore, what was its income in 2023?",
      ["Rs. 68 crore", "Rs. 64 crore", "Rs. 72 crore", "Rs. 86 crore"], "Rs. 68 crore",
      "Company B's profit in 2023 = 36%. Income = Expenditure × 1.36 = 50 × 1.36 = Rs. 68 crore.", "Medium", p)

# Table with missing values
rows = [["F1", 120, "?", 150, 420], ["F2", 90, 110, "?", 300], ["F3", "?", 130, 140, 400], ["Total", 340, "?", "?", 1120]]
p = M.table("missing_table.png", ["Factory", "Jan", "Feb", "Mar", "Total"], rows, "Units produced by three factories (some values missing)")
f1feb = 420 - 120 - 150; f2mar = 300 - 90 - 110; f3jan = 400 - 130 - 140
assert (f1feb, f2mar, f3jan) == (150, 100, 130) and 120 + 90 + f3jan == 340 and 340 + (f1feb + 110 + 130) + (150 + f2mar + 140) == 1120
M.add("di-table-missing", "Data Interpretation – Missing Data Table",
      "Some values are missing from the table. What is the difference between F3's production in January and F2's production in March?",
      ["30", "20", "40", "10"], "30",
      "F3 Jan = 400 − 130 − 140 = 130. F2 Mar = 300 − 90 − 110 = 100. Difference = 30.", "Medium", p)

# Column chart with negatives
mm = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]; net = [12, -8, 15, -5, 20, -4]
fig, ax = plt.subplots(figsize=(6, 3.7)); bars = ax.bar(mm, net, color=[COL[2] if v > 0 else COL[3] for v in net])
for b_, v in zip(bars, net): ax.text(b_.get_x() + b_.get_width() / 2, v + (1 if v > 0 else -2.4), v, ha="center", weight="bold")
ax.axhline(0, color="k", lw=1); ax.set_ylim(-13, 25); ax.set_ylabel("Net profit (Rs. lakh)"); ax.set_title("Monthly net profit (+) / loss (−) of a shop")
p = M.save(fig, "neg_column.png")
assert F(sum(net), 6) == 5
M.add("di-negative-columns-avg", "Data Interpretation – Profit/Loss Columns",
      "The chart shows the monthly net profit (green) or loss (red) of a shop. What is the average monthly net result over the six months?",
      ["Profit of Rs. 5 lakh", "Profit of Rs. 7.83 lakh", "Profit of Rs. 10.67 lakh", "Profit of Rs. 4 lakh"], "Profit of Rs. 5 lakh",
      "Net total = 12 − 8 + 15 − 5 + 20 − 4 = 30. Average = 30/6 = Rs. 5 lakh profit per month.", "Easy", p)

# Sector
fig, ax = plt.subplots(figsize=(4, 3.6)); ax.set_aspect("equal"); ax.axis("off")
ax.add_patch(Wedge((0, 0), 21, 30, 150, fc="#cfe3d3", ec="k", lw=2)); ax.text(0, 3.5, "120°", ha="center"); ax.text(-12, 9.5, "21 cm", rotation=-30, ha="center")
ax.text(0, -1.6, "O", ha="center", weight="bold"); ax.set_xlim(-22, 22); ax.set_ylim(-3, 23)
p = M.save(fig, "sector.png")
arc = F(120, 360) * 2 * F(22, 7) * 21; assert arc == 44 and arc + 42 == 86
M.add("mens-sector-perimeter", "Mensuration – Sector (Figure)",
      "The figure shows a sector of a circle with centre O, radius 21 cm and angle 120°. What is the perimeter of the sector? (Take π = 22/7)",
      ["86 cm", "44 cm", "128 cm", "65 cm"], "86 cm",
      "Arc = 120/360 × 2 × 22/7 × 21 = 44 cm. Perimeter = arc + 2 radii = 44 + 42 = 86 cm.", "Easy", p)

# Park with cross roads
fig, ax = plt.subplots(figsize=(5.4, 3.8)); ax.set_aspect("equal"); ax.axis("off")
ax.add_patch(Rectangle((0, 0), 60, 40, fc="#cfe8c6", ec="k", lw=2)); ax.add_patch(Rectangle((28.5, 0), 3, 40, fc="#c9b18f")); ax.add_patch(Rectangle((0, 18.5), 60, 3, fc="#c9b18f"))
ax.text(30, -3.5, "60 m", ha="center"); ax.text(-3, 20, "40 m", va="center", rotation=90); ax.text(33, 30, "road 3 m wide", fontsize=9); ax.text(4, 22.5, "road 3 m wide", fontsize=9)
ax.set_xlim(-6, 64); ax.set_ylim(-6, 43)
p = M.save(fig, "park_roads.png")
road = 60 * 3 + 40 * 3 - 9; assert road == 291 and road * 20 == 5820
M.add("mens-cross-roads-cost", "Mensuration – Paths (Figure)",
      "A 60 m × 40 m park has two roads, each 3 m wide, running through the middle parallel to its sides (see figure). What is the cost of gravelling the roads at Rs. 20 per m²?",
      ["Rs. 5,820", "Rs. 6,000", "Rs. 5,640", "Rs. 6,180"], "Rs. 5,820",
      "Road area = 60 × 3 + 40 × 3 − 3 × 3 (the crossing is counted twice) = 291 m². Cost = 291 × 20 = Rs. 5,820.", "Medium", p)

# Frustum bucket
fig, ax = plt.subplots(figsize=(3.8, 4)); ax.set_aspect("equal"); ax.axis("off")
ax.add_patch(Ellipse((0, 30), 28, 5, fill=False, lw=2)); ax.add_patch(Ellipse((0, 0), 14, 2.6, fill=False, lw=2, ls="--"))
ax.plot([-14, -7], [30, 0], "k", lw=2); ax.plot([14, 7], [30, 0], "k", lw=2); ax.plot([0, 14], [30, 30], color=COL[3]); ax.plot([0, 7], [0, 0], color=COL[3])
ax.text(7, 34, "R = 14 cm", ha="center", color=COL[3]); ax.text(3.5, -3.2, "r = 7 cm", ha="center", color=COL[3]); ax.plot([16, 16], [0, 30], color="#555"); ax.text(17, 15, "30 cm")
ax.set_xlim(-16, 24); ax.set_ylim(-5, 37)
p = M.save(fig, "frustum.png")
V = F(22, 7) * 30 / 3 * (14 * 14 + 14 * 7 + 7 * 7); assert V == 10780
M.add("mens-frustum-bucket", "Mensuration – Frustum (Figure)",
      "The figure shows a bucket in the shape of a frustum with top radius 14 cm, bottom radius 7 cm and height 30 cm. How many litres of water can it hold? (Take π = 22/7)",
      ["10.78 litres", "13.86 litres", "8.62 litres", "9.24 litres"], "10.78 litres",
      "V = πh/3 × (R² + Rr + r²) = 22/7 × 10 × (196 + 98 + 49) = 22/7 × 3430 = 10,780 cm³ = 10.78 litres.", "Hard", p)

# Painted cube (2D oblique drawing)
fig, ax = plt.subplots(figsize=(4.2, 4)); ax.set_aspect("equal"); ax.axis("off")
n, dx, dy = 4, 0.5, 0.35
front = Polygon([(0, 0), (n, 0), (n, n), (0, n)], fc="#f4a6a6", ec="k", lw=1.5)
top = Polygon([(0, n), (n, n), (n + n * dx, n + n * dy), (n * dx, n + n * dy)], fc="#f8c4c4", ec="k", lw=1.5)
side = Polygon([(n, 0), (n + n * dx, n * dy), (n + n * dx, n + n * dy), (n, n)], fc="#e88686", ec="k", lw=1.5)
for pg in (front, top, side): ax.add_patch(pg)
for i in range(1, n):
    ax.plot([i, i], [0, n], "k", lw=.8); ax.plot([0, n], [i, i], "k", lw=.8)
    ax.plot([i, i + n * dx], [n, n + n * dy], "k", lw=.8); ax.plot([i * dx, n + i * dx], [n + i * dy, n + i * dy], "k", lw=.8)
    ax.plot([n + i * dx, n + i * dx], [i * dy, n + i * dy], "k", lw=.8); ax.plot([n, n + n * dx], [i, i + n * dy], "k", lw=.8)
ax.text(n / 2, -0.55, "4 cm", ha="center"); ax.text(-0.3, n / 2, "4 cm", ha="right", va="center"); ax.text(n + n * dx + 0.2, n * dy + 0.6, "4 cm")
ax.set_xlim(-1.3, n + n * dx + 1.3); ax.set_ylim(-1, n + n * dy + .4)
p = M.save(fig, "painted_cube.png")
two = sum(1 for x in range(4) for y in range(4) for z in range(4) if sum(c in (0, 3) for c in (x, y, z)) == 2); assert two == 24
M.add("cube-painted-two-faces", "Cubes – Painting & Cutting (Figure)",
      "A 4 cm cube is painted red on all six faces and then cut into 64 small cubes of 1 cm each, as shown. How many small cubes have exactly two faces painted?",
      ["24", "8", "16", "32"], "24",
      "Cubes with two painted faces lie on the edges but not at the corners: each of the 12 edges has 4 − 2 = 2 such cubes → 12 × 2 = 24.", "Medium", p)

# ---------- text questions ----------
S = F(7560) / (F(7, 10) * F(3, 4) * F(3, 5)); assert S == 24000
M.add("pct-salary-chain", "Percentage",
      "Ravi spends 30% of his salary on rent, 25% of the remaining on food and 40% of what is then left on other things. He saves Rs. 7,560. What is his salary?",
      ["Rs. 24,000", "Rs. 25,200", "Rs. 21,600", "Rs. 28,000"], "Rs. 24,000",
      "Savings = S × 0.70 × 0.75 × 0.60 = 0.315S = 7560 → S = Rs. 24,000.", "Medium")

assert F(140, 100) * F(85, 100) == F(119, 100)
M.add("pl-markup-discount-profit", "Profit & Loss",
      "A shopkeeper marks his goods 40% above the cost price and then allows a discount of 15%. What is his profit percentage?",
      ["19%", "25%", "21%", "15%"], "19%",
      "Take CP = 100. MP = 140. SP = 140 × 0.85 = 119. Profit = 19%.", "Easy")

amt = 10000 * F(11, 10) * F(112, 100) * F(115, 100); assert amt == 14168
M.add("ci-different-rates", "Compound Interest",
      "Rs. 10,000 is invested at compound interest at 10% for the first year, 12% for the second year and 15% for the third year. What is the amount after 3 years?",
      ["Rs. 14,168", "Rs. 13,700", "Rs. 14,049", "Rs. 13,918"], "Rs. 14,168",
      "Amount = 10000 × 1.10 × 1.12 × 1.15 = Rs. 14,168.", "Medium")

old = F(81000) / F(9, 10) ** 2; assert old == 100000
M.add("pct-depreciation-back", "Percentage – Depreciation",
      "The value of a machine falls by 10% every year. Its value now is Rs. 81,000. What was its value 2 years ago?",
      ["Rs. 1,00,000", "Rs. 97,200", "Rs. 99,000", "Rs. 1,01,250"], "Rs. 1,00,000",
      "Value now = V × 0.9² = 0.81V = 81,000 → V = Rs. 1,00,000.", "Easy")

a, b, c = F(1, 2), F(1, 3), F(1, 4); B_ = 2600 * b / (a + b + c); assert B_ == 800
M.add("ratio-2a-3b-4c", "Ratio & Proportion",
      "Rs. 2,600 is divided among A, B and C so that 2 × (A's share) = 3 × (B's share) = 4 × (C's share). What is B's share?",
      ["Rs. 800", "Rs. 600", "Rs. 1,200", "Rs. 900"], "Rs. 800",
      "A : B : C = 1/2 : 1/3 : 1/4 = 6 : 4 : 3 (13 parts). B = 4/13 × 2600 = Rs. 800.", "Easy")

x = math.isqrt(432 // 12); assert 12 * x * x == 432 and F(3 * x + 6, 4 * x + 6) == F(4, 5)
M.add("ages-product-ratio", "Ages",
      "The present ages of two sisters are in the ratio 3 : 4 and the product of their ages is 432. What will be the ratio of their ages after 6 years?",
      ["4 : 5", "5 : 6", "3 : 4", "7 : 9"], "4 : 5",
      "3x × 4x = 432 → x² = 36 → x = 6. Ages 18 and 24. After 6 years: 24 : 30 = 4 : 5.", "Medium")

assert F(2 * 60 * 40, 100) == 48
M.add("avg-speed-round-trip", "Speed, Time & Distance – Average Speed",
      "A car goes from city P to city Q at 60 km/h and returns along the same road at 40 km/h. What is its average speed for the whole journey?",
      ["48 km/h", "50 km/h", "45 km/h", "52 km/h"], "48 km/h",
      "For equal distances, average speed = 2xy/(x + y) = 2 × 60 × 40/100 = 48 km/h (not the simple average 50).", "Easy")

men = 3 + F(3 * 4, 6); days = F(4 * 12) / men; assert days == F(48, 5)
M.add("work-men-women-equiv", "Time & Work",
      "4 men or 6 women can finish a piece of work in 12 days. In how many days can 3 men and 3 women together finish it?",
      ["9.6 days", "10 days", "8 days", "12 days"], "9.6 days",
      "4 men = 6 women → 3 women = 2 men. 3 men + 3 women = 5 men. Work = 4 × 12 = 48 man-days → 48/5 = 9.6 days.", "Medium")

assert 1 / (F(1, 6) - F(1, 8)) == 24
M.add("pipe-leak-empty-time", "Pipes & Cisterns",
      "A pipe can fill a tank in 6 hours. Because of a leak at the bottom, it takes 8 hours to fill. How long will the leak take to empty the full tank?",
      ["24 hours", "14 hours", "48 hours", "20 hours"], "24 hours",
      "Leak rate = 1/6 − 1/8 = 1/24. The leak empties the full tank in 24 hours.", "Easy")

la, lb = 600 // 5, 600 // 3; assert math.lcm(la, lb) == 600 and 600 / (5 - 3) == 300
M.add("tsd-circular-start-point", "Circular Track",
      "A and B start together from the same point on a 600 m circular track and run in the same direction at 5 m/s and 3 m/s. After how long will they first meet again at the starting point?",
      ["600 seconds", "300 seconds", "120 seconds", "200 seconds"], "600 seconds",
      "A takes 600/5 = 120 s per round, B takes 600/3 = 200 s. They are both at the start together after LCM(120, 200) = 600 s. (300 s is when they first meet anywhere on the track.)", "Hard")

L_ = (F(54 - 6) * 5 / 18) * 18; assert L_ == 240
M.add("train-overtake-walker", "Trains",
      "A train running at 54 km/h passes a man walking at 6 km/h in the same direction in 18 seconds. What is the length of the train?",
      ["240 m", "270 m", "300 m", "216 m"], "240 m",
      "Relative speed = 48 km/h = 48 × 5/18 = 40/3 m/s. Length = 40/3 × 18 = 240 m.", "Easy")

s_ = 4; assert (12 + s_) == 2 * (12 - s_)
M.add("boat-time-ratio", "Boats & Streams",
      "A boat's speed in still water is 12 km/h. It takes twice as long to go a distance upstream as to go the same distance downstream. What is the speed of the stream?",
      ["4 km/h", "6 km/h", "3 km/h", "8 km/h"], "4 km/h",
      "Time ratio 2 : 1 means speed ratio (12 + s) : (12 − s) = 2 : 1 → 12 + s = 24 − 2s → s = 4 km/h.", "Medium")

milk = F(3, 4) + F(5, 8); water = 2 - milk; assert milk / water == F(11, 5)
M.add("mix-two-vessels-equal", "Mixtures & Alligation",
      "Vessel A has milk and water in the ratio 3 : 1 and vessel B in the ratio 5 : 3. Equal quantities from both are mixed. What is the ratio of milk to water in the new mixture?",
      ["11 : 5", "2 : 1", "15 : 7", "4 : 1"], "11 : 5",
      "Take 1 litre of each. Milk = 3/4 + 5/8 = 11/8. Water = 1/4 + 3/8 = 5/8. Ratio = 11 : 5.", "Medium")

assert sum(1 for d in range(1, 721) if 720 % d == 0) == 30
M.add("num-count-factors", "Number System – Factors",
      "How many factors (divisors) does 720 have?", ["30", "24", "36", "28"], "30",
      "720 = 2⁴ × 3² × 5. Number of factors = (4 + 1)(2 + 1)(1 + 1) = 30.", "Easy")

other = 12 * 360 // 72; assert other == 60 and math.gcd(72, 60) == 12 and math.lcm(72, 60) == 360
M.add("num-lcm-hcf-product", "LCM & HCF",
      "The HCF of two numbers is 12 and their LCM is 360. If one number is 72, what is the other?",
      ["60", "48", "90", "30"], "60",
      "Product of the numbers = HCF × LCM = 12 × 360 = 4320. Other number = 4320/72 = 60.", "Easy")

assert round(math.log2(64) + math.log(1 / 9, 3) + math.log10(1000)) == 7
M.add("alg-logarithm-value", "Logarithms",
      "What is the value of log₂ 64 + log₃ (1/9) + log₁₀ 1000?", ["7", "5", "9", "11"], "7",
      "log₂ 64 = 6, log₃ (1/9) = −2, log₁₀ 1000 = 3. Sum = 6 − 2 + 3 = 7.", "Easy")

assert math.factorial(6) - 2 * math.factorial(5) == 480
M.add("pnc-circular-not-together", "Permutation & Combination",
      "In how many ways can 7 people sit around a round table if two particular people must NOT sit next to each other?",
      ["480", "720", "240", "600"], "480",
      "All circular arrangements = (7 − 1)! = 720. With the two together: treat them as one → 5! × 2 = 240. Required = 720 − 240 = 480.", "Hard")

assert F(4, 8) == F(1, 2)
M.add("prob-three-coins-at-least-two", "Probability",
      "Three fair coins are tossed together. What is the probability of getting at least two heads?",
      ["1/2", "3/8", "7/8", "3/4"], "1/2",
      "Outcomes with at least two heads: HHT, HTH, THH, HHH = 4 of 8. Probability = 1/2.", "Easy")

def same(y0):
    y = y0 + 1
    while not (calendar.isleap(y) == calendar.isleap(y0) and calendar.weekday(y, 1, 1) == calendar.weekday(y0, 1, 1)): y += 1
    return y
nxt = same(2026); assert nxt == 2037
M.add("cal-same-calendar-year", "Calendar",
      "The calendar of 2026 will be exactly the same (same days on the same dates) for which next year?",
      ["2037", "2032", "2034", "2036"], "2037",
      "2026 is not a leap year. Add odd days year by year: 2026 (1), 2027 (1), 2028 (2), 2029 (1), 2030 (1), 2031 (1), 2032 (2), 2033 (1), 2034 (1), 2035 (1), 2036 (2) → total 14 = 0 mod 7, and 2037 is also not a leap year. So 2037.", "Medium")

ser = [4, 7, 13, 22, 34]; assert [b - a for a, b in zip(ser, ser[1:])] == [3, 6, 9, 12] and 34 + 15 == 49
M.add("series-growing-difference", "Number Series",
      "Find the next number: 4, 7, 13, 22, 34, ?", ["49", "46", "52", "50"], "49",
      "Differences are 3, 6, 9, 12, so the next difference is 15. 34 + 15 = 49.", "Easy")

walls = 2 * (10 + 8) * 4 - 2 * 1 - 2 * F(3, 2); assert walls == 139 and walls * 15 == 2085
M.add("mens-room-walls-cost", "Mensuration – Room",
      "A room is 10 m long, 8 m wide and 4 m high. It has one door of 2 m × 1 m and two windows of 1.5 m × 1 m each. What is the cost of painting the four walls at Rs. 15 per m²?",
      ["Rs. 2,085", "Rs. 2,160", "Rs. 2,010", "Rs. 2,130"], "Rs. 2,085",
      "Four walls = 2(10 + 8) × 4 = 144 m². Minus door 2 m² and windows 3 m² → 139 m². Cost = 139 × 15 = Rs. 2,085.", "Medium")

import random
for _ in range(50):
    x_, y_, z_ = random.sample(range(-9, 10), 3); a_, b_, c_ = x_ - y_, y_ - z_, z_ - x_
    assert a_ ** 3 + b_ ** 3 + c_ ** 3 == 3 * a_ * b_ * c_
M.add("alg-cube-identity", "Algebra – Identities",
      "If x, y and z are all different, what is the value of [(x − y)³ + (y − z)³ + (z − x)³] ÷ [(x − y)(y − z)(z − x)]?",
      ["3", "0", "1", "9"], "3",
      "Let a = x − y, b = y − z, c = z − x. Then a + b + c = 0, and in that case a³ + b³ + c³ = 3abc. So the value is 3.", "Medium")

M.finish()
