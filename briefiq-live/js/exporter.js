/* ============================================================
   BriefIQ — Exports, Saving & Sharing
   Agency-ready deliverables from any analysis, fully client-side:
   - Deliverable presets (Creative Brief, Client Presentation,
     Strategy Deck, Production Deck, Research Report, Case Study)
   - Formats: PDF (print pipeline), Word (.doc), PowerPoint/Keynote/
     Google-Slides outline (.doc, opens as slides via File→Open /
     outline import), Google Docs (rich clipboard + docs.new),
     CSV (Excel/Sheets), standalone HTML share file (Web Share API
     on mobile), plus the engine's existing TXT/JSON/Markdown.
   - Project Library: typed saves in localStorage, reopen anytime.
   No fake integrations: anything needing a server says so.
   ============================================================ */
const Exporter=(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fname=s=>(s||"briefiq").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"briefiq";
const brand=()=>$("fBrand").value||$("fClient").value||"BriefIQ analysis";
const today=()=>new Date().toISOString().slice(0,10);

/* ---------- deliverable presets: which sections make the document ---------- */
const PRESETS={
 "Creative Brief":{ids:["ux-exec","snapshot","realask","redflags","audience","insights","territories","ux-metrics","ux-next"],note:"Background, real ask, audience, insight and success criteria — the brief the team actually needs."},
 "Client Presentation":{pitch:true,note:"The 11-slide agency deck, auto-assembled."},
 "Strategy Deck":{ids:["ux-exec","bizproblem","commsproblem","marketintel","oppgap","sp-white","deepinsights","insights","territories","ux-pitch"],note:"The thinking, end to end."},
 "Production Deck":{ids:["prod-overview","prod-approach","prod-treatment","prod-script","prod-storyboard","prod-shotlist","prod-pre","prod-shoot","prod-recce","prod-budget","prod-timeline","prod-clientpitch"],note:"Treatment to timeline — everything a shoot needs approved."},
 "Research Report":{ids:["snapshot","marketintel","cx-hierarchy","cx-local","cx-care","cx-tensions","audience","evidence","oppgap","learnbest","ux-metrics"],note:"Market, culture and evidence — the homework, documented."},
 "Case Study":{ids:["ux-exec","realask","insights","territories","ideas","ux-pitch","ux-metrics"],note:"Challenge → insight → idea → expected impact, in case-study order."},
 "Media Plan":{ids:["md-objective","md-behaviour","md-channels","md-mix","md-budget","md-content","md-local","md-risks","md-kpis","md-buying"],note:"Objective to buying guidance — the reach half of the job."}};

/* smart default formats per deliverable (rec = recommended) */
const FMT_LABEL={pdf:"PDF",word:"Word (.doc)",slides:"PowerPoint / Keynote / Slides outline",gdocs:"Google Docs",csv:"Excel / Sheets (CSV)"};
const RECS={
 "Creative Brief":{rec:"pdf",why:"Briefs are circulated and signed off as PDF",also:["word","gdocs"]},
 "Client Presentation":{rec:"pdf",why:"Presented and approved as PDF — use the slides outline to edit in PowerPoint",also:["slides","gdocs","word"]},
 "Strategy Deck":{rec:"pdf",why:"Strategy is reviewed and shared as PDF",also:["word","slides","gdocs"]},
 "Production Deck":{rec:"pdf",why:"Production documents are reviewed, presented and approved as PDF",also:["word","gdocs"]},
 "Research Report":{rec:"pdf",why:"Reports are read and archived as PDF",also:["word","gdocs"]},
 "Case Study":{rec:"pdf",why:"Case studies travel as PDF",also:["word","gdocs"]},
 "Media Plan":{rec:"pdf",why:"Media plans are reviewed as PDF — use Excel for the mix table",also:["csv","word","gdocs"]}};
const PROD_RECS={
 "Treatment":{rec:"pdf",why:"Treatments are presented as PDF",also:["word","gdocs"]},
 "Script":{rec:"word",why:"Scripts get revised — Word keeps them editable",also:["pdf","gdocs"]},
 "Storyboard outline":{rec:"pdf",why:"Boards are reviewed visually as PDF",also:["word"]},
 "Shot list":{rec:"csv",why:"Shot lists live in spreadsheets on set — Excel/Sheets",also:["pdf","word"]},
 "Production brief":{rec:"pdf",why:"Approved and shared as PDF",also:["word","gdocs"]},
 "Recce checklist":{rec:"pdf",why:"Printed and ticked off on location",also:["csv","word"]},
 "Production schedule":{rec:"csv",why:"Schedules get edited — spreadsheet first",also:["pdf","word"]},
 "Client approval deck":{rec:"pdf",why:"Approval documents are locked as PDF",also:["word","gdocs"]}};

/* production one-piece exports */
const PROD_PIECES={"Treatment":["prod-treatment"],"Script":["prod-script"],"Storyboard outline":["prod-storyboard"],"Shot list":["prod-shotlist"],"Production brief":["prod-overview","prod-approach","prod-pre","prod-shoot","prod-post"],"Recce checklist":["prod-recce"],"Production schedule":["prod-timeline"],"Client approval deck":["prod-clientpitch","prod-treatment","prod-budget","prod-timeline"]};

/* ---------- collect sections into a standalone HTML document ---------- */
const DOC_CSS=`body{font-family:'Space Grotesk','Segoe UI',system-ui,sans-serif;color:#111;margin:34px;line-height:1.5}
.pr-head{border-bottom:3px solid #111;padding-bottom:12px;margin-bottom:20px}
.wordmark{font-family:'Archivo Black','Arial Black',sans-serif;font-size:26px;color:#1B4BFF}.wordmark b{color:#FF4D00}
.meta{font-family:'Space Mono','Courier New',monospace;font-size:10px;letter-spacing:2px;margin-top:4px}
.sec{border:1px solid #999;padding:16px 18px;margin-bottom:14px;page-break-inside:avoid}
.sec h2{font-size:17px;text-transform:uppercase;letter-spacing:.5px;margin:0 0 8px}
.sec-num{color:#777;font-family:'Space Mono',monospace;font-size:11px;margin-right:8px}
.sec-head{display:flex;align-items:baseline;gap:8px}
.lede{color:#444;font-size:12px;margin:0 0 10px}
.kv{display:grid;grid-template-columns:150px 1fr;gap:6px 14px;font-size:12px}
.kv .k{color:#666;font-size:9px;font-family:'Space Mono',monospace;text-transform:uppercase;letter-spacing:1px;padding-top:2px}
.flag,.sol,.icard,.terr,.ref{border:1px solid #ccc;padding:10px 12px;margin:8px 0;page-break-inside:avoid}
.sev,.tag{border:1px solid #999;font-size:9px;padding:1px 8px;border-radius:10px;font-family:'Space Mono',monospace}
.fix{color:#333;font-size:11px}.why{color:#555;font-size:11px}
button,.advpill,.sp-choose{display:none!important}
@media print{body{margin:12mm}}`;
function grabSections(ids){
  const out=[];
  ids.forEach(id=>{const el=$(id);if(el&&!el.classList.contains("rel-off"))out.push(el.outerHTML);});
  return out;
}
function buildDoc(title,bodyHtml,extraCss){
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>${DOC_CSS}${extraCss||""}</style></head><body>
<div class="pr-head"><div class="wordmark">briefiq<b>.</b></div><div class="meta">${esc(title.toUpperCase())} · ${esc(brand().toUpperCase())} · ${today()}</div></div>
${bodyHtml}
<div class="meta" style="margin-top:24px;border-top:1px solid #999;padding-top:8px">GENERATED BY BRIEFIQ — THE CREATIVE INTELLIGENCE OS</div></body></html>`;
}
function cleanHtml(html){
  const d=document.createElement("div"); d.innerHTML=html;
  d.querySelectorAll("button,.advpill,.sp-choose,.secnav,#relCard,[data-dc-click]").forEach(x=>x.remove());
  d.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));
  d.querySelectorAll(".rel-min,.closed").forEach(x=>x.classList.remove("rel-min","closed"));
  d.querySelectorAll("[style]").forEach(x=>{const s=x.getAttribute("style")||"";if(/background/.test(s))x.setAttribute("style",s.replace(/background[^;]*(;|$)/g,""));});
  return d.innerHTML;
}

/* ---------- the 11-slide pitch deck data ---------- */
function pitchSlides(){
  const A=window.__A, kvOf=id=>{const el=$(id);if(!el)return{};const o={};el.querySelectorAll(".kv").forEach(kv=>{const ks=kv.querySelectorAll(".k"),vs=kv.querySelectorAll(".v");ks.forEach((k,i)=>o[k.textContent.trim()]=vs[i]?vs[i].textContent.trim():"")});return o};
  const px=kvOf("ux-pitch"), ex=kvOf("ux-exec");
  const terrs=[...document.querySelectorAll("#territories .terr")].slice(0,4).map(t=>(t.querySelector("b,.terr-head")||t).textContent.trim().slice(0,90));
  const refs=[...document.querySelectorAll("#learnbest .ref,#ux-learnbest .ref,#refs .ref")].slice(0,4).map(r=>(r.querySelector(".refs-t")||r).textContent.trim().slice(0,80));
  const risks=[...document.querySelectorAll("#ux-risks .flag b")].slice(0,4).map(b=>b.textContent.trim());
  const next=Object.entries(kvOf("ux-next")).slice(0,4).map(([k,v])=>v.slice(0,110));
  return [
   ["Title",[brand()+" — strategic response",today(),"Prepared with BriefIQ"]],
   ["The Challenge",[px["1 · Challenge"]||ex["Core challenge"]||""]],
   ["The Audience",[$("fAudience").value||ex["Project overview"]||"",A.quality?`Brief quality ${A.quality.total}/100 — ${A.quality.grade.label}`:""]],
   ["The Insight",[px["2 · Insight"]||""]],
   ["The Opportunity",[px["3 · Opportunity"]||ex["Core opportunity"]||""]],
   ["The Strategy",[px["4 · Strategy"]||""]],
   ["Recommendation",[px["5 · Recommendation"]||ex["Recommended direction"]||""]],
   ["Creative Territories",terrs.length?terrs:["See full analysis for territories"]],
   ["References",refs.length?refs:["Reference library in the full report"]],
   ["Risks & Mitigation",risks.length?risks:["Risk register in the full report"]],
   ["Next Steps",next.length?next:["Alignment call → estimate → creative development"]]];
}

/* ---------- format writers ---------- */
function download(blob,name){
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
function exportWord(title,bodyHtml){
  const doc=buildDoc(title,cleanHtml(bodyHtml));
  download(new Blob(["﻿"+doc],{type:"application/msword"}),fname(brand()+"-"+title)+".doc");
  toastX("Word file downloaded — opens in Word, Google Docs and Pages");
}
function exportSlidesOutline(title,slides){
  const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>h1{font-size:24px;page-break-before:always}h1:first-of-type{page-break-before:avoid}li{font-size:13px}</style></head><body>`+
    slides.map(s=>`<h1>${esc(s[0])}</h1><ul>${s[1].filter(Boolean).map(b=>`<li>${esc(b)}</li>`).join("")}</ul>`).join("")+"</body></html>";
  download(new Blob(["﻿"+html],{type:"application/msword"}),fname(brand()+"-"+title)+"-slides.doc");
  toastX("Slides outline downloaded — PowerPoint: File→Open. Keynote/Google Slides: import as outline. Each heading = one slide.");
}
function exportPdfScoped(title,bodyHtml,landscape){
  const old=$("printRoot"); if(old)old.remove();
  const w=document.createElement("div"); w.id="printRoot";
  w.innerHTML=`<div class="pr-head"><div style="font-family:'Archivo Black';font-size:26px;color:#1B4BFF">briefiq<span style="color:#FF4D00">.</span></div><div style="font-family:'Space Mono';font-size:9.5px;letter-spacing:2px;margin-top:4px">${esc(title.toUpperCase())} · ${esc(brand().toUpperCase())} · ${today()}</div></div>${cleanHtml(bodyHtml)}`;
  if(landscape){const st=document.createElement("style");st.textContent="@media print{@page{size:landscape}#printRoot .slide{page-break-after:always;padding:40px;min-height:60vh}}";w.appendChild(st);}
  document.body.appendChild(w);document.body.classList.add("printing-report");
  let done=false;const clean=()=>{if(done)return;done=true;document.body.classList.remove("printing-report");w.remove();};
  window.addEventListener("afterprint",clean,{once:true});
  try{window.print()}catch(e){clean()}
  setTimeout(clean,60000);
}
function exportCsv(){
  const A=window.__A, rows=[["Section","Item","Detail","Score"]];
  (A.ideas||[]).forEach(i=>rows.push(["Idea",i.name||i.title||"",String(i.desc||i.idea||"").slice(0,180),i.score||i.total||""]));
  (A.territories||[]).forEach(t=>rows.push(["Territory",t.name||t.title||"",String(t.thought||t.desc||"").slice(0,180),""]));
  (A.flags||[]).forEach(f=>rows.push(["Red flag",f.title||"",String(f.why||"").slice(0,180),f.sev||""]));
  (A.solutions&&A.solutions.top||[]).forEach(s=>rows.push(["Solution",s.name||"","",s.score||s.pct||""]));
  const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\r\n");
  download(new Blob(["﻿"+csv],{type:"text/csv"}),fname(brand())+"-analysis.csv");
  toastX("CSV downloaded — opens in Excel and Google Sheets");
}
async function googleDocs(title,bodyHtml){
  const doc=buildDoc(title,cleanHtml(bodyHtml));
  try{
    await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([doc],{type:"text/html"}),"text/plain":new Blob([document.createElement("div").appendChild(Object.assign(document.createElement("div"),{innerHTML:doc})).textContent],{type:"text/plain"})})]);
    window.open("https://docs.new","_blank");
    toastX("Formatted copy on clipboard — paste (Ctrl/Cmd+V) into the new Google Doc that just opened. Needs internet.");
  }catch(e){exportWord(title,bodyHtml);toastX("Clipboard blocked — downloaded Word file instead: upload it to Google Docs (File→Open).");}
}
async function shareHtml(){
  const doc=buildDoc("Analysis report",cleanHtml($("results").outerHTML));
  const file=new File([doc],fname(brand())+"-report.html",{type:"text/html"});
  if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:brand()+" — BriefIQ report"});return}catch(e){}
  }
  download(new Blob([doc],{type:"text/html"}),file.name);
  toastX("Read-only report downloaded — send the file to team or client; it opens in any browser. (Live share links need a hosted deployment.)");
}

