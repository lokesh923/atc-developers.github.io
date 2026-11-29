import sys, math, datetime
from fractions import Fraction as F
from common import Mock, plt, COL
from matplotlib.patches import Circle, Polygon, Rectangle
M = Mock(2, sys.argv[1] if len(sys.argv) > 1 else "out")

# ---------- image questions ----------
# Doughnut chart
share = {"Electronics": 35, "Fashion": 22, "Home & Kitchen": 18, "Beauty": 15, "Books": 10}
fig, ax = plt.subplots(figsize=(5.4, 4.4))
ax.pie(share.values(), labels=[f"{k}\n{v}%" for k, v in share.items()], startangle=90, counterclock=False, colors=COL,
       wedgeprops=dict(width=0.38, edgecolor="white"), labeldistance=1.12)
ax.text(0, 0, "Category-wise\nsales share\n2025", ha="center", va="center", fontsize=10, weight="bold")
ax.set_title("Sales of an online store by category", fontsize=11)
p = M.save(fig, "doughnut.png")
tot = F(84) / F(35, 100); fash = tot * F(22, 100); assert fash == F(264, 5)
M.add("di-doughnut-back-calc", "Data Interpretation – Doughnut Chart",
      "The doughnut chart shows the share of each category in the sales of an online store. If the sales of Electronics were Rs. 84 lakh, what were the sales of Fashion?",
      ["Rs. 52.8 lakh", "Rs. 48 lakh", "Rs. 56.4 lakh", "Rs. 60 lakh"], "Rs. 52.8 lakh",
      "Total sales = 84 / 0.35 = Rs. 240 lakh. Fashion = 22% of 240 = Rs. 52.8 lakh. (Shortcut: 84 × 22/35 = 52.8.)", "Easy", p)

# Stacked bar
dep = ["HR", "IT", "Sales", "Finance", "Ops"]; male = [20, 80, 60, 35, 55]; fem = [30, 45, 40, 25, 20]
fig, ax = plt.subplots(figsize=(6.2, 3.9))
b1 = ax.bar(dep, male, color=COL[0], label="Male"); b2 = ax.bar(dep, fem, bottom=male, color=COL[1], label="Female")
for i in range(5):
    ax.text(i, male[i] / 2, male[i], ha="center", va="center", color="white", weight="bold")
    ax.text(i, male[i] + fem[i] / 2, fem[i], ha="center", va="center", color="white", weight="bold")
ax.set_ylabel("Number of employees"); ax.set_ylim(0, 145); ax.legend(loc="upper right"); ax.set_title("Employees of a company by department")
p = M.save(fig, "stacked.png")
pct = F(45, sum(fem)) * 100; assert pct == F(225, 8)
M.add("di-stacked-share-of-total", "Data Interpretation – Stacked Bar",
      "Study the stacked bar chart. The female employees of the IT department are what percentage of all the female employees of the company?",
      ["28.125%", "25%", "30%", "26.5%"], "28.125%",
      "Total female employees = 30 + 45 + 40 + 25 + 20 = 160. IT share = 45/160 × 100 = 28.125%.", "Medium", p)

# Histogram
bins = [0, 20, 40, 60, 80, 100]; freq = [6, 10, 18, 16, 10]
fig, ax = plt.subplots(figsize=(6, 3.7))
ax.bar([b + 10 for b in bins[:-1]], freq, width=20, edgecolor="black", color=COL[4])
for b, f_ in zip(bins[:-1], freq): ax.text(b + 10, f_ + 0.4, f_, ha="center")
ax.set_xticks(bins); ax.set_xlabel("Marks"); ax.set_ylabel("Number of students"); ax.set_ylim(0, 21)
ax.set_title("Marks of the students of a class (out of 100)")
p = M.save(fig, "histogram.png")
r = F(16 + 10, sum(freq)) * 100; assert sum(freq) == 60 and round(float(r), 2) == 43.33
M.add("di-histogram-percent", "Data Interpretation – Histogram",
      "The histogram shows the marks of all the students of a class. What percentage of the students scored 60 marks or more?",
      ["43.33%", "26%", "40%", "46.67%"], "43.33%",
      "Total students = 6 + 10 + 18 + 16 + 10 = 60. Scoring 60 or more = 16 + 10 = 26. 26/60 × 100 = 43.33%.", "Easy", p)

