/* ============================================================
   BriefIQ — Site runtime for the approved Claude Design site.
   Faithful port of the design's DCLogic component (routing,
   plan state, rings, reveals, score counter) with the mock
   logic replaced by the real engine:
     runAnalysis  -> drives the hidden compatibility layer that
                     app.js + engine-local.js already power
     login        -> real session (briefiq_session) + registries
     checkout     -> real plan assignment (demo billing)
     pricing      -> owner-managed pricing config when present
   The design's markup and styling are never modified here —
   only text nodes and show/hide state the design itself binds.
   ============================================================ */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const PAGES=["home","how","ai","who","pricing","analyse","login","checkout"];
let plan="pro";                       // checkout selection (design default)

/* ---------------- session / entitlement ---------------- */
function session(){ try{return JSON.parse(localStorage.getItem("briefiq_session"))}catch(e){return null} }
function isFounder(){
  return (typeof Workspace!=="undefined"&&Workspace.isAdmin())||!!sessionStorage.getItem("briefiq_owner_session");
}
function viewAs(){ return (isFounder()||window.__BRIEFIQ_TESTER_VIEWAS)?(localStorage.getItem("briefiq_viewas")||""):""; }
function entitled(){
  const va=viewAs();
  if(va)return va!=="free";                        // founder previewing a plan
  if(isFounder())return true;                      // founder mode: everything, always
  if(window.__BRIEFIQ_FULL_ACCESS) return true;   // tester build: everything unlocked
  const s=session();
  if(s&&["pro","studio","team","agency"].includes(s.plan)) return true;
  if(typeof Workspace!=="undefined"&&Workspace.isAdmin()) return true;   // owner tests full output
  if(s&&typeof AdminUsers!=="undefined"){
    const u=AdminUsers.all().find(x=>x.id===s.id||x.email===s.email);
    if(u&&["pro","studio","team","agency"].includes(u.plan)) return true;
  }
  return false;
}

window.__briefiqEntitled=entitled; window.__briefiqIsFounder=isFounder;
/* ---------------- router (design: go(page)) ---------------- */
function currentPage(){
  const h=(location.hash||"").replace(/^#\/?/,"");
  return PAGES.includes(h)?h:"home";
}
function go(page){ location.hash=page==="home"?"":page; }
function route(){
  const p=currentPage();
  document.querySelectorAll("[data-dcpage]").forEach(el=>{
    if(el.dataset.dcpage===p) el.removeAttribute("hidden"); else el.setAttribute("hidden","");
  });
  document.querySelectorAll("[data-dcring]").forEach(el=>{
    const k=el.dataset.dcring;
    if(k.startsWith("plan-")) return;                       // plan rings handled by setPlan
    el.style.boxShadow=(k===p)?"inset 0 0 0 2.5px #0d0d0d":"none";
  });
  try{window.scrollTo({top:0,behavior:"auto"})}catch(e){}
  updateAuthUI(); setPlan(plan); setupReveals();
}
window.addEventListener("hashchange",route);

/* ---------------- plan state (design: pickPro/pickStudio) ---------------- */
const PLANS={pro:{name:"PRO"},studio:{name:"TEAM"},agency:{name:"AGENCY"}};
function setPlan(p){
  plan=PLANS[p]?p:"pro";
  ["pro","studio","agency"].forEach(k=>document.querySelectorAll('[data-dcring="plan-'+k+'"]').forEach(el=>{
    el.style.boxShadow=(k===plan)?"inset 0 0 0 3px #0d0d0d":"none";
    el.setAttribute("aria-pressed",k===plan?"true":"false");
  }));
  const P=PLANS[plan];
  if($("dcPlanName"))$("dcPlanName").textContent=P.name;
}

/* ---------------- auth ---------------- */
function updateAuthUI(){
  const el=$("dcNavLogin"); if(!el)return;
  const s=session();
  el.textContent=s?("◉ "+(s.name||s.email).split(" ")[0]+" — log out"):"Log in";
}
function doLogin(provider){
  const email=($("dcLoginEmail").value||"").trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    toast(provider==="email"?"Enter your work email first":"Enter your email below to confirm your "+provider+" account (no server on this deployment — with a backend this hands off to real OAuth)");
    $("dcLoginEmail").focus(); return;
  }
  const name=email.split("@")[0].replace(/[._-]+/g," ").replace(/\b\w/g,c=>c.toUpperCase());
  const id="u_"+email.toLowerCase().replace(/[^a-z0-9]+/g,"-");
  localStorage.setItem("briefiq_session",JSON.stringify({id,name,email,provider,at:new Date().toISOString()}));
  try{
    const db=JSON.parse(localStorage.getItem("briefiq_db_v2"))||{version:2,users:[],projects:[]};
    db.users=db.users||[];
    const i=db.users.findIndex(u=>u.id===id||u.email===email);
    if(i>=0)Object.assign(db.users[i],{name,email});else db.users.push({id,name,email});
    localStorage.setItem("briefiq_db_v2",JSON.stringify(db));
  }catch(e){}
  try{
    let list=JSON.parse(localStorage.getItem("briefiq_admin_users"));
    if(!list)list=[{id:"local-user",name:"Local User",email:null,role:"owner",plan:"studio",status:"active",permissions:["analyse","export","ai-keys","agency-room","compare-models"]}];
    const i=list.findIndex(u=>u.id===id||u.email===email);
    if(i>=0)Object.assign(list[i],{name,email,provider});
    else list.push({id,name,email,provider,role:"member",plan:"free",status:"active",permissions:["analyse","export"]});
    localStorage.setItem("briefiq_admin_users",JSON.stringify(list));
  }catch(e){}
  if(typeof Usage!=="undefined")Usage.log("login",{provider});
  toast("Welcome, "+name.split(" ")[0]);
  go("analyse");
}
function logout(){
  if(!confirm("Log out of BriefIQ?"))return;
  localStorage.removeItem("briefiq_session"); updateAuthUI(); toast("Logged out");
}

/* ---------------- waitlist (no billing is connected yet — see Phase 3) ----------------
   Paid plans are not live. This never grants plan access; it only records interest so
   real billing (Stripe Checkout via a serverless function) can notify signups later. */
function joinWaitlist(){
  const email=($("dcPayEmail").value||"").trim()||(session()&&session().email)||"";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast("Enter your email to get notified");$("dcPayEmail").focus();return}
  try{
    const list=JSON.parse(localStorage.getItem("briefiq_waitlist"))||[];
    if(!list.some(w=>w.email===email&&w.plan===plan))list.push({email,plan,at:new Date().toISOString()});
    localStorage.setItem("briefiq_waitlist",JSON.stringify(list));
  }catch(e){}
  // when the backend is live, also persist server-side (fire-and-forget; local copy above is the offline fallback)
  if(window.BriefIQBackend&&BriefIQBackend.enabled())BriefIQBackend.joinWaitlist(email,plan).catch(()=>{});
  if(typeof Usage!=="undefined")Usage.log("waitlist",{plan});
  toast("You're on the list — we'll email you when "+PLANS[plan].name+" launches");
}

