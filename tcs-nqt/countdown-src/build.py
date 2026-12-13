import datetime,calendar,sqlite3,html,re,sys
from days import D,P2,P3,START
LINK='https://onlinelearning8652.graphy.com/courses/TCS-NQT-2027-Mock-Test-Series---Crack-TCS-in-First-Attempt-NinjaDigital--Prime-6aecd3013efa538fba3956cd'
CH={'N':'Numerical','R':'Reasoning','V':'Verbal','AQ':'Adv Quant','AR':'Adv Reasoning','C':'Coding','M':'Full mock','I':'Admin / Interview','X':'Rest'}
def chips(l):return ''.join(f'<span class="chip c{c}">{CH[c]}</span>' for c in l)
pages=[];keys={}
def page(key,body,cls=''):
    keys[key]=len(pages)+1;pages.append((cls,body))
def hd(t):return f'<div class="hd"><span><b>◆</b> TCS NQT 2027 · COUNTDOWN ROADMAP</span><span>{t}</span></div>'
# ---------- verified SQL
db=sqlite3.connect(':memory:');c=db.cursor()
c.executescript("""create table dept(id int,name text);create table emp(id int,name text,dept_id int,salary int);
insert into dept values(1,'IT'),(2,'HR'),(3,'Ops');
insert into emp values(1,'Asha',1,50),(2,'Ravi',1,70),(3,'Meena',2,40),(4,'Karan',NULL,30),(5,'Zoya',1,70);""")
def q(s):
    r=c.execute(s).fetchall();return '\n'.join(' | '.join(str(x) for x in row) for row in r)
