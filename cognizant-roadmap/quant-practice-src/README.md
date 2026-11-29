# Quant Practice Platform – source

Exam-style quantitative aptitude test: 30 questions, 30 minutes, 1 mark each, all questions on one page
with a question navigator. 69 questions: the latest actual paper (30, in exam order), Set 1 (26) and Set 2 (13).
Charts, graphs and tables are drawn in the page (SVG/HTML). Built page: `../../quant-practice/index.html`.

- `bank.js` – questions, options, correct option (`a`), step-by-step solution (`e`) and notes.
- `app.html` – page template. `python3 build.py ../../quant-practice/index.html` builds the single file.
- `e2e.js` – browser test (serve the built folder on port 8768).

Tests offered: Paper 1 (latest actual paper), Paper 2 (earlier papers), Random Mock (30 random, at least
3 chart questions), Practice (all questions, check each answer with its solution).