/* ---------------- analyse: drive the real engine ---------------- */
const SAMPLE="We need a viral campaign for our new banking app. Target: everyone aged 18–65. Budget: $15k. Launch in 3 weeks. It should feel premium like Apple but fun like Duolingo. Objectives: awareness, downloads, brand love and sales.";
function monthQuota(){
  const ym=new Date().toISOString().slice(0,7);
  let q; try{q=JSON.parse(localStorage.getItem("briefiq_quota"))||{}}catch(e){q={}}
  if(q.ym!==ym)q={ym,n:0};
  return q;
}
function runAnalysis(){
  const text=($("dcBrief").value||"").trim();
  if(!text){toast("Paste a brief first — or load the sample");$("dcBrief").focus();return}
  if(!entitled()){
    const q=monthQuota();
    if(q.n>=3){toast("Free plan: 3 full projects a month — you've used all 3. Pro is unlimited ($20/mo).");setPlan("pro");go("checkout");return}
    q.n++; localStorage.setItem("briefiq_quota",JSON.stringify(q));
  }
  /* copy design inputs into the compatibility layer app.js reads */
  const mkt=$("dcMarket").value;
  $("fCountry").value=(mkt==="__custom")?"Other":mkt;
  $("fModel").value=$("dcModel").value;
  $("fMode").value=$("dcOutput").value;
  $("agentMode").checked=$("dcAgent").checked;
  const ctx=collectAdvanced();                   // advanced config -> engine fields + context lines
  $("briefText").value=ctx.length?text+"\n\n[PROJECT CONFIGURATION]\n"+ctx.join("\n"):text;
  $("btnAnalyse").click();                       // app.js: engine, AI routing, save, usage log
}
/* teaser cards fill from the real analysis whenever app.js renders one */
function fillTeaser(){
  const A=window.__A; if(!A)return;
  $("dcTeaser").removeAttribute("hidden");
  /* score counter — design animation, real number */
  const target=A.quality.total; let v=0;
  if(window.__scoreT)clearInterval(window.__scoreT);
  $("dcScore").textContent="0";
  window.__scoreT=setInterval(()=>{
    v=Math.min(target,v+Math.max(1,Math.round(target/17)));
    $("dcScore").textContent=v;
    if(v>=target)clearInterval(window.__scoreT);
  },45);
  $("dcGrade").textContent=A.quality.grade.label.toUpperCase();
  const n=A.flags.length;
  $("dcFlagsKicker").textContent=n?(n+" RED FLAG"+(n>1?"S":"")):"NO RED FLAGS DETECTED";
  $("dcFlagsList").innerHTML=n
    ?A.flags.map(f=>`<div>⚑ ${esc(f.title)}</div>`).join("")
    :"<div>⚑ None — the problems, if any, hide in what was left out.</div>";
  const top=A.solutions.top[0];
  const short=top.name.replace(" Development","").replace(" Design","").split(" / ")[0];
  $("dcDiagTitle").textContent=(top.name==="Campaign Development")?"Campaign — confirmed":short+" › Campaign";
  $("dcDiagBody").textContent=A.solutions.verdict;
  gateResults();
  setTimeout(()=>$("dcTeaser").scrollIntoView({behavior:"smooth",block:"start"}),150);
}
function gateResults(){
  const full=entitled();
  if(window.__A)$("results").style.display="block";     // free plan showcases the full analysis
  $("dcUpsell").style.display=full?"none":"flex";
  if(!full){
    const t=$("dcUpsell").querySelector("div");
    if(t)t.textContent="Free plan: "+(3-monthQuota().n)+" of 3 projects left this month. Pro: unlimited projects, project memory, production tools & advanced exports.";
  }
}
function esc(s){return String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}

/* ---------------- production intelligence ---------------- */
function advVal(id){                                   // resolved value incl. Other/Custom
  const el=$("adv_"+id); if(!el)return "";
  let v=el.value;
  if(v==="__custom")v=($("advc_"+id)&&$("advc_"+id).value.trim())||"";
  if(el.tagName==="SELECT"&&el.selectedIndex===0&&/^(Not |Auto|Any|None|Open)/.test(el.options[0].textContent))return "";
  return (v||"").trim();
}
function injectProduction(){
  if(typeof ProductionEngine==="undefined")return;
  const old=$("prodResults"); if(old)old.remove();
  const type=advVal("prodtype"); if(!type)return;
  const cfg={type,role:advVal("prodrole"),
    objective:advVal("objective"),audience:advVal("aud")||$("fAudience").value,
    tone:advVal("tone"),format:advVal("format"),duration:advVal("duration"),
    versions:advVal("versions"),platforms:[advVal("platforms"),advVal("distribution")].filter(Boolean).join(", "),
    location:advVal("shootloc"),shootDays:advVal("shootdays"),timeline:advVal("deadline"),
    talent:advVal("talent"),casting:advVal("casting"),vo:advVal("vo"),subtitles:advVal("subtitles"),
    music:advVal("music"),equipment:advVal("equipment"),usage:advVal("usage"),
    licensing:advVal("licensing"),territory:advVal("territory"),approval:advVal("approval"),
    prodBudget:advVal("prodbud"),mediaBudget:advVal("mediabud"),currency:advVal("currency"),
    budgetText:$("fBudget").value};
  const w=document.createElement("div"); w.id="prodResults";
  w.innerHTML=entitled()?`<div class="sec" style="background:#0d0d0d"><div class="sec-head"><span class="sec-num" style="color:#3DFF7E">✳</span><h2 style="color:#f2efe8">Production Intelligence — ${esc(type)}</h2></div><div class="lede" style="color:#b9b6ad">Nineteen production sections generated from your configuration. Offline, no keys needed.</div></div>`+ProductionEngine.analyse(cfg)
    :`<div class="sec"><div class="sec-head"><span class="sec-num">P·01–P·19</span><h2>Production Planning Tools</h2></div><div class="lede">Treatment, script direction, storyboard framework, shot list, recce plan, budget breakdown, timeline and client approval deck — generated for ${esc(type)}. Production tools are part of Pro.</div><span class="advpill" data-dc-click="goCheckoutPro">🔒 Unlock with Pro — $20/mo</span></div>`;
  const exp=document.querySelector("#results #export");
  if(exp&&exp.closest(".sec"))exp.closest(".sec").before(w); else $("results").appendChild(w);
  mobileAccordions();
}
/* ---------------- intelligent relevance engine ----------------
   Tiers every rendered section (Required / Recommended / Optional)
   from project type + deliverables + role + mode, reorders so the
   relevant appears first, hides the rest behind manual toggles. */
const REL_CORE=["snapshot","realask","reality","redflags","missing","solutions","rolelens","challenge","questions","oppgap","learnbest"];
const REL={
 packaging:{label:"Packaging Design",req:["branding","packaging","audience","deepinsights","inspiration"],rec:["insights","territories","identity","marketintel","evidence","learnbest"]},
 production:{label:"Production",req:["cdnotes","insights","territories","ideas","budget","team"],rec:["audience","evidence","inspiration"]},
 social:{label:"Social Media Strategy",req:["audience","social","influencers","ideas","deepinsights"],rec:["insights","territories","inspiration","evidence"]},
 identity:{label:"Brand Identity",req:["branding","identity","audit","territories","sba"],rec:["insights","audience","inspiration","evidence","learnbest"]},
 digital:{label:"Digital / UX",req:["ux","audience","deepinsights","branding"],rec:["insights","territories","evidence"]},
 influencer:{label:"Influencer Campaign",req:["influencers","audience","social","ideas"],rec:["insights","evidence","inspiration"]},
 strategy:{label:"Brand / Comms Strategy",req:["bizproblem","commsproblem","marketintel","oppgap","territories","deepinsights","insights"],rec:["audience","evidence","learnbest","sba"]},
 campaign:{label:"Campaign",req:["insights","territories","ideas","audience","evidence"],rec:["branding","social","budget","inspiration","learnbest","cdnotes"]}};
