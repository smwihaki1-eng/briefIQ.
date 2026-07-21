/* ============================================================
   BriefIQ — Knowledge & Framework Engine (offline, deterministic)
   Grounds every major recommendation in established strategy,
   advertising, branding, behavioural-science and creativity
   PRINCIPLES — paraphrased in our own words and attributed to the
   school of thinking (never quoted, never reproduced).
   Also provides the honest CONFIDENCE model: High/Medium/Low with
   why, assumptions, missing info and suggested research.
   ============================================================ */
const Frameworks=(function(){
"use strict";

/* Each principle: match() runs against a text blob (territory core /
   idea mechanics) + ctx, so different projects surface different thinking. */
const PRINCIPLES=[
 {id:"distinctive-assets",name:"Distinctiveness beats differentiation",school:"Ehrenberg-Bass / 'How Brands Grow' school (Sharp)",
  m:/badge|identity|iconic|logo|asset|colour|recogni|fame|famous|visib/i,
  why:c=>`Buyers mostly choose from what comes to mind first; unmistakable, ownable brand assets grow ${c.brand} faster than claims of superiority the audience never asked to referee.`},
 {id:"mental-availability",name:"Mental availability & category entry points",school:"Ehrenberg-Bass institute thinking",
  m:/moment|occasion|payday|season|timing|ritual|weekly|entry point|when /i,
  why:c=>`Growth comes from being thought of in more buying situations; tying ${c.brand} to real ${c.market} moments (${(c.ind&&c.ind.trigger||"payday, festive peaks").split(",")[0].toLowerCase()}) builds the memory links that trigger purchase.`},
 {id:"emotion-longterm",name:"Emotion builds brands, rationality activates",school:"Binet & Field, IPA effectiveness databank",
  m:/feel|emotion|pride|shame|joy|love|fear|story|film|anthem/i,
  why:()=>`Long-term brand growth is driven by broad emotional campaigns, with rational messaging for short-term activation; leading with feeling is the evidence-backed order, not the indulgent one.`},
 {id:"salience-share",name:"Share of voice → share of market",school:"IPA / Binet & Field effectiveness work",
  m:/awareness|fame|launch|be known|attention|noise|cut through/i,
  why:c=>`Brands that out-communicate their market share tend to grow; for a ${c.objKey==="Launch"?"launch":"challenger"} the excess-share-of-voice rule argues for concentrated bursts over thin always-on.`},
 {id:"tension-insight",name:"Insight = unresolved human tension",school:"Account-planning tradition (Steel, 'Truth, Lies & Advertising' school)",
  m:/tension|truth|refuse|unsaid|taboo|admit|honest|contradiction/i,
  why:c=>`Work built on a real, uncomfortable audience tension (${c.tensionShort||"the gap between aspiration and reality"}) earns attention that category clichés cannot buy.`},
 {id:"single-minded",name:"Single-minded proposition",school:"Classic creative-brief discipline (Ogilvy school)",
  m:/one |single|focus|simpl|only /i,
  why:()=>`A message that tries to say three things says nothing; ruthless single-mindedness is what lets outdoor be read at 60km/h and an idea survive a WhatsApp retelling.`},
 {id:"social-proof",name:"Social proof & visible behaviour",school:"Cialdini's influence research; behavioural science canon",
  m:/community|neighbour|peer|social proof|everyone|public|leaderboard|share|referral/i,
  why:c=>`People copy what similar people visibly do; making adoption of ${c.brand} publicly observable in ${c.market} converts customers into the medium.`},
 {id:"loss-aversion",name:"Loss framing outweighs gain framing",school:"Kahneman & Tversky, prospect-theory tradition",
  m:/miss|lose|risk|protect|insur|safe|deadline|last chance|fomo/i,
  why:()=>`Losses loom roughly twice as large as gains; framing the cost of inaction is measurably stronger than promising an equivalent benefit — used honestly, it sharpens urgency.`},
 {id:"system1",name:"Design for System 1, defend with System 2",school:"Kahneman's dual-process model",
  m:/instant|glance|feel|intuiti|recogni|simple|fluent/i,
  why:()=>`Most brand decisions are fast, associative and effortless; the work must win in a half-second glance, with rational support available only when the slower mind asks.`},
 {id:"friction-nudge",name:"Remove friction before adding persuasion",school:"Thaler & Sunstein's choice-architecture thinking",
  m:/friction|easy|default|one[- ]tap|ussd|form|signup|step|barrier/i,
  why:c=>`A removed step outperforms an added argument; in ${c.market}, meeting the audience on rails they already trust (${c.M&&c.M.pay||"existing payment habits"}) is choice architecture, not compromise.`},
 {id:"category-convention",name:"Zag against category codes",school:"Challenger-brand thinking (Neumeier's 'Zag'; 'Eat Big Fish' tradition)",
  m:/category|everyone (says|shows)|cliché|same|convention|refuse|opposite|different/i,
  why:c=>`When every ${c.industryShort} brand sounds identical, the cheapest media is deviance: breaking one visible category convention buys attention competitors must pay cash for.`},
 {id:"blue-ocean",name:"Compete where nobody is",school:"Blue Ocean strategy tradition (Kim & Mauborgne)",
  m:/white space|unclaimed|nobody|new occasion|create.*market|uncontested/i,
  why:()=>`Instead of out-shouting rivals on contested ground, claim a buyer need the category ignores — the opportunity-gap analysis exists precisely to find that water.`},
 {id:"good-strategy",name:"Diagnosis → guiding policy → coherent action",school:"Rumelt's 'Good Strategy Bad Strategy' discipline",
  m:/diagnos|problem|root cause|real issue|first fix|foundation/i,
  why:()=>`Strategy is not goals or slogans; it is an honest diagnosis, a chosen approach, and actions that reinforce each other — which is why BriefIQ diagnoses before prescribing.`},
 {id:"where-to-play",name:"Where to play / how to win",school:"Lafley & Martin's strategic-choice cascade",
  m:/segment|audience|pick|choose|focus on|niche|one city|start with/i,
  why:c=>`Choosing ${c.audShort} in ${c.market} and refusing everyone else is not shrinking ambition — explicit where-to-play choices are what make winning definable at all.`},
 {id:"participation",name:"Ideas people can join beat ideas people watch",school:"Modern participation planning (Contagious/WARC case canon)",
  m:/challenge|duet|remix|user|ugc|join|participat|vote|co-create|tiktok/i,
  why:c=>`Attention is rented; participation is owned. A mechanic ${c.audShort} can perform, remix or profit from turns media spend into cultural presence.`},
 {id:"product-as-proof",name:"The act is the ad",school:"Brand-experience era effectiveness (Cannes Titanium pattern)",
  m:/stunt|act|proof|demonstrat|pricing|product change|real change|do rather/i,
  why:()=>`Audiences discount claims and remember deeds; one verifiable brand action generates more belief (and PR) than a season of assertions about values.`},
 {id:"creative-combination",name:"New ideas are old elements newly combined",school:"James Webb Young's idea-production method",
  m:/fuse|combine|mashup|unexpected|collide|borrow/i,
  why:c=>`Originality here is engineered, not awaited: colliding ${c.industryShort} codes with an unrelated cultural system produces the surprise juries and feeds reward.`},
 {id:"pretotyping",name:"Cheap tests before expensive commitments",school:"Design-thinking / 'Creative Confidence' (Kelley) tradition",
  m:/pilot|test|prototype|one market|before scaling|mvp|small first/i,
  why:c=>`A small live test in ${c.M&&c.M.city||"one city"} converts opinion battles into evidence; the cost of learning is highest after production is booked.`},
 {id:"costly-signal",name:"Visible effort signals confidence",school:"Signalling theory in advertising economics",
  m:/craft|premium|cinema|production value|scale|spectacle|landmark/i,
  why:()=>`Audiences read expensive-looking commitment as proof the brand believes its own promise; craft is not decoration, it is evidence.`},
 {id:"peak-end",name:"Peak-end rule of experience memory",school:"Kahneman's experienced-utility research",
  m:/experience|event|journey|onboard|unbox|queue|ending|finale/i,
  why:()=>`People remember the peak moment and the ending, not the average; design one unforgettable peak and a generous ending rather than polishing every minute equally.`},
 /* ---- media planning principles ---- */
 {id:"reach-first",name:"Reach beats frequency for growth",school:"Media-effectiveness consensus (Sharp; Binet & Field media work)",
  m:/reach|mass|broad|everyone who buys|light buyer|penetration|radio|tv\b/i,
  why:c=>`Growth comes disproportionately from light and non-buyers, so broad reach in ${c.market} outperforms hammering the loyal few — frequency past effective levels buys annoyance, not sales.`},
 {id:"burst-launch",name:"Concentrated bursts beat thin always-on for launches",school:"Media planning practice (recency & burst theory)",
  m:/launch|debut|first|new product|introduc|opening/i,
  why:c=>`A ${c.objKey==="Launch"?"launch":"new message"} needs to cross the attention threshold fast; spreading a small budget across months guarantees being permanently faint instead of briefly unmissable.`},
 {id:"earned-multiplier",name:"Design for the earned-media multiplier",school:"Fame-effectiveness findings (IPA databank; PR-led case canon)",
  m:/pr\b|press|talkab|viral|news|stunt|conversation|share|headline/i,
  why:c=>`Paid media stops when the money stops; work engineered to be retold — by press, creators and group chats in ${c.market} — keeps buying attention after the flight ends.`},
 {id:"context-placement",name:"Context is part of the message",school:"Media-context effects research",
  m:/placement|context|moment of|where it runs|ooh|billboard|point of|in-store/i,
  why:()=>`The same message lands differently by where and when it appears; a placement that dramatises the message (right street, right hour, right app) is creative work, not just buying.`},
 /* ---- production principles ---- */
 {id:"prepro-discipline",name:"Money is saved in pre-production, not on set",school:"Production craft discipline",
  m:/shoot|film|production|tvc|video|director|crew|set\b/i,
  why:c=>`Every decision deferred to the shoot day costs ten times more there; a locked script, cast and shot list is what makes a ${c.M&&c.M.cur||"tight"} budget look premium on screen.`},
 {id:"modular-assets",name:"Shoot once, use everywhere",school:"Modern asset-system production practice",
  m:/asset|cutdown|format|versions|adapt|toolkit|master|social edit/i,
  why:c=>`Planning the master shoot around a modular asset system (verticals, cutdowns, stills, ${c.M&&c.M.platforms?("formats for "+String(c.M.platforms).split("·")[0].trim()):"platform formats"}) multiplies output without multiplying budget.`}
];

/* Per-principle failure modes & trade-offs — the honest other half of every
   recommendation. Same paraphrase-only rule: principles, never quotes. */
const FAILS={
 "distinctive-assets":c=>`if the assets aren't policed ruthlessly, distinctiveness decays into inconsistency — and a lookalike competitor harvests the recognition ${c.brand} paid to build`,
 "mental-availability":c=>`if the chosen buying moments are wrong (or too niche), the memory links form but never get triggered — verify the occasions against real ${c.market} purchase data, not intuition`,
 "emotion-longterm":()=>`emotional work fails when the feeling isn't attached to the brand — beautifully moving films that could be anyone's are the category's most expensive failure mode`,
 "salience-share":()=>`out-shouting the market only works if the message is distinctive; excess share of voice behind a generic message subsidises the category leader`,
 "tension-insight":()=>`naming a real tension can tip into exploiting it — if the audience feels diagnosed rather than understood, the honesty reads as condescension`,
 "single-minded":()=>`ruthless focus fails when the one thing chosen is the wrong thing — single-mindedness amplifies strategy errors as efficiently as strategy wins`,
 "social-proof":c=>`social proof backfires when the visible behaviour looks staged — ${c.market} audiences screenshot manufactured 'movements' and the mockery outlives the campaign`,
 "loss-aversion":()=>`loss framing overused becomes fear-mongering; audiences habituate fast and the brand inherits an anxious, negative association`,
 "system1":()=>`optimising for the half-second glance can strip the work of substance — fluent but empty is how wallpaper gets made`,
 "friction-nudge":()=>`removing friction can't fix a product nobody wants; smoothing the path to an unwanted destination just gets you rejection faster`,
 "category-convention":c=>`breaking category codes fails when the audience uses those codes to find the category — zag on the wrong cue and ${c.brand} becomes unrecognisable as an option at all`,
 "blue-ocean":()=>`uncontested space is sometimes uncontested because there's no demand there — validate the need before celebrating the absence of competitors`,
 "good-strategy":()=>`diagnosis-first fails when the client won't hear the diagnosis — sequence the truth-telling or the strategy dies in the first meeting`,
 "where-to-play":()=>`a sharp audience choice fails if the segment is too small to fund the ambition — focus is a bet, and bets need the maths checked`,
 "participation":c=>`participation mechanics fail quietly and publicly — if ${c.audShort} don't join, the empty stage is visible to everyone; always design the 'nobody came' fallback`,
 "product-as-proof":()=>`a brand act reads as a stunt when it's disconnected from what the company actually does — proof must be provable, or the press cycle turns hostile`,
 "creative-combination":()=>`forced collisions produce novelty without meaning; the combination must resolve into a reason the brand belongs in it`,
 "pretotyping":()=>`small tests fail when their results are ignored or when the test conditions don't match reality — a pilot that can't fail teaches nothing`,
 "costly-signal":c=>`visible expense signals confidence only when the audience believes the brand can afford it; for a challenger on a ${c.budget||"small"} budget, strained lavishness reads as desperation`,
 "peak-end":()=>`engineering one peak fails if the basics are broken — a spectacular moment inside a frustrating journey just spotlights the frustration`,
 "reach-first":()=>`reach without distinctiveness is spray-and-pray; broad delivery of a forgettable message reaches everyone and registers with no one`,
 "burst-launch":()=>`a burst that ends with no follow-through creates a spike the market forgets by next quarter — plan the echo before the bang`,
 "earned-multiplier":c=>`earned media can't be scheduled — if the story isn't genuinely retellable in ${c.market}, the multiplier is zero and the plan has a hole where reach should be`,
 "context-placement":()=>`clever placement fails at small scale — one witty billboard photographs well for the case study but moves nothing without amplification`,
 "prepro-discipline":()=>`over-locked pre-production can kill the accident that makes the work — discipline the logistics, not the performance`,
 "modular-assets":()=>`modular systems fail when the master idea is weak — versioning a bad idea efficiently just distributes the badness everywhere`
};
const TRADES={
 "distinctive-assets":()=>`consistency over novelty: committing to fixed assets means resisting the team's urge to refresh — the asset gets boring internally years before it gets boring externally`,
 "mental-availability":()=>`breadth of moments over depth of story: owning many entry points leaves less room for one deep narrative`,
 "emotion-longterm":()=>`patience over proof: emotional brand-building compounds slowly, so short-term dashboards will look unimpressive before the curve bends`,
 "salience-share":()=>`concentration over coverage: spending loudly in one window means being silent in others`,
 "tension-insight":()=>`edge over comfort: naming the unsaid will make some stakeholders (and some customers) flinch — that discomfort is the price of being noticed`,
 "single-minded":()=>`focus over completeness: stakeholders will each lose their favourite secondary message`,
 "social-proof":()=>`authenticity over control: real visible behaviour can't be scripted, so the brand cedes some narrative control to participants`,
 "loss-aversion":()=>`urgency over warmth: loss frames convert better but build less affection — ration them`,
 "system1":()=>`instant legibility over layered meaning: the glance-test winner sacrifices the clever second read`,
 "friction-nudge":()=>`simplicity over data capture: every removed form field is information the CRM team wanted`,
 "category-convention":()=>`memorability over familiarity: zagging trades the comfort of looking 'like the category' for the risk and reward of looking like nothing else`,
 "blue-ocean":()=>`pioneering cost over competitive cost: creating demand is more expensive than capturing it — the trade is education budget versus battle budget`,
 "good-strategy":()=>`honesty over harmony: a real diagnosis may contradict what the client briefed — the trade is short-term comfort for long-term trust`,
 "where-to-play":()=>`reach over resonance is surrendered: choosing one audience means accepting smaller top-line numbers in exchange for actually mattering to someone`,
 "participation":()=>`scale over certainty: participation can outperform paid reach massively, but its floor is far lower — you trade a guaranteed audience for a possible movement`,
 "product-as-proof":()=>`operations over airtime: a real brand act consumes organisational effort that a film would not — marketing must borrow the whole company`,
 "creative-combination":()=>`surprise over safety: unexpected combinations test worse in research and perform better in the wild — choose which risk you prefer`,
 "pretotyping":()=>`speed over polish: testing early means showing unfinished work, and accepting that stakeholders may judge the sketch as the final`,
 "costly-signal":()=>`craft budget over media budget: every shilling of production polish is a shilling of reach foregone — the signal must be worth the silence`,
 "peak-end":()=>`concentration over consistency: funding one unforgettable peak means the middle of the journey stays ordinary`,
 "reach-first":()=>`presence over pressure: reaching many lightly means persuading each less — the plan bets on memory, not conviction`,
 "burst-launch":()=>`intensity over duration: the burst buys fame now at the cost of continuity later — plan cheap always-on embers to keep the fire alive`,
 "earned-multiplier":()=>`story over control: engineering for retelling means journalists and creators frame the message their way`,
 "context-placement":()=>`wit over volume: contextual brilliance usually costs premium placements and reaches fewer people — it trades efficiency for effectiveness per impression`,
 "prepro-discipline":()=>`certainty over spontaneity: a locked plan protects the budget but narrows the room for on-set discovery`,
 "modular-assets":()=>`system over spectacle: designing for versions can flatten the hero execution — protect one uncompromised master`
};

/* seeded pick so different briefs surface different principles.
   Each pick now returns the FULL reasoning pack: the supporting principle,
   its honest failure mode, the trade-off being accepted, and the alternative
   approach that was considered (the next-best matched principle). */
function pick(blob,ctx,n){
  const matches=PRINCIPLES.filter(p=>p.m.test(blob));
  const pool=matches.length?matches:PRINCIPLES.filter(p=>["tension-insight","single-minded","distinctive-assets"].includes(p.id));
  const seed=(typeof hashStr==="function")?hashStr(blob+(ctx.brand||"")):blob.length;
  const start=seed%pool.length;
  const raw=[];for(let i=0;i<Math.min(Math.max(n,2),pool.length);i++)raw.push(pool[(start+i)%pool.length]);
  /* alternative lens: next matched principle, or a deliberately-different school */
  const altPool=raw.length>1?raw:PRINCIPLES.filter(p=>p.id!==raw[0].id);
  const alt=raw[1]||altPool[seed%altPool.length];
  const enrich=p=>({
    name:p.name, school:p.school, why:p.why(ctx),
    whyFails:(FAILS[p.id]||(()=>"execution drift — the principle only holds if the craft and consistency hold"))(ctx),
    tradeoff:(TRADES[p.id]||(()=>"every strategic choice forecloses others — name what this one gives up"))(ctx),
    alternative:alt&&alt.id!==p.id?`${alt.name} (${alt.school}) — ${alt.why(ctx)} Considered and set aside here: the primary route fits this brief's ${ctx.budget?"stated budget":"signals"} and ${ctx.market} reality more directly.`:null
  });
  return raw.slice(0,n).map(enrich);
}

/* ---------- honest confidence model ---------- */
function confidence(kind,ctx,quality,extra){
  const missing=[],assumptions=[],why=[];
  const marketKnown=!!(ctx.M&&ctx.M.profile!=="developed"||ctx.M&&LOCAL_KNOWN.test(ctx.M.name||""));
  const audGiven=!!ctx.audience, budGiven=!!ctx.budget, indKnown=ctx.industry!=="Other"&&!!ctx.ind;
  if(!audGiven){missing.push("a validated audience definition (who exactly, and why them)");assumptions.push(`audience assumed to be ${ctx.audShort}`);}
  if(!budGiven){missing.push("a budget range — it silently decides which routes are real");assumptions.push("budget assumed mid-range for the category");}
  if(!indKnown)assumptions.push("industry auto-detected from the brief text");
  if(!ctx.deadline)missing.push("a launch date / timeline");
  if(ctx.words<60)missing.push("more background than the brief provides (competitors, past work, sales data)");
  let score=(quality?quality.total:50)/2 + (audGiven?12:0)+(budGiven?12:0)+(indKnown?8:0)+(marketKnown?10:0)+(extra||0);
  const level=score>=62?"High":score>=44?"Medium":"Low";
  if(level==="High")why.push(`the brief scores ${quality.total}/100, the ${ctx.market} market pack carries verified local research, and the ${kind} rests on stated inputs rather than guesses`);
  if(level==="Medium")why.push(`the direction is well-supported by ${ctx.market} market evidence and category patterns, but ${missing[0]||"key inputs"} keeps this from High`);
  if(level==="Low")why.push(`too much is assumed — the thinking is sound as a hypothesis, but treat this ${kind} as a conversation starter until the gaps close`);
  const research=[];
  if(!audGiven)research.push(`6–8 quick audience interviews in ${ctx.M&&ctx.M.city||"the lead city"} to pressure-test the core tension`);
  if(level!=="High")research.push(`a 1-week social listening pass on ${ctx.industryShort} conversation in ${ctx.market} before creative lock`);
  return {level,why:why.join(""),assumptions,missing,research};
}
const LOCAL_KNOWN=/Kenya|Nigeria|South Africa|Ghana|Egypt|UAE|Emirates|India|Indonesia|Japan|Brazil|Mexico|United States|United Kingdom|Germany/i;

return {
  forTerritory:(t,ctx)=>pick(`${t.name} ${t.core} ${t.dir||""}`,ctx,1)[0],
  forIdea:(i,ctx)=>pick(`${i.arc} ${i.title} ${i.mech} ${i.why||""}`,ctx,1)[0],
  forDiagnosis:(sol,ctx)=>pick(`diagnosis problem ${sol.top[0].name} ${sol.verdict}`,ctx,1)[0],
  confidence
};
})();
