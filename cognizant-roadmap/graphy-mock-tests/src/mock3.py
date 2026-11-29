import sys, math
import numpy as np
from fractions import Fraction as F
from common import Mock, plt, COL
from matplotlib.patches import Polygon, Arc
M = Mock(3, sys.argv[1] if len(sys.argv) > 1 else "out")

# Radar chart
cats = ["Coding", "Aptitude", "Logic", "English", "Domain", "Teamwork"]; X = [8, 6, 9, 7, 5, 8]; Y = [6, 7, 7, 6, 6, 8]
ang = np.linspace(0, 2 * np.pi, 6, endpoint=False).tolist(); ang += ang[:1]
fig = plt.figure(figsize=(5, 4.6)); ax = fig.add_subplot(111, polar=True)
for arr, col, lab in [(X, COL[0], "Candidate X"), (Y, COL[3], "Candidate Y")]:
    v = arr + arr[:1]; ax.plot(ang, v, color=col, marker="o", label=lab); ax.fill(ang, v, color=col, alpha=.15)
    for a_, r_ in zip(ang, v): ax.text(a_, r_ + 0.6, str(r_), color=col, ha="center", fontsize=9, weight="bold")
ax.set_xticks(ang[:-1]); ax.set_xticklabels(cats); ax.set_ylim(0, 10); ax.set_yticks([2, 4, 6, 8, 10]); ax.set_yticklabels([])
ax.legend(loc="upper right", bbox_to_anchor=(1.32, 1.12), fontsize=9); ax.set_title("Interview scores (out of 10)", pad=18)
p = M.save(fig, "radar.png")
pc = F(sum(X) - sum(Y), sum(Y)) * 100; assert (sum(X), sum(Y)) == (43, 40) and pc == F(15, 2)
M.add("di-radar-total-compare", "Data Interpretation – Radar Chart",
      "The radar chart shows the interview scores of two candidates in six areas. By what percentage is the total score of Candidate X more than that of Candidate Y?",
      ["7.5%", "3%", "6.98%", "8%"], "7.5%",
      "Total X = 8+6+9+7+5+8 = 43. Total Y = 6+7+7+6+6+8 = 40. (43 − 40)/40 × 100 = 7.5%.", "Medium", p)

# Horizontal bar
city = ["A", "B", "C", "D", "E", "F"]; pop = [48, 36, 60, 24, 42, 30]
fig, ax = plt.subplots(figsize=(6, 3.6)); bars = ax.barh(city[::-1], pop[::-1], color=COL[2])
for b_, v in zip(bars, pop[::-1]): ax.text(v + 0.8, b_.get_y() + b_.get_height() / 2, v, va="center")
ax.set_xlabel("Population (in lakh)"); ax.set_xlim(0, 70); ax.set_title("Population of six cities")
p = M.save(fig, "hbar.png")
avg = F(sum(pop), 6); above = [v for v in pop if v > avg]; assert avg == 40 and F(sum(above), len(above)) == 50
M.add("di-hbar-above-average", "Data Interpretation – Horizontal Bar",
      "Study the bar chart. What is the average population of only those cities whose population is above the average population of all six cities?",
      ["50 lakh", "46 lakh", "48 lakh", "52 lakh"], "50 lakh",
      "Average of all six = 240/6 = 40 lakh. Cities above 40: A (48), C (60), E (42). Their average = 150/3 = 50 lakh.", "Medium", p)