function relProfile(){
  const pt=(advVal("ptype")||"").toLowerCase(), mode=$("fMode").value;
  if(advVal("prodtype"))return"production";
  if(/packaging/.test(pt)||mode==="packaging")return"packaging";
  if(/social|content strategy|community/.test(pt)||mode==="social")return"social";
  if(/identity|rebrand/.test(pt)||mode==="identity")return"identity";
  if(/website|app design/.test(pt))return"digital";
  if(/influencer/.test(pt)||mode==="influencer")return"influencer";
  if(/brand strategy|communication|research/.test(pt)||mode==="brand")return"strategy";
  const top=((window.__A||{}).solutions||{top:[{name:""}]}).top[0].name.toLowerCase();
  if(/packaging/.test(top))return"packaging";if(/social|content/.test(top))return"social";
  if(/identity|brand positioning|rebrand/.test(top))return"identity";if(/influencer/.test(top))return"influencer";
  return"campaign";
}
let __relBusy=false;
function relevanceApply(){
  const R=$("results"); if(!window.__A||!R.querySelector(".sec"))return;
  __relBusy=true;
  try{
    const prof=relProfile(), cfg=REL[prof];
    const ov=JSON.parse(localStorage.getItem("briefiq_rel_"+prof)||"{}");
    const secs=[...R.children].filter(n=>n.classList&&n.classList.contains("sec"));
    const tier=el=>{const id=el.id||"";
      if(id==="export")return 3;
      if(REL_CORE.includes(id)||cfg.req.includes(id))return 0;
      if(cfg.rec.includes(id))return 1; return 2;};
    const old=$("relCard"); if(old)old.remove();
    const opt=[],recs=[];
    secs.sort((a,b)=>tier(a)-tier(b)).forEach(el=>{
      const t=tier(el), show=ov[el.id]!=null?ov[el.id]:(t<2);
      el.classList.toggle("rel-off",!show&&t===2);
      el.classList.toggle("rel-min",t===1&&show&&ov[el.id]==null);
      if(t===2)opt.push(el); if(t===1)recs.push(el);
      R.appendChild(el);                       // reorder: req→rec→opt→export
    });
    const pr=$("prodResults"); if(pr)R.insertBefore(pr,$("export"));
    const card=document.createElement("div"); card.className="sec"; card.id="relCard";
    card.innerHTML=`<div class="sec-head"><span class="sec-num">◎</span><h2>Tuned for: ${cfg.label}</h2></div>
      <div class="lede">${REL_CORE.length+cfg.req.length} required sections first · ${recs.length} recommended (collapsed — tap to open) · ${opt.length} optional hidden. Toggle anything:</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">${opt.map(el=>{
        const ttl=(el.querySelector("h2")||{}).textContent||el.id;
        const on=!el.classList.contains("rel-off");
        return `<span class="advpill${on?" on":""}" data-rel="${el.id}">Show ${esc(ttl)}</span>`}).join("")}
      <span class="advpill" data-rel="__all">Show everything</span></div>`;
    const nav=R.querySelector(".secnav");
    R.insertBefore(card,nav?nav.nextSibling:R.firstChild.nextSibling);
    card.onclick=e=>{
      const p=e.target.closest("[data-rel]"); if(!p)return;
      __relBusy=true;
      if(p.dataset.rel==="__all"){R.querySelectorAll(".sec.rel-off,.sec.rel-min").forEach(s=>{s.classList.remove("rel-off","rel-min");ov[s.id]=1});p.remove();}
      else{const s=$(p.dataset.rel), on=s.classList.toggle("rel-off");p.classList.toggle("on",!on);ov[p.dataset.rel]=on?0:1;}
      localStorage.setItem("briefiq_rel_"+prof,JSON.stringify(ov));
      __relBusy=false;
    };
  }finally{setTimeout(()=>__relBusy=false,0);}
}
document.addEventListener("click",e=>{
  const c=e.target.closest(".sp-choose");
  if(c&&typeof SparringEngine!=="undefined"){SparringEngine.Profile.choose(c.dataset.rung);c.classList.add("on");c.textContent="✓ Chosen — remembered";toast("Noted: "+c.dataset.rung+" — your patterns update with every choice");return;}
  const h=e.target.closest(".sec.rel-min .sec-head");
  if(h)h.parentElement.classList.remove("rel-min");
});

/* ---------------- PDF export (print-to-PDF: offline, no libraries) ---------------- */
function exportPdf(){
  if(!window.__A){toast("Run an analysis first — then export it as PDF");return}
  const old=$("printRoot"); if(old)old.remove();
  const w=document.createElement("div"); w.id="printRoot";
  const brand=$("fBrand").value||$("fClient").value||"";
  w.innerHTML=`<div class="pr-head"><div style="font-family:'Archivo Black';font-size:26px;letter-spacing:-1px;color:#1B4BFF">briefiq<span style="color:#FF4D00">.</span></div>
    <div style="font-family:'Space Mono';font-size:9.5px;letter-spacing:2px;margin-top:4px">CREATIVE INTELLIGENCE REPORT · ${esc(new Date().toLocaleDateString())}${brand?" · "+esc(brand.toUpperCase()):""} · BRIEF QUALITY ${window.__A.quality.total}/100 (${esc(window.__A.quality.grade.label.toUpperCase())})</div></div>`;
  const clone=$("results").cloneNode(true);
  clone.removeAttribute("id"); clone.style.display="block";
  clone.querySelectorAll(".rel-off").forEach(s=>s.remove());                 // respect hidden-optional choices
  clone.querySelectorAll(".rel-min,.closed").forEach(s=>s.classList.remove("rel-min","closed")); // expand everything
  clone.querySelectorAll(".secnav,#relCard,button,.advpill,.sp-choose,#dcDeepSpar,[data-dc-click]").forEach(x=>x.remove());
  clone.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));
  w.appendChild(clone);
  document.body.appendChild(w);
  document.body.classList.add("printing-report");
  let cleaned=false;
  const done=()=>{if(cleaned)return;cleaned=true;document.body.classList.remove("printing-report");w.remove();};
  window.addEventListener("afterprint",done,{once:true});
  try{window.print();}catch(e){done();toast("Print blocked — use your browser's Print → Save as PDF");return}
  setTimeout(done,60000);                                                    // safety net if afterprint never fires
}
function addPdfButton(){
  const ex=$("export");
  if(!ex||ex.querySelector(".btn-pdf"))return;
  const b=document.createElement("button");
  b.className="btn primary btn-pdf"; b.textContent="⬇ Export PDF";
  b.addEventListener("click",exportPdf);
  (ex.querySelector(".btn")?ex.querySelector(".btn").parentElement:ex).appendChild(b);
}

/* ---------------- media strategy engine ---------------- */
function injectMedia(){
  if(typeof MediaEngine==="undefined"||!window.__A)return;
  const old=$("mdResults"); if(old)old.remove();
  const cfg={country:$("fCountry").value,audience:$("fAudience").value,
    objective:advVal("objective")||$("fObjective").value,budget:$("fBudget").value,
    mediaBudget:advVal("mediabud"),brief:$("briefText").value.slice(0,600)};
  const w=document.createElement("div"); w.id="mdResults";
  w.innerHTML='<div class="sec" style="background:#0d0d0d"><div class="sec-head"><span class="sec-num" style="color:#3DFF7E">✳</span><h2 style="color:#f2efe8">Media Strategy — how the work reaches people</h2></div><div class="lede" style="color:#8a877e">The idea is half the job. M·01–M·10 map the other half: channels, mix, budget and buying — tuned to this market, audience and objective.</div></div>'
    +MediaEngine.analyse(cfg);
  const ux=$("uxResults"), cx=$("cxResults");
  if(ux)ux.after(w); else if(cx)cx.after(w); else $("results").prepend(w);
  mobileAccordions();
}

/* ---------------- universal output framework ---------------- */
function injectUniversal(){
  if(typeof UniversalEngine==="undefined"||!window.__A)return;
  const old=$("uxResults"); if(old)old.remove();
  const cfg={brand:$("fBrand").value,audience:$("fAudience").value,country:$("fCountry").value,
    objective:advVal("objective")||$("fObjective").value,mode:$("fMode").value,
    ptype:advVal("ptype"),prodType:advVal("prodtype")};
  const w=document.createElement("div"); w.id="uxResults";
  w.innerHTML=UniversalEngine.analyse(window.__A,cfg);
  const cx=$("cxResults"), sp=$("spResults");
  if(cx)cx.after(w); else if(sp)sp.after(w); else $("results").prepend(w);
  mobileAccordions();
}

/* ---------------- cultural insight engine ---------------- */
function injectCultural(){
  if(typeof CulturalEngine==="undefined"||!window.__A)return;
  const old=$("cxResults"); if(old)old.remove();
  const cfg={country:$("fCountry").value,audience:$("fAudience").value};
  const w=document.createElement("div"); w.id="cxResults";
  w.innerHTML=CulturalEngine.analyse(cfg);
  const sp=$("spResults");
  if(sp)sp.after(w); else $("results").prepend(w);
  mobileAccordions();
}

