"""Build the Accenture Apply-to-Joining process guide.

Reuses the block renderer of ../interview/build_interview_guide.py and adds three block kinds:
    ("sqlq", [(question, explanation, sql), ...])   queries run on the sample data; real output shown
    ("tricky", [(q, explanation, code, output), ...]) predict-the-output questions
    ("verified", code, output)                      code sample with its tested output
Usage: python3 build_process_guide.py
"""
import os
import re
import sqlite3
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "interview"))
import build_interview_guide as base  # noqa: E402
import data_proc1, data_proc2  # noqa: E402

e = base.e
OUT_HTML = os.path.join(HERE, "process-guide.html")
OUT_PDF = os.path.join(HERE, "Accenture-ASE-AASE-ATE-Apply-to-Joining-Complete-Process-Guide.pdf")
FOOTER = "Accenture 2026-2027 Hiring · ASE · AASE · ATE · Apply to Joining Process Guide"



def cell(v):
    return "NULL" if v is None else e(str(v))


def block_html(b, ch_no, counter):
    k = b[0]
    if k == "sqlq":
        out = []
        for q, why, sql in b[1]:
            counter[0] += 1
            cur = DB.execute(sql)
            cols = [c[0] for c in cur.description]
            rows = cur.fetchall()
            head = "".join(f"<th>{e(c)}</th>" for c in cols)
            body = "".join("<tr>" + "".join(f"<td>{cell(v)}</td>" for v in r) + "</tr>" for r in rows)
            out.append(f'<div class="sqlq"><div class="qh"><span class="qn">S{counter[0]}</span><h4>{e(q)}</h4></div>'
                       f'<p>{why}</p><pre class="code">{e(sql)}</pre><p class="ck" style="margin:0 0 1mm;font-size:8pt;font-weight:700;">'
                       f'OUTPUT · {len(rows)} row{"s" if len(rows) != 1 else ""}</p>'
                       f'<table class="tb sm"><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>')
        return "".join(out)
    if k == "tricky":
        out = []
        for q, why, code, res in b[1]:
            counter[0] += 1
            out.append(f'<div class="qa"><div class="qh"><span class="qn">Q{ch_no}.{counter[0]}</span><h4>{e(q)}</h4></div>'
                       f'<div class="ans"><pre class="code">{e(code)}</pre><div class="out"><b>Output:</b> {e(res)}</div><p>{why}</p></div></div>')
        return "".join(out)
    if k == "verified":
        return f'<pre class="code">{e(b[1])}</pre><div class="out"><b>Tested output:</b> {e(b[2])}</div>'
    if k == "kit":
        return f'<div class="call aase"><b class="cl">Our kit</b><div>{b[1]}</div></div>'
    if k == "aase":
        return f'<div class="call aase"><b class="cl">ATE level</b><div>{b[1]}</div></div>'
    return base.block_html(b, ch_no, counter)


def build():
    chapters = data_proc1.CHAPTERS + data_proc2.CHAPTERS
    toc, body, last_part, nq = [], [], None, 0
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
    tpl = open(os.path.join(HERE, "process_template.html"), encoding="utf-8").read()
    doc = (tpl.replace("<!--TOC-->", "".join(toc)).replace("<!--BODY-->", "".join(body))
           .replace("<!--NQ-->", f"{nq}+").replace("<!--NCH-->", str(len(chapters))))
    low = re.sub("<[^>]+>", " ", doc).lower()
    hits = [w for w in base.BANNED if re.search(r"\b" + re.escape(w) + r"\b", low)]
    assert not hits, f"platform names found: {hits}"
    open(OUT_HTML, "w", encoding="utf-8").write(doc)
    print(f"wrote {OUT_HTML}: {len(chapters)} chapters, {nq} numbered items, {len(low.split())} words")


def render():
    js = os.path.join(HERE, "..", "interview", "render_pdf.js")
    subprocess.run(["node", js, OUT_HTML, OUT_PDF, FOOTER], check=True)


if __name__ == "__main__":
    build()
    if "--no-pdf" not in sys.argv:
        render()
