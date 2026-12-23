"""Route Edition: the Apply-to-Joining process guide in a second, independent design.

Same content as build_process_guide.py (data_proc1 + data_proc2), new look: an editorial
"journey map" style where every chapter is a stop on the route from application to joining.
Usage: python3 build_route_edition.py
"""
import html
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "interview"))
import data_proc1, data_proc2  # noqa: E402
from build_interview_guide import BANNED  # noqa: E402

e = html.escape
OUT_HTML = os.path.join(HERE, "process-guide-route-edition.html")
OUT_PDF = os.path.join(HERE, "Accenture-ASE-AASE-ATE-Apply-to-Joining-Process-Guide-Route-Edition.pdf")
FOOTER = "Accenture 2026-2027 Hiring · Apply to Joining · Route Edition"
CHAPTERS = data_proc1.CHAPTERS + data_proc2.CHAPTERS
N = len(CHAPTERS)

CSS = r"""
:root{--forest:#0E3B36;--forest2:#185A52;--cream:#FBF6EC;--cream2:#F3EBDB;--saffron:#F4B13E;--coral:#E5573F;
  --mint:#DCEBE3;--ink:#1B2421;--muted:#55635E;--line:#E4DCCB;--coralsoft:#FCE9E4;--saffsoft:#FDF1D8;}
@page{size:A4;}
*{box-sizing:border-box;}
html,body{margin:0;background:#fff;}
body{font-family:'Manrope',Arial,sans-serif;color:var(--ink);font-size:9.7pt;line-height:1.55;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
h1,h2,h3,h4{font-family:'Fraunces',Georgia,serif;margin:0;font-weight:600;}
p{margin:0 0 7px;}
small{font-size:8.2pt;color:var(--muted);}
code{font-family:'IBM Plex Mono',monospace;font-size:8.4pt;background:var(--cream2);padding:0 4px;border-radius:3px;}

/* ---------- cover ---------- */
#cover{width:210mm;height:297mm;background:var(--cream);position:relative;overflow:hidden;}
#cover .band{position:absolute;left:0;right:0;bottom:0;height:92mm;background:var(--forest);}
#cover .sun{position:absolute;right:-34mm;top:-34mm;width:120mm;height:120mm;border-radius:50%;background:var(--saffron);}
#cover .sun2{position:absolute;right:-8mm;top:-8mm;width:68mm;height:68mm;border-radius:50%;border:1.2mm solid var(--forest);}
#cover .txt{position:absolute;left:18mm;top:30mm;width:112mm;}
#cover .kick{font-family:'IBM Plex Mono',monospace;font-size:9pt;letter-spacing:2px;text-transform:uppercase;color:var(--coral);font-weight:600;}
#cover h1{font-size:50pt;line-height:.98;color:var(--forest);margin-top:8mm;letter-spacing:-1px;font-weight:700;}
#cover h1 em{font-style:italic;font-weight:400;color:var(--coral);}
#cover .sub{font-size:11pt;color:var(--muted);margin-top:8mm;line-height:1.55;}
#cover .route{position:absolute;right:14mm;top:98mm;width:62mm;}
#cover .route:before{content:"";position:absolute;left:3.2mm;top:3mm;bottom:3mm;width:1.4mm;background:var(--forest);border-radius:1mm;}
#cover .stn{position:relative;display:flex;align-items:center;gap:4mm;height:10.2mm;font-size:9.2pt;font-weight:600;color:var(--forest);}
#cover .stn i{width:8mm;height:8mm;border-radius:50%;background:var(--cream);border:1.4mm solid var(--forest);flex:none;position:relative;z-index:1;}
#cover .stn.big i{background:var(--saffron);}
#cover .stn.end i{background:var(--coral);border-color:var(--coral);}
#cover .foot{position:absolute;left:18mm;right:18mm;bottom:18mm;color:var(--cream);}
#cover .roles{display:flex;gap:4mm;margin-bottom:9mm;}
#cover .role{flex:1;border:1px solid rgba(251,246,236,.35);border-radius:3mm;padding:3.5mm 4mm;}
#cover .role b{display:block;font-family:'Fraunces',serif;font-size:15pt;color:var(--saffron);}
#cover .role span{font-size:8.2pt;opacity:.85;}
#cover .meta{display:flex;justify-content:space-between;align-items:flex-end;font-family:'IBM Plex Mono',monospace;font-size:8.5pt;letter-spacing:1px;text-transform:uppercase;}
#cover .meta b{font-family:'Fraunces',serif;font-size:26pt;letter-spacing:0;text-transform:none;color:var(--cream);font-weight:600;}

/* ---------- page rail (repeats on every body page) ---------- */
.rail{position:fixed;left:8mm;top:-14mm;bottom:-15mm;width:1.2mm;background:var(--saffron);}

/* ---------- body ---------- */
#doc{padding:0 16mm 0 18mm;}
.front{break-after:page;padding-top:4mm;}
.eyebrow{font-family:'IBM Plex Mono',monospace;font-size:8.3pt;letter-spacing:2px;text-transform:uppercase;color:var(--coral);font-weight:600;}
.front h2{font-size:28pt;color:var(--forest);margin:2mm 0 5mm;}
.front h2 em{font-style:italic;font-weight:400;color:var(--coral);}
.lead{font-size:11pt;color:var(--muted);}
.parts4{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin:6mm 0;}
.p4{background:var(--cream);border-radius:3mm;padding:4mm 5mm;border-top:1.4mm solid var(--forest);}
.p4 .n{font-family:'Fraunces',serif;font-size:26pt;color:var(--saffron);line-height:1;}
.p4 b{display:block;font-family:'Fraunces',serif;font-size:12pt;color:var(--forest);margin:1mm 0;}
.p4 span{font-size:8.8pt;color:var(--muted);}
.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:5mm;}
.keys div{border-radius:2.5mm;padding:3mm;font-size:8.3pt;}

/* contents as a route map */
.map{position:relative;margin-top:4mm;}
.map .pt{font-family:'IBM Plex Mono',monospace;font-size:8pt;letter-spacing:1.5px;text-transform:uppercase;color:var(--coral);margin:4mm 0 1mm 11mm;font-weight:600;}
.map .row{display:flex;align-items:center;gap:4mm;padding:1.6mm 0;position:relative;}
.map .row:before{content:"";position:absolute;left:3.4mm;top:0;bottom:0;width:.9mm;background:var(--forest);}
.map .row i{width:7.6mm;height:7.6mm;border-radius:50%;background:var(--cream);border:1mm solid var(--forest);font-style:normal;font-family:'IBM Plex Mono',monospace;font-size:7pt;font-weight:600;display:flex;align-items:center;justify-content:center;color:var(--forest);position:relative;z-index:1;flex:none;}
.map .row span{font-family:'Fraunces',serif;font-size:12pt;color:var(--forest);}
.map .row small{margin-left:auto;font-family:'IBM Plex Mono',monospace;}

/* part pages */
.partpage{break-before:page;break-after:page;margin:0 -8mm 0 -10mm;border-radius:5mm;height:266mm;background:var(--forest);color:var(--cream);padding:40mm 22mm 0 20mm;position:relative;overflow:hidden;}
.partpage .big{font-family:'Fraunces',serif;font-style:italic;font-weight:300;font-size:120pt;line-height:.8;color:var(--saffron);}
.partpage h1{font-size:34pt;margin:8mm 0 5mm;font-weight:600;}
.partpage .pd{font-size:11.5pt;max-width:140mm;opacity:.85;}
.partpage .stops{margin-top:14mm;border-top:1px solid rgba(251,246,236,.3);}
.partpage .stops div{display:flex;gap:6mm;padding:3mm 0;border-bottom:1px solid rgba(251,246,236,.3);font-size:11pt;}
.partpage .stops b{font-family:'IBM Plex Mono',monospace;color:var(--saffron);font-weight:600;width:22mm;}
.partpage .ring{position:absolute;right:-30mm;bottom:-30mm;width:110mm;height:110mm;border-radius:50%;border:12mm solid var(--forest2);}

/* chapter head */
.chapter{break-before:page;padding-top:2mm;}
.chead{display:flex;align-items:flex-start;gap:6mm;padding-bottom:4mm;border-bottom:.5mm solid var(--forest);}
.chead .num{font-family:'Fraunces',serif;font-size:56pt;line-height:.85;font-weight:700;color:transparent;-webkit-text-stroke:1.2px var(--forest);}
.chead .stop{font-family:'IBM Plex Mono',monospace;font-size:8.2pt;letter-spacing:2px;text-transform:uppercase;color:var(--coral);font-weight:600;}
.chead h2{font-size:22pt;line-height:1.1;color:var(--forest);margin-top:1.5mm;}
.prog{display:flex;align-items:center;margin:4mm 0 5mm;}
.prog i{flex:1;height:1mm;background:var(--line);}
.prog i.on{background:var(--forest);}
.prog b{width:3.4mm;height:3.4mm;border-radius:50%;background:var(--line);flex:none;}
.prog b.on{background:var(--forest);}
.prog b.now{background:var(--saffron);outline:.8mm solid var(--forest);width:4.2mm;height:4.2mm;}
.cintro{font-family:'Fraunces',serif;font-size:12.5pt;line-height:1.5;color:var(--forest);font-weight:400;margin-bottom:4mm;}
.inthis{display:flex;flex-wrap:wrap;gap:2mm;margin:0 0 5mm;}
.inthis span{font-size:8.2pt;font-weight:600;border:1px solid var(--forest);color:var(--forest);border-radius:99px;padding:.8mm 3.2mm;}

h3.sub{font-size:14pt;color:var(--forest);margin:6mm 0 2.5mm;display:flex;align-items:center;gap:2.5mm;break-after:avoid;}
h3.sub:before{content:"";width:3mm;height:3mm;background:var(--saffron);transform:rotate(45deg);flex:none;}
ul.bl{margin:0 0 3mm;padding-left:0;list-style:none;}
ul.bl li{padding-left:5mm;position:relative;margin-bottom:1.3mm;}
ul.bl li:before{content:"";position:absolute;left:0;top:2.1mm;width:2mm;height:.6mm;background:var(--coral);}

/* tables */
table.tb{width:100%;border-collapse:collapse;margin:1mm 0 4mm;font-size:8.8pt;background:#fff;border:1px solid var(--line);border-radius:2mm;overflow:hidden;}
table.tb th{text-align:left;padding:2.2mm 3mm;font-family:'IBM Plex Mono',monospace;font-size:7.6pt;letter-spacing:1px;text-transform:uppercase;color:var(--forest);border-bottom:.6mm solid var(--forest);background:var(--mint);}
table.tb td{padding:1.9mm 3mm;border-bottom:1px solid var(--line);vertical-align:top;}
table.tb tr{break-inside:avoid;}
table.tb td:first-child{font-weight:600;color:var(--forest);}
table.tb.check td:first-child{width:8mm;color:var(--coral);font-size:11pt;}

/* steps as a vertical route */
.steps{margin:1mm 0 4mm;}
.step{display:flex;gap:4mm;position:relative;padding-bottom:3mm;break-inside:avoid;}
.step:before{content:"";position:absolute;left:3.6mm;top:7mm;bottom:0;width:.6mm;background:var(--forest);opacity:.35;}
.step:last-child:before{display:none;}
.step .sn{width:7.8mm;height:7.8mm;border-radius:50%;background:var(--forest);color:var(--saffron);font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:8.5pt;display:flex;align-items:center;justify-content:center;flex:none;}
.step b{font-family:'Fraunces',serif;font-size:11pt;color:var(--forest);font-weight:600;}
.step p{margin:.5mm 0 0;color:var(--muted);}

/* FAQ */
.qa{padding:3mm 0;border-bottom:1px dashed var(--forest2);break-inside:avoid;display:flex;gap:4mm;}
.qa .qn{font-family:'Fraunces',serif;font-style:italic;font-size:16pt;color:var(--coral);line-height:1;width:10mm;flex:none;}
.qa h4{font-size:11pt;color:var(--forest);margin-bottom:1mm;}
.qa p{margin:0;}

/* callouts */
.call{border-radius:2.5mm;padding:3.5mm 4.5mm;margin:2mm 0 4.5mm;break-inside:avoid;position:relative;}
.call .cl{display:inline-block;font-family:'IBM Plex Mono',monospace;font-size:7.6pt;letter-spacing:1.5px;text-transform:uppercase;font-weight:600;margin-bottom:1.5mm;}
.call p:last-child,.call ul:last-child{margin-bottom:0;}
.call.tip{background:var(--mint);border-left:1.4mm solid var(--forest2);} .call.tip .cl{color:var(--forest2);}
.call.warn{background:var(--coralsoft);border-left:1.4mm solid var(--coral);} .call.warn .cl{color:var(--coral);}
.call.note{background:var(--saffsoft);border-left:1.4mm solid var(--saffron);} .call.note .cl{color:#9A6A10;}
.call.kit{background:var(--forest);color:var(--cream);padding-left:26mm;border:none;}
.call.kit:after{content:"";position:absolute;left:21mm;top:3mm;bottom:3mm;border-left:.5mm dashed rgba(251,246,236,.45);}
.call.kit .tk{position:absolute;left:4.5mm;top:50%;transform:translateY(-50%);font-family:'Fraunces',serif;font-style:italic;font-size:12pt;color:var(--saffron);line-height:1.05;width:15mm;}
.call.kit .cl{color:var(--saffron);}
.call.kit b{color:var(--saffron);}

pre.code{font-family:'IBM Plex Mono',monospace;font-size:8pt;line-height:1.5;background:#fff;border:1px solid var(--line);border-left:1.4mm solid var(--forest);padding:3mm 4mm;border-radius:2mm;white-space:pre-wrap;break-inside:avoid;margin:1.5mm 0 4mm;}
"""