# Ladder figure
fig, ax = plt.subplots(figsize=(4.6, 4.4)); ax.set_aspect("equal"); ax.axis("off")
ax.add_patch(Rectangle((0, 0), 1.2, 27, color="#bbbbbb")); ax.plot([-2, 22], [0, 0], "k", lw=2)
ax.plot([1.2, 8.2], [24, 0], color=COL[3], lw=3); ax.plot([1.2, 16.2], [20, 0], color=COL[0], lw=3, ls="--")
ax.text(5.5, 13, "25 m", color=COL[3], fontsize=11, weight="bold"); ax.text(-0.5, 24, "top at start →", fontsize=9, ha="right")
ax.text(-0.5, 20, "4 m lower →", fontsize=9, ha="right"); ax.annotate("", (1.2, -1.6), (8.2, -1.6), arrowprops=dict(arrowstyle="<->"))
ax.text(4.7, -3.2, "7 m", ha="center"); ax.text(16.2, 1, "?", fontsize=14, weight="bold", color=COL[0])
ax.text(12, 24, "Before: solid line\nAfter: dashed line", fontsize=9)
ax.set_xlim(-12, 22); ax.set_ylim(-4, 28)
p = M.save(fig, "ladder.png")
h1 = math.isqrt(25 ** 2 - 7 ** 2); assert h1 == 24; foot2 = math.isqrt(25 ** 2 - 20 ** 2); assert foot2 == 15
M.add("geo-ladder-slide", "Geometry – Pythagoras (Figure)",
      "A 25 m ladder leans against a vertical wall with its foot 7 m from the wall (solid line). The top of the ladder slips 4 m down the wall (dashed line). By how many metres does the foot of the ladder slide away from the wall?",
      ["8 m", "4 m", "15 m", "6 m"], "8 m",
      "At first the top is at √(25² − 7²) = 24 m. After slipping it is at 20 m, so the foot is √(25² − 20²) = 15 m from the wall. Slide = 15 − 7 = 8 m.", "Medium", p)

# Square inscribed in circle
fig, ax = plt.subplots(figsize=(4, 4)); ax.set_aspect("equal"); ax.axis("off")
ax.add_patch(Circle((0, 0), 7 * 2 ** .5, color=COL[1], alpha=.45)); ax.add_patch(Rectangle((-7, -7), 14, 14, color="white", ec="black", lw=2))
ax.add_patch(Circle((0, 0), 7 * 2 ** .5, fill=False, lw=2)); ax.text(0, -8.4, "14 cm", ha="center"); ax.text(0, 0, "ABCD\n(square)", ha="center", va="center")
for (x, y), l in [((-7, 7), "A"), ((7, 7), "B"), ((7, -7), "C"), ((-7, -7), "D")]: ax.text(x * 1.12, y * 1.12, l, weight="bold", ha="center", va="center")
ax.set_xlim(-11, 11); ax.set_ylim(-11, 11)
p = M.save(fig, "circle_square.png")
shaded = F(22, 7) * 98 - 196; assert shaded == 112
M.add("geo-circle-square-shaded", "Mensuration – Shaded Region",
      "In the figure, square ABCD of side 14 cm is drawn inside a circle so that all four corners touch the circle. What is the area of the shaded region? (Take π = 22/7)",
      ["112 cm²", "154 cm²", "98 cm²", "128 cm²"], "112 cm²",
      "Diagonal of the square = 14√2 = diameter, so r² = (7√2)² = 98. Circle area = 22/7 × 98 = 308 cm². Shaded = 308 − 14² = 308 − 196 = 112 cm².", "Medium", p)

