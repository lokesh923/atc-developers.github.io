import json, inspect, sys, re
sys.argv = ["x"]; import ref
hdr = "import math, re, string\nfrom collections import Counter\nlower = string.ascii_lowercase\nSIDES = %r\nPET = %r\nPRICE = %r\n" % (ref.SIDES, ref.PET, ref.PRICE)
hdr += inspect.getsource(ref.isprime_factors) + "\n"
out = {}
for k, s in ref.Q.items():
    src = inspect.getsource(s["ref"]); src = src[src.index("def _("):]
    src = src.replace("def _(", "def _ref(", 1)
    out[k] = hdr + src + "\nclass UserMainCode(object):\n    @classmethod\n    def %s(cls, *a):\n        return _ref(*a)\n" % s["fn"]
json.dump(out, open("pysol.json", "w"))
print(len(out))
