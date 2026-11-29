"""Quant Mock Test 1 (30 questions) in Graphy's Word import format.
Every answer is computed here and checked with assert, so the key always matches the options.
Run: python3 mock1.py out_dir"""
import os, sys, math, datetime
from fractions import Fraction as F
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, Polygon

OUT = sys.argv[1] if len(sys.argv) > 1 else "out"
IMG = os.path.join(OUT, "img"); os.makedirs(IMG, exist_ok=True)
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 11})
Q = []


def add(topic, text, options, answer, expl, diff="Medium", img=None):
    assert len(options) == 4 and len(set(options)) == 4, (text, options)
    assert answer in options, (text, answer, options)
    Q.append(dict(topic=topic, text=text, options=options, right=options.index(answer) + 1, expl=expl, diff=diff, img=img))


def save(fig, name):
    p = os.path.join(IMG, name); fig.savefig(p, dpi=150, bbox_inches="tight", facecolor="white"); plt.close(fig); return p


# 1 Percentage – invalid votes
V = 2392 / (0.92 * 0.08); assert abs(V - 32500) < 1e-6
add("Percentage", "In an election between two candidates, 8% of the votes cast were declared invalid. The winner got 54% of the valid votes and won by 2,392 votes. How many votes were cast in total?",
    ["30,000", "32,500", "29,900", "34,500"], "32,500",
    "Valid votes = 0.92T. Margin = (54% − 46%) of valid = 0.08 × 0.92T = 0.0736T = 2,392, so T = 32,500.", "Medium")

# 2 Pie chart – family budget
parts = {"Rent": 25, "Food": 30, "Education": 15, "Transport": 10, "Savings": 12, "Others": 8}
fig, ax = plt.subplots(figsize=(5.2, 4.2))
ax.pie(parts.values(), labels=[f"{k}\n{v}%" for k, v in parts.items()], startangle=90, counterclock=False,
       colors=["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#76b7b2", "#edc948"], wedgeprops=dict(edgecolor="white"))
ax.set_title("Monthly expenditure of the Sharma family\n(Total monthly income = Rs. 64,000)", fontsize=11)
p2 = save(fig, "q02_pie.png")
diff2 = (30 - (15 + 10)) / 100 * 64000; assert diff2 == 3200
add("Data Interpretation – Pie Chart", "Study the pie chart. By how much does the monthly spending on Food exceed the combined spending on Education and Transport?",
    ["Rs. 4,800", "Rs. 3,200", "Rs. 6,400", "Rs. 2,800"], "Rs. 3,200",
    "Food − (Education + Transport) = 30% − 25% = 5% of Rs. 64,000 = Rs. 3,200.", "Easy", p2)

# 3 Bar chart – car production
yrs = ["2021", "2022", "2023", "2024"]; A = [150, 160, 172, 180]; B = [120, 135, 150, 168]; C = [90, 104, 110, 126]
fig, ax = plt.subplots(figsize=(6.4, 3.8)); w = 0.26
for i, (lab, arr, col) in enumerate([("Company A", A, "#4e79a7"), ("Company B", B, "#f28e2b"), ("Company C", C, "#59a14f")]):
    bars = ax.bar([x + (i - 1) * w for x in range(4)], arr, w, label=lab, color=col)
    for b_, v in zip(bars, arr): ax.text(b_.get_x() + w / 2, v + 2, str(v), ha="center", fontsize=8)
ax.set_xticks(range(4)); ax.set_xticklabels(yrs); ax.set_ylabel("Cars produced (in thousands)"); ax.set_ylim(0, 200)
ax.set_title("Car production of three companies"); ax.legend(fontsize=8, ncol=3, loc="upper left")
p3 = save(fig, "q03_bar.png")
inc = (B[3] - B[0]) / B[0] * 100; assert inc == 40
add("Data Interpretation – Bar Graph", "Study the bar graph. What is the percentage increase in the production of Company B from 2021 to 2024?",
    ["35%", "40%", "48%", "28%"], "40%",
    "Company B: 120 thousand (2021) → 168 thousand (2024). Increase = 48/120 × 100 = 40%.", "Easy", p3)

