"""Builds one self-contained index.html (CSS, fonts, data and JS inlined) for hosting anywhere and embedding in an iframe.
Run:  python build_single.py  → writes ../../comm-practice/index.html"""
import base64, os, re
H = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(H, f), encoding="utf-8").read()
css = rd("style.css")
css = re.sub(r"url\((fonts/[^)]+)\)", lambda m: "url(data:font/woff2;base64," + base64.b64encode(open(os.path.join(H, m.group(1)), "rb").read()).decode() + ")", css)
html = rd("index.html")
html = html.replace('<link rel="stylesheet" href="style.css">', "<style>" + css + "</style>")
for js in ["data.js", "scorm.js", "app.js"]:
    html = html.replace(f'<script src="{js}"></script>', "<script>" + rd(js).replace("</script", "<\\/script") + "</script>")
out = os.path.normpath(os.path.join(H, "..", "..", "comm-practice", "index.html"))
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, "w", encoding="utf-8").write(html)
print("wrote", out, len(html) // 1024, "KB")
