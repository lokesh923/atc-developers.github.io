/* Builds the page from the three files and runs test cases inside a hidden iframe. */
(function (root) {
  const esc = s => String(s).replace(/<\/script/gi, "<\\/script");
  const PRELUDE = (mode) => `<script>(function(){
  var P = window.parent, M = ${JSON.stringify(mode)};
  window.__alerts = []; window.__clip = null; window.__logs = [];
  function send(kind, args){ try { var s = Array.prototype.map.call(args, function(a){ try { return typeof a === "string" ? a : (a instanceof Error ? a.toString() : JSON.stringify(a)); } catch(e){ return String(a); } }).join(" "); window.__logs.push([kind, s]); if (M === "preview" && P && P.__feLog) P.__feLog(kind, s); } catch(e){} }
  ["log","info","warn","error"].forEach(function(k){ var o = console[k]; console[k] = function(){ send(k, arguments); try { o.apply(console, arguments); } catch(e){} }; });
  window.addEventListener("error", function(e){ send("error", [e.message + (e.lineno ? " (" + (/index\.js/.test(e.filename || "") ? "index.js" : "page") + " line " + e.lineno + ")" : "")]); });
  var ra = window.alert;
  window.alert = function(m){ window.__alerts.push(String(m)); send("alert", ["alert: " + m]); if (M === "preview") { try { ra.call(window, m); } catch(e){} } };
  window.confirm = function(){ return true; };
  try { var clip = { writeText: function(t){ window.__clip = String(t); send("info", ["Copied to clipboard: " + t]); return Promise.resolve(); }, readText: function(){ return Promise.resolve(window.__clip || ""); } };
    Object.defineProperty(navigator, "clipboard", { value: clip, configurable: true }); } catch(e){}
  document.execCommand = function(c){ if (c === "copy") { var s = document.getSelection ? String(document.getSelection()) : ""; var a = document.activeElement; if (a && "value" in a) s = a.value.substring(a.selectionStart || 0, a.selectionEnd || a.value.length) || a.value; window.__clip = s; } return true; };
})();<\/script>`;
  function buildDoc(files, mode) {
    let html = files.html || "";
    const style = "<style>\n" + (files.css || "") + "\n</style>";
    const script = "<script>" + esc(files.js || "") + "\n//# sourceURL=index.js\n<\/script>";
    let hasCss = false, hasJs = false;
    html = html.replace(/<link\b[^>]*href=["']?(?:\.\/)?index\.css["']?[^>]*>/i, () => { hasCss = true; return style; });
    html = html.replace(/<script\b[^>]*src=["']?(?:\.\/)?index\.js["']?[^>]*>\s*<\/script>/i, () => { hasJs = true; return script; });
    if (!hasCss) html = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, style + "</head>") : style + html;
    if (!hasJs) html = /<\/body>/i.test(html) ? html.replace(/<\/body>(?![\s\S]*<\/body>)/i, script + "</body>") : html + script;
    const pre = PRELUDE(mode);
    if (/<head[^>]*>/i.test(html)) html = html.replace(/<head[^>]*>/i, m => m + pre);
    else html = pre + html;
    return html;
  }
  function loadFrame(frame, doc) {
    return new Promise(res => {
      let done = false;
      const fin = () => { if (!done) { done = true; setTimeout(res, 60); } };
      frame.onload = fin;
      frame.srcdoc = doc;
      setTimeout(fin, 4000);
    });
  }
  function helpers(win) {
    const doc = win.document;
    const el = x => typeof x === "string" ? doc.querySelector(x) : x;
    const canvas = document.createElement("canvas").getContext("2d");
    let fake = null;
    const t = {
      win, doc,
      $: s => doc.querySelector(s), $$: s => Array.from(doc.querySelectorAll(s)),
      cs: (x, p) => { const e = el(x); if (!e) throw new Error("Element not found: " + x); return win.getComputedStyle(e).getPropertyValue(p).trim(); },
      rgb: hex => { canvas.fillStyle = "#000"; canvas.fillStyle = hex; const h = canvas.fillStyle; if (h[0] !== "#") return h; const n = parseInt(h.slice(1), 16); return "rgb(" + (n >> 16) + ", " + ((n >> 8) & 255) + ", " + (n & 255) + ")"; },
      click: x => { const e = el(x); if (!e) throw new Error("Element not found: " + x); e.click(); },
      setVal: (x, v) => { const e = el(x); if (!e) throw new Error("Element not found: " + x); e.value = v; ["input", "change", "keyup"].forEach(k => e.dispatchEvent(new win.Event(k, {bubbles: true}))); },
      submit: x => { const f = el(x); if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new win.Event("submit", {bubbles: true, cancelable: true})); },
      text: x => { const e = el(x); return e ? e.textContent.trim() : ""; },
      wait: ms => new Promise(r => setTimeout(r, ms)),
      withClass: (x, cls, prop, child) => {
        const e = el(x); const had = e.classList.contains(cls);
        const tgt = child ? doc.querySelector(child) : e;
        const olds = [e.style.transition, tgt.style.transition];
        e.style.transition = "none"; tgt.style.transition = "none";
        e.classList.add(cls); void tgt.offsetHeight;
        const v = win.getComputedStyle(tgt).getPropertyValue(prop).trim();
        if (!had) e.classList.remove(cls);
        e.style.transition = olds[0]; tgt.style.transition = olds[1];
        return v;
      },
      fastTimers: () => { fake = {now: 0, q: []}; win.setTimeout = (fn, ms) => { fake.q.push({at: fake.now + (ms || 0), fn}); return fake.q.length; }; },
      runTimers: ms => { fake.now += ms; fake.q.filter(x => x.at <= fake.now && !x.done).forEach(x => { x.done = true; x.fn(); }); },
      get alerts() { return win.__alerts || []; },
      get clipboard() { return win.__clip; }
    };
    return t;
  }
  async function runTests(files, tests, onProgress) {
    const host = document.createElement("div");
    host.style.cssText = "position:fixed;left:-12000px;top:0;width:900px;height:700px;overflow:hidden";
    document.body.appendChild(host);
    const results = [];
    try {
      for (let i = 0; i < tests.length; i++) {
        const [name, src] = tests[i];
        if (onProgress) onProgress(i, tests.length);
        const frame = document.createElement("iframe");
        frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-modals");
        frame.style.cssText = "width:900px;height:700px;border:0";
        host.appendChild(frame);
        await loadFrame(frame, buildDoc(files, "test"));
        try { frame.contentWindow.focus(); } catch (e) {}
        let ok = false, err = "";
        try {
          const fn = (0, eval)("(" + src + ")");
          const t = helpers(frame.contentWindow);
          ok = !!(await Promise.race([Promise.resolve().then(() => fn(t)), new Promise((_, rej) => setTimeout(() => rej(new Error("Timed out")), 5000))]));
        } catch (e) { ok = false; err = e.message || String(e); }
        const logs = (frame.contentWindow && frame.contentWindow.__logs || []).filter(l => l[0] === "error").map(l => l[1]);
        results.push({name, ok, err: err || (logs[0] || "")});
        frame.remove();
      }
    } finally { host.remove(); }
    return results;
  }
  function applySol(q) {
    const f = {html: q.html, css: q.css, js: q.js};
    q.sol.forEach(([k, a, b]) => { if (!f[k].includes(a)) throw new Error(q.key + ": patch not found in " + k + ": " + a.slice(0, 40)); f[k] = f[k].split(a).join(b); });
    return f;
  }
  root.FE = {buildDoc, runTests, applySol, loadFrame};
})(typeof window !== "undefined" ? window : globalThis);