# Combo bar + line
mon = ["Jan", "Feb", "Mar", "Apr", "May"]; units = [20, 25, 18, 30, 24]; price = [50, 48, 60, 45, 55]
fig, ax = plt.subplots(figsize=(6.2, 3.8)); bb = ax.bar(mon, units, color=COL[0], alpha=.85, label="Units sold ('000)")
for b_, v in zip(bb, units): ax.text(b_.get_x() + b_.get_width() / 2, 2, v, ha="center", color="white", weight="bold")
ax.set_ylabel("Units sold (thousands)"); ax.set_ylim(0, 40); ax2 = ax.twinx()
ax2.plot(mon, price, color=COL[3], marker="o", lw=2, label="Price per unit (Rs.)")
for m_, v in zip(mon, price): ax2.annotate(f"Rs.{v}", (m_, v), textcoords="offset points", xytext=(0, 9), ha="center", color=COL[3], fontsize=9, weight="bold", bbox=dict(fc="white", ec="none", pad=1))
ax2.set_ylabel("Price per unit (Rs.)"); ax2.set_ylim(30, 70)
h1, l1 = ax.get_legend_handles_labels(); h2, l2 = ax2.get_legend_handles_labels(); ax.legend(h1 + h2, l1 + l2, loc="upper left", fontsize=8)
ax.set_title("Units sold and price of a gadget")
p = M.save(fig, "combo.png")
rev = [u * pr for u, pr in zip(units, price)]; best = mon[rev.index(max(rev))]; assert best == "Apr" and sorted(rev)[-2] == 1320
M.add("di-combo-revenue", "Data Interpretation – Bar + Line Chart",
      "The bars show the units sold and the line shows the price per unit of a gadget. In which month was the sales revenue (units × price) the highest?",
      ["Apr", "May", "Feb", "Mar"], "Apr",
      "Revenue (Rs. thousand): Jan 1000, Feb 1200, Mar 1080, Apr 30 × 45 = 1350, May 24 × 55 = 1320. Highest is April.", "Hard", p)

# Two pies
y24 = {"Science": 40, "Commerce": 35, "Arts": 25}; y25 = {"Science": 37, "Commerce": 39, "Arts": 24}
fig, axs = plt.subplots(1, 2, figsize=(7.4, 3.6))
for ax, d_, t_ in [(axs[0], y24, "2024 (Total = 1,200 students)"), (axs[1], y25, "2025 (Total = 1,400 students)")]:
    ax.pie(d_.values(), labels=[f"{k}\n{v}%" for k, v in d_.items()], colors=COL[:3], startangle=90, counterclock=False, wedgeprops=dict(edgecolor="white"))
    ax.set_title(t_, fontsize=10)
fig.suptitle("Students of a college by stream", fontsize=11)
p = M.save(fig, "two_pies.png")
c24 = 1200 * 35 // 100; c25 = 1400 * 39 // 100; assert (c24, c25) == (420, 546) and F(c25 - c24, c24) * 100 == 30
M.add("di-two-pies-growth", "Data Interpretation – Two Pie Charts",
      "The two pie charts show students of a college by stream in 2024 and 2025. By what percentage did the number of Commerce students increase from 2024 to 2025?",
      ["30%", "4%", "11.4%", "25%"], "30%",
      "Commerce 2024 = 35% of 1,200 = 420. Commerce 2025 = 39% of 1,400 = 546. Increase = 126/420 × 100 = 30%. (The 4% difference in share is a trap.)", "Medium", p)

# Trapezium
fig, ax = plt.subplots(figsize=(5.2, 2.9)); ax.set_aspect("equal"); ax.axis("off")
A, B, C, D = (0, 0), (22, 0), (16, 8), (6, 8)
ax.add_patch(Polygon([A, B, C, D], closed=True, fill=True, fc="#e8f0fb", ec="k", lw=2))
for (x, y), l, o in [(A, "A", (-1, -1)), (B, "B", (.4, -1)), (C, "C", (.4, .3)), (D, "D", (-1, .3))]: ax.text(x + o[0], y + o[1], l, weight="bold", fontsize=12)
ax.text(11, -1.6, "AB = 22 cm", ha="center"); ax.text(11, 8.5, "DC = 10 cm", ha="center"); ax.text(2.2, 4.2, "AD = 10 cm", ha="right"); ax.text(19.8, 4.2, "BC = 10 cm")
ax.set_xlim(-8, 28); ax.set_ylim(-2.5, 10)
p = M.save(fig, "trapezium.png")
h = math.isqrt(10 ** 2 - 6 ** 2); ar = F(22 + 10, 2) * h; assert h == 8 and ar == 128
M.add("geo-trapezium-area", "Mensuration – Trapezium (Figure)",
      "ABCD is a trapezium with AB ∥ DC, AB = 22 cm, DC = 10 cm and AD = BC = 10 cm. What is its area?",
      ["128 cm²", "160 cm²", "176 cm²", "112 cm²"], "128 cm²",
      "The equal slanting sides make each overhang (22 − 10)/2 = 6 cm. Height = √(10² − 6²) = 8 cm. Area = ½ × (22 + 10) × 8 = 128 cm².", "Medium", p)