/* ---------------- creative sparring partner ---------------- */
function injectSparring(){
  if(typeof SparringEngine==="undefined"||!window.__A)return;
  const old=$("spResults"); if(old)old.remove();
  SparringEngine.annotateRefs($("results"));SparringEngine.annotateIdeas($("results"));
  if(!$("dcSparring")||!$("dcSparring").checked)return;
  const cfg={role:advVal("role")||advVal("prodrole"),industry:advVal("industry"),
    mode:$("fMode").value,prodType:advVal("prodtype"),budget:$("fBudget").value,
    maturity:$("fMaturity").value,brand:$("fBrand").value,audience:$("fAudience").value,
    objective:advVal("objective")};
  const w=document.createElement("div"); w.id="spResults";
  w.innerHTML=`<div class="sec" style="background:#1500FF"><div class="sec-head"><span class="sec-num" style="color:#3DFF7E">✳</span><h2 style="color:#fff">Sparring Partner — challenge first, answers second</h2></div><div class="lede" style="color:#b9c2ff">BriefIQ is not here to hand you answers a chatbot could. Work through the challenges below, then read the report as a second opinion — not a script.</div><div style="margin-top:14px"><span id="dcDeepSpar" style="display:inline-block;background:#3DFF7E;color:#0d0d0d;border-radius:100px;padding:11px 22px;font-weight:700;font-size:13.5px;cursor:pointer">⚡ Deepen with AI — brief-specific sparring</span><span style="margin-left:12px;font-family:'Space Mono';font-size:9.5px;letter-spacing:1px;color:#b9c2ff">USES YOUR OWN KEY · NEEDS INTERNET</span></div></div>`
    +SparringEngine.analyse(window.__A,cfg);
  if(!entitled()){
    const prof=w.querySelector("#sp-profile");
    if(prof)prof.innerHTML='<div class="sec-head"><span class="sec-num">S·07</span><h2>Your Thinking Profile</h2></div><div class="lede">Project Memory is a Pro feature — BriefIQ learns your patterns, blind spots and chosen routes across projects.</div><span class="advpill" data-dc-click="goCheckoutPro">🔒 Unlock with Pro — $20/mo</span>';
  }
  $("results").prepend(w);
  $("dcDeepSpar").addEventListener("click",()=>aiDeepSparring(cfg));
  mobileAccordions();
}
/* AI-powered deep sparring: the user's own model, prompted as a coach — never an answer machine */
async function aiDeepSparring(cfg){
  const btn=$("dcDeepSpar");
  if(!navigator.onLine){toast("You're offline — AI sparring needs internet. The offline challenges above still apply.");return}
  if(typeof AIRouter==="undefined"){toast("AI router unavailable");return}
  const provs=AIRouter.configured();
  if(!provs.length){toast("Add a ChatGPT, Claude or Gemini key first (AI KEYS link below the buttons) — your key stays in your browser.");return}
  const sel=$("dcModel").value, p=provs.find(x=>x.id===sel)||provs[0];
  const A=window.__A;
  btn.textContent="⚡ "+p.label.split(" ")[0]+" is sparring…"; btn.style.opacity=".6"; btn.style.pointerEvents="none";
  const system="You are a ruthless but constructive senior strategist and creative director acting as a SPARRING PARTNER. Never hand finished answers: challenge, provoke, and coach. Be specific to THIS brief — no generic advice. Markdown, under 550 words.";
  const user=`BRIEF:\n${$("briefText").value.slice(0,4000)}\n\nENGINE FINDINGS: quality ${A.quality.total}/100 (${A.quality.grade.label}); red flags: ${(A.flags||[]).map(f=>f.title).join("; ")||"none"}; diagnosed solution: ${A.solutions.top[0].name}.\nUSER ROLE: ${cfg.role||"unspecified"}. INDUSTRY: ${cfg.industry||"unspecified"}.\n\nReturn exactly these sections:\n## Three assumptions to kill\n## The six provocations that matter most here (question → brief-specific answer)\n## The safe idea everyone will suggest — and why it fails\n## The boldest executable version\n## What a Cannes juror would say · What an ordinary consumer would say\n## One uncomfortable question for the ${cfg.role||"team"}`;
  try{
    const raw=await p.call({system,user,key:AIRouter.keys()[p.id]});
    const txt=typeof raw==="string"?raw:(raw&&(raw.text||raw.content||JSON.stringify(raw)));
    const html=esc(txt).replace(/^## (.*)$/gm,"<h3 style='font-family:var(--display);text-transform:uppercase;font-size:19px;margin:18px 0 8px;color:#2b2b28'>$1</h3>")
      .replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/^[-•] (.*)$/gm,"<div style='padding:4px 0 4px 14px'>— $1</div>").replace(/\n\n/g,"<p></p>");
    const old=$("sp-ai"); if(old)old.remove();
    const d=document.createElement("div");
    d.innerHTML=`<div class="sec" id="sp-ai"><div class="sec-head"><span class="sec-num">S·AI</span><h2>Deep Sparring — ${esc(p.label)}</h2></div><div class="lede">Your model, prompted as a coach. It was told to challenge you, not to do your job.</div>${html}</div>`;
    $("spResults").appendChild(d.firstChild);
    $("sp-ai").scrollIntoView({behavior:"smooth",block:"start"});
  }catch(e){toast("AI sparring failed ("+String(e).slice(0,80)+") — Manual Mode always works: ⧉ Master Prompt, paste into your AI, paste the answer back.");}
  btn.textContent="⚡ Deepen with AI — brief-specific sparring"; btn.style.opacity="1"; btn.style.pointerEvents="auto";
}
/* collapsible report sections on phones */
function mobileAccordions(){
  if(window.innerWidth>767)return;
  document.querySelectorAll("#results .sec").forEach((s,i)=>{
    if(!s.classList.contains("m-acc")){s.classList.add("m-acc");if(i>0)s.classList.add("closed");}
  });
}
document.addEventListener("click",e=>{
  if(window.innerWidth>767)return;
  const h=e.target.closest("#results .sec.m-acc .sec-head");
  if(h)h.parentElement.classList.toggle("closed");
});
/* app.js writes into #results — watch it to sync teaser + production.
   Mutations caused by our own #prodResults insert/remove are ignored,
   otherwise the injection would re-trigger the observer forever. */
new MutationObserver(muts=>{
  if(__relBusy)return;
  const own=muts.every(m=>[...m.addedNodes,...m.removedNodes].every(n=>n&&(n.id==="prodResults"||n.id==="spResults"||n.id==="cxResults"||n.id==="uxResults"||n.id==="mdResults")));
  if(own)return;
  fillTeaser();
  injectProduction();
  injectSparring();
  injectCultural();
  injectUniversal();
  injectMedia();
  relevanceApply();
  addPdfButton();
  if(typeof Exporter!=="undefined")Exporter.injectUI();
}).observe($("results"),{childList:true});

/* ---------------- offline awareness / PWA ---------------- */
const NET_MODELS={openai:"ChatGPT",anthropic:"Claude",gemini:"Gemini",all:"Run all models",compare:"Compare models"};
function offlineGate(){
  const m=$("dcModel").value;
  if(!navigator.onLine&&NET_MODELS[m]){
    toast("You're offline — "+NET_MODELS[m]+" needs internet. BriefIQ Engine (offline) still gives the full analysis.");
    return true;
  }
  return false;
}
window.addEventListener("offline",()=>toast("Offline — BriefIQ Engine, projects and exports still work. AI models, live links and research need internet."));
window.addEventListener("online",()=>toast("Back online — AI models available again"));
let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;document.querySelectorAll(".installBtn").forEach(b=>b.style.display="");});
function promptInstall(){
  if(deferredInstall){deferredInstall.prompt();deferredInstall=null;}
  else toast(/iPhone|iPad/.test(navigator.userAgent)?"On iPhone/iPad: tap Share → 'Add to Home Screen'":"Open the browser menu and choose 'Install app'");
}
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol)){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}

