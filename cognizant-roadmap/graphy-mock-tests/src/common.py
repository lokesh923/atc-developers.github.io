"""Shared helpers for the Graphy-format quant mocks. Every answer is computed by the
mock script and checked with assert before the Word file is written."""
import os, random, collections, json
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from docx import Document
from docx.shared import Inches, Pt

plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 11})
COL = ["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#76b7b2", "#edc948", "#b07aa1", "#9c755f"]


class Mock:
    def __init__(self, n, out, subject="Quantitative Aptitude", tag="quant", fname="Cognizant_Quant_Mock_Test", title="Quantitative Aptitude", intro=()):
        self.n, self.out = n, out
        self.subject, self.tag, self.fname, self.title, self.intro = subject, tag, fname, title, list(intro)
        self.img = os.path.join(out, f"img{n}"); os.makedirs(self.img, exist_ok=True)
        self.Q = []

    def save(self, fig, name):
        p = os.path.join(self.img, name)
        fig.savefig(p, dpi=150, bbox_inches="tight", facecolor="white"); plt.close(fig); return p

    def table(self, name, header, rows, title=None, w=6.0):
        fig, ax = plt.subplots(figsize=(w, 0.45 * (len(rows) + 1) + (0.5 if title else 0.1))); ax.axis("off")
        t = ax.table(cellText=[[str(c) for c in r] for r in rows], colLabels=header, loc="center", cellLoc="center")
        t.scale(1, 1.5); t.auto_set_font_size(False); t.set_fontsize(10)
        for (r_, c_), cell in t.get_celld().items():
            if r_ == 0: cell.set_facecolor("#dbe5f4"); cell.set_text_props(weight="bold")
        if title: ax.set_title(title, fontsize=11)
        return self.save(fig, name)

    def add(self, fmt, topic, text, options, answer, expl, diff="Medium", img=None, fixed=False):
        assert 4 <= len(options) <= 5 and len(set(options)) == len(options), (text, options)
        assert answer in options, (text, answer, options)
        assert diff in ("Easy", "Medium", "Hard")
        self.Q.append(dict(fmt=fmt, topic=topic, text=text, options=list(options), right=options.index(answer) + 1,
                           expl=expl, diff=diff, img=img, fixed=fixed))

    def finish(self):
        Q = self.Q; n = self.n
        assert len(Q) == 30, len(Q)
        assert len({q["fmt"] for q in Q}) == 30, "format repeated inside the set"
        rnd = random.Random(2026 + n)
        pool = [1, 2, 3, 4] * 8
        for q in Q:
            if len(q["options"]) != 4: q["fixed"] = True
        for q in Q:
            if q["fixed"] and q["right"] in pool: pool.remove(q["right"])
        pool = pool[:]; rnd.shuffle(pool)
        free = [q for q in Q if not q["fixed"]]
        # keep the most balanced choice: drop the surplus from the most common positions
        while len(pool) > len(free):
            cnt = collections.Counter(pool); pool.remove(max(cnt, key=lambda k: cnt[k]))
        for q, tgt in zip(free, pool):
            ans = q["options"][q["right"] - 1]; others = [o for o in q["options"] if o != ans]; rnd.shuffle(others)
            others.insert(tgt - 1, ans); q["options"] = others; q["right"] = tgt

        doc = Document(); st = doc.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(11)
        for line in ["INSTRUCTIONS:", f"Cognizant GenC 2026-27 · {self.title} · Mock Test {n}",
                     "30 questions · 30 minutes · 1 mark each · no negative marking",
                     "Set the test duration to 30 minutes in Graphy after import."] + self.intro:
            doc.add_paragraph(line)
        for i, q in enumerate(Q, 1):
            P = doc.add_paragraph
            P("{QUESTION BEGINS}"); P(f"{{QUESTION NUMBER}} {i}"); P(f"{{SUBJECT}} {self.subject}")
            P(f"{{TOPIC}} {q['topic']}"); P(f"{{TAGS}} cognizant, genc, {self.tag}, mock test {n}, {q['diff'].lower()}")
            P("{QUESTION TYPE} SINGLECORRECT")
            para = doc.add_paragraph(); lines = q["text"].split("<br>")
            para.add_run("{QUESTION TEXT} " + lines[0])
            for extra in lines[1:]:
                para.add_run().add_break(); para.add_run(extra)
            if q["img"]:
                r = para.add_run(); r.add_break(); r.add_picture(q["img"], width=Inches(4.8))
            for k in range(1, 11):
                P(f"{{OPTION {k}}} {q['options'][k - 1]}" if k <= len(q["options"]) else f"{{OPTION {k}}}")
            P(f"{{RIGHT ANSWER}} {q['right']}"); P(f"{{EXPLANATION}} {q['expl']}")
            P("{CORRECT MARKS} 1"); P("{NEGATIVE MARKS} 0"); P(f"{{DIFFICULTY}} {q['diff']}"); P("{QUESTION ENDS}"); P("")
        path = os.path.join(self.out, f"{self.fname}_{n}_Graphy.docx"); doc.save(path)
        with open(os.path.join(self.out, f"{self.fname.replace('Cognizant_', '').replace('Quant_', '')}_{n}_answer_key.txt"), "w") as f:
            for i, q in enumerate(Q, 1):
                f.write(f"Q{i:02d} [{q['topic']}] answer: option {q['right']} = {q['options'][q['right'] - 1]}\n")
        with open(os.path.join(self.out, f"{self.fname}_{n}_meta.json"), "w") as f:
            json.dump([dict(fmt=q["fmt"], topic=q["topic"], text=q["text"]) for q in Q], f, indent=1)
        print(path, "images:", sum(1 for q in Q if q["img"]),
              "positions:", dict(sorted(collections.Counter(q["right"] for q in Q).items())),
              "difficulty:", dict(collections.Counter(q["diff"] for q in Q)))
