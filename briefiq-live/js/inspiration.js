/* ============================================================
   BriefIQ — Creative Reference & Inspiration Engine
   Loads AFTER js/engine-local.js (extends CASES, TERR_TAGS, ARC_TAGS).

   Adds to every project analysis:
   • "References, Inspiration & Learning" — per-recommendation
     reference sets (title, brand, agency, year, category, summary,
     why relevant, key takeaway, link) with Similar Work + relevance scores
   • "Opportunity Gap" — common / overused / saturated / underexplored
     territories + the biggest differentiation opportunity
   • "Learn From The Best" — campaigns, branding, packaging,
     design systems and strategy case studies worth studying
   Works offline (deterministic) and mirrors the AI-mode JSON contract.
   ============================================================ */

/* ---- 1. Library enrichment: agency + category for existing cases ---- */
const CASE_EXTRA={
"Share a Coke":{ag:"Ogilvy Sydney"},
"Whopper Detour":{ag:"FCB New York"},
"Fearless Girl":{ag:"McCann New York"},
"Real Beauty Sketches":{ag:"Ogilvy Brazil"},
"#LikeAGirl":{ag:"Leo Burnett"},
"Dumb Ways to Die":{ag:"McCann Melbourne"},
"You're Not You When You're Hungry":{ag:"BBDO / AMV BBDO"},
"Gorilla":{ag:"Fallon London"},
"The Man Your Man Could Smell Like":{ag:"Wieden+Kennedy"},
"Nothing Beats a Londoner":{ag:"Wieden+Kennedy London"},
"Spotify Wrapped":{ag:"In-house",cat:"Social"},
"Made of Black":{ag:"AMV BBDO"},
"#NoExcuse":{ag:"Ogilvy Johannesburg"},
"FCK (We're Sorry)":{ag:"Mother London"},
"Palau Pledge":{ag:"Host/Havas Sydney"},
"Oatly brand & pack voice":{ag:"In-house (Oatly Dept. of Mind Control)"},
"Liquid Death":{ag:"In-house"},
"Airbnb 'Bélo' rebrand":{ag:"DesignStudio"},
"Mailchimp rebrand":{ag:"COLLINS"},
"Burger King rebrand":{ag:"Jones Knowles Ritchie"},
"Duolingo TikTok mascot":{ag:"In-house"},
"Eyes Lips Face (#eyeslipsface)":{ag:"Movers+Shakers"},
"IKEA ThisAbles":{ag:"McCann Tel Aviv"},
"Nando's social voice":{ag:"In-house + agency partners"}
};

