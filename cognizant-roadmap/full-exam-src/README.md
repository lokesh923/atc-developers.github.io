# Full Exam Simulator – source

`../../full-exam/index.html` is ONE self-contained file (about 4 MB) with every section inside it:
Communication → Quant → Games → Coding → SQL → Web UI (C1/C3) or Cloud MCQ (C2) → MCQ → GenAI MCQ, then a final scorecard.
It works when opened straight from disk (double-click), on any website and inside a Graphy iframe.
Only coding needs the internet (programs are compiled on wandbox.org).

- `shell.html` – the exam page (setup, cluster choice, section flow, scorecard).
- `bundle.py` – `python3 bundle.py <repo root> ../../full-exam/index.html` copies the built pages of all
  platforms into the shell as JSON blocks. Each section runs in an iframe via `srcdoc` with
  `window.__EXAMQS` (e.g. `?exam=1&lang=java`) so the platform starts in exam mode and reports its
  score back with `postMessage({type: "exam-section-done", ...})`.
- `e2e3.js` – full flow test opening the file from disk; `e2e5.js` – coding compile test from disk.

Re-run `bundle.py` after rebuilding any platform page.
