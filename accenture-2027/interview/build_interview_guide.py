"""Build the Accenture Technical + HR Interview Zero-to-Hero guide.

Content lives in the data_*.py modules next to this file. Each module exposes CHAPTERS, a list of
chapter dicts:
    {"part": "...", "title": "...", "intro": "...", "topics": [...], "blocks": [...]}
Block kinds:
    ("h", text)                    sub-heading
    ("p", html)                    paragraph (trusted html)
    ("list", [html, ...])          bullet list
    ("steps", [(title, html), ...]) numbered step cards
    ("qa", [(q, a) | (q, a, code), ...])  question cards, numbered per chapter
    ("table", [headers], [[cells]])
    ("tip"|"warn"|"aase"|"note", html)  callouts
    ("code", text)                 code block
    ("intro", name, html)          sample self-introduction card
    ("prob", dict)                 live-coding problem card
    ("exp", dict)                  interview experience card
Usage: python3 build_interview_guide.py   (writes interview-guide.html and the PDF)
"""
import html
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import data_core, data_tech1, data_tech2, data_tech3, data_tech4, data_hr, data_exp  # noqa: E402

e = html.escape
OUT_HTML = os.path.join(HERE, "interview-guide.html")
OUT_PDF = os.path.join(HERE, "Accenture-Technical-HR-Interview-Zero-to-Hero-Guide.pdf")

# Words that must never appear (no third-party platform names in this guide).
BANNED = ["leetcode", "geeksforgeeks", "hackerrank", "hackerearth", "codechef", "codeforces", "glassdoor",
          "ambitionbox", "linkedin", "youtube", "naukri", "indeed", "prepinsta", "faceprep", "talentbattle",
          "interviewbit", "unstop", "graphy", "telegram", "whatsapp", "zoom", "webex", "google meet",
          "microsoft teams", "chatgpt", "quora", "reddit", "newoffcampus"]


def block_html(b, ch_no, counter):
    k = b[0]
    if k == "h":
        return f'<h3 class="sub">{e(b[1])}</h3>'
    if k == "p":
        return f"<p>{b[1]}</p>"
    if k == "list":
        return "<ul class=\"bl\">" + "".join(f"<li>{x}</li>" for x in b[1]) + "</ul>"
    if k == "steps":
        return '<div class="steps">' + "".join(
            f'<div class="step"><span class="sn">{i}</span><div><b>{e(t)}</b><p>{d}</p></div></div>'
            for i, (t, d) in enumerate(b[1], 1)) + "</div>"
    if k == "qa":
        out = []
        for item in b[1]:
            counter[0] += 1
            q, a = item[0], item[1]
            code = f'<pre class="code">{e(item[2])}</pre>' if len(item) > 2 and item[2] else ""
            out.append(f'<div class="qa"><div class="qh"><span class="qn">Q{ch_no}.{counter[0]}</span>'
                       f'<h4>{e(q)}</h4></div><div class="ans">{a}{code}</div></div>')
        return "".join(out)
    if k == "table":
        head = "".join(f"<th>{e(h)}</th>" for h in b[1])
        rows = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in b[2])
        return f'<table class="tb"><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table>'
    if k in ("tip", "warn", "aase", "note"):
        label = {"tip": "Pro tip", "warn": "Common mistake", "aase": "Advanced ASE level", "note": "Remember"}[k]
        return f'<div class="call {k}"><b class="cl">{label}</b><div>{b[1]}</div></div>'
    if k == "code":
        return f'<pre class="code">{e(b[1])}</pre>'
    if k == "intro":
        return (f'<div class="intro"><div class="ih"><span class="tag">Sample</span><b>{e(b[1])}</b>'
                f'<span class="wc">{len(re.sub("<[^>]+>", "", b[2]).split())} words</span></div><p>{b[2]}</p></div>')
    if k == "prob":
        d = b[1]
        counter[0] += 1
        return (f'<div class="prob"><div class="ph"><span class="qn">P{counter[0]}</span><h4>{e(d["t"])}</h4>'
                f'<span class="lvl {d["lvl"].lower()}">{e(d["lvl"])}</span></div>'
                f'<p><b>Problem:</b> {d["q"]}</p><p class="ex"><b>Example:</b> {d["ex"]}</p>'
                f'<p><b>Approach to say aloud:</b> {d["how"]}</p><pre class="code">{e(d["code"])}</pre>'
                f'<p class="cx"><b>Complexity:</b> {d["cx"]}{(" &nbsp;·&nbsp; <b>Follow-up:</b> " + d["fu"]) if d.get("fu") else ""}</p></div>')
    if k == "exp":
        d = b[1]
        counter[0] += 1
        rounds = "".join(f'<div class="rd"><b>{e(t)}</b><ul>' + "".join(f"<li>{x}</li>" for x in qs) + "</ul></div>"
                         for t, qs in d["rounds"])
        return (f'<div class="exp"><div class="eh"><span class="qn">E{counter[0]}</span><div><h4>{e(d["t"])}</h4>'
                f'<p class="meta">{e(d["who"])}</p></div><span class="res {d["res"].split()[0].lower()}">{e(d["res"])}</span></div>'
                f'{rounds}<div class="lesson"><b>Takeaway:</b> {d["lesson"]}</div></div>')
    raise ValueError(k)


