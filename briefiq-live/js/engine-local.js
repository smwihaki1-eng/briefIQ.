/* BriefIQ — Local Strategy Engine (offline, deterministic).
   Provider-agnostic: this is the zero-API fallback 'model'. */
/* ============================================================
   BriefIQ v2 — Strategy Engine
   Backend-ready data shapes; storage adapter is swappable (see Store).
   ============================================================ */
/* ---------------- KNOWLEDGE LIBRARIES ---------------- */
const IND = {
"Fintech / Banking":{k:["fintech","bank","loan","sacco","m-pesa","mpesa","payment","wallet","insur","credit","savings","chama","invest","money app"],
 category:"Every fintech in this market promises 'financial freedom' and shows someone smiling at a phone. The category talks about money; almost nobody talks about the shame, secrecy and social pressure around it.",
 cultural:"In Kenya money is communal before it is personal — chamas, black tax, harambee, WhatsApp fundraising. A financial product that ignores the social layer of money is invisible.",
 human:"People don't fear being broke — they fear being *seen* to be broke. Financial decisions are performances for family and peers as much as they are maths.",
 behavioural:"Users will abandon a signup for one extra form field, yet queue for hours for a familiar agent. Trust beats convenience; convenience beats price.",
 emotional:"I want to grow my money, but every app that promises that reminds me how little I have to start with.",
 social:"Admitting you need a loan is fine on M-Pesa Fuliza and shameful at a bank counter — same debt, different theatre.",
 trigger:"Salary week, school-fees season (Jan/May/Sep), emergencies, and end-month 'okoa' moments — timing beats targeting."},
"Telco / Tech":{k:["telco","network","internet","bundle","data","airtime","app","platform","smartphone","device","sim","5g","saas","software"],
 category:"The category sells gigabytes and coverage maps. Nobody buys data — they buy what data lets them become: employed, entertained, in love, in the group chat.",
 cultural:"Data is a budgeted daily grocery, not a utility. People buy bundles like tomatoes — small, often, and from whoever is nearest. 'Data imeisha' is a national emotional state.",
 human:"Being offline is a modern form of poverty. Missing the group chat, the meme, the plug — that's social exclusion measured in megabytes.",
 behavioural:"People keep two SIMs, hunt free WiFi, and turn photos off in WhatsApp. They are expert data economists — talk to them as such.",
 emotional:"I need the internet to build my future, but the internet is also the biggest tax on my present.",
 social:"Your phone is your CV, your bank, your office and your flex — but saying 'I can't afford data' out loud still costs pride.",
 trigger:"Evening bundles, salary days, big matches, exam-results days, viral moments — usage spikes are cultural spikes."},
"FMCG / Food & Beverage":{k:["food","beverage","drink","snack","soda","juice","milk","bread","flour","unga","cooking","noodle","biscuit","tea","coffee","water","yogurt","cereal"],
 category:"FMCG here defaults to family-around-a-table ads and 'quality you can trust'. The category has taste but no tension — it rarely earns a place in culture, only on shelves.",
 cultural:"Food is identity and hospitality. What you serve guests is your reputation. Meanwhile street food and kibanda culture carry more affection than any supermarket brand.",
 human:"The daily meal is the one act of love a stretched budget can still afford. Cutting the 'nice' brand feels like cutting care itself.",
 behavioural:"Purchases are in sachets and singles, from the duka nearby, on trust ('weka kwa deni'). The shopkeeper is the last, loudest medium.",
 emotional:"I want to give my family the best, but 'the best' costs exactly what I don't have this week.",
 social:"Serving guests the cheap brand is quietly noted. Brands live or die in these tiny social audits.",
 trigger:"Duka visibility, price-point psychology (KES 10/20/50 units), festive seasons, school holidays."},
"Alcohol":{k:["beer","whisky","gin","vodka","spirit","lager","alcohol","cider","wine","keg"],
 category:"The category worships aspiration — suits, rooftops, slow-motion pours. Real drinking culture (local, loud, communal, mixed with everything) is richer than any of it.",
 cultural:"Drinking is social architecture: who buys the round, which base you drink at, the mtaa bar vs the lounge. Occasion segmentation is class segmentation.",
 human:"People don't drink to escape life; they drink to narrate it. Every bottle is an occasion looking for a story.",
 behavioural:"Brand loyalty is fierce but occasion-based — one brand with the boys, another on a date, another for the visitor. Win an occasion, not just a drinker.",
 emotional:"I work too hard to drink badly — but drinking 'well' is priced like a luxury I must justify.",
 social:"What you order announces who you think you are. The wrong bottle at the wrong table is a social typo.",
 trigger:"Payday weekends, sports fixtures, festive season (Dec is 40% of the year), 'sherehe' culture moments.",
 caution:"Regulated category: 18+ gates, no minors in creative, responsible-drinking messaging mandatory in most African markets."},
"Fashion / Beauty":{k:["fashion","clothing","apparel","beauty","cosmetic","skincare","makeup","hair","salon","style","sneaker","jewel"],
 category:"Global beauty codes still dominate — imported faces, imported standards. The gap: brands that treat African style as the source, not the 'inspiration'.",
 cultural:"Style here is authorship. Thrift (mtumba) culture turned scarcity into taste. Hair is politics, heritage and craft. The street sets trends the runway copies.",
 human:"Looking good isn't vanity — it's armour. In a place where you're judged in seconds, presentation is strategy.",
 behavioural:"Discovery on TikTok/IG, purchase via DM and M-Pesa, delivery by boda. Social commerce isn't a trend, it's the store.",
 emotional:"I want to stand out, but standing out invites judgment — style is the tightrope between being seen and being talked about.",
 social:"Repeating an outfit on the timeline is a felony. The pressure to appear new is an economy of its own.",
 trigger:"Event seasons, payday drops, influencer co-signs, 'fit check' culture, December homecoming."},
"Health / Pharma":{k:["health","hospital","clinic","pharma","medic","insurance cover","nhif","shif","wellness","fitness","gym","mental health","vaccine","malaria","hiv"],
 category:"Health communication defaults to fear or clinical detachment. It lectures. The unmet need: health brands that speak like a trusted relative, not a ministry poster.",
 cultural:"Healthcare is a family financial event — one hospital bill can erase a family's savings. Prevention loses to more urgent bills; herbalists and prayer fill trust gaps.",
 human:"People don't avoid hospitals because they don't care about health — they avoid them because a diagnosis without money is just fear with a name.",
 behavioural:"Symptoms are Googled, pharmacists consulted first, hospital is the last resort. Meet people at the chemist counter, not the ward.",
 emotional:"I'd rather not know what I can't afford to treat.",
 social:"Illness is whispered; strength is performed. Especially for men, the clinic queue feels like a confession line.",
 trigger:"Payday check-ups, school-opening (kids' health), scares in the news, January resolutions.",
 caution:"Regulated: health claims need substantiation; sensitive-condition targeting has legal and ethical limits."},
"NGO / Public sector":{k:["ngo","nonprofit","non-profit","donor","development","county","ministry","government","awareness campaign","behaviour change","sanitation","gender","climate","empower"],
 category:"Development communication is saturated with statistics, sad pianos and 'empowerment' language that the audience has learnt to scroll past. Dignity and wit outperform pity.",
 cultural:"Communities can smell donor-speak instantly. Messages travel through chiefs' barazas, churches, vernacular radio and WhatsApp forwards — not press releases.",
 human:"Nobody wants to be a beneficiary. People want to be the hero of their own story with better tools.",
 behavioural:"Behaviour changes when the new behaviour carries social status, not when it carries information. Make the desired behaviour enviable.",
 emotional:"I know what I'm supposed to do — I resent being told as if I don't.",
 social:"Adopting 'campaign behaviour' can read as class betrayal or showing off; give people social cover to change.",
 trigger:"Community proof (my neighbour did it), local champions, moments of collective attention (elections, disasters, harvests)."},
"Betting / Gaming":{k:["bet","betting","odds","jackpot","casino","gaming","esport","fantasy league","stake"],
 category:"The category screams jackpots and shouts odds. It sells escape from poverty while being priced by it. Differentiation through entertainment, skill and community — not bigger numbers — is wide open.",
 cultural:"Betting is woven into football fandom and hustle culture — part hobby, part side hustle, part social ritual of the weekend.",
 human:"A bet is the cheapest ticket to hope on sale in the market. That's its power and its danger.",
 behavioural:"Small frequent stakes, social syndicates, odds shared in WhatsApp groups. The betslip is social currency.",
 emotional:"I know the house wins — but for 90 minutes, so could I.",
 social:"Winning is announced; losing is silent. The visible economy of wins distorts everyone's maths.",
 trigger:"Fixture calendars, jackpot rollovers, payday, big derby weekends.",
 caution:"Heavily regulated and ethically loaded: 18+, responsible gambling messaging, and reputational risk for adjacent brands."},
"Retail / E-commerce":{k:["retail","supermarket","shop","e-commerce","ecommerce","marketplace","delivery","online store","mall","duka"],
 category:"Retail advertising is a price war in poster form. Loyalty is claimed, rarely earned. The winner will sell time, trust and dignity — not just discounts.",
 cultural:"The duka owner knows your name and your debts; the supermarket knows neither. E-commerce must beat the intimacy of informal retail, not just its prices.",
 human:"Shopping is problem-solving under pressure — every trip is a small negotiation between the list you have and the money you have.",
 behavioural:"Cart abandonment is really trust abandonment: will it arrive, is it genuine, can I pay on delivery? COD and WhatsApp confirmations still close sales.",
 emotional:"I love a deal, but I've been burnt by 'deals' — cheap that turns out expensive.",
 social:"Where you shop signals where you've reached in life. Retail brands are class markers whether they like it or not.",
 trigger:"End-month, Black Friday-type events, school shopping seasons, December rush."},
"Automotive / Mobility":{k:["car","vehicle","automotive","matatu","boda","ride","uber","taxi","fuel","tyre","motor","bike","ev","electric vehicle"],
 category:"Auto advertising imports German fantasies onto Kenyan roads. Meanwhile matatu culture is the most vibrant automotive brand language in Africa and mobility is 90% two wheels and shared seats.",
 cultural:"The matatu is a moving art gallery, sound system and status economy. Boda riders are the logistics backbone and a political constituency. Car ownership is the loudest 'I've arrived'.",
 human:"A vehicle here is never just transport — it's proof of progress your whole village can see.",
 behavioural:"Purchases are import-driven, resale-value-obsessed, and financed through saccos. Fuel economy isn't a preference; it's survival maths.",
 emotional:"I want the car of my dreams, but the road, fuel price and traffic want me to dream smaller.",
 social:"Your number plate series tells everyone your financial year. People read cars like CVs.",
 trigger:"Job promotions, dowry/wedding seasons, import duty changes, fuel price news."},
"Agriculture":{k:["farm","agri","seed","fertilizer","crop","dairy","livestock","maize","tea farm","coffee farm","harvest","agrovet"],
 category:"Agri-marketing speaks to 'the farmer' as one poor, grateful man with a hoe. Real farming is a business run by sharp entrepreneurs, many young, many female, all yield-obsessed.",
 cultural:"Land is memory, inheritance and identity. Farming decisions are family decisions. The agrovet dealer is the most trusted media channel in the sector.",
 human:"Farmers aren't waiting to be saved — they're waiting for the maths to make sense.",
 behavioural:"Adoption follows proof plots and neighbours' harvests, not brochures. Radio in vernacular at 7pm beats any billboard.",
 emotional:"Every planting season is a bet where the weather holds my cards.",
 social:"A good harvest is public relations; a failed one is public too. Risk-reduction sells better than yield promises.",
 trigger:"Planting seasons, rains forecasts, harvest payments (tea/coffee bonuses), county show days."},
"Education":{k:["school","education","university","college","course","learning","edtech","tuition","exam","kcse","scholar"],
 category:"Education marketing sells certificates and campus photos. The buyer is buying escape velocity — proof that the fees translate into a future.",
 cultural:"Education is the family's collective investment and its lottery ticket. Results day is a national event. Parents will skip meals before skipping fees.",
 human:"A parent buying education is buying a version of themselves that never got the chance.",
 behavioural:"Decisions involve whole families, church networks and alumni word-of-mouth. January is the financial Everest of every household.",
 emotional:"I'm told education is the key, but the door keeps moving.",
 social:"Which school your child attends is a public scoreboard of your parenting.",
 trigger:"Results seasons (KCPE/KCSE), January intake, scholarship windows, graduation seasons."},
"Media / Entertainment":{k:["music","artist","film","tv","streaming","radio","event","festival","comedy","concert","showbiz","content"],
 category:"Entertainment brands chase global formats while local content (gengetone, vernacular comedy, street interviews) out-performs on every metric that matters: love.",
 cultural:"Kenyan internet culture is a comedy engine — memes move faster than any media plan. Sheng evolves weekly. Owning a cultural moment beats owning airtime.",
 human:"Entertainment is the affordable rebellion — the one space where the audience is in charge.",
 behavioural:"Discovery is TikTok-first, consumption is data-budgeted, loyalty follows personalities over platforms.",
 emotional:"I want world-class, but I want it to sound like home.",
 social:"Knowing the moment before it trends is social capital. Brands that arrive late to a meme pay a mockery tax.",
 trigger:"Album drops, viral moments, festive season events, football calendars."},
"Real Estate":{k:["real estate","property","apartment","housing","plot","land","mortgage","rent","developer","affordable housing"],
 category:"Property marketing sells CGI towers and 'serene environments'. Buyers carry deep scam trauma — trust, title deeds and proof beat lifestyle renders.",
 cultural:"'Buying a plot' is the national retirement plan and the ultimate status unlock. Land scams have made scepticism the default religion of the sector.",
 human:"A title deed is the only document that makes years of hustle feel real.",
 behavioural:"Buyers verify through lawyers, site visits and relatives before believing any ad. Diaspora buyers move on trust networks entirely.",
 emotional:"I dream of my own gate, but every 'prime plot' ad sounds like the last scam that took my cousin's savings.",
 social:"Rent is seen as feeding another man's dream. Ownership pressure is generational and loud.",
 trigger:"Diaspora holiday seasons, land rate announcements, retirement waves, matatu-route expansions."},
"Energy":{k:["energy","solar","power","electricity","gas","lpg","fuel","clean cooking","kplc","token"],
 category:"Energy brands sell kilowatts and tanks. Households buy certainty — food cooked tonight, lights for homework, a business that doesn't stop.",
 cultural:"Power tokens are bought like airtime — small, frequent, prepaid. 'Stima imepotea' is a shared national experience with its own comedy genre.",
 human:"Energy poverty is measured in interrupted lives — the exam not studied for, the fridge that can't be trusted.",
 behavioural:"Pay-as-you-go changed everything: energy is now a daily micro-purchase decision competing with data and food.",
 emotional:"I budget for darkness — that's how little I trust the light.",
 social:"Switching from kuni/charcoal to gas or solar is a visible class transition, with pride and pressure attached.",
 trigger:"Blackout seasons, school terms (homework hours), gas price changes, rural electrification waves."},
"Other":{k:[],
 category:"The category likely competes on features and price while the real battle is for meaning — who owns the emotional territory, not the spec sheet.",
 cultural:"In this market, brands become big by becoming useful, local and talkable — global polish without local relevance reads as noise.",
 human:"People buy progress. Whatever the product, the question underneath is: does this move my life forward, visibly?",
 behavioural:"Decisions are social — recommendations from WhatsApp groups, family and trusted local figures outweigh advertising claims.",
 emotional:"I want better, but 'better' keeps being priced just beyond reach.",
 social:"Every purchase is a small public statement. The audience is always performing for an audience of their own.",
 trigger:"Payday cycles, festive seasons, school calendars and cultural moments dictate when wallets open."}
};

/* objective archetypes */
const OBJ = {
"Launch":{k:["launch","introduce","new product","unveil","debut","roll out","rollout","entering"], label:"Launch — new product / brand",
 commsJob:"create instant familiarity and a reason to try, fast — launches die of politeness, not failure",
 kpi:"trial, awareness lift, first-purchase volume, app installs"},
"Awareness":{k:["awareness","get known","visibility","top of mind","brand recognition","put us on the map"], label:"Awareness — get known",
 commsJob:"be impossible to ignore in a market that has already learnt to ignore advertising",
 kpi:"aided/unaided recall, share of voice, search volume, social mentions"},
"Sales":{k:["sales","sell","conversion","revenue","drive purchase","move product","uptake","subscriptions","sign-ups","signups"], label:"Sales / conversion",
 commsJob:"remove the specific friction between wanting and buying — not add more wanting",
 kpi:"sales volume, conversion rate, cost per acquisition, redemption rates"},
"Repositioning":{k:["reposition","perception","rebrand","image","modernise","modernize","refresh","stigma","seen as","change how"], label:"Repositioning — change perception",
 commsJob:"replace one specific belief with another — repositioning fails when it tries to change everything at once",
 kpi:"brand-attribute shifts, consideration among rejectors, sentiment change"},
"Engagement":{k:["engage","community","conversation","follower","interact","participation","ugc","fans"], label:"Engagement / community",
 commsJob:"give people something to do and a reason to be seen doing it — engagement is participation, not impressions",
 kpi:"participation rate, UGC volume, community growth, earned reach"},
"Retention":{k:["retention","loyalty","churn","repeat","keep customers","lapsed","win back"], label:"Retention / loyalty",
 commsJob:"remind people why they chose you before a competitor reminds them why they shouldn't have",
 kpi:"churn rate, repeat purchase frequency, NPS, reactivation"},
"Behaviour change":{k:["behaviour change","behavior change","adopt","stop smoking","sanitation","vaccinate","safety","habits","awareness and action"], label:"Behaviour change / social impact",
 commsJob:"make the new behaviour socially rewarding — information alone has never changed a habit",
 kpi:"observed behaviour adoption, pledge-to-action conversion, community-level indicators"},
"Recruitment":{k:["recruit","hiring","enroll","enrol","acquisition","join","register","onboard","new users","new customers"], label:"Recruitment / acquisition",
 commsJob:"lower the perceived risk of joining and raise the visible reward — people join what looks like it's already winning",
 kpi:"qualified sign-ups, cost per acquisition, activation rate"}
};

