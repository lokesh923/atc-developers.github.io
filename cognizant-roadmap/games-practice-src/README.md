# Game Arena – game-based practice (source)

Own design ("Game Arena"): Symbol Switch (switch-type), Grid Gap (gap-type), Ball Path (motion-type),
Rule Finder (inductive) and Line Logic (grid-type). 9 minutes per game.
Every correct answer = next level (Level 1, 2, 3, ...); a wrong answer keeps the level with a new puzzle.
Built page: `../../games-practice/index.html`.

Difficulty by level:
- Symbol Switch: 4 → 7 symbols, chains of 1–3 code boxes, three patterns (find the code / output / input);
  no lazy codes (1234, 4321, codes that leave symbols in place) and no repeated codes in a session.
- Grid Gap: 4×4 → 6×6 Latin-square grids with more hidden cells; one answer guaranteed by a solver.
- Ball Path: 5×5 → 7×7 boards; the target is the true minimum found by BFS.
- Rule Finder: "find the one that fits" and "odd one out" patterns; rules get more complex.
- Line Logic: 3×3 → 5×5 dot grids, chains like A + B − C.

Sound: generated live with the Web Audio API (no audio files, no copyright): ambient background music,
click, move, correct, wrong, level-up and last-10-seconds tick, with Music / Sounds toggles.

- `games.js` – generators and solvers; `gtest.js` checks them in node.
- `app.html` – UI. `python3 build.py ../../games-practice/index.html` builds the single file.
- `e2e.js`, `sndtest.js` – browser tests (serve the built folder on port 8769).
- Direct link to one game: `?game=switch` (also gap, grid, inductive, motion).