# Distance-time graph
fig, ax = plt.subplots(figsize=(6, 3.9))
ax.plot([0, 4], [0, 60], color=COL[0], marker="o", label="Cyclist P"); ax.plot([1, 2, 2.5, 3.5], [0, 30, 30, 60], color=COL[3], marker="s", label="Cyclist Q")
ax.set_xlabel("Time (hours after 8:00 a.m.)"); ax.set_ylabel("Distance from start (km)"); ax.set_xticks([0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4]); ax.set_yticks(range(0, 70, 10))
ax.grid(alpha=.35); ax.legend(); ax.set_title("Distance–time graph of two cyclists on the same road")
p = M.save(fig, "distance_time.png")
avgQ = F(60, F(7, 2) - 1); assert avgQ == 24
M.add("di-distance-time-avg", "Speed, Time & Distance (Graph)",
      "The graph shows two cyclists P and Q on the same road. What is Q's average speed from the moment Q starts until Q reaches the 60 km mark (including Q's rest)?",
      ["24 km/h", "30 km/h", "20 km/h", "26 km/h"], "24 km/h",
      "Q starts at 1 h and reaches 60 km at 3.5 h, so total time = 2.5 h including the 0.5 h rest. Average speed = 60/2.5 = 24 km/h.", "Hard", p)

# Number matrix
fig, ax = plt.subplots(figsize=(3.6, 3)); ax.axis("off")
data = [["4", "5", "41"], ["6", "2", "40"], ["7", "3", "?"]]
t = ax.table(cellText=data, loc="center", cellLoc="center"); t.scale(1, 2.6); t.auto_set_font_size(False); t.set_fontsize(16)
t[(2, 2)].set_facecolor("#fde2c8")
p = M.save(fig, "matrix.png")
for a, b, c in [(4, 5, 41), (6, 2, 40)]: assert a * a + b * b == c
M.add("puzzle-number-matrix", "Number Puzzle (Figure)",
      "Find the missing number in the grid. The same rule applies to every row.",
      ["58", "52", "49", "62"], "58",
      "In each row, third number = (first)² + (second)²: 16 + 25 = 41, 36 + 4 = 40, so 49 + 9 = 58.", "Easy", p)

# Cuboid figure (2D oblique drawing, open top)
L, B, H = 12, 8, 5
fig, ax = plt.subplots(figsize=(5, 3.4)); ax.set_aspect("equal"); ax.axis("off")
dx, dy = 0.55, 0.4
ax.add_patch(Polygon([(0, 0), (L, 0), (L, H), (0, H)], fc="#d8e6f5", ec="k", lw=1.6))
ax.add_patch(Polygon([(L, 0), (L + B * dx, B * dy), (L + B * dx, H + B * dy), (L, H)], fc="#b9d0ea", ec="k", lw=1.6))
ax.add_patch(Polygon([(0, H), (L, H), (L + B * dx, H + B * dy), (B * dx, H + B * dy)], fc="white", ec="k", lw=1.6, ls="--"))
ax.text(L / 2, -1.1, "12 m", ha="center"); ax.text(L + B * dx / 2 + 0.6, B * dy / 2 - 0.6, "8 m"); ax.text(-0.4, H / 2, "5 m", ha="right", va="center")
ax.text(L / 2 + B * dx / 2, H + B * dy / 2, "open top", ha="center", va="center", fontsize=10, style="italic")
ax.set_xlim(-2.5, L + B * dx + 2); ax.set_ylim(-2, H + B * dy + 1)
p = M.save(fig, "cuboid.png")
area = 2 * (L + B) * H + L * B; assert area == 296 and area * 25 == 7400
M.add("mens-open-tank-cost", "Mensuration – Cuboid (Figure)",
      "The figure shows a water tank open at the top. Its inside (four walls and floor) is to be lined with tiles costing Rs. 25 per m². What is the total cost?",
      ["Rs. 7,400", "Rs. 9,800", "Rs. 6,200", "Rs. 8,150"], "Rs. 7,400",
      "Walls = 2(12 + 8) × 5 = 200 m², floor = 12 × 8 = 96 m² (no top). Total = 296 m² × Rs. 25 = Rs. 7,400.", "Medium", p)

