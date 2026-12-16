"""Verify every coding solution, SQL query and tricky-output answer in the ATE guide."""
import contextlib, io, sqlite3, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import data_ate_code as d

for p in d.PROBS:
    ns = {}
    exec(p["code"], ns)
    exec(p["test"], ns)
print(f"{len(d.PROBS)} coding problems passed")

con = sqlite3.connect(":memory:")
con.executescript(d.SCHEMA + d.SEED)
for q, _, sql in d.SQLQ:
    con.execute(sql).fetchall()
print(f"{len(d.SQLQ)} SQL queries ran")

for q, _, code, out in d.TRICKY:
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(code, {})
    got = buf.getvalue().strip().splitlines()[-1]
    assert got == out, (code, got, out)
print(f"{len(d.TRICKY)} output questions verified")

import data_ate_ai as a
for code, out in [(a.LOGREG_CODE, a.LOGREG_OUT), (a.COSINE_CODE, a.COSINE_OUT)]:
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(code, {})
    assert buf.getvalue().strip() == out, buf.getvalue()
print("2 AI code samples verified")