# Similar triangles
fig, ax = plt.subplots(figsize=(4.6, 3.8)); ax.set_aspect("equal"); ax.axis("off")
A, B, C = (5, 9), (0, 0), (12, 0); D = (A[0] + (B[0] - A[0]) * .4, A[1] + (B[1] - A[1]) * .4); E = (A[0] + (C[0] - A[0]) * .4, A[1] + (C[1] - A[1]) * .4)
ax.add_patch(Polygon([B, C, E, D], closed=True, fc="#fde2c8", ec="none")); ax.add_patch(Polygon([A, B, C], closed=True, fill=False, lw=2)); ax.plot([D[0], E[0]], [D[1], E[1]], "k", lw=2)
for (x, y), l, o in [(A, "A", (-.2, .4)), (B, "B", (-.8, -.6)), (C, "C", (.3, -.6)), (D, "D", (-.9, 0)), (E, "E", (.3, 0))]: ax.text(x + o[0], y + o[1], l, weight="bold", fontsize=12)
ax.text(3.2, 7.4, "AD = 4 cm", ha="right"); ax.text(0.8, 2.6, "DB = 6 cm", ha="right"); ax.text(6, 2.4, "DE ∥ BC", ha="center")
ax.set_xlim(-5, 14); ax.set_ylim(-1.5, 10.5)
p = M.save(fig, "similar.png")
k = F(4 + 6, 4) ** 2; ABC = 32 * k; assert ABC == 200 and ABC - 32 == 168
M.add("geo-similar-area", "Geometry – Similar Triangles (Figure)",
      "In triangle ABC, DE is parallel to BC, AD = 4 cm and DB = 6 cm. If the area of triangle ADE is 32 cm², what is the area of the shaded quadrilateral DBCE?",
      ["168 cm²", "200 cm²", "136 cm²", "48 cm²"], "168 cm²",
      "△ADE ~ △ABC with ratio AD : AB = 4 : 10. Areas are in the ratio 16 : 100, so △ABC = 32 × 100/16 = 200 cm². DBCE = 200 − 32 = 168 cm².", "Hard", p)

# Angle of elevation
fig, ax = plt.subplots(figsize=(5.8, 3.4)); ax.set_aspect("equal"); ax.axis("off")
H = 20 * 3 ** .5; T = (60, 0)
ax.plot([0, 66], [0, 0], "k", lw=1.5); ax.plot([60, 60], [0, H], color="#555", lw=6)
ax.plot([0, 60], [0, H], color=COL[3], ls="--"); ax.plot([40, 60], [0, H], color=COL[0], ls="--")
ax.add_patch(Arc((0, 0), 16, 16, theta1=0, theta2=30)); ax.text(9, 1.6, "30°"); ax.add_patch(Arc((40, 0), 10, 10, theta1=0, theta2=60)); ax.text(44.5, 3, "60°")
ax.text(0, -3.5, "P", weight="bold", ha="center"); ax.text(40, -3.5, "Q", weight="bold", ha="center"); ax.text(62, H / 2, "Tower\nh = ?", va="center")
ax.annotate("", (0, -6), (40, -6), arrowprops=dict(arrowstyle="<->")); ax.text(20, -9, "40 m", ha="center")
ax.set_xlim(-3, 74); ax.set_ylim(-11, H + 3)
p = M.save(fig, "elevation.png")
h_ = math.tan(math.radians(60)) * 20; assert abs(h_ - 40 * math.tan(math.radians(30)) - 20 * 0) > 0 and abs(h_ - 20 * 3 ** .5) < 1e-9
assert abs(h_ / math.tan(math.radians(30)) - h_ / math.tan(math.radians(60)) - 40) < 1e-9
M.add("hd-two-angles", "Heights & Distances (Figure)",
      "From point P the angle of elevation of the top of a tower is 30°. After walking 40 m towards the tower to Q, the angle becomes 60°. What is the height of the tower?",
      ["20√3 m", "40√3 m", "20 m", "40 m"], "20√3 m",
      "Let the distance from Q to the tower be x. h = x√3 and h = (x + 40)/√3. So 3x = x + 40 → x = 20 m and h = 20√3 ≈ 34.64 m.", "Medium", p)

# Grid paths
fig, ax = plt.subplots(figsize=(5, 3.4)); ax.set_aspect("equal"); ax.axis("off")
for i in range(6): ax.plot([i, i], [0, 3], color="#888")
for j in range(4): ax.plot([0, 5], [j, j], color="#888")
for (x, y), l, c in [((0, 0), "A", COL[2]), ((5, 3), "B", COL[3]), ((2, 1), "C", COL[0])]:
    ax.plot(x, y, "o", ms=12, color=c); ax.text(x - .25, y + .18, l, fontsize=13, weight="bold")