/* ---- 2. New references: digital/UX, design systems, packaging, social, influencer ---- */
const EXTRA_CASES=[
{t:"GOV.UK",b:"UK Government Digital Service",y:2013,src:"D&AD Black Pencil / Design of the Year",ag:"Government Digital Service",cat:"Digital / UX",tags:["ux","digital","design-system","utility","effectiveness"],
 why:"A government website won Design of the Year by treating clarity as the product — one design system replaced hundreds of inconsistent sites.",
 take:"Design systems are strategy: plain language and consistency are features, not polish."},
{t:"Airbnb Design Language System",b:"Airbnb",y:2016,src:"Airbnb Design / design-systems canon",ag:"In-house",cat:"Digital / UX",tags:["ux","digital","design-system","community"],
 why:"Unified native and web experiences with reusable components so teams could ship fast without the brand drifting.",
 take:"Componentise the brand — a good design system is the identity, engineered."},
{t:"Monzo hot coral card",b:"Monzo",y:2016,src:"Design Week / fintech case literature",ag:"In-house",cat:"Digital / UX",tags:["ux","digital","fintech","challenger","distinctive-assets","identity"],
 why:"A neon card plus radically transparent app UX grew a bank by word of mouth — the product experience was the campaign.",
 take:"One unmissable physical asset can carry a digital brand's entire awareness plan."},
{t:"IBM Carbon Design System",b:"IBM",y:2017,src:"Design-systems canon / IBM Design",ag:"In-house",cat:"Digital / UX",tags:["ux","digital","design-system","b2b"],
 why:"Open-sourcing its design system turned internal tooling into public brand authority in enterprise software.",
 take:"Publishing your system builds credibility no advertising could buy."},
{t:"Mastercard symbol-only rebrand",b:"Mastercard",y:2019,src:"Brand New / Design Week",ag:"Pentagram",cat:"Branding",tags:["identity","rebrand","distinctive-assets","symbol"],
 why:"Dropped the name from the logo after research showed 80%+ recognised the circles alone — decades of consistency, cashed in.",
 take:"Build assets consistent enough that one day the name becomes optional."},
{t:"RXBAR 'No B.S.' packaging",b:"RXBAR",y:2017,src:"The Dieline / Contagious",ag:"In-house",cat:"Packaging",tags:["packaging","voice","challenger","truth"],
 why:"Ingredients-as-headline pack design made transparency the shelf impact; growth ran ahead of a $600M acquisition.",
 take:"On a crowded shelf, radical clarity is the loudest design choice."},
{t:"Absolut artist bottle editions",b:"Absolut",y:1985,src:"Pentawards class / advertising history",ag:"TBWA",cat:"Packaging",tags:["packaging","craft","fame","series"],
 why:"One bottle silhouette, thousands of executions — packaging as an endless creative canvas over four decades.",
 take:"Fix the structure, flex the art: a consistent silhouette earns infinite variation."},
{t:"#GuacDance",b:"Chipotle",y:2019,src:"Effie / Cannes Lions",ag:"Day One Agency / in-house",cat:"Social",tags:["tiktok","social-challenge","ugc","participation","creator","promo"],
 why:"A TikTok dance challenge tied to free guacamole drove Chipotle's biggest guac day ever, on 250K+ video entries.",
 take:"Tie the participation mechanic to a redeemable product moment and the funnel closes itself."},
{t:"Wendy's social roasts",b:"Wendy's",y:2017,src:"Adweek / Webby",ag:"In-house + VML",cat:"Social",tags:["voice","social","wit","always-on","challenger"],
 why:"A challenger fast-food brand out-punched bigger spenders with a distinct, combative reply voice.",
 take:"A brave, consistent comment-section voice is owned media with zero media cost."},
{t:"Michael CeraVe",b:"CeraVe",y:2024,src:"Cannes Lions Grand Prix (Social & Influencer)",ag:"Ogilvy PR / WPP",cat:"Influencer",tags:["influencer","pr","social","wit","earned"],
 why:"Seeded a conspiracy that Michael Cera owns CeraVe, let the internet 'investigate', then punctured it in one Super Bowl spot.",
 take:"Seed a mystery the internet wants to solve; the audience will run the media plan."},
{t:"Barbie movie marketing",b:"Mattel / Warner Bros.",y:2023,src:"WARC / Cannes Lions",ag:"Multiple partners",cat:"Advertising",tags:["fame","culture","pr","social","partnership-culture"],
 why:"Hundreds of licensed collaborations and one owned colour turned a film launch into a global cultural season.",
 take:"Own a colour and open the brand to collaborators — saturation with consistency reads as a moment, not noise."},
{t:"Fenty Beauty 40-shade launch",b:"Fenty Beauty",y:2017,src:"WARC / Time Best Inventions",ag:"In-house",cat:"Advertising",tags:["product-innovation","launch","social-tension","truth"],
 why:"Forty foundation shades made inclusivity a product spec, not a slogan — and forced the whole category to follow.",
 take:"The strongest positioning is one the product proves on day one."}
];

/* Merge: enrich existing cases, register new ones, infer categories */
(function(){
  function inferCat(tags){
    if(tags.includes("packaging"))return"Packaging";
    if(tags.includes("ux")||tags.includes("digital")||tags.includes("design-system"))return"Digital / UX";
    if(tags.includes("influencer"))return"Influencer";
    if(tags.includes("science"))return"Research & Effectiveness";
    if(tags.includes("identity")||tags.includes("rebrand")||tags.includes("naming"))return"Branding";
    if(tags.includes("product-innovation")||tags.includes("behaviour-change"))return"Product & Behaviour";
    if(tags.includes("social")||tags.includes("tiktok")||tags.includes("social-challenge")||tags.includes("always-on"))return"Social";
    return"Advertising";
  }
  EXTRA_CASES.forEach(c=>{
    c.url="https://www.google.com/search?q="+encodeURIComponent(`"${c.t}" ${c.b} case study ${c.src.split(" /")[0]}`);
    CASES.push(c);
  });
  CASES.forEach(c=>{
    const x=CASE_EXTRA[c.t]||{};
    if(!c.ag&&x.ag)c.ag=x.ag;
    if(!c.cat)c.cat=x.cat||inferCat(c.tags);
  });
})();

