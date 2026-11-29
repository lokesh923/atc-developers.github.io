/* C# MCQ bank (Cluster 3). run:true questions are compiled with mcs and run with mono at build time. */
module.exports = [
{topic:"Control Flow", run:true, q:"What is the output?", code:`using System;
class Program {
    static void Main() {
        int i = 0, s = 0;
        do { s += i; i += 3; } while (i < 10);
        for (int j = 10; j > 0; j /= 2) s++;
        Console.WriteLine(s);
    }
}`, o:["22","18","26","21"], a:0, e:"do-while adds 0, 3, 6, 9 = 18. The for loop runs for j = 10, 5, 2, 1 → 4 more. Total 22."},
{topic:"Control Flow", run:true, cs9:true, q:"What does this print?", code:`using System;
class Program {
    static string Grade(object o) => o switch {
        int n when n >= 90 => "A",
        int n when n >= 75 => "B",
        int => "C",
        string s => "S:" + s.Length,
        null => "none",
        _ => "?"
    };
    static void Main() {
        Console.WriteLine(Grade(91) + Grade(80) + Grade(10) + Grade("hey") + Grade(null) + Grade(2.5));
    }
}`, o:["ABCS:3none?","AABS:3none?","ABCS:3?none","ABCheynone?"], a:0, e:"Switch expression arms are checked in order with type patterns and when-guards: 91 → A, 80 → B, 10 → C, \"hey\" → S:3, null → none, 2.5 (double) → _."},
{topic:"Operators", run:true, q:"What is printed?", code:`using System;
class Program {
    static void Main() {
        int x = 10;
        int y = x++ + --x * 2;
        int? n = null;
        Console.WriteLine(y + " " + (n ?? 7) + " " + (n + 5 == null));
    }
}`, o:["30 7 True","32 7 True","30 7 False","31 null True"], a:0, e:"x++ gives 10 (x = 11), --x makes x 10 → 10 + 10 × 2 = 30. ?? gives 7 when n is null. Arithmetic with a null nullable gives null, so n + 5 == null is True."},
{topic:"Operators", run:true, q:"What does this print?", code:`using System;
class Program {
    static void Main() {
        int big = int.MaxValue;
        int a = big + 1;
        try {
            int b = checked(big + 1);
            Console.WriteLine(b);
        } catch (OverflowException) {
            Console.WriteLine(a + " overflow");
        }
    }
}`, o:["-2147483648 overflow","2147483648","2147483647 overflow","0 overflow"], a:0, e:"By default integer overflow wraps around to int.MinValue. Inside checked(...) the same overflow throws OverflowException."},
{topic:"String Handling", run:true, q:"What is the output?", code:`using System;
using System.Text;
class Program {
    static void Main() {
        string s = "hello";
        s.ToUpper();
        var sb = new StringBuilder(s);
        sb.Replace('l', 'L', 0, 3).Append('!');
        Console.WriteLine(s + " " + sb + " " + string.Join("-", "a,b,,c".Split(',', StringSplitOptions.RemoveEmptyEntries)));
    }
}`, o:["hello heLlo! a-b-c","HELLO heLLo! a-b-c","hello heLLo! a-b--c","hello heLlo! a-b--c"], a:0, e:"Strings are immutable; ToUpper's result is discarded. Replace(…, 0, 3) only changes 'l' within the first 3 chars (index 2) → heLlo, then '!'. RemoveEmptyEntries drops the empty item."},
{topic:"String Handling", run:true, q:"What does this print?", code:`using System;
class Program {
    static void Main() {
        string a = "net";
        string b = "ne" + "t";
        string c = new string(new[] { 'n', 'e', 't' });
        Console.WriteLine($"{a == c} {(object)a == (object)b} {(object)a == (object)c} {string.Compare("apple", "Apple", StringComparison.OrdinalIgnoreCase)}");
    }
}`, o:["True True False 0","True False False 0","False True False 1","True True True 0"], a:0, e:"== on strings compares values (True). Casting to object compares references: the literal and the compile-time constant share one interned object, the new string does not. Ignore-case comparison of equal words returns 0."},
{topic:"Arrays", run:true, q:"What is the output?", code:`using System;
class Program {
    static void Change(int[] arr) { arr[0] = 100; arr = new int[] { 7, 7 }; }
    static void Main() {
        int[] a = { 1, 2, 3 };
        Change(a);
        int[,] grid = new int[2, 3];
        int[][] jag = new int[2][];
        Console.WriteLine(a[0] + " " + a.Length + " " + grid.Length + " " + jag.Length + " " + grid.GetLength(1));
    }
}`, o:["100 3 6 2 3","1 3 6 2 3","100 2 6 2 3","100 3 2 2 3"], a:0, e:"Arrays are reference types: the method changes the original element, but reassigning the parameter does not affect the caller. A [2,3] rectangular array has 6 elements; the jagged array has 2 rows."},
{topic:"Arrays", run:true, q:"What does this print?", code:`using System;
class Program {
    static void Main() {
        int[] a = { 5, 3, 9, 1 };
        Array.Sort(a);
        Array.Reverse(a, 1, 2);
        Console.WriteLine(string.Join(",", a) + " " + Array.IndexOf(a, 9) + " " + Array.BinarySearch(new[] { 1, 3, 5 }, 4));
    }
}`, o:["1,5,3,9 3 -3","1,3,5,9 3 -3","1,5,3,9 2 -2","9,5,3,1 0 -3"], a:0, e:"Sorted: 1,3,5,9. Reverse(a, 1, 2) reverses the 2 elements starting at index 1 → 1,5,3,9. 9 is at index 3. BinarySearch returns the bitwise complement of the insertion point: ~2 = −3."},
{topic:"Date and Time", run:true, q:"What is printed?", code:`using System;
class Program {
    static void Main() {
        var d = new DateTime(2024, 2, 28);
        d.AddDays(1);
        var e = d.AddDays(2);
        var span = e - d;
        Console.WriteLine(e.ToString("yyyy-MM-dd") + " " + span.TotalHours + " " + DateTime.IsLeapYear(2100));
    }
}`, o:["2024-03-01 48 False","2024-03-02 48 False","2024-03-01 48 True","2024-02-30 48 False"], a:0, e:"DateTime is an immutable struct, so AddDays(1) alone does nothing. Feb 28 + 2 days in 2024 (leap year) = Mar 1. The difference is a 48-hour TimeSpan. 2100 is not a leap year (divisible by 100 but not 400)."},
{topic:"OOP", run:true, q:"What is the output?", code:`using System;
class Animal {
    public virtual string Speak() => "...";
    public string Name() => "Animal";
}
class Dog : Animal {
    public override string Speak() => "Woof";
    public new string Name() => "Dog";
}
class Program {
    static void Main() {
        Animal a = new Dog();
        Dog d = (Dog)a;
        Console.WriteLine(a.Speak() + " " + a.Name() + " " + d.Name());
    }
}`, o:["Woof Animal Dog","Woof Dog Dog","... Animal Dog","Woof Animal Animal"], a:0, e:"override replaces the virtual method, so a.Speak() runs Dog's. 'new' only hides the method: the call is decided by the variable type, so a.Name() is Animal and d.Name() is Dog."},
{topic:"OOP", run:true, q:"What does this print?", code:`using System;
struct Point { public int X; }
class Box { public int X; }
class Program {
    static void Main() {
        Point p1 = new Point { X = 1 }; Point p2 = p1; p2.X = 5;
        Box b1 = new Box { X = 1 }; Box b2 = b1; b2.X = 5;
        Console.WriteLine(p1.X + " " + b1.X);
    }
}`, o:["1 5","5 5","1 1","5 1"], a:0, e:"Structs are value types: p2 is a copy. Classes are reference types: b1 and b2 point to the same object."},
{topic:"OOP", run:true, q:"What is printed when the object is created?", code:`using System;
class Base {
    static Base() { Console.Write("SB "); }
    public Base() { Console.Write("B "); }
}
class Derived : Base {
    static Derived() { Console.Write("SD "); }
    public Derived() : base() { Console.Write("D "); }
}
class Program {
    static void Main() { new Derived(); new Derived(); }
}`, o:["SD SB B D B D","SB SD B D B D","SD SB B D SD SB B D","SB B SD D B D"], a:0, e:"Creating Derived first triggers Derived's static constructor (SD), and calling the base constructor then triggers Base's static constructor (SB). Static constructors run once; instance constructors run base first for every object."},
{topic:"OOP", fig:"csSealed", q:"Look at the code in the image. What happens when it is compiled?", o:["Compilation error: Ring cannot derive from sealed type Circle","It compiles; Ring.Area() returns 2.14","Compilation error: Shape cannot have abstract methods","It compiles but throws an exception at run time"], a:0, e:"A sealed class cannot be inherited, so 'class Ring : Circle' fails with error CS0509. Abstract methods in an abstract class are fine."},
{topic:"OOP", q:"Which statement about interfaces and abstract classes in C# is TRUE?", o:["A class can inherit many abstract classes but only one interface","A class can implement many interfaces but inherit only one class","Interfaces can have instance fields","Abstract classes cannot have constructors"], a:1, e:"C# has single class inheritance and multiple interface implementation. Interfaces cannot hold instance fields; abstract classes can have constructors (called by derived classes)."},
{topic:"OOP", run:true, cs9:true, q:"What does this print?", code:`using System;
class Account {
    private decimal _bal;
    public decimal Balance {
        get => _bal;
        private set => _bal = value < 0 ? 0 : value;
    }
    public string Owner { get; init; } = "none";
    public void Add(decimal v) => Balance += v;
}
class Program {
    static void Main() {
        var a = new Account { Owner = "Riya" };
        a.Add(-50); a.Add(30); a.Add(-10);
        Console.WriteLine(a.Owner + " " + a.Balance);
    }
}`, o:["Riya 20","Riya 0","none 20","Riya -30"], a:0, e:"The private setter clamps negatives to 0: 0 + (−50) → 0, + 30 → 30, − 10 → 20. An init-only property can be set in an object initializer."},
{topic:"Collections", run:true, q:"What is the output?", code:`using System;
using System.Collections.Generic;
class Program {
    static void Main() {
        var d = new Dictionary<string, int> { ["b"] = 2, ["a"] = 1 };
        d["a"] = 9;
        d.TryAdd("a", 100);
        bool ok = d.TryGetValue("z", out int z);
        var sd = new SortedDictionary<string, int>(d);
        Console.WriteLine(d.Count + " " + ok + " " + z + " " + string.Join(",", sd.Keys) + " " + sd["a"]);
    }
}`, o:["2 False 0 a,b 9","3 False 0 a,b 100","2 True 0 b,a 9","2 False 0 a,b 1"], a:0, e:"The indexer overwrites a → 9. TryAdd does not overwrite an existing key. TryGetValue for a missing key returns false and sets the out value to default (0). SortedDictionary orders keys a, b."},
{topic:"Collections", run:true, q:"What does this print?", code:`using System;
using System.Collections.Generic;
class Program {
    static void Main() {
        var st = new Stack<int>(new[] { 1, 2, 3 });
        var q = new Queue<int>(new[] { 1, 2, 3 });
        var hs = new HashSet<int> { 1, 2, 2, 3 };
        hs.IntersectWith(new[] { 2, 3, 4 });
        Console.WriteLine(st.Pop() + "" + q.Dequeue() + " " + hs.Count + " " + st.Peek());
    }
}`, o:["31 2 2","13 2 2","31 3 2","31 2 1"], a:0, e:"A stack built from {1, 2, 3} pushes in order, so Pop gives 3. A queue gives 1 first. The set {1, 2, 3} ∩ {2, 3, 4} = {2, 3}. After popping 3 the top is 2."},
{topic:"Collections", run:true, q:"What happens?", code:`using System;
using System.Collections.Generic;
class Program {
    static void Main() {
        var list = new List<int> { 1, 2, 3, 4 };
        try {
            foreach (var x in list) if (x % 2 == 0) list.Remove(x);
        } catch (InvalidOperationException) {
            Console.Write("IOE ");
        }
        list.RemoveAll(x => x % 2 == 0);
        Console.WriteLine(string.Join(",", list));
    }
}`, o:["IOE 1,3","1,3","IOE 1,2,3,4","1,2,3,4"], a:0, e:"Changing a List inside foreach throws InvalidOperationException (collection was modified) after the first removal of 2. RemoveAll then removes the remaining even number 4."},
{topic:"LINQ", run:true, q:"What is the output?", code:`using System;
using System.Linq;
class Program {
    static void Main() {
        var nums = new[] { 5, 3, 8, 1, 9, 2 };
        var q = nums.Where(n => n > 2).OrderByDescending(n => n).Select(n => n * 10).Take(2);
        nums[0] = 100;
        Console.WriteLine(string.Join(",", q) + " " + nums.Count(n => n % 2 == 1) + " " + nums.Aggregate((a, b) => a - b));
    }
}`, o:["1000,90 3 77","90,80 4 77","1000,90 3 -18","90,80 3 77"], a:0, e:"LINQ queries are deferred: they run when string.Join enumerates, after nums[0] became 100 → 1000, 90. Odd numbers now: 3, 1, 9 → 3. Aggregate: 100 − 3 − 8 − 1 − 9 − 2 = 77."},
{topic:"LINQ", run:true, q:"What does this print?", code:`using System;
using System.Linq;
class Program {
    static void Main() {
        var words = new[] { "apple", "avocado", "banana", "blueberry", "cherry" };
        var g = words.GroupBy(w => w[0]).Select(x => x.Key + ":" + x.Count());
        Console.WriteLine(string.Join(" ", g) + " " + words.Any(w => w.Length > 8) + " " + words.First(w => w.StartsWith("b")));
    }
}`, o:["a:2 b:2 c:1 True banana","a:2 b:2 c:1 False banana","a:2 b:2 c:1 True blueberry","a:5 True banana"], a:0, e:"GroupBy keeps first-seen key order: a (2), b (2), c (1). 'blueberry' has 9 letters → True. First matching 'b' word is banana."},
{topic:"Exception Handling", run:true, q:"What is the output?", code:`using System;
class Program {
    static int Test() {
        int x = 1;
        try { throw new ArgumentException("bad"); }
        catch (ArgumentException e) when (e.Message == "bad") { x = 2; return x; }
        catch (Exception) { x = 3; return x; }
        finally { x = 9; Console.Write("F "); }
    }
    static void Main() { Console.WriteLine(Test()); }
}`, o:["F 2","F 9","2 F","F 3"], a:0, e:"The exception filter matches, so x = 2 and that value is returned. finally runs before the method returns (prints F) but changing x does not change the value already being returned."},
{topic:"Exception Handling", run:true, q:"What does this print?", code:`using System;
class Res : IDisposable {
    string n; public Res(string n) { this.n = n; Console.Write("O" + n + " "); }
    public void Dispose() => Console.Write("D" + n + " ");
}
class Program {
    static void Main() {
        try {
            using (var a = new Res("1"))
            using (var b = new Res("2")) {
                throw new InvalidOperationException();
            }
        } catch (InvalidOperationException) { Console.Write("C"); }
    }
}`, o:["O1 O2 D2 D1 C","O1 O2 C D2 D1","O1 O2 D1 D2 C","O1 D1 O2 D2 C"], a:0, e:"using blocks dispose in reverse order (2 then 1) when the exception leaves them, before the outer catch runs."},
{topic:"Exception Handling", q:"Inside a catch block, what is the difference between <code>throw;</code> and <code>throw ex;</code>?", o:["throw; keeps the original stack trace; throw ex; resets it to the current line","They are identical","throw ex; keeps the stack trace; throw; loses it","throw; is only allowed in finally"], a:0, e:"Use throw; to re-throw while keeping the original stack trace. throw ex; makes it look like the exception started in the catch block."},
{topic:"Generics & Delegates", run:true, q:"What is printed?", code:`using System;
class Program {
    static T Max<T>(T a, T b) where T : IComparable<T> => a.CompareTo(b) >= 0 ? a : b;
    static void Main() {
        Func<int, int> twice = x => x * 2;
        Func<int, int> plus3 = x => x + 3;
        Action<string> log = s => Console.Write(s + "|");
        log += s => Console.Write(s.Length + "|");
        log("hey");
        Console.WriteLine(Max("pear", "peach") + " " + plus3(twice(4)) + " " + Max(2.5, 2));
    }
}`, o:["hey|3|pear 11 2.5","hey|pear 11 2.5","hey|3|peach 11 2.5","3|hey|pear 14 2.5"], a:0, e:"A multicast delegate calls both handlers in order. Strings compare alphabetically: 'pear' > 'peach' (r > c). plus3(twice(4)) = 11. Max(2.5, 2) uses double → 2.5."},
{topic:"Generics & Delegates", q:"Which declaration correctly restricts T to reference types that have a parameterless constructor?", o:["where T : class, new()","where T : new(), class","where T : struct, new()","where T : object"], a:0, e:"Constraints are ordered: primary constraint (class/struct) first, new() last. struct with new() is redundant and object is not allowed as a constraint."},
{topic:"Problem Solving", run:true, q:"What is the output?", code:`using System;
class Program {
    static int F(int n) => n < 10 ? n : F(Sum(n));
    static int Sum(int n) { int s = 0; while (n > 0) { s += n % 10; n /= 10; } return s; }
    static void Main() {
        Console.WriteLine(F(98765) + " " + (7 / 2) + " " + (7 / 2.0) + " " + (-7 % 3));
    }
}`, o:["8 3 3.5 -1","8 3.5 3.5 2","35 3 3.5 -1","8 3 3.5 2"], a:0, e:"Digit sum repeats: 98765 → 35 → 8. Integer division 7/2 = 3; with a double it is 3.5. In C# the remainder takes the sign of the dividend: −7 % 3 = −1."},
{topic:"Problem Solving", run:true, q:"What does this print?", code:`using System;
class Program {
    static void Main() {
        object o = 5;
        int i = (int)o;
        long l = i;
        double d = 0.1 + 0.2;
        decimal m = 0.1m + 0.2m;
        Console.WriteLine((d == 0.3) + " " + (m == 0.3m) + " " + (o is int) + " " + l.GetType().Name);
    }
}`, o:["False True True Int64","True True True Int64","False False True Int32","False True False Int64"], a:0, e:"double has binary rounding error, decimal stores base-10 values exactly. Boxing keeps the int type. l is declared long → System.Int64."},
{topic:"Async", q:"What does <code>await</code> do inside an <code>async</code> method?", o:["It pauses the method without blocking the thread until the awaited task completes, then continues","It creates a new thread for the method","It blocks the current thread until the task completes","It runs the task synchronously and ignores exceptions"], a:0, e:"await returns control to the caller while the task is running and resumes the method afterwards. Exceptions from the task are re-thrown at the await."}
];