/* section kv rows -> CSV (for shot lists, schedules, checklists) */
function sectionCsv(title,ids){
  const rows=[["Item","Detail"]];
  ids.forEach(id=>{const el=$(id);if(!el)return;
    el.querySelectorAll(".kv").forEach(kv=>{const ks=kv.querySelectorAll(".k"),vs=kv.querySelectorAll(".v");
      ks.forEach((k,i)=>rows.push([k.textContent.trim(),vs[i]?vs[i].textContent.trim():""]))});
    el.querySelectorAll(".sol").forEach(s=>rows.push([(s.querySelector("b")||{}).textContent||"",s.textContent.trim().slice(0,220)]));
  });
  const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\r\n");
  download(new Blob(["\ufeff"+csv],{type:"text/csv"}),fname(brand()+"-"+title)+".csv");
  toastX("CSV downloaded — opens in Excel and Google Sheets");
}

/* ---------- preview-before-export modal ---------- */
function openPreview(title,rec,payload){
  /* payload: {html} or {slides}; rec:{rec,why,also} */
  const old=$("xPrev"); if(old)old.remove();
  const m=document.createElement("div"); m.className="modal-bg show"; m.id="xPrev";
  const bodyHtml=payload.slides
    ?payload.slides.map((s,i)=>`<div class="sec"><div style="font-family:'Space Mono';font-size:9px;color:#8a877e">SLIDE ${i+1}/${payload.slides.length}</div><h2 style="font-family:var(--display);text-transform:uppercase;font-size:22px;margin:4px 0 8px">${esc(s[0])}</h2>${s[1].filter(Boolean).map(b=>`<p style="font-size:13.5px;margin:4px 0">${esc(b)}</p>`).join("")}</div>`).join("")
    :payload.html;
  const btn=(f,primary)=>`<button class="btn small${primary?" primary":""}" data-x-fmt="${f}">${primary?"✓ ":"⬇ "}${FMT_LABEL[f]}${primary?" — Recommended":""}</button>`;
  m.innerHTML=`<div class="modal" style="max-width:920px;max-height:88vh;overflow:auto">
    <h3>Export This Project — ${esc(title)}</h3>
    <div style="border:1.5px dashed #00A651;border-radius:12px;padding:10px 14px;margin:12px 0;font-size:12.5px"><b style="color:#00A651">✓ Recommended for this ${payload.slides?"presentation":"document"}: ${FMT_LABEL[rec.rec]}</b><div style="color:var(--bone-dim)">${esc(rec.why)}</div></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">${btn(rec.rec,true)}${rec.also.map(f=>btn(f)).join("")}<button class="btn small ghost" onclick="document.getElementById('xPrev').remove()">Close</button></div>
    <div style="font-family:'Space Mono';font-size:9px;letter-spacing:1.5px;color:#8a877e;margin-bottom:8px">PREVIEW — WHAT YOU'LL DOWNLOAD</div>
    <div style="border:1.5px solid #111;border-radius:12px;padding:16px;background:#faf9f6">${bodyHtml}</div></div>`;
  m.addEventListener("click",e=>{
    if(e.target===m){m.remove();return}
    const b=e.target.closest("[data-x-fmt]"); if(!b)return;
    const f=b.dataset.xFmt;
    const html=payload.slides?payload.slides.map(s=>`<div class="sec slide"><h2>${esc(s[0])}</h2>${s[1].filter(Boolean).map(x2=>`<p>${esc(x2)}</p>`).join("")}</div>`).join(""):payload.html;
    if(f==="pdf"){m.remove();exportPdfScoped(title,html,!!payload.slides);return}
    if(f==="word")exportWord(title,html);
    else if(f==="slides")exportSlidesOutline(title,payload.slides||htmlToOutline(title,payload.html));
    else if(f==="gdocs")googleDocs(title,html);
    else if(f==="csv")sectionCsv(title,payload.ids||[]);
  });
  document.body.appendChild(m);
}
function htmlToOutline(title,html){
  const d=document.createElement("div");d.innerHTML=html;
  return [[title,[brand(),today()]]].concat([...d.querySelectorAll(".sec")].map(s=>{
    const t=(s.querySelector("h2")||{}).textContent||"Section";
    return [t,[...s.querySelectorAll(".v,p,li")].slice(0,5).map(x2=>x2.textContent.trim().slice(0,120)).filter(Boolean)];
  }));
}

