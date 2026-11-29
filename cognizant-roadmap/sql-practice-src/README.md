# SQL Practice Platform – source

Exam-style live SQL practice (MySQL 8.0 syntax) with 83 previous-year questions (Set 1: 40, Set 2: 43).
Queries run fully inside the browser (SQLite compiled to WebAssembly via sql.js, with a MySQL
compatibility layer), so no server or API key is needed. Built page: `../../sql-practice/index.html`.

- `schemas.js` – 13 practice databases (hospital, shop, ride booking, music, TV, …). Data is generated
  from a seed: seed 1 = sample data the candidate sees, seeds 2 and 3 = hidden test data.
- `questions.js` – question text, required columns, reference query (MySQL syntax) and required ORDER BY.
- `compat.js` – MySQL functions (CONCAT, YEAR, MONTHNAME, DATE_FORMAT, DATEDIFF, LEFT, RIGHT,
  SUBSTRING_INDEX, IF, …), backticks, "double quoted" strings and decimal `/` division.
- `app.html` – page template. `node build.js ../../sql-practice/index.html` builds the single file.
- `check.js` – runs every reference query on all 3 datasets. `e2e.js` – browser test.
- `vendor/` – sql.js 1.10.3 (MIT) and CodeMirror 5.65.16 (MIT).

Grading: the result must have the same number of columns and the same rows (numbers compared to
2 decimals); when the question asks for an order, the row order is checked too. Column headings are
shown as a tip but do not fail the test.