/* red flag patterns: [regex, severity, title, why, fix] */
const RED_FLAGS = [
[/viral/i,"high","'Make it go viral'","Virality is an outcome, not an input. A client demanding it usually has no media budget and expects the idea to do the media plan's job.","Reframe: agree on earned-media KPIs (shares, UGC volume, PR pickups) and a seeding budget instead of the word 'viral'."],
[/\b(everyone|everybody|all kenyans|whole country|mass market|18\s*[-–]\s*65|all ages)\b/i,"high","Targeting 'everyone'","A brief aimed at everyone is aimed at no one. Budgets that could dominate one audience evaporate across seven.","Push the client to name the single audience whose behaviour change pays for the campaign. Others can overhear."],
[/\b(asap|urgent|yesterday|immediately|by end of week|next week)\b/i,"med","Panic timeline","'ASAP' briefs usually mean an internal deadline someone missed. Rushed strategy produces expensive wallpaper.","Ask what's driving the date. Separate a fast tactical response from the proper campaign that follows."],
[/award|cannes|loeries/i,"med","Client wants awards","Award ambition is great fuel but a terrible objective — it inverts the process (idea first, problem never).","Redirect: award-winning work solves a real problem unusually well. Find the problem first; the metal follows."],
[/\b(no budget|budget tbc|budget to be confirmed|limited budget|small budget|shoestring|tight budget)\b/i,"high","Budget is vague or missing","Without a number, every idea is simultaneously too expensive and too small. Vague budgets are how scope creep is born.","Get a range, even a rough one. 'Are we talking 500K or 5M?' changes everything about the answer."],
[/\b(tiktok and|all platforms|every channel|360|three sixty|omnichannel)\b/i,"med","Channel-everything ask","'360 campaign' with a finite budget means being faintly present everywhere instead of unmissable somewhere.","Rank channels by where the audience actually decides, then defend concentration over coverage."],
[/\b(we'?ll know it when we see it|wow us|surprise us|blow us away|think outside the box)\b/i,"high","'Wow us' brief","This transfers the client's strategic homework to the agency's creative department. It guarantees rounds of subjective feedback.","Agree evaluation criteria in writing before creative work starts: what will make idea A beat idea B?"],
[/\b(young people|youth|millennials and gen z|gen ?z and)\b/i,"med","Vague 'youth' audience","'Youth' spans a boda rider in Kisumu and a crypto bro in Kilimani. They share nothing but a birth decade.","Define by behaviour and moment, not age: what do they do on a Tuesday evening, and where does this brand fit into it?"],
[/\b(like (the )?(coca[- ]?cola|safaricom|nike|apple|guinness))\b/i,"med","'Make it like [famous brand]' reference","Referencing giant-budget campaigns sets expectations the actual budget cannot cash.","Extract what they admire about the reference (tone? scale? emotion?) and translate it to the real budget honestly."],
[/\b(also|additionally|as well as|plus we want|and also)\b.*\b(also|additionally|as well as|plus|and also)\b/is,"med","Objective stacking","Multiple 'also's usually mean several campaigns hiding inside one brief, sharing one budget and one deadline.","Force a ranking: if only ONE thing works, which must it be? Everything else becomes secondary messaging."],
[/\b(logo (bigger|prominent)|brand colours everywhere|mention (all|every) product)\b/i,"low","Brand-police energy","Signals a client who may strangle distinctive work in review rounds.","Agree brand guidelines and approval process upfront; show how distinctiveness serves brand recall better than logo size."],
[/\b(low cost|cheaply|minimal spend|organic only|no media spend)\b/i,"med","Expecting reach without media","Organic-only ambitions with mass-reach KPIs is arithmetic that has never once worked.","Reset the equation: either add media budget, or shrink the KPI to what organic + earned can honestly deliver."],
[/\b(kpi|target|measure|success)\b/i,null,null,null,null], // presence marker only (used positively)
];

/* unrealistic-expectation rules run in engine */

/* territory archetypes */
const TERRITORIES = [
{name:"The Unsaid Truth", style:"truth-telling",
 core:b=>`Say the thing everyone in the ${b.industryShort} category politely refuses to say: ${b.ind.emotional.toLowerCase()}`,
 why:"Categories build polite fictions; the first brand to break one owns the conversation. Honesty is the rarest creative device in this category and the cheapest way to earn trust.",
 rel:b=>`${b.audLabel} have highly tuned advertising-detectors. Naming their real tension out loud converts scepticism into respect — the brand becomes the one that 'gets it'.`,
 dir:b=>`A confession-led campaign: real voices, unretouched situations, media placed where the tension is felt most (${b.channelHint}). The brand plays truth-teller, then quietly presents itself as the resolution.`,
 risk:"Truth-telling invites scrutiny — the product must actually resolve the tension it names, or the campaign becomes evidence for the prosecution. Legal/client nerves may sand the edge off; protect the sharpest line."},
{name:"Pride of Here", style:"cultural pride",
 core:b=>`Stop importing aspiration. Make ${b.market} the standard, not the exception — position ${b.brand} as proudly built for how life is actually lived here.`,
 why:"Global-template advertising reads as 'made elsewhere, sold here'. Local pride is a rising cultural force (music, fashion, slang, sport) that most brands borrow badly. Owning it authentically creates emotional moat no import can cross.",
 rel:b=>`${b.audLabel} code-switch daily between global taste and local identity. A brand that celebrates the local without turning it into a costume relieves that tension.`,
 dir:b=>`Co-create with local culture-makers (artists, comedians, designers) rather than renting celebrities. Product-truth told in vernacular wit. Launch moments tied to cultural calendar events in ${b.market}.`,
 risk:"Cultural pride done shallowly reads as pandering ('flag-washing'). Requires genuine local craft and profit-sharing with the culture it borrows from — or the internet will audit it publicly."},
{name:"Useful Beats Loud", style:"utility",
 core:b=>`Don't interrupt the audience — assist them. Turn the campaign itself into a tool that solves a real weekly problem for ${b.audLabel}, with ${b.brand} as the enabler.`,
 why:"In a high-hustle, low-trust market, usefulness is the most persuasive message. Utility earns gratitude, repeat contact and data — three things a TVC can't buy. Brand-as-service also survives budget cuts better than brand-as-noise.",
 rel:b=>`${b.audLabel} are pragmatists; they reward brands that respect their time and money. A tool used weekly beats an ad seen once.`,
 dir:b=>`Identify the highest-friction moment in the customer journey and build the fix: a WhatsApp service, an SMS tool, a physical fixture in the community. Media's job is to launch the utility, not replace it.`,
 risk:"Utility must actually work — a broken branded tool damages trust worse than no tool. Needs maintenance budget past the campaign window, which clients routinely forget to allocate."},
{name:"Status Reframed", style:"status",
 core:b=>`Take the thing the audience is quietly embarrassed about and flip it into a badge of honour. ${b.brand} rebrands the behaviour, not just the product.`,
 why:"Most purchase resistance in this brief is social, not rational. If the campaign changes what the behaviour *says about you*, price and habit objections weaken dramatically. Status reframes are how categories get unlocked.",
 rel:b=>`${b.ind.social} A campaign that gives social cover — even social bragging rights — removes the real barrier.`,
 dir:b=>`Create a new name, ritual or visible symbol for the behaviour. Seed it with respected figures who have credibility with ${b.audLabel}, then hand it to the crowd to perform. Design for screenshots and street visibility.`,
 risk:"Status is audience-owned; a brand pushing too hard gets rejected as try-hard. The reframe must be adopted, not imposed — budget patience for the seeding phase."},
{name:"The Common Enemy", style:"enemy",
 core:b=>`Unite the audience against a shared frustration bigger than the category — and make ${b.brand} the weapon against it.`,
 why:"Enemies organise emotion faster than benefits do. A well-chosen enemy (a cost, a system, a hypocrisy — never a person) gives the brand a point of view, endless content angles, and PR gravity.",
 rel:b=>`${b.audLabel} already share this frustration daily — the campaign doesn't create the feeling, it deputises it. That's why it spreads without media weight.`,
 dir:b=>`Name the enemy memorably, dramatise the fight with escalating stunts and receipts, and let the audience pile on. The product appears as the practical act of rebellion.`,
 risk:"Enemy positioning invites counter-attack; the brand must be clean on the issue it fights. Choose an enemy the legal team can live with and the audience genuinely resents."},
{name:"Small Moments, Big Stage", style:"everyday heroism",
 core:b=>`Skip the epic. Find the tiny, hyper-specific everyday moment where ${b.brand} genuinely matters, and give it cinematic treatment.`,
 why:"Specificity is the new production value. One perfectly observed micro-moment ('data imeisha at 11pm', 'the last chapati question') generates more recognition — and shares — than any sweeping brand anthem, at a fraction of the cost.",
 rel:b=>`${b.audLabel} share micro-moments as social currency. Nail the observation and the audience does the distribution.`,
 dir:b=>`A series of short, craft-heavy films/posts each owning one micro-moment. Built for vertical video first. Sequels driven by audience-submitted moments — the campaign becomes a format, not a one-off.`,
 risk:"Lives or dies on the quality of observation — generic 'relatable content' is landfill. Needs writers embedded in the culture, not adapting from a global deck."},
{name:"Prove It In Public", style:"demonstration",
 core:b=>`Trust is the category's real currency and it can't be claimed — only demonstrated. Stage a public, verifiable proof of ${b.brand}'s core promise.`,
 why:"In a market burnt by overpromising, a dramatic public demonstration cuts through cynicism in a way no testimonial can. Proof-stunts convert directly into PR, and PR converts into the trust that advertising can't buy.",
 rel:b=>`${b.audLabel} believe receipts, not ads. Give them a proof-moment they can verify, screenshot, and argue about.`,
 dir:b=>`One flagship demonstration event/stunt, filmed and cut into a content engine. Invite scrutiny deliberately (live streams, third-party verification). Follow-up work turns spectators into participants.`,
 risk:"If the demonstration can fail publicly, it might. Rehearse ruthlessly, have a response plan, and never fake it — a staged 'proof' exposed is a brand funeral."},
{name:"Hand Them The Mic", style:"participation",
 core:b=>`The audience is more interesting than the brand. Build the campaign as a platform where ${b.audLabel} create, compete or star — with ${b.brand} as producer, not presenter.`,
 why:"Participation converts media spend into community equity. In markets where creator culture is exploding but underpaid, a brand that funds and features real people earns disproportionate love and endless authentic content.",
 rel:b=>`${b.audLabel} are already creating for free. A brand that adds stakes, stage and payment isn't interrupting culture — it's employing it.`,
 dir:b=>`A challenge/format with real rewards and a low entry barrier, launched with mid-tier creators (not mega-celebs), judged transparently, with winners woven into the brand's next work.`,
 risk:"Participation platforms flop when the ask is too brand-serving ('film yourself loving our product'). The format must be fun even with the brand removed — and moderation/rights budgets are always underestimated."}
];
/* Owner-added strategic frameworks (Admin → Frameworks) become first-class
   territories — placed at the front so the engine's top-5 pick uses them. */
try{
  (JSON.parse(localStorage.getItem("briefiq_admin_frameworks")||"[]")).slice().reverse().forEach(f=>{
    if(f&&f.name&&!TERRITORIES.some(t=>t.name===f.name))
      TERRITORIES.unshift({name:f.name,style:f.style||"custom",
        core:()=>f.core||"", why:f.why||"",
        rel:()=>f.rel||"Owner-defined framework — assess audience fit per brief.",
        dir:()=>f.dir||"", risk:f.risk||"Owner-defined framework — pressure-test against the brief before pitching."});
  });
}catch(e){}

/* idea mechanics library */
const MECHANICS = [
{arc:"social-challenge", diff:"Low", budget:"Low", base:{orig:6,cult:8,simp:9,craft:5,eff:7,emo:6,pr:6,feas:9},
 title:b=>`The ${b.brandShort} ${b.hookWord} Challenge`,
 one:b=>`A TikTok/WhatsApp challenge that turns ${b.tensionShort} into a game the audience plays for real rewards.`,
 mech:b=>`Weekly challenge format: users post their take on the brand's prompt (built around ${b.tensionShort}), tag the brand, best entries win instant M-Pesa rewards + a grand prize. Mid-tier creators seed round one.`,
 vis:"Vertical-first, raw phone-shot aesthetic with one ownable visual signature (a gesture, frame or sticker) that survives compression and reposting.",
 copy:b=>`Short Sheng-inflected prompts that read like a friend's dare, not a brand ask. One repeatable catchphrase engineered to be typed, not just heard.`,
 act:b=>`Campus and estate 'challenge booths' where people can film entries on good equipment for free — turning participation into an event.`,
 soc:"Creator-seeded launch, duet/stitch mechanics, weekly winner announcements as content, leaderboard in bio link.",
 exp:b=>`Finale event where top creators battle live, judged by a beloved local celebrity, streamed on the brand's channels.`,
 why:"Low barrier + real money + existing behaviour (people already post) = participation without persuasion. The mechanic manufactures its own content and reach."},
{arc:"proof-stunt", diff:"High", budget:"Medium", base:{orig:8,cult:7,simp:7,craft:7,eff:7,emo:7,pr:9,feas:5},
 title:b=>`The ${b.market} Proof`,
 one:b=>`One public, verifiable stunt that proves ${b.brand}'s core promise where everyone can watch it succeed or fail.`,
 mech:b=>`Stage the brand's boldest claim as a live public test — location with maximum footfall and symbolism, third-party verification, live-streamed, with the audience invited to try to break it.`,
 vis:"Documentary realism: wide establishing shots of the crowd, tight shots of doubt turning into belief. No gloss — credibility is the aesthetic.",
 copy:b=>`Challenge-framed headlines: 'Don't believe us. Come and check.' Copy quotes real sceptics, then answers them with receipts.`,
 act:b=>`The stunt IS the activation; satellite mini-proofs run in 3 secondary towns so the campaign isn't Nairobi-only.`,
 soc:"Countdown content builds stakes, live stream is the hero moment, reaction/skeptic-conversion clips fuel weeks of follow-up.",
 exp:b=>`A permanent 'proof point' installation remains after the stunt — a physical marker people can visit and photograph.`,
 why:"Cynical markets reward receipts. A brand confident enough to be tested publicly earns trust that money can't buy — and journalists write about tests, not ads."},
{arc:"utility-platform", diff:"Medium", budget:"Medium", base:{orig:7,cult:8,simp:7,craft:6,eff:9,emo:6,pr:6,feas:7},
 title:b=>`${b.brandShort} Sorted`,
 one:b=>`A genuinely useful free tool (WhatsApp/SMS-based) that solves the audience's most annoying weekly problem, branded lightly.`,
 mech:b=>`Map the highest-friction moment in the audience's week related to the category; build a dead-simple WhatsApp bot/USSD tool that fixes it. The campaign advertises the usefulness, not the brand.`,
 vis:"Clean instructional design with local visual warmth — think matatu-sacco signage meets fintech UI. Screenshots ARE the key visual.",
 copy:b=>`Zero adjectives. Copy states exactly what the tool does, in the words the audience uses for the problem. Trust through plainness.`,
 act:b=>`Street teams at the exact locations where the friction occurs, solving it live with the tool on people's own phones.`,
 soc:"Demo videos, saved-you-time counters, user testimonials as screenshots, community FAQ content.",
 exp:b=>`Physical 'help desks' in high-friction venues for launch month — the tool made human before it's made digital.`,
 why:"Usefulness is unskippable. Weekly-use utility gives the brand more brand-time than a year of interruptive media, and it compounds."},
{arc:"docu-series", diff:"Medium", budget:"Medium", base:{orig:7,cult:9,simp:6,craft:9,eff:7,emo:9,pr:7,feas:7},
 title:b=>`Unfiltered: ${b.audShort}`,
 one:b=>`A craft-heavy short documentary series telling the audience's real stories around ${b.tensionShort} — brand as producer, not protagonist.`,
 mech:b=>`4–6 short docs (6–9 min) directed by rising local filmmakers, each following one real person's story around the campaign's core tension. Brand appears as enabler in the story's resolution, never as the hero.`,
 vis:"Cinematic but honest: natural light, real locations, no cast. Title design becomes an ownable graphic system across all touchpoints.",
 copy:b=>`Copy borrows lines directly from the subjects. Long-form captions treat the audience as readers, not scrollers.`,
 act:b=>`Community screening tour — the docs shown where they were shot, subjects present, brand hosting the conversation.`,
 soc:"Trailer-cutdowns, subject Q&As, behind-the-scenes with the young directors, episode drops as events.",
 exp:b=>`A one-night exhibition pairing the films with photography and audio from the shoots — culture-page coverage, not just ad-trade coverage.`,
 why:"Emotional truth at documentary depth builds the kind of brand meaning that jingles can't. Funding local filmmakers also earns industry goodwill and PR beyond adland."},
{arc:"data-outdoor", diff:"Medium", budget:"Medium", base:{orig:8,cult:8,simp:8,craft:7,eff:7,emo:6,pr:7,feas:7},
 title:b=>`Signs of ${b.market}`,
 one:b=>`Hyper-local OOH where every site's message is written specifically about that street, stage or neighbourhood.`,
 mech:b=>`Instead of one national line, produce 40–100 site-specific executions: each billboard/matatu-stage poster speaks about THAT location's daily reality, with the brand's promise translated into that context.`,
 vis:"Bold typographic system with location names as heroes; colour-coded by neighbourhood. Instantly collectible/screenshotable.",
 copy:b=>`Wit that proves the brand actually knows the area — inside jokes, landmark references, local Sheng variants. Each line earns a photo.`,
 act:b=>`Launch scavenger hunt: find and photograph your area's sign, post it, win airtime/product. Turns static OOH into participation.`,
 soc:"User photos aggregate into a living map; 'we missed your mtaa' requests become phase two content.",
 exp:b=>`The best-loved lines become limited merch (tees, stickers, matatu art) — the campaign crosses into culture objects.`,
 why:"Specificity signals respect. In a market where brands broadcast AT people, granular local fluency generates affection and organic photography — media that photographs itself."},
{arc:"partnership-culture", diff:"Medium", budget:"Medium", base:{orig:7,cult:9,simp:7,craft:7,eff:7,emo:7,pr:8,feas:6},
 title:b=>`${b.brandShort} × The Culture`,
 one:b=>`A real co-creation with the culture-makers the audience already loves — product, drop and content made WITH them, not fronted BY them.`,
 mech:b=>`Identify 2–3 credible cultural forces (musician, designer, comedy collective, matatu art crew) and co-create a limited product/experience/track. Revenue-share deals announced publicly — the fairness IS the story.`,
 vis:"The collaborators' aesthetic leads; brand identity flexes to fit them (a brave client signal that earns respect).",
 copy:b=>`Written in the collaborators' voice. The brand speaks second, briefly, and mostly to say thank you.`,
 act:b=>`Drop event in a culturally credible venue (not a mall) with the collaborators performing/hosting; limited quantities create urgency.`,
 soc:"Behind-the-scenes of the co-creation, collaborator takeovers, transparent 'how the deal works' content that flips industry norms.",
 exp:b=>`Pop-up co-created space for one month — part shop, part studio, part hangout — staffed by the collaborators' community.`,
 why:"Renting celebrities buys reach; co-creating with credible culture buys belonging. Public revenue-sharing flips the exploitative-brand script and earns PR on fairness alone."},
{arc:"pr-provocation", diff:"High", budget:"Low", base:{orig:9,cult:8,simp:8,craft:6,eff:6,emo:7,pr:9,feas:6},
 title:b=>`The ${b.hookWord} Bill`,
 one:b=>`A cheeky, newsworthy provocation that dramatises the audience's biggest frustration and forces the category to respond.`,
 mech:b=>`Create a symbolic artefact/act that names the enemy (a 'tax receipt' for hidden costs, a 'missing persons' poster for absent service, a public 'apology' the category never gave) and place it where media can't ignore it.`,
 vis:"One iconic, minimal artefact designed for the front page and the timeline simultaneously. Craft the object, not just the ad.",
 copy:b=>`Deadpan institutional parody — official-looking language subverted with wit. The joke lands harder because it looks serious.`,
 act:b=>`The artefact appears physically in symbolic public locations overnight; discovery drives coverage before the brand claims it.`,
 soc:"Mystery-first rollout, reveal at peak speculation, then response-content engine as the category/public reacts.",
 exp:b=>`Pop-up 'bureau' where the public can file their own grievances — extending the provocation into participation and collecting stories for phase two.`,
 why:"Provocation is the cheapest reach multiplier that exists — if the enemy is chosen well, press and public do the media plan's job. High risk, but the risk is the point."},
{arc:"gamified-promo", diff:"Low", budget:"Low", base:{orig:5,cult:7,simp:9,craft:5,eff:8,emo:5,pr:5,feas:9},
 title:b=>`${b.brandShort} Mzuka`,
 one:b=>`A promotion re-engineered as a street-smart game — instant wins delivered via M-Pesa, designed around how the audience already buys.`,
 mech:b=>`Purchase/action unlocks a game code (USSD/WhatsApp); instant micro-wins (airtime, data, product, M-Pesa) at high frequency plus escalating jackpots. Winners' stories become the advertising.`,
 vis:"Loud, joyful, unapologetically local promo aesthetic elevated with real craft — the premium version of the street promo look.",
 copy:b=>`Direct and numerical: what you do, what you win, how fast. Radio scripts in vernacular with presenter improvisation encouraged.`,
 act:b=>`Duka-level POS blitz + roving 'win vans' hitting markets and stages, paying out live with loudspeakers.`,
 soc:"Winner-announcement content daily, live draw streams, 'near-miss' humour content to keep non-winners playing.",
 exp:b=>`Monthly community jackpot events where a whole estate/market shares a win — collective prizes generate collective talk.`,
 why:"Promos are unfashionable in awards rooms and devastating in the market. Instant mobile-money gratification matches the audience's cashflow reality — effectiveness insurance for the campaign."},
{arc:"vernacular-content", diff:"Low", budget:"Low", base:{orig:6,cult:9,simp:8,craft:6,eff:7,emo:7,pr:5,feas:9},
 title:b=>`${b.brandShort}, Lakini Kwa Ground`,
 one:b=>`An always-on comedy content series in the audience's actual languages, starring the situations the category pretends don't exist.`,
 mech:b=>`Partner 2–3 local comedy creators to build a recurring sketch universe around the category's daily absurdities. Brand integrated as the running resolution, never the punchline's setup.`,
 vis:"Creator-native production (their look, their editing) with a subtle recurring brand world — set dressing over logo slams.",
 copy:b=>`Sheng/vernacular first, English subtitles second. The writing room includes the creators — scripts approved for funny, not just for brand-safe.`,
 act:b=>`Live sketch-show tour of campuses and markets; audience situations collected there feed next season's episodes.`,
 soc:"Platform-native series with cliffhanger structure, character accounts that interact in comments, audience-submitted scenarios.",
 exp:b=>`Season finale live show, ticketed cheap, recorded as a special — the brand builds an entertainment property, not a campaign.`,
 why:"Comedy in your own language is the most-shared content format in East Africa. A brand with a funny recurring universe gets invited into group chats daily — frequency no media budget can match."},
{arc:"flagship-film", diff:"High", budget:"High", base:{orig:7,cult:7,simp:6,craft:9,eff:7,emo:9,pr:7,feas:6},
 title:b=>`The Long Way Home`,
 one:b=>`One emotionally devastating flagship film that dramatises ${b.tensionShort} — built to be remembered for years, not weeks.`,
 mech:b=>`A 90–120s cinematic brand film telling one specific human story arc around the core tension, directed by top-tier local talent, launched as a cultural event with premiere treatment.`,
 vis:"World-class cinematography grounded in unmistakably local texture — the ambition is 'this could win at Cannes AND make my mother cry'.",
 copy:b=>`Minimal. The film carries it; the endline distils the strategy into five words the country can repeat.`,
 act:b=>`Premiere screenings + a making-of program that trains film students on set (story for PR, pipeline for industry).`,
 soc:"Teaser architecture, full film as hero, scene-cutdowns per platform, reaction and duet content, endline meme kit.",
 exp:b=>`Key scene recreated as an immersive installation in a public space — walk into the film's world.`,
 why:"When the insight is strong enough, one piece of undeniable craft outworks fifty adequate assets. Flagship films reset brand stature and internal client ambition simultaneously."},
{arc:"radio-community", diff:"Low", budget:"Low", base:{orig:6,cult:8,simp:8,craft:6,eff:8,emo:7,pr:5,feas:9},
 title:b=>`Voices of the Stage`,
 one:b=>`A vernacular radio + community format that turns the audience's own debates about ${b.tensionShort} into the campaign content.`,
 mech:b=>`Sponsored segment across top vernacular stations: real listeners call in with their stories/dilemmas around the tension; the brand funds practical resolutions weekly. Best stories become mini-dramas.`,
 vis:"Radio-first but visually captured: portrait photography of callers and resolutions builds the print/OOH/social layer.",
 copy:b=>`The callers write it. Curation is the craft — the brand's voice is the host's warmth, not a script.`,
 act:b=>`Roadshow versions in markets — live recordings with the community as the studio audience.`,
 soc:"Audiograms of best calls, resolution follow-up videos, WhatsApp line for story submissions widening the funnel.",
 exp:b=>`An annual 'Voices' live event honouring the year's most powerful stories, positioning the brand as the community's amplifier.`,
 why:"Vernacular radio still owns trust and reach beyond the timeline-visible urban bubble. Real stories + real resolutions = proof and emotion at bargain media rates."},
{arc:"product-innovation", diff:"High", budget:"Medium", base:{orig:9,cult:8,simp:7,craft:7,eff:8,emo:7,pr:8,feas:5},
 title:b=>`The ${b.hookWord} Edition`,
 one:b=>`Change the product/packaging/pricing itself to resolve the audience's tension — advertising becomes the announcement of a real fix.`,
 mech:b=>`Work with the client to create a tangible product act: a new pack size matching real cashflow, a feature removing the trust barrier, a pricing ritual matching payday reality. The campaign announces the change.`,
 vis:"Product-as-hero photography with the change dramatised simply; before/after honesty replaces lifestyle fantasy.",
 copy:b=>`'We changed it because you told us' energy — specific, humble, receipt-driven copy that quotes real complaints and answers them.`,
 act:b=>`Trade-level launch treating dukas/agents as the first audience; their genuine endorsement becomes phase-two content.`,
 soc:"Complaint-to-fix content series, transparent 'why we changed' explainers, user verification videos.",
 exp:b=>`Swap stations where users exchange the old frustration for the new fix — literal, filmable product theatre.`,
 why:"The strongest advertising is a better product made visible. Product acts win effectiveness awards AND creative awards because the idea lives in the business, not just the media plan."}
];

/* African market relevance checks */
const AFRI_CHECKS = [
{key:"mobileFirst", label:"Mobile-first & vertical", test:i=>/tiktok|whatsapp|vertical|phone|mobile|ussd|sms|m-pesa|mpesa/i.test(i.blob), note:"Executes natively on the devices and platforms where the audience actually lives."},
{key:"dataCost", label:"Data-cost aware", test:i=>/sms|ussd|radio|ooh|billboard|street|whatsapp|offline|physical|duka|market/i.test(i.blob), note:"Doesn't assume unlimited bandwidth — includes low-data or offline touchpoints."},
{key:"mobileMoney", label:"Mobile money integrated", test:i=>/m-pesa|mpesa|airtime|mobile money|instant win|reward|cash/i.test(i.blob), note:"Uses M-Pesa/airtime rails — instant, trusted, and culturally fluent reward mechanics."},
{key:"vernacular", label:"Vernacular / Sheng potential", test:i=>/sheng|vernacular|swahili|local language|slang|comedy|radio/i.test(i.blob), note:"Can speak the languages people actually think in, not just official English."},
{key:"streetCulture", label:"Street-culture credible", test:i=>/matatu|boda|street|market|estate|mtaa|duka|stage|campus/i.test(i.blob), note:"Lives in real gathering places — stages, markets, campuses — not just paid media."},
{key:"communal", label:"Communal, not individualist", test:i=>/community|together|share|group|collective|neighbour|estate|chama/i.test(i.blob), note:"Works with communal decision-making and shared experiences rather than lone-consumer fantasy."},
{key:"trustProof", label:"Trust & proof built in", test:i=>/proof|verify|real|receipt|transparent|testimon|live/i.test(i.blob), note:"Answers the scepticism of a market burnt by overpromises — shows, doesn't claim."},
{key:"radioReach", label:"Beyond-Nairobi reach", test:i=>/radio|vernacular|county|town|rural|roadshow|van|tour/i.test(i.blob), note:"Reaches the majority who live outside the timeline-visible urban bubble."}
];

/* team roles by mechanic */
const TEAM_BY_ARC = {
"social-challenge":["Social/content strategist","Creator partnerships manager","Community manager (daily)","Motion designer","Paid social buyer"],
"proof-stunt":["Experiential producer","PR lead","Safety/logistics manager","Live-stream crew","Legal review"],
"utility-platform":["Product/UX designer","WhatsApp/USSD developer","Service designer","Customer support (ongoing)","QA tester"],
"docu-series":["Documentary director","DoP + sound recordist","Editor/colourist","Field producer","Distribution strategist"],
"data-outdoor":["Copywriter team (volume)","Typographic designer","OOH buyer with site-level data","Production/print manager","Photographer"],
"partnership-culture":["Culture/partnerships lead","Entertainment lawyer (rev-share deals)","Event producer","Content team embedded with collaborators"],
"pr-provocation":["Creative director (senior)","PR strategist","Prop/artefact fabricator","Crisis-comms plan owner","Media relations"],
"gamified-promo":["Promotions specialist","USSD/short-code vendor","Trade marketing team","Radio producer","Winner-verification ops"],
"vernacular-content":["Comedy writers' room","Creator talent manager","Platform-native editor","Community manager","Vernacular copy lead"],
"flagship-film":["A-list director","Full film production co.","Music supervisor","Post house (grade/sound)","Launch/PR producer"],
"radio-community":["Radio producer","Vernacular scriptwriter/host liaison","Field photographer","Story curator","Community follow-up coordinator"],
"product-innovation":["Business/product strategist","Packaging designer","Client product team liaison","Trade launch manager","Content documentation crew"]};

/* ---------------- INSPIRATION LIBRARY (real, verifiable references) ----------------
   Links are stable search-pinned URLs that land on the case study at WARC/Cannes/D&AD/etc. */
const CASES=[
{t:"Share a Coke",b:"Coca-Cola",y:2011,src:"WARC / Effie / Cannes Lions",tags:["packaging","participation","personalisation","promo","effectiveness"],why:"Packaging itself became the medium — names on bottles turned a product into a social object.",take:"Put the audience on the pack and they do the advertising for you."},
{t:"Whopper Detour",b:"Burger King",y:2018,src:"Cannes Lions Titanium / D&AD",tags:["utility","promo","digital","pr-stunt","effectiveness"],why:"A 1¢ Whopper you could only unlock inside a McDonald's — mechanic and message were the same thing.",take:"Build the drama into the mechanic; the press release writes itself."},
{t:"Fearless Girl",b:"State Street Global Advisors",y:2017,src:"Cannes Lions Grand Prix ×4",tags:["pr-stunt","proof","symbol","social-tension"],why:"One statue generated billions of earned impressions by dramatising a tension already in culture.",take:"A physical symbol placed against an existing enemy outworks any media buy."},
{t:"Real Beauty Sketches",b:"Dove",y:2013,src:"Cannes Lions Titanium / WARC",tags:["emotion","truth","human-insight","film"],why:"Built on one researched human truth — women describe themselves more harshly than strangers do.",take:"One provable human insight can carry a whole platform for years."},
{t:"#LikeAGirl",b:"Always (P&G)",y:2014,src:"Cannes Lions GP / D&AD / Effie",tags:["truth","behaviour-change","emotion","social-tension"],why:"Reclaimed an insult by filming the exact moment the insult is learned.",take:"Find the moment a belief is formed and intervene there."},
{t:"Dumb Ways to Die",b:"Metro Trains Melbourne",y:2012,src:"Cannes Lions GP ×5",tags:["behaviour-change","entertainment","music","social","participation"],why:"Safety messaging as a catchy song and game — entertainment smuggled the behaviour change in.",take:"If the message is medicine, the execution must be sugar."},
{t:"You're Not You When You're Hungry",b:"Snickers",y:2010,src:"IPA Effectiveness / WARC",tags:["effectiveness","positioning","human-insight","global-local"],why:"A universal human truth (hunger changes you) scaled across 80+ markets and grew share for a decade.",take:"Position against a human state, not a competitor, and the idea travels."},
{t:"Gorilla",b:"Cadbury",y:2007,src:"Cannes Lions GP / IPA",tags:["craft","fame","emotion","film"],why:"Zero product message; pure feeling. Sales rose 9% — fame did the work rationality couldn't.",take:"Emotional fame converts; explanation is optional."},
{t:"The Man Your Man Could Smell Like",b:"Old Spice",y:2010,src:"Cannes Lions GP / Effie",tags:["voice","fame","social","repositioning"],why:"Rebuilt an old brand for a new audience through voice alone — then answered fans in real time.",take:"A distinctive voice is a brand asset worth more than a logo refresh."},
{t:"Nothing Beats a Londoner",b:"Nike",y:2018,src:"D&AD Black Pencil / Cannes",tags:["local-pride","specificity","data-outdoor","youth","film"],why:"Hyper-specific neighbourhood references made a global brand feel like it lived on your street.",take:"Specificity is the new production value — name the actual places."},
{t:"Spotify Wrapped",b:"Spotify",y:2016,src:"Clio / Webby / WARC",tags:["data","participation","always-on","community","social"],why:"Turned user data into an annual self-expression ritual the audience begs to share.",take:"Give people a mirror, not a message, and they'll post it themselves."},
{t:"ALS Ice Bucket Challenge",b:"ALS Association",y:2014,src:"Cannes Lions GP for Good",tags:["social-challenge","participation","ugc"],why:"Nomination mechanics + low barrier + visible performance = self-propelling participation.",take:"Challenges spread when the ask is easy, filmable, and socially flattering."},
{t:"Made of Black",b:"Guinness (Africa)",y:2014,src:"Cannes Lions / WARC",tags:["local-pride","africa","youth","film","culture"],why:"Repositioned Guinness across Africa by celebrating African creative attitude, not the liquid.",take:"Sell the attitude of the culture and the product comes along."},
{t:"Niko na Safaricom",b:"Safaricom",y:2010,src:"WARC / Loeries region",tags:["local-pride","africa","anthem","community","effectiveness"],why:"A national anthem of belonging that fused brand and country identity in Kenya.",take:"In communal cultures, belonging beats benefit."},
{t:"Twaweza",b:"Safaricom",y:2017,src:"WARC / Kenya market case",tags:["repositioning","africa","local-pride","brand-platform"],why:"Shifted Safaricom from 'network provider' to 'enabler of Kenyan possibility' — a belief platform, not a campaign.",take:"Reposition around what the audience can do, not what the brand does."},
{t:"#NoExcuse",b:"Carling Black Label (SA)",y:2018,src:"Cannes Lions / WARC",tags:["behaviour-change","africa","social-tension","pr"],why:"A beer brand confronted the link between match-day drinking and domestic violence — inside its own consumption moment.",take:"The bravest place to change behaviour is inside your own category's dark side."},
{t:"FCK (We're Sorry)",b:"KFC UK",y:2018,src:"Cannes Lions / D&AD",tags:["pr","truth","voice","crisis"],why:"A chicken shortage crisis answered with one self-aware print ad that turned outrage into affection.",take:"Radical honesty, delivered with wit, converts crisis into brand love."},
{t:"The Lucky Iron Fish",b:"Lucky Iron Fish",y:2015,src:"Cannes Lions GP / D&AD",tags:["product-innovation","behaviour-change","health","utility"],why:"Iron deficiency solved with a culturally symbolic cooking object, not a lecture.",take:"Redesign the product around the culture and adoption becomes the campaign."},
{t:"Palau Pledge",b:"Palau Legacy Project",y:2017,src:"Cannes Lions GP ×3 / D&AD",tags:["behaviour-change","experiential","pr","government"],why:"A visa stamp that makes every visitor sign a promise to the country's children — policy as creative medium.",take:"The most powerful media channels are often institutional, not paid."},
{t:"Oatly brand & pack voice",b:"Oatly",y:2014,src:"Design Week / Contagious",tags:["packaging","voice","identity","challenger"],why:"The carton became the brand's loudest media channel — every panel written like a manifesto.",take:"Packaging is owned media; write it like you'd write a campaign."},
{t:"Liquid Death",b:"Liquid Death",y:2019,src:"Contagious / Effie",tags:["naming","positioning","challenger","community","voice"],why:"Canned water named like a metal band — naming and worldview did the work of a media budget.",take:"A brave name is a strategy; category conventions exist to be inverted."},
{t:"Tony's Chocolonely unequal bar",b:"Tony's Chocolonely",y:2012,src:"Pentawards / Design Week",tags:["packaging","structural","purpose","storytelling"],why:"The chocolate bar's unequal chunks physically dramatise inequality in the cocoa chain.",take:"Structural packaging can carry the brand's argument literally in the hand."},
{t:"Airbnb 'Bélo' rebrand",b:"Airbnb (DesignStudio)",y:2014,src:"Design Week / Brand New",tags:["identity","rebrand","community","symbol"],why:"Identity built around 'belonging' — a drawable symbol the community could own and remix.",take:"Design the idea, not the logo; the mark should encode the strategy."},
{t:"Mailchimp rebrand",b:"Mailchimp (COLLINS)",y:2018,src:"Design Week / Brand New",tags:["identity","voice","illustration","b2b"],why:"A B2B tool that dared to be weird — illustration and voice created warmth in a cold category.",take:"In dull categories, personality is the differentiator with the highest ROI."},
{t:"Burger King rebrand",b:"Burger King (JKR)",y:2021,src:"D&AD / Pentawards / Brand New",tags:["identity","rebrand","packaging","typography","craft"],why:"Retro-modern identity where the food itself became the design system — no photography tricks.",take:"The strongest identities come from the product's honest truth, styled with conviction."},
{t:"Duolingo TikTok mascot",b:"Duolingo",y:2021,src:"Contagious / Webby",tags:["social","community","voice","mascot","always-on"],why:"An unhinged owl turned push-notification dread into parasocial love — platform-native, not adapted.",take:"On TikTok, character and chaos beat content calendars."},
{t:"Eyes Lips Face (#eyeslipsface)",b:"e.l.f. Cosmetics",y:2019,src:"Contagious / Adweek",tags:["influencer","social-challenge","tiktok","music","ugc"],why:"A commissioned song + creator seeding produced one of TikTok's most-used branded sounds ever.",take:"Give creators a sound and a format, not a script."},
{t:"Daniel Wellington micro-influencer model",b:"Daniel Wellington",y:2015,src:"WARC / case literature",tags:["influencer","micro","social-commerce"],why:"Built a watch brand almost entirely on thousands of micro-influencer gifting deals with promo codes.",take:"Volume of small trusted voices beats one celebrity megaphone for conversion."},
{t:"Gymshark athlete community",b:"Gymshark",y:2016,src:"WARC / Contagious",tags:["influencer","community","fitness"],why:"Grew from garage to unicorn by treating creators as long-term athletes, not one-off ad slots.",take:"Influencer strategy compounds when it's a roster, not a rental."},
{t:"Glossier community-built brand",b:"Glossier",y:2015,src:"Contagious / HBS case",tags:["community","social-commerce","beauty","voice"],why:"Products developed openly with the audience; customers became the marketing department.",take:"Community isn't a channel — it can be the R&D and media plan combined."},
{t:"IKEA ThisAbles",b:"IKEA Israel",y:2019,src:"Cannes Lions / D&AD",tags:["product-innovation","accessibility","utility"],why:"3D-printed add-ons made existing furniture accessible — product empathy as brand campaign.",take:"Fixing a real user problem in public is the most credible brand message available."},
{t:"M-Pesa",b:"Safaricom / Vodafone",y:2007,src:"HBS / GSMA case studies",tags:["product-innovation","africa","fintech","utility","trust"],why:"Mobile money built on existing behaviour (airtime transfer) and existing trust (agents), not on ads.",take:"Design onto behaviours people already trust and adoption needs no persuasion."},
{t:"Nando's social voice",b:"Nando's (South Africa)",y:2012,src:"Loeries / Contagious",tags:["voice","social","africa","wit","always-on"],why:"News-jacking wit made a chicken brand the country's sharpest commentator.",take:"A fast, brave approval process is a creative asset most brands never build."},
{t:"The Long and the Short of It",b:"Binet & Field (IPA)",y:2013,src:"IPA Effectiveness",tags:["effectiveness","science","budget"],why:"The evidence base: ~60/40 brand-building vs activation is the profit-maximising balance over time.",take:"Short-term activation alone erodes the base; defend brand-building spend with this data."},
{t:"How Brands Grow",b:"Byron Sharp (Ehrenberg-Bass)",y:2010,src:"Ehrenberg-Bass Institute",tags:["effectiveness","science","distinctive-assets","positioning"],why:"Brands grow through mental and physical availability — reach and distinctiveness beat loyalty myths.",take:"Be easy to think of and easy to buy; distinctiveness beats differentiation."},
{t:"EAST framework",b:"Behavioural Insights Team",y:2014,src:"BIT / behavioural science",tags:["behaviour-change","science"],why:"Behaviour changes when it's made Easy, Attractive, Social and Timely — a checklist for any adoption task.",take:"Audit every campaign mechanic against E-A-S-T before production."},
{t:"Influence: The Psychology of Persuasion",b:"Robert Cialdini",y:1984,src:"Behavioural science canon",tags:["science","social-proof","trigger"],why:"Social proof, scarcity, reciprocity, commitment — the six levers under most effective mechanics.",take:"When a mechanic works mysteriously well, one of Cialdini's six is usually why."},
{t:"Building Distinctive Brand Assets",b:"Jenni Romaniuk (Ehrenberg-Bass)",y:2018,src:"Ehrenberg-Bass Institute",tags:["identity","science","distinctive-assets","effectiveness"],why:"The evidence on which brand codes (colour, character, sound, shape) actually build memory structure.",take:"Pick few assets, use them everywhere, never redesign them for boredom's sake."},
{t:"Alchemy",b:"Rory Sutherland",y:2019,src:"Behavioural science / Ogilvy",tags:["science","perception","positioning","packaging"],why:"Value is psychological before it is material — perception changes are cheaper than product changes.",take:"Before adding features, ask what a reframe could do for free."}
];
/* Owner-added reference library (Admin → Reference Library) merges into the
   same pool the whole engine draws from — refsFor(), inspiration, evidence. */
try{
  (JSON.parse(localStorage.getItem("briefiq_admin_refs")||"[]")).forEach(r=>{
    if(r&&r.t&&r.b&&!CASES.some(c=>c.t===r.t&&c.b===r.b))
      CASES.push({t:r.t,b:r.b,y:r.y||new Date().getFullYear(),src:r.src||"Owner library",
        tags:Array.isArray(r.tags)?r.tags:String(r.tags||"").split(",").map(s=>s.trim()).filter(Boolean),
        why:r.why||"",take:r.take||"",url:r.url||null});
  });
}catch(e){}
CASES.forEach(c=>{if(!c.url)c.url="https://www.google.com/search?q="+encodeURIComponent(`"${c.t}" ${c.b} case study ${c.src.split(" /")[0]}`)});
function refsFor(tags,n=3,salt=""){
  return CASES.map(c=>({c,s:c.tags.filter(t=>tags.includes(t)).length*100+hashStr(c.t+salt)%50}))
    .filter(x=>x.s>=100).sort((a,b)=>b.s-a.s).slice(0,n)
    .map(x=>({...x.c,rel:Math.min(97,Math.round(50+Math.min(Math.floor(x.s/100),3)*13+(x.s%50)/6))}));
}

/* ---------------- SOLUTION CATEGORIES ---------------- */
const SOLUTIONS=[
{name:"Brand Strategy",k:["strategy","direction","where to play","growth","business problem","lost","confused about"],base:ctx=>ctx.quality<45?70:40,why:ctx=>`The brief's gaps suggest the thinking layer is missing upstream — before any execution, ${ctx.brand} needs a defined problem, audience and position to build from.`,del:"Brand audit, positioning workshop, strategy document, measurement framework"},
{name:"Brand Positioning",k:["position","differentiat","stand out","crowded","competitors","same as","commodit"],base:ctx=>ctx.objKey==="Repositioning"?85:45,why:ctx=>`The category suffers from sameness (${ctx.ind.category.split(".")[0].toLowerCase()}) — a sharper position is worth more than louder media.`,del:"Positioning statement, category frame, reasons to believe, onliness statement"},
{name:"Brand Identity Design",k:["logo","identity","visual","look and feel","brand book","guidelines","design system"],base:ctx=>/logo|identity|visual|rebrand/i.test(ctx.text)?80:ctx.objKey==="Launch"?55:25,why:ctx=>`${ctx.objKey==="Launch"?"A launch is the one moment identity is cheap to get right and expensive to fix later.":"Signals in the brief point to a brand whose look no longer carries its meaning."} Distinctive assets compound; refreshed wallpaper doesn't.`,del:"Logo system, typography, colour system, brand guidelines, asset library"},
{name:"Rebrand",k:["rebrand","refresh","outdated","modernise","modernize","new look","tired brand"],base:ctx=>/rebrand|outdated|tired|refresh/i.test(ctx.text)?85:15,why:()=>"The brief signals the brand's current expression is working against it. A rebrand is surgery — justified only when the strategy has changed or the identity blocks it.",del:"Brand audit, strategy, new identity, migration plan, internal launch"},
{name:"Packaging Design",k:["pack","packaging","bottle","label","sachet","carton","shelf","wrapper","jar","can "],base:ctx=>["FMCG / Food & Beverage","Alcohol","Fashion / Beauty","Agriculture","Health / Pharma"].includes(ctx.industry)?60:10,why:ctx=>`In ${ctx.industryShort}, the pack is the last ad before the money moves — and the only one with a 100% view rate at the moment of decision.`,del:"Structural + graphic pack design, shelf testing, range architecture, print production"},
{name:"Naming",k:["name","naming","call it","product name","what to call"],base:ctx=>/\bnam(e|ing)\b/i.test(ctx.text)&&ctx.objKey==="Launch"?70:/naming/i.test(ctx.text)?60:8,why:()=>"A name is the cheapest, longest-lasting media the brand will ever own — and the hardest asset to change later.",del:"Name territories, shortlist, linguistic/trademark screening, rationale"},
{name:"Tagline Development",k:["tagline","slogan","endline","strapline"],base:ctx=>/tagline|slogan|strapline/i.test(ctx.text)?70:20,why:()=>"The brand needs a compressed, repeatable articulation of its position — five words the whole company can stand behind.",del:"Tagline territories, shortlist, usage guide"},
{name:"Social Media Strategy",k:["social media","tiktok","instagram","content calendar","followers","engagement rate","posts"],base:ctx=>/social|tiktok|instagram|content/i.test(ctx.text)?65:45,why:ctx=>`${ctx.audLabel} live on social daily; the brand needs a system for showing up (pillars, formats, cadence, voice) — not a folder of one-off posts.`,del:"Content pillars, platform playbooks, content calendar, community guidelines, measurement"},
{name:"Content Strategy",k:["content","blog","video series","youtube","editorial","storytelling"],base:ctx=>/content|series|episodes|youtube/i.test(ctx.text)?55:30,why:()=>"Repeatable formats beat random acts of content — the brand needs owned properties with a reason to return.",del:"Format development, editorial calendar, production system, distribution plan"},
{name:"Influencer Strategy",k:["influencer","creator","kol","ambassador","celebrity"],base:ctx=>/influencer|creator|ambassador/i.test(ctx.text)?50:35,why:ctx=>`Trust in ${ctx.market} flows through people, not logos. A structured creator roster converts borrowed trust into brand trust — if tiers and roles are designed, not bought ad hoc.`,del:"Creator tiers, roster criteria, brief templates, contracts, measurement framework"},
{name:"Community Building",k:["community","tribe","members","club","loyal fans","superfans","chama"],base:ctx=>ctx.objKey==="Engagement"||ctx.objKey==="Retention"?60:30,why:ctx=>`In a communal market, an owned community (WhatsApp-first) is the most defensible asset — media you don't have to re-buy every quarter.`,del:"Community platform choice, rituals & roles, ambassador program, moderation system"},
{name:"PR",k:["press","pr ","earned media","news","launch event","announcement","reputation"],base:ctx=>/press|earned|news|reputation/i.test(ctx.text)?55:35,why:()=>"The budget maths favour earned: one newsworthy act can outperform the paid plan. The brand needs a story the press wants, not a press release the brand wants.",del:"Story development, media relations, launch moment, crisis protocol"},
{name:"Experiential Marketing",k:["activation","event","experiential","roadshow","sampling","pop-up","stunt"],base:ctx=>/activation|event|roadshow|sampling|experiential/i.test(ctx.text)?60:30,why:ctx=>`${ctx.industryShort} trust is built in person — physical experiences create the proof and the content simultaneously.`,del:"Experience design, production, staffing, permits, content capture plan"},
{name:"Product Innovation",k:["new product","feature","product development","improve the product","pack size"],base:ctx=>25,why:ctx=>`The tension in this brief (${shortTension(ctx.ind)}) may be resolvable in the product itself — a pack size, a pricing ritual, a feature. The best ad is a fixed friction.`,del:"Opportunity mapping, concept development, prototype brief, launch plan"},
{name:"Retail Experience",k:["retail","in-store","shelf","duka","merchandising","point of sale","trade"],base:ctx=>["FMCG / Food & Beverage","Retail / E-commerce","Alcohol"].includes(ctx.industry)?45:10,why:()=>"The last metre decides the sale. Trade-level visibility and duka relationships out-convert broadcast in most FMCG categories.",del:"POS system, trade kit, merchandising design, retail staff training"},
{name:"Customer Experience",k:["customer service","cx","journey","onboarding","complaints","churn","retention"],base:ctx=>ctx.objKey==="Retention"?65:20,why:()=>"Churn signals in the brief suggest the leak is in the experience, not the messaging. Advertising a leaky bucket fills competitors' buckets.",del:"Journey mapping, friction audit, service design, CX metrics"},
{name:"Website / Digital Product Design",k:["website","landing page","app design","ux","user experience","digital product","onboarding flow"],base:ctx=>/website|app|ux|landing/i.test(ctx.text)?60:15,why:()=>"If the campaign converts into a digital destination that leaks, media money evaporates. Fix the destination before scaling the traffic.",del:"UX audit, information architecture, UI design, conversion optimisation"},
{name:"Employer Branding",k:["talent","hiring","recruit staff","employees","employer","culture deck","team retention"],base:ctx=>/talent|hiring|employees|employer/i.test(ctx.text)?60:5,why:()=>"The brief points inward: the brand's next audience is the people it needs to hire and keep. Employer brand is brand strategy applied to the talent market.",del:"EVP development, careers content, candidate journey, internal rollout"},
{name:"Internal Communications",k:["internal","staff","employees understand","alignment","culture change"],base:ctx=>/internal|staff alignment|culture change/i.test(ctx.text)?55:5,why:()=>"External promises fail when internal audiences haven't bought in — the first campaign audience is the payroll.",del:"Internal launch, leadership toolkit, culture rituals, feedback loops"},
{name:"Campaign Development",k:["campaign","advertis","launch campaign","promotion","media"],base:ctx=>55,why:ctx=>`A defined audience needs moving on a defined objective (${ctx.obj.label.toLowerCase()}) within a window — the classic campaign case, PROVIDED the strategic gaps above are closed first.`,del:"Creative platform, hero assets, channel plan, production, measurement"}
];

/* ---------------- BRAND ARCHETYPES ---------------- */
const ARCHETYPES=[
{n:"The Hero",d:"Proves mastery through courage; rallies people to overcome.",fit:["Sales","Launch","Recruitment"],ind:["Fintech / Banking","Telco / Tech","Automotive / Mobility","Betting / Gaming"],voice:"Confident, direct, rallying",traits:["Determined","Bold","Honest","Competitive","Inspiring"]},
{n:"The Outlaw",d:"Breaks category rules on behalf of the frustrated; liberation through disruption.",fit:["Repositioning","Awareness"],ind:["Fashion / Beauty","Media / Entertainment","Betting / Gaming","Alcohol"],voice:"Irreverent, sharp, unafraid",traits:["Rebellious","Witty","Fearless","Unfiltered","Loyal to the streets"]},
{n:"The Magician",d:"Makes transformation feel effortless; turns the complex into the delightful.",fit:["Launch","Sales"],ind:["Telco / Tech","Fintech / Banking","Energy","Health / Pharma"],voice:"Assured, wondrous, simple",traits:["Visionary","Clever","Smooth","Transformative","Optimistic"]},
{n:"The Sage",d:"Wins trust through truth and expertise; clarity as a service.",fit:["Behaviour change","Retention"],ind:["Health / Pharma","Education","NGO / Public sector","Agriculture"],voice:"Calm, evidence-led, generous",traits:["Wise","Honest","Curious","Patient","Credible"]},
{n:"The Explorer",d:"Sells freedom and discovery; the brand for people going somewhere.",fit:["Launch","Awareness"],ind:["Automotive / Mobility","Media / Entertainment","Real Estate"],voice:"Restless, vivid, open",traits:["Adventurous","Independent","Ambitious","Authentic","Restless"]},
{n:"The Everyman",d:"Belongs to everyone; wins through solidarity, humility and usefulness.",fit:["Retention","Engagement","Sales"],ind:["FMCG / Food & Beverage","Retail / E-commerce","Telco / Tech","Agriculture"],voice:"Warm, plain-spoken, neighbourly",traits:["Relatable","Dependable","Humble","Practical","Communal"]},
{n:"The Jester",d:"Earns love through joy; the brand that makes the hard day lighter.",fit:["Engagement","Awareness"],ind:["Media / Entertainment","FMCG / Food & Beverage","Telco / Tech","Betting / Gaming"],voice:"Playful, quick, mischievous",traits:["Funny","Spontaneous","Streetwise","Light","Irreverent"]},
{n:"The Lover",d:"Sells intimacy, beauty and desire; makes the everyday feel chosen.",fit:["Awareness","Retention"],ind:["Fashion / Beauty","Alcohol","Media / Entertainment"],voice:"Sensory, warm, personal",traits:["Passionate","Elegant","Attentive","Indulgent","Confident"]},
{n:"The Caregiver",d:"Protects and provides; strength expressed as service.",fit:["Behaviour change","Retention"],ind:["Health / Pharma","NGO / Public sector","Education","Energy","Fintech / Banking"],voice:"Steady, kind, reassuring",traits:["Protective","Generous","Reliable","Empathetic","Strong"]},
{n:"The Creator",d:"Champions self-expression and craft; tools for people building things.",fit:["Engagement","Launch"],ind:["Fashion / Beauty","Media / Entertainment","Telco / Tech","Education"],voice:"Expressive, crafted, encouraging",traits:["Imaginative","Crafted","Original","Empowering","Perfectionist"]},
{n:"The Ruler",d:"Signals leadership, order and premium control; the standard-setter.",fit:["Repositioning","Retention"],ind:["Fintech / Banking","Real Estate","Automotive / Mobility","Alcohol"],voice:"Measured, assured, precise",traits:["Authoritative","Refined","Responsible","Established","Composed"]},
{n:"The Innocent",d:"Offers simplicity, optimism and safety; goodness without cynicism.",fit:["Launch","Behaviour change"],ind:["FMCG / Food & Beverage","Health / Pharma","NGO / Public sector"],voice:"Simple, sunny, sincere",traits:["Optimistic","Pure","Simple","Trustworthy","Cheerful"]}];

/* ---------------- IDENTITY ROUTES ---------------- */
const ID_ROUTES=[
{n:"New Vernacular",vibe:"Matatu art, kibanda signage and hand-painted type — elevated with premium craft. Unmistakably from here.",
 logo:"Hand-drawn or brush-built wordmark with signwriter energy; imperfect on purpose, trademark-ably distinctive.",
 type:"Display: a hand-painted/brush style custom wordmark or 'Clash Display'. Text: 'Space Grotesk' or 'Archivo' for utility contrast.",
 colors:[["#FFD100","Taxi yellow — street visibility"],["#0B0B0B","Signwriter black"],["#E4572E","Hot orange — appetite & energy"],["#1E8F5A","Market green"],["#F5EFE0","Unbleached paper"]],
 principles:["Craft the 'imperfect' deliberately — vernacular ≠ sloppy","Every asset should feel paintable on a wall or a matatu","Local language typography treated as premium, not novelty"],
 mood:"Matatu graphics, GDC/signwriter lettering, Nairobi street photography, hand-painted duka ads, contemporary African print design",
 pack:"Label design that looks hand-finished; limited editions painted by actual signwriters (each unit unique).",tags:["local-pride","identity","craft","packaging"],fits:["The Outlaw","The Jester","The Everyman","The Creator"]},
{n:"Utility Grid",vibe:"Systematic, engineered, honest. Swiss rigour with African warmth in the palette. For brands selling trust and function.",
 logo:"Geometric monogram or lockup built on a visible grid; scales from favicon to billboard without loss.",
 type:"Display & text: 'Space Grotesk', 'Inter' or 'IBM Plex Sans' — one family, many weights. Numbers get special treatment (tabular figures).",
 colors:[["#0E1B2C","Ink navy — institutional trust"],["#D7FF3E","Signal lime — energy & currency"],["#F2EEE2","Bone — breathing room"],["#5B6472","Slate — secondary text"],["#FF5C1F","Alert orange — action moments"]],
 principles:["Information hierarchy is the aesthetic — clarity over decoration","One accent colour does all the pointing","Design tokens documented so any vendor reproduces it perfectly"],
 mood:"Fintech design systems, transport signage, Swiss grids, Nairobi tech-studio brutalism, receipt/ledger textures",
 pack:"Structured label systems with data-forward hierarchy; QR-integrated packs that open the digital layer.",tags:["identity","distinctive-assets","utility"],fits:["The Magician","The Ruler","The Sage","The Hero"]},
{n:"Street Premium",vibe:"Bold condensed type, electric accents, flash photography. The confidence of streetwear applied to any category.",
 logo:"Heavy condensed wordmark, all-caps, tight tracking; secondary sticker/stamp marks for social and merch.",
 type:"Display: 'Archivo Black', 'Anton' or 'Clash Display'. Text: 'General Sans' or 'Inter'. Big sizes, tight leading, no timidity.",
 colors:[["#0D0E0A","Blackout"],["#D7FF3E","Volt"],["#FF3EA5","Shock pink"],["#F2EEE2","Off-white"],["#3E63FF","Electric blue"]],
 principles:["Scale is the brand — headlines act like posters","Photography flash-lit, real locations, real people","Merch-first thinking: would someone wear this logo unpaid?"],
 mood:"Streetwear drops, gengetone cover art, flash street photography, stadium typography, sticker culture",
 pack:"Drop-culture packaging: numbered runs, collab labels, packs designed to be kept and displayed.",tags:["youth","identity","challenger","local-pride"],fits:["The Outlaw","The Hero","The Creator","The Jester"]},
{n:"Warm Human",vibe:"Rounded forms, honest photography, handwritten moments. For brands whose product is ultimately care.",
 logo:"Friendly lowercase wordmark or simple emblem; a mascot or recurring character is worth testing (memory asset).",
 type:"Display: 'Fraunces' (soft cut) or 'Recoleta'-style. Text: 'Nunito Sans' or 'Work Sans'. Generous spacing everywhere.",
 colors:[["#F5EFE0","Warm paper base"],["#E4572E","Clay — warmth"],["#1E8F5A","Growth green"],["#2B2118","Coffee brown text"],["#FFC53D","Honey highlight"]],
 principles:["Faces and hands in every layout — the brand is people","Illustration for what photography can't say kindly","Round corners, soft shadows, nothing shouts"],
 mood:"Family photojournalism, chai and mandazi mornings, community murals, craft markets, handwritten receipts",
 pack:"Tactile stocks, story-on-pack from real customers/farmers, resealable and reusable structures.",tags:["community","emotion","identity"],fits:["The Caregiver","The Everyman","The Innocent","The Lover"]},
{n:"Modern Heritage",vibe:"Serif confidence, archival textures, contemporary layouts. Old money aesthetics democratised.",
 logo:"Refined serif wordmark with one distinctive ligature or mark; a crest/stamp secondary for provenance moments.",
 type:"Display: 'Fraunces' (144pt cut) or 'Playfair Display'. Text: 'Source Serif' or 'Space Grotesk' for modern contrast.",
 colors:[["#1A2E22","Deep forest"],["#C9A227","Aged brass"],["#F2EEE2","Manuscript cream"],["#7A2E2E","Oxblood"],["#0D0E0A","Ink"]],
 principles:["Whitespace signals confidence — resist filling it","Textures from real archives (paper, stamps, ledgers), not filters","Premium is restraint plus one moment of indulgence per layout"],
 mood:"Archival Kenyan photography, safari-era typography reclaimed, coffee-estate ledgers, contemporary African luxury brands",
 pack:"Embossing/foil used sparingly on structural quality; provenance storytelling (origin, maker, batch) on-pack.",tags:["identity","craft","positioning"],fits:["The Ruler","The Sage","The Lover","The Explorer"]},
{n:"Joy Engine",vibe:"Colour-saturated, motion-first, meme-literate. Identity designed for the feed before the billboard.",
 logo:"Elastic logo system — a core mark with sanctioned variants (stretch, bounce, react) built for motion.",
 type:"Display: 'Clash Display' or 'Bricolage Grotesque'. Text: 'Inter'. Type behaves — bounces, stretches, reacts.",
 colors:[["#FF5C1F","Flame"],["#D7FF3E","Volt"],["#3E63FF","Electric blue"],["#FF3EA5","Pink"],["#0D0E0A","Anchor black"]],
 principles:["Design for motion first; the static version is the screenshot","The identity should be memeable without losing ownership","Sound identity (sonic logo, notification sound) from day one"],
 mood:"Gengetone visuals, animated sticker packs, TikTok transitions, arcade UI, Lagos/Nairobi new-wave design studios",
 pack:"AR-triggered packs, collectible series, packs that are props for content creation.",tags:["social","youth","always-on","identity"],fits:["The Jester","The Creator","The Magician","The Outlaw"]}];

/* ---------------- INFLUENCER TIERS (Kenya market rates) ---------------- */
const INF_TIERS=[
{n:"Nano",reach:"1K – 10K followers",cost:"Product/airtime – KES 10K per post",role:"Trust at street level: estate, campus and workplace credibility. The digital version of word-of-mouth.",impact:"Highest engagement rates (5–15%) and conversion trust; negligible reach individually — power is in volume (20–100 of them).",when:"Conversion, community seeding, geographic depth (counties, campuses, estates)."},
{n:"Micro",reach:"10K – 100K followers",cost:"KES 10K – 80K per post/deliverable",role:"Niche authority: the finance explainer, the food reviewer, the thrift plug. They translate the brand into their community's language.",impact:"The workhorse tier — best cost-per-engagement in the market; audiences trust their recommendations as peer advice.",when:"Always. This tier should anchor most rosters in this market."},
{n:"Mid-tier",reach:"100K – 500K followers",cost:"KES 80K – 300K per deliverable",role:"Format-makers and trend-setters: comedians, skit-makers, presenters. They give the campaign its cultural shape.",impact:"Real reach with retained authenticity; can launch a challenge or sound and make it feel organic.",when:"Launching participation mechanics, campaign moments, content series."},
{n:"Macro",reach:"500K – 2M followers",cost:"KES 300K – 1M+ per campaign",role:"Scale and legitimacy: the campaign's 'big moment' amplifiers. Signals the brand is a serious player.",impact:"Broad awareness fast; engagement quality drops and audiences assume payment — use for reach, not for trust.",when:"Awareness bursts, launch weeks, national moments. Never as the whole strategy."},
{n:"Celebrity",reach:"2M+ / household name",cost:"KES 1M – 10M+ per campaign",role:"Borrowed fame and PR gravity: musicians, athletes, screen stars. The press covers the signing itself.",impact:"Instant recognition and talkability; near-zero conversion trust unless the fit is genuine and the contract allows real integration.",when:"Only with genuine brand fit, multi-touch contracts (not one post), and when the budget survives losing 30% to one person."}];
const INF_PROFILES={
"Fintech / Banking":["Personal-finance educators & 'money talk' creators","Comedians who joke about broke life & hustle culture","Side-hustle & business-builder documentarians","Campus lifestyle creators (for youth products)"],
"Telco / Tech":["Tech reviewers & 'phone plug' creators","Gamers & esports streamers","Comedy skit-makers (network struggles are universal material)","Productivity & hustle creators"],
"FMCG / Food & Beverage":["Street-food reviewers & kibanda tour creators","Home cooking & recipe creators (vernacular strong)","Mum/family-life creators","Campus food-budget creators"],
"Alcohol":["Nightlife & events curators (18+ verified audiences)","Music artists & DJs","Grill/nyama choma lifestyle creators","Comedy creators with bar-culture material"],
"Fashion / Beauty":["Thrift-flip & mtumba styling creators","Hair & skincare educators","Street-style photographers","Fashion-week & event content creators"],
"Health / Pharma":["Doctor/pharmacist educators (credentialed)","Fitness & wellness coaches","Mum & family-health creators","Patient-story advocates (handled ethically)"],
"NGO / Public sector":["Community organisers & county-level voices","Vernacular radio personalities with social reach","Youth advocates & student leaders","Faith-community communicators"],
"Betting / Gaming":["Sports analysts & prediction content creators (18+)","Football fan-culture pages","Comedy creators with match-day material","Responsible-gaming voices (mandatory balance)"],
"Retail / E-commerce":["Haul & unboxing creators","Deal-hunter & budget-shopping accounts","Home & lifestyle creators","Small-business spotlighters"],
"Automotive / Mobility":["Car review & 'whip check' creators","Boda/matatu culture documentarians","Road-trip & travel creators","Mechanics & car-care educators"],
"Agriculture":["Farmer-creators documenting real yields","Agrovet & agronomy educators","County-level vernacular radio hosts","Farm-to-table food creators"],
"Education":["Study-tok & exam-prep creators","Career & scholarship guides","Teacher-creators","Student-life documentarians"],
"Media / Entertainment":["Music artists & producers","Skit-makers & comedians","Reaction & commentary creators","Event vloggers"],
"Real Estate":["Property tour creators","Diaspora investment guides","Construction & site-progress documentarians","Personal-finance educators"],
"Energy":["Home & DIY creators","Small-business owner documentarians","Rural-lifestyle creators","Tech/solar reviewers"],
"Other":["Niche community leaders relevant to the category","Comedy skit-makers (universal reach)","Vernacular content creators","Micro-experts with teaching formats"]};

/* territory & mechanic → inspiration tags */
const TERR_TAGS={"truth-telling":["truth","pr","voice","human-insight"],"cultural pride":["local-pride","africa","culture"],"utility":["utility","product-innovation","effectiveness"],"status":["positioning","science","social-tension","social-proof"],"enemy":["pr-stunt","challenger","symbol"],"everyday heroism":["specificity","emotion","film"],"demonstration":["proof","pr-stunt","trust"],"participation":["participation","ugc","social-challenge","community"]};
const ARC_TAGS={"social-challenge":["social-challenge","ugc","participation","tiktok"],"proof-stunt":["pr-stunt","proof","symbol"],"utility-platform":["utility","product-innovation","fintech"],"docu-series":["emotion","film","truth","human-insight"],"data-outdoor":["local-pride","specificity","data-outdoor"],"partnership-culture":["community","local-pride","influencer","culture"],"pr-provocation":["pr-stunt","pr","truth","challenger"],"gamified-promo":["promo","participation","effectiveness","trigger"],"vernacular-content":["voice","social","africa","wit","always-on"],"flagship-film":["film","craft","emotion","fame"],"radio-community":["community","africa","behaviour-change"],"product-innovation":["product-innovation","utility","packaging"]};
const INSIGHT_TAGS={"Human insight":["human-insight","science","emotion"],"Cultural insight":["africa","local-pride","culture"],"Category insight":["positioning","challenger","distinctive-assets"],"Brand insight":["distinctive-assets","identity","effectiveness"],"Behavioural insight":["science","behaviour-change","trigger"],"Emotional tension":["emotion","truth"],"Social tension":["social-tension","social-proof","science"],"Purchase trigger":["promo","effectiveness","trigger","science"]};

/* ---------------- ENGINE ---------------- */
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function seededRng(seed){let s=seed;return()=>{s=Math.imul(s^(s>>>15),s|1);s^=s+Math.imul(s^(s>>>7),s|61);return((s^(s>>>14))>>>0)/4294967296}}
const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));