/* ---- 3. Similar Work: scored, linked, deterministic ---- */
function similarWork(tags,min=3,max=8,salt=""){
  const scored=CASES.map(c=>({c,m:c.tags.filter(t=>tags.includes(t)).length,j:hashStr(c.t+salt)%40}))
    .sort((a,b)=>(b.m*100+b.j)-(a.m*100+a.j));
  let picks=scored.filter(x=>x.m>0).slice(0,max);
  if(picks.length<min)picks=picks.concat(scored.filter(x=>x.m===0).slice(0,min-picks.length).map(x=>({...x,m:0.5})));
  const top=picks.length?Math.max(picks[0].m,1):1;
  return picks.map(x=>({...x.c,rel:Math.min(97,Math.round(52+(x.m/top)*35+x.j/5))}));
}

/* ---- 4. Opportunity Gap library (industry-aware, market-agnostic) ---- */
const GAP_LIB={
"Fintech / Banking":{
 common:["'Financial freedom' promises with someone smiling at a phone","Rate/fee comparison messaging and cashback promos","Trust claims ('secure', 'licensed', 'your money is safe') asserted rather than demonstrated"],
 overused:["Celebrity ambassador launches with no product story underneath","'Download now' performance ads carrying the whole brand burden","Hustle-anthem montages (sunrise, gym, laptop, skyline) borrowed from every other fintech"],
 saturated:["Aspiration/lifestyle territory — every player sells the same upgraded life","Speed & convenience claims — parity features presented as differentiation"],
 open:["The social layer of money — shame, family obligation, group saving, financial performance for peers","Public proof mechanics — verifiable demonstrations of fees, payouts and honesty","Financial education as entertainment rather than lecture"],
 white:"The category advertises outcomes while nobody resolves the social and emotional experience of money.",crowd:"lifestyle aspiration and rate claims"},
"Telco / Tech":{
 common:["Coverage-map and speed-test claims","Bundle price promotions as the default message","Youth montages set to licensed pop tracks"],
 overused:["'Connecting people' emotional anthems","Influencer unboxings with identical scripts","Network-superiority battles no consumer can verify"],
 saturated:["Speed/coverage functional territory","Generic youth-empowerment territory"],
 open:["Data as household economics — respecting the budgeting reality of buyers","Utility platforms that solve weekly frictions rather than advertise them","The offline/low-data experience as a design brief, not an afterthought"],
 white:"Everyone sells gigabytes; nobody owns what data actually buys — inclusion, income and identity.",crowd:"speed claims and bundle promos"},
"FMCG / Food & Beverage":{
 common:["Family-around-the-table warmth with 'quality you can trust'","Taste close-ups and appetite appeal as the whole idea","Price-off promotions as the default activation"],
 overused:["Generic festive-season family reunion films","Celebrity chef endorsements","'New improved recipe' news treated as a campaign"],
 saturated:["Family-love emotional territory","Heritage/tradition territory in legacy brands"],
 open:["Street-food and informal eating culture treated with premium craft","The shopkeeper/duka as a designed brand channel, not just a stockist","Pack-as-media: collectible, useful, culture-carrying packaging"],
 white:"The category has taste but no tension — the first brand to enter real food culture (not ad-food culture) earns disproportionate affection.",crowd:"family warmth and price promotion"},
"Alcohol":{
 common:["Rooftop/lounge aspiration with slow-motion pours","Sports sponsorship logo presence without a role","Premium cues (gold, black, embossing) as differentiation"],
 overused:["'For those who've made it' status positioning","Generic party montages interchangeable between brands","Football-shirt sponsorships with no activation idea"],
 saturated:["Premium-aspiration territory","Celebration/party occasion territory"],
 open:["Real drinking rituals and occasion architecture (who buys, who hosts, what it says)","Responsibility done with credibility instead of small print","Culture co-creation with music scenes rather than renting finished fame"],
 white:"Every brand sells the same rooftop; the actual social architecture of drinking occasions is unowned.",crowd:"premium lifestyle imagery"},
"Fashion / Beauty":{
 common:["Imported global beauty standards and faces","Influencer hauls and discount codes as the media plan","Trend-chasing content with no brand point of view"],
 overused:["'Confidence' and 'self-expression' claims without product proof","Identical get-ready-with-me creator briefs","Seasonal drops with no worldbuilding"],
 saturated:["Empowerment territory (post-#LikeAGirl imitators)","Minimalist premium aesthetic territory"],
 open:["Local style authorship treated as the source, not the 'inspiration'","Product truth made radical (ingredients, shades, sizing) — the Fenty lesson","Thrift/re-wear culture as brand behaviour rather than threat"],
 white:"The gap is authorship: brands that let the street set the standard — and credit it — take ground global templates can't reach.",crowd:"borrowed aspiration"},
"Health / Pharma":{
 common:["Fear-based messaging or clinical detachment","White-coat authority figures delivering lectures","Stock imagery of smiling patients"],
 overused:["Awareness-day content calendars","Statistic-led scare campaigns that audiences scroll past","'Consult your doctor' endings that end the conversation"],
 saturated:["Fear/urgency territory","Clinical-authority territory"],
 open:["Health advice in the voice of a trusted relative, not a ministry poster","Meeting people at the pharmacy/chemist counter — the real first consult","Making prevention socially rewarding instead of medically correct"],
 white:"The category lectures; the first brand to make health feel like care between equals owns the trust the others claim.",crowd:"fear and clinical authority"},
"NGO / Public sector":{
 common:["Statistics + sad piano + 'empowerment' language","Beneficiary imagery that removes dignity","Donor-facing messaging pointed at the affected community"],
 overused:["Awareness campaigns with no behaviour mechanism","Hashtag pledges without offline consequence","Poverty-porn fundraising creative"],
 saturated:["Pity/urgency territory","Generic 'together we can' territory"],
 open:["Dignity and wit — making the desired behaviour enviable, not obligatory","Community proof (my neighbour did it) over celebrity endorsement","Institutional media: policy, forms and rituals as creative canvas (the Palau Pledge lesson)"],
 white:"Development communication is saturated with information; behaviour moves on status — whoever makes the new behaviour a badge wins.",crowd:"statistics and pity appeals"},
"Betting / Gaming":{
 common:["Jackpot numbers shouted louder than competitors","Odds boosts and free-bet promos","Winner testimonial ads"],
 overused:["'Big win' fantasy dramatisations","Football-star endorsements","Urgency countdowns"],
 saturated:["Jackpot/escape-poverty territory","Bigger-numbers promotional territory"],
 open:["Entertainment, skill and community as the product — not just the win","Fan-culture depth: owning rituals of fandom rather than moments of staking","Responsible-play credibility as a differentiator, not a disclaimer"],
 white:"The category sells the win; nobody owns the 90 minutes of hope, banter and belonging around it.",crowd:"jackpot noise"},
"Retail / E-commerce":{
 common:["Price-war posters and discount events","'Convenience' and delivery-speed claims","Loyalty points nobody remembers joining"],
 overused:["Black-Friday-style event inflation","Same-day-delivery arms-race messaging","Generic app-download performance ads"],
 saturated:["Price/discount territory","Convenience territory"],
 open:["Trust theatre — proof of authenticity, delivery and refunds made visible","The intimacy of informal retail (the duka knows your name) translated to scale","Selling time and dignity, not just discounts"],
 white:"Everyone discounts; the defensible gap is trust and intimacy — the retailer that behaves like the trusted neighbourhood shop at scale.",crowd:"discount messaging"},
"Other":{
 common:["Feature-and-price competition presented as brand building","Category clichés ('quality', 'innovative', 'trusted') asserted without proof","Campaigns adapted from global templates with local casting"],
 overused:["Celebrity endorsements without genuine fit","Generic emotional anthems interchangeable across the category","Awareness-only campaigns with no behaviour ask"],
 saturated:["Aspiration/lifestyle territory","Functional superiority claims"],
 open:["The tension the category politely refuses to name","Utility and service as media","Culture co-creation with credible local makers"],
 white:"The real battle is for meaning, not the spec sheet — whoever owns the category's unspoken emotional territory stops competing on price.",crowd:"category convention"}};