ax.set_xlim(-.6, 5.6); ax.set_ylim(-.4, 3.5)
p = M.save(fig, "grid_paths.png")
paths = math.comb(3, 1) * math.comb(5, 2); assert paths == 30 and math.comb(8, 3) == 56
M.add("pnc-grid-paths-via", "Permutation & Combination (Figure)",
      "The figure is a map of streets. A person walks from A to B moving only right or up along the streets. How many different shortest routes pass through point C?",
      ["30", "56", "18", "15"], "30",
      "A → C needs 2 rights and 1 up: C(3,1) = 3 ways. C → B needs 3 rights and 2 ups: C(5,2) = 10 ways. Total = 3 × 10 = 30.", "Hard", p)

# ---------- text questions ----------
Mx = F(25 + 20, F(45 - 30, 100)); pas = F(30, 100) * Mx + 25; assert Mx == 300 and pas == 115 and F(45, 100) * Mx - 20 == pas
M.add("pct-exam-fail-by", "Percentage",
      "A student who scores 30% of the maximum marks fails by 25 marks. Another student who scores 45% gets 20 marks more than the pass marks. What are the pass marks?",
      ["115", "120", "110", "105"], "115",
      "45% − 30% = 15% of maximum = 25 + 20 = 45, so maximum = 300. Pass marks = 30% of 300 + 25 = 115.", "Medium")

cp1 = F(990) / F(11, 10); cp2 = F(990) / F(9, 10); assert (cp1, cp2) == (900, 1100) and 2 * 990 - (cp1 + cp2) == -20
M.add("pl-same-sp-gain-loss", "Profit & Loss",
      "A trader sells two phones at Rs. 990 each. On one he gains 10% and on the other he loses 10%. What is his overall result?",
      ["Loss of Rs. 20", "No profit, no loss", "Gain of Rs. 20", "Loss of Rs. 10"], "Loss of Rs. 20",
      "CPs: 990/1.1 = 900 and 990/0.9 = 1100. Total CP = 2000, total SP = 1980 → loss of Rs. 20 (1% loss).", "Easy")

ci = 16000 * F(21, 20) ** 3 - 16000; assert ci == 2522
M.add("ci-half-yearly", "Compound Interest",
      "What is the compound interest on Rs. 16,000 for 1½ years at 10% per annum, compounded half-yearly?",
      ["Rs. 2,522", "Rs. 2,400", "Rs. 2,480", "Rs. 2,648"], "Rs. 2,522",
      "Half-yearly rate = 5%, periods = 3. Amount = 16000 × 1.05³ = 18,522. CI = Rs. 2,522.", "Medium")

x = F(12000 * 10 - 106000, 2); assert x == 7000 and x * F(8, 100) + (12000 - x) * F(10, 100) == 1060
M.add("si-two-parts", "Simple Interest",
      "Rs. 12,000 is lent in two parts, one at 8% and the other at 10% simple interest per year. The total yearly interest is Rs. 1,060. How much was lent at 8%?",
      ["Rs. 7,000", "Rs. 5,000", "Rs. 6,000", "Rs. 8,000"], "Rs. 7,000",
      "Let x be at 8%. 0.08x + 0.10(12000 − x) = 1060 → 1200 − 0.02x = 1060 → x = Rs. 7,000.", "Easy")

xx = 2500; yy = 2 * xx - 2500; assert 5 * xx - 3 * yy == 5000 and 4 * xx - 2 * yy == 5000 and 5 * xx == 12500
M.add("ratio-income-expense", "Ratio & Proportion",
      "The incomes of A and B are in the ratio 5 : 4 and their expenses are in the ratio 3 : 2. If each of them saves Rs. 5,000, what is A's income?",
      ["Rs. 12,500", "Rs. 10,000", "Rs. 15,000", "Rs. 11,250"], "Rs. 12,500",
      "5x − 3y = 5000 and 4x − 2y = 5000. From the second, y = 2x − 2500. Then 5x − 6x + 7500 = 5000 → x = 2500. A's income = 5 × 2500 = Rs. 12,500.", "Medium")

