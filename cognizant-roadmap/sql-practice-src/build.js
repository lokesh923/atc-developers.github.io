// node build.js out.html
const fs = require('fs'), path = require('path'); const H = __dirname;
const {QUESTIONS} = require('./questions.js');
const rd = f => fs.readFileSync(path.join(H, f), 'utf8');
const safe = s => s.replace(/<\/script/gi, '<\\/script');
const data = QUESTIONS.map(q => Object.assign({}, q, {ref: Buffer.from(q.ref, 'utf8').toString('base64')}));
const parts = {
  '/*CM_CSS*/': rd('vendor/cm.css'), '/*CM_JS*/': safe(rd('vendor/cm_sql.js')), '/*SQLJS*/': safe(rd('vendor/sql-wasm.js')),
  '/*COMPAT*/': safe(rd('compat.js')), '/*SCHEMAS*/': safe(rd('schemas.js')),
  '/*WASM*/': fs.readFileSync(path.join(H, 'vendor/sql-wasm.wasm')).toString('base64'),
  '/*QDATA*/': safe(JSON.stringify(data))
};
let out = rd('app.html');
for (const [k, v] of Object.entries(parts)) { const i = out.indexOf(k); if (i < 0) throw new Error('missing ' + k); out = out.slice(0, i) + v + out.slice(i + k.length); }
fs.mkdirSync(path.dirname(path.resolve(process.argv[2])), {recursive: true});
fs.writeFileSync(process.argv[2], out); console.log(process.argv[2], Math.round(out.length / 1024), 'KB');
