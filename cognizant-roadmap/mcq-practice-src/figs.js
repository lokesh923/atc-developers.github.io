/* SVG figures for image-based questions. */
module.exports = {
csSealed: `<pre class="code">abstract class Shape {
    public abstract double Area();
}
sealed class Circle : Shape {
    public double R = 1;
    public override double Area() => 3.14 * R * R;
}
class Ring : Circle {
    public override double Area() => base.Area() - 1;
}</pre>`,
javaUml: `<svg viewBox="0 0 460 250" width="460" font-family="Arial" font-size="13">
<rect x="150" y="10" width="160" height="62" fill="#fff" stroke="#333"/><text x="230" y="30" text-anchor="middle" font-style="italic" font-weight="700">Shape</text><text x="230" y="44" text-anchor="middle" font-size="10">«abstract»</text><line x1="150" y1="50" x2="310" y2="50" stroke="#333"/><text x="158" y="65" font-style="italic" font-size="12">+ area(): double</text>
<rect x="10" y="10" width="110" height="50" fill="#fff" stroke="#333"/><text x="65" y="28" text-anchor="middle" font-size="10">«interface»</text><text x="65" y="46" text-anchor="middle" font-weight="700">Drawable</text>
<rect x="150" y="170" width="160" height="62" fill="#fff" stroke="#333"/><text x="230" y="190" text-anchor="middle" font-weight="700">Circle</text><line x1="150" y1="198" x2="310" y2="198" stroke="#333"/><text x="158" y="214" font-size="12">+ area(): double</text><text x="158" y="228" font-size="12">+ draw(): void</text>
<line x1="230" y1="170" x2="230" y2="86" stroke="#333"/><polygon points="230,72 222,88 238,88" fill="#fff" stroke="#333"/>
<line x1="190" y1="170" x2="75" y2="74" stroke="#333" stroke-dasharray="5 4"/><polygon points="65,60 72,78 82,70" fill="#fff" stroke="#333"/>
<text x="330" y="120" font-size="11" fill="#555">─▷ extends</text><text x="330" y="138" font-size="11" fill="#555">- -▷ implements</text><text x="330" y="156" font-size="11" fill="#555">italic = abstract</text></svg>`,
pyAbc: `<pre class="code">from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def __init__(self, s):
        self.s = s
    def perimeter(self):
        return 4 * self.s

print(Square(3).area())</pre>`,
stack: (() => {
  const layers = ["Applications", "Data", "Runtime", "Middleware", "O/S", "Virtualization", "Servers", "Storage", "Networking"];
  const cols = [["On-premises", 9], ["X", 5], ["PaaS", 2], ["SaaS", 0]];
  let s = `<svg viewBox="0 0 520 340" width="520" font-family="Arial" font-size="11.5">`;
  cols.forEach(([t, cust], c) => {
    const x = 10 + c * 128; s += `<text x="${x + 58}" y="18" text-anchor="middle" font-weight="700" font-size="13">${t}</text>`;
    layers.forEach((l, r) => { const y = 28 + r * 33; const sh = r < cust; s += `<rect x="${x}" y="${y}" width="116" height="29" rx="3" fill="${sh ? "#2f6fdb" : "#e7ebf2"}" stroke="#aab"/><text x="${x + 58}" y="${y + 19}" text-anchor="middle" fill="${sh ? "#fff" : "#333"}">${l}</text>`; });
  });
  return s + `<rect x="150" y="327" width="12" height="10" fill="#2f6fdb"/><text x="166" y="336">Managed by customer</text><rect x="300" y="327" width="12" height="10" fill="#e7ebf2" stroke="#aab"/><text x="316" y="336">Managed by provider</text></svg>`;
})(),
vmcont: (() => {
  const box = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="${f}" stroke="#889"/><text x="${x + w / 2}" y="${y + 17}" text-anchor="middle">${t}</text>`;
  let s = `<svg viewBox="0 0 520 230" width="520" font-family="Arial" font-size="11.5"><text x="125" y="16" text-anchor="middle" font-weight="700" font-size="13">Stack 1</text><text x="395" y="16" text-anchor="middle" font-weight="700" font-size="13">Stack 2</text>`;
  [10, 92, 174].forEach(x => { s += box(x, 26, 76, "App", "#ffe0b2") + box(x, 56, 76, "Bins/Libs", "#fff3e0") + box(x, 86, 76, "Guest OS", "#ffccbc"); });
  s += box(10, 120, 240, "Hypervisor", "#d1c4e9") + box(10, 152, 240, "Host OS / Hardware", "#cfd8dc");
  [280, 362, 444].forEach(x => { s += box(x, 56, 76, "App", "#ffe0b2") + box(x, 86, 76, "Bins/Libs", "#fff3e0"); });
  s += box(280, 120, 240, "Container runtime", "#c8e6c9") + box(280, 152, 240, "Host OS (shared kernel) / Hardware", "#cfd8dc");
  return s + `</svg>`;
})(),
lbArch: `<svg viewBox="0 0 520 210" width="520" font-family="Arial" font-size="12">
<text x="40" y="110" text-anchor="middle" font-size="26">👥</text><text x="40" y="135" text-anchor="middle">Users</text>
<line x1="70" y1="102" x2="150" y2="102" stroke="#333" marker-end="url(#ar)"/>
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<rect x="152" y="80" width="70" height="44" rx="6" fill="#fff3cd" stroke="#c9a227"/><text x="187" y="107" text-anchor="middle" font-weight="700" font-size="16">Y</text>
<rect x="268" y="14" width="140" height="84" rx="6" fill="none" stroke="#7a9cc6" stroke-dasharray="5 4"/><text x="338" y="30" text-anchor="middle" fill="#4a6fa0">Zone A</text>
<rect x="268" y="110" width="140" height="84" rx="6" fill="none" stroke="#7a9cc6" stroke-dasharray="5 4"/><text x="338" y="126" text-anchor="middle" fill="#4a6fa0">Zone B</text>
<rect x="290" y="40" width="96" height="44" rx="4" fill="#e3f2fd" stroke="#5c8bc4"/><text x="338" y="67" text-anchor="middle">Web server 1</text>
<rect x="290" y="136" width="96" height="44" rx="4" fill="#e3f2fd" stroke="#5c8bc4"/><text x="338" y="163" text-anchor="middle">Web server 2</text>
<line x1="222" y1="95" x2="288" y2="64" stroke="#333" marker-end="url(#ar)"/><line x1="222" y1="110" x2="288" y2="156" stroke="#333" marker-end="url(#ar)"/>
<rect x="436" y="80" width="76" height="44" rx="4" fill="#e8f5e9" stroke="#5a9e62"/><text x="474" y="106" text-anchor="middle">Database</text>
<line x1="386" y1="62" x2="436" y2="96" stroke="#333"/><line x1="386" y1="158" x2="436" y2="110" stroke="#333"/></svg>`,
cosine: `<svg viewBox="0 0 300 230" width="300" font-family="Arial" font-size="13">
<defs><marker id="av" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#2f6fdb"/></marker></defs>
<line x1="30" y1="200" x2="290" y2="200" stroke="#999"/><line x1="30" y1="200" x2="30" y2="10" stroke="#999"/>
<line x1="30" y1="200" x2="250" y2="90" stroke="#2f6fdb" stroke-width="2.5" marker-end="url(#av)"/><text x="256" y="88">A</text>
<line x1="30" y1="200" x2="130" y2="145" stroke="#2f6fdb" stroke-width="2.5" marker-end="url(#av)"/><text x="134" y="140">B</text>
<line x1="30" y1="200" x2="70" y2="30" stroke="#2f6fdb" stroke-width="2.5" marker-end="url(#av)"/><text x="74" y="28">C</text>
<text x="160" y="220" font-size="11" fill="#666">B is shorter, but points almost the same way as A</text></svg>`,
transformer: (() => {
  const items = [["Input tokens", "#eceff1"], ["Token embedding + positional encoding", "#e3f2fd"], ["Masked multi-head self-attention", "#fff3e0"], ["Add & Norm", "#f3e5f5"], ["Feed-forward network", "#fff3e0"], ["Add & Norm", "#f3e5f5"], ["X", "#fff9c4"], ["Softmax → next-token probabilities", "#e8f5e9"]];
  let s = `<svg viewBox="0 0 360 330" width="360" font-family="Arial" font-size="12"><defs><marker id="at" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto"><path d="M0,0 L8,0 L4,8 z" fill="#555"/></marker></defs>`;
  items.forEach(([t, f], i) => { const y = 8 + i * 40; s += `<rect x="40" y="${y}" width="280" height="28" rx="5" fill="${f}" stroke="#999"/><text x="180" y="${y + 19}" text-anchor="middle" ${t === "X" ? 'font-weight="700" font-size="16"' : ""}>${t}</text>`; if (i) s += `<line x1="180" y1="${y - 12}" x2="180" y2="${y - 2}" stroke="#555" marker-end="url(#at)"/>`; });
  return s + `<rect x="28" y="84" width="304" height="160" rx="8" fill="none" stroke="#999" stroke-dasharray="5 4"/><text x="336" y="170" font-size="11" fill="#666">× N</text></svg>`;
})(),
rag: (() => {
  const steps = [["1", "User question"], ["2", "Embed the question"], ["3", "?"], ["4", "Add chunks to the prompt"], ["5", "LLM generates the answer"]];
  let s = `<svg viewBox="0 0 560 190" width="560" font-family="Arial" font-size="12"><defs><marker id="rg" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#555"/></marker></defs>`;
  steps.forEach(([n, t], i) => { const x = 6 + i * 110; s += `<rect x="${x}" y="20" width="98" height="58" rx="8" fill="${n === "3" ? "#fff9c4" : "#e3f2fd"}" stroke="#7a9cc6"/><circle cx="${x + 14}" cy="34" r="10" fill="#2f6fdb"/><text x="${x + 14}" y="38" text-anchor="middle" fill="#fff" font-weight="700">${n}</text><foreignObject x="${x + 4}" y="44" width="90" height="34"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11.5px Arial;text-align:center;line-height:1.2">${t}</div></foreignObject>`; if (i) s += `<line x1="${x - 12}" y1="49" x2="${x - 2}" y2="49" stroke="#555" marker-end="url(#rg)"/>`; });
  s += `<rect x="190" y="118" width="180" height="56" rx="8" fill="#e8f5e9" stroke="#5a9e62"/><text x="280" y="140" text-anchor="middle" font-weight="700">Vector database</text><text x="280" y="158" text-anchor="middle" font-size="11">document chunks + embeddings</text>`;
  return s + `<line x1="280" y1="80" x2="280" y2="116" stroke="#555" stroke-dasharray="4 3" marker-end="url(#rg)"/></svg>`;
})()
};
