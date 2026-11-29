# python3 verify.py bank_x.js lang  -> runs every run:true question and checks the output equals the correct option
import json, subprocess, sys, tempfile, os
bank, lang = sys.argv[1], sys.argv[2]
data = json.loads(subprocess.run(["node", "-e", f"console.log(JSON.stringify(require('./{bank}')))"], capture_output=True, text=True, check=True).stdout)
bad = 0; n = 0
for i, q in enumerate(data):
    if not q.get("run") or q.get("cs9"): continue
    n += 1; d = tempfile.mkdtemp()
    if lang == "java":
        open(os.path.join(d, "Main.java"), "w").write(q["code"])
        c = subprocess.run(["javac", "Main.java"], cwd=d, capture_output=True, text=True)
        r = subprocess.run(["java", "Main"], cwd=d, capture_output=True, text=True, timeout=20) if c.returncode == 0 else c
    elif lang == "python":
        open(os.path.join(d, "m.py"), "w").write(q["code"])
        r = subprocess.run([sys.executable, "m.py"], cwd=d, capture_output=True, text=True, timeout=20)
    else:
        open(os.path.join(d, "p.cs"), "w").write(q["code"])
        c = subprocess.run(["mcs", "-out:p.exe", "p.cs"], cwd=d, capture_output=True, text=True)
        r = subprocess.run(["mono", "p.exe"], cwd=d, capture_output=True, text=True, timeout=20) if c.returncode == 0 else c
    out = r.stdout.strip().replace("\r", "")
    exp = q["o"][q["a"]].strip()
    if out != exp:
        bad += 1; print(f"#{i} {q['topic']}: expected {exp!r} got {out!r} err={(r.stderr or '')[-300:]!r}")
print(bank, "checked", n, "mismatches", bad, "total questions", len(data))
