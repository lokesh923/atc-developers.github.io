# Graphy mock tests (Word import format)

`Cognizant_Quant_Mock_Test_1_Graphy.docx` – Quant Mock Test 1: 30 new single-correct questions in Graphy's
`{QUESTION BEGINS} … {QUESTION ENDS}` format, 6 of them image-based (pie chart, bar graph, line graph,
table, geometry figure, Venn diagram). 1 mark each, 0 negative marks, explanation for every question.
After importing, set the test duration to 30 minutes in Graphy.

`src/mock1.py` builds the file; every answer is computed and checked with `assert` before the file is written.
`Mock_Test_1_answer_key.txt` lists the correct option of each question.