now5 = 5 * 17 + 5 * 3; baby = 6 * 17 - now5; assert baby == 2
M.add("ages-baby-born-average", "Ages",
      "Three years ago the average age of a family of 5 members was 17 years. A baby has since been born, and the average age of the family is still 17 years today. How old is the baby?",
      ["2 years", "1 year", "3 years", "1.5 years"], "2 years",
      "Total of the 5 members today = 5 × 17 + 15 = 100. Total of 6 members = 6 × 17 = 102. Baby = 2 years.", "Medium")

assert 65 + 8 * F(5, 2) == 85
M.add("avg-replacement", "Averages",
      "The average weight of 8 people increases by 2.5 kg when a new person replaces one of them who weighs 65 kg. What is the weight of the new person?",
      ["85 kg", "75 kg", "80 kg", "90 kg"], "85 kg",
      "Total weight rises by 8 × 2.5 = 20 kg. New person = 65 + 20 = 85 kg.", "Easy")

done = 6 * (F(1, 20) + F(1, 30)); rest = (1 - done) * 30; assert done == F(1, 2) and 6 + rest == 21
M.add("work-one-leaves", "Time & Work",
      "A can do a job in 20 days and B in 30 days. They work together for 6 days, then A leaves. In how many days in total is the job finished?",
      ["21 days", "15 days", "18 days", "20 days"], "21 days",
      "In 6 days together they do 6 × (1/20 + 1/30) = 1/2. B does the other half in 15 days. Total = 6 + 15 = 21 days.", "Medium")

filled = 3 * (F(1, 6) + F(1, 9)); assert filled == F(5, 6) and (1 - filled) / F(1, 6) == 1
M.add("pipe-alternate-hours", "Pipes & Cisterns",
      "Pipe A fills a tank in 6 hours and pipe B in 9 hours. They are opened one at a time for 1 hour each, alternately, starting with A. How long does it take to fill the empty tank?",
      ["7 hours", "7.5 hours", "6.5 hours", "8 hours"], "7 hours",
      "Every 2 hours: 1/6 + 1/9 = 5/18. After 6 hours: 15/18. Remaining 3/18 = 1/6 is filled by A in exactly 1 hour. Total = 7 hours.", "Medium")

t = F(100, 1000) / (10 - 8); assert t * 8 * 1000 == 400
M.add("tsd-police-chase", "Speed, Time & Distance",
      "A thief is spotted by a policeman 100 m away. The thief starts running at 8 km/h and the policeman chases him at 10 km/h. How far will the thief have run when he is caught?",
      ["400 m", "500 m", "300 m", "250 m"], "400 m",
      "Relative speed = 2 km/h. Time to close 0.1 km = 0.05 h. Thief covers 8 × 0.05 = 0.4 km = 400 m.", "Medium")

c = F(80, 100) * F(75, 100); assert 100 - 100 * c == 40
M.add("race-beats-by", "Races",
      "In a 100 m race, A beats B by 20 m and B beats C by 25 m. By how many metres does A beat C in a 100 m race?",
      ["40 m", "45 m", "35 m", "50 m"], "40 m",
      "When A runs 100, B runs 80. When B runs 100, C runs 75, so when B runs 80, C runs 60. A beats C by 40 m.", "Medium")

assert F(48, 12) + F(48, 8) == 10
M.add("boat-round-trip", "Boats & Streams",
      "A boat's speed in still water is 10 km/h and the stream flows at 2 km/h. How long will it take to go 48 km downstream and come back?",
      ["10 hours", "9.6 hours", "8 hours", "12 hours"], "10 hours",
      "Downstream 12 km/h → 4 h. Upstream 8 km/h → 6 h. Total = 10 hours.", "Easy")

milk = 40 * F(9, 10) ** 3; assert milk == F(2916, 100)
M.add("mix-repeated-replacement", "Mixtures & Alligation",
      "A container has 40 litres of milk. 4 litres are taken out and replaced with water. This is done two more times (3 times in all). How much milk is left?",
      ["29.16 litres", "28 litres", "30.4 litres", "27.5 litres"], "29.16 litres",
      "Each time 1/10 is removed, so milk left = 40 × (9/10)³ = 40 × 0.729 = 29.16 litres.", "Medium")

