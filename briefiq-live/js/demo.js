/* ============================================================
   BriefIQ — landing "See it work" live demo.
   Runs the REAL offline engine (analyse()) on a messy sample brief
   and reveals the score, flags and diagnosis. No mockup, no network.
   - Auto-plays once when scrolled into view.
   - Respects prefers-reduced-motion: renders the final state instantly.
   - Fails silent (hides the block) if the engine isn't present.
   ============================================================ */
(function () {
  "use strict";
  var block = document.getElementById("demoBlock");
  if (!block || typeof analyse !== "function") { if (block) block.style.display = "none"; return; }

  var SAMPLE = "Hi team — we need a big viral campaign for our new savings app. Target: everyone in Kenya, especially young people. Budget is tight, about $15k. We want a TVC, radio, billboards, TikTok, influencers AND an activation. Make it premium like Apple but fun like Duolingo. Objectives: awareness, downloads, brand love and sales. Deadline is ASAP — the CEO wants it live before the board meeting. Logo must be big. We'll know a great idea when we see it. Make it award-winning!";

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var A = null;
  try {
    A = analyse({ brief: SAMPLE, market: "Kenya", industry: "Fintech / Banking",
      audience: "Urban Gen Z & young hustlers, 18–28, Nairobi", objective: "", brand: "the app", mode: "full" });
  } catch (e) { block.style.display = "none"; return; }
  if (!A || !A.quality) { block.style.display = "none"; return; }

  var score = A.quality.total;
  var grade = (A.quality.grade && A.quality.grade.label ? A.quality.grade.label : "").toUpperCase();
  var flags = (A.flags || []).slice(0, 5);
  var top = A.solutions && A.solutions.top && A.solutions.top[0] ? A.solutions.top[0].name : "Diagnosis";
  var diagText = (top === "Campaign Development") ? "Campaign — confirmed"
    : top.replace(" Development", "").replace(" Design", "").split(" / ")[0] + " › Campaign";

  function setFinal() {
    $("demoBrief").textContent = SAMPLE;
    $("demoStatus").textContent = "✳ BRIEF HEALTH — DIAGNOSED";
    $("demoScore").textContent = score;
    $("demoGrade").textContent = grade;
    $("demoFlagsK").textContent = flags.length ? (flags.length + " RED FLAG" + (flags.length > 1 ? "S" : "")) : "NO RED FLAGS";
    $("demoFlags").innerHTML = flags.length ? flags.map(function (f) { return "⚑ " + esc(f.title); }).join("<br>") : "None obvious — the risk hides in what's missing.";
    $("demoDiag").textContent = diagText;
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  var played = false;
  function play() {
    if (played) return; played = true;
    if (reduce) { setFinal(); return; }
    // reset
    $("demoBrief").textContent = SAMPLE;
    $("demoStatus").textContent = "✳ BRIEF HEALTH — DIAGNOSING…";
    $("demoScore").textContent = "0"; $("demoGrade").textContent = "";
    $("demoFlagsK").textContent = ""; $("demoFlags").innerHTML = ""; $("demoDiag").textContent = "";
    // 1) count the score up
    setTimeout(function () {
      var v = 0, step = Math.max(1, Math.round(score / 17));
      var t = setInterval(function () {
        v = Math.min(score, v + step); $("demoScore").textContent = v;
        if (v >= score) { clearInterval(t); $("demoGrade").textContent = grade; $("demoStatus").textContent = "✳ BRIEF HEALTH — DIAGNOSED"; }
      }, 45);
    }, 500);
    // 2) reveal flags one by one
    setTimeout(function () {
      $("demoFlagsK").textContent = flags.length ? (flags.length + " RED FLAG" + (flags.length > 1 ? "S" : "")) : "NO RED FLAGS";
      var i = 0;
      (function next() {
        if (i >= flags.length) return;
        $("demoFlags").innerHTML += (i ? "<br>" : "") + "⚑ " + esc(flags[i].title);
        i++; setTimeout(next, 260);
      })();
    }, 1500);
    // 3) diagnosis
    setTimeout(function () { $("demoDiag").textContent = diagText; }, 1500 + flags.length * 260 + 300);
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { play(); io.disconnect(); } });
    }, { threshold: 0.35 });
    // render final immediately as a safe baseline, then let play() animate on view
    setFinal();
    if (!reduce) { $("demoScore").textContent = "0"; $("demoGrade").textContent = ""; $("demoFlags").innerHTML = ""; $("demoFlagsK").textContent = ""; $("demoDiag").textContent = ""; played = false; }
    io.observe(block);
  } else { setFinal(); }

  var replay = $("demoReplay");
  if (replay) replay.addEventListener("click", function () { played = false; play(); });
})();
