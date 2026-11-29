# Full Exam Simulator – source

`../../full-exam/index.html` runs the whole Cognizant selection test in one flow:
Round 1 Communication → Round 2 Aptitude (Quant 30 Q / 30 min, Games 4 × 9 min) →
Round 3 Technical (cluster-wise: Coding 60 min, SQL 25 min, Web UI 20 min or Cloud MCQ 15 min, MCQ 15 min),
then one final scorecard (printable).

How it works: each section is the existing platform page loaded in an iframe with `?exam=1`
(e.g. `../coding-practice/index.html?exam=1&lang=java`). In exam mode a platform skips its own
landing page, starts its timed test at once and, when it finishes, sends
`{type: "exam-section-done", id, score, max, detail}` to the parent with postMessage.
Results are saved in localStorage, so the exam can be paused and continued.

Deploy: keep all platform folders side by side on the same domain:
`full-exam/`, `comm-practice/`, `quant-practice/`, `games-practice/`, `coding-practice/`, `sql-practice/`,
`web-practice/`, `mcq-java/`, `mcq-python/`, `mcq-csharp/`, `mcq-cloud/`.
Use `?base=https://site/path` if the platform folders live somewhere else.
The iframe allows microphone (Communication) — the Graphy iframe must also have `allow="microphone; autoplay"`.

`e2e.js`, `e2e2.js` – browser tests (serve the repository root on port 8790).
