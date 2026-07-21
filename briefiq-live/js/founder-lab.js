/* ============================================================
   BriefIQ — Founder Model Lab (owner-only)
   Runs the SAME brief across BriefIQ AI (offline) + Claude + GPT + Gemini,
   and tracks the three things a founder needs to compare providers:
     • Reliability  — did it return usable, parseable output? (+ rolling success %)
     • Response time — wall-clock ms per model
     • Cost         — estimated USD from real token usage × published rates
   Plus a side-by-side of the actual output so quality can be eyeballed.

   Not user-facing: gated behind isFounder(). Uses the user's OWN keys
   (BYOK) client-side — never platform keys. Pricing is approximate and
   editable in PRICING below (USD per 1M tokens; verify against provider
   pricing pages before quoting anyone).
   ============================================================ */
const FounderLab = (function(){
  "use strict";

  const MODELS = [
    {id:"local",     label:"BriefIQ AI",  sub:"offline engine"},
    {id:"anthropic", label:"Claude",      sub:"Anthropic"},
    {id:"openai",    label:"GPT",         sub:"OpenAI"},
    {id:"gemini",    label:"Gemini",      sub:"Google"}
  ];

  /* Approximate list prices, USD per 1M tokens {in, out}. Update as pricing changes. */
  const PRICING = {
    local:     {in:0,    out:0},
    anthropic: {in:3,    out:15},    // Claude Sonnet-class
    openai:    {in:2.5,  out:10},    // GPT-class
    gemini:    {in:1.25, out:5}      // Gemini Pro-class
  };

  const STATS_KEY = "briefiq_model_stats";   // rolling reliability: {id:{runs,ok}}

  function loadStats(){ try{ return JSON.parse(localStorage.getItem(STATS_KEY))||{}; }catch(e){ return {}; } }
  function recordStat(id, ok){
    const s = loadStats();
    s[id] = s[id] || {runs:0, ok:0};
    s[id].runs++; if(ok) s[id].ok++;
    try{ localStorage.setItem(STATS_KEY, JSON.stringify(s)); }catch(e){}
  }
  function reliability(id){
    const s = loadStats()[id];
    return s && s.runs ? Math.round(100*s.ok/s.runs) : null;
  }

  function estCost(id, usage){
    if(!usage) return null;
    const p = PRICING[id]; if(!p) return null;
    return (usage.in/1e6)*p.in + (usage.out/1e6)*p.out;
  }

  /* Run one model, timed, never throwing. Returns a uniform metric row. */
  async function runOne(model, inputs, modeKey){
    const t0 = performance.now();
    try{
      if(model.id === "local"){
        const A = analyse(inputs);                       // offline engine
        const ms = Math.round(performance.now()-t0);
        const sections = A ? document.querySelectorAll : null; // count via known shape below
        const secCount = A ? countLocalSections(A) : 0;
        recordStat("local", !!A);
        return {model, ok:!!A, ms, usage:null, cost:0, sections:secCount,
          preview: A ? (A.snapshot?.plain||"").slice(0,220) : "", raw:A, error:A?null:"engine returned nothing"};
      }
      const r = await AIRouter.run(model.id, inputs, modeKey);
      const ms = Math.round(performance.now()-t0);
      const ok = !!(r && r.ok);
      recordStat(model.id, ok);
      const secCount = r && r.json ? Object.keys(r.json).length : 0;
      return {model, ok, ms, usage:r&&r.usage||null, cost:estCost(model.id, r&&r.usage),
        sections:secCount,
        preview: r && r.json ? (JSON.stringify(r.json.diagnosis||r.json).slice(0,220)) : (r&&r.text||"").slice(0,220),
        raw:r, error: ok?null:(r&&r.error||"failed")};
    }catch(e){
      recordStat(model.id, false);
      return {model, ok:false, ms:Math.round(performance.now()-t0), usage:null, cost:null, sections:0, preview:"", raw:null, error:String(e.message||e).slice(0,180)};
    }
  }

  function countLocalSections(A){
    // count the substantive sections the offline engine produces
    let n=0; ["contextIntel","snapshot","solutions","realAsk","bizProblem","commsProblem","audience",
      "insights","terrs","ideas","best3","sba","budget","team","identity","packaging","social",
      "influencers","challenge","notes","deck","miss","qs"].forEach(k=>{ if(A[k]) n++; });
    return n;
  }

  /* Run all four (skips AI models with no key, marking them clearly). */
  async function runAll(inputs, modeKey){
    const keys = (typeof AIRouter!=="undefined") ? AIRouter.keys() : {};
    const jobs = MODELS.map(m=>{
      if(m.id!=="local" && !keys[m.id]){
        return Promise.resolve({model:m, ok:null, ms:null, usage:null, cost:null, sections:0, preview:"", raw:null, error:"no key — add in AI Settings"});
      }
      return runOne(m, inputs, modeKey);
    });
    return Promise.all(jobs);
  }

  /* ---- rendering ---- */
  const money = c => c==null ? "—" : (c===0 ? "$0" : ("$"+(c<0.01?c.toFixed(4):c.toFixed(3))));
  const ms = m => m==null ? "—" : (m<1000 ? m+"ms" : (m/1000).toFixed(1)+"s");

  function relCell(row){
    if(row.ok===null) return `<span style="color:#8a8a83">no key</span>`;
    const roll = reliability(row.model.id);
    const badge = row.ok ? `<span style="color:#00A651;font-weight:700">✓ ok</span>` : `<span style="color:#E8262B;font-weight:700">✗ fail</span>`;
    return badge + (roll!=null ? ` <span style="color:#8a8a83;font-size:11px">(${roll}% over ${loadStats()[row.model.id].runs})</span>` : "");
  }

  function render(rows){
    const winner = rows.filter(r=>r.ok).sort((a,b)=>(a.ms||1e9)-(b.ms||1e9))[0];
    const head = `<tr>
      <th style="text-align:left">Model</th><th>Reliability</th><th>Response time</th>
      <th>Tokens (in/out)</th><th>Est. cost</th><th>Sections</th></tr>`;
    const body = rows.map(r=>{
      const fastest = winner && r===winner;
      return `<tr>
        <td style="text-align:left"><b>${esc(r.model.label)}</b> <span style="color:#8a8a83;font-size:11px">${esc(r.model.sub)}</span>${fastest?' <span style="color:#00A651;font-size:10px;font-weight:700">FASTEST</span>':''}</td>
        <td style="text-align:center">${relCell(r)}</td>
        <td style="text-align:center;font-family:var(--mono)">${ms(r.ms)}</td>
        <td style="text-align:center;font-family:var(--mono);font-size:11px">${r.usage?`${r.usage.in}/${r.usage.out}`:"—"}</td>
        <td style="text-align:center;font-family:var(--mono)">${money(r.cost)}</td>
        <td style="text-align:center">${r.sections||"—"}</td></tr>`;
    }).join("");
    const previews = rows.map(r=>`
      <div style="border:1.5px solid #111;border-radius:12px;padding:14px;margin-top:10px">
        <div style="font-family:var(--mono);font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#8a8a83;margin-bottom:6px">${esc(r.model.label)} — output preview</div>
        <div style="font-size:12.5px;color:#33322e;line-height:1.5">${r.ok===null?`<span style="color:#8a8a83">Skipped — ${esc(r.error||"no key")}</span>`:r.ok?esc(r.preview||"(empty)"):`<span style="color:#E8262B">${esc(r.error||"failed")}</span>`}</div>
      </div>`).join("");
    return `<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;min-width:560px" class="lab-table">${head}${body}</table></div>
      <p style="font-size:11px;color:#8a8a83;margin:10px 0 0">Cost is estimated from real token usage × approximate list prices (edit in js/founder-lab.js). Reliability shows this run + rolling success rate across all Model Lab runs on this device.</p>
      ${previews}`;
  }

  return { MODELS, runAll, render, reliability, loadStats };
})();
window.FounderLab = FounderLab;