function detectIndustry(text,explicit){
  if(explicit&&IND[explicit])return explicit;
  const t=text.toLowerCase();let best="Other",bestN=0;
  for(const[name,d]of Object.entries(IND)){let n=0;for(const k of d.k)if(t.includes(k))n++;if(n>bestN){bestN=n;best=name}}
  return best;
}
function detectObjective(text,explicit){
  if(explicit){for(const[k,o]of Object.entries(OBJ))if(o.label===explicit)return k}
  const t=text.toLowerCase();let best="Awareness",bestN=0;
  for(const[name,o]of Object.entries(OBJ)){let n=0;for(const k of o.k)if(t.includes(k))n++;if(n>bestN){bestN=n;best=name}}
  return best;
}
function detectedObjectives(text){
  const t=text.toLowerCase(),found=[];
  for(const[name,o]of Object.entries(OBJ)){for(const k of o.k)if(t.includes(k)){found.push(name);break}}
  return found;
}

function buildContext(inp){
  const text=inp.brief||"";
  const industry=detectIndustry(text,inp.industry==="Fintech / Banking"||IND[inp.industry]?inp.industry:mapIndustry(inp.industry));
  const objKey=detectObjective(text,inp.objective);
  const brand=inp.brand||inp.client||"the brand";
  const audLabel=inp.audience||guessAudience(text)||"the target audience";
  const words=text.trim()?text.trim().split(/\s+/).length:0;
  const M=(typeof matchMarket==="function")?matchMarket(inp.market,inp.region):null;
  const hookWords=(M&&M.profile==="kenya")?["Hustle","Mtaa","Sawa","Ground","Kesho","Bidii","Poa","Chapaa"]
    :["Proof","Switch","Real","Bold","Everyday","Prime","True","Front"];
  const rng=seededRng(hashStr(text+brand));
  return {
    ...inp, text, words, industry, industryShort:industry.split(" /")[0],
    ind:IND[industry], objKey, obj:OBJ[objKey], brand, M,
    brandShort:brand.split(/\s+/)[0].replace(/[^\w'-]/g,"")||"Brand",
    audLabel, audShort:audLabel.length>40?audLabel.slice(0,40)+"…":audLabel,
    market:inp.market||(M?M.name:"the market"),
    hookWord:hookWords[Math.floor(rng()*hookWords.length)],
    tensionShort:shortTension(IND[industry]),
    channelHint:inp.channels||"the channels where the audience already spends attention",
    rng
  };
}
function mapIndustry(v){return IND[v]?v:""}
function guessAudience(t){
  const m=t.match(/\b(target(?:ing)?|audience|aimed at|for)\s*[:\-]?\s*([^.\n]{5,80})/i);
  return m?m[2].trim().replace(/[,;]$/,""):null;
}
function shortTension(ind){
  const e=ind.emotional;const cut=e.split(",")[0].replace(/^I\s/i,"the feeling that I ");
  return cut.length>90?cut.slice(0,90)+"…":cut.toLowerCase().replace(/\.$/,"");
}

/* ---- brief quality score ---- */
function scoreQuality(ctx){
  const t=ctx.text.toLowerCase();
  const dims=[];
  const add=(name,score,note)=>dims.push({name,score:clamp(Math.round(score),0,100),note});
  // context & background
  add("Context given", ctx.words>=150?90:ctx.words>=80?70:ctx.words>=40?45:ctx.words>=15?25:5,
    ctx.words<40?"The brief is thin — real background is missing.":"Reasonable amount of background provided.");
  // objective clarity
  const objs=detectedObjectives(ctx.text);
  add("Objective clarity", (ctx.objective?70:objs.length===1?90:objs.length===0?20:45)-(objs.length>2?30:objs.length===2?10:0),
    objs.length>2?`${objs.length} different objectives detected — the brief is trying to do too much.`:objs.length===2?"Two objectives are competing — get them ranked.":objs.length===0&&!ctx.objective?"No clear objective is stated anywhere.":"Objective is identifiable.");
  // audience
  const audSpecific=/\b(\d{2}\s*[-–]\s*\d{2}|urban|rural|nairobi|mombasa|kisumu|gen ?z|millennial|mothers|fathers|students|sme|farmers|women|men|youth)\b/i.test(ctx.text)||!!ctx.audience;
  const audVague=/\b(everyone|everybody|all kenyans|mass market|general public)\b/i.test(t);
  add("Audience definition", audVague?15:audSpecific?75:30, audVague?"'Everyone' is not an audience.":audSpecific?"An audience is named — sharpen it with behaviour, not just demographics.":"Audience is undefined.");
  // budget
  add("Budget clarity", ctx.budget?85:/\b(kes|ksh|budget of|\$|usd)\s*[\d,]+/i.test(t)?80:/budget/i.test(t)?35:10,
    ctx.budget||/\b(kes|ksh)\s*[\d,]+/i.test(t)?"A budget signal exists — ideas can be sized honestly.":"No budget. Every idea is a guess until this is fixed.");
  // timeline
  add("Timeline clarity", ctx.deadline?85:/\b(deadline|by (january|february|march|april|may|june|july|august|september|october|november|december)|launch date|q[1-4]|\d{1,2}(st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec))/i.test(t)?75:15,
    ctx.deadline?"Deadline provided.":"No dates. Timelines discovered late are how weekends die.");
  // measurability
  add("Success defined", /\b(kpi|target|measure|success looks like|increase .* by|\d+\s*%|roi|conversion|sales target)\b/i.test(t)?80:15,
    /\bkpi|\d+\s*%/i.test(t)?"Some success metrics are present.":"No definition of success. You can't win a game with no score.");
  // deliverables
  add("Deliverables scoped", ctx.deliverables?80:/\b(tvc|radio|ooh|billboard|social media|deliverables|assets|key visual|activation|website|posters?)\b/i.test(t)?65:20,
    "Clear deliverables prevent the 'oh, we also expected…' conversation.");
  // single-mindedness
  const alsoCount=(t.match(/\b(also|additionally|as well as|plus)\b/g)||[]).length;
  add("Single-mindedness", alsoCount===0?85:alsoCount===1?65:alsoCount===2?45:20,
    alsoCount>=2?`${alsoCount} 'also's counted. Each one is a campaign hiding inside this one.`:"The ask is reasonably focused.");
  const total=Math.round(dims.reduce((s,d)=>s+d.score,0)/dims.length);
  const grade=total>=75?{label:"Strong brief",desc:"Rare. This client respects the process — repay them with ambition."}
    :total>=55?{label:"Workable brief",desc:"Good bones, missing pieces. One sharp conversation with the client fixes most of it."}
    :total>=35?{label:"Needs a call before work starts",desc:"Don't open a blank artboard yet. The gaps below will cost you three rounds of revisions if you skip the call."}
    :{label:"Send it back (politely)",desc:"This isn't a brief, it's a wish. Use the questions section below to run a re-briefing session — it will save weeks."};
  return {total,grade,dims};
}

/* ---- red flags ---- */
function findRedFlags(ctx){
  const flags=[];
  for(const[re,sev,title,why,fix]of RED_FLAGS){
    if(!sev)continue;
    if(re.test(ctx.text))flags.push({sev,title,why,fix});
  }
  // structural flags
  if(ctx.words>0&&ctx.words<30)flags.push({sev:"high",title:"Brief is under 30 words",why:"A one-line brief means the strategy work hasn't been done client-side — you'll be doing their job unpaid, then being judged on it.",fix:"Treat this as a briefing request, not a brief. Book a proper download session before quoting."});
  if(!ctx.budget&&!/\b(kes|ksh|\$|usd|budget)\b/i.test(ctx.text))flags.push({sev:"high",title:"No budget anywhere",why:"Ideas can't be scoped, media can't be planned, and 'too expensive' becomes the feedback for everything.",fix:"Ask for a range with the classic: 'Should we be thinking KES 1M or KES 10M? The ideas are different animals.'"});
  const objs=detectedObjectives(ctx.text);
  if(objs.length>=3)flags.push({sev:"med",title:`${objs.length} objectives in one brief (${objs.join(", ")})`,why:"Awareness + sales + repositioning is three campaigns and three budgets wearing one trench coat.",fix:"Get the client to rank them. Primary objective gets the idea; the rest get supporting messaging at most."});
  return flags.sort((a,b)=>({high:0,med:1,low:2}[a.sev]-{high:0,med:1,low:2}[b.sev]));
}

/* ---- unrealistic client warnings ---- */
function realismCheck(ctx){
  const warns=[];const t=ctx.text.toLowerCase();
  const budgetIdx={micro:0,small:1,medium:2,large:3,major:4}[ctx.budget];
  const delivCount=ctx.deliverables?ctx.deliverables.split(/[,;/&+]| and /).filter(x=>x.trim()).length
    :(t.match(/\b(tvc|radio|ooh|billboard|social|activation|website|app|influencer|pr|print|posters?)\b/g)||[]).length;
  if(budgetIdx!==undefined&&budgetIdx<=1&&/\btvc|television|tv commercial\b/i.test(t))
    warns.push({title:"TVC dreams on a social budget",detail:`The brief expects television-grade production on a ${(BUDGET_LABELS[ctx.budget]||"limited budget").toLowerCase()}. A decent TVC alone starts around KES 3–5M before any airtime.`,say:"Suggest: 'At this budget we can own digital and radio completely, or be invisible on TV. Which would you rather be?'"});
  if(budgetIdx!==undefined&&budgetIdx<=1&&delivCount>=4)
    warns.push({title:`${delivCount}+ deliverables, entry-level budget`,detail:"Spreading this budget across every channel guarantees everything is done at 40% quality. Nothing at 40% quality works.",say:"Suggest: pick the two channels where the audience actually decides, and go twice as hard there."});
  if(ctx.deadline){
    const days=Math.round((new Date(ctx.deadline)-new Date())/86400000);
    if(days>=0&&days<14)warns.push({title:`${days} days to deadline`,detail:"Strategy, creative development, client approvals, production and trafficking in under two weeks means skipping at least two of those. Usually strategy and craft — the two that matter.",say:"Suggest: a fast tactical response now + the real campaign four weeks later. Clients accept phased plans more readily than pushed deadlines."});
    else if(days<0)warns.push({title:"Deadline is already in the past",detail:"The stated deadline has passed. Either the brief is stale or the timeline was aspirational fiction.",say:"Confirm the real date before anything else."});
  }
  if(/viral/i.test(t)&&(budgetIdx===undefined||budgetIdx<=1))
    warns.push({title:"Viral expectations, invisible seeding budget",detail:"Organic virality without paid seeding is a lottery ticket presented as a media plan. Even 'organic' hits are usually seeded hard in week one.",say:"Suggest: define an earned-media target (shares, UGC, PR pickups) and allocate at least 20% of budget to seeding."});
  if(/award|cannes/i.test(t)&&/\b(safe|proven|like last year|don'?t rock|conservative)\b/i.test(t))
    warns.push({title:"Wants awards AND safety",detail:"The brief asks for award-winning work and signals risk-aversion in the same breath. Juries reward exactly what nervous clients cut.",say:"Show the safe/brave/award ladder in this report and make them choose with their eyes open."});
  if(/\b(all kenyans|everyone|mass market|whole country)\b/i.test(t)&&budgetIdx!==undefined&&budgetIdx<=2)
    warns.push({title:"National reach, regional budget",detail:`True national coverage in ${ctx.market} (broadcast + OOH + activation beyond the capital) starts well above this budget range.`,say:"Suggest: dominate one region or one audience completely, prove it works, then scale with the results as ammunition."});
  return warns;
}

/* ---- missing info + questions ---- */
function missingInfo(ctx){
  const t=ctx.text.toLowerCase();const miss=[];
  const has=(re)=>re.test(t);
  if(!ctx.budget&&!has(/\b(kes|ksh|\$|usd)\s*[\d,]+|budget of/))miss.push("Budget range — the single most idea-shaping fact a brief can contain");
  if(!ctx.deadline&&!has(/deadline|launch date|q[1-4]\b/))miss.push("Timeline — campaign live date, approval gates, and any immovable events");
  if(!has(/kpi|success|target|measure|\d+\s*%/))miss.push("Definition of success — what number moves, by how much, measured how");
  if(!ctx.audience&&!has(/audience|target/))miss.push("A real audience definition — behaviour and moment, not just age brackets");
  if(!has(/competitor|versus|vs\.|rival|market share|category/))miss.push("Competitive context — who is winning the audience right now and with what");
  if(!has(/insight|research|data|survey|focus group|study/))miss.push("Any existing research or data — even messy sales data beats guessing");
  if(!has(/previous|last (campaign|year)|before|historically/))miss.push("What was done before and what happened — past failures are free strategy");
  if(!has(/mandat|must include|regulat|legal|guideline|logo/))miss.push("Mandatories and constraints — legal, brand rules, things the CEO's spouse hates");
  if(!has(/why now|timing|season|occasion|moment/))miss.push("Why now — what makes this the moment, or is it just budget-cycle timing?");
  if(!has(/approv|decision|sign[- ]?off|stakeholder/))miss.push("Who approves the work — the number of hidden approvers predicts the number of revision rounds");
  return miss;
}
function clientQuestions(ctx){
  const qs=[];const t=ctx.text.toLowerCase();
  qs.push(`If this campaign works perfectly, what specifically is different for ${ctx.client||"your business"} in 12 months — and what number proves it?`);
  qs.push("Rank these if you can only have one: more people knowing you, more people buying, or people thinking differently about you?");
  if(!ctx.budget)qs.push("Are we designing for a KES 1M reality or a KES 10M reality? The ideas are completely different animals.");
  qs.push(`Who is the ONE person this must work on? Describe their Tuesday evening, not their age bracket.`);
  qs.push(`What has ${ctx.brand} tried before for this, and what honestly happened?`);
  qs.push("Who else approves this work, and have they seen this brief?");
  if(/everyone|all kenyans|mass market/i.test(t))qs.push("When you say 'everyone' — whose behaviour change would actually pay for this campaign? Let's aim there and let others overhear.");
  qs.push(`What is the one thing we are NOT allowed to do or say? (Better to hit that wall now than in round three.)`);
  qs.push(`What do your best customers say about ${ctx.brand} in their own words? Any call-centre logs, reviews, or WhatsApp screenshots are gold.`);
  if(ctx.objKey==="Repositioning")qs.push("Which specific belief are we replacing, and what evidence do we have that the new belief is even available to us?");
  if(ctx.objKey==="Launch")qs.push("What's the honest reason someone should switch from what they use today — and is the product genuinely ready for the scrutiny a launch invites?");
  qs.push("If a competitor ran the exact campaign you're imagining, would it worry you? (If not, why would it work for you?)");
  return qs.slice(0,10);
}

/* ---- insights ---- */
function buildInsights(ctx){
  const ind=ctx.ind;
  return [
    {type:"Human insight",txt:ind.human,use:"This is the emotional floor of the campaign — every execution should be checkable against it."},
    {type:"Cultural insight",txt:ind.cultural,use:`Ground executions in ${ctx.market}'s actual rituals and rhythms — this is what makes the work feel local instead of translated.`},
    {type:"Category insight",txt:ind.category,use:"This is the gap. Whatever the category refuses to say or do is your cheapest route to distinctiveness."},
    {type:"Brand insight",txt:`${cap(ctx.brand)} wins the moment it stops behaving like the category. Its permission space: be the first in ${ctx.industryShort.toLowerCase()} to act on the tension above rather than advertise around it.`,use:"Use as the filter for tone and behaviour: would the category-leader do this? If yes, don't."},
    {type:"Behavioural insight",txt:ind.behavioural,use:"Design the journey around what people actually do, not the funnel diagram in the deck."},
    {type:"Emotional tension",txt:`“${ind.emotional}”`,use:"Put this sentence on the wall. Ideas that resolve this tension will feel necessary; ideas that ignore it will feel like ads."},
    {type:"Social tension",txt:ind.social,use:"The social layer explains why rational messaging has failed. Give the audience social cover, or social bragging rights."},
    {type:"Purchase trigger",txt:ind.trigger,use:"Time media and retail pressure to these windows — timing beats targeting on a limited budget."}
  ];
}

/* ---- ideas + scoring ---- */
function buildIdeas(ctx){
  const rng=seededRng(hashStr(ctx.text+"ideas"+ctx.brand));
  // pick 10 of 12 mechanics, deterministic
  const order=[...MECHANICS].sort((a,b)=>hashStr(a.arc+ctx.brand)%97-hashStr(b.arc+ctx.brand)%97);
  const chosen=order.slice(0,10);
  return chosen.map((m,idx)=>{
    const jitter=k=>clamp(Math.round(m.base[k]+ (rng()*2-1)*1.2 + fitBonus(m,ctx,k)),1,10);
    const scores={orig:jitter("orig"),cult:jitter("cult"),simp:jitter("simp"),craft:jitter("craft"),eff:jitter("eff"),emo:jitter("emo"),pr:jitter("pr"),feas:jitter("feas")};
    const award=Math.round(Object.values(scores).reduce((a,b)=>a+b,0)/8*10)/10;
    const idea={
      n:idx+1, arc:m.arc, title:m.title(ctx), one:m.one(ctx), mech:m.mech(ctx), vis:m.vis,
      copy:m.copy(ctx), act:m.act(ctx), soc:m.soc, exp:m.exp(ctx), why:m.why,
      diff:m.diff, budget:m.budget, scores, award
    };
    idea.blob=[idea.title,idea.one,idea.mech,idea.vis,idea.copy,idea.act,idea.soc,idea.exp].join(" ");
    idea.afri=AFRI_CHECKS.filter(c=>c.test(idea));
    idea.afriScore=Math.round(idea.afri.length/AFRI_CHECKS.length*10);
    return idea;
  }).sort((a,b)=>b.award-a.award).map((i,x)=>({...i,n:x+1}));
}
function fitBonus(m,ctx,k){
  let b=0;
  const t=ctx.text.toLowerCase();
  if(k==="eff"&&ctx.objKey==="Sales"&&["gamified-promo","utility-platform","product-innovation"].includes(m.arc))b+=1.2;
  if(k==="eff"&&ctx.objKey==="Awareness"&&["proof-stunt","pr-provocation","data-outdoor","flagship-film"].includes(m.arc))b+=1;
  if(k==="emo"&&ctx.objKey==="Repositioning"&&["docu-series","flagship-film","product-innovation"].includes(m.arc))b+=1;
  if(k==="cult"&&/kenya|nairobi|africa/i.test(ctx.market+t)&&["vernacular-content","data-outdoor","partnership-culture","radio-community"].includes(m.arc))b+=0.8;
  if(k==="feas"&&["micro","small"].includes(ctx.budget)&&m.budget==="High")b-=2.5;
  if(k==="feas"&&["large","major"].includes(ctx.budget)&&m.budget==="High")b+=1;
  if(k==="eff"&&ctx.objKey==="Engagement"&&["social-challenge","vernacular-content"].includes(m.arc))b+=1.2;
  if(k==="eff"&&ctx.objKey==="Behaviour change"&&["radio-community","status".includes(m.arc)?m.arc:"","docu-series"].includes(m.arc))b+=1;
  return b;
}
function pickBest3(ideas,ctx){
  const w=i=>i.scores.eff*1.3+i.scores.feas*1.1+i.award+i.afriScore*0.4;
  return [...ideas].sort((a,b)=>w(b)-w(a)).slice(0,3);
}
function pickSBA(ideas){
  const safe=[...ideas].sort((a,b)=>(b.scores.feas+b.scores.simp+b.scores.eff)-(a.scores.feas+a.scores.simp+a.scores.eff))[0];
  const brave=[...ideas].filter(i=>i!==safe).sort((a,b)=>(b.scores.orig+b.scores.pr+b.scores.cult)-(a.scores.orig+a.scores.pr+a.scores.cult))[0];
  const award=[...ideas].filter(i=>i!==safe&&i!==brave).sort((a,b)=>b.award-a.award)[0];
  return {safe,brave,award};
}

/* ---- budgets ---- */
function budgetEstimate(ctx,best){
  const isBig=["large","major"].includes(ctx.budget);
  const bands=(ctx.M&&ctx.M.bands)||{low:"KES 300K – 1.5M",mid:"KES 2M – 8M",high:"KES 12M – 40M+"};
  return {
    low:{range:bands.low,what:"Creator-led social + vernacular radio + one guerrilla street moment. No original film shoots — phone-craft elevated by sharp writing and design. Wins on wit, not scale.",team:"1 strategist (part-time), 1 creative team, 1 community manager, 2–3 mid-tier creators, radio producer"},
    mid:{range:bands.mid,what:"The recommended zone for the top ideas here: one hero content piece (doc-short or stunt), full social engine, vernacular radio layer, targeted OOH in 5–10 sites, one activation weekend.",team:"Strategist, CD + creative team, producer, director + small crew, community manager, PR support, media buyer"},
    high:{range:bands.high,what:"Flagship film with top-tier director, national OOH + radio + TV cutdowns, multi-town activation tour, creator ecosystem, and a PR programme. Only justified if the client's distribution can convert national attention.",team:"Full agency team + film production company + experiential agency + PR firm + media agency"},
    timeline:[["Week 1–2","Strategy lock, client alignment on ONE objective, creative development"],["Week 3–4","Client approvals, pre-production, channel/creator contracting"],["Week 5–7","Production: shoots, builds, content batching, trafficking"],["Week 8","Launch window + live optimisation"],["Week 9–12","Sustain phase: community management, phase-two content, reporting"]],
    hidden:["Usage/licensing renewals for music, talent and creator content (the classic year-two ambush)","Content moderation & community management labour — always underestimated for participation ideas","Contingency for weather/permits on any outdoor activation (budget 10%)","Translation/adaptation costs if the campaign travels beyond "+ctx.market,"Prize fulfilment logistics + verification staffing for promo mechanics","Client-requested revision rounds beyond scope — fix the round count in the contract","Media VAT and platform fees often quoted exclusive of tax"],
    note:isBig?"The stated budget can fund the premium route — but spend the delta on media weight and craft, not on more deliverables.":ctx.budget?`Stated budget (${(BUDGET_LABELS[ctx.budget]||ctx.budget).toLowerCase()}) maps to the ${["micro","small"].includes(ctx.budget)?"low":ctx.budget==="medium"?"mid":"mid-to-premium"} route. Design for that reality from day one.`:"No budget was given, so all three routes are shown. Do not present ideas until a range is agreed — see red flags."
  };
}

/* ---- team needed ---- */
function teamNeeded(best){
  const roles=new Set(["Brand strategist (owns the argument)","Creative director (owns the standard)"]);
  best.forEach(i=>(TEAM_BY_ARC[i.arc]||[]).forEach(r=>roles.add(r)));
  const arr=[...roles];
  return {
    core:arr.slice(0,10),
    extra:arr.slice(10),
    shape:`For the recommended top three ideas, this is a ${arr.length<=8?"lean squad — a senior freelance cluster or boutique agency can deliver it":arr.length<=12?"mid-size team — boutique agency with 2–3 specialist partners (production, PR/experiential)":"full-service assembly — lead agency plus specialist partners; appoint one producer as single point of accountability"}.`,
    warning:"Hire for cultural fluency first, portfolio polish second. One writer who actually lives in the audience's world outperforms three who visit it for research."
  };
}

/* ---- CD notes ---- */
function cdNotes(ctx,q,flags,warns){
  const p=[];
  if(q.total<35)p.push(`Let's be honest: this isn't a brief yet, it's a symptom. The client knows something is wrong with the ${ctx.industryShort.toLowerCase()} numbers and has translated that anxiety into a document. Your first deliverable isn't an idea — it's the re-brief. Run the questions in section 7 as a working session and charge for it.`);
  else if(q.total<55)p.push(`This brief is doing what most briefs do: describing what the client wants to say instead of what the audience needs to feel. The raw material is here — a real business problem is visible between the lines — but if you start ideating tonight you'll be decorating a vague thought. One good client call turns this from a 5/10 brief into an 8/10 brief. Make the call.`);
  else p.push(`Credit where due: this is a better brief than most that cross the desk. The client has done real thinking, which means they'll recognise real thinking when you bring it back. Don't reward a clear brief with safe work — clear briefs are exactly when you should push hardest, because the ambition has somewhere to stand.`);
  if(flags.some(f=>f.sev==="high"))p.push(`The red flags above aren't pedantry — each one is a specific, predictable way this project dies in round three. The '${flags.find(f=>f.sev==="high").title}' issue alone has killed more good work than any bad idea ever has. Handle it before concepting, in writing.`);
  p.push(`The creative opportunity, plainly: ${ctx.ind.category.split(".")[0].toLowerCase()}. That gap is open right now and it won't stay open. The first brand in this category to act on the real tension — “${ctx.ind.emotional}” — takes ground the others will spend years renting back.`);
  if(warns.length)p.push(`On expectations: the client is currently writing cheques the budget can't cash (see section 5). Don't absorb that gap silently — it becomes your fault at review time. Reset it in the chemistry meeting, with options, so the client chooses the trade-off instead of discovering it.`);
  p.push(`Last note: the ideas in this report are scaffolding, not scripture. The scores tell you where the leverage is; your job is the leap the framework can't make. Take the territory that scares the client slightly, and craft it until it can't be argued with.`);
  return p;
}

/* ---- deck ---- */
function deckSummary(ctx,ins,best,q){
  const hero=best[0];
  return [
    {s:"01 · Problem",b:"The real problem",p:`${ctx.ind.category.split(".")[0]}. For ${ctx.brand}, that shows up as: ${OBJ[ctx.objKey].commsJob}.`},
    {s:"02 · Insight",b:"What we found",p:ins[0].txt},
    {s:"03 · Strategy",b:"The single-minded strategy",p:`Stop advertising at ${ctx.audLabel}; resolve the tension — “${ctx.ind.emotional}” — in public, and let the audience carry the story.`},
    {s:"04 · Big idea",b:hero.title,p:hero.one},
    {s:"05 · Why now",b:"The window",p:`${ctx.ind.trigger} The cultural moment and the category's silence make this a first-mover play — the gap closes the moment a competitor reads the same signals.`},
    {s:"06 · Why this brand",b:`Why ${ctx.brand} can own it`,p:`Because it aligns with what the audience already suspects about the category and only a challenger act can prove. Brands earn the right to this territory by acting on it first, not by claiming it loudest.`},
    {s:"07 · Execution route",b:"How it rolls out",p:`${hero.mech} Supported by: ${best[1]?best[1].title:""} and ${best[2]?best[2].title:""} as the sustain layer.`},
    {s:"08 · Expected impact",b:"What success looks like",p:`Primary: ${OBJ[ctx.objKey].kpi}. Secondary: earned reach and UGC volume as trust indicators. Brief quality at intake was ${q.total}/100 — lock KPIs with the client using section 6 before committing numbers.`}
  ];
}

/* ---- solution router ---- */
function recommendSolutions(ctx){
  const t=ctx.text.toLowerCase();
  const scored=SOLUTIONS.map(s=>{
    let sc=s.base(ctx);
    s.k.forEach(k=>{if(t.includes(k))sc+=14});
    return {name:s.name,score:clamp(Math.round(sc),0,96),why:s.why(ctx),del:s.del};
  }).sort((a,b)=>b.score-a.score);
  const top=scored.slice(0,5);
  const campaignIsTop=top[0].name==="Campaign Development";
  return {all:scored,top,verdict:campaignIsTop
    ?"The diagnosis supports a campaign — but note the supporting disciplines below; a campaign on a weak brand foundation is renting attention the brand can't keep."
    :`Careful: this brief arrived asking for advertising, but the strongest solution signal is ${top[0].name}. A campaign can follow — leading with one would be treating the symptom.`};
}

/* ---- branding opportunities ---- */
function pickArchetypes(ctx){
  const scored=ARCHETYPES.map(a=>{
    let s=hashStr(a.n+ctx.brand)%10;
    if(a.ind.includes(ctx.industry))s+=30;
    if(a.fit.includes(ctx.objKey))s+=20;
    if(ctx.tone){
      if(/Bold/.test(ctx.tone)&&["The Outlaw","The Hero"].includes(a.n))s+=15;
      if(/Witty/.test(ctx.tone)&&["The Jester","The Outlaw"].includes(a.n))s+=15;
      if(/Warm/.test(ctx.tone)&&["The Caregiver","The Everyman","The Innocent"].includes(a.n))s+=15;
      if(/Premium/.test(ctx.tone)&&["The Ruler","The Lover","The Magician"].includes(a.n))s+=15;
      if(/Youthful/.test(ctx.tone)&&["The Jester","The Creator","The Outlaw"].includes(a.n))s+=15;
      if(/Serious/.test(ctx.tone)&&["The Sage","The Ruler","The Caregiver"].includes(a.n))s+=15;
    }
    return{a,s};
  }).sort((x,y)=>y.s-x.s);
  return {primary:scored[0].a,secondary:scored[1].a};
}
function brandOpportunities(ctx){
  const arch=pickArchetypes(ctx);
  const positioning=[
    {n:"The Honest One",s:`For ${ctx.audLabel}, ${ctx.brand} is the ${ctx.industryShort.toLowerCase()} brand that tells the truth the category won't — because trust, not noise, is what this market actually pays for.`,fit:"Strongest when the product can survive scrutiny. Highest PR upside."},
    {n:"The Local Champion",s:`${cap(ctx.brand)} is built for how life is actually lived in ${ctx.market} — not adapted for it. The brand that makes 'made for here' a premium, not an excuse.`,fit:"Strongest against multinational competitors running global templates."},
    {n:"The Useful One",s:`${cap(ctx.brand)} wins by doing, not saying: the brand that removes the audience's most annoying weekly friction and lets gratitude do the marketing.`,fit:"Strongest with limited media budgets; utility compounds where ads evaporate."},
    {n:"The Status Unlock",s:`${cap(ctx.brand)} turns a behaviour people quietly hide into one they proudly perform — selling social confidence, with the product as the ticket.`,fit:`Strongest because the real barrier is social: ${ctx.ind.social.split(".")[0].toLowerCase()}.`},
    {n:"The Entertainer",s:`${cap(ctx.brand)} earns its place in the feed by being genuinely worth following — the category's only brand people would miss if it went quiet.`,fit:"Strongest for engagement/awareness goals with an always-on content commitment."}
  ].filter((_,i)=>[0,1,2,3,4].includes(i)).slice(0,4);
  const values=["Truth over polish — say it straight or don't say it","Local fluency — built from this culture, not translated into it","Usefulness — every touchpoint must give before it asks","Craft — mass-market never means low standard","Respect — the audience is smart, stretched, and always right about their own lives"];
  return {
    positioning,arch,
    personality:arch.primary.traits,
    promise:`${cap(ctx.brand)} promise: ${ctx.objKey==="Launch"?"the honest new option that respects your money and your intelligence":ctx.objKey==="Repositioning"?"not what you remember — and ready to prove it":"the "+ctx.industryShort.toLowerCase()+" brand that treats you like an insider, not a target"}.`,
    values,
    voice:{principles:[`${arch.primary.voice} — but never at the audience's expense`,"Writes like a sharp friend, not a corporation: short sentences, real words, local references that land","Never uses category clichés ('quality', 'affordable', 'world-class') — show, don't claim","Can switch registers: playful in the feed, plain in the T&Cs, warm in service moments"],
      do:`"Fuliza-level honesty. Bank-level security." / "Made for the 28th of the month, not just the 1st."`,
      dont:`"Your trusted partner for innovative solutions." / "Quality you can trust at affordable prices."`},
    pillars:[
      {p:"Proof",m:"What we do, demonstrated — receipts, numbers, real customers",proof:"Testimonials, live demos, transparent pricing content"},
      {p:"Belonging",m:`A brand of ${ctx.market}, for the way ${ctx.market} actually lives`,proof:"Local craft, vernacular fluency, community presence"},
      {p:"Progress",m:"Every interaction moves your life forward, visibly",proof:"Utility features, education content, customer milestone stories"},
      {p:"Wit",m:"We take your money seriously, not ourselves",proof:"Voice in the feed, cultural moments, self-aware category humour"}],
    taglines:[
      {t:"Truth angle",lines:[`${ctx.brandShort}. No stories.`,`Everything the ${ctx.industryShort.toLowerCase()} ads don't say.`]},
      {t:"Local pride angle",lines:[`Built kwa ground.`,`${ctx.market} tested. ${ctx.market} approved.`]},
      {t:"Progress angle",lines:[`Kesho starts here.`,`Small moves. Big life.`]},
      {t:"Status angle",lines:[`Walk in like you own it.`,`For people going somewhere.`]},
      {t:"Utility angle",lines:[`It just works. Ask anyone.`,`Less drama. More ${ctx.industryShort.toLowerCase().includes("fintech")?"money":"life"}.`]}],
    refs:refsFor(["voice","positioning","challenger","distinctive-assets"],3,ctx.brand)
  };
}

/* ---- identity recommendations ---- */
function identityRecs(ctx,arch){
  const scored=ID_ROUTES.map(r=>{
    let s=hashStr(r.n+ctx.brand)%10;
    if(r.fits.includes(arch.primary.n))s+=30;
    if(r.fits.includes(arch.secondary.n))s+=15;
    if(ctx.tone&&/Premium/.test(ctx.tone)&&r.n==="Modern Heritage")s+=15;
    if(ctx.tone&&/Youthful|Bold/.test(ctx.tone)&&["Street Premium","Joy Engine"].includes(r.n))s+=12;
    return{r,s};
  }).sort((a,b)=>b.s-a.s).slice(0,3).map(x=>({...x.r,refs:refsFor(x.r.tags.concat("identity","rebrand"),3,x.r.n)}));
  return {routes:scored,
    note:`Routes are ranked for a ${arch.primary.n.replace("The ","")}-led brand${ctx.tone?` with a ${ctx.tone.toLowerCase()} tone`:""}. Pick ONE and commit — identity systems fail from blending, and per Romaniuk's distinctive-assets research, consistency beats freshness.`,
    refs:refsFor(["identity","rebrand","distinctive-assets"],3,ctx.brand)};
}

/* ---- packaging ---- */
function packagingAnalysis(ctx){
  const relevant=["FMCG / Food & Beverage","Alcohol","Fashion / Beauty","Agriculture","Health / Pharma","Retail / E-commerce"].includes(ctx.industry)||/pack|bottle|sachet|label|carton|wrapper|jar|tin\b/i.test(ctx.text);
  if(!relevant)return{relevant:false,note:`No physical packaging signals in this brief (${ctx.industryShort}). If a physical product exists anyway, rerun with packaging mentioned — otherwise the 'pack' here is the app icon, the storefront, the profile grid: the first three seconds of every touchpoint. Audit those with the same shelf logic.`};
  return {relevant:true,
    shelf:[`Duka reality check: most units are seen through a wire cage, behind a counter, at arm's length, in bad light. The pack must win at 3 metres and 3 seconds — test designs at thumbnail size, because that IS shelf size here.`,`Colour blocking beats detail: own ONE colour in the category the way Safaricom owns green. Audit competitor shelves in ${ctx.market} first (photograph 10 dukas/supermarkets).`,`The counter ask: customers often say the brand name aloud to the shopkeeper — the name on pack must be readable, pronounceable, and unmistakable when spoken.`],
    triggers:[`Price-point psychology: KES 10/20/50 units move; awkward price points stall at the counter. Structure sizes around real coin/note denominations and daily cashflow.`,`Trust marks matter disproportionately (KEBS mark, expiry visibility, seal integrity) — counterfeit anxiety is a live purchase barrier in ${ctx.industryShort.toLowerCase()}.`,`The 'guest test': would someone proudly serve/show this pack to a visitor? Social presentability drives the step-up purchase.`],
    innovation:["Sachet-to-status ladder: design the small size with as much pride as the flagship — it's most people's entry point and the brand's first impression","On-pack utility: airtime codes, recipes, storage tips, or a WhatsApp line printed where the eyes go","Pack-as-media: series/collectible backs, local artist editions, vernacular one-liners that get packs photographed"],
    sustainable:["Refill/return systems fit existing behaviour (soda bottle deposits trained the market for decades) — a deposit mechanic can be a loyalty mechanic","Second-life design: packs that become useful containers get kept, and kept packs are permanent brand media in the home","Avoid greenwashing claims; show the loop (where it goes, who collects, what it becomes) or say nothing"],
    structural:["A grip/pour/reseal improvement people can feel in the first use — structural memory beats graphic memory","Tamper-evidence made theatrical: the opening ritual as a trust moment","A shape ownable in silhouette (the bottle you can recognise by shadow) — the hardest asset to copy"],
    refs:refsFor(["packaging","structural","distinctive-assets"],4,ctx.brand)};
}

/* ---- UX / digital product recommendations ---- */
function uxRecs(ctx){
  const strong=/website|landing page|app\b|apps\b|application|ux|user experience|onboarding|sign[- ]?up|checkout|e-?commerce|digital product|platform|portal|dashboard|download/i.test(ctx.text)
    ||["Fintech / Banking","Telco / Tech","Retail / E-commerce","Betting / Gaming"].includes(ctx.industry);
  const conv=ctx.objKey==="Sales"||ctx.objKey==="Recruitment";
  if(!strong&&!conv)return{relevant:false,note:`No digital-destination signals in this brief. The moment the work drives to a website, app or sign-up flow, the destination becomes part of the campaign — rerun with it mentioned, or audit it before media money moves.`};
  return {relevant:true,
    principle:`Every unit of media spend ends at a screen. If the ${conv?"conversion flow":"destination"} leaks, the campaign pays for the leak — fix the destination before scaling the traffic.`,
    audit:[`First-load reality: test on a mid-range Android over mobile data — that is the median device in ${ctx.market}. Over 3 seconds to interactive and the media budget is buying bounces.`,
      `Data-cost respect: page weight is a price the user pays. Compress everything, lazy-load below the fold, and offer a lite path for the campaign landing.`,
      `One page, one job: the campaign landing page should have a single action matched to the ad's promise — every extra choice on it taxes conversion.`,
      `Continuity check: the ad's words, colours and offer must be the first thing seen after the tap. Any smell of a bait-and-switch resets trust to zero.`],
    conversion:[`Kill the form fields: every field is a toll gate. Ask only what the transaction needs; progressive-profile the rest later.`,
      `Local payment rails first: ${ctx.M&&ctx.M.pay?ctx.M.pay:"the market's dominant mobile payment"} should be the default visible option, not a buried alternative.`,
      `Proof at the point of doubt: put the trust marks (real numbers, testimonials, guarantees) beside the button, not on an About page.`,
      `Recover the abandoners: an exit path to WhatsApp/SMS keeps the lead when the flow loses them — a human catch-net under the funnel.`],
    onboarding:[`First-session win: design the first 60 seconds to deliver one real moment of value before any permission asks or profile building.`,
      `Vernacular microcopy: error states and buttons in the audience's actual language beat corporate English everywhere trust is thin.`,
      `Offline grace: assume interrupted connections — save state, queue actions, never punish a dropped session with a blank form.`],
    measure:["Instrument the funnel before launch (view → click → land → act) so the post-campaign review argues with data, not opinions","Set a destination conversion baseline now — the campaign's real KPI is the delta, not the traffic","Session replays on the campaign path for week one: watch ten real sessions and you'll find the leak faster than any dashboard"],
    refs:refsFor(["utility","product-innovation","effectiveness","fintech"],3,ctx.brand+"ux")};
}

/* ---- social media strategy ---- */
function socialStrategy(ctx){
  const mix=ctx.objKey==="Sales"?[25,25,20,20,10]:ctx.objKey==="Engagement"?[30,10,15,30,15]:[30,20,15,20,15];
  const pillars=[
    {p:"Entertain",mix:mix[0],d:`Vernacular comedy and observational content about ${ctx.tensionShort} — the reason to follow that has nothing to do with buying`},
    {p:"Prove",mix:mix[1],d:"Receipts content: real customers, real numbers, demos, transparent answers to sceptical comments"},
    {p:"Teach",mix:mix[2],d:`Genuinely useful know-how the audience saves and shares — the ${ctx.industryShort.toLowerCase()} knowledge they can't get from ads`},
    {p:"Involve",mix:mix[3],d:"Prompts, challenges, polls, duets — content designed to be answered, not admired"},
    {p:"Belong",mix:mix[4],d:`Community rituals and inside jokes — content that makes followers feel like members of something from ${ctx.market}`}];
  return {pillars,
    community:["A named WhatsApp community with real utility (deals, first access, direct answers) — WhatsApp is where belonging actually lives in this market","Monthly member ritual (challenge, meetup, giveaway draw) so membership has a heartbeat","Ambassador micro-program: the 20 most active members get titles, early access, and real influence on decisions","Reply culture: commit to answering comments in-voice within hours — in this market the comment section IS the brand experience"],
    formats:["Talking-head 'real talk' (creator-style, not studio)","Skit universe with recurring characters","Street interviews (vox pops) around the core tension","Screenshot-bait: carousels/lists people save and forward","Live sessions: Q&A, draws, behind-the-scenes","Duet/stitch-able prompt content","WhatsApp Status-native cutdowns (under 30s, subtitle-first)"],
    alwaysOn:[`Own one weekly moment (e.g. 'Sonko Friday' or end-month content) synced to the audience's cashflow calendar — ${ctx.ind.trigger.split(",")[0].toLowerCase()}`,"React fast to 2–3 cultural moments per month with pre-agreed guardrails (speed needs permission structures, not luck)","A running series format that can produce 50+ episodes without fatigue"],
    campaigns:["A participation challenge with instant M-Pesa micro-rewards (see idea list above)","A 'comment section takeover' moment: the brand answers every single question for 24 hours, filmed","A creator-collab series where the audience votes on outcomes"],
    platforms:[
      {pl:"TikTok",role:"Discovery + fame engine",note:"Entertainment-first; brand as character not advertiser; sounds and formats over polish; post 4–7×/week"},
      {pl:"WhatsApp",role:"Community + conversion",note:"Status content, community groups, catalogue + payment closes sales; the most under-strategised channel in the market"},
      {pl:"Instagram",role:"Curation + credibility",note:"The brand's shop window: grid as portfolio, Stories for daily life, Reels cross-posted from TikTok winners"},
      {pl:"X (Twitter)",role:"Voice + PR",note:"Where brand wit earns screenshots and press pickup; engage commentary culture carefully but bravely"},
      {pl:"YouTube",role:"Depth + search",note:"Long-form proof: documentaries, how-tos, series archive; YouTube is also the market's second search engine"},
      {pl:"Vernacular radio (honorary social)",role:"Reach + trust beyond the timeline",note:"Call-in culture is the original comment section — pair every social moment with a radio echo"}],
    refs:refsFor(["social","always-on","community","voice","tiktok"],3,ctx.brand)};
}

/* ---- influencer strategy ---- */
function influencerStrategy(ctx){
  const profiles=INF_PROFILES[ctx.industry]||INF_PROFILES.Other;
  const budgetIdx={micro:0,small:1,medium:2,large:3,major:4}[ctx.budget]??2;
  const mixes=[
    {mix:"80% nano + 20% micro",note:"At this budget, buy trust in volume: 30–50 nano seeds + 3–5 micro anchors. No macro — one macro post would consume everything and convert nothing."},
    {mix:"50% micro + 30% nano + 20% mid-tier",note:"Micro anchors the roster; one or two mid-tier creators give the campaign a face; nano volume creates the 'everywhere' effect."},
    {mix:"40% micro + 30% mid-tier + 20% nano + 10% macro",note:"Full pyramid: mid-tier makes the format famous, micro localises it, nano converts it, one macro moment legitimises it."},
    {mix:"35% mid-tier + 25% micro + 20% macro + 10% nano + 10% celebrity option",note:"Scale tier unlocked — but keep the pyramid shape; budgets this size die when they become one celebrity plus leftovers."},
    {mix:"Balanced pyramid + celebrity ambassador",note:"A genuine multi-year ambassador (not a one-post rental) plus the full pyramid; negotiate integration rights, not just posts."}][budgetIdx];
  return {tiers:INF_TIERS.map((t,i)=>({...t,cost:(ctx.M&&ctx.M.infCosts&&ctx.M.infCosts[i])||t.cost})),profiles,mixRec:mixes,
    rules:["Brief creators on the tension and the format — never hand them a script; their fluency is what you're paying for","Pay on time and publicly credit — creator community WhatsApp groups decide which brands are 'good to work with'","Contract for usage windows and exclusivity explicitly; the year-two usage ambush is the classic budget hole","Vet 90 days of past content + comment quality (bought followers show in comment-to-like ratios)","Measure per-tier: nano/micro on conversion codes, mid on participation, macro on reach & search lift"],
    refs:refsFor(["influencer","micro","ugc","community"],3,ctx.brand)};
}

/* ---- creative opportunity audit ---- */
function opportunityAudit(ctx){
  const t=(ctx.text+" "+ctx.channels).toLowerCase();
  const chan=[["WhatsApp (Status, communities, catalogue)","the highest-intimacy channel in the market and the least strategised — most brands have zero WhatsApp plan"],["Vernacular radio","still the trust and reach king beyond urban timelines; call-in formats are free focus groups"],["Duka/agent network as media","the shopkeeper's recommendation is the last ad before purchase; trade kits and counter scripts are media buys"],["Matatu/boda ecosystem","moving OOH plus a cultural endorsement system; sacco partnerships beat billboard rates"],["Campus ecosystems","ambassador programs, events and student media — cheap, dense, trend-originating"],["SMS/USSD","unfashionable and unignorable: 98% open rates for service-value messages"],["Community events (church, chama, sports leagues)","where trust decisions are actually socialised"],["YouTube search","the market's second search engine; how-to content compounds for years"]].filter(c=>!t.includes(c[0].split(" ")[0].toLowerCase())).slice(0,5);
  return {
    missed:[`The brief optimises for ${ctx.objKey==="Sales"?"immediate conversion but ignores the memory-building that makes future conversion cheaper (Binet & Field: ~60/40 brand/activation is the profit-maximising split)":"visibility but never states what the audience should DO differently — attention without a behaviour ask is expensive applause"}`,`Nobody owns the post-purchase moment: the unboxing/first-use/first-win experience is the cheapest loyalty media available and it's unbriefed`,`The client's own staff${ctx.industry==="Retail / E-commerce"||ctx.industry==="FMCG / Food & Beverage"?" and trade partners":""} are an unbriefed media channel with more credibility than any ad`],
    channels:chan,
    audiences:[["The gatekeepers","parents, spouses, chamas and bosses who approve or veto the purchase — often the real decision-makers wearing someone else's demographic"],["The trade","duka owners, agents, stockists: they recommend 50 times a day; nobody markets to them as an audience"],["The diaspora","sends money home and sets aspirations; high-value, emotionally engaged, digitally reachable, almost always ignored"],["Lapsed users","cheaper to reactivate than strangers are to convert — but the brief only chases new"]],
    partnerships:[`A trusted utility partner (${ctx.industry==="Fintech / Banking"?"supermarket chains, matatu saccos, school-fees ecosystems":ctx.industry==="FMCG / Food & Beverage"?"food delivery apps, kibanda associations, cooking-gas brands":"a brand your audience already trusts weekly"}) to borrow daily relevance`,"A culture partner (music label, comedy collective, sports club) for credibility the brand can't manufacture","An institutional partner (county programs, associations) for reach + legitimacy in behaviour-linked categories","A 'strange bedfellow' partner from an adjacent category to split media costs against a shared audience"],
    product:["A payday-calendar pricing ritual (offers that acknowledge how the month actually feels)","An entry-size or starter tier engineered as the trial vehicle, not a margin apology","A referral unit: make sharing the product literally part of the product","A 'receipts' feature: let customers see/show proof of value (savings, usage, wins) — shareable by design"],
    community:["A named members' community with real privileges — belonging is the retention strategy this market responds to","Recognition economy: monthly spotlights of real customers doing real things (people stay where they're seen)","A skills give-back program (workshops, mentorship) converting brand budget into community capital and PR"],
    refs:refsFor(["community","utility","effectiveness","product-innovation"],3,ctx.brand)};
}

/* ---- CD challenge function ---- */
function cdChallenge(ctx,ideas,sols,quality){
  const t=ctx.text.toLowerCase();
  const assumptions=[];
  assumptions.push({a:`Assumption: "${ctx.obj.label.split(" —")[0]} is the problem."`,c:`Is it? ${ctx.objKey==="Awareness"?"Awareness without meaning is expensive fame. If people know the brand but don't buy, the problem is meaning or availability — more awareness just makes the indifference better-informed.":ctx.objKey==="Sales"?"If sales are down, check price, distribution and product experience before blaming communication. Advertising can't out-shout a broken funnel.":ctx.objKey==="Launch"?"Most launches fail from indistinctiveness, not invisibility. Does this product have a reason to exist that a competitor can't photocopy by Q3?":"Verify with data before accepting the brief's framing — clients diagnose symptoms, agencies must diagnose causes."}`});
  if(sols.top[0].name!=="Campaign Development")assumptions.push({a:`Assumption: "This needs a campaign."`,c:`The diagnosis says ${sols.top[0].name} first. Selling the client a campaign they asked for instead of the solution they need is how agencies win projects and lose clients.`});
  if(/youth|gen ?z|young/i.test(t))assumptions.push({a:`Assumption: "Youth is the audience."`,c:"Youth is a birth decade, not a motivation. Which youth? The campus hustler, the boda rider, the intern? Their Tuesdays have nothing in common. Pick one and let the rest overhear."});
  assumptions.push({a:`Assumption: "The audience cares about the category."`,c:`They don't. ${cap(ctx.ind.emotional.split(",")[0].toLowerCase())} is what they care about. The work must enter through their agenda, not the brand's.`});
  const weakWords=["innovative","quality","affordable","unique","world-class","cutting edge","cutting-edge","best in class","state of the art","trusted partner","solutions","synergy","seamless","revolutionary"].filter(w=>t.includes(w));
  const generic=ideas.filter(i=>i.scores.orig<=5).map(i=>i.title);
  return {assumptions,
    weakWords:weakWords.length?{found:weakWords,note:`These words appear in the brief and mean nothing to a human being. Each one is a placeholder where a specific, provable claim should be. Homework: replace every one with a fact ('innovative' → what exactly is new? 'quality' → measured how? 'affordable' → versus what?).`}:null,
    generic:generic.length?{list:generic,note:"These scored lowest on originality — as written, they'd work for any brand in the category. The fix isn't discarding them; it's forcing each through the question: what's the version of this only "+ctx.brand+" could do? If no answer exists, discard."}:null,
    stronger:[`Fuse the sharpest territory with the bravest mechanic: take the top territory's core thought and execute it through the highest-PR idea's mechanic — territories give meaning, mechanics give momentum; most work fails by having only one.`,`Push the winning idea one step past comfortable: whatever the client approves easily, ask what the version is that would make the competitor's CMO swear in a meeting. Present both — the approved version improves just by standing next to it.`,`Interrogate the product before the poster: the single strongest move available is usually a product act (pricing ritual, pack change, feature fix) that the campaign then announces. Ads about nothing new are wallpaper; ads about a real change are news.`],
    tradeoffs:[["Cost of failure","Low — worst case is indifference","Medium — mixed reactions for 48 hours","High — public flop possible if craft slips"],["Cost of success","Also low — works, forgotten by June","Fame + market share movement","Category leadership + talent magnet + metal"],["Client courage needed","One approval meeting","A CMO who holds their nerve","A CEO-level sponsor"],["Timeline","Fastest","Standard","Longest — craft can't be rushed"],["When it's right","Trust not yet built; cashflow campaign","Brand needs fame more than reassurance","Real problem + real budget + real ambition"]],
    verdict:quality.total>=60?"This brief has enough foundation to justify the brave route. Don't waste a good brief on safe work.":"Fix the foundation first (see quality score), then push brave. Brave work on a vague strategy is just noise with confidence."};
}

/* ---- agency team plan ---- */
function teamPlan(ctx,sols,best){
  const topNames=sols.top.map(s=>s.name);
  const has=n=>topNames.some(x=>x.includes(n));
  const roles=[
    ["Creative Director","ess","Owns the standard and kills the generic. On this brief specifically: guarding the sharp edge of the chosen territory through client rounds."],
    ["Strategist","ess",`Owns the argument: converts this analysis into a single-minded proposition and defends it with evidence. The brief's quality score (${"gaps"}) makes this role non-negotiable.`],
    ["Copywriter","ess","The voice engine — vernacular fluency required. In this market, writing IS the brand experience from pack to comment section."],
    ["Designer","ess",has("Identity")||has("Rebrand")||has("Packaging")?"Identity-system capable, not just layout: this brief has identity/packaging workstreams where distinctive assets get built or lost.":"Builds the visual system and keeps every asset recognisably one brand."],
    ["Account Manager","ess","Owns the client relationship and the scope line. Given the flags in this brief, also owns getting the missing information and approvals mapped before work starts."],
    ["Social Media Manager","rec","Runs pillars, calendar and platform playbooks — the always-on layer that makes campaign spikes compound instead of evaporate."],
    ["Community Manager","rec","The daily human in the comments and WhatsApp groups. Response speed and voice consistency are brand experience here, not admin."],
    ["Influencer Lead","rec","Builds and manages the creator pyramid: vetting, contracts, briefs, payments. Ad-hoc creator buying wastes 30–50% of influencer spend."],
    ["Motion Designer","rec","Feed-native motion and template systems — the difference between content that looks like the platform and content that looks like an ad."],
    ["Photographer","rec","Real people, real places, flash-lit honesty — the visual proof layer this strategy leans on. Stock photography would undermine the entire positioning."],
    ["Videographer","rec","Vertical-first shooter/editor for the content engine; documentary instincts over commercial gloss."],
    ["Experiential Lead","ph2",has("Experiential")||best.some(i=>["proof-stunt","partnership-culture"].includes(i.arc))?"The recommended ideas include physical moments — this role turns them from renders into permits, builds and safety plans.":"Phase two: when activation moments enter the plan."],
    ["PR Lead","ph2",best.some(i=>["pr-provocation","proof-stunt"].includes(i.arc))?"The top ideas are engineered for earned media — without a PR lead placing and protecting the story, the earned multiplier never happens.":"Phase two: earns the media multiplier once the campaign moment is chosen."]
  ];
  return {roles,note:`Priorities are derived from the recommended solutions (${topNames.slice(0,3).join(", ")}) and the top ideas' mechanics. 'Essential' = the work fails without them. 'Recommended' = the work underperforms without them. 'Phase 2' = hire when that workstream activates.`};
}

/* ---- master ---- */
function analyse(inputs){
  const ctx=buildContext(inputs);
  const quality=scoreQuality(ctx);
  ctx.quality=quality.total;
  const flags=findRedFlags(ctx);
  const warns=realismCheck(ctx);
  const insights=buildInsights(ctx).map(i=>({...i,ref:refsFor(INSIGHT_TAGS[i.type]||[],1,ctx.brand+i.type)[0]||null,
    conf:({"Human insight":78,"Cultural insight":ctx.M&&ctx.M.profile!=="developed"?84:80,"Category insight":72,"Brand insight":64,"Behavioural insight":80,"Emotional tension":74,"Social tension":76,"Purchase trigger":82})[i.type]||70}));
  const terrs=TERRITORIES.slice(0,5).map((t,i)=>({n:i+1,name:t.name,style:t.style,core:t.core(ctx),why:t.why,rel:t.rel(ctx),dir:t.dir(ctx),risk:t.risk,refs:refsFor(TERR_TAGS[t.style]||[],3,ctx.brand+t.name)}));
  const ideas=buildIdeas(ctx).map(i=>({...i,refs:refsFor(ARC_TAGS[i.arc]||[],3,ctx.brand+i.arc)}));
  const best3=pickBest3(ideas,ctx);
  const sba=pickSBA(ideas);
  const budget=budgetEstimate(ctx,best3);
  const team=teamNeeded(best3);
  const miss=missingInfo(ctx);
  const qs=clientQuestions(ctx);
  const notes=cdNotes(ctx,quality,flags,warns);
  const deck=deckSummary(ctx,insights,best3,quality);
  const snapshot=buildSnapshot(ctx);
  const realAsk=buildRealAsk(ctx,quality);
  const bizProblem=buildBizProblem(ctx);
  const commsProblem=buildCommsProblem(ctx);
  const audience=buildAudience(ctx);
  const afriOverall=Math.round(ideas.reduce((s,i)=>s+i.afriScore,0)/ideas.length*10)/10;
  /* Creative Intelligence OS modules */
  const solutions=recommendSolutions(ctx);
  const brandOps=brandOpportunities(ctx);
  const identity=identityRecs(ctx,brandOps.arch);
  const packaging=packagingAnalysis(ctx);
  const ux=uxRecs(ctx);
  const social=socialStrategy(ctx);
  const influencers=influencerStrategy(ctx);
  const audit=opportunityAudit(ctx);
  const challenge=cdChallenge(ctx,ideas,solutions,quality);
  const agencyTeam=teamPlan(ctx,solutions,best3);
  const contextIntel=buildContextIntel(ctx);
  /* Knowledge & Framework Engine: ground major recommendations in named
     strategic principles + an honest confidence read (High/Med/Low with
     why, assumptions, missing info, suggested research). Offline. */
  if(typeof Frameworks!=="undefined"){
    terrs.forEach(t=>{t.principle=Frameworks.forTerritory(t,ctx);t.confidence=Frameworks.confidence("territory",ctx,quality,t.n===1?4:0);});
    ideas.slice(0,5).forEach(i=>{i.principle=Frameworks.forIdea(i,ctx);i.confidence=Frameworks.confidence("idea",ctx,quality,Math.round((i.scores.feas-5)*1.5));});
    solutions.principle=Frameworks.forDiagnosis(solutions,ctx);
    solutions.confidence=Frameworks.confidence("diagnosis",ctx,quality,6);
  }
  const presentPrep=buildPresentPrep(ctx,{quality,solutions,terrs,ideas,best3,flags,sba});
  const result={ctx,quality,flags,warns,insights,terrs,ideas,best3,sba,budget,team,miss,qs,notes,deck,snapshot,realAsk,bizProblem,commsProblem,audience,afriOverall,contextIntel,presentPrep,
    solutions,brandOps,identity,packaging,ux,social,influencers,audit,challenge,agencyTeam};
  /* Localise every string for the selected market (no-op for Kenya pack) */
  const localized=(typeof deepLocalize==="function"&&ctx.M)?deepLocalize(result,ctx.M):result;
  /* Layered market intelligence + evidence (attached post-localisation: research strings stay verbatim) */
  if(typeof deepInsights==="function"){
    localized.deep=deepInsights(ctx.M);
    localized.evidence=buildEvidence(localized.deep,
      refsFor(["effectiveness","science"],2,"ev").concat(localized.terrs[0].refs||[],localized.ideas[0].refs||[]));
  }
  /* Creative Reference & Inspiration Engine — references, opportunity gap, learning */
  if(typeof buildInspoEngine==="function")
    localized.inspo=buildInspoEngine(localized);
  /* Role Intelligence — the analysis read through the user's professional lens */
  if(typeof buildRoleGuide==="function"&&inputs.role)
    localized.roleGuide=buildRoleGuide(inputs.role,inputs.roleCustom||"",localized);
  return localized;
}
function buildSnapshot(ctx){
  const objs=detectedObjectives(ctx.text);
  return {
    client:ctx.client||"Not stated", brand:ctx.brand, industry:ctx.industry+(ctx.industry!=="Other"&&!IND[ctx.industryRaw||""]?" (auto-detected)":""),
    market:ctx.market, objective:ctx.obj.label+(ctx.objective?"":" (auto-detected)"),
    audience:ctx.audLabel, budget:BUDGET_LABELS[ctx.budget]||ctx.budget||"Not provided", deadline:ctx.deadline||"Not provided",
    deliverables:ctx.deliverables||"Not specified", tone:ctx.tone||"Open", channels:ctx.channels||"Not specified",
    length:`${ctx.words} words`,
    plain:`In plain language: ${ctx.client||"the client"} wants ${ctx.brand} to ${objDesc(ctx.objKey)} among ${ctx.audLabel} in ${ctx.market}${ctx.deadline?`, live by ${ctx.deadline}`:""}${ctx.budget?`, with roughly ${ctx.budget} to spend`:", with no budget stated"}. ${objs.length>=2?`The brief actually contains ${objs.length} different objectives (${objs.join(", ").toLowerCase()}), which will need ranking before work starts.`:"The core ask is reasonably singular, which is a good sign."}`
  };
}
function objDesc(k){return{Launch:"successfully launch and drive first trial",Awareness:"become genuinely known and remembered",Sales:"convert attention into measurable sales",Repositioning:"change a specific belief people hold about it",Engagement:"build an active, participating community",Retention:"keep and deepen its existing customers",["Behaviour change"]:"shift a real-world behaviour, not just opinions","Recruitment":"acquire new users/members at an acceptable cost"}[k]||"grow"}
function buildRealAsk(ctx,q){
  const lines=[];
  lines.push(`On paper, this is a ${ctx.obj.label.toLowerCase()} brief. Underneath, the client is asking for something more basic: proof that marketing spend can move a business number they're being held accountable for. Read the brief as an anxiety document — ${ctx.obj.commsJob}.`);
  lines.push(`What they'll actually judge the work on (whether they say so or not): does it make ${ctx.brand} look like a leader internally, does it give the marketing team a win to report upward, and does it feel 'big' relative to the money spent. Design the presentation to answer all three, not just the stated objective.`);
  if(q.total<50)lines.push(`Because the brief is underspecified, there is an unspoken invitation here: the client wants the agency to define the problem for them. That's a burden — and an opening. The agency that brings back a sharper problem than the client gave usually wins the relationship, not just the project.`);
  return lines;
}
function buildBizProblem(ctx){
  return [
    {k:"Business problem",v:`${cap(ctx.ind.category.split(".")[0])}. ${ctx.brand} is competing in a category where differentiation has collapsed into price and promotion — the business problem is margin-eroding sameness, expressed as ${ctx.objKey==="Sales"?"flat or declining conversion":ctx.objKey==="Launch"?"the high failure base-rate of launches nobody asked for":ctx.objKey==="Repositioning"?"a perception debt the balance sheet is now paying for":"attention that no longer converts to preference"}.`},
    {k:"Brand problem",v:`${cap(ctx.brand)} most likely suffers from low distinctiveness rather than low awareness — people may know the name without knowing (or feeling) a single specific thing about it. Familiarity without meaning is the most expensive kind of fame.`},
    {k:"Behavioural problem",v:ctx.ind.behavioural},
    {k:"Cultural problem",v:ctx.ind.cultural},
    {k:"Reputation risk",v:ctx.ind.caution||`No acute reputational constraint detected, but in ${ctx.market} every brand is one tone-deaf post away from a quote-tweet trial. Build cultural review into the approval chain.`}
  ];
}
function buildCommsProblem(ctx){
  return [
    {k:"What they think",v:`“${ctx.industryShort} brands all say the same thing — I've stopped listening.” The audience has category-level ad blindness; messages are processed as noise before content is even read.`},
    {k:"What they feel",v:`“${ctx.ind.emotional}” — the emotional tension the category refuses to acknowledge, which is precisely why acknowledging it cuts through.`},
    {k:"What they believe",v:ctx.ind.social},
    {k:"What they ignore",v:`Rational feature claims, stock-photo aspiration, and anything that smells like a translated global campaign. Also: any brand that arrives in their feeds without bringing entertainment, utility or money.`},
    {k:"What they misunderstand",v:`Likely: what ${ctx.brand} actually does differently, if anything. Confusion is expensive — audiences resolve it by defaulting to the market leader or the cheapest option.`},
    {k:"What they resist",v:`Being marketed AT. ${ctx.audLabel} reward brands that participate in their world (with jokes, tools, money, or respect) and punish brands that just interrupt it. The communication problem is an admission problem: earning the right to be in the feed at all.`}
  ];
}
function buildAudience(ctx){
  const a=ctx.audLabel, M=ctx.M||{}, mv=(f,d)=>M[f]||d;
  const media=mv("media","a mobile-first, digitally-led media diet — set the mix against this market, not a template");
  const behaviour=mv("behaviour","value-conscious, socially-influenced decision-making");
  const platforms=mv("platforms","the specific platforms this audience already lives in");
  return [
    {k:"Demographics",v:`${a}. ${ctx.audience?"As stated by the client — verify against actual buyer data, since stated and actual audiences diverge more often than not.":"Not defined by the client; this is a working assumption that MUST be validated (see questions section)."} Media reality in ${ctx.market}: ${media}`},
    {k:"Psychographics",v:`${behaviour} Read ${a} through that market lens, not a global persona template — here identity is built in public and category choices are social signals as much as functional ones.`},
    {k:"Tensions",v:`${ctx.ind.emotional} In ${ctx.market}, that tension is sharpened by local reality more than global persona decks admit.`},
    {k:"Desires",v:`Visible progress. Respect without having to over-explain. Wins worth sharing. Brands that treat ${a} as insiders, not targets.`},
    {k:"Fears",v:`Public embarrassment (financial or social), being scammed, being left behind by peers, and wasting scarce money on the wrong choice.`},
    {k:"Cultural behaviour",v:ctx.ind.cultural},
    {k:"Digital behaviour",v:`Where attention actually lives in ${ctx.market}: ${platforms}. ${media}`},
    {k:"Purchase behaviour",v:`${ctx.ind.behavioural} ${ctx.ind.trigger}`}
  ];
}
/* ---- Context Intelligence: the six reads that run BEFORE any recommendation.
   Synthesises the market pack (M.*) + industry knowledge + the user's actual
   inputs so two different briefs produce genuinely different context, not a
   template. Attached inside the result object so deepLocalize() localises the
   Kenya-authored industry strings for the selected market; the M.* strings are
   already market-correct and pass through untouched. ---- */
function buildContextIntel(ctx){
  const M=ctx.M||{}, ind=ctx.ind||{}, mv=(f,d)=>M[f]||d;
  const mkt=ctx.market, brand=ctx.brand, aud=ctx.audLabel, indShort=ctx.industryShort;
  const budgetRaw=(typeof BUDGET_LABELS!=="undefined"&&BUDGET_LABELS[ctx.budget])||ctx.budget||"";
  const budgetLabel=(budgetRaw&&!/not specified/i.test(budgetRaw))?budgetRaw:"";
  const role=ctx.role||ctx.roleCustom||"";
  const proj=ctx.prodType||ctx.projectType||ctx.type||"";
  const deliv=ctx.deliverables||"";
  const obj=(ctx.obj&&ctx.obj.label)||"grow the brand";
  const summary=`This is ${budgetLabel?("a "+budgetLabel.toLowerCase()):"an unbudgeted"} ${indShort} ${obj.toLowerCase()} brief for ${ctx.audShort} in ${mkt}${role?(", read through a "+role+" lens"):""}. Everything below is built on that exact combination — not a template. Six context reads come first, before a single recommendation.`;
  const lenses=[
    {k:"1 · Local & media context",v:`In ${mkt}, attention does not work the way a global plan assumes. ${mv("media","Media is mobile-first; set the mix against this market, not a template.")} Platform reality: ${mv("platforms","the specific channels this audience already lives in")}. Any plan for ${brand} has to start from this, not from a New York media deck.`},
    {k:"2 · Cultural context",v:`${mv("behaviour","Decisions here are value-conscious and socially influenced.")} Against that, the ${indShort} category carries its own cultural charge: ${ind.cultural||"category norms this audience reads in seconds."} Tone that actually lands in ${mkt}: ${mv("tone","earn the right to be in the feed before you sell anything.")}`},
    {k:"3 · Category & competitive landscape",v:`${ind.category||"The category has collapsed into sameness — everyone says the same thing, the same way."} That sameness is ${brand}'s opening: in ${mkt}, the brand that breaks the category's default look and language takes disproportionate attention. The differentiation is available precisely because competitors keep refusing to take it.`},
    {k:"4 · Audience behaviour",v:`${aud}. Behaviourally: ${ind.behavioural||"they decide fast, on trust and social proof more than on advertising."} What actually moves them: ${ind.trigger||"timing and social context beat targeting."} They reward brands that bring entertainment, utility or money — and punish pure interruption.`},
    {k:"5 · Project constraints — the real box",v:`Objective: ${obj}. Budget: ${budgetLabel||"not stated — the single biggest unknown, and it silently decides which ideas below are actually real"}. ${mv("budgetNote","Size production honestly against local rates.")} Deliverables: ${deliv||"not scoped yet"}. Timeline: ${ctx.deadline||"open"}.${role?(" Read through a "+role+" lens."):""}${proj&&!/^not a/i.test(proj)?(" Project type: "+proj+"."):""} These constraints — not taste — decide what is executable.`},
    {k:"6 · Regulatory & risk",v:`${mv("regulatory","Check category-specific advertising rules before creative locks.")} Creative risks specific to ${mkt}: ${mv("risks","tone-deafness to local reality; slow cultural response reads as being out of touch.")}${ind.caution?(" Category caution: "+ind.caution):""}`}
  ];
  return {summary,lenses};
}
/* ---- Presentation Prep & Strategic Defense: help the user walk into the
   room and defend this work — to a CD, to a client, against objections.
   Everything is assembled from THIS brief's diagnosis, flags, market risks
   and top recommendations, so two projects never get the same prep. ---- */
function buildPresentPrep(ctx,A){
  const M=ctx.M||{},lead=A.terrs[0],idea=(A.best3&&A.best3[0])||A.ideas[0];
  const budgetKnown=!!ctx.budget;
  const cd=[
    `Open with the diagnosis, not the work: "${A.solutions.verdict.split(".")[0]}." A CD hears a hundred executions a week — a sharper reading of the problem is rarer and buys the work a fair hearing.`,
    `Then the territory: ${lead.name} — ${lead.core} Present it as the strategic spine, and ${idea.title} as one proof it can produce famous work, not as the only answer.`,
    `Pre-empt the craft question: name the reference bar (${(idea.refs&&idea.refs[0]&&idea.refs[0].t)||"the category's awarded precedent"}) and say plainly what this would need to hit it.`
  ];
  const client=[
    `Lead with the business problem in their words: ${A.bizProblem&&A.bizProblem[0]?A.bizProblem[0].v.split(".")[0]+".":"the number they are accountable for."} Then position the work as the mechanism, not the deliverable.`,
    `Sequence the money honestly: ${budgetKnown?`within the stated ${ (typeof BUDGET_LABELS!=="undefined"&&BUDGET_LABELS[ctx.budget]||ctx.budget).toLowerCase() }, show what is core vs. scalable`:"budget is unstated — present a low/mid/premium route and make them choose consciously"}. Clients reject surprises, not numbers.`,
    `Close on risk symmetry: the cost of this idea failing vs. the daily cost of invisibility in ${ctx.market}. Safe work has a price too — it's just paid invisibly.`
  ];
  const objections=[];
  objections.push({o:`"Why ${lead.name.toLowerCase()} and not something safer?"`,
    r:`Because the category's safe route is already owned by everyone in it. ${lead.rel}`,
    ev:lead.principle?`${lead.principle.name} — ${lead.principle.school}`:"category-convention analysis in the Opportunity Gap section"});
  if(!budgetKnown)objections.push({o:`"What does this cost?"`,
    r:"Presented as three honest routes rather than one number — the low route proves the idea, the premium route buys fame. The budget section sizes each against real "+(M.cur||"local")+" rates.",
    ev:M.budgetNote||"market budget bands in the Budget section"});
  if(A.solutions.top[0].name!=="Campaign Development")objections.push({o:`"We asked for a campaign — why are you showing ${A.solutions.top[0].name.toLowerCase()} first?"`,
    r:`The signals in the brief score ${A.solutions.top[0].name} at ${A.solutions.top[0].score}. A campaign on that unfixed foundation rents attention the brand can't keep — this sequence protects the campaign investment.`,
    ev:"Solution Diagnosis scores + the diagnosis-first discipline (Rumelt school)"});
  if(A.flags&&A.flags[0])objections.push({o:`"Isn't the timeline/ask fine as briefed?"`,
    r:`${A.flags[0].why} ${A.flags[0].fix}`,ev:"Red Flag Detector — raised now so it isn't discovered in production"});
  if(M.risks)objections.push({o:`"What could go wrong culturally in ${ctx.market}?"`,
    r:`Named upfront: ${M.risks} The idea is built to pass that filter, and cultural review sits in the approval chain.`,
    ev:(M.name||ctx.market)+" market pack — creative risks"});
  if(ctx.ind&&ctx.ind.caution)objections.push({o:`"Are we compliant?"`,r:ctx.ind.caution,ev:"category regulatory note + "+(M.regulatory||"local ad codes")});
  const whyStronger=[
    `Versus the safe alternative${A.sba&&A.sba.safe?` (${A.sba.safe.title})`:""}: the safe route optimises for approval, this route optimises for memory — and in ${ctx.market}, ${(M.tone||"work that earns attention").split(".")[0].toLowerCase()}.`,
    `Versus doing nothing: the audience read (${ctx.tensionShort||"the core tension"}) doesn't pause while the brand deliberates; competitors inherit it by default.`
  ];
  const evidence=[];
  (lead.refs||[]).slice(0,2).forEach(r=>evidence.push(`${r.t} — ${r.b} (${r.y})`));
  (idea.refs||[]).slice(0,1).forEach(r=>evidence.push(`${r.t} — ${r.b} (${r.y})`));
  if(M.behaviour)evidence.push(`${ctx.market} consumer behaviour (market pack, research-sourced)`);
  return {cd,client,objections,whyStronger,evidence,
    confidence:(typeof Frameworks!=="undefined")?Frameworks.confidence("recommendation",ctx,A.quality,2):null};
}
