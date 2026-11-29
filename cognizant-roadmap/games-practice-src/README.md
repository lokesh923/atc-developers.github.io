# Game-Based Practice Platform – source

Practice hub for the game-based round: Deductive (gap) Challenge, Switch Challenge, Grid Challenge,
Inductive Challenge and Motion Challenge. 9 minutes per game, adaptive levels, endless puzzles generated
in the browser (every puzzle has exactly one correct answer, checked by the generator).
"Play full section" runs Switch, Deductive, Motion and Inductive back to back. Built page: `../../games-practice/index.html`.

- `games.js` – puzzle generators and solvers (Latin-square uniqueness check, BFS for the fewest moves in Motion).
- `app.html` – hub + game screens. `python3 build.py ../../games-practice/index.html` builds the single file.
- `gtest.js` – node check of all generators; `e2e.js` – browser test (serve the built folder on port 8769).
- Direct link to one game: `?game=switch` (also gap, grid, inductive, motion).
