/* Java MCQ bank (Cluster 1). run:true = the code is compiled and run at build time and its output must equal the correct option. */
module.exports = [
{topic:"Control Flow", run:true, q:"What is the output of the following program?", code:`public class Main {
    public static void main(String[] args) {
        int x = 5;
        switch (x) {
            case 4: System.out.print("A");
            case 5: System.out.print("B");
            case 6: System.out.print("C");
            default: System.out.print("D");
        }
    }
}`, o:["B","BCD","BC","Compilation error"], a:1, e:"There is no break, so execution falls through from case 5 into case 6 and default: BCD."},
{topic:"Control Flow", run:true, q:"What does this program print?", code:`public class Main {
    public static void main(String[] args) {
        int count = 0;
        outer:
        for (int i = 0; i < 4; i++) {
            for (int j = 0; j < 4; j++) {
                if (j == 2) continue outer;
                if (i == 3) break outer;
                count++;
            }
        }
        System.out.println(count);
    }
}`, o:["6","8","9","12"], a:0, e:"For i = 0, 1, 2 the inner loop counts j = 0 and 1, then 'continue outer' (2 each = 6). When i = 3 the loop breaks at once. Total 6."},
{topic:"Operators", run:true, q:"What is the output?", code:`public class Main {
    public static void main(String[] args) {
        int i = 5;
        i = i++ + ++i;
        System.out.println(i);
    }
}`, o:["10","11","12","13"], a:2, e:"i++ gives 5 (i becomes 6), then ++i makes i 7 and gives 7. 5 + 7 = 12 is assigned to i."},
{topic:"Operators", run:true, q:"What is printed?", code:`public class Main {
    public static void main(String[] args) {
        byte b = 10;
        b += 300;
        System.out.println(b);
    }
}`, o:["310","54","Compilation error","-202"], a:1, e:"Compound assignment includes an implicit cast: (byte)(10 + 300) = (byte)310 = 310 − 256 = 54."},
{topic:"String Handling", run:true, q:"What is the output?", code:`public class Main {
    public static void main(String[] args) {
        String a = "Java";
        String b = "Ja" + "va";
        String c = new String("Java");
        String d = c.intern();
        System.out.println((a == b) + " " + (a == c) + " " + (a == d));
    }
}`, o:["true false true","true true true","false false true","true false false"], a:0, e:"\"Ja\" + \"va\" is a compile-time constant, so b is the same pooled object as a. new String creates a new object (a == c is false). intern() returns the pooled instance (a == d is true)."},
{topic:"String Handling", run:true, q:"What does this print?", code:`public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("abcdef");
        sb.reverse().delete(1, 3).insert(0, "X").append(sb.length());
        System.out.println(sb);
    }
}`, o:["Xfcba4","Xfcba5","Xfedcba6","Xfdcba5"], a:1, e:"reverse → fedcba; delete(1, 3) removes indexes 1 and 2 ('ed') → fcba; insert X → Xfcba. The argument sb.length() is evaluated after the earlier calls in the chain, so it is 5 → Xfcba5."},
{topic:"String Handling", run:true, q:"What is the output?", code:`public class Main {
    public static void main(String[] args) {
        String s = "a,b,,c,,";
        System.out.println(s.split(",").length + " " + s.split(",", -1).length);
    }
}`, o:["4 6","6 6","4 4","3 6"], a:0, e:"split(\",\") removes trailing empty strings: [a, b, , c] → 4. With limit −1 trailing empties are kept: [a, b, , c, , ] → 6."},
{topic:"Arrays", run:true, q:"What is printed?", code:`import java.util.Arrays;
public class Main {
    public static void main(String[] args) {
        int[] a = {3, 1, 2};
        int[] b = a;
        b[0] = 9;
        int[] c = a.clone();
        c[1] = 7;
        System.out.println(Arrays.toString(a) + Arrays.toString(c));
    }
}`, o:["[9, 1, 2][9, 7, 2]","[3, 1, 2][9, 7, 2]","[9, 7, 2][9, 7, 2]","[9, 1, 2][3, 7, 2]"], a:0, e:"b refers to the same array as a, so a becomes [9, 1, 2]. clone() makes a separate copy, so changing c does not affect a."},
{topic:"Arrays", run:true, q:"What is the output?", code:`public class Main {
    public static void main(String[] args) {
        int[][] m = new int[3][];
        m[0] = new int[]{1};
        m[1] = new int[]{1, 2};
        System.out.println(m.length + " " + m[1].length + " " + (m[2] == null));
    }
}`, o:["3 2 true","3 2 false","2 2 true","Runtime exception"], a:0, e:"A jagged array: the outer array has 3 slots; m[2] was never assigned, so it is null."},
{topic:"Searching & Sorting", run:true, q:"What does this print?", code:`import java.util.Arrays;
public class Main {
    public static void main(String[] args) {
        int[] a = {10, 20, 30, 40};
        System.out.println(Arrays.binarySearch(a, 25));
    }
}`, o:["-1","-3","2","-2"], a:1, e:"Not found returns −(insertionPoint) − 1. 25 would be inserted at index 2, so −2 − 1 = −3."},
{topic:"Searching & Sorting", q:"Which statement about sorting in Java is correct?", o:["Arrays.sort(int[]) uses a stable merge sort","Arrays.sort(Object[]) and Collections.sort() use a stable TimSort","Collections.sort() works on any Collection, including Set","Arrays.sort() cannot accept a Comparator"], a:1, e:"Object arrays and lists use TimSort, which is stable. Primitive arrays use Dual-Pivot Quicksort (not stable, but stability does not matter for primitives). Collections.sort needs a List."},
{topic:"Date and Time", run:true, q:"What is printed?", code:`import java.time.LocalDate;
public class Main {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(2024, 1, 31);
        d.plusDays(1);
        LocalDate e = d.plusMonths(1);
        System.out.println(d + " " + e);
    }
}`, o:["2024-02-01 2024-03-01","2024-01-31 2024-02-29","2024-01-31 2024-03-02","2024-02-01 2024-02-29"], a:1, e:"LocalDate is immutable, so d.plusDays(1) alone changes nothing. plusMonths(1) on Jan 31 gives the last valid day of February 2024 (leap year): 2024-02-29."},
{topic:"OOP", run:true, q:"What is the output?", code:`class A {
    String name = "A";
    String get() { return name; }
}
class B extends A {
    String name = "B";
    String get() { return name; }
}
public class Main {
    public static void main(String[] args) {
        A obj = new B();
        System.out.println(obj.name + obj.get());
    }
}`, o:["AA","AB","BB","BA"], a:1, e:"Fields are not overridden: obj.name uses the reference type A → \"A\". Methods are overridden: get() runs B's version → \"B\"."},
{topic:"OOP", run:true, q:"What is printed when the program runs?", code:`class Parent {
    Parent() { show(); }
    void show() { System.out.print("P"); }
}
class Child extends Parent {
    int x = 5;
    Child() { System.out.print(x); }
    void show() { System.out.print(x); }
}
public class Main {
    public static void main(String[] args) { new Child(); }
}`, o:["P5","05","55","P0"], a:1, e:"Parent's constructor runs first and calls the overridden show() of Child. At that moment x has not been initialised yet, so it prints 0. Then Child's constructor prints 5 → 05."},
{topic:"OOP", run:true, q:"What does this print?", code:`public class Main {
    static int s = 1;
    int v = 1;
    static { s = s * 2; System.out.print("S" + s); }
    { v = v + s; System.out.print("I" + v); }
    Main() { System.out.print("C"); }
    public static void main(String[] args) {
        new Main(); new Main();
    }
}`, o:["S2I3CI3C","S2I3CS2I3C","I3CS2I3C","S2I2CI2C"], a:0, e:"The static block runs once when the class loads (S2). The instance block runs before the constructor for every object: v = 1 + 2 = 3 → I3C twice."},
{topic:"OOP", q:"Which of these is allowed in a Java interface (Java 9 and later)?", o:["Protected abstract methods","Private methods with a body","Instance fields that are not static","Constructors"], a:1, e:"Since Java 9 interfaces can have private (and private static) methods to share code between default methods. Fields are always public static final, and interfaces have no constructors."},
{topic:"OOP", fig:"javaUml", q:"Look at the class diagram. Which line of code will NOT compile?", o:["Shape s = new Circle();","Drawable d = new Circle();","Circle c = new Shape();","Object o = new Circle();"], a:2, e:"Shape is abstract (shown in italics), so it cannot be instantiated. Circle extends Shape and implements Drawable, so the other assignments are valid upcasts."},
{topic:"Collections", run:true, q:"What is the output?", code:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<Integer> list = new ArrayList<>(Arrays.asList(1, 2, 3, 4));
        list.remove(1);
        list.remove(Integer.valueOf(1));
        System.out.println(list);
    }
}`, o:["[3, 4]","[2, 3, 4]","[1, 3, 4]","[2, 4]"], a:0, e:"remove(1) removes the element at index 1 (the value 2) → [1, 3, 4]. remove(Integer.valueOf(1)) removes the object 1 → [3, 4]."},
{topic:"Collections", run:true, q:"What is printed?", code:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new TreeMap<>(Comparator.reverseOrder());
        m.put("b", 2); m.put("a", 1); m.put("c", 3); m.put("a", 9);
        System.out.println(m);
    }
}`, o:["{c=3, b=2, a=9}","{a=9, b=2, c=3}","{c=3, b=2, a=1}","{b=2, a=1, c=3, a=9}"], a:0, e:"TreeMap with reverseOrder sorts keys descending. Putting \"a\" again replaces its value with 9."},
{topic:"Collections", run:true, q:"What happens when this code runs?", code:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> l = new ArrayList<>(List.of("a", "b", "c"));
        try {
            for (String s : l) if (s.equals("a")) l.remove(s);
            System.out.println(l);
        } catch (ConcurrentModificationException e) {
            System.out.println("CME");
        }
    }
}`, o:["[b, c]","CME","[a, b, c]","[c]"], a:1, e:"Removing from an ArrayList while iterating it with a for-each loop makes the iterator throw ConcurrentModificationException on the next call to next(). Use Iterator.remove() or removeIf instead."},
{topic:"Collections", q:"Which collection keeps insertion order, allows null keys and gives O(1) average get/put?", o:["TreeMap","Hashtable","LinkedHashMap","ConcurrentHashMap"], a:2, e:"LinkedHashMap is a hash map with a linked list through its entries, so it preserves insertion order and allows one null key. TreeMap is O(log n) and sorted; Hashtable and ConcurrentHashMap reject null keys."},
{topic:"Collections", run:true, q:"What does this print?", code:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        Set<String> s = new HashSet<>();
        s.add(new String("x")); s.add("x"); s.add(null); s.add(null);
        Deque<Integer> dq = new ArrayDeque<>();
        dq.push(1); dq.offer(2); dq.push(3);
        System.out.println(s.size() + " " + dq.peekFirst() + dq.peekLast());
    }
}`, o:["2 32","4 31","3 12","2 13"], a:0, e:"Two equal Strings count once, null once → size 2. push adds at the front, offer at the back: [3, 1, 2] → first 3, last 2."},
{topic:"Functional Interfaces & Lambdas", run:true, q:"What is the output?", code:`import java.util.function.*;
public class Main {
    public static void main(String[] args) {
        Function<Integer, Integer> f = x -> x + 2;
        Function<Integer, Integer> g = x -> x * 3;
        System.out.println(f.andThen(g).apply(1) + " " + f.compose(g).apply(1));
    }
}`, o:["9 5","5 9","9 9","6 5"], a:0, e:"f.andThen(g) = g(f(1)) = (1 + 2) × 3 = 9. f.compose(g) = f(g(1)) = 3 + 2 = 5."},
{topic:"Functional Interfaces & Lambdas", q:"Which of these is NOT a functional interface?", o:["Runnable","Callable<V>","Iterator<T>","Predicate<T>"], a:2, e:"A functional interface has exactly one abstract method. Iterator has two (hasNext and next), so a lambda cannot implement it. Runnable (run), Callable (call) and Predicate (test) each have one."},
{topic:"Functional Interfaces & Lambdas", q:"Why does this lambda fail to compile?<br><code>int n = 0;<br>Runnable r = () -> n++;</code>", o:["Runnable cannot return a value","Local variables used inside a lambda must be effectively final","Lambdas cannot use variables of primitive type","n must be declared static"], a:1, e:"A lambda can only capture local variables that are final or effectively final. n++ modifies n, so it is not effectively final."},
{topic:"Method References", run:true, q:"What does this print?", code:`import java.util.*;
import java.util.function.*;
public class Main {
    public static void main(String[] args) {
        BiFunction<String, Integer, Character> f = String::charAt;
        Supplier<List<String>> s = ArrayList::new;
        List<String> l = s.get();
        l.add("hi");
        System.out.println(f.apply("lambda", 2) + "" + l.size());
    }
}`, o:["m1","a1","b1","m0"], a:0, e:"String::charAt as a BiFunction takes the string and the index: \"lambda\".charAt(2) = 'm'. ArrayList::new supplies a new list that then holds one element."},
{topic:"Optional", run:true, q:"What is the output?", code:`import java.util.Optional;
public class Main {
    static String fallback() { System.out.print("F"); return "x"; }
    public static void main(String[] args) {
        Optional<String> o = Optional.of("java");
        String a = o.orElse(fallback());
        String b = o.orElseGet(Main::fallback);
        System.out.println(a + b + Optional.empty().isPresent());
    }
}`, o:["Fjavajavafalse","javajavafalse","FFjavajavafalse","Fjavaxfalse"], a:0, e:"orElse always evaluates its argument, so fallback() runs once and prints F even though a value is present. orElseGet only calls the supplier when the Optional is empty."},
{topic:"Optional", q:"What happens with Optional.of(null)?", o:["It returns Optional.empty()","It throws NullPointerException","It returns an Optional holding null","Compilation error"], a:1, e:"Optional.of requires a non-null value and throws NullPointerException. Use Optional.ofNullable for values that may be null."},
{topic:"Streams", run:true, q:"What does this stream pipeline print?", code:`import java.util.stream.*;
public class Main {
    public static void main(String[] args) {
        Stream.of("one", "two", "three", "four")
              .filter(s -> { System.out.print(s.charAt(0)); return s.length() > 3; })
              .map(String::toUpperCase)
              .findFirst()
              .ifPresent(System.out::print);
    }
}`, o:["ottfTHREE","ottTHREE","THREE","ottfTHREEFOUR"], a:1, e:"Streams are lazy and process elements one at a time. one, two fail the filter; three passes and findFirst stops the stream. So o, t, t are printed, then THREE."},
{topic:"Streams", run:true, q:"What is printed?", code:`import java.util.*;
import java.util.stream.*;
public class Main {
    public static void main(String[] args) {
        Map<Boolean, Long> m = IntStream.rangeClosed(1, 10).boxed()
            .collect(Collectors.partitioningBy(i -> i % 3 == 0, Collectors.counting()));
        int sum = IntStream.of(1, 2, 3).map(i -> i * i).reduce(10, Integer::sum);
        System.out.println(m + " " + sum);
    }
}`, o:["{false=7, true=3} 24","{true=3, false=7} 14","{false=7, true=3} 14","{false=3, true=7} 24"], a:0, e:"Multiples of 3 in 1..10: 3, 6, 9 → 3 true, 7 false (partitioningBy prints false first). reduce with identity 10: 10 + 1 + 4 + 9 = 24."},
{topic:"Streams", q:"Which statement about parallel streams is TRUE?", o:["forEach on a parallel stream always keeps the source order","Parallel streams use the common ForkJoinPool by default","A parallel stream is always faster than a sequential one","Stateful lambdas are safe in parallel streams"], a:1, e:"Parallel streams run on ForkJoinPool.commonPool(). forEach does not keep order (use forEachOrdered), small or IO-bound tasks can be slower in parallel, and shared mutable state causes race conditions."},
{topic:"Exception Handling", run:true, q:"What is the output?", code:`public class Main {
    static int test() {
        int x = 1;
        try { return x; }
        finally { x = 5; }
    }
    static int test2() {
        try { throw new RuntimeException(); }
        finally { return 7; }
    }
    public static void main(String[] args) {
        System.out.println(test() + " " + test2());
    }
}`, o:["1 7","5 7","1 then an exception","5 then an exception"], a:0, e:"The return value 1 is saved before finally runs, so changing x has no effect. In test2 the return in finally discards the exception and returns 7."},
{topic:"Exception Handling", q:"Which catch order compiles?", o:["catch (Exception e) {} catch (IOException e) {}","catch (IOException e) {} catch (Exception e) {}","catch (IOException | Exception e) {}","catch (Throwable e) {} catch (Error e) {}"], a:1, e:"A subclass must be caught before its superclass, otherwise the later catch is unreachable. A multi-catch cannot list types that are subclasses of each other."},
{topic:"Exception Handling", run:true, q:"What does this print?", code:`class Res implements AutoCloseable {
    String n; Res(String n) { this.n = n; System.out.print("O" + n); }
    public void close() { System.out.print("C" + n); }
}
public class Main {
    public static void main(String[] args) {
        try (Res a = new Res("1"); Res b = new Res("2")) {
            System.out.print("T");
            throw new IllegalStateException();
        } catch (Exception e) {
            System.out.print("E");
        } finally {
            System.out.print("F");
        }
    }
}`, o:["O1O2TC2C1EF","O1O2TEC2C1F","O1O2TC1C2EF","O1O2TEFC2C1"], a:0, e:"try-with-resources closes resources in reverse order (2 then 1) before the catch block runs, then finally."},
{topic:"Generics", q:"Given <code>List&lt;? extends Number&gt; list = new ArrayList&lt;Integer&gt;();</code> which call compiles?", o:["list.add(5);","list.add(null);","list.add(Integer.valueOf(5));","list.add(5.0);"], a:1, e:"With an upper-bounded wildcard the exact element type is unknown, so only null can be added (PECS: producer extends)."},
{topic:"Problem Solving", run:true, q:"What does this recursive method print for n = 5?", code:`public class Main {
    static int f(int n) {
        if (n <= 1) return n;
        return f(n - 1) + f(n - 2) + 1;
    }
    public static void main(String[] args) { System.out.println(f(5)); }
}`, o:["5","12","9","15"], a:1, e:"f(0)=0, f(1)=1, f(2)=2, f(3)=4, f(4)=7, f(5)=7+4+1=12."},
{topic:"Problem Solving", run:true, q:"What is the output?", code:`public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2 == 0.3);
        System.out.println((int) 'A' + 1 + "B" + 'C' + 1);
    }
}`, o:["false\n66BC1","true\n66BC1","false\nAB C1","false\n66B68"], a:0, e:"0.1 + 0.2 is 0.30000000000000004 in binary floating point, so == is false. 'A' (65) + 1 = 66 is computed first, then string concatenation: 66 + \"B\" + 'C' + 1 = 66BC1."}
];