function buildOpportunityGap(A){
  const ctx=A.ctx,g=GAP_LIB[ctx.industry]||GAP_LIB.Other;
  const generic=(A.challenge&&A.challenge.generic&&A.challenge.generic.list)||[];
  const topTerr=A.terrs[0],topIdea=A.best3[0];
  const overused=g.overused.slice();
  if(generic.length)overused.push(`From this very analysis: “${generic.join("”, “")}” scored lowest on originality — as written, they could belong to any brand in the category. Force each through “what's the version only ${ctx.brand} could do?”`);
  const open=g.open.slice();
  if(A.audit&&A.audit.channels&&A.audit.channels.length)open.push(`In ${ctx.market} specifically: ${A.audit.channels[0][0].split(" (")[0]} — ${A.audit.channels[0][1]}.`);
  return {
    common:[ctx.ind.category].concat(g.common),
    overused,
    saturated:g.saturated,
    open,
    white:`${g.white} For ${ctx.brand}, the sharpest wedge this analysis found: the “${topTerr.name}” territory executed through “${topIdea.title}”. That combination is underexploited in ${ctx.industryShort.toLowerCase()} while the category keeps buying ${g.crowd} — first mover takes ground competitors will spend years renting back.`
  };
}

/* ---- 5. Learn From The Best ---- */
function buildLearnFromBest(A){
  const s=A.ctx.brand;
  const ideaTags=(ARC_TAGS[A.best3[0].arc]||[]).concat(TERR_TAGS[A.terrs[0].style]||[],["fame","effectiveness"]);
  return [
    {group:"Campaigns to study",note:"Award-and-effectiveness work closest to this brief's recommended territory and mechanics.",items:similarWork(ideaTags,3,5,s+"camp")},
    {group:"Branding & identity projects",note:"Rebrands, naming and voice projects that prove how identity decisions compound.",items:similarWork(["identity","rebrand","voice","naming","distinctive-assets"],3,5,s+"brand")},
    {group:"Packaging projects",note:"Pentawards/Dieline-class work where the pack carries the strategy.",items:similarWork(["packaging","structural","craft"],3,4,s+"pack")},
    {group:"Design systems & digital/UX",note:"Product and system design that turned experience into the brand's loudest channel.",items:similarWork(["design-system","ux","digital","utility"],3,4,s+"ux")},
    {group:"Strategy & behavioural-science case studies",note:"The evidence base — read these before defending any recommendation in a client room.",items:similarWork(["science","effectiveness"],3,5,s+"strat")}
  ];
}

