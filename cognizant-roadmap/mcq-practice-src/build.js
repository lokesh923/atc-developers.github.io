// node build.js <outRoot>  -> writes <outRoot>/mcq-<track>/index.html for every track
const fs = require('fs'), path = require('path'); const H = __dirname;
const FIGS = require('./figs.js');
const TRACKS = [
  {id: "java", name: "Java MCQ", accent: "#b4501f", bank: "bank_java.js", kick: "Cluster 1 · Java · MCQ section",
   hero: "Attend Cognizant Actual-Level Java MCQs", text: "Hard, exam-level Java MCQs covering the full Cluster 1 syllabus: tricky code-output questions, OOP, collections, streams and exception handling. Every code answer has been compiled and run.",
   section: "MCQ – Core Java (Skill Cluster 1)", types: "Code output, concept and image-based questions (class diagrams)"},
  {id: "python", name: "Python MCQ", accent: "#1f6f5c", bank: "bank_python.js", kick: "Cluster 2 · Python · MCQ section",
   hero: "Attend Cognizant Actual-Level Python MCQs", text: "Hard Python MCQs covering the Cluster 2 syllabus: syntax, data structures, functions, OOP, file handling, modules and exception handling. Every code answer has been run.",
   section: "MCQ – Python (Skill Cluster 2)", types: "Code output, concept and image-based (code image) questions"},
  {id: "csharp", name: "C# MCQ", accent: "#5b2c91", bank: "bank_csharp.js", kick: "Cluster 3 · C# · MCQ section",
   hero: "Attend Cognizant Actual-Level C# MCQs", text: "Hard C# MCQs covering the Cluster 3 syllabus: control flow, strings, arrays, date and time, OOP, collections, LINQ and exception handling. Code answers have been compiled and run.",
   section: "MCQ – C# (Skill Cluster 3)", types: "Code output and concept questions"},
  {id: "cloud", name: "Cloud MCQ", accent: "#0b6cc0", bank: "bank_cloud.js", kick: "Cluster 2 · Cloud Fundamentals · MCQ section",
   hero: "Attend Cognizant Actual-Level Cloud Fundamentals MCQs", text: "Scenario-based Cloud Fundamentals MCQs for Cluster 2: cloud computing basics, service models, deployment models, virtualization, cloud providers and basic cloud services.",
   section: "Cloud Fundamentals – MCQ (Skill Cluster 2)", types: "Scenario, concept and image-based questions (service-model stack, VM vs container, architecture)"},
  {id: "genai", name: "GenAI MCQ", accent: "#9c27b0", bank: "bank_genai.js", kick: "All clusters · Generative AI · MCQ",
   hero: "Attend Cognizant Actual-Level GenAI MCQs", text: "Generative AI MCQs: LLM basics, tokens and embeddings, transformers, prompt engineering, generation settings, RAG, fine-tuning, risks, agents and evaluation.",
   section: "Generative AI – MCQ", types: "Concept, scenario and image-based questions (embeddings, transformer, RAG pipeline)"}
];
const safe = s => s.replace(/<\/script/gi, '<\\/script');
const app = fs.readFileSync(path.join(H, 'app.html'), 'utf8');
const root = process.argv[2] || 'out';
for (const t of TRACKS) {
  const bank = require('./' + t.bank).map(q => { const c = Object.assign({}, q); delete c.run; delete c.cs9; delete c.verifyExp; return c; });
  bank.forEach((q, i) => { if (q.a < 0 || q.a >= q.o.length) throw new Error(t.id + ' bad answer ' + i); if (new Set(q.o).size !== q.o.length) throw new Error(t.id + ' duplicate options ' + i); if (q.fig && !FIGS[q.fig]) throw new Error('missing fig ' + q.fig); });
  const figs = {}; bank.forEach(q => { if (q.fig) figs[q.fig] = FIGS[q.fig]; });
  const track = {id: t.id, name: t.name, kick: t.kick, hero: t.hero, text: t.text, section: t.section, types: t.types, figs};
  let out = app.replace('/*TITLE*/', t.name + ' – Live Practice').replace('/*ACCENT*/', t.accent)
    .replace('/*TRACK*/', () => safe(JSON.stringify(track))).replace('/*BANK*/', () => safe(JSON.stringify(bank)));
  const dir = path.join(root, 'mcq-' + t.id); fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, 'index.html'), out);
  console.log(dir, Math.round(out.length / 1024) + ' KB', bank.length, 'questions', bank.filter(q => q.code || q.fig).length, 'code/image');
}