/* ---------------- pricing: owner-managed config ---------------- */
function applyOwnerPricing(){
  let cfg=null; try{cfg=JSON.parse(localStorage.getItem("briefiq_admin_pricing"))}catch(e){}
  if(!cfg||!cfg.plans||!cfg.plans.length)return;
  const cards=[...$("dcPriceGrid").children];
  cfg.plans.slice(0,cards.length).forEach((p,i)=>{
    const card=cards[i];
    // plan kicker = first child div that isn't the floating badge (position:absolute)
    const kick=[...card.children].find(d=>d.tagName==="DIV"&&!(d.getAttribute("style")||"").includes("position:absolute"));
    const price=card.querySelector("div[style*='Anton']");
    if(kick&&p.plan)kick.textContent=p.plan;
    if(price&&p.amount){
      const per=price.querySelector("span");
      price.firstChild.textContent=p.amount;
      if(per&&p.per!=null)per.textContent=" "+p.per;
    }
    const listWrap=card.querySelector("div[style*='flex:1']");
    if(listWrap&&p.features&&p.features.length){
      const rows=[...listWrap.children];
      if(rows.length){
        const mid=rows[0].outerHTML, last=rows[rows.length-1].outerHTML;
        listWrap.innerHTML=p.features.map((f,j)=>{
          const tpl=j===p.features.length-1?last:mid;
          return tpl.replace(/(<\/span>)[\s\S]*?(<\/div>)$/,"$1"+esc(f)+"$2");
        }).join("");
      }
    }
  });
}

/* ============================================================
   ADVANCED BRIEF CONFIGURATION
   The full pre-analysis configuration set from the classic
   Studio, surfaced inside the approved analyse card. Selects
   whose options the engine understands are cloned from the
   compatibility layer (so values always match app.js/engine);
   every dropdown carries "Other / Custom…" with a free-text
   input. Context-only fields flow into the analysis as a
   [PROJECT CONFIGURATION] block appended to the brief, which
   both the offline engine and the AI prompts read.
   ============================================================ */
