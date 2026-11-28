/* Minimal SCORM 1.2 / 2004 wrapper. Works without an LMS too (then it does nothing). */
(function () {
  function findAPI(win, name) {
    var tries = 0;
    while (win && tries < 12) {
      try { if (win[name]) return win[name]; } catch (e) { /* cross-origin frame */ }
      try { if (win.parent && win.parent !== win) { win = win.parent; tries++; continue; } } catch (e) {}
      break;
    }
    return null;
  }
  function locate(name) {
    var api = findAPI(window, name);
    if (!api) { try { if (window.opener) api = findAPI(window.opener, name); } catch (e) {} }
    if (!api) { try { if (window.top && window.top.opener) api = findAPI(window.top.opener, name); } catch (e) {} }
    return api;
  }
  var api12 = locate("API"), api04 = api12 ? null : locate("API_1484_11");
  var started = false;

  var S = {
    version: api12 ? "1.2" : (api04 ? "2004" : "none"),
    available: !!(api12 || api04),
    init: function () {
      if (started || !S.available) return S.available;
      try { if (api12) api12.LMSInitialize(""); else api04.Initialize(""); } catch (e) {}
      started = true; // continue even if the LMS reports it was already initialised
      return true;
    },
    get: function (k) {
      if (!S.available) return "";
      try { return api12 ? api12.LMSGetValue(k) : api04.GetValue(k.replace("cmi.core.", "cmi.")); } catch (e) { return ""; }
    },
    set: function (k, v) {
      if (!S.available) return false;
      try { return api12 ? api12.LMSSetValue(k, String(v)) : api04.SetValue(k, String(v)); } catch (e) { return false; }
    },
    commit: function () { if (!S.available) return; try { api12 ? api12.LMSCommit("") : api04.Commit(""); } catch (e) {} },
    finish: function () { if (!S.available) return; try { api12 ? api12.LMSFinish("") : api04.Terminate(""); } catch (e) {} },
    /* Report a finished attempt: score 0-100 */
    report: function (score, summary) {
      if (!S.available) return false;
      S.init();
      var s = Math.max(0, Math.min(100, Math.round(score)));
      if (api12) {
        S.set("cmi.core.score.min", 0); S.set("cmi.core.score.max", 100); S.set("cmi.core.score.raw", s);
        S.set("cmi.core.lesson_status", "completed");
        if (summary) S.set("cmi.suspend_data", summary.slice(0, 4000));
      } else {
        S.set("cmi.score.min", 0); S.set("cmi.score.max", 100); S.set("cmi.score.raw", s); S.set("cmi.score.scaled", (s / 100).toFixed(2));
        S.set("cmi.completion_status", "completed");
        if (summary) S.set("cmi.suspend_data", summary.slice(0, 60000));
      }
      S.commit();
      return true;
    },
    history: function () {
      if (!S.available) return "";
      S.init();
      return S.get("cmi.suspend_data") || "";
    }
  };
  window.SCORM = S;
  if (S.available) S.init();
  window.addEventListener("beforeunload", function () { S.commit(); });
})();
