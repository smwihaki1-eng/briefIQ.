/* ============================================================
   BriefIQ — Production Intelligence
   Offline, rule-based production analysis for film/photo/audio
   projects. Reads the advanced-config production fields and
   renders 13 production sections into the existing report,
   using the same .sec card language as engine-local.js.
   ============================================================ */
const ProductionEngine=(function(){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---- production type profiles ---- */
const TYPES={
"TV Commercial":{cat:"film",fmt:"16:9 broadcast master + cutdowns",dur:"30s hero (+15s/6s cutdowns)",days:2,post:3,crew:["Director","1st AD","DOP","Gaffer","Sound recordist","Art director","Stylist","Producer","PM"],split:{pre:15,shoot:35,talent:10,gear:10,post:20,lic:5,cont:5},treat:{tone:"Polished, cinematic, single-minded — one idea told beautifully",structure:"Problem → tension → product turn → payoff in under 30 seconds",cam:"Controlled camera, motivated moves, hero product lighting",edit:"Tight narrative cut; every frame earns its place",sound:"Composed score or licensed track + designed SFX; clean VO"},refs:[["Guinness 'Surfer'","AMV BBDO / Jonathan Glazer","Proof a TVC can feel like cinema — commit fully to one image"],["Safaricom 'Niko Na Safaricom'","Kenyan market classic","Local pride told through people, not product specs"],["Apple 'Shot on iPhone' TVCs","TBWA\\Media Arts Lab","Product-as-proof: the work demonstrates the claim"]]},
"Digital Commercial":{cat:"film",fmt:"9:16 + 1:1 + 16:9 versions",dur:"15–30s, hook in first 2s",days:1,post:2,crew:["Director/DOP","AC","Sound","Producer","Stylist"],split:{pre:12,shoot:33,talent:10,gear:10,post:25,lic:5,cont:5},treat:{tone:"Native to feed — energetic, direct, thumb-stopping",structure:"Hook (0–2s) → value (2–10s) → CTA; design for sound-off",cam:"Handheld energy, close focal lengths, vertical-first framing",edit:"Fast, caption-driven, pattern interrupts every 3–4s",sound:"Trending-safe music beds; captions carry the message"},refs:[["Duolingo TikTok output","In-house","Platform-native beats polished — the mascot IS the strategy"],["Nike 'You Can't Stop Us'","W+K","Split-screen editing as the idea itself"],["Squatty Potty 'Unicorn'","Harmon Brothers","Long-form digital sell that people chose to watch"]]},
"Brand Film":{cat:"film",fmt:"16:9 hero film + social cutdowns",dur:"60–120s",days:2,post:4,crew:["Director","DOP","Gaffer","Sound","Art dept","Producer","PM"],split:{pre:18,shoot:30,talent:8,gear:10,post:22,lic:6,cont:6},treat:{tone:"Emotional, elevated, belief-led — why the brand exists",structure:"World → tension → belief stated → brand as resolution",cam:"Cinematic glass, natural light bias, human faces",edit:"Breathing room; let moments land before cutting",sound:"Original score builds to a swell; sparse, honest VO"},refs:[["Dove 'Real Beauty Sketches'","Ogilvy","Brand belief dramatised as an experiment"],["Johnnie Walker 'Dear Brother'","Student film gone global","Emotional storytelling beats budget"],["Airbnb 'We Accept'","In-house","A brand film that is a position, not an ad"]]},
"Corporate Documentary":{cat:"doc",fmt:"16:9, interview + vérité",dur:"3–8 min",days:3,post:4,crew:["Director","DOP","Sound recordist","Producer","2nd camera"],split:{pre:15,shoot:30,talent:2,gear:12,post:28,lic:6,cont:7},treat:{tone:"Credible, human, unpolished enough to be believed",structure:"Character-led: one person's story carries the company's",cam:"Two-cam interviews, vérité b-roll, available light",edit:"Story spine from interview pulls; b-roll proves the words",sound:"Location sound cleaned; subtle score under key beats"},refs:[["Patagonia films","In-house studio","Company docs people watch voluntarily — mission first"],["'Print the Legend'","Netflix","Corporate access + editorial honesty = trust"],["Mailchimp Presents","In-house","A brand acting like a studio, not an advertiser"]]},
"Short Documentary":{cat:"doc",fmt:"16:9 festival/online",dur:"5–15 min",days:4,post:6,crew:["Director","DOP","Sound recordist","Producer","Editor (early)"],split:{pre:15,shoot:28,talent:2,gear:12,post:30,lic:6,cont:7},treat:{tone:"Observational, patient, subject-first",structure:"Three acts found in the edit; shoot for moments not lines",cam:"Vérité coverage, long lenses for intimacy at distance",edit:"Radio cut first — the story must work with eyes closed",sound:"Atmos-rich location sound; score only where earned"},refs:[["'The Last Repair Shop'","LA Times/Searchlight","Ordinary people, extraordinary dignity"],["Nowness shorts","Various","Craft-forward short docs as brand adjacency"],["'Zion'","Netflix","11 minutes proving short docs can gut-punch"]]},
"Social Media Video":{cat:"film",fmt:"9:16 vertical-first",dur:"7–60s per asset",days:1,post:2,crew:["Content director/shooter","Assistant","Producer"],split:{pre:10,shoot:30,talent:12,gear:8,post:28,lic:5,cont:7},treat:{tone:"Native, casual, creator-coded — not an ad wearing a costume",structure:"Hook → payoff loop; series logic over one-offs",cam:"Phone-plus rigs, available light, real locations",edit:"Cut on the platform's rhythm; captions always",sound:"Platform audio trends where rights allow; original hooks"},refs:[["Ryanair TikTok","In-house","Self-aware brand voice beats production value"],["Washington Post TikTok","In-house","Legacy brand translated into creator language"],["GoPro UGC engine","Community","The audience as your production department"]]},
"Product Film":{cat:"film",fmt:"16:9 + 1:1 cutdowns",dur:"30–90s",days:1,post:3,crew:["Director/DOP","Gaffer","Product stylist","Motion control op","Producer"],split:{pre:15,shoot:30,talent:3,gear:18,post:24,lic:4,cont:6},treat:{tone:"Precise, tactile, fetishised detail",structure:"Anticipation → reveal → capability montage → hero end-frame",cam:"Macro, probe lens, motion control, controlled highlights",edit:"Cut to sound design; rhythm of clicks and swooshes",sound:"Designed SFX carry it; minimal or no VO"},refs:[["Apple product films","In-house","The genre's grammar: light, macro, inevitability"],["Nothing tech launches","In-house","Transparent design turned into visual identity"],["Aesop product work","Various","Texture and restraint over spectacle"]]},
"Music Video":{cat:"film",fmt:"16:9 or 4:3 stylised",dur:"Track length",days:2,post:4,crew:["Director","DOP","Gaffer","Art director","Choreographer","Producer","PM"],split:{pre:18,shoot:35,talent:8,gear:12,post:18,lic:2,cont:7},treat:{tone:"Artist-first world-building; one strong visual concept",structure:"Performance spine + concept escalation per verse",cam:"Bold moves, practical effects in-camera where possible",edit:"Cut on the grid of the track; save a gear-shift for the bridge",sound:"The track is the sound design; sync is everything"},refs:[["'This Is America'","Hiro Murai","Choreographed single-location escalation"],["Sauti Sol videos","Various EA directors","East African visual language at export quality"],["'HUMBLE.'","Dave Meyers","One striking image per section, relentlessly"]]},
"Photography Production":{cat:"photo",fmt:"Stills library + key visuals",dur:"—",days:1,post:2,crew:["Photographer","Digital tech","Assistant","Stylist","HMU","Producer"],split:{pre:15,shoot:35,talent:12,gear:10,post:15,lic:6,cont:7},treat:{tone:"Defined by usage: campaign heroes vs content library",structure:"Shot list by usage matrix — every layout accounted for",cam:"Consistent lighting logic so the library feels like one world",edit:"Selects same-day; retouch brief locked before shoot",sound:"—"},refs:[["Annie Leibovitz campaign work","Various","Character in a single frame"],["Osborne Macharia","Kenyan fine-art commercial","Afro-futurist local storytelling, global standard"],["Aesop / Apartamento aesthetic","Various","Quiet product photography systems"]]},
"Event Coverage":{cat:"doc",fmt:"Highlights film + stills + social same-day",dur:"60–90s highlight + raw moments",days:1,post:1,crew:["Lead shooter","2nd shooter","Photographer","Editor on-site","Producer"],split:{pre:10,shoot:40,talent:0,gear:15,post:22,lic:5,cont:8},treat:{tone:"Energy and proof — 'you had to be there'",structure:"Arrival → build → peak moment → afterglow + voices",cam:"Run-and-gun two-cam, long lens for candids",edit:"Same-night social edit; hero film within 48h",sound:"Live atmos + music bed; speaker soundbites"},refs:[["Apple keynote recaps","In-house","Event as narrative, not coverage"],["Boiler Room","In-house","The crowd is the content"],["TED cutdowns","In-house","Talks atomised into shareable proof"]]},
"Animation":{cat:"anim",fmt:"Any aspect; built not shot",dur:"15–90s",days:0,post:6,crew:["Animation director","Illustrator/designer","Animators","Sound designer","Producer"],split:{pre:25,shoot:0,talent:5,gear:5,post:50,lic:8,cont:7},treat:{tone:"Style IS the idea — pick one world and commit",structure:"Design boards → animatic locks story before a frame moves",cam:"n/a — camera lives in the animatic",edit:"Locked at animatic stage; timing refined per scene",sound:"Score + designed SFX composed to picture"},refs:[["'Back to the Start' Chipotle","Johnny Kelly","Animation carrying a values argument"],["Headspace brand animation","In-house","A proprietary illustrated universe"],["Cartoon Network idents","Various","Style-as-brand at scale"]]},
"Motion Graphics":{cat:"anim",fmt:"Platform-led; template-able",dur:"6–30s",days:0,post:3,crew:["Motion designer","Designer","Sound designer","Producer"],split:{pre:20,shoot:0,talent:0,gear:5,post:60,lic:8,cont:7},treat:{tone:"Typography and system — brand kit in motion",structure:"Message hierarchy animated: one thought per beat",cam:"n/a",edit:"Snap timing to sound design; loop-ability for feeds",sound:"SFX-led; music optional"},refs:[["Spotify Wrapped","In-house","Data turned into a motion identity"],["Bloomberg graphics language","In-house","Editorial motion system"],["F1 broadcast package","Various","Speed and hierarchy in motion"]]},
"Podcast Production":{cat:"audio",fmt:"Audio + video versions for clips",dur:"20–60 min episodes",days:1,post:2,crew:["Producer","Sound engineer","Videographer (if filmed)","Editor"],split:{pre:15,shoot:25,talent:15,gear:10,post:25,lic:3,cont:7},treat:{tone:"Conversational authority; format is the brand",structure:"Cold open hook → segments with names → repeatable outro",cam:"If filmed: 3-cam static + clean single per guest",edit:"Cut for clips first — every episode yields 5+ verticals",sound:"Broadcast loudness (-16 LUFS), music stings, clean de-noise"},refs:[["'The Diary of a CEO'","In-house","Video podcast as a content flywheel"],["NPR production standard","NPR","The audio quality bar"],["'Song Exploder'","Hrishikesh Hirway","A format so strong it IS the IP"]]},
"Interview Series":{cat:"doc",fmt:"16:9 + vertical clips per episode",dur:"3–10 min per episode",days:2,post:3,crew:["Director","DOP","Sound recordist","Producer","Editor"],split:{pre:15,shoot:30,talent:8,gear:12,post:25,lic:3,cont:7},treat:{tone:"Consistent frame, rotating humans — the format carries it",structure:"Same questions/beats per episode; series identity in the repeatable",cam:"Locked look: same lens, light logic, backdrop family",edit:"Template timeline per episode for speed and consistency",sound:"Identical treatment chain per episode"},refs:[["'Hot Ones'","First We Feast","A format with rules is a franchise"],["Vogue '73 Questions'","In-house","One-take format as brand signature"],["'Chicken Shop Date'","Amelia Dimoldenberg","Persona + format > budget"]]}};
const TYPE_NAMES=Object.keys(TYPES);

/* ---- production roles + their sharpest client questions ---- */
const ROLES={
"Executive Producer":["What does success look like commercially — and who signs it off?","Is the budget approved or aspirational?","What's the appetite for overage if weather/talent forces a move?"],
"Producer":["Who is the single point of approval on the client side?","Are usage rights and licensing period agreed before we cast?","What's fixed — date, budget or scope? (Pick two.)"],
"Production Manager":["Are locations confirmed or wishlist?","What are the working-hour and permit constraints?","Who books travel/catering — us or client procurement?"],
"Director":["What's the one feeling the audience must leave with?","How much creative latitude exists after treatment sign-off?","Is there a reference the client keeps returning to — and why?"],
"Assistant Director":["What's the hard out each shoot day?","Which scenes are weather-dependent and what's the cover set?","Any minors, animals or stunts that change the schedule math?"],
"Creative Director":["Does this production ladder up to a campaign idea, or is it the idea?","What's off-brand — what must this never look like?","Who else is producing content for this brand right now?"],
"Art Director":["What existing brand world must sets/props live inside?","Are product mock-ups available, and how hero-ready are they?","What's the art budget as a real number, not a vibe?"],
"Director of Photography":["Is the look reference-locked before the tech recce?","What's the delivery spec — HDR, broadcast, social-first?","How much lighting time does the schedule actually give me?"],
"Photographer":["How will the images be used — layouts dictate the shot list?","How many final retouched selects are in scope?","Who owns selects and rejects, and for how long?"],
"Videographer":["Am I delivering edited pieces or rushes?","What's the turnaround for the first cut?","Single-shooter or is there support on the day?"],
"Editor":["Is there a locked script/animatic or am I finding the story?","How many revision rounds are budgeted?","Who supplies music — licensed, composed or library?"],
"Sound Designer":["What's the mix spec per platform?","Is location audio usable or are we rebuilding?","VO: cast, recorded and approved by whom?"],
"Motion Designer":["Are brand motion guidelines defined or am I setting them?","Which assets exist as vectors vs need rebuilding?","How many aspect-ratio versions are truly needed?"],
"Animator":["Is the animatic approved before animation starts?","Frame rate/style locked — 2D, 3D, mixed?","What's the revision policy after animation begins?"],
"Stylist":["What's the wardrobe budget and return policy?","Talent sizes confirmed how far before the shoot?","Any brand/label conflicts to avoid on camera?"],
"Set Designer":["Build, dress or location-as-found?","Strike requirements — does the space return to original state?","What's the art department's prep window on-site?"],
"Casting Director":["Usage/territory/period for talent buyouts?","Real people, actors or influencers — and who approves?","What's the callback and fitting schedule?"],
"Location Manager":["Permits, noise limits and neighbour notice requirements?","Power, parking and staging space on-site?","What's the wet-weather alternative?"],
"Account Manager":["What has the client been promised that isn't in the brief?","What's the real deadline vs the stated one?","Who above our contact can veto the work late?"],
"Client":["What does the production team need from us by when?","Where are the cost drivers — what makes this cheaper?","What do we own afterwards, and what expires?"]};
const ROLE_NAMES=Object.keys(ROLES);

/* ---- helpers ---- */
function money(n,cur){if(!n)return null;const s=Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");return (cur||"$")+s}
function parseBudget(str){const m=String(str||"").replace(/,/g,"").match(/(\d+(?:\.\d+)?)\s*([km])?/i);if(!m)return 0;let n=parseFloat(m[1]);if(/k/i.test(m[2]||""))n*=1e3;if(/m/i.test(m[2]||""))n*=1e6;return n}
const kv=(rows)=>`<div class="kv">${rows.filter(r=>r[1]).map(r=>`<div class="k">${r[0]}</div><div class="v">${r[1]}</div>`).join("")}</div>`;
const sec=(id,num,title,lede,body)=>`<div class="sec" id="${id}"><div class="sec-head"><span class="sec-num">${num}</span><h2>${title}</h2></div>${lede?`<div class="lede">${lede}</div>`:""}${body}</div>`;
const list=(items)=>`<div class="kv">${items.map(i=>`<div class="k">${i[0]}</div><div class="v">${i[1]}</div>`).join("")}</div>`;
const chips=(arr)=>`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">${arr.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>`;

/* ---- main ---- */
function analyse(cfg){
  const T=TYPES[cfg.type]||null;
  const t=T||TYPES["Brand Film"];
  const typeName=cfg.type||"Production";
  const role=cfg.role||"";
  const cur=(cfg.currency||"").match(/[$€£¥₦₹]|KSh|R\b|Rp|R\$|₵/)?.[0]||"$";
  const budget=parseBudget(cfg.prodBudget||cfg.budgetText);
  const days=parseInt(cfg.shootDays)||t.days;
  const platforms=(cfg.platforms||"").split(/[,;]+/).map(s=>s.trim()).filter(Boolean);
  let S="";

  /* P1 Overview */
  S+=sec("prod-overview","P·01","Production Overview","What actually needs to be made, stripped to facts.",
    kv([["Production type",esc(typeName)+(T?"":" (custom — treated as brand film logic)")],["Objective",esc(cfg.objective)],["Audience",esc(cfg.audience)],["Format",esc(cfg.format)||t.fmt],["Duration",esc(cfg.duration)||t.dur],["Deliverables",esc(cfg.versions)],["Platforms",esc(cfg.platforms)],["Shoot location",esc(cfg.location)],["Shoot days",days?days+" day"+(days>1?"s":""):"TBC"],["Timeline",esc(cfg.timeline)],["Your role",esc(role)||"Not specified"]]));

  /* P2 Approach */
  S+=sec("prod-approach","P·02","Recommended Production Approach","",
    `<p><b>${esc(typeName)}</b> — recommended format: <b>${esc(cfg.format)||t.fmt}</b>, ${esc(cfg.duration)||t.dur}.</p>
     <p>${t.cat==="anim"?"This is built in post, not shot — budget and schedule concentrate on design and animation, and the animatic approval is the single most important gate.":t.cat==="photo"?"Stills logic applies: the shot list is the contract. Lock usage and layouts first, then shoot to the matrix — everything else is set dressing.":t.cat==="audio"?"Format design beats episode effort: lock the repeatable structure, treatment chain and clip strategy once, then production becomes a pipeline.":t.cat==="doc"?"Documentary logic: you can't script the moments, so buy coverage — more shoot ratio, patient editorial time, and a story found in the edit.":"Single-minded film logic: protect one idea through treatment, shoot and edit. Every added message costs clarity."}</p>
     ${platforms.length?`<p>Platform set (${platforms.map(esc).join(", ")}) requires versioning from day one — shoot/design with the crop map on the monitor, not as an afterthought.</p>`:""}`);

  /* P3 Treatment */
  S+=sec("prod-treatment","P·03","Creative Treatment","The creative contract between brief and shoot.",
    list([["Visual tone",t.treat.tone],["Story structure",t.treat.structure],["Cinematography",t.treat.cam],["Art direction",cfg.type==="Photography Production"?"Prop/surface palette from brand world; consistency across the library":"Real locations dressed minimally; brand cues placed, never wallpapered"],["Sound direction",t.treat.sound],["Editing style",t.treat.edit],["Emotional tone",esc(cfg.tone)||"Set by brand tone-of-voice field"],["Reference mood",t.refs.map(r=>r[0]).join(" · ")]]));

  /* P4 Pre-production */
  const pre=["Script / narrative outline","Director's treatment","Storyboard"+(t.cat==="anim"?" + animatic (approval gate)":""),"Shot list mapped to deliverables","Casting"+(cfg.casting?" — "+esc(cfg.casting):""),"Location scout + tech recce"+(cfg.location?" ("+esc(cfg.location)+")":""),"Permits & insurances","Production schedule / call sheets","Crew booking: "+t.crew.join(", "),"Equipment list"+(cfg.equipment?" — "+esc(cfg.equipment):""),"Wardrobe & styling","Props & set design","Logistics: transport, catering, power","Risk assessment & backup plan"];
  S+=sec("prod-pre","P·04","Pre-Production Requirements","Everything that must be true before day one.",
    `<div class="kv">${pre.map((p,i)=>`<div class="k">${String(i+1).padStart(2,"0")}</div><div class="v">${p}</div>`).join("")}</div>`);

  /* P5 Production */
  S+=sec("prod-shoot","P·05","Production Requirements","",
    list([["Crew structure",t.crew.join(" · ")],["Schedule",days?`${days} shoot day${days>1?"s":""} — protect the first setup of each day; it sets the pace`:"Shoot days TBC — lock before budgeting"],["Technical",esc(cfg.format)||t.fmt],["Talent management",cfg.talent?esc(cfg.talent):"Talent wrangler owns timing, releases signed before first frame"],["Location",cfg.location?esc(cfg.location)+" — confirm power, parking, backup interior":"TBC"],["Client attendance",cfg.approval?("Approvals: "+esc(cfg.approval)):"One client voice on set; feedback funnels through the producer"],["Data management",'3-2-1 rule: 3 copies, 2 media, 1 offsite — DIT logs every card'],["Backup plans","Weather cover set, backup talent option, spare body/lens"],["Safety","Briefing each morning; first-aid kit + nearest hospital on call sheet"]]));

  /* P6 Post */
  S+=sec("prod-post","P·06","Post-Production Requirements","",
    list([["Edit",`${t.post} week${t.post>1?"s":""} indicative — offline → online`],["Sound design",t.treat.sound],["Colour grade","Look locked from treatment refs; grade review on calibrated screen"],["Motion graphics",t.cat==="anim"?"Core discipline — see approach":"Supers, end-cards, captions kit"],["Voice-over",cfg.vo?esc(cfg.vo):"If scripted: cast early, record after picture-lock"],["Music",cfg.music?esc(cfg.music):"Licensed vs composed decision by budget — clear rights for full licensing period"],["Subtitles",cfg.subtitles?esc(cfg.subtitles):"Burned captions for social; SRT sidecars for broadcast/web"],["Versioning",cfg.versions?esc(cfg.versions):(platforms.length?platforms.length+" platform masters + cutdowns":"Define before the edit starts")],["Final exports","Per-platform specs sheet; archive master + project files delivered"]]));

  /* P7 Deliverables checklist */
  const dl=[];
  const P=platforms.map(p=>p.toLowerCase()).join(" ");
  const add=(c,x)=>{if(c)dl.push(x)};
  add(/tv|broadcast/.test(P)||cfg.type==="TV Commercial","Broadcast master (16:9, station spec, mixed to broadcast loudness)");
  add(/youtube|web|site/.test(P)||true,"16:9 digital hero (H.264/H.265 + captions SRT)");
  add(/instagram|tiktok|reels|shorts|social/.test(P)||["Social Media Video","Digital Commercial"].includes(cfg.type),"9:16 verticals (hero + cutdowns, burned captions)");
  add(/instagram|meta|facebook/.test(P),"1:1 / 4:5 feed versions");
  add(/ooh|billboard|screen/.test(P),"OOH loops (silent, high-contrast, venue specs)");
  add(t.cat==="photo"||/photo/.test(P),"Retouched stills library (hero selects + crops per layout)");
  add(t.cat==="audio","Episode masters (-16 LUFS stereo) + clip verticals + audiogram kit");
  add(true,"6s/10s bumper cutdowns");
  add(true,"Project archive: graded master, clean master (no supers), fonts/assets, licenses");
  S+=sec("prod-deliv","P·07","Deliverables Checklist","Generated from your platform set — the delivery contract.",
    `<div class="kv">${dl.map((d,i)=>`<div class="k">☐ ${String(i+1).padStart(2,"0")}</div><div class="v">${d}</div>`).join("")}</div>`);

  /* P8 Budget breakdown */
  const sp=t.split;
  const rows=[["Pre-production",sp.pre],["Production (crew, locations, transport, catering)",sp.shoot],["Talent & casting",sp.talent],["Equipment",sp.gear],["Post-production",sp.post],["Music & licensing",sp.lic],["Contingency",sp.cont]];
  S+=sec("prod-budget","P·08","Budget Breakdown",budget?`Indicative split of ${money(budget,cur)} — production budget field.`:"Indicative split — add a production budget figure for amounts.",
    `<div class="kv">${rows.map(r=>`<div class="k">${r[1]}%</div><div class="v">${r[0]}${budget?` — <b>${money(budget*r[1]/100,cur)}</b>`:""}</div>`).join("")}</div>
     ${cfg.mediaBudget?`<p style="margin-top:10px">Media budget (${esc(cfg.mediaBudget)}) is separate — never fund production overage from media, or the work runs unseen.</p>`:""}`);

  /* P9 Timeline */
  const preW=t.cat==="anim"?3:2, shootW=Math.max(1,Math.ceil(days/5)), postW=t.post;
  const tl=[["Week 1","Briefing, treatment & estimate sign-off"],[`Week 2${preW>1?"–"+(1+preW):""}`,t.cat==="anim"?"Design boards, animatic, VO scratch — animatic approval gate":"Pre-production: casting, locations, tech recce, PPM"],[t.cat==="anim"?"—":`Week ${2+preW}${shootW>1?"–"+(1+preW+shootW):""}`,t.cat==="anim"?"":"Shoot"+(days?` (${days} day${days>1?"s":""})`:"")],[`Week ${2+preW+(t.cat==="anim"?0:shootW)}–${1+preW+(t.cat==="anim"?0:shootW)+postW}`,t.cat==="anim"?"Animation, sound, grade-equivalent polish":"Offline edit → client review → online, grade, mix"],[`Week ${2+preW+(t.cat==="anim"?0:shootW)+postW}`,"Approvals, versioning, delivery + archive"]].filter(r=>r[1]);
  S+=sec("prod-timeline","P·09","Timeline","Realistic path from brief to delivery"+(cfg.timeline?` — client asked for: ${esc(cfg.timeline)}.`:"."),list(tl));

  /* P10 Risks */
  const risks=[["high","Budget","No approved number = scope creep by default","Lock the estimate before treatment; change-orders in writing"],["high","Approvals",cfg.approval?"Multi-layer sign-off stalls post":"Approval process undefined","Name one approver per stage with 48h SLA"],["med","Schedule","Weather / talent availability compress the shoot","Cover sets + priority shot list — know what dies first"],["med","Talent","Usage rights renegotiation after launch","Buyouts match licensing period and territory before the shoot"],["med","Location","Permit refusal or noise curfew",cfg.location?"Backup location scouted in the same company move":"Scout backup within same travel radius"],["med","Legal","Music/footage rights"+(cfg.licensing?" beyond "+esc(cfg.licensing):""),"Clear all rights for full period + territory; document licenses in delivery"],["low","Technical","Data loss / kit failure","3-2-1 backups; spare camera body; DIT on anything multi-day"],["low","Delivery","Platform spec bounce-backs","Spec sheet locked at pre-pro; QC pass before upload"]];
  S+=sec("prod-risks","P·10","Production Risks","",
    risks.map(r=>`<div class="flag ${r[0]}"><span class="sev">${r[0]}</span><div><b>${r[1]}</b><div class="why">${r[2]}</div><div class="fix">→ ${r[3]}</div></div></div>`).join(""));

  /* P11 Client questions */
  const q=(ROLES[role]||[]).concat(["What does 'done' look like — sign-off criteria in one sentence?","Which single deliverable matters most if time gets tight?","Usage: which channels, which territories"+(cfg.territory?" (brief says "+esc(cfg.territory)+")":"")+", for how long"+(cfg.licensing?" ("+esc(cfg.licensing)+")":"")+"?"]);
  S+=sec("prod-questions","P·11","Questions To Ask The Client",role?`Sharpened for your role: ${esc(role)}.`:"Select your production role for role-specific questions.",
    `<div class="kv">${q.map((x,i)=>`<div class="k">Q${i+1}</div><div class="v">${x}</div>`).join("")}</div>`);

  /* P12 References */
  S+=sec("prod-refs","P·12","Production References","Search these by name — chosen for what they teach, not just how they look.",
    q&&t.refs.map(r=>`<div class="ref"><div class="refs-t">${esc(r[0])}</div><div class="src">${esc(r[1])}</div><div class="take">${esc(r[2])}</div></div>`).join(""));

  /* P13 Finished production preview */
  const aud=cfg.audience?` for ${esc(cfg.audience)}`:"";
  S+=sec("prod-preview","P·13","How The Final Production Could Look","A director's-eye sketch to align everyone before money moves.",
    list([["Opening scene",t.cat==="photo"?"Hero visual: the single image that could run alone on a billboard":`Cold open${aud}: ${t.treat.structure.split("→")[0].trim()} — no logo yet, earn the attention first`],["Visual mood",t.treat.tone],["Story progression",t.treat.structure],["Key shots",t.cat==="photo"?"Hero portrait · product-in-hand macro · environment wide · texture details":"Opening image · turning-point close-up · the money shot the edit builds to · closing frame that holds the brand"],["Editing rhythm",t.treat.edit],["Sound design",t.treat.sound],["Ending","Resolve the tension, then brand — end-frame holds 2 full seconds; CTA only where the platform rewards it"],["Platform adaptations",platforms.length?platforms.map(esc).join(" · ")+" — recut natively, don't centre-crop":"Define platforms to generate the adaptation map"],["Moodboard keywords",chips([t.treat.tone.split("—")[0].trim(),cfg.tone||"",typeName,"natural light","texture","human faces"].filter(Boolean))]]));


  /* P·14 Script Direction */
  const brand=cfg.brand||"the brand";
  S+=sec("prod-script","P·14","Script Direction",t.cat==="photo"?"For stills: the 'script' is the shot narrative — same beats, no dialogue.":"Beats before lines — lock the spine, then write.",
    list([["Beginning (0–20%)","Open inside "+(cfg.audience?esc(cfg.audience)+"'s":"the audience's")+" reality — the tension, not the brand. "+t.treat.structure.split("→")[0].trim()],
    ["Middle (20–80%)","Escalate the tension; introduce "+esc(brand)+" as the turn, not the wallpaper. One idea per beat."],
    ["End (80–100%)","Resolve with proof, land the line, hold the end-frame 2 full seconds. CTA only where the platform rewards it."],
    ["Sample structure",t.cat==="doc"?"[Cold open: strongest soundbite] → [Meet the person] → [Their tension] → [The turn] → [Where they are now] → [Title card]":"[Cold open: the tension made visible] → [Beat 2: it gets worse] → [Beat 3: the turn — product/brand action] → [Beat 4: new reality] → [End-frame + line]"],
    ["Voice-over direction",cfg.vo?esc(cfg.vo)+" — record scratch VO for the offline, final after picture-lock":"If used: conversational, present tense, no adjectives the picture already shows. Cast a voice that sounds like the audience, not like an advert."],
    ["Dialogue ideas","Real speech rhythms — write it, read it aloud, cut every line that sounds written. Local language/slang only where it scans natively (see C·02)."]]));

  /* P·15 Storyboard Framework */
  const scenes=t.cat==="photo"?[["01","Hero setup — the one image that runs alone","Hero frame","The campaign in a single picture","Light for the crop map, not just the master"],["02","Environment wide","Wide","Context and world","Scout the real location backgrounds"],["03","Subject in action","Mid","Believability — caught, not posed","Direct activity, shoot between the poses"],["04","Detail/texture","Macro","Craft signal, premium feel","Tripod + controlled light"],["05","Product-in-hand","Close-up","Usage proof","Real hands, real wear"],["06","Alternate crops/safety","Various","Every layout accounted for","Shoot the matrix before creative extras"]]:[["01","Cold open — tension made visible, no brand","Wide or tight detail","Earn attention in 2s","Design for sound-off; caption from frame one"],["02","Develop the tension — character's reality","Mid, handheld","Empathy and recognition","Real locations beat sets at this budget"],["03","The turn — "+esc(brand)+" enters as the change","Push-in / reveal","The idea lands here","Protect the most lighting time for this setup"],["04","New reality — the after state","Steady, wider","Emotional payoff","Let it breathe; resist cutting fast here"],["05","Proof beat — product/detail","Macro / insert","Credibility","Shoot inserts LAST, they always get squeezed"],["06","End-frame — brand + line","Locked-off","Memory structure","Hold 2s; end-card versions per platform"]];
  S+=sec("prod-storyboard","P·15","Storyboard Framework","Scene-by-scene skeleton — the animatic/edit will refine timing.",
    scenes.map(s=>`<div class="sol"><b>Scene ${s[0]}</b> — ${s[1]}${kv([["Shot type",s[2]],["Purpose",s[3]],["Notes",s[4]]])}</div>`).join(""));

  /* P·16 Shot List */
  S+=sec("prod-shotlist","P·16","Shot List","Coverage insurance — ranked. If the day collapses, shoot top-down.",
    list([["Hero shots","The 2–3 frames the whole job is judged on: the turn (Scene 03) and the end-frame. Never leave these for after lunch."],
    ["Supporting shots","Character reality beats, transitions, establishing wides — the connective tissue of the edit"],
    ["Detail shots","Hands, textures, screens, signage — inserts that fix pacing problems in post"],
    ["Product shots",(cfg.type==="Photography Production"?"Pack/product on set-consistent surfaces, every angle the layouts need":"Clean product beauty + product-in-use; both lit to match the film's world")],
    ["Lifestyle shots","The audience's world without the product — context that makes the brand moment believable"],
    ["Safety coverage","Every scene: one wide, one mid, one tight minimum — the edit will thank you"]]));

  /* P·17 Recce Planning */
  S+=sec("prod-recce","P·17","Recce Planning",(cfg.location?"For "+esc(cfg.location)+".":"Lock locations before budgeting — every unknown here is money."),
    list([["Location requirements","Matches the treatment's world; usable in 2+ scenes (company moves kill schedules); backup within same travel radius"],
    ["What to check","Sun path at your call time, ambient noise cycles, ceiling height for lighting, floor load for kit, mobile signal"],
    ["Logistics","Parking for kit vehicles, staging area, green room/holding, toilets, nearest food, load-in route measured"],
    ["Power","Available amperage + distribution; generator need + placement (noise!); charging station for batteries/data"],
    ["Accessibility","Kit access (stairs? lift dimensions?), crew mobility, talent comfort, public interference control"],
    ["Sound","Traffic/flight paths/AC hum by hour; can the AC be killed? Room echo — bring blankets; backup interior for wild sound"],
    ["Permits","Owner permission in WRITING, council/authority filming permit, drone clearance if flying, insurance certificate on hand"],
    ["Risks","Weather exposure, security (kit + crew), neighbour relations, curfews/noise limits — one named owner for each"]]));

  /* P·18 Director's Notes */
  S+=sec("prod-directors","P·18","Director's Notes","The intent that survives when the schedule doesn't.",
    list([["Emotional direction",(t.treat.tone.split("—")[0].trim())+" — the audience should FEEL the tension resolve, not be told it did"],
    ["Performance direction",t.cat==="doc"?"Don't direct answers — direct comfort. The best material arrives after you say 'we've got it, one more casual take'":"Cast for faces that carry story without lines; direct verbs not adjectives ('protect it', not 'be warmer'); always steal one unscripted take"],
    ["Visual references",t.refs.map(r=>r[0]).join(" · ")+" — reference the MECHANISM (why each works), never frame-copy"],
    ["Editing references",t.treat.edit+" — cut the radio edit first if there's VO; if a shot doesn't advance tension or character, it's decoration"],
    ["On-set discipline","Protect the hero shots; kill darlings on schedule, not in panic; the monitor crowd gets ONE voice (the producer's)"]]));

  /* P·19 Client Pitch Version */
  S+=sec("prod-clientpitch","P·19","Client Pitch Version","The pre-approval one-pager — no jargon, six answers.",
    kv([["What we're making",esc(typeName)+" — "+(esc(cfg.duration)||t.dur)+", "+(esc(cfg.format)||t.fmt)],
    ["Why this approach",t.treat.structure+" — chosen because it fits the diagnosed problem, not because it's fashionable"],
    ["What it will feel like",t.treat.tone],
    ["What it takes",(days?days+" shoot day"+(days>1?"s":"")+", ":"")+t.post+" week"+(t.post>1?"s":"")+" post, crew of "+t.crew.length+(budget?", within "+money(budget,cur):"")],
    ["What we need from you","One approver, "+(cfg.approval?esc(cfg.approval):"48-hour feedback windows")+", and sign-off on treatment BEFORE the shoot — changes after camera cost real money"],
    ["The decision","Approve the treatment and budget by the date on the timeline (P·09) and we deliver on schedule"]]));

  return S;
}
return{analyse,TYPE_NAMES,ROLE_NAMES};
})();