# ---------- text questions ----------
A_ = 250 * F(3, 5); B_ = 250 - A_; assert F(30, 100) * A_ == F(45, 100) * B_ and A_ - B_ == 50
M.add("pct-x-of-a-eq-y-of-b", "Percentage",
      "30% of A is equal to 45% of B, and A + B = 250. What is A − B?", ["50", "60", "40", "75"], "50",
      "0.30A = 0.45B → A : B = 3 : 2. A = 150, B = 100, so A − B = 50.", "Easy")

g = F(110 * 1000, 100 * 880) - 1; assert g == F(1, 4)
M.add("pl-false-weight-markup", "Profit & Loss",
      "A shopkeeper sells rice at 10% above the cost price and also uses a weight of 880 g in place of 1 kg. What is his actual gain percentage?",
      ["25%", "22%", "20%", "23.6%"], "25%",
      "He gives 880 g for the price of 1 kg at 110% of cost. Gain = 1100/880 − 1 = 0.25 = 25%.", "Hard")

rate = F(100, 8); yrs = F(300) / rate; assert yrs == 24
M.add("si-doubles-find-times", "Simple Interest",
      "A sum doubles itself in 8 years at simple interest. In how many years will it become four times itself at the same rate?",
      ["24 years", "16 years", "32 years", "20 years"], "24 years",
      "Doubling means interest = 100% in 8 years, so rate = 12.5% p.a. To become 4 times, interest must be 300% → 300/12.5 = 24 years.", "Easy")

r_ = F(9261, 8820) - 1; P0 = 8820 / (1 + r_) ** 2; assert r_ == F(1, 20) and P0 == 8000
M.add("ci-two-amounts-principal", "Compound Interest",
      "A sum amounts to Rs. 8,820 in 2 years and to Rs. 9,261 in 3 years at compound interest. What is the sum?",
      ["Rs. 8,000", "Rs. 8,400", "Rs. 7,800", "Rs. 8,200"], "Rs. 8,000",
      "Interest of the 3rd year = 9261 − 8820 = 441 on 8820, so rate = 5%. Sum = 8820 / 1.05² = Rs. 8,000.", "Medium")

a, b, c = 2 * 4, 3 * 4, 3 * 5; assert (a, b, c) == (8, 12, 15) and 7000 * c // (a + b + c) == 3000
M.add("ratio-chain-abc", "Ratio & Proportion",
      "A : B = 2 : 3 and B : C = 4 : 5. Rs. 7,000 is divided among A, B and C in the ratio A : B : C. What is C's share?",
      ["Rs. 3,000", "Rs. 2,400", "Rs. 2,800", "Rs. 3,500"], "Rs. 3,000",
      "Make B common: A : B = 8 : 12, B : C = 12 : 15 → A : B : C = 8 : 12 : 15 (35 parts). C = 15/35 × 7000 = Rs. 3,000.", "Easy")

s = 12; assert 3 * s + 12 == 2 * (s + 12)
M.add("ages-thrice-twice", "Ages",
      "A father is three times as old as his son. After 12 years he will be twice as old as his son. What is the father's present age?",
      ["36 years", "42 years", "39 years", "48 years"], "36 years",
      "Let son = x, father = 3x. 3x + 12 = 2(x + 12) → x = 12. Father = 36 years.", "Easy")

x = F(87 - 51, 1); assert 16 * x + 87 == 17 * (x + 3) and x + 3 == 39
M.add("avg-batsman-innings", "Averages",
      "A batsman scores 87 runs in his 17th innings and this increases his average by 3. What is his average after the 17th innings?",
      ["39", "38", "36", "42"], "39",
      "Let old average = x. 16x + 87 = 17(x + 3) → x = 36. New average = 39.", "Medium")