SQ=[("SELECT e.name, d.name FROM emp e INNER JOIN dept d ON e.dept_id=d.id ORDER BY e.id;"),
("SELECT e.name, d.name FROM emp e LEFT JOIN dept d ON e.dept_id=d.id ORDER BY e.id;"),
("SELECT dept_id, COUNT(*), MAX(salary) FROM emp WHERE dept_id IS NOT NULL GROUP BY dept_id HAVING COUNT(*)>1;"),
("SELECT DISTINCT salary FROM emp ORDER BY salary DESC LIMIT 1 OFFSET 1;"),
("SELECT name FROM emp WHERE salary=(SELECT MAX(salary) FROM emp WHERE salary<(SELECT MAX(salary) FROM emp));")]
SO=[q(s) for s in SQ]
assert SO[0]=="Asha | IT\nRavi | IT\nMeena | HR\nZoya | IT"
assert SO[2]=="1 | 3 | 70" and SO[3]=="50" and SO[4]=="Asha"
# ---------- COVER
page('cover',f'''
<div class="hd"><span style="color:#c6f432">◆ ONLINE LEARNING · ATC DEVELOPERS</span><span>BATCH 2027 · IT HIRING</span></div>
<div style="margin-top:14mm"><div class="k" style="color:#c6f432">T-MINUS · START MONDAY 14 DEC 2026</div>
<div class="big" style="font-size:150pt;color:#ff5a1f;line-height:.8">28</div>
<div class="disp" style="font-size:30pt;line-height:1;margin-top:3mm">days to be<br>test-ready.</div></div>
<div style="margin-top:9mm;max-width:132mm;font-size:11pt;color:#d9d4c3">The TCS NQT is expected in <b style="color:#fff">Jan–Feb 2027</b> (our estimate; TCS has not announced a date). This is your day-by-day plan from today until you are ready, and then a plan for the weeks that follow: what to study, which mock to take, what to fix.</div>
<div class="g4" style="margin-top:12mm">
<div class="card dark" style="background:#171e3a"><div class="k">PHASE 1</div><b class="disp" style="font-size:16pt">28 days</b><p style="font-size:8pt;color:#aeb4d0">14 Dec – 10 Jan. Learn, drill, 5 full mocks.</p></div>
<div class="card dark" style="background:#171e3a"><div class="k">PHASE 2</div><b class="disp" style="font-size:16pt">22 days</b><p style="font-size:8pt;color:#aeb4d0">11 Jan – 1 Feb. Register, sharpen, 5 more mocks.</p></div>
<div class="card dark" style="background:#171e3a"><div class="k">PHASE 3</div><b class="disp" style="font-size:16pt">5 weeks</b><p style="font-size:8pt;color:#aeb4d0">2 Feb – 2 Mar. If TCS runs later.</p></div>
<div class="card dark" style="background:#171e3a"><div class="k">INSIDE</div><b class="disp" style="font-size:16pt">+ kit</b><p style="font-size:8pt;color:#aeb4d0">Interview kit, trackers, exam-day checklist.</p></div></div>
<div style="position:absolute;left:22mm;right:16mm;bottom:20mm;border-top:1px dashed #475077;padding-top:4mm;font-size:8.4pt;color:#aeb4d0">
Dates marked “estimated” come from the TCS NQT 2027 Timeline Guide and past years. They are not TCS announcements. Check <b style="color:#fff">nextstep.tcs.com</b> for the real dates. Score targets in this guide are our suggestions, not TCS cutoffs.</div>''','cv')
# ---------- SITUATION
page('sit',hd('THE SITUATION')+f'''
<div class="k">WHERE WE STAND · 13 DEC 2026</div><h2>Test is <em>weeks</em> away,<br>not months.</h2>
<p class="lead">TCS usually runs NQT between January and May, and it has already started the 2027-batch cycle. Nobody outside TCS knows the exact date. So we plan for the earliest case and stay safe in the later ones.</p>
<div class="g3" style="margin-top:3mm">
<div class="sc"><span class="tag">SCENARIO A · FAST</span><h3>Test ≈ 1 Feb</h3><p style="font-size:8.4pt">Registration opens mid-January, exam about two weeks later (like 2025 and 2026). Phase 1 and 2 of this guide land you at your peak.</p></div>
<div class="sc"><span class="tag" style="background:#7c5cff">SCENARIO B · MID</span><h3>Test ≈ 2 Mar</h3><p style="font-size:8.4pt">Registration around 10 Feb, exam about 2 March. You get Phase 3: five more weeks of mocks.</p></div>
<div class="sc"><span class="tag" style="background:#12b5a6">SCENARIO C · SLOW</span><h3>Test ≈ mid-May</h3><p style="font-size:8.4pt">Like 2024. Repeat Phase 2 with the Arena’s new questions and move to deeper interview prep.</p></div></div>
<div class="note hon"><b>Honest note.</b> These three scenarios are estimates from the Timeline Guide and past years. Plan for A. If A does not happen, you lose nothing: you are simply more ready.</div>
<h3>Dates you can already rely on</h3>
<table><tr><th>Date</th><th>What</th><th>Status</th></tr>
<tr><td class="w">5 Dec 2026</td><td>TCS HackQuest Season 11, Round 1</td><td>Happened (per Timeline Guide)</td></tr>
<tr><td class="w">5 Jan 2027</td><td>MBA batch-2027 registration closes</td><td>From Timeline Guide</td></tr>
<tr><td class="w">2nd week of Jan</td><td>TCS Q3 results (usually)</td><td>Usual pattern, not confirmed</td></tr>
<tr><td class="w">≈ 12 Jan – 10 Feb</td><td>NQT registration window</td><td>Estimate only</td></tr>
<tr><td class="w">10 Jan 2027</td><td><b>Your goal: test-ready</b></td><td>Our plan</td></tr></table>
<h3>Who can apply</h3>
<p>Batch 2027 graduates are the sure group. Batches 2025 and 2026 may or may not be allowed: it depends on TCS. Keep studying; the content is the same.</p>
<h3>How to register (once it opens)</h3>
<div class="g4">
<div class="card"><b>1</b><p style="font-size:8.2pt">Open the TCS NextStep portal and create or log in to your account.</p></div>
<div class="card"><b>2</b><p style="font-size:8.2pt">Choose the <b>IT</b> category (not BPS).</p></div>
<div class="card"><b>3</b><p style="font-size:8.2pt">Save your <b>CT/DT reference ID</b>.</p></div>
<div class="card"><b>4</b><p style="font-size:8.2pt">Click <b>Apply for Drive</b>. Status must read “Applied for Drive”.</p></div></div>''')
# ---------- BLUEPRINT
page('blue',hd('EXAM BLUEPRINT')+f'''
<div class="k">WHAT YOU ARE PREPARING FOR</div><h2>One test. <em>190 minutes.</em></h2>
<p class="lead">Five parts. Four are 25 minutes each; the coding part is 90. Total about 190 minutes of testing. This is the pattern in the Timeline Guide.</p>
<div class="bar" style="height:13mm"><div style="width:13%;background:var(--N)">NUM<br>25</div><div style="width:13%;background:var(--V)">VERBAL<br>25</div><div style="width:13%;background:var(--R)">REAS<br>25</div><div style="width:13%;background:var(--AQ)">ADV<br>25</div><div style="width:48%;background:var(--C)">ADVANCED CODING · 90 MIN</div></div>
<table style="margin-top:4mm"><tr><th>Section</th><th>Questions</th><th>Time</th><th>Per question</th><th>What to remember</th></tr>
<tr><td><span class="chip cN">Numerical</span></td><td>20</td><td>25 min</td><td>75 s</td><td>Skip and return. Use the shortcuts.</td></tr>
<tr><td><span class="chip cV">Verbal</span></td><td>25 tasks</td><td>≈ 25 min</td><td>see below</td><td>20 sentence completions (25 s each), 4 passage recalls (30 s read, 90 s write), 1 email (9 min)</td></tr>
<tr><td><span class="chip cR">Reasoning</span></td><td>20</td><td>25 min</td><td>75 s</td><td>Draw it. Never solve in your head.</td></tr>
<tr><td><span class="chip cAQ">Advanced Q+R</span></td><td>14</td><td>25 min</td><td>107 s</td><td>Choose the 10 you can do. Do not fight the hardest.</td></tr>
<tr><td><span class="chip cC">Adv. Coding</span></td><td>2 problems</td><td>90 min</td><td>45 min each</td><td>Write a working brute force first, then optimise.</td></tr></table>
<h3>Roles</h3>
<div class="g3"><div class="card"><b class="disp">Ninja</b><p style="font-size:8.2pt">The entry role. Most candidates start here.</p></div><div class="card"><b class="disp">Digital</b><p style="font-size:8.2pt">Higher role. Generally linked to a strong Advanced section.</p></div><div class="card"><b class="disp">Prime</b><p style="font-size:8.2pt">Highest role. Generally needs strong Advanced and coding.</p></div></div>
<div class="note hon"><b>Honest note.</b> TCS publishes <b>no weightage and no cutoffs</b>. Which role you get is decided by TCS. We say “generally” because that is the common understanding, not an official rule. Salary details are in the Timeline Guide; we do not repeat them here.</div>
<h3>After the test</h3>
<p>Selected candidates go through <b>Technical</b>, <b>Managerial</b> and <b>HR</b> interviews. The interview kit is on pages @@I1@@–@@I3@@.</p>
<div class="note"><b>Why this plan puts coding last each day.</b> Quant and Reasoning get easier with repetition, but coding gains need fresh brain time. We put the coding problem in a short 25–50 minute slot every single day so it never goes cold.</div>''')
# ---------- TOOLKIT
def row(a,b,c_,d):return f'<tr><td><b>{a}</b></td><td>{b}</td><td>{c_}</td><td>{d}</td></tr>'
page('kit',hd('YOUR TOOLKIT')+f'''
<div class="k">EVERYTHING YOU NEED IS ALREADY HERE</div><h2>Guides, <em>mocks</em>, arena.</h2>
<h3>Guides (PDF)</h3>
<table class="sm"><tr><th>Guide</th><th>Chapters</th><th>Use it for</th></tr>
<tr><td><span class="chip cN">Numerical</span> Complete Guide</td><td>14: Number System → Ages, Simplification, DI</td><td>Foundation Numerical, weeks 1</td></tr>
<tr><td><span class="chip cR">Reasoning</span> Mastery Guide</td><td>20: Series → Non-verbal figures, formula sheet</td><td>Foundation Reasoning, week 2</td></tr>
<tr><td><span class="chip cV">Verbal</span> Mastery Guide</td><td>16: Parts of speech → Email writing, typing</td><td>Verbal, every day</td></tr>
<tr><td><span class="chip cAQ">Adv Quant</span> Zero-to-Hero</td><td>15: Number theory → Tricks, mini test</td><td>Advanced, week 3</td></tr>
<tr><td><span class="chip cAR">Adv Reasoning</span> Zero-to-Hero</td><td>13: Seating → Caselets, mini test</td><td>Advanced, week 3–4</td></tr>
<tr><td><span class="chip cC">Adv Coding</span> Zero-to-Hero</td><td>13: Arrays → Real TCS problems, debugging</td><td>Coding, every day</td></tr>
<tr><td><span class="chip cC">Coding</span> Actual Questions</td><td>Real TCS problems</td><td>Week 4</td></tr></table>
<h3>Graphy mock series (33 files)</h3>
<table class="sm"><tr><th>Set</th><th>Files</th><th>Questions each</th></tr>
<tr><td><span class="chip cN">Numerical</span> Mock 1–10</td><td>10</td><td>20 (Mock 7 is actual-style)</td></tr>
<tr><td>Numerical Mock 11 / 12</td><td>2</td><td>50 (equations) / 100</td></tr>
<tr><td><span class="chip cR">Reasoning</span> Full Mock 1–7</td><td>7</td><td>20</td></tr>
<tr><td>Reasoning Mock 1, 2 (Figures and Venn)</td><td>2</td><td>20 each</td></tr>
<tr><td>Reasoning Mock 3 (actual figures) / 4 / 100</td><td>3</td><td>7 / 2 / 100</td></tr>
<tr><td><span class="chip cAQ">Adv Quant</span> Mock 1–4 / Mock 5</td><td>5</td><td>14 each / 100</td></tr>
<tr><td><span class="chip cAR">Adv Reasoning</span> Mock 1–2</td><td>2</td><td>14 each</td></tr>
<tr><td><span class="chip cV">Verbal</span> Mock 1 / Email Writing</td><td>2</td><td>20 sentence completions / 10 email tasks</td></tr></table>
<div class="note">The mock series lives here:<br><span class="mono" style="font-size:6.6pt;word-break:break-all">{LINK}</span></div>
<h3>Practice Arena</h3>
<p>One HTML app with <b>unlimited unique questions</b>, sectional practice (Numerical, Reasoning, Verbal, Advanced, Coding), figure tests, a <b>full 5-section mock</b>, and <b>30 coding problems</b> (p1–p30). This plan refers to coding problems as “Arena p7” and so on.</p>
<h3>Reading the plan</h3>
<div class="ln"><span class="pill">35m</span><span>Minutes for that task</span></div><div class="ln"><span class="pill">mistake log</span><span>A notebook: one line per wrong answer (what, why, the rule)</span></div>
<div class="ln"><span class="chip cM">Full mock</span><span>Use the Arena full mock: five sections, in order, with a timer</span></div>''')
# ---------- RHYTHM
page('rhythm',hd('DAILY RHYTHM')+f'''
<div class="k">HOW EVERY DAY WORKS</div><h2>Learn. Drill. <em>Review.</em></h2>
<p class="lead">Every ticket in this guide follows the same shape, so you never waste energy deciding what to do next.</p>
<div class="g3">
<div class="card" style="border-top:1.6mm solid var(--N)"><div class="k">LEARN · ≈ 60 MIN</div><p>Read one or two chapters. Read the rules box first, then the worked examples. Do the Basic and Medium sets.</p></div>
<div class="card" style="border-top:1.6mm solid var(--R)"><div class="k">DRILL · ≈ 50 MIN</div><p>One timed mock or Arena set. Phone away, timer on. Same pressure as the real test.</p></div>
<div class="card" style="border-top:1.6mm solid var(--C)"><div class="k">REVIEW · ≈ 30 MIN</div><p>Every wrong answer goes in the mistake log with the rule. This step is where scores rise.</p></div></div>
<h3>Plus two small habits</h3>
<div class="g2"><div class="card"><b>20 sentence completions.</b><p style="font-size:8.4pt">25 seconds each, nearly every day. Verbal is the cheapest section to improve.</p></div><div class="card"><b>1–2 coding problems.</b><p style="font-size:8.4pt">Every day, even when tired. Write it, run it, test an edge case.</p></div></div>
<h3>Pick your mode</h3>
<table><tr><th></th><th>Standard</th><th>Turbo</th></tr>
<tr><td><b>For</b></td><td>College or job in the day</td><td>Free all day</td></tr>
<tr><td><b>Hours / day</b></td><td>3 – 4 (the tickets as written)</td><td>6 – 7 (tickets + a second drill block)</td></tr>
<tr><td><b>Add</b></td><td>Nothing. Do not skip review.</td><td>One extra sectional and 2 more coding problems from the Arena</td></tr>
<tr><td><b>Mocks</b></td><td>5 full mocks in Phase 1</td><td>Same 5, plus the 100-question mocks as stamina work</td></tr></table>
<h3>Suggested score targets</h3>
<table><tr><th>Section</th><th>Week 1–2</th><th>Week 3–4</th><th>Phase 2</th></tr>
<tr><td><span class="chip cN">Numerical</span></td><td>12 / 20</td><td>14 / 20</td><td>16 / 20</td></tr>
<tr><td><span class="chip cR">Reasoning</span></td><td>12 / 20</td><td>14 / 20</td><td>16 / 20</td></tr>
<tr><td><span class="chip cV">Verbal</span></td><td>16 / 20</td><td>18 / 20</td><td>19 / 20</td></tr>
<tr><td><span class="chip cAQ">Advanced</span></td><td>6 / 14</td><td>8 / 14</td><td>10 / 14</td></tr>
<tr><td><span class="chip cC">Coding</span></td><td>1 problem solved</td><td>1 full + 1 partial</td><td>2 full</td></tr></table>
<div class="note hon"><b>Honest note.</b> These targets are our own suggestions to give you direction. TCS publishes no cutoffs, so there is no “safe score”. Use them to compare yourself with yourself.</div>
<h3>Three rules</h3><ul><li>Never skip the review step. A mock without review is half a mock.</li><li>Sleep 7 hours. A tired brain makes silly mistakes, and those are the cheapest to fix.</li><li>On a bad day do the coding problem and the review, then stop. Streak matters more than hours.</li></ul>''')
# ---------- CALENDAR
def month(y,m,name):
    first,nd=calendar.monthrange(y,m);cells=''.join(f'<span class="h">{x}</span>' for x in 'MTWTFSS')+'<span></span>'*first
    for d in range(1,nd+1):
        dt=datetime.date(y,m,d);cl=''
        if datetime.date(2026,12,14)<=dt<=datetime.date(2027,1,10):cl='p1'
        elif datetime.date(2027,1,11)<=dt<=datetime.date(2027,2,1):cl='p2'
        elif datetime.date(2027,2,2)<=dt<=datetime.date(2027,3,2):cl='p3'
        if dt in (datetime.date(2027,1,5),datetime.date(2027,1,10),datetime.date(2027,1,12),datetime.date(2027,2,1),datetime.date(2027,3,2)):cl+=' ev'
        if dt==datetime.date(2026,12,13):cl+=' td'
        cells+=f'<span class="{cl}">{d}</span>'
    return f'<div class="mon"><h4>{name}</h4><div class="cal">{cells}</div></div>'
