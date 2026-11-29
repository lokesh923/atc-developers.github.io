# python3 bundle.py <repo_root> <out.html> : builds ONE self-contained exam file with every section inside it
import json, os, re, sys
root, out = sys.argv[1], sys.argv[2]
H = os.path.dirname(os.path.abspath(__file__))
shell = open(os.path.join(H, "shell.html")).read()
MODS = {"comm": "comm-practice", "quant": "quant-practice", "games": "games-practice", "coding": "coding-practice", "sql": "sql-practice",
        "web": "web-practice", "mcq-java": "mcq-java", "mcq-python": "mcq-python", "mcq-csharp": "mcq-csharp", "mcq-cloud": "mcq-cloud", "mcq-genai": "mcq-genai"}
blocks = []
for k, d in MODS.items():
    h = open(os.path.join(root, d, "index.html"), encoding="utf-8").read()
    h = h.replace("URLSearchParams(location.search)", "URLSearchParams(window.__EXAMQS || location.search)")
    h = h.replace("/[?&]exam=1/.test(location.search)", "/[?&]exam=1/.test(window.__EXAMQS || location.search)")
    assert "__EXAMQS" in h, k
    blocks.append('<script type="application/json" id="mod-%s">%s</script>' % (k, json.dumps(h).replace("</", "<\\/")))
html = shell.replace("<!--MODULES-->", "\n".join(blocks))
open(out, "w", encoding="utf-8").write(html)
print(out, round(len(html) / 1024 / 1024, 2), "MB")