assert F(1, 12) - F(1, 20) == F(1, 30)
M.add("work-together-find-one", "Time & Work",
      "A and B together can finish a work in 12 days. A alone can finish it in 20 days. In how many days can B alone finish it?",
      ["30 days", "24 days", "32 days", "8 days"], "30 days",
      "B's rate = 1/12 − 1/20 = (5 − 3)/60 = 1/30. B alone takes 30 days.", "Easy")

tB = (1 - F(15, 20)) * 30; assert tB == F(15, 2)
M.add("pipe-close-early", "Pipes & Cisterns",
      "Pipe A fills a tank in 20 minutes and pipe B in 30 minutes. Both are opened together. After how many minutes should B be closed so that the tank is full in exactly 15 minutes?",
      ["7.5 minutes", "6 minutes", "8 minutes", "10 minutes"], "7.5 minutes",
      "A runs all 15 minutes and fills 15/20 = 3/4. B must fill the remaining 1/4 → 1/4 × 30 = 7.5 minutes.", "Medium")

d = F(15, 60) / (F(1, 4) - F(1, 5)); assert d == 5
M.add("tsd-late-early", "Speed, Time & Distance",
      "Walking at 4 km/h, a student reaches school 10 minutes late. Walking at 5 km/h, he reaches 5 minutes early. How far is the school?",
      ["5 km", "6 km", "4 km", "7.5 km"], "5 km",
      "Difference in time = 15 min = 1/4 h. d/4 − d/5 = 1/4 → d/20 = 1/4 → d = 5 km.", "Medium")

v = F(300, 27 - 15); Ltr = v * 15; assert Ltr == 375
M.add("train-pole-platform", "Trains",
      "A train crosses a pole in 15 seconds and a 300 m long platform in 27 seconds. What is the length of the train?",
      ["375 m", "300 m", "360 m", "400 m"], "375 m",
      "The extra 12 s is for the 300 m platform, so speed = 25 m/s. Length = 25 × 15 = 375 m.", "Medium")

mean = F(792, 10) / F(6, 5); assert mean == 66 and F(75 - 66, 66 - 60) == F(3, 2)
M.add("alligation-with-profit", "Mixtures & Alligation",
      "Rice at Rs. 60/kg is mixed with rice at Rs. 75/kg. The mixture is sold at Rs. 79.20/kg at a profit of 20%. In what ratio were the two varieties mixed?",
      ["3 : 2", "2 : 3", "4 : 3", "5 : 3"], "3 : 2",
      "Cost of mixture = 79.20 / 1.2 = Rs. 66/kg. Alligation: (75 − 66) : (66 − 60) = 9 : 6 = 3 : 2.", "Hard")

assert (7 ** 95 * 3 ** 58) % 10 == 7
M.add("num-unit-digit-product", "Number System – Unit Digit",
      "What is the unit digit of 7⁹⁵ × 3⁵⁸?", ["7", "1", "9", "3"], "7",
      "Powers of 7 and 3 repeat every 4. 95 = 4×23 + 3 → 7³ ends in 3. 58 = 4×14 + 2 → 3² ends in 9. 3 × 9 = 27 → unit digit 7.", "Medium")

