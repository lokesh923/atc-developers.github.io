/* MySQL 8 compatibility layer on top of SQLite (sql.js). Shared by the page and the node tests. */
(function (root) {
  const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const isNull = x => x === null || x === undefined;
  function pd(v) {
    if (isNull(v)) return null;
    const m = String(v).match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) return {y:+m[1], mo:+m[2], d:+m[3], h:+(m[4]||0), mi:+(m[5]||0), s:+(m[6]||0), hasDate:true};
    const t = String(v).match(/^(\d{1,3}):(\d{2})(?::(\d{2}))?/);
    if (t) return {y:0, mo:0, d:0, h:+t[1], mi:+t[2], s:+(t[3]||0), hasDate:false};
    return null;
  }
  const p2 = n => String(n).padStart(2, "0");
  function days(v) { const p = pd(v); if (!p || !p.hasDate) return null; return Date.UTC(p.y, p.mo - 1, p.d) / 86400000; }
  function wd(p) { return new Date(Date.UTC(p.y, p.mo - 1, p.d)).getUTCDay(); }
  function dateFormat(v, f) {
    const p = pd(v); if (!p || isNull(f)) return null;
    return String(f).replace(/%([a-zA-Z%])/g, (_, c) => ({
      Y: p.y, y: p2(p.y % 100), m: p2(p.mo), c: p.mo, d: p2(p.d), e: p.d, M: MONTHS[p.mo - 1], b: (MONTHS[p.mo - 1] || "").slice(0, 3),
      H: p2(p.h), k: p.h, h: p2(p.h % 12 || 12), I: p2(p.h % 12 || 12), l: p.h % 12 || 12, i: p2(p.mi), s: p2(p.s), S: p2(p.s), p: p.h < 12 ? "AM" : "PM",
      W: p.hasDate ? DAYS[wd(p)] : "", a: p.hasDate ? DAYS[wd(p)].slice(0, 3) : "", T: p2(p.h) + ":" + p2(p.mi) + ":" + p2(p.s), "%": "%"
    }[c] ?? c));
  }
  const F = {
    CONCAT: (...a) => a.some(isNull) ? null : a.map(x => typeof x === "number" ? fmtNum(x) : x).join(""),
    CONCAT_WS: (s, ...a) => isNull(s) ? null : a.filter(x => !isNull(x)).join(s),
    YEAR: v => { const p = pd(v); return p && p.hasDate ? p.y : null; },
    MONTH: v => { const p = pd(v); return p && p.hasDate ? p.mo : null; },
    DAY: v => { const p = pd(v); return p && p.hasDate ? p.d : null; },
    DAYOFMONTH: v => { const p = pd(v); return p && p.hasDate ? p.d : null; },
    HOUR: v => { const p = pd(v); return p ? p.h : null; },
    MINUTE: v => { const p = pd(v); return p ? p.mi : null; },
    SECOND: v => { const p = pd(v); return p ? p.s : null; },
    MONTHNAME: v => { const p = pd(v); return p && p.hasDate ? MONTHS[p.mo - 1] : null; },
    DAYNAME: v => { const p = pd(v); return p && p.hasDate ? DAYS[wd(p)] : null; },
    DAYOFWEEK: v => { const p = pd(v); return p && p.hasDate ? wd(p) + 1 : null; },
    QUARTER: v => { const p = pd(v); return p && p.hasDate ? Math.ceil(p.mo / 3) : null; },
    DATE_FORMAT: dateFormat,
    DATEDIFF: (a, b) => { const x = days(a), y = days(b); return x === null || y === null ? null : x - y; },
    TIMESTAMPDIFF: null,
    CURDATE: () => new Date().toISOString().slice(0, 10),
    NOW: () => new Date().toISOString().slice(0, 19).replace("T", " "),
    LEFT: (s, n) => isNull(s) || isNull(n) ? null : String(s).slice(0, Math.max(0, n)),
    RIGHT: (s, n) => isNull(s) || isNull(n) ? null : (n <= 0 ? "" : String(s).slice(-n)),
    LOCATE: (sub, s, pos) => isNull(sub) || isNull(s) ? null : String(s).toLowerCase().indexOf(String(sub).toLowerCase(), (pos || 1) - 1) + 1,
    POSITION: null,
    SUBSTRING_INDEX: (s, d, n) => {
      if (isNull(s) || isNull(d) || isNull(n)) return null; s = String(s); d = String(d); if (!d || n === 0) return "";
      const parts = s.split(d); return n > 0 ? parts.slice(0, n).join(d) : parts.slice(n).join(d);
    },
    LCASE: s => isNull(s) ? null : String(s).toLowerCase(),
    UCASE: s => isNull(s) ? null : String(s).toUpperCase(),
    CHAR_LENGTH: s => isNull(s) ? null : [...String(s)].length,
    CHARACTER_LENGTH: s => isNull(s) ? null : [...String(s)].length,
    REVERSE: s => isNull(s) ? null : [...String(s)].reverse().join(""),
    LPAD: (s, n, p) => isNull(s) ? null : (String(s).length >= n ? String(s).slice(0, n) : String(s).padStart(n, p)),
    RPAD: (s, n, p) => isNull(s) ? null : (String(s).length >= n ? String(s).slice(0, n) : String(s).padEnd(n, p)),
    REPEAT: (s, n) => isNull(s) ? null : String(s).repeat(Math.max(0, n)),
    SPACE: n => " ".repeat(Math.max(0, n)),
    TRUNCATE: (x, d) => isNull(x) ? null : Math.trunc(x * 10 ** d) / 10 ** d,
    FLOOR: x => isNull(x) ? null : Math.floor(x),
    CEIL: x => isNull(x) ? null : Math.ceil(x),
    CEILING: x => isNull(x) ? null : Math.ceil(x),
    MOD: (a, b) => isNull(a) || isNull(b) || b == 0 ? null : a % b,
    POW: (a, b) => isNull(a) || isNull(b) ? null : a ** b,
    POWER: (a, b) => isNull(a) || isNull(b) ? null : a ** b,
    SQRT: x => isNull(x) || x < 0 ? null : Math.sqrt(x),
    GREATEST: (...a) => a.some(isNull) ? null : a.reduce((m, x) => x > m ? x : m),
    LEAST: (...a) => a.some(isNull) ? null : a.reduce((m, x) => x < m ? x : m),
    IF: (c, a, b) => (c && c !== "0") ? a : b,
    REGEXP: (re, s) => isNull(re) || isNull(s) ? null : (new RegExp(re, "i").test(String(s)) ? 1 : 0),
    REGEXP_LIKE: (s, re) => isNull(re) || isNull(s) ? null : (new RegExp(re, "i").test(String(s)) ? 1 : 0)
  };
  function fmtNum(x) { return Number.isInteger(x) ? String(x) : String(Math.round(x * 1e6) / 1e6); }
  function register(db) {
    for (const [k, f] of Object.entries(F)) if (f) { db.create_function(k, f); if (k === "REGEXP") db.create_function("regexp", f); }
  }
  /* Rewrite MySQL-only syntax outside string literals and comments. */
  function rewrite(sql) {
    let out = "", i = 0; const n = sql.length;
    while (i < n) {
      const c = sql[i];
      if (c === "'" || c === '"') {           // string literal (MySQL treats "..." as a string)
        let j = i + 1, s = "";
        while (j < n) { if (sql[j] === "\\" && j + 1 < n) { s += sql[j + 1] === "'" ? "''" : sql[j + 1]; j += 2; continue; }
          if (sql[j] === c) { if (sql[j + 1] === c) { s += c === "'" ? "''" : c; j += 2; continue; } break; }
          s += sql[j] === "'" && c === '"' ? "''" : sql[j]; j++; }
        out += "'" + s + "'"; i = j + 1; continue;
      }
      if (c === "`") { const j = sql.indexOf("`", i + 1); const e = j < 0 ? n : j; out += '"' + sql.slice(i + 1, e) + '"'; i = e + 1; continue; }
      if ((c === "-" && sql[i + 1] === "-") || c === "#") { const j = sql.indexOf("\n", i); const e = j < 0 ? n : j; i = e; continue; }
      if (c === "/" && sql[i + 1] === "*") { const j = sql.indexOf("*/", i + 2); i = j < 0 ? n : j + 2; out += " "; continue; }
      if (c === "/") { out += "*1.0/"; i++; continue; }   // MySQL '/' is decimal division
      out += c; i++;
    }
    // keyword-level fixes (applied outside literals only, since literals are now single-quoted and we skip them)
    return mapOutside(out, s => s
      .replace(/\bDIV\b/gi, "/")
      .replace(/\bCURRENT_DATE\s*\(\s*\)/gi, "CURDATE()")
      .replace(/\bCURRENT_TIMESTAMP\s*\(\s*\)/gi, "NOW()")
      .replace(/\bSEPARATOR\s+('[^']*')/gi, ", $1")
      .replace(/\bGROUP_CONCAT\s*\(\s*DISTINCT\b/gi, "GROUP_CONCAT(DISTINCT")
      .replace(/\bPOSITION\s*\(\s*([^()]+?)\s+IN\s+/gi, "LOCATE($1, ")
      .replace(/\bLIMIT\s+(\d+)\s*,\s*(\d+)/gi, "LIMIT $2 OFFSET $1")
      .replace(/\bTRUNCATE\s+TABLE\b/gi, "DELETE FROM")
      .replace(/\bAUTO_INCREMENT\b/gi, "")
      .replace(/\bENGINE\s*=\s*\w+/gi, "")
      .replace(/\bSHOW\s+TABLES\b/gi, "SELECT name AS Tables_in_db FROM sqlite_master WHERE type='table' ORDER BY name")
      .replace(/\b(DESC|DESCRIBE)\s+(\w+)\s*;?\s*$/i, (m, a, t) => `SELECT name AS Field, type AS Type FROM pragma_table_info('${t}')`)
    );
  }
  function mapOutside(s, f) {
    let out = "", buf = "", i = 0;
    while (i < s.length) {
      if (s[i] === "'") { out += f(buf); buf = ""; let j = i + 1; while (j < s.length) { if (s[j] === "'" && s[j + 1] === "'") { j += 2; continue; } if (s[j] === "'") break; j++; } out += s.slice(i, j + 1); i = j + 1; }
      else if (s[i] === '"') { out += f(buf); buf = ""; const j = s.indexOf('"', i + 1); const e = j < 0 ? s.length : j; out += s.slice(i, e + 1); i = e + 1; }
      else { buf += s[i]; i++; }
    }
    return out + f(buf);
  }
  /* Split into statements (outside literals). */
  function split(sql) {
    const r = []; let cur = "", q = null;
    for (let i = 0; i < sql.length; i++) {
      const c = sql[i];
      if (q) { cur += c; if (c === q) q = null; continue; }
      if (c === "'" || c === '"') { q = c; cur += c; continue; }
      if (c === ";") { if (cur.trim()) r.push(cur); cur = ""; continue; }
      cur += c;
    }
    if (cur.trim()) r.push(cur);
    return r;
  }
  /* Run user SQL: returns the last result set (columns, rows) or throws. */
  function runSQL(db, sql) {
    const clean = rewrite(sql);
    const stmts = split(clean);
    if (!stmts.length) throw new Error("Query is empty.");
    let last = null;
    for (const s of stmts) {
      const st = db.prepare(s);
      try {
        const cols = st.getColumnNames(); const values = [];
        while (st.step()) { values.push(st.get()); if (values.length > 5000) throw new Error("Too many rows returned (more than 5000)."); }
        if (cols.length) last = {columns: cols, values};
        else last = last || {columns: [], values: [], info: db.getRowsModified() + " row(s) affected"};
      } finally { st.free(); }
    }
    return last;
  }
  const API = {register, rewrite, runSQL, split, MONTHS};
  if (typeof module !== "undefined") module.exports = API; else root.MySQLCompat = API;
})(this);