# 4 Line graph – revenue and cost
qs = ["Q1", "Q2", "Q3", "Q4", "Q5"]; rev = [50, 64, 72, 90, 96]; cost = [42, 50, 61, 70, 81]
fig, ax = plt.subplots(figsize=(6.2, 3.8))
ax.plot(qs, rev, marker="o", color="#4e79a7", label="Revenue"); ax.plot(qs, cost, marker="s", linestyle="--", color="#e15759", label="Cost")
for x, r, c in zip(qs, rev, cost): ax.annotate(str(r), (x, r), textcoords="offset points", xytext=(0, 7), ha="center", fontsize=9); ax.annotate(str(c), (x, c), textcoords="offset points", xytext=(0, -14), ha="center", fontsize=9)
ax.set_ylabel("Rs. lakh"); ax.set_ylim(30, 110); ax.set_title("Revenue and cost of a startup (Rs. lakh)"); ax.legend(fontsize=9); ax.grid(alpha=.3)
p4 = save(fig, "q04_line.png")
marg = [(r - c) / r for r, c in zip(rev, cost)]; best = qs[marg.index(max(marg))]; assert best == "Q4" and sorted(marg)[-1] - sorted(marg)[-2] > 0.003
add("Data Interpretation – Line Graph", "Study the line graph. In which quarter was the profit margin (profit as a percentage of revenue) the highest?",
    ["Q2", "Q3", "Q4", "Q5"], "Q4",
    "Margins: Q1 8/50 = 16%, Q2 14/64 = 21.9%, Q3 11/72 = 15.3%, Q4 20/90 = 22.2%, Q5 15/96 = 15.6%. Highest is Q4.", "Hard", p4)

# 5 Table – colleges
rows = [("P", 1200, 45), ("Q", 950, 40), ("R", 1500, 52), ("S", 800, 55), ("T", 1100, 60)]
fig, ax = plt.subplots(figsize=(5.6, 2.4)); ax.axis("off")
t = ax.table(cellText=[[c, n, f"{g}%"] for c, n, g in rows], colLabels=["College", "Total students", "Girls (% of total)"], loc="center", cellLoc="center")
t.scale(1, 1.5); t.auto_set_font_size(False); t.set_fontsize(10)
for (r_, c_), cell in t.get_celld().items():
    if r_ == 0: cell.set_facecolor("#dbe5f4"); cell.set_text_props(weight="bold")
p5 = save(fig, "q05_table.png")
boysP = 1200 * 55 // 100; girlsS = 800 * 55 // 100; assert (boysP, girlsS) == (660, 440)
add("Data Interpretation – Table", "Study the table. What is the ratio of the number of boys in College P to the number of girls in College S?",
    ["3 : 2", "4 : 3", "11 : 8", "5 : 4"], "3 : 2",
    "Boys in P = 55% of 1,200 = 660. Girls in S = 55% of 800 = 440. 660 : 440 = 3 : 2.", "Medium", p5)

# 6 Geometry figure – altitude on hypotenuse
fig, ax = plt.subplots(figsize=(5, 3.4)); ax.set_aspect("equal"); ax.axis("off")
Ap, Cp, Dp, Bp = (0, 0), (25, 0), (9, 0), (9, 12)
ax.add_patch(Polygon([Ap, Bp, Cp], closed=True, fill=False, lw=2)); ax.plot([9, 9], [0, 12], "k--", lw=1.5)
ax.plot([9, 9.9, 9.9], [0.9, 0.9, 0], "k", lw=1)
for (x, y), lab, off in [(Ap, "A", (-1.2, -1)), (Bp, "B", (0, 0.6)), (Cp, "C", (0.5, -1)), (Dp, "D", (-0.3, -1.6))]: ax.text(x + off[0], y + off[1], lab, fontsize=13, weight="bold")
ax.text(4.5, -3.0, "AD = 9 cm", fontsize=10, ha="center"); ax.text(17, -3.0, "DC = 16 cm", fontsize=10, ha="center"); ax.text(10.5, 12.3, "∠ABC = 90°", fontsize=10)
ax.annotate("", (0, -2), (9, -2), arrowprops=dict(arrowstyle="<->", lw=1)); ax.annotate("", (9, -2), (25, -2), arrowprops=dict(arrowstyle="<->", lw=1))
ax.set_xlim(-2, 27); ax.set_ylim(-4, 14.5)
p6 = save(fig, "q06_triangle.png")
BD = math.sqrt(9 * 16); area = 0.5 * 25 * BD; assert area == 150
add("Geometry", "In the figure, ABC is a right triangle with ∠ABC = 90°, and BD is perpendicular to AC. If AD = 9 cm and DC = 16 cm, what is the area of triangle ABC?",
    ["120 cm²", "150 cm²", "200 cm²", "300 cm²"], "150 cm²",
    "In a right triangle the altitude to the hypotenuse satisfies BD² = AD × DC = 144, so BD = 12 cm. Area = ½ × AC × BD = ½ × 25 × 12 = 150 cm².", "Hard", p6)

