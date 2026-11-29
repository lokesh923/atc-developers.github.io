/* Communication Practice Lab: browser-only practice for the Cognizant communication assessment (2026-2027).
   AI voice = browser speech synthesis. Scoring = browser speech recognition (Chrome / Edge) or self-rating.
   No server, no API key, no camera. */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var app = $("#app");
  var STANDALONE = /standalone/.test(location.hash);
  var EXAM = /[?&]exam=1/.test(location.search);
  var IN_FRAME = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var HAS_TTS = "speechSynthesis" in window;

  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var settings = load("ccl-settings", { voiceURI: "", rate: 0.92, lang: "en-IN", useSR: true });
  var st = { mic: null, micOK: false, srOK: false, ttsOK: false, mock: window.MOCKS[0], mode: "mock", res: null, rec: null };

  /* ---------------------------------------------------------------- abort (section time-up) */
  var abortCtl = null;
  function newAbort() {
    var fire; var p = new Promise(function (_, rej) { fire = function () { rej(new Error("TIMEUP")); }; });
    p.catch(function () {});
    abortCtl = { promise: p, fired: false, fire: function () { if (abortCtl.fired) return; abortCtl.fired = true; try { speechSynthesis.cancel(); } catch (e) {} if (st.rec) st.rec.stop(); fire(); } };
  }
  function clearAbort() { abortCtl = null; }
  function guard(p) { return abortCtl ? Promise.race([p, abortCtl.promise]) : p; }
  function sleep(ms) { return guard(new Promise(function (r) { setTimeout(r, ms); })); }
  function waitClick(id) { return guard(new Promise(function (r) { var b = document.getElementById(id); if (b) b.addEventListener("click", function () { r(); }, { once: true }); })); }

  /* ---------------------------------------------------------------- section timer */
  var timerInt = null;
  function startTimer(sec, onEnd) {
    stopTimer();
    var end = Date.now() + sec * 1000, t = $("#timer");
    t.hidden = false;
    function tick() {
      var left = Math.max(0, Math.round((end - Date.now()) / 1000));
      t.textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
      t.classList.toggle("low", left <= 60);
      if (left <= 0) { stopTimer(); onEnd(); }
    }
    tick(); timerInt = setInterval(tick, 250);
  }
  function stopTimer() { if (timerInt) clearInterval(timerInt); timerInt = null; }
  function hideTimer() { stopTimer(); $("#timer").hidden = true; }
  function chip(text) { var c = $("#secChip"); c.hidden = !text; c.textContent = text || ""; }

  /* ---------------------------------------------------------------- AI voice (speech synthesis) */
  function enVoices() { if (!HAS_TTS) return []; return speechSynthesis.getVoices().filter(function (v) { return /^en/i.test(v.lang); }); }
  function pickVoice(alt) {
    var vs = enVoices(); if (!vs.length) return null;
    var v = vs.filter(function (x) { return x.voiceURI === settings.voiceURI; })[0] ||
            vs.filter(function (x) { return /en[-_]IN/i.test(x.lang); })[0] ||
            vs.filter(function (x) { return /en[-_]GB/i.test(x.lang); })[0] || vs[0];
    if (alt) { var o = vs.filter(function (x) { return x.name !== v.name; }); if (o.length) return o[0]; }
    return v;
  }
  function speakOne(text, voice) {
    return new Promise(function (res) {
      if (!HAS_TTS) return res(false);
      var u = new SpeechSynthesisUtterance(text);
      u.lang = (voice && voice.lang) || "en-IN";
      try { if (voice) u.voice = voice; } catch (e) { /* keep the default voice */ }
      u.rate = settings.rate;
      var done = false, est = text.split(/\s+/).length * 520 / settings.rate + 2500;
      var t = setTimeout(function () { fin(true); }, est * 1.6);
      function fin(ok) { if (done) return; done = true; clearTimeout(t); res(ok); }
      u.onend = function () { fin(true); }; u.onerror = function () { fin(false); };
      try { speechSynthesis.speak(u); } catch (e) { fin(false); }
    });
  }
  async function speak(text, alt) {
    var parts = text.match(/[^.!?]+[.!?]*/g) || [text];   // short chunks avoid a Chrome cut-off on long speech
    for (var i = 0; i < parts.length; i++) { await guard(speakOne(parts[i].trim(), pickVoice(alt))); }
  }
  if (HAS_TTS) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = function () { var s = document.getElementById("voiceSel"); if (s) fillVoices(s); }; }

  /* ---------------------------------------------------------------- beep */
  var actx = null;
  function beep() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = 880; g.gain.value = 0.12; o.connect(g); g.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + 0.18);
    } catch (e) {}
    return sleep(250);
  }

  /* ---------------------------------------------------------------- microphone */
  async function getMic() {
    if (st.mic) return st.mic;
    st.mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    st.micOK = true;
    return st.mic;
  }
  function meter(el) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var src = actx.createMediaStreamSource(st.mic), an = actx.createAnalyser(); an.fftSize = 512; src.connect(an);
      var buf = new Uint8Array(an.fftSize);
      (function loop() {
        if (!document.body.contains(el)) return;
        an.getByteTimeDomainData(buf); var m = 0; for (var i = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i] - 128));
        el.style.width = Math.min(100, m * 1.6) + "%"; requestAnimationFrame(loop);
      })();
    } catch (e) {}
  }

  /* ---------------------------------------------------------------- recording + speech-to-text */
  function startRecording(onLive) {
    var rec = { chunks: [], final: "", interim: "", start: Date.now(), stopped: false, url: "", dur: 0 };
    var mr = null, r = null, srEnded = null;
    try { mr = new MediaRecorder(st.mic); mr.ondataavailable = function (e) { if (e.data && e.data.size) rec.chunks.push(e.data); }; mr.start(); } catch (e) { mr = null; }
    if (SR && st.srOK && settings.useSR) {
      srEnded = new Promise(function (resolve) {
        function boot() {
          r = new SR(); r.lang = settings.lang; r.continuous = true; r.interimResults = true;
          r.onresult = function (e) {
            var interim = "";
            for (var i = e.resultIndex; i < e.results.length; i++) {
              if (e.results[i].isFinal) rec.final += " " + e.results[i][0].transcript; else interim += " " + e.results[i][0].transcript;
            }
            rec.interim = interim; if (onLive) onLive((rec.final + " " + interim).trim());
          };
          r.onerror = function () {};
          r.onend = function () { if (!rec.stopped) { try { boot(); } catch (e) { resolve(); } } else resolve(); };
          try { r.start(); } catch (e) { resolve(); }
        }
        boot();
      });
    }
    var handle = {
      rec: rec,
      stop: function () {
        if (rec.stopped) return handle.done;
        rec.stopped = true; rec.dur = (Date.now() - rec.start) / 1000;
        var p1 = new Promise(function (res) {
          if (!mr || mr.state === "inactive") return res();
          mr.onstop = function () { try { rec.url = URL.createObjectURL(new Blob(rec.chunks, { type: mr.mimeType || "audio/webm" })); } catch (e) {} res(); };
          try { mr.stop(); } catch (e) { res(); }
        });
        var p2 = srEnded ? Promise.race([srEnded, new Promise(function (r2) { setTimeout(r2, 1500); })]) : Promise.resolve();
        try { if (r) r.stop(); } catch (e) {}
        handle.done = Promise.all([p1, p2]).then(function () { if (!rec.final.trim() && rec.interim) rec.final = rec.interim; rec.final = rec.final.trim(); st.rec = null; return rec; });
        return handle.done;
      }
    };
    st.rec = handle;
    return handle;
  }

  /* ---------------------------------------------------------------- text scoring */
  var ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  var TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function numWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
    if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : "");
    if (n < 1000000) return numWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + numWords(n % 1000) : "");
    return String(n);
  }
  function words(t) {
    return String(t || "").toLowerCase()
      .replace(/(\d+):(\d+)/g, function (_, h, m) { return numWords(+h) + " " + numWords(+m); })
      .replace(/%/g, " percent").replace(/\d+/g, function (d) { return " " + numWords(parseInt(d, 10)) + " "; })
      .replace(/[’']/g, "").replace(/[^a-z\s]/g, " ").split(/\s+/).filter(Boolean);
  }
  function align(target, spoken) {
    var n = target.length, m = spoken.length, dp = [], i, j;
    for (i = 0; i <= n; i++) { dp.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) dp[i][j] = target[i] === spoken[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    var flags = new Array(n).fill(false); i = 0; j = 0;
    while (i < n && j < m) { if (target[i] === spoken[j]) { flags[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return { matched: dp[0][0], flags: flags };
  }
  var FILLERS = ["um", "umm", "uh", "uhh", "hmm", "aa", "aaa", "er", "erm", "ah"];
  var LINKERS = ["because", "example", "instance", "however", "also", "firstly", "first", "secondly", "finally", "conclusion", "overall", "therefore", "moreover", "sum", "believe", "opinion", "addition", "although", "reason"];

  function scoreSentence(kind, target, rec) {
    var t = words(target), s = words(rec.final), a = align(t, s);
    var acc = t.length ? a.matched / t.length * 100 : 0;
    var wpm = rec.dur > 1 ? s.length / rec.dur * 60 : 0;
    var pace = !s.length ? 0 : (wpm >= 100 && wpm <= 175 ? 100 : wpm < 100 ? Math.max(40, wpm) : Math.max(50, 100 - (wpm - 175)));
    var score = kind === "read" ? acc * 0.85 + pace * 0.15 : acc;
    return { score: Math.round(score), acc: Math.round(acc), wpm: Math.round(wpm), flags: a.flags, target: t, heard: rec.final };
  }
  function scoreSpeech(topic, rec) {
    var w = words(rec.final), n = w.length;
    var fill = w.filter(function (x) { return FILLERS.indexOf(x) >= 0; }).length;
    var kw = topic.k.filter(function (k) { return w.some(function (x) { return x.indexOf(k) === 0; }); });
    var link = LINKERS.filter(function (k) { return w.indexOf(k) >= 0; });
    var len = Math.min(n / 110, 1) * 40, rel = Math.min(kw.length / 3, 1) * 25, str = Math.min(link.length / 3, 1) * 20, fl = n ? Math.max(0, 15 - fill * 3) : 0;
    var tips = [];
    if (n < 80) tips.push("Speak for the full minute: aim for 110–150 words.");
    if (kw.length < 3) tips.push("Stay closer to the topic: use its key words and ideas.");
    if (link.length < 3) tips.push("Use linking phrases: because, for example, however, to sum up.");
    if (fill > 2) tips.push("Cut fillers (umm, uh). Pause silently instead.");
    if (!tips.length) tips.push("Strong answer. Keep this structure: point, reason, example, close.");
    return { score: Math.round(len + rel + str + fl), words: n, wpm: Math.round(rec.dur > 1 ? n / rec.dur * 60 : 0), fillers: fill, kw: kw, links: link, tips: tips, heard: rec.final };
  }

  /* ---------------------------------------------------------------- screens: home */
  function home() {
    hideTimer(); chip(""); clearAbort();
    var m = $("#modeChip"); m.hidden = !STANDALONE; m.textContent = "Full-window mode";
    var hist = load("ccl-history", []);
    var ready = st.micOK;
    app.innerHTML =
      '<div class="card hero"><span class="tag">Cognizant 2026–2027 · Round 1</span><h1>Communication assessment: live practice</h1>' +
      '<p>Practise every section with an AI voice and your microphone, right in your browser. Reading aloud, listen and repeat, speaking on a topic, grammar and listening comprehension, timed like the real test. No camera needed here (the real exam may use one).</p></div>' +
      (ready ? '<div class="note g">✓ System check done. Microphone ready' + (st.srOK ? ", automatic scoring on." : ", self-rating mode (automatic scoring needs Chrome or Edge).") + '</div>'
             : '<div class="note">Start with the 1-minute system check: microphone, AI voice and speech scoring.</div>') +
      '<div class="row" style="margin-bottom:14px"><button class="btn y" id="goCheck">' + (ready ? "Re-run system check" : "Start system check") + '</button></div>' +
      '<div class="card"><h3 style="margin-bottom:10px">Full mock test</h3><p class="small muted" style="margin-bottom:12px">All 4 sections back to back with the section timers from past test reports: A 16 min · B 7 min · C 20 min · D 15 min. Score goes to your course progress.</p>' +
      '<button class="btn o" id="goMock" ' + (ready ? "" : "disabled") + '>Start full mock (about 58 minutes)</button></div>' +
      '<div class="card"><h3 style="margin-bottom:10px">Practise one section</h3><p class="small muted" style="margin-bottom:12px">No section timer, instant feedback after every item, replay allowed.</p><div class="grid4">' +
      [["A", "Reading &amp; listening", "Read aloud · repeat", "var(--a)", true], ["B", "Speak on a topic", "30 s think · 60 s speak", "var(--b)", true], ["C", "Grammar", "34 Qs · mixed patterns", "var(--c)", false], ["D", "Comprehension", "4 audio passages", "var(--d)", false]].map(function (x) {
        var dis = x[4] && !ready;
        return '<button class="choice sec" style="background:' + x[3] + ';color:#fff;border:none' + (dis ? ";opacity:.45" : "") + '" data-sec="' + x[0] + '" ' + (dis ? "disabled" : "") + '><span class="mono" style="opacity:.8">Section ' + x[0] + '</span><b>' + x[1] + '</b><span>' + x[2] + '</span></button>';
      }).join("") + '</div></div>' +
      (hist.length ? '<div class="card"><h3 style="margin-bottom:6px">Your recent attempts</h3><table class="res"><tr><th>Date</th><th>Type</th><th>A</th><th>B</th><th>C</th><th>D</th><th>Overall</th></tr>' +
        hist.slice(-6).reverse().map(function (h) { return "<tr><td>" + esc(h.date) + "</td><td>" + esc(h.type) + "</td>" + ["A", "B", "C", "D"].map(function (k) { return "<td>" + (h[k] == null ? "–" : h[k] + "%") + "</td>"; }).join("") + "<td><b>" + h.overall + "%</b></td></tr>"; }).join("") + "</table></div>" : "");
    $("#goCheck").onclick = check;
    $("#goMock").onclick = function () { runMock(); };
    Array.prototype.forEach.call(document.querySelectorAll("[data-sec]"), function (b) { b.onclick = function () { runPractice(b.getAttribute("data-sec")); }; });
  }

  /* ---------------------------------------------------------------- system check */
  function fillVoices(sel) {
    var vs = enVoices(), cur = pickVoice(false);
    sel.innerHTML = vs.length ? vs.map(function (v) { return '<option value="' + esc(v.voiceURI) + '"' + (cur && v.voiceURI === cur.voiceURI ? " selected" : "") + ">" + esc(v.name) + " (" + esc(v.lang) + ")</option>"; }).join("") : "<option>No English voice found</option>";
  }
  function check() {
    hideTimer(); chip("System check");
    app.innerHTML =
      '<div class="card"><h2 style="margin-bottom:4px">System check</h2><p class="muted small" style="margin-bottom:14px">Use Chrome or Edge on a laptop, with a headset. This takes about a minute.</p>' +
      '<div class="status"><span class="dot" id="d1"></span><div style="flex:1"><b>1 · Microphone</b><div class="small muted" id="t1">Click allow, then speak: the bar should move.</div><div class="row" style="margin-top:8px"><button class="btn" id="micBtn">Allow microphone</button><div class="meter"><i id="lvl"></i></div></div><div id="micHelp"></div></div></div>' +
      '<div class="status"><span class="dot" id="d2"></span><div style="flex:1"><b>2 · AI voice</b><div class="small muted">Pick a voice and speed, play it, then confirm you heard it.</div><div class="row" style="margin-top:8px"><select id="voiceSel"></select><label class="small">Speed <input type="range" id="rate" min="0.75" max="1.15" step="0.05" value="' + settings.rate + '"></label><button class="btn" id="ttsBtn">Play test voice</button></div><div class="row" id="heard" style="margin-top:8px" hidden><span class="small">Did you hear it clearly?</span><button class="btn g" id="hy">Yes</button><button class="btn ghost" id="hn">No</button></div><div id="ttsHelp"></div></div></div>' +
      '<div class="status"><span class="dot" id="d3"></span><div style="flex:1"><b>3 · Automatic scoring (speech to text)</b><div class="small muted" id="t3">' + (SR ? 'Click test and say: <i>"I am ready for the communication test."</i>' : "This browser can't turn speech into text. You can still practise with recordings and rate yourself. For automatic scoring use Chrome or Edge.") + '</div>' +
      (SR ? '<div class="row" style="margin-top:8px"><select id="lang"><option value="en-IN">English (India)</option><option value="en-US">English (US)</option><option value="en-GB">English (UK)</option></select><button class="btn" id="srBtn" disabled>Test speech scoring</button></div><div class="live" id="srOut"></div>' : "") + '</div></div>' +
      '<div class="row" style="margin-top:14px"><button class="btn y" id="doneBtn" disabled>Continue</button><button class="btn ghost" id="backBtn">Back</button></div></div>';
    var sel = $("#voiceSel"); fillVoices(sel);
    sel.onchange = function () { settings.voiceURI = sel.value; save("ccl-settings", settings); };
    $("#rate").oninput = function (e) { settings.rate = parseFloat(e.target.value); save("ccl-settings", settings); };
    if ($("#lang")) { $("#lang").value = settings.lang; $("#lang").onchange = function (e) { settings.lang = e.target.value; save("ccl-settings", settings); }; }
    function upd() { $("#doneBtn").disabled = !st.micOK; }
    if (st.micOK) { $("#d1").className = "dot ok"; $("#t1").textContent = "Microphone allowed."; meter($("#lvl")); if ($("#srBtn")) $("#srBtn").disabled = false; }
    if (st.ttsOK) $("#d2").className = "dot ok";
    if (st.srOK) $("#d3").className = "dot ok";
    if (!SR) $("#d3").className = "dot wait";
    upd();

    $("#micBtn").onclick = async function () {
      $("#d1").className = "dot wait";
      try {
        await getMic(); $("#d1").className = "dot ok"; $("#t1").textContent = "Microphone allowed. Speak to see the level bar move.";
        meter($("#lvl")); if ($("#srBtn")) $("#srBtn").disabled = false; upd();
      } catch (e) {
        $("#d1").className = "dot bad";
        var blocked = e && (e.name === "NotAllowedError" || e.name === "SecurityError");
        var noDev = e && e.name === "NotFoundError";
        $("#micHelp").innerHTML = noDev ? '<div class="note r" style="margin-top:10px">No microphone found. Plug in a headset with a mic and try again.</div>' :
          (IN_FRAME && blocked ? '<div class="note r" style="margin-top:10px"><b>This page is blocking the microphone inside its frame.</b> Open the practice in its own window: the mic works there' + (window.SCORM.available ? ', and your full-mock score is still sent back to this course page. Keep this page open.' : '.') + '<div class="row" style="margin-top:10px"><button class="btn" id="openWin">Open in a new window</button></div><div class="small" style="margin-top:8px;opacity:.8">Course owner: add <code>allow="microphone; autoplay"</code> to the iframe tag that shows this page.</div></div>'
            : '<div class="note r" style="margin-top:10px">Microphone permission was denied. Click the lock or camera icon in the address bar, set <b>Microphone → Allow</b>, then reload the page.</div>');
        if ($("#openWin")) $("#openWin").onclick = openWindow;
      }
    };
    $("#ttsBtn").onclick = async function () {
      if (!HAS_TTS || !enVoices().length) { $("#d2").className = "dot bad"; $("#ttsHelp").innerHTML = '<div class="note r" style="margin-top:10px">No AI voice is available in this browser. Use Chrome or Edge. Without a voice, listening items will show the text briefly instead.</div>'; return; }
      $("#d2").className = "dot wait"; speechSynthesis.cancel();
      await speakOne("Hello! If you can hear this voice clearly, your speakers are working. Good luck with your practice.", pickVoice(false));
      if ($("#heard")) $("#heard").hidden = false;
    };
    $("#hy").onclick = function () { st.ttsOK = true; $("#d2").className = "dot ok"; $("#heard").hidden = true; };
    $("#hn").onclick = function () { st.ttsOK = false; $("#d2").className = "dot bad"; $("#ttsHelp").innerHTML = '<div class="note" style="margin-top:10px">Check your volume and headset, try another voice, and play again.</div>'; };
    if ($("#srBtn")) $("#srBtn").onclick = async function () {
      var b = this; b.disabled = true; $("#d3").className = "dot wait"; $("#srOut").textContent = "Listening for 5 seconds…";
      st.srOK = true;
      var h = startRecording(function (t) { $("#srOut").textContent = t; });
      await new Promise(function (r) { setTimeout(r, 5000); });
      var rec = await h.stop();
      if (rec.final) { $("#d3").className = "dot ok"; $("#srOut").innerHTML = "Heard: <b>" + esc(rec.final) + "</b> ✓"; }
      else { st.srOK = false; $("#d3").className = "dot bad"; $("#srOut").innerHTML = "Nothing was recognised. Check the mic, speak louder, and try again. If it keeps failing, you can still practise in self-rating mode."; }
      b.disabled = false;
    };
    $("#doneBtn").onclick = EXAM ? function () { runMock(); } : home;
    $("#backBtn").onclick = home;
  }
  function openWindow() {
    var w = window.open(location.href.split("#")[0] + "#standalone", "ccl_practice", "width=1100,height=820");
    if (!w) { alert("Your browser blocked the new window. Allow pop-ups for this site and try again."); return; }
    app.innerHTML = '<div class="card"><h2>Practice opened in a new window</h2><p class="muted" style="margin-top:6px">Do the system check and your test there. <b>Keep this page open</b>: when you finish a full mock, the score is sent back here and saved to your course.</p><div id="recvd"></div></div>';
  }
  window.addEventListener("message", function (e) {
    if (e.origin !== location.origin || !e.data || e.data.type !== "ccl-result") return;
    var ok = window.SCORM.report(e.data.score, e.data.summary);
    var h = load("ccl-history", []); h.push(e.data.row); save("ccl-history", h.slice(-20));
    var r = document.getElementById("recvd");
    if (r) r.innerHTML = '<div class="note g" style="margin-top:12px">Result received: <b>' + e.data.score + '%</b>. ' + (ok ? "Saved to your course progress." : "Saved on this device.") + "</div>";
  });

  /* ---------------------------------------------------------------- shared stage UI */
  function stage(kind, color, idx, total, body) {
    app.innerHTML = '<div class="progress"><i style="width:' + Math.round(idx / total * 100) + '%"></i></div><div class="card stage"><div class="kind"><span class="mono" style="color:' + color + '">' + kind + '</span> <span class="count">· ' + (idx + 1) + " of " + total + "</span></div>" + body + "</div>";
  }
  async function countdown(sec, elId, skipId, minBeforeSkip) {
    var end = Date.now() + sec * 1000, skipped = false, t0 = Date.now();
    var sk = skipId && document.getElementById(skipId);
    if (sk) { sk.disabled = !!minBeforeSkip; sk.onclick = function () { skipped = true; }; }
    while (!skipped) {
      var left = Math.ceil((end - Date.now()) / 1000);
      var e = document.getElementById(elId); if (e) e.textContent = Math.max(0, left);
      if (sk && minBeforeSkip && Date.now() - t0 > minBeforeSkip * 1000) sk.disabled = false;
      if (left <= 0) break;
      await sleep(200);
    }
  }
  async function selfRate(question, opts) {
    var html = '<div class="fb"><b>' + question + '</b><div class="rate">' + opts.map(function (o, i) { return '<button class="btn ghost" id="rt' + i + '">' + o[0] + "</button>"; }).join("") + "</div></div>";
    document.querySelector(".stage").insertAdjacentHTML("beforeend", html);
    return guard(new Promise(function (res) { opts.forEach(function (o, i) { document.getElementById("rt" + i).onclick = function () { res(o[1]); }; }); }));
  }
  function wordsHTML(sc) { return sc.target.map(function (w, i) { return '<span class="w ' + (sc.flags[i] ? "ok" : "miss") + '">' + esc(w) + "</span>"; }).join(" "); }

  /* ---------------------------------------------------------------- Section A */
  async function voiceItem(kind, text, idx, total, practice) {
    var isRead = kind === "read", color = "var(--a)";
    var label = isRead ? "Section A · Read aloud" : "Section A · Listen and repeat";
    if (isRead) {
      stage(label, color, idx, total, '<div class="phase prep">Get ready · <span id="cd">8</span> s</div><div class="sentence">' + esc(text) + '</div><button class="btn" id="skip">Start speaking now</button>');
      await countdown(8, "cd", "skip");
    } else {
      stage(label, color, idx, total, '<div class="phase play">Listen carefully</div><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="muted small" id="note">The sentence plays once. Repeat it exactly after the beep.</div>');
      if (st.ttsOK) await speak(text);
      else { $("#note").innerHTML = '<div class="sentence">' + esc(text) + "</div>"; await sleep(Math.max(3000, text.split(" ").length * 350)); $("#note").textContent = ""; }
      await sleep(300);
    }
    var max = isRead ? 20 : 15;
    stage(label, color, idx, total, '<div class="phase rec"><span class="recdot"></span>Recording · <span id="cd">' + max + '</span> s</div>' + (isRead ? '<div class="sentence">' + esc(text) + "</div>" : '<div class="sentence muted">Repeat the sentence now</div>') +
      '<button class="btn r" id="stopBtn">I\'m done</button><div class="live" id="live"></div>');
    await beep();
    var h = startRecording(practice ? function (t) { var l = $("#live"); if (l) l.textContent = t; } : null);
    try { await countdown(max, "cd", "stopBtn", 1); } finally { await h.stop(); }
    var rec = h.rec, res;
    if (st.srOK) res = scoreSentence(kind, text, rec);
    else {
      if (!isRead) document.querySelector(".sentence").textContent = text;
      $("#stopBtn").remove(); document.querySelector(".phase").outerHTML = '<div class="phase done">Recorded</div>';
      if (rec.url) document.querySelector(".stage").insertAdjacentHTML("beforeend", '<audio controls src="' + rec.url + '"></audio>');
      var v = await selfRate("How many words did you say correctly, in the right order?", [["All", 100], ["Most", 75], ["Some", 50], ["Few", 20]]);
      res = { score: v, self: true, heard: "" };
    }
    res.kind = kind; res.text = text; res.url = rec.url;
    if (practice && !res.self) {
      app.querySelector(".stage").innerHTML = '<div class="phase done">' + (isRead ? "Read aloud" : "Listen and repeat") + ' · score ' + res.score + '%</div><div class="fb"><div class="small muted" style="margin-bottom:6px">Target sentence (green = said, red = missed):</div><div style="font-size:16px;line-height:1.9">' + wordsHTML(res) +
        '</div><div class="small" style="margin-top:8px"><b>We heard:</b> ' + esc(res.heard || "(nothing recognised)") + "</div>" + (isRead ? '<div class="small muted" style="margin-top:4px">Pace: ' + res.wpm + " words/min (aim 110–170)</div>" : "") + (rec.url ? '<audio controls src="' + rec.url + '"></audio>' : "") +
        '</div><div class="row" style="justify-content:center;margin-top:14px"><button class="btn y" id="next">Next</button></div>';
      await waitClick("next");
    }
    return res;
  }
  async function runA(practice) {
    var A = st.mock.sections.A, items = A.read.map(function (t) { return ["read", t]; }).concat(A.repeat.map(function (t) { return ["repeat", t]; }));
    var out = [];
    for (var i = 0; i < items.length; i++) {
      try { out.push(await voiceItem(items[i][0], items[i][1], i, items.length, practice)); }
      catch (e) { if (e.message !== "TIMEUP") throw e; for (var j = out.length; j < items.length; j++) out.push({ kind: items[j][0], text: items[j][1], score: 0, missed: true }); break; }
    }
    return out;
  }

  /* ---------------------------------------------------------------- Section B */
  async function runB(practice) {
    var Bs = st.mock.sections.B, out = [];
    for (var i = 0; i < Bs.topics.length; i++) {
      var tp = Bs.topics[i];
      try {
        stage("Section B · Speak on a topic", "var(--b)", i, Bs.topics.length, '<div class="phase prep">Think · <span id="cd">' + Bs.think + '</span> s</div><div class="sentence">' + esc(tp.t) + '</div><div class="small muted" style="margin-bottom:12px">Plan: point → reason → example → close.</div><button class="btn" id="skip">Start speaking now</button>');
        await countdown(Bs.think, "cd", "skip");
        stage("Section B · Speak on a topic", "var(--b)", i, Bs.topics.length, '<div class="phase rec"><span class="recdot"></span>Speaking · <span id="cd">' + Bs.speak + '</span> s</div><div class="sentence">' + esc(tp.t) + '</div><button class="btn r" id="stopBtn">Finish early</button><div class="live" id="live"></div>');
        await beep();
        var h = startRecording(practice ? function (t) { var l = $("#live"); if (l) l.textContent = t; } : null);
        try { await countdown(Bs.speak, "cd", "stopBtn", 20); } finally { await h.stop(); }
        var rec = h.rec, res;
        if (st.srOK) res = scoreSpeech(tp, rec);
        else {
          $("#stopBtn").remove(); document.querySelector(".phase").outerHTML = '<div class="phase done">Recorded</div>';
          if (rec.url) document.querySelector(".stage").insertAdjacentHTML("beforeend", '<audio controls src="' + rec.url + '"></audio>');
          res = { score: await selfRate("Did you speak the full minute with a clear point, a reason and an example?", [["Yes, fully", 90], ["Mostly", 70], ["Partly", 45], ["Not really", 20]]), self: true, heard: "" };
        }
        res.topic = tp.t; res.url = rec.url; out.push(res);
        if (practice && !res.self) {
          app.querySelector(".stage").innerHTML = '<div class="phase done">Speaking · score ' + res.score + '%</div><div class="fb"><div class="grid4" style="margin-bottom:10px">' +
            [["Words", res.words], ["Words/min", res.wpm], ["Fillers", res.fillers], ["Topic words", res.kw.length]].map(function (x) { return '<div><div class="score">' + x[1] + '</div><div class="small muted">' + x[0] + "</div></div>"; }).join("") +
            '</div><b>Tips</b><ul style="margin:4px 0 8px 18px">' + res.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul><div class="small"><b>We heard:</b> ' + esc(res.heard || "(nothing recognised)") + "</div>" + (rec.url ? '<audio controls src="' + rec.url + '"></audio>' : "") +
            '</div><div class="row" style="justify-content:center;margin-top:14px"><button class="btn y" id="next">Next</button></div>';
          await waitClick("next");
        }
      } catch (e) { if (e.message !== "TIMEUP") throw e; for (var j = out.length; j < Bs.topics.length; j++) out.push({ topic: Bs.topics[j].t, score: 0, missed: true }); break; }
    }
    return out;
  }

  /* ---------------------------------------------------------------- Section C */
  var CTYPE = {
    listen_fill: ["Listen and fill", "Listen (the gap is read as \"blank\"), say the missing word, then check or type it."],
    fill: ["Fill in the blank", "Say the correct word(s) for the blank, then check or type it. Use the word in brackets in its correct form."],
    error: ["Spot and correct the error", "This sentence has one error. Say the correct word (or the whole corrected sentence), then check or type it."],
    mcq: ["Choose the option", "Choose the correct option."]
  };
  function normAns(s) { return String(s == null ? "" : s).toLowerCase().replace(/[‘’]/g, "'").replace(/[.,!?;:"]/g, " ").replace(/\s+/g, " ").trim(); }
  function isRight(q, a) {
    if (q.t === "mcq") return a === q.right;
    if (a == null || !normAns(a)) return false;
    return q.ans.some(function (x) { return normAns(x) === normAns(a); });
  }
  function rightText(q) { return q.t === "mcq" ? q.opts[q.right] : q.ans[0]; }
  /* What the voice reads. Gaps are always read as "blank", so the audio never gives the answer away. */
  function audioText(q) {
    if (q.t === "listen_fill" || q.t === "fill") {
      var hint = (q.show.match(/\(([^)]+)\)\s*$/) || [])[1];
      var sent = q.show.replace(/\s*\([^)]+\)\s*$/, "").replace(/\s*_{2,}\s*/g, ", blank, ");
      return sent + (hint ? " Use the word: " + hint + "." : "");
    }
    return q.say || "";
  }
  function toks(t) { return String(t || "").toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean); }
  /* The student may say just the word, or the whole sentence. Keep only the words that are not already in the question. */
  function extractAnswer(q, said) {
    var sp = toks(said); if (!sp.length) return "";
    if (sp.length <= 3) return sp.join(" ");
    if (q.t === "error") return sp.join(" ");
    var sent = toks(q.show.replace(/\([^)]*\)\s*$/, "").replace(/_+/g, " "));
    var a = align(sp, sent), left = sp.filter(function (_, i) { return !a.flags[i]; });
    return (left.length ? left : sp).join(" ");
  }
  function runC(practice) {
    var qs = st.mock.sections.C.qs, ans = new Array(qs.length).fill(null), heard = new Array(qs.length).fill(0), checked = new Array(qs.length).fill(false), cur = 0, busy = false;
    var spoken = new Array(qs.length).fill(""), tried = new Array(qs.length).fill(false);
    function canSpeak(q) { return q.t !== "mcq" && st.micOK && !!st.mic && st.srOK && !!SR; }
    return new Promise(function (resolve) {
      var finished = false;
      function finish() {
        if (finished) return; finished = true; try { speechSynthesis.cancel(); } catch (e) {} if (st.rec) st.rec.stop();
        resolve(qs.map(function (q, i) { return { q: q.show, say: audioText(q), spoken: spoken[i], type: q.t, opts: q.opts, right: q.right, pick: ans[i], rightText: rightText(q), why: q.why, ok: isRight(q, ans[i]) }; }));
      }
      st.finishC = finish;
      function head() {
        return '<div class="progress"><i style="width:' + Math.round(ans.filter(function (a) { return a != null && a !== ""; }).length / qs.length * 100) + '%"></i></div>';
      }
      async function play(i) {
        var q = qs[i]; heard[i]++;
        if (st.ttsOK) { try { await speak(audioText(q)); } catch (e) {} }
      }
      async function open(i) {
        cur = i; var q = qs[i];
        if (audioText(q) && !heard[i] && !finished) {
          busy = true;
          app.innerHTML = head() + '<div class="card stage"><div class="kind"><span class="mono" style="color:var(--c)">Section C · Grammar · ' + CTYPE[q.t][0] + '</span> <span class="count">· Question ' + (i + 1) + " of " + qs.length + '</span></div><div class="phase play">Listen carefully</div><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="muted small">The question appears on screen after the audio.</div></div>';
          await play(i);
          busy = false;
          if (finished || cur !== i) return;
        }
        if (canSpeak(q) && !tried[i] && !finished) { await speakAnswer(i); if (finished || cur !== i) return; }
        render();
      }
      async function speakAnswer(i) {
        var q = qs[i]; busy = true; tried[i] = true;
        app.innerHTML = head() + '<div class="card stage"><div class="kind"><span class="mono" style="color:var(--c)">Section C · Grammar · ' + CTYPE[q.t][0] + '</span> <span class="count">· Question ' + (i + 1) + " of " + qs.length + '</span></div>' +
          '<div class="phase rec"><span class="recdot"></span>' + (q.t === "error" ? "Say the correct word" : "Say the missing word") + ' · <span id="cd">7</span> s</div><div class="sentence">' + esc(q.show) + '</div>' +
          '<div class="row" style="justify-content:center"><button class="btn r" id="stopBtn">Done</button><button class="btn ghost" id="skipType">Skip, I\'ll type</button></div><div class="live" id="live"></div></div>';
        await beep();
        var h = startRecording(function (t) { var l = document.getElementById("live"); if (l) l.textContent = t; });
        var stop = false, end = Date.now() + 7000;
        $("#stopBtn").onclick = function () { stop = true; }; $("#skipType").onclick = function () { stop = true; };
        while (!stop && !finished && Date.now() < end) { var e2 = document.getElementById("cd"); if (e2) e2.textContent = Math.max(0, Math.ceil((end - Date.now()) / 1000)); await new Promise(function (r) { setTimeout(r, 150); }); }
        var rec = await h.stop();
        spoken[i] = rec.final || "";
        var got = extractAnswer(q, spoken[i]); if (got) ans[i] = got;
        busy = false;
      }
      function render() {
        var q = qs[cur], ty = CTYPE[q.t], done = practice && checked[cur];
        var maxPlays = practice ? 99 : 2, hasAudio = !!audioText(q), canReplay = hasAudio && heard[cur] < maxPlays;
        var body;
        if (q.t === "mcq") {
          body = q.opts.map(function (o, i) {
            var cls = "opt" + (ans[cur] === i ? " sel" : "") + (done && i === q.right ? " right" : "") + (done && ans[cur] === i && i !== q.right ? " wrong" : "");
            return '<button class="' + cls + '" data-o="' + i + '"' + (done ? " disabled" : "") + ">(" + String.fromCharCode(97 + i) + ") " + esc(o) + "</button>";
          }).join("");
        } else {
          body = '<input id="typed" class="typed' + (done ? (isRight(q, ans[cur]) ? " right" : " wrong") : "") + '" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (q.t === "error" ? "Type the correct word or sentence" : "Type your answer") + '" value="' + esc(ans[cur] || "") + '"' + (done ? " disabled" : "") + ">";
        }
        if (q.t !== "mcq") body += '<div class="row" style="margin-top:8px">' + (canSpeak(q) && !done ? '<button class="btn ghost" id="sayAgain" style="padding:7px 12px">🎤 Speak again</button>' : "") +
          (spoken[cur] ? '<span class="small muted">You said: <i>' + esc(spoken[cur]) + "</i></span>" : (tried[cur] ? '<span class="small muted">Nothing heard. Type your answer, or speak again.</span>' : "")) + "</div>";
        var fb = done ? '<div class="note ' + (isRight(q, ans[cur]) ? "g" : "r") + '">' + (isRight(q, ans[cur]) ? "Correct. " : "Correct answer: <b>" + esc(rightText(q)) + "</b>. ") + esc(q.why) + (hasAudio ? '<div class="small" style="margin-top:4px">Audio: <i>' + esc(audioText(q)) + "</i></div>" : "") + "</div>" : "";
        app.innerHTML = head() + '<div class="card"><div class="kind" style="margin-bottom:6px"><span class="mono" style="color:var(--c)">Section C · Grammar · ' + ty[0] + '</span> <span class="count">· Question ' + (cur + 1) + " of " + qs.length + "</span></div>" +
          '<div class="small muted" style="margin-bottom:10px">' + (q.t === "mcq" && q.say ? "Listen, then choose the correct option." : ty[1]) + (hasAudio ? (canReplay ? ' <button class="btn ghost" id="replay" style="padding:5px 10px;margin-left:6px">🔊 Play again</button>' : ' <span class="small">(audio played)</span>') : "") + "</div>" +
          '<div class="q">' + esc(q.show) + "</div>" + body + fb +
          '<div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn ghost" id="prev" ' + (cur ? "" : "disabled") + '>Previous</button><div class="row">' +
          (practice && !done && q.t !== "mcq" ? '<button class="btn" id="chk">Check</button>' : "") + (cur < qs.length - 1 ? '<button class="btn" id="nxt">Next</button>' : "") + '<button class="btn o" id="sub">Submit section</button></div></div>' +
          '<div class="pal">' + qs.map(function (_, i) { return '<button class="' + (ans[i] != null && ans[i] !== "" ? "ans " : "") + (i === cur ? "cur" : "") + '" data-j="' + i + '">' + (i + 1) + "</button>"; }).join("") + "</div>" +
          '<div class="small muted" style="margin-top:12px">Note: in the exam, the grammar section can come in any pattern: listen and fill, fill in the blanks, error correction or multiple choice. This section mixes all of them.</div></div>';
        var inp = document.getElementById("typed");
        if (inp && !done) {
          inp.focus();
          inp.oninput = function () { ans[cur] = inp.value; var pb = app.querySelector('.pal [data-j="' + cur + '"]'); if (pb) pb.classList.toggle("ans", !!inp.value.trim()); };
          inp.onkeydown = function (e) { if (e.key === "Enter") { if (practice) { checked[cur] = true; render(); } else if (cur < qs.length - 1) open(cur + 1); } };
        }
        Array.prototype.forEach.call(app.querySelectorAll("[data-o]"), function (b) { b.onclick = function () { ans[cur] = +b.getAttribute("data-o"); if (practice) checked[cur] = true; render(); }; });
        Array.prototype.forEach.call(app.querySelectorAll("[data-j]"), function (b) { b.onclick = function () { if (!busy) open(+b.getAttribute("data-j")); }; });
        if (!busy) { $("#prev").disabled = !cur; }
        $("#prev").onclick = function () { open(cur - 1); };
        if ($("#nxt")) $("#nxt").onclick = function () { open(cur + 1); };
        if ($("#chk")) $("#chk").onclick = function () { checked[cur] = true; render(); };
        if ($("#sayAgain")) $("#sayAgain").onclick = async function () { if (busy) return; var i = cur; await speakAnswer(i); if (!finished && cur === i) render(); };
        if ($("#replay")) $("#replay").onclick = async function () { this.disabled = true; try { speechSynthesis.cancel(); } catch (e) {} await play(cur); if (!finished) render(); };
        $("#sub").onclick = function () {
          var left = ans.filter(function (a) { return a == null || a === ""; }).length;
          if (left && !confirm(left + " question(s) unanswered. Submit anyway?")) return;
          finish();
        };
      }
      open(0);
    });
  }

  /* ---------------------------------------------------------------- Section D */
  async function runD(practice) {
    var P = st.mock.sections.D.passages, out = [];
    for (var i = 0; i < P.length; i++) {
      var p = P[i], picks = new Array(p.qs.length).fill(null);
      try {
        stage("Section D · Listening comprehension", "var(--d)", i, P.length, '<div class="phase play">Listen carefully · passage ' + (i + 1) + '</div><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="muted small" id="note">' + (practice ? "You can replay it in practice mode." : "The audio plays once. Questions appear after it ends.") + "</div>");
        var full = p.parts.map(function (x) { return x[1]; }).join(" ");
        if (st.ttsOK) { for (var k = 0; k < p.parts.length; k++) await speak(p.parts[k][1], p.parts[k][0] === "B"); }
        else { $("#note").innerHTML = '<div class="fb">' + esc(full) + "</div>"; await sleep(Math.max(15000, full.split(" ").length * 330)); }
        await guard(new Promise(function (resolve) {
          function render(checked) {
            app.querySelector(".stage").innerHTML = '<div class="kind"><span class="mono" style="color:var(--d)">Section D · ' + esc(p.title) + "</span></div>" +
              p.qs.map(function (q, qi) {
                return '<div style="text-align:left;margin:14px 0"><div class="q" style="font-size:16px">' + (qi + 1) + ". " + esc(q[0]) + "</div>" + q[1].map(function (o, oi) {
                  var cls = "opt" + (picks[qi] === oi ? " sel" : "") + (checked && oi === q[2] ? " right" : "") + (checked && picks[qi] === oi && oi !== q[2] ? " wrong" : "");
                  return '<button class="' + cls + '" data-q="' + qi + '" data-o="' + oi + '"' + (checked ? " disabled" : "") + ">(" + String.fromCharCode(97 + oi) + ") " + esc(o) + "</button>";
                }).join("") + "</div>";
              }).join("") + (checked ? '<div class="fb small"><b>Transcript:</b> ' + esc(full) + "</div>" : "") +
              '<div class="row" style="justify-content:center;margin-top:10px">' + (practice && !checked ? '<button class="btn ghost" id="rep">Replay audio</button><button class="btn" id="chk">Check answers</button>' : "") + '<button class="btn y" id="nxt">' + (i < P.length - 1 ? "Next passage" : "Finish section") + "</button></div>";
            Array.prototype.forEach.call(app.querySelectorAll("[data-q]"), function (b) { b.onclick = function () { picks[+b.getAttribute("data-q")] = +b.getAttribute("data-o"); render(false); }; });
            if ($("#rep")) $("#rep").onclick = async function () { this.disabled = true; speechSynthesis.cancel(); for (var k2 = 0; k2 < p.parts.length; k2++) await speak(p.parts[k2][1], p.parts[k2][0] === "B"); this.disabled = false; };
            if ($("#chk")) $("#chk").onclick = function () { render(true); };
            $("#nxt").onclick = function () { speechSynthesis.cancel(); resolve(); };
          }
          render(false);
        }));
      } catch (e) { if (e.message !== "TIMEUP") throw e; }
      p.qs.forEach(function (q, qi) { out.push({ passage: p.title, q: q[0], opts: q[1], right: q[2], pick: picks[qi], ok: picks[qi] === q[2] }); });
      if (abortCtl && abortCtl.fired) { for (var j = i + 1; j < P.length; j++) P[j].qs.forEach(function (q) { out.push({ passage: P[j].title, q: q[0], opts: q[1], right: q[2], pick: null, ok: false }); }); break; }
    }
    return out;
  }

  /* ---------------------------------------------------------------- flows */
  var SECINFO = {
    A: ["Section A · Reading and listening", "var(--a)", "Part 1: read each sentence aloud after the beep. Part 2: listen to each sentence once and repeat it exactly after the beep."],
    B: ["Section B · Speak on a topic", "var(--b)", "For each topic you get 30 seconds to think and 60 seconds to speak. Speak until the timer ends."],
    C: ["Section C · Grammar", "var(--c)", "The grammar section can come in any pattern in the exam, so this section mixes all of them: listen and fill the missing word, fill in the blanks, spot and correct the error, and multiple choice. For listening questions the voice plays first, then the question appears on screen. You can move between questions and change answers before you submit."],
    D: ["Section D · Listening comprehension", "var(--d)", "Listen to each audio passage, then answer its questions. The audio plays once in the mock."]
  };
  async function intro(k, practice) {
    var s = st.mock.sections[k], info = SECINFO[k];
    chip(info[0]); hideTimer();
    app.innerHTML = '<div class="card" style="border-top:6px solid ' + info[1] + '"><span class="mono" style="color:' + info[1] + '">' + (practice ? "Practice mode" : "Full mock") + '</span><h2 style="margin:6px 0 8px">' + info[0] + '</h2><p>' + info[2] + '</p><p class="small muted" style="margin-top:8px">' +
      (practice ? "No section timer. You get feedback after each item." : "Section time: " + s.minutes + " minutes. The timer starts when you click Start.") + '</p><div class="row" style="margin-top:14px"><button class="btn y" id="go">Start section</button>' + (practice ? '<button class="btn ghost" id="back">Back</button>' : "") + "</div></div>";
    if ($("#back")) $("#back").onclick = home;
    await waitClick("go");
  }
  async function runSection(k, practice) {
    await intro(k, practice);
    var s = st.mock.sections[k];
    newAbort();
    if (!practice) startTimer(s.minutes * 60, function () { if (k === "C") { if (st.finishC) st.finishC(); } else if (abortCtl) abortCtl.fire(); });
    var r;
    if (k === "A") r = await runA(practice); else if (k === "B") r = await runB(practice); else if (k === "C") r = await runC(practice); else r = await runD(practice);
    stopTimer(); clearAbort(); try { speechSynthesis.cancel(); } catch (e) {}
    return r;
  }
  function pct(k, r) {
    if (!r) return null;
    if (k === "C" || k === "D") return Math.round(r.filter(function (x) { return x.ok; }).length / r.length * 100);
    return Math.round(r.reduce(function (a, x) { return a + (x.score || 0); }, 0) / r.length);
  }
  async function runMock() {
    st.mode = "mock"; var R = {};
    var ks = ["A", "B", "C", "D"];
    for (var i = 0; i < ks.length; i++) R[ks[i]] = await runSection(ks[i], false);
    results(R, "Full mock");
  }
  async function runPractice(k) {
    st.mode = "practice"; var R = {}; R[k] = await runSection(k, true);
    results(R, "Practice · Section " + k);
  }

  /* ---------------------------------------------------------------- results */
  function band(p) { return p >= 80 ? ["Strong", "var(--g)"] : p >= 60 ? ["Good, keep practising", "var(--d)"] : p >= 40 ? ["Needs work", "var(--b)"] : ["Start with the basics", "var(--r)"]; }
  function results(R, type) {
    hideTimer(); chip("Results");
    var ks = Object.keys(R), sc = {}, sum = 0;
    ks.forEach(function (k) { sc[k] = pct(k, R[k]); sum += sc[k]; });
    var overall = Math.round(sum / ks.length), bd = band(overall);
    var row = { date: new Date().toLocaleString(), type: type, overall: overall, A: sc.A, B: sc.B, C: sc.C, D: sc.D };
    var hist = load("ccl-history", []); hist.push(row); save("ccl-history", hist.slice(-20));
    var summary = JSON.stringify({ last: row, hist: hist.slice(-8).map(function (h) { return [h.date, h.type, h.overall]; }) });
    var saved = "";
    if (type === "Full mock") {
      if (window.SCORM.report(overall, summary)) saved = "Score saved to your course progress.";
      else if (STANDALONE && window.opener) { try { window.opener.postMessage({ type: "ccl-result", score: overall, summary: summary, row: row }, location.origin); saved = "Score sent to your course page. Keep it open until it shows the result."; } catch (e) {} }
    }
    if (EXAM && type === "Full mock") { try { parent.postMessage({type: "exam-section-done", id: "comm", score: overall, max: 100, detail: sc}, "*"); } catch (e) {} }
    var self = ks.some(function (k) { return (R[k] || []).some(function (x) { return x.self; }); });
    var names = { A: "Reading & listening", B: "Speaking", C: "Grammar", D: "Comprehension" };
    app.innerHTML = '<div class="card hero"><span class="tag">' + esc(type) + '</span><h1>' + overall + '%</h1><p>' + bd[0] + ". " + (saved ? esc(saved) : "") + "</p></div>" +
      (self ? '<div class="note">Some voice items were self-rated because automatic speech scoring was not available.</div>' : "") +
      '<div class="card"><h3 style="margin-bottom:10px">Section scores</h3>' + ks.map(function (k) {
        var b = band(sc[k]);
        return '<div style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><b>Section ' + k + " · " + names[k] + '</b><b>' + sc[k] + '%</b></div><div class="bar"><i style="width:' + sc[k] + "%;background:" + b[1] + '"></i></div></div>';
      }).join("") + '<p class="small muted">Scores are worked out from your answers and your recorded speech. Aim for 75%+ in every section before your test.</p></div>' +
      '<div class="card"><h3 style="margin-bottom:6px">Review your answers</h3>' + ks.map(function (k) { return review(k, R[k]); }).join("") + "</div>" +
      '<div class="row"><button class="btn y" id="home">Back to start</button></div>';
    $("#home").onclick = home;
  }
  function review(k, r) {
    var inner = "";
    if (k === "A") inner = r.map(function (x, i) {
      return '<div style="padding:8px 0;border-top:1px dashed var(--line)"><b>' + (i + 1) + ". " + (x.kind === "read" ? "Read" : "Repeat") + " · " + (x.missed ? "not attempted (time up)" : x.score + "%") + '</b><div class="small" style="margin-top:4px;line-height:1.9">' +
        (x.flags ? wordsHTML(x) : esc(x.text)) + "</div>" + (x.heard ? '<div class="small muted">Heard: ' + esc(x.heard) + "</div>" : "") + (x.url ? '<audio controls src="' + x.url + '"></audio>' : "") + "</div>";
    }).join("");
    if (k === "B") inner = r.map(function (x, i) {
      return '<div style="padding:8px 0;border-top:1px dashed var(--line)"><b>' + (i + 1) + ". " + esc(x.topic) + " · " + (x.missed ? "not attempted" : x.score + "%") + "</b>" + (x.tips ? '<div class="small">' + x.words + " words · " + x.wpm + " wpm · " + x.fillers + " fillers. " + esc(x.tips[0]) + "</div>" : "") +
        (x.heard ? '<div class="small muted">Heard: ' + esc(x.heard) + "</div>" : "") + (x.url ? '<audio controls src="' + x.url + '"></audio>' : "") + "</div>";
    }).join("");
    if (k === "C") inner = r.map(function (x, i) {
      var yours = x.pick == null || x.pick === "" ? "–" : (x.type === "mcq" ? x.opts[x.pick] : x.pick);
      return '<div style="padding:8px 0;border-top:1px dashed var(--line)" class="small"><b>' + (i + 1) + ". " + (x.ok ? "✓" : "✗") + "</b> " + esc(x.q) + (x.say ? '<div class="muted">Audio: <i>' + esc(x.say) + "</i></div>" : "") + '<div>Your answer: <b>' + esc(yours) + "</b>" + (x.spoken ? ' (said: <i>' + esc(x.spoken) + "</i>)" : "") + " · Correct: <b>" + esc(x.rightText) + "</b>" + (x.why ? '<div class="muted">' + esc(x.why) + "</div>" : "") + "</div></div>";
    }).join("");
    if (k === "D") inner = r.map(function (x, i) {
      return '<div style="padding:8px 0;border-top:1px dashed var(--line)" class="small"><b>' + (i + 1) + ". " + (x.ok ? "✓" : "✗") + "</b> " + (x.passage ? "<i>" + esc(x.passage) + ":</i> " : "") + esc(x.q) + '<div>Your answer: <b>' + (x.pick == null ? "–" : esc(x.opts[x.pick])) + "</b> · Correct: <b>" + esc(x.opts[x.right]) + "</b>" + (x.why ? '<div class="muted">' + esc(x.why) + "</div>" : "") + "</div></div>";
    }).join("");
    return "<details><summary>Section " + k + "</summary>" + inner + "</details>";
  }

  /* ---------------------------------------------------------------- start */
  window.CCL = { st: st, audioText: audioText, extractAnswer: extractAnswer, words: words, align: align, scoreSentence: scoreSentence, scoreSpeech: scoreSpeech };
  if (EXAM) check(); else home();
})();