ROUTE_STOPS = ["Apply", "Assessment", "Result", "Interview", "Selection", "LOI / Offer", "Onboarding", "Verification", "Joining day"]


def block(b, ch_no, qn):
    k = b[0]
    if k == "h":
        return f'<h3 class="sub">{e(b[1])}</h3>'
    if k == "p":
        return f"<p>{b[1]}</p>"
    if k == "list":
        return '<ul class="bl">' + "".join(f"<li>{x}</li>" for x in b[1]) + "</ul>"
    if k == "steps":
        return '<div class="steps">' + "".join(
            f'<div class="step"><span class="sn">{i:02d}</span><div><b>{e(t)}</b><p>{d}</p></div></div>'
            for i, (t, d) in enumerate(b[1], 1)) + "</div>"
    if k == "qa":
        out = []
        for q, a, *_ in b[1]:
            qn[0] += 1
            out.append(f'<div class="qa"><span class="qn">{qn[0]:02d}</span><div><h4>{e(q)}</h4>{a}</div></div>')
        return "".join(out)
    if k == "table":
        check = " check" if b[1] and b[1][0] == "✓" else ""
        head = "".join(f"<th>{e(h)}</th>" for h in b[1])
        rows = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in b[2])
        return f'<table class="tb{check}"><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table>'
    if k in ("tip", "warn", "note"):
        label = {"tip": "Pro tip", "warn": "Watch out", "note": "Remember"}[k]
        return f'<div class="call {k}"><b class="cl">{label}</b><div>{b[1]}</div></div>'
    if k == "kit":
        return f'<div class="call kit"><span class="tk">Our<br>kit</span><b class="cl">Practise this step</b><div>{b[1]}</div></div>'
    if k == "code":
        return f'<pre class="code">{e(b[1])}</pre>'
    raise ValueError(k)