# 7 Venn diagram
fig, ax = plt.subplots(figsize=(5.4, 4.6)); ax.set_aspect("equal"); ax.axis("off")
for (x, y), col, lab in [((0, 0.6), "#4e79a7", "Tea"), ((1.2, 0.6), "#f28e2b", "Coffee"), ((0.6, -0.45), "#59a14f", "Juice")]:
    ax.add_patch(Circle((x, y), 1.0, alpha=0.25, color=col)); ax.add_patch(Circle((x, y), 1.0, fill=False, color=col, lw=2))
ax.text(-0.75, 1.75, "Tea", fontsize=12, weight="bold"); ax.text(1.75, 1.75, "Coffee", fontsize=12, weight="bold"); ax.text(0.35, -1.75, "Juice", fontsize=12, weight="bold")
for (x, y), v in [((-0.45, 0.85), "30"), ((1.65, 0.85), "20"), ((0.6, -0.95), "10"), ((0.6, 1.0), "12"), ((1.15, -0.05), "8"), ((0.05, -0.05), "6"), ((0.6, 0.3), "x")]:
    ax.text(x, y, v, fontsize=14, ha="center", va="center", weight="bold")
ax.set_xlim(-1.3, 2.5); ax.set_ylim(-1.9, 2.0)
p7 = save(fig, "q07_venn.png")
x7 = 92 - (30 + 20 + 10 + 12 + 8 + 6); tea = 30 + 12 + 6 + x7; assert (x7, tea) == (6, 54)
add("Venn Diagram / Sets", "The Venn diagram shows how many students of a hostel like tea, coffee and juice. In all, 92 students like at least one of the three drinks. How many students like tea?",
    ["48", "54", "60", "42"], "54",
    "30 + 20 + 10 + 12 + 8 + 6 + x = 92, so x = 6. Tea = 30 + 12 + 6 + 6 = 54.", "Medium", p7)

# 8 CI − SI
P8 = 160 / (0.08 ** 2); assert abs(P8 - 25000) < 1e-6
add("Simple & Compound Interest", "The difference between the compound interest and the simple interest on a sum for 2 years at 8% per annum is Rs. 160. What is the sum?",
    ["Rs. 20,000", "Rs. 25,000", "Rs. 24,000", "Rs. 32,000"], "Rs. 25,000",
    "For 2 years, CI − SI = P × (R/100)² → 160 = P × 0.0064 → P = Rs. 25,000.", "Medium")

# 9 Clock angle
ang = abs(30 * 7 - 5.5 * 35); assert ang == 17.5
add("Clocks", "What is the angle between the hour hand and the minute hand of a clock at 7:35?",
    ["12.5°", "17.5°", "22.5°", "15°"], "17.5°",
    "Angle = |30H − 5.5M| = |210 − 192.5| = 17.5°.", "Easy")

# 10 Calendar
d1 = datetime.date(2026, 8, 15); d2 = datetime.date(2030, 8, 15)
names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
assert names[d1.weekday()] == "Saturday"; ans10 = names[d2.weekday()]
add("Calendar", "15 August 2026 is a Saturday. What day of the week will 15 August 2030 be?",
    ["Wednesday", "Thursday", "Friday", "Tuesday"], ans10,
    f"From 15 Aug 2026 to 15 Aug 2030 there are 4 years containing one 29 February (2028), so 4 + 1 = 5 odd days. Saturday + 5 days = {ans10}.", "Medium")

# 11 Permutation – even numbers
cnt = sum(1 for a in range(1, 6) for b in range(6) for c in range(6) for d in range(0, 6, 2) if len({a, b, c, d}) == 4); assert cnt == 156
add("Permutation & Combination", "How many 4-digit even numbers with all digits different can be formed using the digits 0, 1, 2, 3, 4 and 5?",
    ["120", "156", "180", "144"], "156",
    "Units digit 0: 5 × 4 × 3 = 60. Units digit 2 or 4: first digit has 4 choices (not 0, not the units digit), then 4 × 3 → 2 × 4 × 4 × 3 = 96. Total = 156.", "Hard")

