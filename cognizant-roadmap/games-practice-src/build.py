import sys, os
H = os.path.dirname(os.path.abspath(__file__))
app = open(os.path.join(H, "app.html")).read()
g = open(os.path.join(H, "games.js")).read().replace("</script", "<\\/script")
out = app.replace("/*GAMES*/", g, 1)
os.makedirs(os.path.dirname(os.path.abspath(sys.argv[1])), exist_ok=True)
open(sys.argv[1], "w").write(out); print(sys.argv[1], len(out) // 1024, "KB")
