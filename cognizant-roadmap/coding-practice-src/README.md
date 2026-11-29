# Coding Practice Platform – source

Live exam-style coding practice (Java, Python 3, C#) with 103 previous-year questions
(Set 1: 49, Set 2: 53, Latest: 1). Each question has 8 graded test cases
(Basic 1-4, Necessary 1-2, Corner 1-2). The built page is `../../coding-practice/index.html`.

## Files
- `app.html` – page template (UI, code templates, driver generators, engines).
- `ref.py` – Python reference solution, signature and test generator for every question,
  plus the completed statements of questions that were partial in the photos.
  `python3 ref.py <set1 coding.jsonl> <set2 coding.jsonl> questions.json`
- `questions.json` – generated question bank with expected outputs.
- `build.py` – `python3 build.py ../../coding-practice/index.html` (inlines CodeMirror + questions).
- `codemirror/` – CodeMirror 5.65.16 (MIT) used by the editor.
- `mock.py`, `gensol2.py`, `bulk2.js`, `real.js`, `e2e3.js` – tests: a Wandbox-compatible mock server
  (local javac / mcs / python3), full-program Python solutions for all 103 questions (`bulk2.js`, pass a
  Wandbox URL to run on the real compiler), Java/C#/Python edge cases on the real compiler (`real.js`)
  and a browser test of the UI (`e2e3.js`).

## How code runs
Candidates write a complete program (read STDIN, print STDOUT); there is no fixed function.
All three languages run on Wandbox (`https://wandbox.org/api/compile.json`, free, no key):
OpenJDK 22, Mono 6.12 (C#) and CPython 3.12. The page sends one request per run: a small harness
around the candidate's program runs it once per test case with that test's input, with a 3-second
limit per test case. Java classes are reloaded for every test case, so static fields start fresh.