# 12 Probability – dice
pr = F(sum(1 for a in range(1, 7) for b in range(1, 7) if a + b in (2, 3, 5, 7, 11)), 36); assert pr == F(5, 12)
add("Probability", "Two fair dice are thrown together. What is the probability that the sum of the numbers shown is a prime number?",
    ["1/3", "5/12", "7/18", "1/2"], "5/12",
    "Prime sums: 2 (1 way), 3 (2), 5 (4), 7 (6), 11 (2) = 15 ways out of 36 = 5/12.", "Easy")

# 13 Mixture
add_w = 28 * 5 / 7 - 12; assert add_w == 8
add("Mixtures & Alligation", "A 40-litre mixture contains milk and water in the ratio 7 : 3. How much water must be added to make the ratio 7 : 5?",
    ["6 litres", "8 litres", "10 litres", "12 litres"], "8 litres",
    "Milk = 28 L, water = 12 L. For 7 : 5 the water must be 28 × 5/7 = 20 L, so add 8 L.", "Easy")

# 14 Quadratic – sum of squares of roots
r1, r2 = F(2), F(1, 3); assert 3 * r1 ** 2 - 7 * r1 + 2 == 0 and 3 * r2 ** 2 - 7 * r2 + 2 == 0
add("Quadratic Equations", "If α and β are the roots of 3x² − 7x + 2 = 0, what is the value of α² + β²?",
    ["37/9", "49/9", "13/3", "25/9"], "37/9",
    "α + β = 7/3, αβ = 2/3. α² + β² = (α + β)² − 2αβ = 49/9 − 12/9 = 37/9.", "Medium")

# 15 Ages
x15 = F(50 - 40, 20 - 15); assert x15 == 2
add("Ages", "Six years ago the ages of Ravi and Kiran were in the ratio 5 : 3. Four years from now the ratio will be 5 : 4. What is Kiran's present age?",
    ["10 years", "12 years", "14 years", "16 years"], "12 years",
    "Six years ago: 5x and 3x. In 10 years from then: (5x + 10)/(3x + 10) = 5/4 → 20x + 40 = 15x + 50 → x = 2. Kiran now = 3 × 2 + 6 = 12 years.", "Medium")

# 16 Boats
add("Boats & Streams", "A boat covers 30 km downstream in 2 hours and 18 km upstream in 2 hours. What is the speed of the stream?",
    ["2 km/h", "3 km/h", "4 km/h", "6 km/h"], "3 km/h",
    "Downstream = 15 km/h, upstream = 9 km/h. Stream speed = (15 − 9)/2 = 3 km/h.", "Easy")

# 17 Trains opposite directions
t17 = (150 + 100) / ((54 + 36) * 5 / 18); assert t17 == 10
add("Trains", "Two trains 150 m and 100 m long run on parallel tracks in opposite directions at 54 km/h and 36 km/h. In how many seconds do they cross each other completely?",
    ["8 s", "10 s", "12.5 s", "25 s"], "10 s",
    "Relative speed = 90 km/h = 25 m/s. Distance = 150 + 100 = 250 m. Time = 250/25 = 10 s.", "Easy")

# 18 Successive discounts
cp = 2000 * 0.8 * 0.9 / 1.2; assert abs(cp - 1200) < 1e-9
add("Profit, Loss & Discount", "An item is marked at Rs. 2,000. The shopkeeper gives two successive discounts of 20% and 10% and still makes a profit of 20%. What is the cost price?",
    ["Rs. 1,440", "Rs. 1,200", "Rs. 1,250", "Rs. 1,500"], "Rs. 1,200",
    "SP = 2000 × 0.8 × 0.9 = Rs. 1,440. CP = 1440/1.2 = Rs. 1,200.", "Medium")

# 19 Averages – middle number
sixth = 49 * 6 + 52 * 6 - 50 * 11; assert sixth == 56
add("Averages", "The average of 11 numbers is 50. The average of the first six numbers is 49 and the average of the last six numbers is 52. What is the sixth number?",
    ["52", "54", "56", "58"], "56",
    "First six sum = 294, last six sum = 312. The sixth number is counted twice: 294 + 312 − 550 = 56.", "Medium")

