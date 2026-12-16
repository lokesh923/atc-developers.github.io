// node render_pdf.js <in.html> <out.pdf>
// Renders the full-bleed cover (no margins, no footer) and the body (A4 with page numbers) separately,
// then merges them with pypdf.
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
(async () => {
  const [inp, out] = process.argv.slice(2);
  const tmpCover = out.replace(/\.pdf$/, '.cover.tmp.pdf');
  const tmpBody = out.replace(/\.pdf$/, '.body.tmp.pdf');
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.resolve(inp), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const hide = await p.addStyleTag({ content: '#doc{display:none!important}' });
  await p.pdf({ path: tmpCover, format: 'A4', printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 }, pageRanges: '1' });
  await hide.evaluate(n => n.remove());
  await p.addStyleTag({ content: '#cover{display:none!important}' });
  await p.pdf({
    path: tmpBody, format: 'A4', printBackground: true, displayHeaderFooter: true,
    margin: { top: '14mm', bottom: '15mm', left: '0mm', right: '0mm' },
    headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-family:Arial,sans-serif;font-size:7.5px;color:#7a7e98;padding:0 15mm;display:flex;justify-content:space-between;">
      <span>${process.argv[4] || 'Accenture ASE &amp; Advanced ASE · Technical + HR Interview · Zero to Hero Guide'}</span>
      <span>Page <span class="pageNumber"></span></span></div>`,
  });
  await b.close();
  execFileSync('python3', ['-c', `
import sys
from pypdf import PdfWriter
w = PdfWriter()
for f in sys.argv[1:3]:
    w.append(f)
w.write(sys.argv[3])
print("pages", len(w.pages))
`, tmpCover, tmpBody, out], { stdio: 'inherit' });
  require('fs').unlinkSync(tmpCover); require('fs').unlinkSync(tmpBody);
  console.log('wrote', out);
})();
