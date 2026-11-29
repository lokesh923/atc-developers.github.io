# MCQ Practice Platforms – source

Five separate MCQ platforms built from one template: `mcq-java` (Cluster 1), `mcq-python` (Cluster 2),
`mcq-csharp` (Cluster 3), `mcq-cloud` (Cluster 2 Cloud Fundamentals) and `mcq-genai`.
Mock test = 10 random questions in 15 minutes (or 20 in 30), Practice = all questions with explanations.
Options are shuffled every attempt.

- `bank_*.js` – questions. `run: true` questions contain a full program whose output must equal the correct option.
- `verify.py` – `python3 verify.py bank_java.js java` (also `python`, `csharp`) compiles and runs every code
  question and compares the output (`cs9: true` marks two C# 9 questions that Mono cannot compile; checked by hand).
- `figs.js` – SVG / code-image figures for image-based questions.
- `app.html` + `build.js` – `node build.js ../..` writes `../../mcq-<track>/index.html` for all tracks.
- `e2e.js` – browser test (serve the output folder on port 8770).