const NEUTRAL=/^(|Not specified|Auto-detect|Open|Any|Global$)/;
const ADV=[
 {k:"Project details"},
 {id:"proj",l:"Project name",t:"txt",ph:"e.g. Chapaa launch Q3",ctx:"Project"},
 {id:"client",l:"Client",t:"txt",ph:"e.g. Safari Bank",map:"fClient"},
 {id:"brand",l:"Brand",t:"txt",ph:"e.g. Chapaa App",map:"fBrand"},
 {id:"industry",l:"Industry",t:"sel",clone:"fIndustry",custom:1,map:"fIndustry",customNative:"Other",ctx:"Industry"},
 {id:"prodcat",l:"Product category",t:"txt",ph:"e.g. Mobile money app",ctx:"Product category"},
 {id:"ptype",l:"Project / campaign type",t:"sel",opts:["Auto-detect","Campaign","Brand Identity","Rebrand","Packaging Design","Social Media Strategy","Influencer Campaign","Website Design","App Design","Product Launch","Brand Strategy","Communication Strategy","Content Strategy","Community Building","PR Campaign","Experiential Campaign","Research Project"],custom:1,ctx:"Project type"},
 {id:"region",l:"Region",t:"sel",clone:"fRegion",custom:1,map:"fRegion",ctx:"Region"},
 {id:"cmarket",l:"Custom market (if Other)",t:"txt",ph:"e.g. Morocco",map:"fMarketCustom",ctx:"Market"},
 {id:"lang",l:"Language(s)",t:"txt",ph:"e.g. English + Swahili",map:"fLanguage"},
 {id:"culture",l:"Cultural notes",t:"txt",ph:"Anything to respect or reflect",map:"fCulture"},
 {k:"Your role — the analysis adapts to it"},
 {id:"role",l:"Your role on this project",t:"sel",clone:"fRole",custom:1,map:"fRole",customNative:"Other (custom role)",customMap:"fRoleCustom"},
 {k:"Audience"},
 {id:"aud",l:"Target audience",t:"txt",ph:"e.g. Urban Gen Z, 18–25, Nairobi",map:"fAudience"},
 {id:"audtype",l:"Audience type",t:"sel",clone:"fAudType",custom:1,map:"fAudType",ctx:"Audience type"},
 {id:"segment",l:"Customer segment",t:"sel",opts:["Not specified","New customers","Existing customers","New + existing","B2C","B2B","B2B2C"],custom:1,ctx:"Segment"},
 {id:"age",l:"Age range",t:"txt",ph:"e.g. 18–25",ctx:"Age"},
 {id:"gender",l:"Gender",t:"sel",opts:["Any / mixed","Female-led","Male-led","Non-binary inclusive"],custom:1,ctx:"Gender"},
 {id:"loc",l:"Location",t:"txt",ph:"e.g. Nairobi + Mombasa",ctx:"Location"},
 {id:"income",l:"Income level",t:"sel",opts:["Not specified","Low income","Middle income","Affluent","Mixed"],custom:1,ctx:"Income level"},
 {id:"interests",l:"Interests",t:"txt",ph:"e.g. football, afrobeats, hustle culture",ctx:"Interests"},
 {id:"behav",l:"Behavioural traits",t:"txt",ph:"e.g. price-sensitive, mobile-first",ctx:"Behaviours"},
 {k:"Budget"},
 {id:"budget",l:"Budget range",t:"sel",clone:"fBudget",custom:1,map:"fBudget",ctx:"Budget"},
 {id:"currency",l:"Currency",t:"sel",opts:["Not specified","USD $","EUR €","GBP £","KES KSh","NGN ₦","ZAR R","GHS ₵","EGP £","AED د.إ","INR ₹","IDR Rp","BRL R$","MXN $","JPY ¥"],custom:1,ctx:"Currency"},
 {id:"prodbud",l:"Production budget",t:"txt",ph:"e.g. $8k",ctx:"Production budget"},
 {id:"mediabud",l:"Media budget",t:"txt",ph:"e.g. $7k",ctx:"Media budget"},
 {k:"Campaign"},
 {id:"objective",l:"Objective",t:"sel",clone:"fObjective",custom:1,map:"fObjective",ctx:"Objective"},
 {id:"stage",l:"Campaign stage",t:"sel",opts:["Not specified","New brand","Existing brand","Refresh","Rebrand","New campaign","Existing campaign","Product launch","Market expansion"],custom:1,ctx:"Stage"},
 {id:"deadline",l:"Deadline",t:"txt",ph:"e.g. 3 weeks / 15 Aug",map:"fDeadline",ctx:"Deadline"},
 {id:"tone",l:"Tone of voice",t:"sel",clone:"fTone",extra:["Luxury","Playful","Disruptive","Corporate","Professional","Emotional","Inspirational","Educational"],custom:1,map:"fTone",ctx:"Tone"},
 {id:"channels",l:"Channels",t:"txt",ph:"e.g. TikTok, radio, OOH, WhatsApp",map:"fChannels"},
 {k:"Production — fills the production report (P·01–P·13)"},
 {id:"prodtype",l:"Production type",t:"sel",opts:["Not a production project"].concat(typeof ProductionEngine!=="undefined"?ProductionEngine.TYPE_NAMES:[]),custom:1,ctx:"Production type"},
 {id:"prodrole",l:"Your production role",t:"sel",opts:["Not specified"].concat(typeof ProductionEngine!=="undefined"?ProductionEngine.ROLE_NAMES:[]),custom:1,ctx:"Production role"},
 {id:"format",l:"Format",t:"txt",ph:"e.g. 16:9 + 9:16, 4K",ctx:"Format"},
 {id:"duration",l:"Duration",t:"txt",ph:"e.g. 60s hero + 15s cutdowns",ctx:"Duration"},
 {id:"versions",l:"Number of deliverables",t:"txt",ph:"e.g. 1 hero + 6 cutdowns",ctx:"Deliverables count"},
 {id:"platforms",l:"Platforms",t:"txt",ph:"e.g. TV, YouTube, Instagram, TikTok",ctx:"Platforms"},
 {id:"distribution",l:"Distribution channels",t:"txt",ph:"e.g. paid social + broadcast",ctx:"Distribution"},
 {id:"shootloc",l:"Shoot location",t:"txt",ph:"e.g. Nairobi CBD + studio",ctx:"Shoot location"},
 {id:"shootdays",l:"Number of shoot days",t:"txt",ph:"e.g. 2",ctx:"Shoot days"},
 {id:"talent",l:"Talent requirements",t:"txt",ph:"e.g. 2 leads + 6 extras",ctx:"Talent"},
 {id:"casting",l:"Casting requirements",t:"txt",ph:"e.g. real customers, 20s–30s",ctx:"Casting"},
 {id:"vo",l:"Voice-over",t:"txt",ph:"e.g. female VO, Swahili + English",ctx:"Voice-over"},
 {id:"subtitles",l:"Subtitles",t:"sel",opts:["Not specified","Yes — burned captions","Yes — SRT sidecar","No"],custom:1,ctx:"Subtitles"},
 {id:"music",l:"Music requirements",t:"txt",ph:"e.g. licensed track vs composed",ctx:"Music"},
 {id:"equipment",l:"Equipment requirements",t:"txt",ph:"e.g. gimbal, drone, probe lens",ctx:"Equipment"},
 {id:"postneeds",l:"Post-production requirements",t:"txt",ph:"e.g. grade, VFX cleanup, GFX",ctx:"Post-production"},
 {id:"usage",l:"Usage rights",t:"txt",ph:"e.g. all media, paid + organic",ctx:"Usage rights"},
 {id:"licensing",l:"Licensing period",t:"txt",ph:"e.g. 24 months",ctx:"Licensing period"},
 {id:"territory",l:"Territory",t:"txt",ph:"e.g. East Africa / worldwide",ctx:"Territory"},
 {id:"approval",l:"Approval process",t:"txt",ph:"e.g. CMO final, 2 rounds",ctx:"Approval process"},
 {k:"Deliverables — tap all that apply"},
 {id:"deliv",l:"",t:"pills",wide:1,opts:["Logo","Brand Identity","Packaging","Website","App","Campaign","Social Media","Influencer Toolkit","Photography","Video","Motion Graphics","OOH","Digital Ads","Presentation Deck","PR Materials"]},
 {id:"delivother",l:"Other deliverables",t:"txt",ph:"Anything else…"}
];
const advSaved=(()=>{try{return JSON.parse(localStorage.getItem("briefiq_advcfg"))||{}}catch(e){return{}}})();
function advPersist(){
  const o={};
  ADV.forEach(f=>{if(f.k)return;
    if(f.t==="pills"){o[f.id]=[...document.querySelectorAll("#advcfg .advpill.on")].map(p=>p.textContent);return}
    const el=$("adv_"+f.id); if(el)o[f.id]=el.value;
    const c=$("advc_"+f.id); if(c&&c.value)o[f.id+"__c"]=c.value;
  });
  o.__open=$("advcfg").classList.contains("open");
  localStorage.setItem("briefiq_advcfg",JSON.stringify(o));
}
function buildAdvanced(){
  const runBtn=document.querySelector('[data-dc-click="runAnalysis"]');
  if(!runBtn)return;
  const btnRow=runBtn.parentElement;
  /* market select gains Other / Custom */
  const mk=$("dcMarket");
  if(mk&&![...mk.options].some(o=>o.value==="__custom")){
    const o=document.createElement("option");o.value="__custom";o.textContent="✎ Other / Custom…";mk.appendChild(o);
    mk.addEventListener("change",()=>{if(mk.value==="__custom"){$("advcfg").classList.add("open");$("adv_cmarket").focus();advPersist();}});
  }
  /* "Challenge My Thinking" toggle — same design row as Multi-Agent mode */
  const agentRow=$("dcAgent")&&$("dcAgent").parentElement;
  if(agentRow&&!$("dcSparring")){
    const row=agentRow.cloneNode(false);
    row.innerHTML='<input type="checkbox" id="dcSparring" style="width:18px;height:18px;accent-color:#FF4D00" checked> CHALLENGE MY THINKING — SPARRING PARTNER MODE (CHALLENGES BEFORE ANSWERS)';
    agentRow.after(row);
    if(localStorage.getItem("briefiq_sparring")==="off")$("dcSparring").checked=false;
    row.addEventListener("change",()=>{
      localStorage.setItem("briefiq_sparring",$("dcSparring").checked?"on":"off");
      injectSparring();
    });
  }
  /* Quick Start: role + project type surfaced above advanced (synced to adv_ fields) */
  const qs=document.createElement("div");
  qs.innerHTML='<div class="advcfg open" style="grid-template-columns:1fr 1fr;margin:0"><div class="f"><label>Quick start — your role</label><select id="qsRole"></select></div><div class="f"><label>Project type</label><select id="qsType"></select></div></div>';
  const wrap=document.createElement("div");
  let h='<div class="advcfg-toggle" id="advcfgToggle">✳ ADVANCED CONFIGURATION — PROJECT, ROLE, AUDIENCE, BUDGET, DELIVERABLES <span id="advcfgArrow">▸</span></div><div class="advcfg" id="advcfg">';
  ADV.forEach(f=>{
    if(f.k){h+=`<div class="k">✳ ${f.k}</div>`;return}
    const wide=f.wide?" wide":"";
    if(f.t==="txt"){
      h+=`<div class="f${wide}">${f.l?`<label>${f.l}</label>`:""}<input id="adv_${f.id}" type="text" placeholder="${f.ph||""}"></div>`;
    }else if(f.t==="sel"){
      let opts=[];
      if(f.clone&&$(f.clone))opts=[...$(f.clone).options].map(o=>({v:o.value||o.textContent,t:o.textContent}));
      else opts=(f.opts||[]).map((t,i)=>({v:i===0&&NEUTRAL.test(t)?"":t,t}));
      (f.extra||[]).forEach(t=>opts.push({v:t,t}));
      if(f.custom)opts.push({v:"__custom",t:"✎ Other / Custom…"});
      h+=`<div class="f${wide}"><label>${f.l}</label><select id="adv_${f.id}" data-adv="${f.id}">${opts.map(o=>`<option value="${esc(o.v)}">${esc(o.t)}</option>`).join("")}</select>`+
         (f.custom?`<input id="advc_${f.id}" class="custom" type="text" placeholder="Type your own…">`:"")+`</div>`;
    }else if(f.t==="pills"){
      h+=`<div class="f wide"><div class="pills">${f.opts.map(t=>`<span class="advpill${(advSaved[f.id]||[]).includes(t)?" on":""}">${t}</span>`).join("")}</div></div>`;
    }
  });
  h+="</div>";
  wrap.innerHTML=h;
  btnRow.parentElement.insertBefore(qs,btnRow);
  btnRow.parentElement.insertBefore(wrap,btnRow);
  /* restore saved state */
  ADV.forEach(f=>{if(f.k||f.t==="pills")return;
    const el=$("adv_"+f.id);
    if(el&&advSaved[f.id]!=null)el.value=advSaved[f.id];
    const c=$("advc_"+f.id);
    if(c){if(advSaved[f.id+"__c"])c.value=advSaved[f.id+"__c"];c.classList.toggle("show",el&&el.value==="__custom");}
  });
  if(advSaved.__open)$("advcfg").classList.add("open");
  $("advcfgArrow").textContent=advSaved.__open?"▾":"▸";
  /* quick-start mirrors */
  [["qsRole","adv_role"],["qsType","adv_ptype"]].forEach(([q,a])=>{
    const Q=$(q),A=$(a); Q.innerHTML=A.innerHTML; Q.value=A.value;
    Q.addEventListener("change",()=>{A.value=Q.value;A.dispatchEvent(new Event("change",{bubbles:true}));
      if(Q.value==="__custom"){$("advcfg").classList.add("open");}});
    A.addEventListener("change",()=>Q.value=A.value);
  });
  /* behaviour */
  $("advcfgToggle").addEventListener("click",()=>{
    const p=$("advcfg");p.classList.toggle("open");
    $("advcfgArrow").textContent=p.classList.contains("open")?"▾":"▸";advPersist();
  });
  $("advcfg").addEventListener("change",e=>{
    if(e.target.tagName==="SELECT"){
      const c=$("advc_"+e.target.dataset.adv);
      if(c){c.classList.toggle("show",e.target.value==="__custom");if(e.target.value==="__custom")c.focus();}
    }
    advPersist();
  });
  $("advcfg").addEventListener("input",()=>advPersist());
  $("advcfg").addEventListener("click",e=>{
    if(e.target.classList.contains("advpill")){e.target.classList.toggle("on");advPersist();}
  });
}
/* resolve every field -> engine inputs + context lines; returns lines */
function collectAdvanced(){
  const lines=[];
  if(!$("advcfg"))return lines;
  ADV.forEach(f=>{
    if(f.k||f.t==="pills"||f.id==="delivother")return;
    const el=$("adv_"+f.id); if(!el)return;
    let v=el.value, isCustom=false;
    if(f.t==="sel"&&v==="__custom"){v=($("advc_"+f.id).value||"").trim();isCustom=true;}
    v=(v||"").trim();
    if(!v||(f.t==="sel"&&!isCustom&&NEUTRAL.test([...el.options].find(o=>o.value===el.value)?.textContent||"")&&el.selectedIndex===0))return;
    let mapped=false;
    if(f.map&&$(f.map)){
      if(isCustom){
        if(f.customNative&&[...$(f.map).options].some(o=>(o.value||o.textContent)===f.customNative)){
          $(f.map).value=f.customNative;
          if(f.customMap&&$(f.customMap)){$(f.customMap).value=v;mapped=true;}
        }
      }else if(f.t==="sel"){
        $(f.map).value=v; mapped=($(f.map).value===v);
      }else{
        $(f.map).value=v; mapped=true;
      }
    }
    if(f.ctx&&(!mapped||isCustom))lines.push(f.ctx+": "+v);
    else if(f.ctx&&mapped&&f.id==="proj")lines.push(f.ctx+": "+v);
  });
  /* deliverables: pills + free text -> fDeliverables */
  const picks=[...document.querySelectorAll("#advcfg .advpill.on")].map(p=>p.textContent);
  const other=($("adv_delivother")&&$("adv_delivother").value.trim())||"";
  const all=picks.concat(other?[other]:[]);
  if(all.length&&$("fDeliverables"))$("fDeliverables").value=all.join(", ");
  /* custom market pairs with the main MARKET select */
  if($("dcMarket").value==="__custom"&&$("adv_cmarket")&&!$("adv_cmarket").value.trim())
    lines.push("Market: custom (unspecified)");
  return lines;
}