page('cal',hd('THE CALENDAR')+f'''
<div class="k">DEC 2026 → MAR 2027</div><h2>Your <em>runway</em>.</h2>
<div class="g2">{month(2026,12,'December 2026')}{month(2027,1,'January 2027')}{month(2027,2,'February 2027')}{month(2027,3,'March 2027')}</div>
<div class="lg"><span><i style="background:var(--org)"></i>Today 13 Dec</span><span><i style="background:#ffd9c7"></i>Phase 1 · 28 days</span><span><i style="background:#e4f7a3"></i>Phase 2 · 22 days</span><span><i style="background:#dcdff0"></i>Phase 3 · 5 weeks</span><span><i style="background:var(--ink)"></i>Marker</span></div>
<h3>Markers</h3>
<table class="sm"><tr><th>Date</th><th>Marker</th><th>Kind</th></tr>
<tr><td>5 Jan</td><td>MBA batch-2027 registration closes</td><td>From Timeline Guide</td></tr>
<tr><td>10 Jan</td><td>Test-ready: Phase 1 done, 5 full mocks taken</td><td>Our plan</td></tr>
<tr><td>≈ 12 Jan</td><td>NQT registration expected to open (window ≈ 12 Jan – 10 Feb)</td><td>Estimate</td></tr>
<tr><td>≈ 12 – 15 Jan</td><td>TCS Q3 results usually fall in this week</td><td>Usual pattern</td></tr>
<tr><td>≈ 1 Feb</td><td>Scenario A: test</td><td>Estimate</td></tr>
<tr><td>≈ 2 Mar</td><td>Scenario B: test</td><td>Estimate</td></tr></table>
<div class="note"><b>The one thing to do today:</b> open NextStep, check you can log in, and keep your documents scanned. Registration windows can be short.</div>''')
# ---------- WEEKS
WK=[('WEEK 1','14 – 20 Dec','Profile + Numerical','Set up, find your weak spots, and rebuild Numerical from zero.','Week 1 is where habits form. The diagnostic on Day 1 shows where you stand; do not be upset by a low score.'),
('WEEK 2','21 – 27 Dec','Reasoning + Verbal','Reasoning from series to puzzles, plus the full Verbal routine.','Draw everything. Reasoning rewards neat diagrams more than speed.'),
('WEEK 3','28 Dec – 3 Jan','The Advanced section','Advanced Quant and Reasoning, and your first two full mocks.','Advanced is where Digital and Prime candidates separate. Pick the questions you can do.'),
('WEEK 4','4 – 10 Jan','Mocks + interview','Three full mocks, real TCS problems, interview basics and HR.','Treat the last mock as the real exam. After it you are test-ready.')]
def ticket(d):
    dt=d['date'];tl=sum(t[0] for t in d['tasks'])
    lines=''.join(f'<div class="ln"><span class="box"></span><span class="pill">{m}m</span><span>{html.escape(t)} <span class="r">· {html.escape(r)}</span></span></div>' for m,t,r in d['tasks'])
    return f'''<div class="tk"><div class="stub"><div class="mo">{dt.strftime('%b').upper()}</div><div class="dn">{dt.day}</div><div class="wd">{dt.strftime('%a').upper()}</div><div class="dm">DAY {d['n']}/28</div></div>
<div class="tb"><div class="tt"><b>{html.escape(d['theme'])}</b><span>{tl//60}h {tl%60:02d}m</span></div><div>{chips(d['chips'])}</div>{lines}<div class="win">{html.escape(d['win'])}</div></div></div>'''
for w in range(4):
    wk=WK[w];ds=D[w*7:w*7+7]
    split=[3,4] if w!=2 else [3,4]
    page(f'w{w+1}a',hd(f'{wk[0]} · {wk[1]}')+f'''<div class="hdr"><div class="big">{w+1}</div><div><div class="k">{wk[0]} · {wk[1].upper()}</div><h2 style="margin:0">{wk[2]}</h2></div></div>
<p style="margin-bottom:3mm">{wk[3]} {wk[4]}</p>'''+''.join(ticket(d) for d in ds[:3]))
    page(f'w{w+1}b',hd(f'{wk[0]} · {wk[1]}')+''.join(ticket(d) for d in ds[3:]))
