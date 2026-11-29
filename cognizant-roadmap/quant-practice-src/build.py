import sys, os
H = os.path.dirname(os.path.abspath(__file__))
app = open(os.path.join(H, "app.html")).read()
bank = open(os.path.join(H, "bank.js")).read().replace("</script", "<\\/script")
out = app.replace("/*BANK*/", bank, 1)
os.makedirs(os.path.dirname(os.path.abspath(sys.argv[1])), exist_ok=True)
open(sys.argv[1], "w").write(out); print(sys.argv[1], len(out) // 1024, "KB")
