/* Python MCQ bank (Cluster 2). run:true questions are executed at build time. */
module.exports = [
{topic:"Syntax & Basics", run:true, q:"What is the output?", code:`print(7 // -2, -7 % 3, 2 ** 3 ** 2)`, o:["-4 2 512","-3 -1 64","-4 2 64","-3 2 512"], a:0, e:"Floor division rounds toward −∞: 7 // −2 = −4. The modulo takes the sign of the divisor: −7 % 3 = 2. ** is right-associative: 2 ** (3 ** 2) = 2 ** 9 = 512."},
{topic:"Syntax & Basics", run:true, q:"What does this print?", code:`a = [1, 2, 3]
b = a
a += [4]
c = a
a = a + [5]
print(b, c, a)`, o:["[1, 2, 3, 4] [1, 2, 3, 4] [1, 2, 3, 4, 5]","[1, 2, 3] [1, 2, 3, 4] [1, 2, 3, 4, 5]","[1, 2, 3, 4, 5] [1, 2, 3, 4, 5] [1, 2, 3, 4, 5]","[1, 2, 3, 4] [1, 2, 3, 4, 5] [1, 2, 3, 4, 5]"], a:0, e:"+= changes the list in place, so b sees [1, 2, 3, 4]. a = a + [5] creates a new list and rebinds only a; b and c still point to the old list."},
{topic:"Syntax & Basics", run:true, q:"What is the output?", code:`x = 0 or [] or "py" and 0 or None
print(x, bool("False"), 3 < 5 > 4)`, o:["None True True","py False True","0 True False","None False True"], a:0, e:"and binds tighter than or: 0 or [] or (\"py\" and 0) or None → each is falsy until None, the last value. bool(\"False\") is True (non-empty string). 3 < 5 > 4 is chained: 3 < 5 and 5 > 4 → True."},
{topic:"Syntax & Basics", run:true, q:"What is printed?", code:`s = "PythonCoding"
print(s[::-3], s[-3:2:-2], s[100:])`, o:["gdnt ionh","gdoh ionh","gdnt inh","tnd ionh"], a:0, e:"Indexes: P0 y1 t2 h3 o4 n5 C6 o7 d8 i9 n10 g11. s[::-3] takes 11, 8, 5, 2 → g d n t. s[-3:2:-2] starts at index 9 and steps −2 while staying above 2: 9, 7, 5, 3 → i o n h. s[100:] is an empty string (no error)."},
{topic:"Data Structures", run:true, q:"What does this print?", code:`d = {}
d[1] = "a"
d[1.0] = "b"
d[True] = "c"
print(d, len({1, 1.0, True, "1"}))`, o:["{1: 'c'} 2","{1: 'a', 1.0: 'b', True: 'c'} 4","{1: 'c'} 4","{True: 'c'} 2"], a:0, e:"1, 1.0 and True are equal and have the same hash, so they are the same key; the first key object (1) is kept and the value is overwritten to 'c'. The set holds 1 and '1' → 2 items."},
{topic:"Data Structures", run:true, q:"What is the output?", code:`m = [[0] * 3] * 3
m[0][0] = 1
n = [[0] * 3 for _ in range(3)]
n[0][0] = 1
print(m[2][0], n[2][0])`, o:["1 0","0 0","1 1","0 1"], a:0, e:"[[0]*3]*3 repeats the same inner list 3 times, so changing m[0][0] shows in every row. The list comprehension creates 3 separate lists."},
{topic:"Data Structures", run:true, q:"What does this print?", code:`t = (1, [2, 3])
try:
    t[1] += [4]
except TypeError:
    print("TypeError", end=" ")
print(t)`, o:["TypeError (1, [2, 3, 4])","(1, [2, 3, 4])","TypeError (1, [2, 3])","(1, [2, 3])"], a:0, e:"The list inside the tuple is extended in place first, then the assignment t[1] = ... fails because tuples are immutable. So the TypeError is raised but the list has already changed."},
{topic:"Data Structures", run:true, q:"What is printed?", code:`from collections import Counter, deque
c = Counter("mississippi")
d = deque([1, 2, 3], maxlen=3)
d.append(4); d.appendleft(0)
print(c.most_common(2), list(d))`, o:["[('i', 4), ('s', 4)] [0, 2, 3]","[('s', 4), ('i', 4)] [0, 2, 3]","[('i', 4), ('s', 4)] [0, 1, 2]","[('i', 4), ('s', 4)] [2, 3, 4]"], a:0, e:"i and s both appear 4 times; ties keep first-seen order (i before s). With maxlen 3, append(4) drops 1 → [2, 3, 4]; appendleft(0) drops 4 → [0, 2, 3]."},
{topic:"Data Structures", run:true, q:"What does this print?", code:`a = {1, 2, 3, 4}
b = {3, 4, 5}
print(a - b, a ^ b, a & b <= {3, 4, 9})`, o:["{1, 2} {1, 2, 5} True","{1, 2} {1, 2, 5} False","{1, 2, 5} {1, 2} True","{5} {1, 2, 5} True"], a:0, e:"a − b = {1, 2}; symmetric difference a ^ b = {1, 2, 5}; a & b = {3, 4}, which is a subset of {3, 4, 9} → True."},
{topic:"Data Structures", run:true, q:"What is the output?", code:`nums = [3, 1, 2]
print(sorted(nums, key=lambda x: -x), nums.sort(), nums)`, o:["[3, 2, 1] None [1, 2, 3]","[3, 2, 1] [1, 2, 3] [1, 2, 3]","[1, 2, 3] None [3, 1, 2]","[3, 2, 1] None [3, 1, 2]"], a:0, e:"sorted returns a new list. list.sort() sorts in place and returns None. The arguments are evaluated left to right, so the last nums is already sorted."},
{topic:"Functions", run:true, q:"What does this print?", code:`def add(x, items=[]):
    items.append(x)
    return items
print(add(1), add(2), add(3, []))`, o:["[1, 2] [1, 2] [3]","[1] [2] [3]","[1] [1, 2] [3]","[1, 2, 3] [1, 2, 3] [3]"], a:0, e:"The default list is created once when the function is defined and shared by every call that uses it. add(1) and add(2) return the same list object, which holds [1, 2] when printed."},
{topic:"Functions", run:true, q:"What is printed?", code:`def f(a, b=2, *args, c, **kw):
    return a + b + sum(args) + c + len(kw)
print(f(1, 3, 5, 7, c=10, x=0, y=0))`, o:["28","26","Error: c needs a default","24"], a:0, e:"a = 1, b = 3, args = (5, 7), c = 10, kw has 2 keys → 1 + 3 + 12 + 10 + 2 = 28. A parameter after *args is keyword-only, so it does not need a default."},
{topic:"Functions", run:true, q:"What does this print?", code:`x = 10
def outer():
    x = 20
    def inner():
        nonlocal x
        x += 1
        return x
    inner()
    return x
print(outer(), x)`, o:["21 10","21 21","11 10","20 10"], a:0, e:"nonlocal makes inner change outer's x (20 → 21). The global x is untouched."},
{topic:"Functions", run:true, q:"What is the output?", code:`fs = [lambda: i for i in range(3)]
gs = [lambda i=i: i for i in range(3)]
print([f() for f in fs], [g() for g in gs])`, o:["[2, 2, 2] [0, 1, 2]","[0, 1, 2] [0, 1, 2]","[2, 2, 2] [2, 2, 2]","[0, 1, 2] [2, 2, 2]"], a:0, e:"Closures look up i when called, after the loop ended (i = 2). A default argument captures the value at definition time."},
{topic:"Functions", run:true, q:"What does this generator code print?", code:`def gen():
    yield 1
    x = yield 2
    yield x * 10
g = gen()
print(next(g), next(g), g.send(5))`, o:["1 2 50","1 2 None","1 5 50","1 2 10"], a:0, e:"next gives 1, next gives 2 and pauses at x = yield 2. send(5) resumes with x = 5 and yields 50."},
{topic:"Functions", run:true, q:"What is printed?", code:`def deco(fn):
    def wrap(*a):
        return fn(*a) * 2
    return wrap
@deco
@deco
def sq(n):
    return n * n
print(sq(3), sq.__name__)`, o:["36 wrap","18 sq","36 sq","81 wrap"], a:0, e:"Two decorators double the result twice: 9 × 2 × 2 = 36. Without functools.wraps the function's name becomes 'wrap'."},
{topic:"OOP", run:true, q:"What does this print?", code:`class A:
    def who(self): return "A"
class B(A):
    def who(self): return "B" + super().who()
class C(A):
    def who(self): return "C" + super().who()
class D(B, C):
    def who(self): return "D" + super().who()
print(D().who(), [k.__name__ for k in D.__mro__][:3])`, o:["DBCA ['D', 'B', 'C']","DBA ['D', 'B', 'A']","DCBA ['D', 'C', 'B']","DBCA ['D', 'B', 'A']"], a:0, e:"The MRO of D is D, B, C, A, object. super() follows the MRO, so B's super() is C, not A → DBCA."},
{topic:"OOP", run:true, q:"What is the output?", code:`class Counter:
    count = 0
    def __init__(self):
        Counter.count += 1
        self.count = 100
a = Counter(); b = Counter()
print(Counter.count, a.count, b.__dict__)`, o:["2 100 {'count': 100}","2 2 {}","100 100 {'count': 100}","2 100 {}"], a:0, e:"The class attribute is increased twice. self.count = 100 creates an instance attribute that hides the class attribute for that object."},
{topic:"OOP", run:true, q:"What does this print?", code:`class Temp:
    def __init__(self): self._c = 0
    @property
    def c(self): return self._c
    @c.setter
    def c(self, v):
        if v < -273: raise ValueError("too cold")
        self._c = v
t = Temp(); t.c = 25
try:
    t.c = -300
except ValueError as e:
    print(t.c, e)`, o:["25 too cold","-300 too cold","0 too cold","25 ValueError"], a:0, e:"The setter checks the value and raises before changing _c, so c stays 25. Printing the exception shows its message."},
{topic:"OOP", run:true, q:"What is printed?", code:`class V:
    def __init__(self, x): self.x = x
    def __add__(self, o): return V(self.x + o.x)
    def __eq__(self, o): return self.x == o.x
    def __repr__(self): return f"V({self.x})"
print(V(1) + V(2), V(3) == V(3), V(3) is V(3), len({1: V(1)}))`, o:["V(3) True False 1","V(3) True True 1","3 True False 1","V(3) False False 1"], a:0, e:"__add__ returns a new V, shown with __repr__. __eq__ compares values (True) but 'is' compares identity (two different objects → False)."},
{topic:"OOP", q:"Which statement about <code>@staticmethod</code> and <code>@classmethod</code> is correct?", o:["A classmethod receives the class as its first argument and is often used as an alternative constructor","A staticmethod receives the instance automatically","A classmethod cannot be called on an instance","A staticmethod can access cls without arguments"], a:0, e:"@classmethod gets cls (e.g. Date.from_string(...) factories). @staticmethod gets no automatic first argument. Both can be called on the class or an instance."},
{topic:"OOP", fig:"pyAbc", q:"Look at the code in the figure. What happens when it runs?", o:["TypeError: Can't instantiate abstract class Square ... area","It prints 0","It prints None","NameError"], a:0, e:"Square does not implement the abstract method area(), so it is still abstract and cannot be instantiated: TypeError."},
{topic:"Exception Handling", run:true, q:"What does this print?", code:`def f():
    try:
        return "try"
    finally:
        print("finally", end=" ")
def g():
    try:
        1 / 0
    except ZeroDivisionError:
        return "except"
    else:
        return "else"
    finally:
        return "finally"
print(f(), g())`, o:["finally try finally","try finally finally","finally try except","try finally except"], a:0, e:"finally runs before f returns, printing 'finally'. In g, the return in finally replaces the return from except."},
{topic:"Exception Handling", run:true, q:"What is the output?", code:`class AppError(Exception): pass
class DbError(AppError): pass
try:
    try:
        raise DbError("db down")
    except AppError as e:
        raise RuntimeError("wrapped") from e
except RuntimeError as r:
    print(type(r.__cause__).__name__, r.__cause__)`, o:["DbError db down","AppError db down","RuntimeError wrapped","None None"], a:0, e:"except AppError also catches its subclass DbError. 'raise ... from e' stores the original exception in __cause__."},
{topic:"Exception Handling", run:true, q:"What does this print?", code:`res = []
for x in ["10", "abc", "0"]:
    try:
        res.append(100 // int(x))
    except ValueError:
        res.append("V")
    except ZeroDivisionError:
        res.append("Z")
    else:
        res.append("ok")
print(res)`, o:["[10, 'ok', 'V', 'Z']","[10, 'V', 'Z']","[10, 'ok', 'V', 'ok', 'Z']","['ok', 'V', 'Z']"], a:0, e:"'10' works: 10 is added, then else adds 'ok'. 'abc' raises ValueError → 'V'. '0' raises ZeroDivisionError → 'Z' (else only runs when no exception)."},
{topic:"File Handling", q:"What is the difference between the file modes <code>'w'</code>, <code>'a'</code> and <code>'x'</code>?", o:["'w' truncates or creates, 'a' appends at the end, 'x' creates and fails if the file exists","'w' appends, 'a' truncates, 'x' opens for reading","All three create the file only if it does not exist","'x' opens in binary mode"], a:0, e:"'w' empties an existing file, 'a' writes at the end, 'x' is exclusive creation and raises FileExistsError if the file is already there."},
{topic:"File Handling", run:true, q:"What does this print? (the program creates the file itself)", code:`with open("t.txt", "w") as f:
    f.write("line1\\nline2\\nline3")
with open("t.txt") as f:
    first = f.readline()
    rest = f.readlines()
print(repr(first), len(rest), f.closed)`, o:["'line1\\n' 2 True","'line1' 2 True","'line1\\n' 3 False","'line1\\n' 2 False"], a:0, e:"readline keeps the newline. readlines returns the remaining 2 lines. The with block closes the file, so f.closed is True."},
{topic:"File Handling", q:"Which code safely reads a large file line by line with low memory use?", o:["for line in open(path).read().split('\\n'): ...","with open(path) as f:\n    for line in f: ...","lines = open(path).readlines()","open(path).read()"], a:1, e:"Iterating over the file object reads one line at a time and the with statement closes the file. The other options load the whole file into memory."},
{topic:"Libraries & Modules", q:"What does the block <code>if __name__ == \"__main__\":</code> do?", o:["Runs the code only when the file is executed directly, not when it is imported","Makes the module private","Runs the code before every import","Defines the main class of the package"], a:0, e:"When a module is imported, __name__ is the module's name. When it is run as a script, __name__ is \"__main__\"."},
{topic:"Libraries & Modules", run:true, q:"What is printed?", code:`import itertools, functools, math
print(list(itertools.accumulate([1, 2, 3, 4])),
      functools.reduce(lambda a, b: a * b, range(1, 5)),
      math.ceil(-2.5), round(2.5), round(3.5))`, o:["[1, 3, 6, 10] 24 -2 2 4","[1, 3, 6, 10] 24 -3 3 4","[1, 2, 6, 24] 24 -2 2 4","[1, 3, 6, 10] 10 -2 3 4"], a:0, e:"accumulate gives running sums. reduce multiplies 1 × 2 × 3 × 4 = 24. ceil(−2.5) = −2. round uses banker's rounding: 2.5 → 2, 3.5 → 4."},
{topic:"Libraries & Modules", run:true, q:"What does this print?", code:`import copy
a = [[1, 2], [3]]
b = copy.copy(a)
c = copy.deepcopy(a)
a[0].append(9)
print(b[0], c[0])`, o:["[1, 2, 9] [1, 2]","[1, 2] [1, 2]","[1, 2, 9] [1, 2, 9]","[1, 2] [1, 2, 9]"], a:0, e:"A shallow copy creates a new outer list but shares the inner lists. deepcopy copies the inner lists too."},
{topic:"Comprehensions", run:true, q:"What is the output?", code:`print({x % 3: x for x in range(10)},
      [y for x in [[1, 2], [3]] for y in x if y != 2])`, o:["{0: 9, 1: 7, 2: 8} [1, 3]","{0: 0, 1: 1, 2: 2} [1, 3]","{0: 9, 1: 7, 2: 8} [1, 2, 3]","{0: 3, 1: 3, 2: 3} [1, 3]"], a:0, e:"Later keys overwrite earlier ones: the last x for remainder 0, 1, 2 are 9, 7, 8. The nested comprehension flattens the list and skips 2."},
{topic:"Iterators", run:true, q:"What does this print?", code:`it = iter([1, 2, 3, 4])
print(list(zip(it, it)), sum(x for x in range(4) if x % 2))`, o:["[(1, 2), (3, 4)] 4","[(1, 1), (2, 2), (3, 3), (4, 4)] 4","[(1, 2), (3, 4)] 2","[(1, 3), (2, 4)] 4"], a:0, e:"zip pulls from the same iterator twice per tuple, so it pairs consecutive items. Odd numbers in 0..3 are 1 and 3 → 4."},
{topic:"Syntax & Basics", run:true, q:"What is printed?", code:`a = 256; b = 256
x = [1, 2]; y = [1, 2]
print(a is b, x == y, x is y, type(1 / 1).__name__)`, o:["True True False float","True True True float","False True False int","True False False int"], a:0, e:"Small integers (−5 to 256) are cached, so a is b is True in CPython. Lists with equal contents are == but different objects. / always returns a float."}
];
