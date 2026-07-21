/* ============================================================
   BriefIQ — Universal Output Framework
   Eight sections that appear in EVERY analysis regardless of
   project type (U·01–U·08). Offline + deterministic, built from
   the real analysis (window.__A) + advanced config. The engine's
   own oppgap/learnbest sections are forced always-visible by the
   relevance layer; U·02/U·03 render only when those are absent.
   ============================================================ */
const UniversalEngine=(function(){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sec=(id,num,title,lede,body)=>`<div class="sec" id="${id}"><div class="sec-head"><span class="sec-num">${num}</span><h2>${title}</h2></div>${lede?`<div class="lede">${lede}</div>`:""}${body}</div>`;
const kv=rows=>`<div class="kv">${rows.filter(r=>r&&r[1]).map(r=>`<div class="k">${r[0]}</div><div class="v">${r[1]}</div>`).join("")}</div>`;

/* ---- team recommendations per project profile ---- */
const TEAMS={
packaging:{ess:[["Brand Designer","Owns the visual system the pack must live inside"],["Packaging Designer","Structure, materials, shelf mechanics"],["Strategist","Positioning the pack must communicate in 3 seconds"]],rec:[["Copywriter","Pack copy is the most-read media the brand owns"],["Production Manager","Print/material feasibility before the design is loved"],["Account Manager","Client + printer + retailer triangle"]],opt:[["Photographer","Hero pack shots for launch"],["Motion Designer","Pack-led social announcements"]]},
production:{ess:[["Producer","Owns budget, schedule and the truth"],["Director","Owns the idea surviving the shoot"],["Director of Photography","Owns how it looks"],["Account Manager","Owns the client relationship on set"]],rec:[["Production Manager","Logistics, permits, call sheets"],["Editor","Story is found in the edit — involve early"],["Sound Designer","Half the emotion is audio"],["Art Director","The world in front of the lens"]],opt:[["Stylist","Wardrobe as characterisation"],["Motion Designer","Supers, end-cards, versioning"],["Casting Director","Faces that carry the film"]]},
social:{ess:[["Social Media Manager","Platform-native judgement daily"],["Content Creator / Videographer","Volume production without agency overhead"],["Strategist","Content pillars tied to business outcomes"]],rec:[["Community Manager","Replies are the brand voice now"],["Influencer Lead","Creator partnerships and rate reality"],["Designer","Templates and a system, not one-offs"]],opt:[["Copywriter","Captions with craft"],["Paid Media Specialist","Organic finds it, paid scales it"]]},
identity:{ess:[["Brand Designer","The identity system itself"],["Strategist","Positioning before pixels"],["Creative Director","Taste, coherence, courage"]],rec:[["Copywriter","Verbal identity — voice, naming, messaging"],["Motion Designer","Identity in motion is table stakes"],["Account Manager","Stakeholder navigation through subjective territory"]],opt:[["Type Designer","Custom letterforms as ownable asset"],["Photographer","Image style definition"]]},
digital:{ess:[["UX/UI Designer","The product IS the experience"],["Strategist","User needs vs business goals"],["Developer / Tech Lead","Feasibility shapes design"]],rec:[["Copywriter","Interface language and microcopy"],["Motion Designer","Interaction feel"],["Account Manager","Scope discipline"]],opt:[["Researcher","Usability testing"],["SEO Specialist","Findability from day one"]]},
influencer:{ess:[["Influencer Lead","Selection, rates, contracts, chemistry"],["Strategist","Why creators, for what outcome"],["Account Manager","Approvals + usage rights choreography"]],rec:[["Social Media Manager","Amplification and community"],["Producer","Content quality control"],["Legal / Contracts support","Usage, exclusivity, disclosure"]],opt:[["Videographer","Elevated co-created content"],["PR Lead","Earned media layering"]]},
strategy:{ess:[["Strategist","The work itself"],["Creative Director","Strategy that creative can actually use"],["Account Manager","Client alignment through the thinking"]],rec:[["Researcher","Evidence beyond the deck"],["Copywriter","Strategy articulated memorably"],["Designer","Frameworks made visual"]],opt:[["Media Planner","Where the strategy meets money"],["Data Analyst","Baseline and measurement design"]]},
campaign:{ess:[["Creative Director","The idea's guardian"],["Strategist","The insight the idea stands on"],["Art Director + Copywriter","The classic creative unit"],["Account Manager","Client, budget, timeline reality"]],rec:[["Producer","Making it real at this budget"],["Social Media Manager","The campaign's daily heartbeat"],["Designer","Craft across every touchpoint"]],opt:[["PR Lead","Earned amplification"],["Influencer Lead","Creator distribution"],["Photographer","Owned asset library"]]}};

/* ---- success metrics per objective ---- */
function metrics(objective,mode){
  const o=(objective||"").toLowerCase();
  const rows=[];
  const add=(k,v)=>rows.push([k,v]);
  if(/launch/.test(o)){add("Primary — Awareness","Aided + unaided awareness lift in target segment (pre/post survey)");add("Primary — Trial","First purchase / first use / downloads in launch window");}
  else if(/sales|conversion/.test(o)){add("Primary — Sales","Attributable revenue or conversion rate vs baseline period");add("Primary — Leads","Qualified leads, cost per acquisition trend");}
  else if(/reposition/.test(o)){add("Primary — Perception","Brand-attribute shift on the 2–3 target associations (tracker)");add("Primary — Consideration","Inclusion in consideration set among target audience");}
  else if(/engagement|community/.test(o)){add("Primary — Community growth","Members/followers who return, not just arrive");add("Primary — Participation","UGC volume, reply rates, repeat engagement");}
  else if(/retention|loyalty/.test(o)){add("Primary — Retention","Repeat rate / churn vs cohort baseline");add("Primary — Advocacy","Referrals, reviews, NPS movement");}
  else{add("Primary — Awareness","Reach + recall in the defined audience (not vanity impressions)");add("Primary — Behaviour","One named action: visits, sign-ups, trial — defined before launch");}
  add("Engagement quality","Watch-through / read-depth / saves and shares — signals of meaning, not scrolling");
  add("Shareability","Organic share rate; screenshots-to-group-chats is the honest KPI");
  add("Brand perception","Distinctive-asset recognition; 'brands I'd be seen with' shift");
  add("Guardrail","Cost per outcome trending down after week 2; if it rises, the creative is renting attention, not earning it");
  add("Set the baseline NOW","Whatever is chosen: measure the week BEFORE launch or 'success' will be unprovable");
  return rows;
}

function profileOf(cfg,A){
  const pt=(cfg.ptype||"").toLowerCase();
  if(cfg.prodType)return"production";
  if(/packaging/.test(pt))return"packaging";
  if(/social|content/.test(pt))return"social";
  if(/identity|rebrand/.test(pt))return"identity";
  if(/website|app/.test(pt))return"digital";
  if(/influencer/.test(pt))return"influencer";
  if(/strategy|research|communication/.test(pt))return"strategy";
  const top=((A||{}).solutions||{top:[{name:""}]}).top[0].name.toLowerCase();
  if(/packaging/.test(top))return"packaging";if(/identity|positioning/.test(top))return"identity";
  if(/social/.test(top))return"social";if(/influencer/.test(top))return"influencer";
  return"campaign";
}

function analyse(A,cfg){
  const q=A.quality, top=A.solutions.top[0];
  const brand=cfg.brand||"the brand", aud=cfg.audience||"the target audience";
  const ins=(A.insights&&A.insights[0])||{}; const insight=ins.text||ins.insight||ins.title||"See the Insight Engine section — lead with the sharpest one";
  const terr=(A.territories&&A.territories[0])||{}; const territory=terr.name||terr.title||"the leading strategic territory";
  const flags=A.flags||[];
  const prof=profileOf(cfg,A), team=TEAMS[prof]||TEAMS.campaign;
  let S="";

  /* U·01 Executive Summary */
  S+=sec("ux-exec","U·01","Executive Summary","One screen for stakeholders. Copy it into the email.",
    kv([["Project overview",`${esc(cfg.ptype||top.name)} for ${esc(brand)}${cfg.country&&cfg.country!=="Global / Multi-market"?" in "+esc(cfg.country):""}, aimed at ${esc(aud)}. Brief quality: ${q.total}/100 (${esc(q.grade.label)}).`],
    ["Core challenge",flags.length?`${flags.length} red flag${flags.length>1?"s":""} in the brief — most critically: ${esc(flags[0].title)}. ${esc(flags[0].why||"")}`:"The brief is clean; the challenge is standing out in a category that all sounds the same."],
    ["Core opportunity",esc(A.solutions.verdict)],
    ["Recommended direction",`Lead with <b>${esc(top.name)}</b> (scored ${top.score||top.pct||"top"}), anchored in ${esc(territory)}. Resolve the red flags with the client BEFORE creative development.`]]));

  /* U·02 Opportunity Gap (only if engine's own section is absent) */
  if(!document.getElementById("oppgap")){
    S+=sec("ux-oppgap","U·02","Opportunity Gap Analysis","What is everyone missing?",
      kv([["White space","See White Space Analysis (S·03) — the underexplored row is the territory competitors haven't claimed"],
      ["Underserved audiences",`Whoever the category treats as an afterthought: in most briefs like this, the heavy user nobody glamorises — interrogate whether ${esc(aud)} is actually that person`],
      ["Emerging trends","Creator-native formats and community-first launches are outperforming interruption in this category band"],
      ["Cultural opportunities","See the Cultural Tension Discovery (C·04) — each tension is an unclaimed insight territory"],
      ["Market opportunities","The mid-market is dying everywhere: be decisively accessible or decisively premium"],
      ["Innovation opportunities","Product-as-proof beats claims: what could the brand DO that makes the message redundant?"]]));
  }

  /* U·03 Learn From The Best (only if engine's own section is absent) */
  if(!document.getElementById("learnbest")){
    S+=sec("ux-learnbest","U·03","Learn From The Best","Mechanism over surface — study why these worked. Search by name; links live in the full-analysis reference library.",
      [["'Dumb Ways to Die'","Metro Trains / McCann","Safety message as entertainment property","Charm can carry a hard message further than fear"],
      ["'Share a Coke'","Coca-Cola / Ogilvy","Packaging became the campaign","Personalisation as mass media — the product is the channel"],
      ["'Real Beauty Sketches'","Dove / Ogilvy","Brand belief dramatised as an experiment","Prove the position, don't state it"],
      ["'Shot on iPhone'","Apple / TBWA\\MAL","Product capability as endless content engine","The best claim is a demonstration"],
      ["'Thank You, Mom'","P&G / W+K","Portfolio brand found one human truth","Emotional altitude above the category"]].map(r=>`<div class="ref"><div class="refs-t">${r[0]}</div><div class="src">${r[1]}</div><div class="take"><b>Why it matters:</b> ${r[2]}<br><b>Takeaway:</b> ${r[3]}</div></div>`).join(""));
  }

  /* U·04 Agency Team */
  const trow=(list,tag,col)=>list.map(r=>`<div class="k" style="color:${col}">${tag}</div><div class="v"><b>${r[0]}</b> — ${r[1]}</div>`).join("");
  S+=sec("ux-team","U·04","Agency Team Recommendations",`Staffing for a ${esc(prof)} project — sized to the brief, not to the org chart.`,
    `<div class="kv">${trow(team.ess,"ESSENTIAL","#E8262B")}${trow(team.rec,"RECOMMENDED","#8a6200")}${trow(team.opt,"OPTIONAL","#8a877e")}</div>`);

  /* U·05 Pitch Deck Summary */
  S+=sec("ux-pitch","U·05","Pitch Deck Summary","Six slides, ready to present. One thought per slide.",
    kv([["1 · Challenge",flags.length?`${esc(brand)} asked for ${esc((cfg.ptype||"a campaign").toLowerCase())} — but the brief carries ${flags.length} unresolved risk${flags.length>1?"s":""}, starting with ${esc(flags[0].title.toLowerCase())}`:`Win attention for ${esc(brand)} in a category where everyone says the same thing`],
    ["2 · Insight",esc(typeof insight==="string"?insight:JSON.stringify(insight))],
    ["3 · Opportunity",esc(A.solutions.verdict)],
    ["4 · Strategy",`${esc(territory)} — chosen over safer territories because it converts the diagnosis into an ownable position`],
    ["5 · Recommendation",`<b>${esc(top.name)}</b> as the lead engagement; scope, team and timeline per the sections below`],
    ["6 · Expected impact","Named behaviour change in the defined audience, measured against a pre-launch baseline (see Success Metrics)"]]));

  /* U·06 Risks & Challenges */
  S+=sec("ux-risks","U·06","Risks & Challenges","",
    [["high","What could go wrong",flags.length?esc(flags[0].title)+" goes unchallenged and the work is judged against an impossible promise":"Scope grows while budget doesn't","Re-contract the brief in writing at kickoff"],
    ["high","Client concerns","Subjective feedback loops ('make it pop') stall momentum","Agree evaluation criteria BEFORE first presentation: does it answer the strategy, is it distinctive, is it feasible"],
    ["med","Audience concerns",`${esc(aud)} has no reason to care unless the work enters THEIR conversation`,"Test the hook with 5 real audience members before production"],
    ["med","Budget concerns","Ambition priced above the money — quality dies quietly in compromise","Cut scope, never craft: fewer things, done properly"],
    ["med","Execution concerns","Timeline compression eats the craft phase","Protect post-production/refinement time in the schedule as non-negotiable"],
    ["low","What may fail silently","The work launches and nothing happens — no measurement was set","Baseline metrics the week before launch (U·07)"]].map(r=>`<div class="flag ${r[0]}"><span class="sev">${r[0]}</span><div><b>${r[1]}</b><div class="why">${r[2]}</div><div class="fix">→ ${r[3]}</div></div></div>`).join(""));

  /* U·07 Success Metrics */
  S+=sec("ux-metrics","U·07","Success Metrics","Success defined before launch, or it will be negotiated after.",kv(metrics(cfg.objective,cfg.mode)));

  /* U·08 Next Steps */
  S+=sec("ux-next","U·08","Next Steps","This week, with owners. Priority order.",
    kv([["1 · NOW — Account lead",flags.length?`Book the client call to resolve the red flags (${flags.slice(0,2).map(f=>esc(f.title.toLowerCase())).join("; ")}) — nothing else starts until this lands`:"Confirm scope, budget and single approver in writing"],
    ["2 · This week — Strategist",`Pressure-test the insight with 5 real people from ${esc(aud)}; kill it or sharpen it`],
    ["3 · This week — Creative Director","Review the idea ladder (S·04); pick the altitude and ban the obvious ideas by name"],
    ["4 · Next — Producer / PM","Estimate the recommended direction properly: team (U·04), timeline, third-party costs"],
    ["5 · Next — Account lead","Send the Executive Summary (U·01) + Pitch Deck Summary (U·05) to align stakeholders"],
    ["6 · Before any launch — Whole team","Set the measurement baseline (U·07) — unprovable success is failure with better PR"]]));

  return S;
}
return{analyse,profileOf};
})();