/* ---------- project library ---------- */
const Library={
  KEY:"briefiq_library",
  all(){try{return JSON.parse(localStorage.getItem(this.KEY))||[]}catch(e){return[]}},
  save(type,name,html){
    const list=this.all();
    list.unshift({id:"L"+Date.now().toString(36),type,name:name||brand()+" — "+type,at:new Date().toISOString(),html});
    if(list.length>60)list.pop();
    localStorage.setItem(this.KEY,JSON.stringify(list));
    toastX('Saved to Library: "'+(name||type)+'"');
  },
  remove(id){localStorage.setItem(this.KEY,JSON.stringify(this.all().filter(x=>x.id!==id)));}
};
const SAVE_TYPES={"Analysis":()=>$("results").outerHTML,"Draft (brief + config)":()=>"<div class='sec'><h2>Brief draft</h2><pre style='white-space:pre-wrap'>"+esc($("briefText").value)+"</pre></div>","Inspiration board":()=>grabSections(["inspiration","learnbest","ux-learnbest","refs"]).join("")||"<p>No inspiration sections in this analysis.</p>","References":()=>grabSections(["evidence","learnbest","ux-learnbest","prod-refs","refs"]).join("")||"<p>No reference sections in this analysis.</p>","Production plan":()=>grabSections(PRESETS["Production Deck"].ids).join("")||"<p>No production sections — set a production type first.</p>","Pitch deck":()=>pitchSlides().map(s=>`<div class="sec slide"><h2>${esc(s[0])}</h2>${s[1].filter(Boolean).map(b=>`<p>${esc(b)}</p>`).join("")}</div>`).join("")};

