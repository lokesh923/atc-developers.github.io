import json, inspect, sys
sys.argv = ["x"]; import ref
hdr = "import math, re, string, sys\nfrom collections import Counter\nlower = string.ascii_lowercase\nSIDES = %r\nPET = %r\nPRICE = %r\n" % (ref.SIDES, ref.PET, ref.PRICE)
hdr += inspect.getsource(ref.isprime_factors) + "\n"
out = {}
for k, s in ref.Q.items():
    src = inspect.getsource(s["ref"]); src = src[src.index("def _("):].replace("def _(", "def _ref(", 1)
    rd = ["lines = sys.stdin.read().split('\\n')", "p = 0", "args = []"]
    for t in s["params"]:
        if t in ("int", "long"): rd.append("args.append(int(lines[p])); p += 1")
        elif t == "double": rd.append("args.append(float(lines[p])); p += 1")
        elif t == "String": rd.append("args.append(lines[p]); p += 1")
        elif t == "int[]": rd.append("args.append([int(x) for x in lines[p].split()]); p += 1")
        elif t == "String[]": rd.append("args.append(lines[p].split()); p += 1")
        elif t == "int[][]": rd.append("args.append([[int(x) for x in l.split()] for l in lines[p:] if l.strip()])")
    pr = "print(' '.join(map(str, r)))" if s["ret"] in ("int[]", "String[]") else "print(r)"
    out[k] = hdr + src + "\n" + "\n".join(rd) + "\nr = _ref(*args)\n" + pr + "\n"
json.dump(out, open("pysol2.json", "w")); print(len(out))