z = sum(125 // 5 ** k for k in range(1, 5)); assert z == 31
M.add("num-trailing-zeros", "Number System – Factorials",
      "How many zeros are there at the end of 125! (125 factorial)?", ["31", "30", "25", "26"], "31",
      "Count factors of 5: 125/5 = 25, 125/25 = 5, 125/125 = 1. Total = 31.", "Easy")

assert 3 ** 3 - 3 * 3 == 18
M.add("alg-x-plus-1-by-x-cube", "Algebra",
      "If x + 1/x = 3, what is the value of x³ + 1/x³?", ["18", "27", "24", "21"], "18",
      "x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x) = 27 − 9 = 18.", "Easy")

assert math.factorial(5) * math.factorial(3) == 720
M.add("pnc-vowels-together", "Permutation & Combination",
      "In how many ways can the letters of the word ORANGES be arranged so that all the vowels always come together?",
      ["720", "1440", "576", "5040"], "720",
      "Vowels O, A, E form one block. Block + R, N, G, S = 5 units → 5! = 120. Vowels inside the block → 3! = 6. Total = 720.", "Medium")

assert F(13 + 3, 52) == F(4, 13)
M.add("prob-card-king-or-heart", "Probability",
      "One card is drawn from a well-shuffled pack of 52 cards. What is the probability that it is a king or a heart?",
      ["4/13", "17/52", "1/4", "5/13"], "4/13",
      "Hearts = 13, kings = 4, king of hearts counted twice. 13 + 4 − 1 = 16. Probability = 16/52 = 4/13.", "Easy")

shown = F(48) + F(20, 60); true = shown * F(24 * 60, 24 * 60 + 10); assert true == 48
M.add("clock-gaining", "Clocks",
      "A clock is set right at 8:00 a.m. on Monday. It gains 10 minutes every 24 hours. What is the correct time when this clock shows 8:20 a.m. on Wednesday?",
      ["8:00 a.m.", "7:40 a.m.", "8:10 a.m.", "7:50 a.m."], "8:00 a.m.",
      "The clock shows 24 h 10 min for every 24 true hours. It shows 48 h 20 min, so true time passed = 48 h. Correct time = 8:00 a.m. Wednesday.", "Medium")

names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
day = names[datetime.date(1950, 1, 26).weekday()]; assert day == "Thursday"
M.add("cal-historic-date", "Calendar",
      "On which day of the week was 26 January 1950 (the first Republic Day of India)?",
      ["Thursday", "Wednesday", "Friday", "Monday"], "Thursday",
      "Odd days up to 1949: 1600 yrs → 0, 300 yrs → 1, 49 yrs (12 leap + 37 normal) → 61 → 5. Total 6. January 1950 up to 26th → 26 → 5. 6 + 5 = 11 → 4 odd days → Thursday.", "Hard")

ser = [n * n + 1 for n in range(1, 8)]; assert ser == [2, 5, 10, 17, 26, 37, 50]
M.add("series-wrong-number", "Number Series",
      "Find the wrong number in the series: 2, 5, 10, 17, 26, 38, 50", ["38", "26", "17", "50"], "38",
      "Terms are n² + 1: 2, 5, 10, 17, 26, 37, 50. So 38 is wrong; it should be 37.", "Easy")

cones = F(4, 3) * 6 ** 3 / (F(1, 3) * 3 ** 2 * 4); assert cones == 24
M.add("mens-sphere-to-cones", "Mensuration – Volume",
      "A solid metal sphere of radius 6 cm is melted and recast into small cones, each of base radius 3 cm and height 4 cm. How many cones are made?",
      ["24", "32", "18", "36"], "24",
      "Number = (4/3 π × 6³) / (1/3 π × 3² × 4) = 288/12 = 24.", "Medium")

xs_ = sorted(r for r in range(-20, 21) if r * r - 11 * r + 30 == 0); ys_ = sorted(r for r in range(-20, 21) if r * r - 13 * r + 42 == 0)
assert xs_ == [5, 6] and ys_ == [6, 7] and all(x_ <= y_ for x_ in xs_ for y_ in ys_) and any(x_ == y_ for x_ in xs_ for y_ in ys_)
M.add("cmp-quadratic-relation", "Quadratic Equations – Comparison",
      "Solve both equations and choose the correct relation between x and y.<br>I. x² − 11x + 30 = 0<br>II. y² − 13y + 42 = 0",
      ["x < y", "x ≤ y", "x ≥ y", "Relation cannot be established"], "x ≤ y",
      "I: (x − 5)(x − 6) = 0 → x = 5, 6. II: (y − 6)(y − 7) = 0 → y = 6, 7. Every x is less than or equal to every y (x = y = 6 is possible), so x ≤ y.", "Medium", fixed=True)

M.finish()