function openLibrary(){
  let m=$("libModal");
  if(m)m.remove();
  m=document.createElement("div");m.className="modal-bg show";m.id="libModal";
  const items=Library.all();
  m.innerHTML=`<div class="modal" style="max-width:720px;max-height:80vh;overflow:auto"><h3>Project Library</h3>
  <div class="sub" style="color:var(--bone-dim);font-size:12.5px;margin-bottom:12px">Saved on this device (${items.length}). Open renders a read-only copy you can export as PDF.</div>
  ${items.length?items.map(x=>`<div style="display:flex;gap:10px;align-items:center;border:1.5px solid #111;border-radius:12px;padding:10px 14px;margin-bottom:8px">
    <span class="tag">${esc(x.type)}</span><div style="flex:1"><b style="font-size:13.5px">${esc(x.name)}</b><div style="font-family:'Space Mono';font-size:9px;color:#8a877e">${x.at.slice(0,10)}</div></div>
    <button class="btn small" data-lib-open="${x.id}">Open</button><button class="btn small" data-lib-del="${x.id}">✕</button></div>`).join("")
   :'<p style="color:var(--bone-dim)">Nothing saved yet — run an analysis and use "Save to Library".</p>'}
  <div style="text-align:right;margin-top:10px"><button class="btn small" onclick="document.getElementById('libModal').remove()">Close</button></div></div>`;
  m.addEventListener("click",e=>{
    if(e.target===m)m.remove();
    const o=e.target.closest("[data-lib-open]"),d=e.target.closest("[data-lib-del]");
    if(d){Library.remove(d.dataset.libDel);openLibrary();}
    if(o){const it=Library.all().find(x=>x.id===o.dataset.libOpen);if(it){m.remove();viewSaved(it);}}
  });
  document.body.appendChild(m);
}
function viewSaved(it){
  let v=$("libView"); if(v)v.remove();
  v=document.createElement("div");v.className="modal-bg show";v.id="libView";
  v.innerHTML=`<div class="modal" style="max-width:900px;max-height:86vh;overflow:auto"><h3>${esc(it.name)}</h3>
  <div style="margin:10px 0;display:flex;gap:8px"><button class="btn small primary" id="libPdf">⬇ PDF</button><button class="btn small" id="libWord">⬇ Word</button><button class="btn small" onclick="document.getElementById('libView').remove()">Close</button></div>
  <div id="libBody">${it.html}</div></div>`;
  v.addEventListener("click",e=>{if(e.target===v)v.remove()});
  document.body.appendChild(v);
  $("libPdf").addEventListener("click",()=>exportPdfScoped(it.name,$("libBody").innerHTML));
  $("libWord").addEventListener("click",()=>exportWord(it.name,$("libBody").innerHTML));
}

