/* ============================================================
   BriefIQ — Media Strategy & Planning Engine
   From idea to audience: objective, behaviour, channels, mix,
   budget allocation, hero/hub/hygiene, market-specific media,
   risks, KPIs and beginner-friendly buying guidance (M·01–M·10).
   Offline + deterministic. Country packs keep recommendations
   local — never generic. Not a media agency replacement; a map.
   ============================================================ */
const MediaEngine=(function(){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sec=(id,num,title,lede,body)=>`<div class="sec" id="${id}"><div class="sec-head"><span class="sec-num">${num}</span><h2>${title}</h2></div>${lede?`<div class="lede">${lede}</div>`:""}${body}</div>`;
const kv=rows=>`<div class="kv">${rows.filter(r=>r&&r[1]).map(r=>`<div class="k">${r[0]}</div><div class="v">${r[1]}</div>`).join("")}</div>`;

/* ---- country media packs (channels ranked, behaviour, base mix) ---- */
const M={
"Kenya":{top:["WhatsApp (status + groups)","TikTok","Instagram","Radio (vernacular + urban)","OOH (matatu routes, CBD)","Nano/micro influencers","YouTube","Facebook","Google Search"],
 beh:{online:"WhatsApp is the internet; TikTok evenings; X for news/outrage; Facebook for 30+",offline:"Radio commutes (6–9am, 5–8pm); OOH on matatu corridors; church/market gatherings",mobile:"Mobile-only for most; data bundles rationed — short video, compressed assets, offline-friendly",journey:"See on TikTok/OOH → verify in WhatsApp group → check price via M-Pesa till → buy at duka or app"},
 mix:{social:35,influencer:20,radio:15,ooh:15,search:10,video:5},
 note:"Radio is not 'old media' here — it's trust media. Influencers under 100k followers outperform celebrities on cost-per-action."},
"Nigeria":{top:["Instagram","WhatsApp","TikTok","X (discourse)","Radio","OOH (Lagos traffic)","Skit creators","YouTube","Google Search"],
 beh:{online:"Instagram for status, X for conversation, TikTok/skits for entertainment; data cost shapes sessions",offline:"Radio in traffic (hours daily), OOH on bridges/expressways, owambe word-of-mouth",mobile:"Android-dominant, data-conscious; vertical video with captions",journey:"Skit/IG discovery → WhatsApp group validation → bank-transfer purchase → status flex"},
 mix:{social:35,influencer:25,ooh:15,radio:10,search:10,video:5},
 note:"Skit creators ARE the mass media. Budget for creator collabs before polished films."},
"Ghana":{top:["WhatsApp","Radio","Instagram","TikTok","OOH (Accra)","Micro influencers","Facebook","YouTube"],
 beh:{online:"WhatsApp + Facebook core; TikTok rising fast with youth",offline:"Radio remains king for trust; church networks; market-day promotions",mobile:"MoMo-linked commerce; SMS still converts",journey:"Radio/WhatsApp hear → trusted-voice validation → MoMo purchase"},
 mix:{radio:25,social:30,influencer:15,ooh:15,search:10,video:5},
 note:"A trusted radio presenter's endorsement beats a polished ad. Buy the voice, not just the slot."},
"South Africa":{top:["WhatsApp","TikTok","Instagram","YouTube","Radio (taxi + drive time)","OOH (taxi ranks, townships)","Facebook","Programmatic display","Google Search"],
 beh:{online:"WhatsApp universal; TikTok-amapiano loop; YouTube for music/how-to",offline:"Taxi-rank radio + OOH reach commuters daily; mall culture for premium",mobile:"Data prices bite — night-bundle behaviour; compress everything",journey:"TikTok/OOH see → WhatsApp/stokvel discuss → payday purchase (month-end spikes)"},
 mix:{social:30,influencer:15,radio:15,ooh:15,search:15,video:10},
 note:"Time buys to payday: month-end weekends carry disproportionate conversion. Township OOH + taxi radio = mass reach the mall boards miss."},
"Egypt":{top:["Facebook","TikTok","Instagram","YouTube","TV (Ramadan)","OOH (ring roads)","WhatsApp","Google Search"],
 beh:{online:"Facebook still massive; TikTok comedy surging; YouTube musalsalat clips",offline:"Ramadan TV is the annual super-bowl; ring-road OOH; café conversations",mobile:"Long evening sessions; Arabic-first content",journey:"TV/Facebook awareness → family WhatsApp debate → instalment purchase"},
 mix:{social:35,video:15,tv:15,ooh:15,influencer:10,search:10},
 note:"If the budget can't afford Ramadan TV, own a Ramadan digital ritual instead — counter-programming works."},
"United Arab Emirates":{top:["Instagram","TikTok","YouTube","LinkedIn (B2B)","OOH (Sheikh Zayed Rd, malls)","Google Search","Programmatic","Mid-tier influencers"],
 beh:{online:"Instagram-polished feeds; TikTok fast-growing; LinkedIn unusually strong",offline:"Premium OOH corridors + mall dominance; events culture",mobile:"High-end devices, high expectations — production quality shows",journey:"IG/OOH aspiration → Google comparison → app/delivery purchase same-day"},
 mix:{social:30,search:20,ooh:20,influencer:15,video:15},
 note:"Segment by nationality clusters, not just demographics — one 'UAE audience' does not exist."},
"India":{top:["WhatsApp","YouTube (every language)","Instagram","Regional TV","Google Search","JioCinema/Hotstar (cricket)","OOH (transit)","Regional influencers","ShareChat/Moj"],
 beh:{online:"YouTube in 10+ languages; WhatsApp forwards as media; UPI-linked commerce",offline:"Regional TV + cricket moments; festival retail surges; kirana recommendations",mobile:"Mobile-first at national scale; vernacular content 3× engagement of English",journey:"YouTube/TV see → family WhatsApp validate → UPI purchase; festivals trigger"},
 mix:{video:25,social:25,search:15,tv:15,influencer:15,ooh:5},
 note:"English-only targeting reaches a minority. Budget vernacular creators per region — Hindi ≠ Tamil ≠ Bengali audiences."},
"Indonesia":{top:["TikTok (+ Shop)","Instagram","WhatsApp","YouTube","Live commerce","Micro influencers/hijabi creators","OOH (Jakarta transit)","Google Search"],
 beh:{online:"TikTok Shop live-commerce is mainstream retail; IG for identity; WA for everything",offline:"Warung posters, transit OOH, community/mosque events",mobile:"Super-app life; voice notes; evening prime 7–10pm",journey:"TikTok live discovery → cart in-app same session → arisan-group word spreads"},
 mix:{social:40,influencer:20,video:15,search:10,ooh:10,tv:5},
 note:"Sell where they scroll: TikTok Shop collapses the funnel — media and checkout are the same screen."},
"Japan":{top:["YouTube","X (Twitter)","LINE","TV (still powerful)","Instagram","TikTok (youth)","OOH (transit)","Google/Yahoo Search"],
 beh:{online:"X for buzz, YouTube long-form, LINE for CRM/coupons; anonymity valued",offline:"TV retains real reach; train OOH is premium attention; konbini tie-ins",mobile:"Commute-time consumption; quality bar extremely high",journey:"TV/X awareness → deep review research → considered purchase; limited editions trigger urgency"},
 mix:{video:20,social:20,tv:20,ooh:15,search:15,line:10},
 note:"LINE is the CRM channel western plans forget. TV + X simulcast moments still create national conversation."},
"United Kingdom":{top:["Instagram","TikTok","YouTube","OOH (transit + roadside)","Programmatic/BVOD","Google Search","Radio/podcasts","Meta/Facebook 35+"],
 beh:{online:"IG/TikTok discovery; YouTube/BVOD viewing; podcasts on commutes",offline:"OOH drumbeat, terrestrial TV for mass moments, pub/word-of-mouth",mobile:"High ad literacy — skippable everything; wit earns the view",journey:"Social see → review check (Trustpilot) → deal-hunt → purchase"},
 mix:{social:30,video:20,ooh:20,search:15,influencer:10,radio:5},
 note:"OOH + social is the proven UK brand-building pair; funny travels, earnest gets scrolled."},
"Germany":{top:["YouTube","Instagram","Google Search","OOH","TV","Programmatic (privacy-compliant)","Podcasts","LinkedIn (B2B)"],
 beh:{online:"Research-deep: search + review portals (Stiftung Warentest) decide",offline:"TV + OOH trusted; print endures for 45+; trade fairs for B2B",mobile:"Privacy-conscious — contextual beats behavioural targeting",journey:"Awareness → thorough comparison research → considered purchase, high loyalty after"},
 mix:{search:25,video:20,ooh:15,tv:15,social:15,influencer:10},
 note:"Proof-based creative in search and YouTube pre-roll outperforms hype; GDPR-clean targeting is table stakes."},
"United States":{top:["TikTok","Instagram","YouTube","CTV/streaming","Google Search","Podcasts","Retail media (Amazon)","OOH (urban)","Creators all tiers"],
 beh:{online:"Fragmented: TikTok/IG/YouTube + platform tribes; podcasts loyal",offline:"CTV replaced linear for under-50s; OOH urban statement plays",mobile:"Subscription/BNPL-normalised; reviews gate everything",journey:"Creator/CTV see → search + reviews → Amazon/DTC purchase"},
 mix:{social:30,video:25,search:20,influencer:15,ooh:10},
 note:"Retail media (Amazon/Walmart) is where conversion budgets went — plan it alongside brand media, not after."},
"Brazil":{top:["WhatsApp","Instagram","TikTok","YouTube","TV Globo (mass moments)","OOH (São Paulo/Rio)","Creators (all tiers)","Pix-linked promos"],
 beh:{online:"WhatsApp commerce is huge; IG identity; TikTok joy loops",offline:"Novela/TV still unites; street + carnaval activations; futebol moments",mobile:"Long social sessions; live formats over-index",journey:"Creator/TV see → WhatsApp deal groups → Pix instant purchase, parcelado for big tickets"},
 mix:{social:35,influencer:20,video:15,tv:15,ooh:10,search:5},
 note:"Plan around cultural megamoments (carnaval, futebol finals, Black Friday) — Brazil buys emotionally in peaks."},
"Mexico":{top:["WhatsApp","Facebook","TikTok","Instagram","YouTube","OOH (CDMX transit)","Radio","Televisa moments","Micro influencers"],
 beh:{online:"Facebook + WhatsApp webs strong across ages; TikTok humour",offline:"Radio + OOH daily companions; tianguis/market promotions; fiesta calendar",mobile:"Prepaid data common — light assets win",journey:"Social/radio hear → family WhatsApp check → OXXO/cash or card purchase"},
 mix:{social:35,influencer:15,radio:15,ooh:15,video:10,search:10},
 note:"OXXO tie-ins bridge digital media to cash reality — plan the offline redemption path."},
"_global":{top:["Instagram","TikTok","YouTube","Google Search","OOH (key cities)","Creators (micro-first)","Programmatic","Podcasts"],
 beh:{online:"Platform mix varies by market — never copy-paste a plan across borders",offline:"OOH + radio/TV weight differs wildly by market",mobile:"Assume mobile-first, design sound-off, caption everything",journey:"Discovery (social/creator) → validation (search/reviews/groups) → purchase (varies by market)"},
 mix:{social:35,video:20,search:15,influencer:15,ooh:15},
 note:"Set market first — this plan sharpens dramatically with a country selected."}};

/* ---- media objective mapping ---- */
function mediaObjective(objective,brief){
  const o=(objective||"").toLowerCase(), b=(brief||"").toLowerCase();
  const pick=(name,why)=>({name,why});
  if(/launch/.test(o))return pick("Product Launch","The brief is launch-stage: reach + trial beat efficiency for the first 90 days");
  if(/awareness/.test(o))return pick("Awareness","The stated goal is being known — optimise for reach and recall, not clicks");
  if(/sales|conversion/.test(o))return pick("Conversion","Revenue is the ask — weight lower-funnel channels, but keep a brand layer or acquisition costs climb");
  if(/engagement|community/.test(o))return pick("Community Building","Participation is the goal — channels where people talk, not just watch");
  if(/retention|loyalty/.test(o))return pick("Retention","Existing customers first: owned channels (CRM, WhatsApp/LINE) before paid reach");
  if(/reposition/.test(o))return pick("Brand Love","Perception change needs emotional formats with frequency — video-led");
  if(/recruit/.test(o))return pick("Lead Generation","Named-person outcomes: search + LinkedIn/lead formats with tight measurement");
  if(/behaviour/.test(o))return pick("Consideration","Behaviour change needs repeated, contextual nudges — mid-funnel weight");
  if(/market entry|expansion/.test(b))return pick("Market Entry","New-market rules: borrow local trust (creators, radio, partnerships) before broadcasting");
  return pick("Awareness → Consideration","No explicit objective — default to building mental availability while capturing existing demand via search");
}

/* ---- budget tier ---- */
function tier(budget){ if(/micro|small/.test(budget||""))return"low"; if(/large|major/.test(budget||""))return"high"; return"mid"; }
const MIX_LABEL={social:"Social (organic + paid)",influencer:"Influencers/creators",search:"Search",ooh:"OOH",radio:"Radio",tv:"TV",video:"Online video (YouTube/CTV)",line:"LINE / messaging CRM"};

/* ---- adjust base mix by objective + budget ---- */
function buildMix(base,objName,t){
  const m=Object.assign({},base);
  const shift=(from,to,pts)=>{const mv=Math.min(m[from]||0,pts);if(!mv||m[to]==null&&!(m[to]=0)&&false)return;m[from]=(m[from]||0)-mv;m[to]=(m[to]||0)+mv;};
  if(/Conversion|Lead/.test(objName)){shift("ooh","search",8);shift("tv","search",5);}
  if(/Awareness|Launch|Brand Love|Market Entry/.test(objName)){shift("search","social",5);}
  if(/Community/.test(objName)){shift("tv","influencer",8);shift("ooh","social",5);}
  if(t==="low"){["tv","ooh"].forEach(k=>{if(m[k]){shift(k,"influencer",Math.ceil((m[k]||0)/2));}});}
  if(t==="high"&&m.tv!=null)shift("social","tv",5);
  const total=Object.values(m).reduce((a,b)=>a+b,0);
  Object.keys(m).forEach(k=>m[k]=Math.round(m[k]/total*100));
  let sum=Object.values(m).reduce((a,b)=>a+b,0), first=Object.keys(m)[0]; m[first]+=100-sum;
  return m;
}

/* ---- main ---- */
function analyse(cfg){
  const P=M[cfg.country]||M._global, local=!!M[cfg.country];
  const obj=mediaObjective(cfg.objective,cfg.brief);
  const t=tier(cfg.budget);
  const mix=buildMix(P.mix,obj.name,t);
  const mixRows=Object.entries(mix).filter(([k,v])=>v>0).sort((a,b)=>b[1]-a[1]);
  const aud=cfg.audience||"the audience";
  let S="";

  S+=sec("md-objective","M·01","Media Objective","",
    kv([["Objective",`<b>${obj.name}</b>`],["Why",obj.why],["Secondary","Always-on search/owned presence to capture the demand the campaign creates — invisible brands leak conversions to competitors"]]));

  S+=sec("md-behaviour","M·02","Audience Media Behaviour",`How ${esc(aud)}${local?" in "+esc(cfg.country):""} actually consumes media.`,
    kv([["Online",P.beh.online],["Offline",P.beh.offline],["Mobile",P.beh.mobile],["Purchase journey",P.beh.journey],["Peak attention",local?"Match the offline row above — commute and evening prime dominate":"Evenings + commutes as default; validate locally"]]));

  S+=sec("md-channels","M·03","Media Channel Recommendations",`Ranked for ${local?esc(cfg.country):"a multi-market plan"}, this audience, ${t} budget, ${obj.name.toLowerCase()}.`,
    kv(P.top.map((c,i)=>[String(i+1).padStart(2,"0"),i<3?`<b>${c}</b> — core`:i<6?c+" — support":c+" — test/optional"]))+
    `<p style="margin-top:10px"><b>Influencer tiers:</b> ${t==="low"?"nano (1–10k) + micro (10–100k) — best cost-per-trust; skip celebrities":t==="high"?"micro for credibility + one macro/celebrity for reach signal; contract usage rights upfront":"micro-first with 1–2 mid-tier (100–500k) anchors"}.</p>`);

  S+=sec("md-mix","M·04","Media Mix",`${obj.name} weighting on a ${t} budget${local?" in "+esc(cfg.country):""}.`,
    `<div class="kv">${mixRows.map(([k,v])=>`<div class="k">${v}%</div><div class="v"><b>${MIX_LABEL[k]||k}</b><div style="background:#f2efe8;border:1px solid #e6e4dc;border-radius:6px;height:8px;margin-top:4px"><div style="width:${v}%;height:100%;background:#1500FF;border-radius:6px"></div></div></div>`).join("")}</div>
    <p style="margin-top:10px"><b>Why:</b> ${esc(P.note)}</p>`);

  const alloc=t==="low"
    ?[["70% — Working media","Concentrate on 2 channels maximum — thin spread is invisible spread"],["20% — Content/creator production","Platform-native beats polished at this level"],["10% — Testing reserve","Two creative variants minimum; kill the loser weekly"],["Trade-off","No TV/print; OOH only as single high-traffic statement site. Organic + creators carry reach"]]
    :t==="high"
    ?[["55% — Working media","Full mix including TV/CTV moment-buys"],["20% — Production","Hero film + versioning matrix"],["15% — Influencer/creator programme","Tiered: micro army + macro anchors"],["10% — Testing + measurement","Brand-lift studies, MMM-lite, geo holdouts"],["Trade-off","Scale invites waste: insist on per-channel cost-per-outcome reporting from week one"]]
    :[["60% — Working media","3 core channels; add a 4th only after they saturate"],["25% — Production + versioning","Every asset cut per platform, never centre-cropped"],["10% — Creators","Micro tier, performance-tracked"],["5% — Testing","A/B hooks weekly"],["Trade-off","TV is out of reach; buy its moments instead — sponsor the clip, not the broadcast"]];
  S+=sec("md-budget","M·05","Media Budget Allocation",`${t.toUpperCase()} budget${cfg.mediaBudget?" — "+esc(cfg.mediaBudget)+" stated as media budget":""}.`,kv(alloc));

  S+=sec("md-content","M·06","Content Distribution Strategy","Hero / Hub / Hygiene — produce once, distribute deliberately.",
    kv([["HERO — the moment","One flagship piece (film/stunt/activation). Lives on YouTube + the strongest local channel; launched with paid burst + creator seeding; PR-able by design"],
    ["HUB — the habit","Weekly series in the campaign world (creator collabs, episodic cutdowns). Lives on TikTok/IG/"+(local&&/Japan/.test(cfg.country)?"X":"platform of habit")+"; sustained micro-paid + community reposting"],
    ["HYGIENE — the answers","Always-on: search-intent content, how-tos, FAQs, reviews seeding. Lives on Search/YouTube/site; evergreen, low-cost, compounding"],
    ["Ratio","Roughly 1 hero : 4 hub : 10 hygiene pieces per quarter — inverted budgets (all hero, no hygiene) create famous brands nobody can find"]]));

  S+=sec("md-local","M·07",`Country-Specific Media Insights${local?" — "+esc(cfg.country):""}`,local?"":"Select a market in the analyse panel — showing the global default.",
    kv([["Channel hierarchy",P.top.slice(0,6).join(" · ")],["What outsiders get wrong",P.note],["Localisation rule","Media plans don't translate: re-rank channels per market, re-cast creators per market, re-cut assets per platform"]]));

  S+=sec("md-risks","M·08","Media Risks","",
    [["high","Platform risk","Algorithm/policy changes can halve organic reach overnight","Own the relationship: build CRM/WhatsApp/email lists from day one"],
    ["med","Budget risk","Spend spread across too many channels to register anywhere","Fewer channels, real frequency — depth beats breadth"],
    ["med","Audience fatigue","Same asset burning out in heavy rotation","Refresh hooks every 2–3 weeks; frequency caps at 3–4"],
    ["med","Ad saturation","Category noise at seasonal peaks inflates CPMs","Counter-program: own the quiet weeks, buy the peak selectively"],
    ["med","Measurement limits","Last-click lies; attribution windows miss brand effects","Triangulate: platform metrics + search-volume lift + sales trend; geo holdouts if budget allows"]].map(r=>`<div class="flag ${r[0]}"><span class="sev">${r[0]}</span><div><b>${r[1]}</b><div class="why">${r[2]}</div><div class="fix">→ ${r[3]}</div></div></div>`).join(""));

  const kpi={"Awareness":["Reach in target audience","Aided/unaided recall lift","Share of voice","CPM efficiency"],"Product Launch":["Reach","Trial/first-use volume","Search-volume lift for brand terms","Cost per trial"],"Conversion":["Conversion rate","Cost per acquisition","ROAS","Search brand-term growth"],"Community Building":["Returning engagement rate","UGC volume","Community growth (retained)","Reply/DM sentiment"],"Retention":["Repeat rate","Churn","CRM open/click","Lifetime value trend"],"Brand Love":["Brand-lift study deltas","Watch time/completion","Organic share rate","Sentiment shift"],"Lead Generation":["Qualified leads","Cost per lead","Lead-to-close rate","Form completion"],"Consideration":["Engagement depth","Site visits/dwell","Consideration-set surveys","Save/share rate"]};
  const kset=kpi[obj.name]||kpi["Awareness"];
  S+=sec("md-kpis","M·09","Media Success Metrics",`KPIs for ${obj.name.toLowerCase()} — agreed before spend, measured against a pre-launch baseline.`,
    kv(kset.map((k,i)=>["KPI "+(i+1),k]).concat([["Vanity warning","Impressions and follower counts are inputs, not outcomes — never report them as success alone"]])));

  S+=sec("md-buying","M·10","Media Buying Guidance","Beginner-friendly — enough to brief, buy and not get burned.",
    kv([["Needs paid media","Meta (IG/FB) and programmatic/OOH/TV are pay-to-play; TikTok/YouTube can seed organically but scale is bought; Search is auction-based (buy your own brand terms — they're cheap insurance)"],
    ["Can run organic","WhatsApp/LINE/community channels, creator gifting at nano tier, SEO/hygiene content, PR/earned"],
    ["Suggested split","~"+(t==="low"?"80/20":"70/30")+" paid-to-organic effort on a "+t+" budget — organic alone is a lottery ticket, paid alone rents everything and owns nothing"],
    ["Testing","Launch 2–3 creative variants per channel at 10% of budget for 1–2 weeks; scale only the winner; test one variable at a time (hook, not hook+audience+format)"],
    ["Optimisation","Weekly: kill bottom creative, shift budget to top channel, cap frequency, refresh hooks. Never optimise daily — platforms need learning time"],
    ["When to get help","Above ~$50k media or any TV buy: bring in a media specialist. This plan makes you a better client, not a media agency"]]));

  return S;
}
return{analyse};
})();
