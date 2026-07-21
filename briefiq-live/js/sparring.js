/* ============================================================
   BriefIQ — Creative Sparring Partner
   Not an answer machine: a senior strategist who challenges
   the brief, the assumptions and the user before the answers.
   Offline + deterministic. Reads the real analysis (window.__A),
   the advanced config, and a persistent learning profile.
   Renders S·sections ABOVE the report: challenge first, answers second.
   ============================================================ */
const SparringEngine=(function(){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sec=(id,num,title,lede,body)=>`<div class="sec" id="${id}"><div class="sec-head"><span class="sec-num">${num}</span><h2>${title}</h2></div>${lede?`<div class="lede">${lede}</div>`:""}${body}</div>`;
const kv=rows=>`<div class="kv">${rows.filter(r=>r[1]).map(r=>`<div class="k">${r[0]}</div><div class="v">${r[1]}</div>`).join("")}</div>`;

/* ---------- learning profile ---------- */
const Profile={
  KEY:"briefiq_profile",
  get(){try{return JSON.parse(localStorage.getItem(this.KEY))||{n:0,roles:{},industries:{},modes:{},gaps:{},flags:{},scores:[],prodTypes:{}}}catch(e){return{n:0,roles:{},industries:{},modes:{},gaps:{},flags:{},scores:[],prodTypes:{}}}},
  record(A,cfg){
    const p=this.get(); p.n++;
    const bump=(m,k)=>{if(k)m[k]=(m[k]||0)+1};
    bump(p.roles,cfg.role); bump(p.industries,A.inputs&&A.inputs.industry||cfg.industry);
    bump(p.modes,cfg.mode); bump(p.prodTypes,cfg.prodType);
    (A.quality.gaps||[]).forEach(g=>bump(p.gaps,(g.field||g.title||g).toString().slice(0,40)));
    (A.flags||[]).forEach(f=>bump(p.flags,f.title));
    p.scores.push(A.quality.total); if(p.scores.length>30)p.scores.shift();
    localStorage.setItem(this.KEY,JSON.stringify(p)); return p;
  },
  top(m,n){return Object.entries(m||{}).sort((a,b)=>b[1]-a[1]).slice(0,n)},
  choose(rung){const p=this.get();p.chosen=p.chosen||{};p.chosen[rung]=(p.chosen[rung]||0)+1;localStorage.setItem(this.KEY,JSON.stringify(p));return p.chosen}
};

/* ---------- role challenge sets ---------- */
const ROLE_CH={
"Creative Director":[["Strategic","Does this idea solve the diagnosed problem, or just decorate the brief you were handed?"],["Originality","Name three campaigns this resembles. If you can, the category already owns it — not you."],["Award potential","Would this survive a Cannes jury asking 'what's the insight?' — or only a client asking 'is it on brand?'"]],
"Designer":[["Visual","Cover the logo. Is the work still unmistakably this brand? If not, you've styled, not designed."],["Craft","Which single element would a Type Directors Club judge zoom into — and does it hold up at that zoom?"],["Distinctiveness","Put this next to the three category leaders. Does it belong to them or to you?"]],
"Strategist":[["Insight","Is your insight a truth people would nod at in a bar — or a claim only a boardroom accepts?"],["Behaviour","What exact behaviour changes, for whom, by when? 'Awareness' is not a behaviour."],["Market","What does this audience do at 7am and 9pm? If you don't know, the segmentation is a spreadsheet, not people."]],
"Account Manager":[["Feasibility","Which deliverable dies first when the timeline slips? Decide now, not in week three."],["Budget","What has the client been promised that this budget cannot buy? Say it out loud before they do."],["Timeline","The stated deadline vs the real one: which approvals will eat the difference?"]],
"Photographer":[["Visual storytelling","What is the one frame that tells the whole story? If you need a caption, keep looking."],["Production","What are you shooting at golden hour that the schedule has actually placed at noon?"]],
"Producer":[["Execution","Which part of this idea is unshootable at this budget — and what's the honest workaround?"],["Logistics","Weather, permits, talent: which of the three has no plan B right now?"]]};
const ROLE_ALIAS={"Art Director":"Creative Director","Copywriter":"Creative Director","Brand Designer":"Designer","Packaging Designer":"Designer","UX/UI Designer":"Designer","Motion Designer":"Designer","Social Media Manager":"Strategist","Community Manager":"Strategist","Marketing Manager":"Strategist","Founder / Business Owner":"Strategist","Client Service Lead":"Account Manager","Production Manager":"Producer","Executive Producer":"Producer","Director":"Creative Director","Director of Photography":"Photographer","Videographer":"Photographer","Editor":"Producer","Influencer Marketing Manager":"Strategist","PR Manager":"Strategist"};

/* ---------- white space per industry ---------- */
const WS={
"Fintech / Banking":{done:"'Banking made simple' app-demo ads; blue gradients; smiling phone-holders",sat:"Trust claims, 'seamless' language, fee-comparison tables",over:"Purple/teal fintech palette, isometric illustrations, 'for the way you live'",emerg:"Financial shame honesty, community lending stories, voice-note banking for informal markets",under:"Money as family drama; humour about money taboos; product-as-proof stunts (live fee counters)"},
"FMCG / Food & Beverage":{done:"Taste close-ups, family tables, celebrity endorsement",sat:"'Made with love/real ingredients' claims",over:"Slow-motion pours, drone farm shots",emerg:"Street-food culture credibility, creator-led recipe formats",under:"Category rituals owned as brand property; packaging as media"},
"Telco / Tech":{done:"Network coverage maps, speed claims, unlimited everything",sat:"'Connecting people' emotional montages",over:"Youth dancing with phones",emerg:"Digital-life admin honesty, SME hustle enablement",under:"Network as public utility storytelling; dead-zone humour"},
"Fashion / Beauty":{done:"Aspirational campaigns, influencer seeding",sat:"'Real beauty' positioning (post-Dove)",over:"Clean-girl minimalism, unboxing",emerg:"Repair/resale culture, hyperlocal style codes",under:"Craft provenance told as thriller; sizing honesty"},
"Health / Pharma":{done:"Doctor-in-coat authority, before/after",sat:"Stock-photo wellness",over:"'Your journey' language",emerg:"Peer testimony, symptom honesty with humour",under:"Health literacy as entertainment; caregiver stories"},
"Betting / Gaming":{done:"Big-win fantasies, odds boosts, jersey sponsorships",sat:"Bro-banter tone",over:"Cash-rain visuals",emerg:"Responsible-play as brand spine, skill/community framing",under:"Loss honesty; fandom depth beyond match-day"},
"_generic":{done:"Category-standard claims and borrowed-interest celebrity work",sat:"Emotional montage + tagline formulas",over:"Trend-jacking without a brand idea",emerg:"Creator-native formats, community-first launches, radical transparency",under:"Owning one distinctive brand ritual, sound or visual property; product-as-proof demonstrations"}};

/* ---------- deterministic uniqueness scoring ---------- */
function scoreIdea(text,inputs){
  const t=(text||"").toLowerCase();
  let h=0;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;
  const base=k=>45+((h>>k)%31);           // 45–75 deterministic spread
  let orig=base(2),dist=base(5),sim=base(8),cult=base(11),feas=base(14);
  const cliches=["viral","engage","authentic","seamless","innovative","cutting-edge","revolution"];
  cliches.forEach(c=>{if(t.includes(c)){orig-=7;sim+=6}});
  ["ritual","first-ever","live","stunt","hijack","street","made only","never been"].forEach(c=>{if(t.includes(c)){orig+=6;dist+=5}});
  ["local","culture","slang","community","nairobi","lagos","matatu","boda"].forEach(c=>{if(t.includes(c))cult+=8});
  ["tv","broadcast","stunt","event","celebrity"].forEach(c=>{if(t.includes(c))feas-=5});
  ["social","organic","creator","whatsapp","radio"].forEach(c=>{if(t.includes(c))feas+=5});
  const clamp=v=>Math.max(15,Math.min(96,Math.round(v)));
  return{orig:clamp(orig),dist:clamp(dist),sim:clamp(100-sim*0.6),cult:clamp(cult),feas:clamp(feas)};
}
const scoreRow=s=>`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${[["Originality",s.orig],["Distinctiveness",s.dist],["Category similarity",s.sim,"low is good"],["Cultural relevance",s.cult],["Feasibility",s.feas]].map(x=>`<span class="tag" title="${x[2]||""}">${x[0]} ${x[1]}</span>`).join("")}</div>`;

/* ---------- idea evolution ladder ---------- */
function ladder(inputs){
  const b=inputs.brand||"the brand", a=inputs.audience||"the audience", o=(inputs.objective||"the objective").toLowerCase();
  return[
  {name:"Safe Idea",idea:`A polished campaign: film + social cutdowns telling ${b}'s benefit story to ${a}, on-brand and on-brief.`,S:"Approvable, fast, low internal friction",W:"Invisible in a feed; borrows the category's grammar",R:"Money spent, nothing remembered",C:"Low–medium",E:"Baseline — works only with heavy media spend"},
  {name:"Effective Idea",idea:`A single-minded proposition dramatised through one repeatable creative device ${b} can own across every touchpoint.`,S:"Distinctive asset building; compounding recognition",W:"Needs discipline — the device must survive stakeholders",R:"Device chosen for cleverness, not fit",C:"Medium",E:"High over 12+ months if kept consistent"},
  {name:"Bold Idea",idea:`${b} publicly names the category's uncomfortable truth for ${a} — and builds the campaign as proof it acts differently.`,S:"Earned conversation; positions competitors as the past",W:"Requires client courage and legal patience",R:"Backlash if the product can't back the claim",C:"Medium",E:"High — honesty is rare and shareable"},
  {name:"Category Disrupting Idea",idea:`Break a convention every competitor obeys: change where, when or how ${b} shows up (product-as-media, service-as-campaign).`,S:"Redefines comparison set; PR-native",W:"Harder to test; no benchmark",R:"Reads as gimmick without strategic spine",C:"Medium–high",E:"Very high if the disruption maps to the diagnosis"},
  {name:"Award-Worthy Idea",idea:`Find the cultural tension ${a} lives daily, and let ${b} resolve it with a real act — a product change, platform or intervention, not an ad about one.`,S:"Insight + act + craft: the jury checklist and the consumer's",W:"Slowest to make; most people can kill it",R:"Act too small to matter, or too far from the brand",C:"High",E:"Highest ceiling — effectiveness papers are written about these"}];
}
function recommend(inputs){
  const budget=inputs.budget||"", mat=(inputs.maturity||"").toLowerCase();
  if(/micro|small/.test(budget))return["Bold Idea","Small budgets can't buy attention — they must earn it. Safe work at this spend disappears; boldness is the economically rational choice."];
  if(/challenger|new|pre-launch/.test(mat))return["Category Disrupting Idea","Challengers and new brands lose by the category's rules. Break a convention the leader is too invested to follow."];
  if(/major|large/.test(budget))return["Award-Worthy Idea","This budget can fund a real act, not just media. Spend it building something culture talks about, then amplify."];
  return["Effective Idea","Without extreme budget pressure or challenger urgency, compounding distinctiveness beats one-off bravery. Build the ownable device — push to Bold where the client shows appetite."];
}

/* ---------- main ---------- */
function analyse(A,cfg){
  const inputs=Object.assign({},A.inputs||{},cfg);
  const b=inputs.brand||"the brand", aud=inputs.audience||"the audience";
  const ind=inputs.industry&&WS[inputs.industry]?inputs.industry:"_generic";
  const p=Profile.record(A,cfg);
  let S="";

  /* S·01 Challenge the brief */
  const briefCh=[];
  (A.flags||[]).slice(0,3).forEach(f=>briefCh.push(["The brief",`${f.title} — ${f.why||"push back before work starts, not after."}`]));
  briefCh.push(["Assumptions",`The brief assumes ${aud} is waiting to hear from ${b}. They aren't. What earns the interruption?`]);
  briefCh.push(["Audience",inputs.audience?`"${esc(inputs.audience)}" — is that a person or a demographic? Describe one real individual's Tuesday or the targeting is fiction.`:"No audience defined — you are about to make work for 'everyone', which is work for no one."]);
  briefCh.push(["Obvious ideas",`The first three ideas any team has for this brief already exist in the category. Ban them by name in the kickoff.`]);
  briefCh.push(["Category conventions",`List five things every ${ind==="_generic"?"competitor":esc(ind)} ad does. Your idea must break at least one on purpose.`]);
  briefCh.push(["Your thinking",p.n>3?`Across your ${p.n} analyses, your most repeated gap is "${esc((Profile.top(p.gaps,1)[0]||["none"])[0])}". Check it before the client does.`:"First briefs with a sparring partner: expect your favourite idea to be the second-most obvious one. Dig past it."]);
  S+=sec("sp-brief","S·01","Challenge The Brief","Before answers: six pressure tests. If the thinking survives these, it deserves the report below.",kv(briefCh));

  /* S·02 Challenge my thinking */
  const q=[["What if the opposite were true?",`Everyone believes ${aud} wants more from ${b}. What if they want less — fewer steps, fewer messages, less brand?`],["What is everyone else doing?",`${WS[ind].sat}. If your idea sits in that sentence, restart.`],["Why would this fail?","Write the post-mortem first: 'It failed because ___.' The blank is your real risk register."],["What are we assuming?","Circle every unverified noun in the brief: the audience, the problem, the deadline, the budget. Which would collapse the strategy if wrong?"],["What would make this remarkable?","Literally: worth making a remark about. What would a stranger tell someone at dinner?"],["What would make this culturally relevant?",`What is ${aud} arguing about this month that ${b} has the right to enter?`],["What would make this impossible to ignore?","Scale, surprise or self-interest — pick the one this budget can actually afford."],["What would Cannes judges criticise?","'Nice film, where's the idea?' Separate the idea from its first execution and test it naked."],["What would an ordinary consumer criticise?","'What's in it for me?' If the answer takes more than one sentence, the proposition isn't finished."],["What is the most boring version?",`A montage of ${aud} smiling while a voice-over says the strategy. Write it out — then measure your idea's distance from it.`],["What is the boldest version?","The version legal would reject and the CMO secretly loves. Find the executable point just below it."]];
  S+=sec("sp-think","S·02","Challenge My Thinking","Eleven provocations, answered against this brief. Answer them in writing before opening the ideas section.",kv(q));

  /* S·03 White space */
  const w=WS[ind];
  S+=sec("sp-white","S·03","White Space Analysis",`Where the ${ind==="_generic"?"category":esc(ind)} is crowded — and where it isn't.`,
    kv([["Already done",w.done],["Saturated",w.sat],["Overused",w.over],["Emerging",w.emerg],["Underexplored — go here",`<b>${w.under}</b>`]]));

  /* S·04 Idea evolution + uniqueness scores */
  const [recName,recWhy]=recommend(inputs);
  S+=sec("sp-ladder","S·04","Idea Evolution — Five Altitudes","The same brief answered at five levels of courage. Scores are heuristic — use them to argue, not to decide.",
    ladder(inputs).map(L=>{
      const sc=scoreIdea(L.idea+b+aud,inputs);
      return `<div class="${L.name===recName?"sol lead":"sol"}"><b>${L.name}${L.name===recName?" — RECOMMENDED":""}</b><p style="margin:6px 0">${esc(L.idea)}</p>${kv([["Strengths",L.S],["Weaknesses",L.W],["Risks",L.R],["Cost",L.C],["Effectiveness",L.E]])}${scoreRow(sc)}<div style="margin-top:10px"><span class="advpill sp-choose" data-rung="${L.name}">✓ Choose this route</span></div></div>`;
    }).join("")+`<p style="margin-top:12px"><b>Most appropriate: ${recName}.</b> ${recWhy}</p>`);

  /* S·05 Role-specific challenge */
  const roleKey=ROLE_CH[cfg.role]?cfg.role:(ROLE_ALIAS[cfg.role]||null);
  const rc=roleKey?ROLE_CH[roleKey]:[["Generalist","No role selected — pick your role in Advanced Configuration and the sparring gets personal."]];
  S+=sec("sp-role","S·05",`Role Challenge${cfg.role?" — "+esc(cfg.role):""}`,roleKey&&roleKey!==cfg.role?`Challenged as ${esc(roleKey)} (closest sparring set to your role).`:"",
    kv(rc.map(r=>[r[0],r[1]])));

  /* S·06 Inspiration vs imitation */
  S+=sec("sp-refs","S·06","Inspiration vs Imitation","How to use every reference in this report (and any you collect).",
    kv([["Learn","The mechanism: why it worked — the tension it resolved, the behaviour it changed, the media logic. Mechanisms transfer."],["Never copy","The execution surface: the visual style, the line, the stunt itself. Surfaces are owned by whoever did them first; copies fund the original's fame."],["Differentiate",`Ask of each reference: what did it leave undone for ${b}? ${w.under.split(";")[0]} — no reference in this report has claimed that yet.`]]));

  /* S·07 Learning profile */
  const topRole=Profile.top(p.roles,1)[0], topInd=Profile.top(p.industries,2), topGaps=Profile.top(p.gaps,3), topFlags=Profile.top(p.flags,2);
  const avg=p.scores.length?Math.round(p.scores.reduce((x,y)=>x+y,0)/p.scores.length):0;
  const trend=p.scores.length>2?(p.scores[p.scores.length-1]>=avg?"improving":"below your average — slow down on intake"):"—";
  S+=sec("sp-profile","S·07","Your Thinking Profile",`Learned locally from ${p.n} analys${p.n===1?"is":"es"} on this device — it never leaves your browser.`,
    kv([["Role",topRole?`${esc(topRole[0])} (${topRole[1]}×)`:"Not established yet"],["Industries",topInd.length?topInd.map(x=>esc(x[0])).join(", "):"—"],["Brief quality avg",p.scores.length?avg+"/100 — latest "+p.scores[p.scores.length-1]+" ("+trend+")":"—"],["Common blind spots",topGaps.length?topGaps.map(x=>`${esc(x[0])} (${x[1]}×)`).join(" · "):"None recurring yet"],["Recurring red flags",topFlags.length?topFlags.map(x=>esc(x[0])).join(" · "):"—"],["Patterns",(function(){const tm=Profile.top(p.modes,1)[0],tot=Object.values(p.modes).reduce((a,b)=>a+b,0)||1;const L=[];if(tm&&tm[1]/tot>0.7&&p.n>3)L.push(`You run "${esc(tm[0])}" outputs ${Math.round(tm[1]/tot*100)}% of the time — other lenses may expose what this one hides.`);if(p.n>3&&!Object.keys(p.prodTypes).length)L.push("You never brief production projects — execution thinking may be a blind spot.");if(p.n>3&&Object.keys(p.industries).length===1)L.push("All your briefs are one industry — borrow mechanics from adjacent categories.");const ch=p.chosen||{},ct=Object.values(ch).reduce((a,b)=>a+b,0);
if(ct>2){const tc=Profile.top(ch,1)[0];if(/Safe|Effective/.test(tc[0])&&tc[1]/ct>0.6)L.push(`You favour ${tc[0].toLowerCase()}s ${Math.round(tc[1]/ct*100)}% of the time — try the rung above on your next low-risk brief.`);else if(/Bold|Disrupting|Award/.test(tc[0]))L.push(`You choose ${tc[0].toLowerCase()}s most — make sure feasibility keeps up with ambition.`);}
return L.join(" ")||(p.n>3?"Healthy variety across modes and industries.":"Patterns appear after a few analyses.")})()],["Next challenge",p.n<3?"Run three briefs and the sparring starts adapting to your patterns.":topGaps[0]?`Before your next analysis, fill "${esc(topGaps[0][0])}" in the brief yourself — it has been missing ${topGaps[0][1]} times.`:"Raise your boldness: pick the ladder rung above the one you shipped last time."]]));

  return S;
}

/* SWOR + weaknesses on every engine-generated idea card */
function annotateIdeas(root){
  const host=root.querySelector("#ideas"); if(!host)return;
  host.querySelectorAll(".idea,.icard,details").forEach(card=>{
    if(card.querySelector(".sp-swor"))return;
    const txt=card.textContent||"", sc=scoreIdea(txt,{});
    const d=document.createElement("div"); d.className="sp-swor";
    d.style.cssText="margin-top:10px;padding:12px 14px;border:1.5px dashed #E8262B;border-radius:12px;font-size:13px";
    d.innerHTML=`<div style="font-family:'Space Mono';font-size:9.5px;letter-spacing:1.5px;color:#E8262B;margin-bottom:6px">⚠ POTENTIAL WEAKNESSES — WHY THIS COULD FAIL</div>
    <b>Consumers ignore it if</b> the hook stays category-generic — scroll past in under 2s.<br>
    <b>Client rejects it if</b> it can't be traced to the brief's objective in one sentence.<br>
    <b>Execution risk:</b> ${sc.feas<50?"high — this needs production scale the budget may not carry":"moderate — protect craft time in the schedule"}.<br>
    <b>Copyable?</b> ${sc.dist<55?"Yes — competitors could run this tomorrow; add an ownable asset":"Harder — distinctive mechanics raise the moat"}.<br>
    <b>Mitigation:</b> pre-test the hook with 5 real audience members; kill or sharpen before production.
    <div style="margin-top:6px;font-family:'Space Mono';font-size:9.5px;color:#55534e">S: momentum-ready &nbsp;W: ${sc.orig<55?"low originality":"needs craft"} &nbsp;O: ${sc.cult>60?"cultural traction":"earned-media angle"} &nbsp;R: ${sc.feas<50?"execution":"sameness"}</div>`;
    card.appendChild(d);
  });
}
/* annotate reference cards already rendered by the engine */
function annotateRefs(root){
  root.querySelectorAll(".ref").forEach(r=>{
    if(r.querySelector(".sp-note"))return;
    const d=document.createElement("div");
    d.className="sp-note";
    d.style.cssText="margin-top:8px;font-family:'Space Mono';font-size:9.5px;letter-spacing:1px;color:#8a6200";
    d.textContent="⚖ LEARN THE MECHANISM — NEVER THE SURFACE. ASK: WHAT DID THIS LEAVE UNDONE?";
    r.appendChild(d);
  });
}
return{analyse,annotateRefs,annotateIdeas,Profile};
})();
