# Graphy mock tests (Word import format)

Quantitative Aptitude mock tests for Cognizant GenC / GenC Pro / GenC Next, in Graphy's
`{QUESTION BEGINS} … {QUESTION ENDS}` Word import format. Each test has 30 single-correct questions
(1 mark each, no negative marking) and an explanation for every question. After importing a file,
set the test duration to **30 minutes** in Graphy.

| File | Image-based questions |
|---|---|
| `Cognizant_Quant_Mock_Test_1_Graphy.docx` | 6: pie, grouped bar, line, table, right-triangle figure, 3-set Venn |
| `Cognizant_Quant_Mock_Test_2_Graphy.docx` | 8: doughnut, stacked bar, histogram, distance–time graph, ladder figure, square-in-circle, number grid, open tank |
| `Cognizant_Quant_Mock_Test_3_Graphy.docx` | 8: radar, horizontal bar, bar + line combo, two pies, trapezium, similar triangles, angle of elevation, street-grid routes |
| `Cognizant_Quant_Mock_Test_4_Graphy.docx` | 8: area chart, multi-line + table, missing-data table, profit/loss columns, sector, park roads, frustum bucket, painted cube |
| `Cognizant_Quant_Mock_Test_5_Graphy.docx` | 8: 100% stacked bar, scatter, pie in degrees, heat map, coordinate grid, pentagon angles, window figure, road map |
| `Cognizant_Quant_Mock_Test_6_Graphy.docx` | 8: bubble, cumulative frequency, waterfall, pictograph, parallel chords, counting triangles, speed–time graph, ratio graph |

No question or question format is repeated across the six sets: every question in mocks 2–6 carries a
unique format id (`fmt`), and `Mock.finish()` refuses to build a set with a repeated one.

`Mock_Test_N_answer_key.txt` lists the correct option of each question (for the course owner only).

Sources are in `src/`: `mock1.py`, and `common.py` + `mock2.py` … `mock6.py`. Every answer is computed
and checked with `assert` before the Word file is written; correct options are spread evenly over A–D.
Build with `python3 src/mockN.py <out_dir>` (needs matplotlib and python-docx).

## Game-based mock tests

`Cognizant_Games_Mock_Test_1_Graphy.docx` – Game Based Aptitude Mock Test 1: 30 image-based questions, 5 from each game,
in increasing difficulty: Switch (find the operator code, last one with two operators), Gap (complete a 4×4 / 5×5 symbol
grid), Motion (fewest moves to get the ball to the hole), Grid (symmetry: vertical, horizontal, not-symmetric, both axes,
180° rotation), Inductive (odd one out by shape, colour, fill, count parity, shapes-equal-sides), Digit (fill the
equation with different digits 1–9). Set the duration to 30 minutes in Graphy. `Games_Mock_Test_1_answer_key.txt` has
the key. `src/games1.py` builds it; every answer comes from a solver (BFS for Motion, backtracking for Gap, brute force for
Digit) and is asserted to be the only correct option.
