(function () {
  "use strict";
  var C = window.ChiffonCore;
  var lang = localStorage.getItem("chiffon-lang") || "en";
  var favs = JSON.parse(localStorage.getItem("chiffon-favs") || "[]");
  var log = JSON.parse(localStorage.getItem("chiffon-log") || "[]");
  var best = Number(localStorage.getItem("chiffon-quiz-best") || 0);
  var $ = function (id) { return document.getElementById(id); };
  var BN_DIGITS = ["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
  function num(x, d) {
    var s = Number(x).toFixed(d === undefined ? 2 : d);
    if (lang === "bn") s = s.replace(/[0-9]/g, function (c) { return BN_DIGITS[Number(c)]; });
    return s;
  }
  var STR = {
    en: { tagline: "Chiffon is a construction, not a fibre — an offline bilingual guide for Bangladesh's saree shops, boutiques and classrooms.",
      tabs: ["Guide","Types","Planner","Layers","Log","Quiz"], toggle: "বাংলা",
      guideH: "Guide — 8 source-labelled facts", typesH: "Types of chiffon", plannerH: "Fabric planner",
      plannerP: "Pieces × metres per piece, with width and GSM, gives total cloth, area and weight. A chiffon saree is about 6.4 m (7 yards). Price is optional and only yours — none is bundled.",
      layersH: "Layer-opacity model + GSM converter",
      layersP: "A simplified model: if one layer lets T% of light through, n identical layers let T^n through. Hold your cloth to a window to estimate T — this is a planning model, not a lab measurement.",
      logH: "Cloth log (metres)", quizH: "Quiz — 8 questions", dataH: "Your data",
      calc: "Calculate", add: "Add entry", best: "Best score: ", noLog: "No entries yet.",
      future: "Future dates are not accepted.", added: "Entry added.", erased: "All local data erased. Type DELETE was confirmed.",
      imported: "Import complete.", badImport: "Import rejected: invalid file.", exported: "Export downloaded.",
      err: "Please check the highlighted values — every number must be positive." },
    bn: { tagline: "শিফন একটি গঠন, তন্তু নয় — বাংলাদেশের শাড়ির দোকান, বুটিক ও ক্লাসরুমের জন্য অফলাইন দ্বিভাষিক গাইড।",
      tabs: ["গাইড","প্রকার","প্ল্যানার","স্তর","লগ","কুইজ"], toggle: "English",
      guideH: "গাইড — উৎস-চিহ্নিত ৮টি তথ্য", typesH: "শিফনের প্রকার", plannerH: "কাপড় প্ল্যানার",
      plannerP: "পিস × প্রতি পিসে মিটার, প্রস্থ ও GSM সহ, মোট কাপড়, ক্ষেত্রফল ও ওজন দেয়। শিফন শাড়ি প্রায় ৬.৪ মিটার (৭ গজ)। দাম ঐচ্ছিক ও শুধু আপনার — কোনো দাম দেওয়া নেই।",
      layersH: "স্তর-অস্বচ্ছতা মডেল + GSM রূপান্তর",
      layersP: "সরলীকৃত মডেল: এক স্তর T% আলো যেতে দিলে nটি একই স্তর T^n যেতে দেয়। জানালায় কাপড় ধরে T অনুমান করুন — এটি পরিকল্পনার মডেল, ল্যাবের মাপ নয়।",
      logH: "কাপড় লগ (মিটার)", quizH: "কুইজ — ৮টি প্রশ্ন", dataH: "আপনার ডেটা",
      calc: "হিসাব করুন", add: "এন্ট্রি যোগ করুন", best: "সেরা স্কোর: ", noLog: "এখনো কোনো এন্ট্রি নেই।",
      future: "ভবিষ্যতের তারিখ গ্রহণ করা হয় না।", added: "এন্ট্রি যোগ হয়েছে।", erased: "সব স্থানীয় ডেটা মুছে গেছে।",
      imported: "ইমপোর্ট সম্পন্ন।", badImport: "ইমপোর্ট বাতিল: অবৈধ ফাইল।", exported: "এক্সপোর্ট ডাউনলোড হয়েছে।",
      err: "মানগুলো যাচাই করুন — প্রতিটি সংখ্যা ধনাত্মক হতে হবে।" }
  };
  function t() { return STR[lang]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

  function renderFacts() {
    $("facts").innerHTML = C.FACTS.map(function (f) {
      var x = f[lang];
      return '<article class="card"><h3>' + esc(x.t) + "</h3><p>" + esc(x.b) + '</p><p class="src">' + esc(f.src) + "</p></article>";
    }).join("");
  }
  function renderTypes() {
    var q = ($("typeSearch").value || "").toLowerCase();
    var filter = $("typeFilter").value;
    var list = C.TYPES.filter(function (ty) {
      if (filter === "fav" && favs.indexOf(ty.id) < 0) return false;
      if ((filter === "fibre" || filter === "finish") && ty.kind !== filter) return false;
      var hay = (ty.en.n + " " + ty.en.d + " " + ty.bn.n + " " + ty.bn.d).toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    $("typesEmpty").hidden = list.length > 0;
    $("types").innerHTML = list.map(function (ty) {
      var x = ty[lang], fav = favs.indexOf(ty.id) >= 0;
      return '<article class="card"><button type="button" class="favBtn" data-fav="' + ty.id + '" aria-label="favourite">' + (fav ? "★" : "☆") + "</button><h3>" + esc(x.n) + "</h3><p>" + esc(x.d) + "</p></article>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("[data-fav]"), function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-fav"), i = favs.indexOf(id);
        if (i >= 0) favs.splice(i, 1); else favs.push(id);
        localStorage.setItem("chiffon-favs", JSON.stringify(favs));
        renderTypes();
      });
    });
  }
  function renderLog() {
    var totals = C.logTotals(log);
    $("logTotals").innerHTML = "Buy " + num(totals.buy) + " m · Use " + num(totals.use) + " m · Garments out " +
      num(totals.garments) + " m · <strong>Balance " + num(totals.balance) + " m</strong>";
    $("logList").innerHTML = log.length ? log.map(function (e, i) {
      return "<li><span>" + esc(e.date) + " · " + esc(e.kind) + " · " + num(e.metres) + " m" +
        (e.note ? " · " + esc(e.note) : "") + '</span><button type="button" data-del="' + i + '">✕</button></li>';
    }).join("") : '<li class="muted">' + t().noLog + "</li>";
    Array.prototype.forEach.call(document.querySelectorAll("[data-del]"), function (b) {
      b.addEventListener("click", function () {
        log.splice(Number(b.getAttribute("data-del")), 1);
        localStorage.setItem("chiffon-log", JSON.stringify(log));
        renderLog();
      });
    });
  }
  var quizIdx = 0, quizScore = 0, quizDone = false;
  function renderQuiz() {
    $("quizBest").textContent = t().best + num(best, 0) + " / " + num(C.QUIZ.length, 0);
    var box = $("quizBox");
    if (quizDone) {
      box.innerHTML = '<div class="card"><h3>' + num(quizScore, 0) + " / " + num(C.QUIZ.length, 0) +
        '</h3><button type="button" id="quizRestart">↻</button></div>';
      $("quizRestart").addEventListener("click", function () { quizIdx = 0; quizScore = 0; quizDone = false; renderQuiz(); });
      return;
    }
    var item = C.QUIZ[quizIdx][lang];
    box.innerHTML = '<div class="card"><p class="muted">' + num(quizIdx + 1, 0) + " / " + num(C.QUIZ.length, 0) +
      "</p><h3>" + esc(item.q) + "</h3>" + item.o.map(function (o, i) {
        return '<button type="button" class="quizOpt" data-opt="' + i + '">' + esc(o) + "</button>";
      }).join("") + "</div>";
    Array.prototype.forEach.call(box.querySelectorAll(".quizOpt"), function (b) {
      b.addEventListener("click", function () {
        var pick = Number(b.getAttribute("data-opt"));
        if (pick === item.a) { quizScore++; b.classList.add("right"); } else b.classList.add("wrong");
        setTimeout(function () {
          quizIdx++;
          if (quizIdx >= C.QUIZ.length) {
            quizDone = true;
            if (quizScore > best) { best = quizScore; localStorage.setItem("chiffon-quiz-best", String(best)); }
          }
          renderQuiz();
        }, 450);
      });
    });
  }
  function applyLang() {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    $("tagline").textContent = t().tagline;
    $("langToggle").textContent = t().toggle;
    Array.prototype.forEach.call(document.querySelectorAll("#tabs button"), function (b, i) { b.textContent = t().tabs[i]; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      var k = el.getAttribute("data-i18n"); if (t()[k]) el.textContent = t()[k];
    });
    renderFacts(); renderTypes(); renderLog(); renderQuiz();
  }
  Array.prototype.forEach.call(document.querySelectorAll("#tabs button"), function (b) {
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(document.querySelectorAll("#tabs button"), function (x) { x.classList.remove("active"); });
      Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      $("tab-" + b.getAttribute("data-tab")).classList.add("active");
    });
  });
  $("langToggle").addEventListener("click", function () {
    lang = lang === "en" ? "bn" : "en";
    localStorage.setItem("chiffon-lang", lang);
    applyLang();
  });
  $("typeSearch").addEventListener("input", renderTypes);
  $("typeFilter").addEventListener("change", renderTypes);
  $("planForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var r = C.planFabric(Number($("planPieces").value), Number($("planMetres").value),
      Number($("planWidth").value), Number($("planGsm").value),
      $("planPrice").value === "" ? null : Number($("planPrice").value));
    $("planOut").innerHTML = r.error ? t().err :
      "Total cloth: <strong>" + num(r.totalMetres) + " m</strong> · Area: " + num(r.areaM2) +
      " m² · Weight: <strong>" + num(r.weightKg) + " kg</strong> (" + num(r.kgPerPiece, 3) + " kg/piece)" +
      (r.cost !== undefined ? " · Cost: Tk " + num(r.cost) + " (Tk " + num(r.costPerPiece) + "/piece)" : "");
  });
  $("layerForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var m = C.layerModel(Number($("layerT").value), Number($("layerN").value), Number($("gsmInput").value));
    var g = C.gsmToOzPerYd2(Number($("gsmInput").value));
    $("layerOut").innerHTML = (m.error || g.error) ? t().err :
      num(m.layers, 0) + " layer(s) at " + num(m.singlePct, 0) + "% each: light through <strong>" +
      num(m.totalTransmittancePct, 1) + "%</strong> · opacity " + num(m.opacityPct, 1) +
      "% · stacked " + num(m.stackedGsm, 0) + " GSM (" + m.band + ") · " +
      num(Number($("gsmInput").value), 0) + " GSM = " + num(g.oz) + " oz/yd\u00b2";
  });
  $("logDate").value = new Date().toISOString().slice(0, 10);
  $("logForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var entry = { date: $("logDate").value, kind: $("logKind").value,
      metres: Number($("logMetres").value), note: $("logNote").value.trim() };
    var err = C.validateLogEntry(entry, new Date().toISOString().slice(0, 10));
    if (err) { $("logMsg").textContent = err === "future" ? t().future : t().err; return; }
    log.push(entry);
    localStorage.setItem("chiffon-log", JSON.stringify(log));
    $("logMsg").textContent = t().added;
    renderLog();
  });
  $("exportBtn").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify({ app: "chiffon-bd", log: log }, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "chiffon-bd-export.json"; a.click();
    URL.revokeObjectURL(a.href);
    $("dataMsg").textContent = t().exported;
  });
  $("importFile").addEventListener("change", function () {
    var f = $("importFile").files[0]; if (!f) return;
    f.text().then(function (txt) {
      try {
        var obj = JSON.parse(txt);
        if (C.validateImport(obj, new Date().toISOString().slice(0, 10))) throw new Error("invalid");
        log = obj.log;
        localStorage.setItem("chiffon-log", JSON.stringify(log));
        renderLog();
        $("dataMsg").textContent = t().imported;
      } catch (e) { $("dataMsg").textContent = t().badImport; }
    });
  });
  $("eraseBtn").addEventListener("click", function () {
    if (window.prompt("Type DELETE to erase all local chiffon-bd data") !== "DELETE") return;
    log = []; favs = []; best = 0;
    ["chiffon-log", "chiffon-favs", "chiffon-quiz-best"].forEach(function (k) { localStorage.removeItem(k); });
    renderTypes(); renderLog(); renderQuiz();
    $("dataMsg").textContent = t().erased;
  });
  applyLang();
})();