/* ---------------- toast ---------------- */
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}

/* ---------------- reveals (design's setupReveals, verbatim behaviour) ---------------- */
let _obs=null;
function setupReveals(){
  const els=document.querySelectorAll("[data-rv]:not([data-rv-done])");
  if(!els.length)return;
  if(!_obs){
    _obs=new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(!en.isIntersecting)return;
        const el=en.target;
        if(el.getAttribute("data-rv-done"))return;
        el.setAttribute("data-rv-done","1");
        const delay=parseFloat(el.getAttribute("data-rv"))||0;
        el.style.transition="opacity .75s cubic-bezier(.2,.7,.2,1) "+delay+"s, transform .75s cubic-bezier(.2,.7,.2,1) "+delay+"s";
        el.style.opacity="1";
        el.style.transform="none";
        _obs.unobserve(el);
      });
    },{threshold:.15});
  }
  els.forEach(el=>_obs.observe(el));
}
setInterval(setupReveals,600);

/* ---------------- click delegation for design handlers ---------------- */
const HANDLERS={
  goHome:()=>go("home"), goHow:()=>go("how"), goAI:()=>go("ai"), goWho:()=>go("who"),
  goPricing:()=>go("pricing"), goAnalyse:()=>go("analyse"),
  goLogin:()=>{ session()?logout():go("login"); },
  goCheckoutPro:()=>{setPlan("pro");go("checkout")},
  goCheckoutStudio:()=>{setPlan("studio");go("checkout")},
  pickPro:()=>setPlan("pro"), pickStudio:()=>setPlan("studio"), pickAgency:()=>setPlan("agency"),
  goCheckoutAgency:()=>{setPlan("agency");go("checkout")},
  runAnalysis:()=>{if(!offlineGate())runAnalysis();},
  loadSample:()=>{$("dcBrief").value=SAMPLE;$("dcBrief").focus();},
  /* hero paste-box: the 10-second demo. Copies the pasted brief into the
     analyse flow and runs the real engine — verdict in under 30 seconds. */
  heroCheck:()=>{
    const t=($("heroBrief")&&$("heroBrief").value||"").trim();
    if(!t){toast("Paste a brief first — or try the sample");if($("heroBrief"))$("heroBrief").focus();return;}
    $("dcBrief").value=t; go("analyse"); setTimeout(()=>runAnalysis(),80);
  },
  heroSample:()=>{
    if($("heroBrief"))$("heroBrief").value=SAMPLE;
    $("dcBrief").value=SAMPLE; go("analyse"); setTimeout(()=>runAnalysis(),80);
  },
  joinWaitlist:joinWaitlist,
  "login-google":()=>doLogin("google"), "login-apple":()=>doLogin("apple"),
  "login-sso":()=>doLogin("sso"), "login-email":()=>doLogin("email"),
  uiPrompt:()=>{$("briefText").value=$("dcBrief").value;$("fMode").value=$("dcOutput").value;$("btnCopyPrompt").click()},
  uiProjects:()=>$("btnProjects").click(),
  uiKeys:()=>$("btnSettings").click(),
  uiExport:()=>{ if(window.__A){const el=$("export");el?el.scrollIntoView({behavior:"smooth"}):toast("Export lives at the end of the report")} else toast("Run an analysis first — export options (incl. PDF) appear with the report") },
  uiPdf:exportPdf
};
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-dc-click]");
  if(!el)return;
  const fn=HANDLERS[el.dataset.dcClick];
  if(fn)fn(e);
});

/* ---------------- mobile shell ---------------- */
function buildMobile(){
  const m=document.createElement("div");
  m.innerHTML=`
  <div id="mTop">
    <a href="#" data-dc-click="goHome" class="dcbtn" aria-label="BriefIQ — home" style="cursor:pointer;display:block"><span style="font-family:'Archivo Black';font-size:21px;letter-spacing:-1px;color:#1B4BFF">briefiq<span style="color:#FF4D00">.</span></span></a>
    <button id="mBurger" aria-label="Menu" aria-expanded="false">☰</button>
  </div>
  <nav id="mMenu" aria-label="Mobile navigation">
    <a class="mi dcbtn" data-go="how" href="#how" style="background:#1B4BFF">01 — How it works</a>
    <a class="mi dcbtn" data-go="ai" href="#ai" style="background:#FFB800">02 — Bring any AI</a>
    <a class="mi dcbtn" data-go="who" href="#who" style="background:#FF5219">03 — Who it's for</a>
    <a class="mi dcbtn" data-go="pricing" href="#pricing" style="background:#00A651">04 — Pricing</a>
    <a class="mi dcbtn" data-go="analyse" href="#analyse" style="background:#9B51FF">Check a Brief ↗</a>
    <a class="mi mi-plain dcbtn" id="mLogin" data-go="login" href="#login" style="text-decoration:underline">Log in</a>
    <button type="button" class="mi mi-plain installBtn dcbtn" style="display:none;text-decoration:underline" data-install="1">⬇ Install BriefIQ app</button>
    <a class="mi mi-plain" href="support.html" style="display:block">Support &amp; Help</a>
  </nav>
  <div id="mBar"><button id="mRun">Run analysis ↗</button></div>`;
  document.body.appendChild(m);
  const menu=$("mMenu");
  $("mBurger").addEventListener("click",()=>{menu.classList.toggle("open");const open=menu.classList.contains("open");$("mBurger").textContent=open?"✕":"☰";$("mBurger").setAttribute("aria-expanded",open?"true":"false");});
  menu.addEventListener("click",e=>{
    const mi=e.target.closest(".mi"); if(!mi)return;
    menu.classList.remove("open"); $("mBurger").textContent="☰"; $("mBurger").setAttribute("aria-expanded","false");
    if(mi.dataset.install){e.preventDefault();return promptInstall();}
    if(mi.id==="mLogin"&&session()){e.preventDefault();return logout();}
    if(mi.dataset.go)go(mi.dataset.go);
  });
  $("mRun").addEventListener("click",()=>{if(!offlineGate())runAnalysis();});
  /* desktop install link under sidebar login */
  const nav=$("dcNavLogin");
  if(nav){
    const i=document.createElement("button");
    i.type="button"; i.className="installBtn dcbtn"; i.style.cssText="display:none;text-align:center;font-family:'Space Mono';font-size:9.5px;letter-spacing:1.5px;cursor:pointer;color:#55534e;text-decoration:underline;padding:4px 0;width:100%";
    i.textContent="⬇ INSTALL APP"; i.addEventListener("click",promptInstall);
    nav.after(i);
  }
  /* mark online-only models honestly */
  [...$("dcModel").options].forEach(o=>{if(NET_MODELS[o.value]&&!/internet/.test(o.textContent))o.textContent+=" — needs internet";});
}
function syncMobileChrome(){
  const p=currentPage();
  const bar=$("mBar"); if(bar)bar.classList.toggle("show",p==="analyse");
  const ml=$("mLogin"); if(ml){const s=session();ml.textContent=s?("◉ "+(s.name||s.email).split(" ")[0]+" — log out"):"Log in";}
}