/* ---------- UI injection into the report's export section ---------- */
function toastX(m){const t=$("toast");if(!t)return;t.textContent=m;t.classList.add("show");clearTimeout(toastX._t);toastX._t=setTimeout(()=>t.classList.remove("show"),3600)}
let currentPreset="Creative Brief";
function deliver(preset){
  currentPreset=preset;
  const p=PRESETS[preset], rec=RECS[preset];
  if(p.pitch){openPreview("Client Presentation",rec,{slides:pitchSlides()});return}
  const html=grabSections(p.ids).join("");
  if(!html){toastX("None of this deliverable's sections are in the current analysis — run a fuller output mode"+(preset==="Production Deck"?" and set a production type":"")+".");return}
  openPreview(preset,rec,{html,ids:p.ids});
}
function deliverProd(piece){
  const ids=PROD_PIECES[piece], html=grabSections(ids).join("");
  if(!html){toastX("Set a production type and re-run to export "+piece.toLowerCase()+".");return}
  openPreview(piece,PROD_RECS[piece],{html,ids});
}
function injectUI(){
  const ex=$("export");
  if(!ex||ex.querySelector(".xr"))return;
  const d=document.createElement("div");d.className="xr";
  const pill=(t,attr)=>`<span class="advpill" ${attr}>${t}</span>`;
  d.innerHTML=`
  <div style="font-family:'Space Mono';font-size:10px;letter-spacing:2px;color:#FF4D00;margin:16px 0 8px">✳ EXPORT THIS PROJECT — PICK A DELIVERABLE TO PREVIEW IT, THEN CHOOSE A FORMAT</div>
  <div style="display:flex;flex-wrap:wrap;gap:8px">${Object.keys(PRESETS).map(k=>pill(k+" <span style='color:#00A651;font-weight:700'>· "+FMT_LABEL[RECS[k].rec].split(" ")[0]+"</span>",`data-preset="${k}"`)).join("")}</div>
  ${$("prod-overview")?`<div style="font-family:'Space Mono';font-size:10px;letter-spacing:2px;color:#FF4D00;margin:16px 0 8px">✳ PRODUCTION EXPORTS — PREVIEW FIRST</div>
  <div style="display:flex;flex-wrap:wrap;gap:8px">${Object.keys(PROD_PIECES).map(k=>pill(k+" <span style='color:#00A651;font-weight:700'>· "+FMT_LABEL[PROD_RECS[k].rec].split(" ")[0]+"</span>",`data-prod="${k}"`)).join("")}</div>`:""}
  <div style="font-family:'Space Mono';font-size:10px;letter-spacing:2px;color:#FF4D00;margin:16px 0 8px">✳ SAVE &amp; SHARE</div>
  <div style="display:flex;flex-wrap:wrap;gap:8px">${Object.keys(SAVE_TYPES).map(k=>pill("💾 "+k,`data-save="${k}"`)).join("")}${pill("🗂 Library",'data-lib="1"')}${pill("⇪ Share read-only file",'data-fmt="share"')}${pill("⬇ Analysis data (CSV)",'data-fmt="csv"')}</div>
  <div style="font-family:'Space Mono';font-size:9px;letter-spacing:1px;color:#8a877e;margin-top:10px">EVERY EXPORT SHOWS A PREVIEW + RECOMMENDED FORMAT FIRST · GOOGLE DOCS NEEDS INTERNET · LIVE TEAM LINKS NEED A HOSTED DEPLOYMENT</div>`;
  ex.appendChild(d);
  const pro=window.__briefiqEntitled?window.__briefiqEntitled():(window.__BRIEFIQ_FULL_ACCESS||(function(){try{const s=JSON.parse(localStorage.getItem("briefiq_session"));return s&&["pro","studio","team","agency"].includes(s.plan)}catch(e){return false}})());
  if(!pro)d.querySelectorAll("[data-preset],[data-prod]").forEach(p=>p.insertAdjacentHTML("afterbegin","🔒 "));
  d.addEventListener("click",e=>{
    const t=e.target.closest(".advpill"); if(!t)return;
    if(!pro&&(t.dataset.preset||t.dataset.prod)){toastX("Advanced exports (decks, briefs, media plans) are Pro — $20/mo. Free plan includes the full-report PDF, copy/TXT and data CSV.");return}
    if(t.dataset.preset)return deliver(t.dataset.preset);
    if(t.dataset.prod)return deliverProd(t.dataset.prod);
    if(t.dataset.fmt==="csv")return exportCsv();
    if(t.dataset.fmt==="share")return shareHtml();
    if(t.dataset.save){const gen=SAVE_TYPES[t.dataset.save];Library.save(t.dataset.save,brand()+" — "+t.dataset.save,gen());return}
    if(t.dataset.lib)return openLibrary();
  });
}
return{injectUI,openLibrary,Library,pitchSlides,buildDoc,exportCsv};
})();