# ---------- PHASE 2
def p2rows(rs):return ''.join(f'<tr><td class="w"><b>{d}</b></td><td><b>{t}</b><br>{chips(c)}</td><td>{html.escape(x)}</td></tr>' for t,d,x,c in rs)
page('p2',hd('PHASE 2 · 11 JAN – 1 FEB')+'''
<div class="k">WHILE REGISTRATION OPENS</div><h2>Phase 2: <em>sharpen.</em></h2>
<p class="lead">You are test-ready. Now you stay sharp, register the day it opens, and fix what the mocks keep showing. Each row is about 3–4 hours; full-mock rows are 4–5 hours.</p>
<table class="sm big2"><tr><th>Date</th><th>Focus</th><th>Do this</th></tr>'''+p2rows(P2[:11])+'</table>')
page('p2b',hd('PHASE 2 · 11 JAN – 1 FEB')+'<div class="k">THE FINAL STRETCH</div><h2>Phase 2, <em>part two.</em></h2><table class="sm big2"><tr><th>Date</th><th>Focus</th><th>Do this</th></tr>'+p2rows(P2[11:])+'</table><div class="note"><b>No new topics after 29 Jan.</b> From then on you only revise, rest and sleep. New material in the last 3 days raises anxiety and lowers recall.</div>')
# ---------- PHASE 3
page('p3',hd('PHASE 3 · 2 FEB – 2 MAR')+f'''
<div class="k">IF TCS RUNS LATER</div><h2>Phase 3: <em>stay ready.</em></h2>
<p class="lead">If the test is not in the first week of February, do not reset. Use the extra weeks to go deeper, not wider. No new topics; only repeat what the mocks show.</p>
'''+''.join(f'<div class="card" style="margin-bottom:2.6mm;border-left:1.6mm solid var(--org)"><div class="k">{w}</div><p>{html.escape(x)}</p></div>' for w,x in P3)+f'''
<h3>If the test is in mid-May (Scenario C)</h3>
<p>Follow Phase 2 again, one cycle every 3 weeks, using the Arena’s unlimited new questions and the 100-question mocks. Add one new topic per week from the Interview kit and one project upgrade (README, tests, a small feature).</p>
<div class="note hon"><b>Burnout check.</b> If you feel flat, take a full day off and cut the plan to 2 hours for two days. Consistency beats intensity.</div>''')
# ---------- INTERVIEW
def code(s):return '<div class="code">'+html.escape(s)+'</div>'
SCHEMA="dept(id, name)   → (1,IT) (2,HR) (3,Ops)\nemp(id, name, dept_id, salary)\n  (1,Asha,1,50) (2,Ravi,1,70) (3,Meena,2,40)\n  (4,Karan,NULL,30) (5,Zoya,1,70)"
page('I1',hd('INTERVIEW KIT 1 / 3')+f'''
<div class="k">TECHNICAL · OOP AND PROJECT</div><h2>Interview kit: <em>start here.</em></h2>
<div class="note hon"><b>Honest note.</b> This kit is general interview knowledge, not TCS-specific questions. Interviewers usually start from your resume, so know every line on it.</div>
<h3>Your 2-minute project pitch</h3>
<div class="g2"><div class="card"><b>Structure</b><ol style="padding-left:4mm"><li>Problem: who needed it, why</li><li>What you built (one sentence)</li><li>Tech stack and why</li><li>Your own part (not “we”)</li><li>One hard bug and how you fixed it</li><li>What you would improve</li></ol></div><div class="card"><b>Prepare answers for</b><ul><li>Why this database?</li><li>How does login work?</li><li>What if 10,000 users came?</li><li>What did you test, and how?</li><li>Show me the API for one feature.</li></ul></div></div>
<h3>OOP in one page</h3>
<table class="sm"><tr><th>Topic</th><th>Answer in one breath</th></tr>
<tr><td>Encapsulation</td><td>Bundle data and methods; hide data with private fields and expose through methods.</td></tr>
<tr><td>Abstraction</td><td>Show <i>what</i> it does, hide <i>how</i>: abstract classes and interfaces.</td></tr>
<tr><td>Inheritance</td><td>A child class reuses and extends a parent class (IS-A).</td></tr>
<tr><td>Polymorphism</td><td>One name, many forms: overloading at compile time, overriding at run time.</td></tr>
<tr><td>Overloading vs overriding</td><td>Same name, different parameters in one class, versus same signature in a child class.</td></tr>
<tr><td>Abstract class vs interface</td><td>Abstract class: can hold state and partial code. Interface: a contract; a class can implement many.</td></tr>
<tr><td>Constructor</td><td>Special method that runs on object creation and sets initial state.</td></tr>
<tr><td>Static</td><td>Belongs to the class, not to an object; one shared copy.</td></tr></table>
<h3>Likely follow-ups</h3><ul><li>Can you override a static method? (No: it is hidden, not overridden.)</li><li>What is the diamond problem, and how does Java avoid it? (Multiple inheritance of classes is not allowed; use interfaces.)</li><li>Compile-time vs run-time polymorphism: give an example of each.</li><li>What is the difference between <span class="mono">==</span> and <span class="mono">.equals()</span> in Java?</li></ul>
<h3>Data structures you are expected to know</h3>
<p>Array vs linked list; stack and queue; hash map (average O(1) lookup); binary search tree; BFS and DFS; sorting with time complexities (quick, merge: O(n log n)).</p>''')
page('I2',hd('INTERVIEW KIT 2 / 3')+f'''
<div class="k">TECHNICAL · DBMS, OS, NETWORKS</div><h2>Databases and <em>systems.</em></h2>
<h3>SQL: run these yourself</h3>
<p>Use these two tables in any SQL tool (we ran every query below in SQLite; the outputs are real).</p>
{code(SCHEMA)}
<div class="g2"><div>{code(SQ[0]+chr(10)+'→'+chr(10)+SO[0])}<p style="font-size:8pt">INNER JOIN: only matching rows. Karan has no department, so he is dropped.</p></div>
<div>{code(SQ[1]+chr(10)+'→'+chr(10)+SO[1])}<p style="font-size:8pt">LEFT JOIN: every employee; Karan shows NULL.</p></div></div>
<div class="g2"><div>{code(SQ[2]+chr(10)+'→ dept_id | count | max'+chr(10)+SO[2])}<p style="font-size:8pt">WHERE filters rows before grouping, HAVING filters groups after.</p></div>
<div>{code(SQ[3]+chr(10)+'→ '+SO[3])}<p style="font-size:8pt">The classic “second highest salary”. DISTINCT handles ties (70 appears twice).</p></div></div>
{code(SQ[4]+chr(10)+'→ '+SO[4])}
<h3>DBMS concepts</h3>
<table class="sm"><tr><th>Topic</th><th>Answer</th></tr>
<tr><td>ACID</td><td>Atomicity, Consistency, Isolation, Durability: the four guarantees of a transaction.</td></tr>
<tr><td>Primary vs foreign key</td><td>Primary key identifies a row uniquely. Foreign key links to another table’s primary key.</td></tr>
<tr><td>Normalisation</td><td>Remove redundancy: 1NF (atomic values), 2NF (no partial dependency), 3NF (no transitive dependency).</td></tr>
<tr><td>DELETE vs TRUNCATE vs DROP</td><td>Delete rows (can filter), remove all rows (fast), remove the whole table.</td></tr>
<tr><td>Index</td><td>A lookup structure that speeds reads and slows writes.</td></tr></table>
<h3>OS and networks</h3>
<table class="sm"><tr><th>Topic</th><th>Answer</th></tr>
<tr><td>Process vs thread</td><td>Process: own memory. Thread: lightweight, shares memory with its process.</td></tr>
<tr><td>Deadlock</td><td>Processes wait on each other forever. Four conditions: mutual exclusion, hold and wait, no pre-emption, circular wait.</td></tr>
<tr><td>Paging</td><td>Memory is split into fixed-size pages; a page table maps them to frames.</td></tr>
<tr><td>TCP vs UDP</td><td>TCP: reliable, ordered, connection-based. UDP: fast, no guarantee.</td></tr>
<tr><td>OSI layers</td><td>Physical, Data link, Network, Transport, Session, Presentation, Application.</td></tr></table>''')
page('I3',hd('INTERVIEW KIT 3 / 3')+f'''
<div class="k">MANAGERIAL AND HR</div><h2>The <em>people</em> round.</h2>
<p class="lead">Technical rounds test what you know. Managerial and HR rounds test whether TCS can send you to a client and trust you with a team. Prepare these answers aloud, not on paper.</p>
<div class="g2">
<div class="card"><div class="k">THE CORE SIX</div><ol style="padding-left:4mm"><li><b>Tell me about yourself.</b> 60–90 seconds: education, one skill, one project, why IT.</li><li><b>Why TCS?</b> Learning programmes, client variety, long-term growth, scale.</li><li><b>Strengths and weakness.</b> Real weakness plus what you are doing about it.</li><li><b>Are you ready to relocate and work in shifts?</b> Say yes, or say honestly what you need.</li><li><b>Where do you see yourself in 5 years?</b> Skill growth, not title.</li><li><b>Any questions for us?</b> Ask about training or team structure.</li></ol></div>
<div class="card"><div class="k">ANSWER SHAPE (STAR)</div><p><b>S</b>ituation: one line of context.<br><b>T</b>ask: what you had to do.<br><b>A</b>ction: what <i>you</i> did, step by step.<br><b>R</b>esult: a number or a clear outcome.</p><div class="note" style="margin-top:3mm">Use STAR for “a time you handled conflict”, “a deadline you nearly missed”, “a time you learned something fast”.</div></div></div>
<h3>Managerial questions to practise</h3>
<ul><li>A teammate is not doing their part. What do you do?</li><li>You are given a technology you have never used. How do you start?</li><li>Describe a mistake you made and what changed afterwards.</li><li>How do you prioritise when three tasks are due today?</li><li>What does “client first” mean to you?</li></ul>
<h3>Do</h3><div class="g2"><div class="card" style="border-top:1.4mm solid var(--C)"><ul><li>Keep answers under 90 seconds</li><li>Say “I” for your work, “we” for the team’s</li><li>Admit what you do not know, then say how you would find out</li><li>Keep resume, ID and marksheets ready</li></ul></div>
<div class="card" style="border-top:1.4mm solid var(--M)"><b>Do not</b><ul><li>Bluff on a technology you listed</li><li>Criticise past teachers, colleagues, companies</li><li>Memorise a monologue; you will freeze when interrupted</li><li>Ask about salary first</li></ul></div></div>
<div class="note hon"><b>Honest note.</b> Interview formats vary by role and by round. This is a preparation guide, not the actual question list.</div>''')
# ---------- TRACKER
def trk(rows):return '<table class="tr"><tr><th>Mock</th><th>Planned</th><th>Date taken</th><th>Score</th><th>Mins</th><th>Weakest topic</th></tr>'+''.join(f'<tr><td>{a}</td><td class="w">{b}</td><td></td><td></td><td></td><td></td></tr>' for a,b in rows)+'</table>'
def pd(n):return D[n-1]['date'].strftime('%d %b')
r1=[('Numerical Mock 1 (diagnostic)',pd(1)),('Reasoning Full Mock 1 (diagnostic)',pd(1)),('Verbal Mock 1',pd(1)),('Numerical Mock 2',pd(4)),('Numerical Mock 3',pd(5)),('Numerical Mock 4',pd(6)),('Numerical Mock 5',pd(7)),('Numerical Mock 6',pd(7)),
('Reasoning Full Mock 2',pd(9)),('Reasoning Full Mock 3',pd(10)),('Reasoning Full Mock 4',pd(11)),('Reasoning Full Mock 5',pd(13)),('Reasoning Full Mock 6',pd(14)),('Adv Quant Mock 1',pd(15)),('Adv Quant Mock 2',pd(19)),('Adv Reasoning Mock 1',pd(20))]
r2=[('FULL MOCK 1 (190 min)',pd(17)),('FULL MOCK 2 (190 min)',pd(21)),('Reasoning Full Mock 7',pd(22)),('Adv Quant Mock 3',pd(23)),('Adv Reasoning Mock 2',pd(23)),('FULL MOCK 3 (190 min)',pd(24)),('Numerical Mock 7 (actual-style)',pd(25)),('FULL MOCK 4 (190 min)',pd(26)),('FINAL FULL MOCK 5 (190 min)',pd(28)),
('Numerical Mock 8 + Adv Quant Mock 4','12 Jan'),('Reasoning Mock 2 (Figures and Venn)','13 Jan'),('Full mock 6','15 Jan'),('Numerical Mock 9, 10','16 Jan'),('Numerical Mock 11 (50 Q)','18 Jan'),('Full mock 7 / 8','20 / 23 Jan'),('Numerical Mock 12 (100 Q)','25 Jan'),('Full mock 9 / 10','27 / 29 Jan')]
page('trk',hd('TRACKER 1 / 2')+f'<div class="k">WRITE IT DOWN</div><h2>Mock <em>tracker.</em></h2><p>Print this page or copy it into a notebook. A score you do not write down teaches you nothing.</p><h3>Phase 1 · sectional and diagnostic mocks</h3>'+trk(r1)+'<h3>Phase 1 (full mocks) and Phase 2</h3>'+trk(r2[:9]))
# grid
topics=[('N','Number System, LCM/HCF'),('N','Percent, Profit/Loss'),('N','Time-Speed-Work'),('N','Ratio, Averages, Interest'),('N','Probability, P&C, Mensuration'),('R','Series, Coding-decoding'),('R','Relations, Directions'),('R','Seating, Puzzles'),('R','Syllogism, Clock/Calendar'),('R','Venn, Cubes, Figures'),('V','Sentence completion'),('V','Passage recall'),('V','Email writing'),('AQ','Number theory, Remainders'),('AQ','P&C, Probability, Sets, DI'),('AR','Multi-attribute puzzles'),('AR','Syllogism, Data sufficiency'),('C','Arrays, Strings, Hashing'),('C','Sorting, Greedy, Binary search'),('C','DP, Recursion'),('C','Grids, Graphs, Trees')]
rows=''.join(f'<tr><td><span class="chip c{c_}">{CH[c_]}</span></td><td>{t}</td><td></td><td></td><td></td></tr>' for c_,t in topics)
page('trk2',hd('TRACKER 2 / 2')+f'<div class="k">WEAK TOPIC GRID</div><h2>Where you <em>lose</em> marks.</h2><p>Rate each topic after each week: 1 = lost, 2 = shaky, 3 = solid. Spend week 4 and Phase 2 on the 1s and 2s.</p><table class="tr"><tr><th>Section</th><th>Topic</th><th>Wk 1–2</th><th>Wk 3–4</th><th>Phase 2</th></tr>{rows}</table><h3>Phase 2 mocks</h3>'+trk(r2[9:]))
# ---------- CHECKLIST
def cl(items):return ''.join(f'<div class="ln" style="margin:1.1mm 0;font-size:8.6pt"><span class="box"></span><span>{i}</span></div>' for i in items)
page('chk',hd('EXAM-DAY CHECKLIST')+f'''
<div class="k">T-MINUS 48 HOURS → TEST</div><h2>Exam <em>day</em> plan.</h2>
<div class="g2"><div class="card"><div class="k">48 HOURS BEFORE</div>{cl(['Read the hall-ticket email twice, check spam','Note address, reporting time, slot','Plan travel; know the route','Print admit card and ID; keep one extra copy','One light sectional; no new topics','Charge laptop and phone, check the camera and internet if it is a remote test'])}</div>
<div class="card"><div class="k">NIGHT BEFORE</div>{cl(['Pack bag: ID, admit card, pen, water','Read your top-10 reminders list','Formula sheets, 20 minutes only','Sleep by 10:30 pm','Do not take a mock tonight'])}</div></div>
<h3>Documents folder (check against your own admit card)</h3>
<div class="g3"><div class="card">{cl(['Admit card / hall ticket','Government photo ID','CT/DT reference ID'])}</div><div class="card">{cl(['10th, 12th marksheets','Semester marksheets','Passport photos'])}</div><div class="card">{cl(['Resume (2 copies)','Project report / links','College ID'])}</div></div>
<div class="note hon"><b>Honest note.</b> Requirements differ between test centre and remote tests. Follow what <b>your own</b> TCS email says over this list.</div>
<h3>During the test</h3>
<div class="g2"><div class="card"><ol style="padding-left:4mm"><li><b>Numerical:</b> 75 s per question. Skip anything over 2 minutes.</li><li><b>Verbal:</b> sentence completions in 25 s; in passage recall, write keywords first.</li><li><b>Reasoning:</b> draw the diagram before reading options.</li><li><b>Advanced:</b> take the 10 you can solve; guess the rest only if wrong answers are not penalised in your instructions.</li></ol></div>
<div class="card"><ol start="5" style="padding-left:4mm"><li><b>Coding:</b> read both problems. Do the easier one first, the brute force before the clever one.</li><li>Test your code on a tiny case and an edge case (empty, one element).</li><li>Submit with 5 minutes left; do not leave partial work unsaved.</li><li>Breathe. One hard question never decides the test.</li></ol></div></div>
<h3>After the test</h3><ul><li>Write down what you remember while it is fresh; it helps the next candidate and your own next attempt.</li><li>Keep checking NextStep and your email for results and interview calls.</li><li>Start interview prep the same week (pages @@I1@@–@@I3@@).</li></ul>''')
# ---------- FAQ
page('faq',hd('FAQ AND LIMITS')+f'''
<div class="k">QUESTIONS WE GET</div><h2>FAQ and <em>honest limits.</em></h2>
<div class="g2">
<div class="card"><b>I started late. What now?</b><p style="font-size:8.4pt">Start on today’s ticket, not Day 1. Read the Week 1 pages quickly and fill the gaps in Phase 2.</p></div>
<div class="card"><b>I only have 2 hours a day.</b><p style="font-size:8.4pt">Do the Learn and Review parts, skip the extra coding problem, and keep the 5 full mocks. Never skip review.</p></div>
<div class="card"><b>Which coding language?</b><p style="font-size:8.4pt">The one you can write fastest without errors. Python is quickest to type; C++ is fastest to run. Pick one and stay.</p></div>
<div class="card"><b>The date is announced and it is sooner than 1 Feb.</b><p style="font-size:8.4pt">Jump to the Final mock ticket for your last 3 days and follow the checklist. Keep the rest of the days as hard as you can.</p></div>
<div class="card"><b>I scored badly on a mock.</b><p style="font-size:8.4pt">That is the point of mocks. Spend double the time on review. Look at silly mistakes first: they are the easiest marks.</p></div>
<div class="card"><b>Where are the mocks?</b><p style="font-size:8.4pt">On the Graphy mock series page (link on page {keys['kit']}). The Practice Arena is a separate HTML app.</p></div></div>
<h3>What this guide does not claim</h3>
<ul><li>Dates (registration, test, results) are <b>estimates</b> from the Timeline Guide and past years. TCS has not announced them.</li><li>Score targets are <b>our suggestions</b>. TCS publishes no cutoffs and no weightage.</li><li>Role (Ninja, Digital, Prime) is decided by TCS. We make no promise about it.</li><li>The interview kit is general knowledge, not a list of TCS questions. SQL outputs on page {keys['I2']} were produced by running the queries.</li><li>Time totals per day are our planning numbers; yours will differ.</li></ul>
<div class="card dark" style="margin-top:5mm;text-align:center;padding:7mm"><div class="k">THE LAST WORD</div><div class="disp" style="font-size:20pt;line-height:1.1">Do today’s ticket.<br><span style="color:var(--org)">Then tomorrow’s.</span></div><p style="color:#aeb4d0;margin-top:3mm;font-size:8.6pt">28 small days beat one big plan. Good luck.</p></div>''')
# ---------- assemble
N=len(pages);rep={'@@TRK@@':keys['trk'],'@@I1@@':keys['I1'],'@@I2@@':keys['I2'],'@@I3@@':keys['I3'],'@@CHK@@':keys['chk']}
out=[]
for i,(cls,b) in enumerate(pages):
    for k,v in rep.items():b=b.replace(k,str(v))
    ft='' if cls=='cv' else f'<div class="ft"><span>ONLINE LEARNING · ATC DEVELOPERS</span><span>PAGE {i+1}<i><u style="width:{(i+1)/N*100:.0f}%"></u></i>{N}</span></div>'
    out.append(f'<section class="page {cls}">{b}{ft}</section>')
open('countdown.html','w').write('<!doctype html><meta charset=utf-8><title>TCS NQT 2027 Countdown Roadmap</title><style>'+open('style.css').read()+'</style>'+''.join(out))
print(N,keys)