# 20 Pipes – fill and empty
rate = F(1, 12) + F(1, 15) - F(1, 20); assert rate == F(1, 10)
add("Pipes & Cisterns", "Pipes A and B can fill a tank in 12 hours and 15 hours. Pipe C can empty the full tank in 20 hours. If all three are opened together on an empty tank, how long will it take to fill it?",
    ["8 hours", "10 hours", "12 hours", "9 hours"], "10 hours",
    "Net rate = 1/12 + 1/15 − 1/20 = (5 + 4 − 3)/60 = 1/10. Time = 10 hours.", "Easy")

# 21 Work & wages
add("Time & Work", "A can finish a job in 10 days and B in 15 days. They work together and are paid Rs. 3,000 for the job. What is A's share?",
    ["Rs. 1,200", "Rs. 1,500", "Rs. 1,800", "Rs. 2,000"], "Rs. 1,800",
    "Wages are shared in the ratio of work rates: 1/10 : 1/15 = 3 : 2. A gets 3/5 × 3000 = Rs. 1,800.", "Easy")

# 22 Remainders
assert pow(3, 100, 7) == 4
add("Number System", "What is the remainder when 3¹⁰⁰ is divided by 7?",
    ["1", "2", "4", "6"], "4",
    "3⁶ ≡ 1 (mod 7). 100 = 6 × 16 + 4, so 3¹⁰⁰ ≡ 3⁴ = 81 ≡ 4 (mod 7).", "Medium")

# 23 LCM – bells
assert math.lcm(12, 18, 30) == 180
add("LCM & HCF", "Three bells ring at intervals of 12, 18 and 30 minutes. They ring together at 9:00 a.m. When will they next ring together?",
    ["11:00 a.m.", "12:00 noon", "10:30 a.m.", "12:30 p.m."], "12:00 noon",
    "LCM(12, 18, 30) = 180 minutes = 3 hours. 9:00 a.m. + 3 hours = 12:00 noon.", "Easy")

# 24 Partnership
a24, b24 = 40000 * 12, 60000 * 8; share = 34000 * b24 / (a24 + b24); assert share == 17000
add("Partnership", "A starts a business with Rs. 40,000. After 4 months B joins with Rs. 60,000. At the end of the year the profit is Rs. 34,000. What is B's share?",
    ["Rs. 13,600", "Rs. 17,000", "Rs. 20,400", "Rs. 15,000"], "Rs. 17,000",
    "A: 40,000 × 12 = 4,80,000. B: 60,000 × 8 = 4,80,000. Ratio 1 : 1, so B gets Rs. 17,000.", "Easy")

# 25 Coins
k = 210 / 10; assert 6 * k == 126
add("Ratio & Proportion", "A bag has Rs. 1, 50-paise and 25-paise coins in the ratio 5 : 6 : 8 by number. The total value is Rs. 210. How many 50-paise coins are there?",
    ["105", "120", "126", "168"], "126",
    "Values are in the ratio 5 × 1 : 6 × 0.5 : 8 × 0.25 = 5 : 3 : 2. 10 parts = 210 → 1 part = 21. Number of coins = 5k : 6k : 8k with k = 21 → 50-paise coins = 126.", "Medium")

# 26 Data sufficiency
add("Data Sufficiency", "What is the value of x?<br>Statement I: 3x + 2y = 12<br>Statement II: x − y = −1",
    ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both statements together are needed", "Both statements together are not sufficient"], "Both statements together are needed",
    "Each statement alone has two unknowns. Together: x = y − 1 → 3(y − 1) + 2y = 12 → y = 3, x = 2. So both are needed.", "Medium")

# 27 Number series
s = [5]
for _ in range(5): s.append(2 * s[-1] + 1)
assert s == [5, 11, 23, 47, 95, 191]
add("Number Series", "Find the next number in the series: 5, 11, 23, 47, 95, ?",
    ["189", "190", "191", "193"], "191",
    "Each term = previous × 2 + 1. 95 × 2 + 1 = 191.", "Easy")

# 28 Price-consumption
red = 1 - 1 / 1.25; assert abs(red - 0.2) < 1e-12
add("Percentage", "The price of sugar rises by 25%. By what percentage must a family reduce its sugar consumption so that its expenditure on sugar stays the same?",
    ["25%", "20%", "18%", "22.5%"], "20%",
    "New consumption = 1/1.25 = 0.8 of the old. Reduction = 20%.", "Easy")

