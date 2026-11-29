"""Local stand-in for the Wandbox API (list.json / compile.json) + static file server, for testing only."""
import json, os, subprocess, tempfile, sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
LIST = [{"name": "openjdk-jdk-22+36", "language": "Java"}, {"name": "mono-6.12.0.199", "language": "C#"}, {"name": "cpython-3.12.7", "language": "Python"}]
def sh(cmd, cwd, t=15):
    try:
        p = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=t)
        return p.returncode, p.stdout, p.stderr
    except subprocess.TimeoutExpired as e:
        return 137, (e.stdout or b"").decode() if isinstance(e.stdout, bytes) else (e.stdout or ""), "Killed"
class H(SimpleHTTPRequestHandler):
    def cors(self):
        self.send_header("Access-Control-Allow-Origin", "*"); self.send_header("Access-Control-Allow-Headers", "*"); self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
    def do_OPTIONS(self): self.send_response(204); self.cors(); self.end_headers()
    def js(self, o):
        b = json.dumps(o).encode(); self.send_response(200); self.cors(); self.send_header("Content-Type", "application/json"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        if self.path.startswith("/api/list.json"): return self.js(LIST)
        return super().do_GET()
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        comp, code = body["compiler"], body["code"]
        d = tempfile.mkdtemp(); res = {}
        if comp.startswith("openjdk"):
            open(os.path.join(d, "prog.java"), "w").write(code)
            rc, o, e = sh(["javac", "-nowarn", "prog.java"], d, 60)
            e = "\n".join(l for l in e.splitlines() if "Picked up" not in l)
            if rc: return self.js({"status": "1", "compiler_error": e})
            rc, o, e2 = sh(["java", "Main"], d, 30)
        elif comp.startswith("mono"):
            open(os.path.join(d, "prog.cs"), "w").write(code)
            rc, o, e = sh(["mcs", "-out:prog.exe", "prog.cs"], d, 60)
            if rc: return self.js({"status": "1", "compiler_error": o + e})
            rc, o, e2 = sh(["mono", "prog.exe"], d, 30)
        else:
            open(os.path.join(d, "prog.py"), "w").write(code)
            rc, o, e2 = sh([sys.executable, "-u", "prog.py"], d, 30)
        e2 = "\n".join(l for l in e2.splitlines() if "Picked up" not in l)
        self.js({"status": str(rc), "program_output": o, "program_error": e2})
    def log_message(self, *a): pass
os.chdir(sys.argv[1]); ThreadingHTTPServer(("127.0.0.1", int(sys.argv[2])), H).serve_forever()