xd = [d for d in range(10) if int(f"543{d}72") % 11 == 0]; assert xd == [9]
M.add("num-divisible-by-11-digit", "Number System – Divisibility",
      "The six-digit number 543x72 is divisible by 11. What is the digit x?", ["9", "2", "6", "4"], "9",
      "For 11, (sum of alternate digits) − (sum of the others) must be a multiple of 11: (2 + x + 4) − (7 + 3 + 5) = x − 9 = 0 → x = 9.", "Easy")

hcf = math.gcd(4665 - 1305, 6905 - 4665, 6905 - 1305); assert hcf == 1120 and len({v % hcf for v in (1305, 4665, 6905)}) == 1
M.add("num-hcf-same-remainder", "LCM & HCF",
      "What is the largest number that divides 1305, 4665 and 6905 leaving the same remainder in each case?",
      ["1120", "1210", "560", "280"], "1120",
      "The number must divide the differences: 3360, 2240 and 5600. HCF(3360, 2240, 5600) = 1120.", "Hard")

assert 8 ** 2 - 4 * 2 * 8 == 0
M.add("alg-equal-roots-k", "Quadratic Equations",
      "For what positive value of k does the equation 2x² − kx + 8 = 0 have two equal roots?", ["8", "4", "16", "6"], "8",
      "Equal roots → discriminant = 0: k² − 4 × 2 × 8 = 0 → k² = 64 → k = 8.", "Easy")

assert math.comb(9, 3) - math.comb(5, 3) == 74
M.add("pnc-at-least-one", "Permutation & Combination",
      "A committee of 3 is to be chosen from 5 men and 4 women. In how many ways can it be chosen if it must have at least one woman?",
      ["74", "80", "64", "70"], "74",
      "All committees = C(9,3) = 84. Committees with no woman = C(5,3) = 10. Required = 84 − 10 = 74.", "Medium")

assert 1 - F(2, 3) * F(3, 4) == F(1, 2)
M.add("prob-problem-solved", "Probability",
      "The probabilities that A and B can solve a problem are 1/3 and 1/4. If both try it independently, what is the probability that the problem gets solved?",
      ["1/2", "7/12", "1/12", "5/12"], "1/2",
      "P(not solved) = (1 − 1/3)(1 − 1/4) = 2/3 × 3/4 = 1/2. P(solved) = 1 − 1/2 = 1/2.", "Easy")

m_ = F(120, F(11, 2)); assert m_ == F(240, 11)
M.add("clock-hands-coincide-between", "Clocks",
      "At what time between 4 o'clock and 5 o'clock will the hour hand and the minute hand of a clock be together?",
      ["21 9/11 minutes past 4", "20 minutes past 4", "21 3/11 minutes past 4", "22 2/11 minutes past 4"], "21 9/11 minutes past 4",
      "At 4:00 the hands are 120° apart. The minute hand gains 5.5° per minute, so it needs 120/5.5 = 240/11 = 21 9/11 minutes.", "Medium")

ser = [3, 4, 6, 8, 12, 16, 24]; assert ser[1::2] == [4, 8, 16] and ser[0::2] == [3, 6, 12, 24]
M.add("series-interleaved", "Number Series",
      "Find the next number: 3, 4, 6, 8, 12, 16, 24, ?", ["32", "36", "30", "48"], "32",
      "Two series are mixed. Odd places: 3, 6, 12, 24 (×2). Even places: 4, 8, 16, next = 32.", "Easy")

rev_ = F(110000, F(22, 7) * 70); assert rev_ == 500
M.add("mens-wheel-revolutions", "Mensuration – Circles",
      "A wheel has a diameter of 70 cm. How many complete turns does it make in covering 1.1 km? (Take π = 22/7)",
      ["500", "250", "550", "1000"], "500",
      "Circumference = 22/7 × 70 = 220 cm. 1.1 km = 1,10,000 cm. Turns = 110000/220 = 500.", "Easy")

d = F(74 - 34, 15 - 7); a = 34 - 6 * d; S = 10 * (2 * a + 19 * d); assert (a, d, S) == (4, 5, 1030)
M.add("ap-terms-to-sum", "Progressions",
      "The 7th term of an arithmetic progression is 34 and the 15th term is 74. What is the sum of its first 20 terms?",
      ["1030", "1050", "990", "1010"], "1030",
      "8d = 74 − 34 = 40 → d = 5, a = 34 − 30 = 4. S₂₀ = 20/2 × (2 × 4 + 19 × 5) = 10 × 103 = 1030.", "Medium")

M.finish()