/* ---------------- founder bar (owner only): View-As + console ---------------- */
function buildFounderBar(){
  const tester=!isFounder()&&window.__BRIEFIQ_TESTER_VIEWAS;
  if((!isFounder()&&!tester)||$("founderBar"))return;
  const b=document.createElement("div"); b.id="founderBar";
  b.style.cssText="position:fixed;left:14px;bottom:14px;z-index:1200;background:#0d0d0d;color:#f2efe8;border-radius:100px;padding:8px 14px;display:flex;gap:10px;align-items:center;font-family:'Space Mono';font-size:9.5px;letter-spacing:1px;box-shadow:4px 4px 0 rgba(0,0,0,.25)";
  b.innerHTML=(tester?'🧪 TESTER':'⚑ FOUNDER')+' · VIEW AS <select id="fVa" style="background:#1500FF;color:#fff;border:none;border-radius:8px;padding:4px 6px;font-family:inherit;font-size:9.5px">'+
    ["founder","free","pro","team","agency","enterprise"].map(v=>`<option value="${v==="founder"?"":v}">${v==="founder"?(tester?"ALL ACCESS":"FOUNDER"):v.toUpperCase()}</option>`).join("")+
    '</select> <a href="#" id="fLabLink" style="color:#FFB800;text-decoration:underline">MODEL LAB</a>'+(tester?'':' <a href="founder.html" style="color:#3DFF7E;text-decoration:underline">CONSOLE</a>');
  document.body.appendChild(b);
  const lab=$("fLabLink"); if(lab)lab.addEventListener("click",e=>{e.preventDefault();founderModelLab();});
  $("fVa").value=localStorage.getItem("briefiq_viewas")||"";
  $("fVa").addEventListener("change",()=>{
    if($("fVa").value)localStorage.setItem("briefiq_viewas",$("fVa").value);else localStorage.removeItem("briefiq_viewas");
    toast($("fVa").value?("Viewing as "+$("fVa").value.toUpperCase()+" — locks, quotas and upsells behave exactly like that plan"):(window.__BRIEFIQ_TESTER_VIEWAS&&!isFounder()?"Tester mode — everything unlocked":"Founder mode — everything unlocked"));
    if(window.__A){gateResults();injectSparring();injectProduction();injectUniversal();injectMedia();relevanceApply();if(typeof Exporter!=="undefined"){const xr=document.querySelector("#export .xr");if(xr)xr.remove();Exporter.injectUI();}}
  });
}

/* ---------------- Founder Model Lab: run the current brief across all models ---------------- */
async function founderModelLab(){
  if(!isFounder()&&!window.__BRIEFIQ_TESTER_VIEWAS){toast("Founder only.");return;}
  if(typeof FounderLab==="undefined"){toast("Model Lab unavailable.");return;}
  const brief=($("dcBrief")&&$("dcBrief").value||"").trim();
  if(!brief){toast("Go to Analyse, load or type a brief, then open Model Lab.");go("analyse");return;}
  /* mirror runAnalysis's input copy into the compat layer, without the quota gate */
  const mkt=$("dcMarket")?$("dcMarket").value:"";
  if($("fCountry"))$("fCountry").value=(mkt==="__custom")?"Other":mkt;
  if($("fMode")&&$("dcOutput"))$("fMode").value=$("dcOutput").value;
  const ctx=(typeof collectAdvanced==="function")?collectAdvanced():[];
  if($("briefText"))$("briefText").value=ctx.length?brief+"\n\n[PROJECT CONFIGURATION]\n"+ctx.join("\n"):brief;
  const inp=(typeof collectInputs==="function")?collectInputs():{brief};
  /* overlay */
  let ov=$("labPanel");
  if(!ov){ov=document.createElement("div");ov.id="labPanel";
    ov.style.cssText="position:fixed;inset:0;z-index:1300;background:rgba(13,13,13,.72);backdrop-filter:blur(4px);overflow-y:auto;padding:24px 14px;display:flex;justify-content:center";
    document.body.appendChild(ov);}
  const models=FounderLab.MODELS.map(m=>m.label).join(" · ");
  ov.innerHTML=`<div style="background:#fff;border-radius:20px;max-width:760px;width:100%;padding:26px;box-shadow:8px 8px 0 rgba(0,0,0,.3);align-self:flex-start">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
      <div style="font-family:Anton;font-size:28px;text-transform:uppercase">⚡ Model Lab</div>
      <button id="labClose" class="dcbtn" style="border:1.5px solid #111;border-radius:100px;padding:8px 16px;font-weight:700;cursor:pointer">Close</button></div>
    <div style="font-family:'Space Mono';font-size:10px;letter-spacing:1px;color:#8a8a83;text-transform:uppercase;margin-bottom:16px">Same brief · ${esc(inp.market||"market")} · ${esc(inp.industry||"industry")} — running ${models}…</div>
    <div id="labBody" style="font-size:13px;color:#55534e">Running models… BriefIQ AI is instant; connected AI models take a few seconds each.</div></div>`;
  const close=$("labClose"); if(close)close.addEventListener("click",()=>ov.remove());
  ov.addEventListener("click",e=>{if(e.target===ov)ov.remove();});
  try{
    const rows=await FounderLab.runAll(inp,inp.mode||"full");
    const body=$("labBody"); if(body)body.innerHTML=FounderLab.render(rows);
  }catch(e){const body=$("labBody"); if(body)body.innerHTML=`<div style="color:#E8262B">Model Lab error: ${esc(String(e.message||e))}</div>`;}
}

/* ---------------- model-source explainer (BYOK vs BriefIQ AI) ---------------- */
function updateModelNote(){
  const sel=$("dcModel"), note=$("dcModelNoteText"); if(!sel||!note)return;
  const v=sel.value, keys=(typeof AIRouter!=="undefined"?AIRouter.keys():{});
  const has={anthropic:!!keys.anthropic,openai:!!keys.openai,gemini:!!keys.gemini};
  const NAME={anthropic:"Claude",openai:"ChatGPT",gemini:"Gemini"};
  if(v==="local") note.textContent="Runs entirely in your browser — no key, no network, no bill. The honest default.";
  else if(v==="briefiq-ai") note.textContent="BriefIQ AI: included in your plan, no setup, managed by BriefIQ. (Ships with the hosted plan; the offline engine covers you until then.)";
  else if(v==="all") note.textContent="Runs your brief across every model you've connected a key for, side by side. Add keys first.";
  else if(v==="manual") note.textContent="Builds a master prompt to paste into any AI you already use, then renders the result. Zero keys.";
  else if(NAME[v]) note.textContent=has[v]
      ? NAME[v]+" is connected — this runs on your own key, your account and billing."
      : "Needs your "+NAME[v]+" API key (your account, your billing). Add it, or BriefIQ falls back to Manual Mode.";
}
if($("dcModel"))$("dcModel").addEventListener("change",updateModelNote);

/* ---------------- boot ---------------- */
route();
applyOwnerPricing();
buildAdvanced();
buildFounderBar();
buildMobile();
syncMobileChrome();
updateModelNote();
window.addEventListener("hashchange",syncMobileChrome);
})();
