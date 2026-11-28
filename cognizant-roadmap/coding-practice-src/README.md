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
- `mock.py`, `gensol.py`, `bulk.js`, `e2e.js` – local tests: a Wandbox-compatible mock server
  using local javac / mcs / python3, a check that all 103 questions pass with the reference
  solutions, and a browser test of the full UI.

## How code runs
- Python: Pyodide in a Web Worker (in the browser, loaded from cdn.jsdelivr.net), falls back to Wandbox.
- Java / C#: Wandbox (`https://wandbox.org/api/compile.json`, free, no key).
- Optional Judge0: open ⚙ in the page, or add `?engine=judge0&j0url=...&j0key=...` to the iframe URL.