def build():
    chapters = (data_core.CHAPTERS + data_tech1.CHAPTERS + data_tech2.CHAPTERS + data_tech3.CHAPTERS +
                data_tech4.CHAPTERS + data_hr.CHAPTERS + data_exp.CHAPTERS)
    toc, body, last_part = [], [], None
    nq = 0
    for i, ch in enumerate(chapters, 1):
        if ch["part"] != last_part:
            last_part = ch["part"]
            pno, pname, pdesc = ch["part"].split("|")
            body.append(f'<section class="partpage"><p class="pk">Part {pno}</p><h1>{e(pname)}</h1><p class="pd">{e(pdesc)}</p></section>')
            toc.append(f'<div class="tp"><span>Part {pno}</span><b>{e(pname)}</b></div>')
        toc.append(f'<div class="tc"><span class="tn">{i:02d}</span><span class="tt">{e(ch["title"])}</span></div>')
        counter = [0]
        inner = "".join(block_html(b, i, counter) for b in ch["blocks"])
        nq += counter[0]
        topics = "".join(f"<li>{e(t)}</li>" for t in ch["topics"])
        body.append(f'<section class="chapter"><div class="chead"><span class="cno">{i:02d}</span><div><p class="ck">Chapter {i}</p>'
                    f'<h2>{e(ch["title"])}</h2></div></div><p class="cintro">{ch["intro"]}</p>'
                    f'<div class="inthis"><b>In this chapter</b><ul>{topics}</ul></div>{inner}</section>')
    tpl = open(os.path.join(HERE, "interview_template.html"), encoding="utf-8").read()
    doc = tpl.replace("<!--TOC-->", "".join(toc)).replace("<!--BODY-->", "".join(body)).replace("<!--NQ-->", f"{nq}+")
    low = re.sub("<[^>]+>", " ", doc).lower()
    hits = [w for w in BANNED if re.search(r"\b" + re.escape(w) + r"\b", low)]
    assert not hits, f"platform names found: {hits}"
    open(OUT_HTML, "w", encoding="utf-8").write(doc)
    print(f"wrote {OUT_HTML}: {len(chapters)} chapters, {nq} numbered items, {len(low.split())} words")


def render():
    js = os.path.join(HERE, "render_pdf.js")
    subprocess.run(["node", js, OUT_HTML, OUT_PDF], check=True)


if __name__ == "__main__":
    build()
    if "--no-pdf" not in sys.argv:
        render()