/* ---- 6. Per-recommendation reference sets ---- */
function buildInspoAreas(A){
  const s=A.ctx.brand;
  const uniq=a=>[...new Set(a)];
  const terrTags=uniq(A.terrs.slice(0,2).flatMap(t=>TERR_TAGS[t.style]||[]));
  const ideaTags=uniq(A.best3.flatMap(i=>ARC_TAGS[i.arc]||[]));
  const mk=(area,note,tags,max)=>({area,note,items:similarWork(tags,3,max||6,s+area)});
  const areas=[
    mk("Brief Analysis & Strategy","What has worked when the diagnosis, not the ask, led the work.",["effectiveness","science","positioning"]),
    mk("Insights","Precedents built on the same species of human, cultural and behavioural insight.",["human-insight","emotion","social-tension","science","truth"]),
    mk("Strategic Territories",`Closest precedents to the recommended territories (“${A.terrs[0].name}”, “${A.terrs[1].name}”).`,terrTags,8),
    mk("Campaign Ideas","What worked — and what to adapt — for the mechanics behind the top three ideas.",ideaTags,8),
    mk("Brand Strategy","Positioning and voice moves that repositioned categories, not just brands.",["positioning","challenger","voice","distinctive-assets"]),
    mk("Brand Identity","Identity and design-system projects in the same craft register as the recommended routes.",["identity","rebrand","design-system","craft","symbol"]),
    mk("Social Media","Platform-native voice, formats and community precedents.",["social","always-on","community","tiktok","voice","ugc"]),
    mk("Influencer & Creator","Creator-economy structures that converted — rosters, seeding and sounds over one-off celebrity posts.",["influencer","micro","ugc","creator","participation"]),
    mk("UX & Digital","Product-experience and design-system references for any digital touchpoint this work creates.",["ux","digital","design-system","utility"])
  ];
  if(A.packaging&&A.packaging.relevant)
    areas.splice(6,0,mk("Packaging","Structural and graphic packaging that carried strategy into the hand.",["packaging","structural","craft"]));
  return areas;
}

/* ---- 7. Assemble ---- */
function buildInspoEngine(A){
  const areas=buildInspoAreas(A);
  return {
    areas,
    gap:buildOpportunityGap(A),
    learn:buildLearnFromBest(A),
    libSize:CASES.length,
    count:areas.reduce((n,a)=>n+a.items.length,0)
  };
}
