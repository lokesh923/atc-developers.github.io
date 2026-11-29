# Web UI (Front End Simulator) Practice Platform – source

Exam-style Front End Simulator practice: HTML / CSS / JavaScript tabs, live Result and Console,
automatic test cases. 43 questions (Set 1: 12, Set 2: 29, Latest: 2). Mock test = 1 question, 20 minutes.
Built page: `../../web-practice/index.html`. Everything runs in the browser; no server or API.

- `bank1.js`, `bank2.js`, `bank3.js` – questions: intro, objectives, constraints, starter files with TODOs,
  a reference patch (`sol`, never shipped in the page) and test cases (run inside the candidate's page).
- `runner.js` – joins the three files into one page (index.css / index.js links are inlined), captures
  console/alert/clipboard, and runs each test case in a fresh hidden iframe.
- `app.html` – page template. `node build.js ../../web-practice/index.html` builds the single file and renders
  the Output Preview images from the reference solutions (needs Playwright).
- `validate.js` + `harness.html` – checks that every reference solution passes all test cases and the
  starter code fails them. `e2e.js` – browser test of the built page (serve the built folder on port 8767).
- `vendor/` – CodeMirror 5.65.16 (MIT).