def progress(i):
    parts = []
    for j in range(1, N + 1):
        cls = "now" if j == i else ("on" if j < i else "")
        parts.append(f'<b class="{cls}"></b>')
        if j < N:
            parts.append(f'<i class="{"on" if j < i else ""}"></i>')
    return '<div class="prog">' + "".join(parts) + "</div>"


def build():
    parts = []  # (pno, name, desc, [(i, title)])
    for i, ch in enumerate(CHAPTERS, 1):
        pno, pname, pdesc = ch["part"].split("|")
        if not parts or parts[-1][0] != pno:
            parts.append((pno, pname, pdesc, []))
        parts[-1][3].append((i, ch["title"]))

    cover = ('<section id="cover"><div class="sun"></div><div class="sun2"></div>'
             '<div class="txt"><p class="kick">Accenture 2026-2027 Hiring</p>'
             '<h1>From <em>application</em> to joining day</h1>'
             '<p class="sub">The complete route for Associate Software Engineer, Advanced ASE and Advanced Technology Engineer: '
             'every step, every document, every round, and the mock test that prepares you for it.</p></div>'
             '<div class="route">' + "".join(
                 f'<div class="stn{" end" if n == len(ROUTE_STOPS) - 1 else (" big" if n in (1, 3, 5) else "")}"><i></i>{s}</div>'
                 for n, s in enumerate(ROUTE_STOPS)) + '</div>'
             '<div class="band"></div><div class="foot"><div class="roles">'
             '<div class="role"><b>ASE</b><span>₹4,44,280 · Tier-1</span></div>'
             '<div class="role"><b>AASE</b><span>₹6,28,140 · Tier-1</span></div>'
             '<div class="role"><b>ATE</b><span>₹12,10,000</span></div></div>'
             f'<div class="meta"><span>Route Edition · {N} stops · 4 parts</span><b>2026–27</b></div></div></section>')

    howto = ('<section class="front"><p class="eyebrow">Before you start</p><h2>One process, <em>three</em> possible roles</h2>'
             '<p class="lead">Accenture hires freshers into Associate Software Engineer (ASE), Advanced Associate Software Engineer (AASE) and '
             'Advanced Technology Engineer (ATE) through one recruitment process. Selection for each role is based on cut-offs defined during '
             'that process. This guide follows the route stop by stop, and at every stop shows what to do and which part of our kit prepares you.</p>'
             '<div class="parts4">' + "".join(
                 f'<div class="p4"><span class="n">0{p[0]}</span><b>{e(p[1])}</b><span>{e(p[2])}</span></div>' for p in parts) +
             '</div><h3 class="sub">Facts, reports and estimates</h3>'
             '<p>Role names, packages, joining bonuses and the cut-off rule come from Accenture\'s 2026 recruitment presentation. Process details come '
             'from Accenture\'s candidate pages and from what candidates reported in past drives; they can change between drives. Target scores are '
             'our estimates, not official cut-offs. Your own official mails always take priority.</p>'
             '<div class="keys"><div style="background:var(--mint)"><b>Pro tip</b><br>Get ahead at this stop.</div>'
             '<div style="background:var(--coralsoft)"><b>Watch out</b><br>What delays or ends applications.</div>'
             '<div style="background:var(--forest);color:var(--cream)"><b style="color:var(--saffron)">Our kit</b><br>The mock or tool for this stop.</div>'
             '<div style="background:var(--saffsoft)"><b>Remember</b><br>Points to keep in mind.</div></div>'
             '<div class="call warn" style="margin-top:6mm"><b class="cl">No fees, ever</b><div>Accenture does not charge candidates at any stage of '
             'recruitment. Apply only through the official careers site or your college placement cell.</div></div></section>')

    toc = '<section class="front"><p class="eyebrow">The route</p><h2>Every <em>stop</em> in this guide</h2><div class="map">'
    for p in parts:
        toc += f'<div class="pt">Part {p[0]} · {e(p[1])}</div>' + "".join(
            f'<div class="row"><i>{i:02d}</i><span>{e(t)}</span><small>Stop {i}</small></div>' for i, t in p[3])
    toc += "</div></section>"

    body, qn, last = [], [0], None
    for i, ch in enumerate(CHAPTERS, 1):
        pno, pname, pdesc = ch["part"].split("|")
        if pno != last:
            last = pno
            stops = next(p[3] for p in parts if p[0] == pno)
            body.append(f'<section class="partpage"><div class="ring"></div><div class="big">Part {pno}</div><h1>{e(pname)}</h1>'
                        f'<p class="pd">{e(pdesc)}</p><div class="stops">' +
                        "".join(f"<div><b>Stop {n:02d}</b><span>{e(t)}</span></div>" for n, t in stops) + "</div></section>")
        inner = "".join(block(b, i, qn) for b in ch["blocks"])
        topics = "".join(f"<span>{e(t)}</span>" for t in ch["topics"])
        body.append(f'<section class="chapter"><div class="chead"><span class="num">{i:02d}</span><div>'
                    f'<p class="stop">Stop {i} of {N} · Part {pno}</p><h2>{e(ch["title"])}</h2></div></div>'
                    f'{progress(i)}<p class="cintro">{ch["intro"]}</p><div class="inthis">{topics}</div>{inner}</section>')

    doc = ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">'
           '<title>Apply to Joining – Route Edition</title>'
           '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..700'
           '&family=Manrope:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;600&display=swap">'
           f'<style>{CSS}</style></head><body>{cover}<div id="doc"><div class="rail"></div>{howto}{toc}{"".join(body)}</div></body></html>')
    low = re.sub("<[^>]+>", " ", doc.split("<body>")[1]).lower()
    hits = [w for w in BANNED if re.search(r"\b" + re.escape(w) + r"\b", low)]
    assert not hits, f"platform names found: {hits}"
    open(OUT_HTML, "w", encoding="utf-8").write(doc)
    print(f"wrote {OUT_HTML}: {N} chapters, {len(low.split())} words")


if __name__ == "__main__":
    build()
    subprocess.run(["node", os.path.join(HERE, "..", "interview", "render_pdf.js"), OUT_HTML, OUT_PDF, FOOTER], check=True)