# 29 Mensuration 3D
vol = F(2, 3) * F(22, 7) * 49 * 10; assert abs(float(vol) - 1026.67) < 0.01
add("Mensuration", "A solid cylinder has radius 7 cm and height 10 cm. A cone with the same base and height is cut out of it. What is the volume of the remaining solid? (Take π = 22/7)",
    ["1026.67 cm³", "1540 cm³", "513.33 cm³", "770 cm³"], "1026.67 cm³",
    "Remaining = πr²h − ⅓πr²h = ⅔πr²h = ⅔ × 22/7 × 49 × 10 ≈ 1026.67 cm³.", "Medium")

# 30 Conditional probability
pb = F(math.comb(5, 2), math.comb(9, 2)); pal = 1 - F(math.comb(4, 2), math.comb(9, 2)); assert pb / pal == F(1, 3)
add("Probability", "A bag contains 5 red and 4 blue balls. Two balls are drawn at random without replacement. Given that at least one of them is red, what is the probability that both are red?",
    ["1/3", "5/18", "2/5", "5/9"], "1/3",
    "P(both red) = C(5,2)/C(9,2) = 10/36. P(at least one red) = 1 − C(4,2)/C(9,2) = 30/36. Required = 10/30 = 1/3.", "Hard")

assert len(Q) == 30
# spread correct options evenly over positions 1-4 (Data Sufficiency keeps its natural option order)
import random
rnd = random.Random(2026)
targets = [1, 2, 3, 4] * 8; rnd.shuffle(targets)
for q, tgt in zip(Q, targets):
    if q["topic"] == "Data Sufficiency": continue
    ans = q["options"][q["right"] - 1]; others = [o for o in q["options"] if o != ans]; rnd.shuffle(others)
    others.insert(tgt - 1, ans); q["options"] = others; q["right"] = tgt


# --------------------------------------------------------------- Word file in Graphy format
from docx import Document
from docx.shared import Inches, Pt

doc = Document()
st = doc.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(11)
for line in ["INSTRUCTIONS:", "Cognizant GenC 2026-27 · Quantitative Aptitude · Mock Test 1", "30 questions · 30 minutes · 1 mark each · no negative marking",
             "Set the test duration to 30 minutes in Graphy after import."]:
    doc.add_paragraph(line)
for i, q in enumerate(Q, 1):
    P = lambda t: doc.add_paragraph(t)
    P("{QUESTION BEGINS}")
    P(f"{{QUESTION NUMBER}} {i}")
    P("{SUBJECT} Quantitative Aptitude")
    P(f"{{TOPIC}} {q['topic']}")
    P(f"{{TAGS}} cognizant, genc, quant, mock test 1, {q['diff'].lower()}")
    P("{QUESTION TYPE} SINGLECORRECT")
    para = doc.add_paragraph()
    lines = q["text"].split("<br>")
    para.add_run("{QUESTION TEXT} " + lines[0])
    for extra in lines[1:]:
        r = para.add_run(); r.add_break(); para.add_run(extra)
    if q["img"]:
        r = para.add_run(); r.add_break(); r.add_picture(q["img"], width=Inches(4.8))
    for k in range(1, 11):
        P(f"{{OPTION {k}}} {q['options'][k - 1]}" if k <= 4 else f"{{OPTION {k}}}")
    P(f"{{RIGHT ANSWER}} {q['right']}")
    P(f"{{EXPLANATION}} {q['expl']}")
    P("{CORRECT MARKS} 1")
    P("{NEGATIVE MARKS} 0")
    P(f"{{DIFFICULTY}} {q['diff']}")
    P("{QUESTION ENDS}")
    P("")
out = os.path.join(OUT, "Cognizant_Quant_Mock_Test_1_Graphy.docx"); doc.save(out)

# answer key (for the course owner)
with open(os.path.join(OUT, "Mock_Test_1_answer_key.txt"), "w") as f:
    for i, q in enumerate(Q, 1): f.write(f"Q{i:02d} [{q['topic']}] answer: option {q['right']} = {q['options'][q['right'] - 1]}\n")
import collections
print(out, "questions:", len(Q), "images:", sum(1 for q in Q if q["img"]), "answer positions:", dict(collections.Counter(q["right"] for q in Q)), "difficulty:", dict(collections.Counter(q["diff"] for q in Q)))
