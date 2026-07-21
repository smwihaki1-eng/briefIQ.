/* ============================================================
   User Role Intelligence System
   The same brief, read through the user's professional lens.
   Every block is computed from THIS analysis — focus, client
   questions, risks, deliverables, gaps and next steps.
   ============================================================ */

const ROLE_LIST=["Creative Director","Art Director","Designer","Strategist","Account Manager","Copywriter","Social Media Manager","Community Manager","Influencer Marketing Manager","PR Manager","Photographer","Videographer","Motion Designer","Packaging Designer","Brand Designer","UX/UI Designer","Experiential Designer","Production Manager","Client Service Lead","Marketing Manager","Founder / Business Owner","Other (custom role)"];

function _missPick(A,kws,extra){
  const hits=A.miss.filter(m=>kws.some(k=>m.toLowerCase().includes(k)));
  return hits.concat(extra||[]).slice(0,4);
}
function _flagRisks(A,extra){
  return A.flags.slice(0,2).map(f=>`${f.title} — ${f.why.split(".")[0].toLowerCase()}.`).concat((A.warns[0]?[`${A.warns[0].title}: ${A.warns[0].detail.split(".")[0]}.`]:[]),extra||[]).slice(0,5);
}

const ROLES={
"Creative Director":{
 focus:A=>[`The creative opportunity: ${A.ctx.ind.category.split(".")[0].toLowerCase()} — that silence is your opening.`,`Territory to fight for: “${A.terrs[0].name}” — ${A.terrs[0].core}`,`The award-calibre route: “${A.sba.award.title}” (★${A.sba.award.award}) vs the safe route “${A.sba.safe.title}” — make the client choose consciously.`,`Craft leverage: the top idea lives or dies on ${A.best3[0].scores.craft>=7?"execution ambition — protect the craft budget":"sharpening the concept before any production"}.`],
 questions:A=>[`What does brave actually mean to you — show me a campaign you wish you'd made.`,`If we bring you the safe version and the version that scares you slightly, who else sees both?`,`What killed the most ambitious work you've approved before?`,A.qs[1]],
 risks:A=>_flagRisks(A,[`Generic-idea drift: ${A.challenge.generic?A.challenge.generic.list.length+" idea(s) currently scored low on originality — kill or sharpen before the room sees them":"originality scores hold up, but client rounds erode edges — protect the sharpest line in writing"}.`]),
 deliverables:()=>["Creative platform and single-minded proposition sign-off","Territory recommendation with safe/brave/award framing","Craft standards brief for every discipline (photo, film, design, copy)","The pitch narrative — problem to idea in eight slides"],
 missing:A=>_missPick(A,["success","research","previous","approv"],["The client's real risk appetite — never stated in briefs, always decisive in reviews."]),
 next:A=>[`Run the re-brief conversation using the ${A.qs.length} questions in this report — before concepting.`,`Pick ONE territory (recommend “${A.terrs[0].name}”) and brief teams against it only.`,"Set the evaluation criteria for creative review in writing now — what beats what, and why.","Schedule the safe/brave/award decision meeting with the real decision-maker present."]},
"Art Director":{
 focus:A=>[`Visual territory: the identity route “${A.identity.routes[0].n}” — ${A.identity.routes[0].vibe}`,`Ownable visual signature: every asset needs one repeatable device (${A.identity.routes[0].logo.split(";")[0].toLowerCase()}).`,`Reference pool: start from the linked cases in this report (${(A.terrs[0].refs||[]).map(r=>r.t).join(", ")}) — study the craft, don't copy the look.`,`Production reality: ${A.budget.mid.range} mid-route means ${A.best3[0].vis.split(".")[0].toLowerCase()}.`],
 questions:()=>["Which existing brand assets are untouchable, and which can we evolve?","Do we have real photography/film budget or are we designing for stock and UGC?","Who does final visual approval — and have they seen work in this direction before?","What formats dominate the media plan? Vertical-first changes every layout decision."],
 risks:A=>_flagRisks(A,["Moodboard drift: without a locked visual territory, every round adds a new reference until nothing is distinctive.","Format afterthought: hero 16:9 thinking that dies in 9:16 placements."]),
 deliverables:A=>["Visual territory boards (3 routes, one recommended)","Key visual system: hero + adaptations across formats","Photography/illustration direction with reference and rights notes",`Design toolkit for the ${A.social.pillars.length}-pillar content system`],
 missing:A=>_missPick(A,["mandat","logo","guideline"],["Existing asset library audit — what photography, footage and design equity already exists.","Format matrix from the media plan — you can't art-direct placements you haven't seen."]),
 next:()=>["Audit the client's existing visual assets before designing anything new.","Build three visual territory boards against the chosen strategic territory.","Prototype the key visual in the hardest format first (vertical, small, silent).","Lock the visual signature device and document usage rules early."]},
"Designer":{
 focus:A=>[`Brand consistency: per Romaniuk's distinctive-assets research, repeat few codes relentlessly — resist the redesign itch.`,`The visual system: ${A.identity.routes[0].n} route gives you type (${A.identity.routes[0].type.split(".")[0]}) and a palette with rationale.`,"Layout hierarchy: this brief's content is dense — clarity IS the aesthetic.",`Deliverable scale: ${A.ctx.deliverables||"deliverables unspecified"} — templatise or drown.`],
 questions:()=>["Is there a brand guidelines document, and how strictly is it policed?","What's the full deliverables list with sizes — and which three matter most?","Who supplies copy, and when — can I design with real content instead of lorem?","What tools/files does the client's team need to edit after handover?"],
 risks:A=>_flagRisks(A,["Scope creep through 'small additions' — every extra format is design time nobody quoted.","Designing masters that don't survive compression, small screens or print constraints."]),
 deliverables:()=>["Design system tokens: type scale, colour, spacing, components","Master templates for each recurring format (social, deck, print)","Production-ready artwork with bleed/safe-area discipline","Handover kit: editable files, asset library, usage notes"],
 missing:A=>_missPick(A,["deliverab","mandat","guideline"],["Exact format list with dimensions — 'social assets' is not a spec.","Print vs digital split — colour workflows differ from the first artboard."]),
 next:()=>["Get the real deliverables matrix in writing before opening design software.","Build the system (tokens, grids, components) before any single execution.","Test the system at extremes: smallest size, longest headline, worst image.","Set up a template architecture the client's junior can't break."]},
"Strategist":{
 focus:A=>[`The real problem: ${A.bizProblem[0].v.split(".")[0]}.`,`Solution routing: signals rank ${A.solutions.top[0].name} first (${A.solutions.top[0].score}) — ${A.solutions.top[0].name==="Campaign Development"?"the campaign case is genuine":"the client asked for something else; that's your conversation"}.`,`Proposition territory: “${A.deck[2].p}”`,`Evidence base: ${A.insights.length} insight lines with linked precedents — build the argument, not just the deck.`],
 questions:A=>A.qs.slice(0,4),
 risks:A=>_flagRisks(A,["Symptom-brief risk: solving the stated problem instead of the diagnosed one wastes the engagement.","Insight theatre: territories without data behind them collapse in the first client challenge."]),
 deliverables:()=>["Problem definition the client signs (business vs communication problem)","Single-minded proposition with reasons-to-believe","Territory architecture with evidence per territory","Measurement framework: what number moves, by when, measured how"],
 missing:A=>A.miss.slice(0,4),
 next:A=>[`Validate the diagnosis: pressure-test “${A.solutions.top[0].name}” against any data the client has.`,"Turn the missing-information list into a structured discovery session.","Write the proposition three ways; kill two in a working session with creative.","Define success metrics before ideas exist — strategy without a scoreboard is opinion."]},
"Account Manager":{
 focus:A=>[`Scope clarity: brief quality is ${A.quality.total}/100 (${A.quality.grade.label.toLowerCase()}) — every gap below is a future revision round.`,`Budget reality: ${A.warns.length?A.warns[0].title:"no stated mismatches, but budget tier is "+(A.ctx.budget||"unspecified")+" — get it in writing"}.`,`Timeline exposure: ${A.ctx.deadline?"deadline "+A.ctx.deadline+" — map approval gates backwards from it":"no deadline stated; undefined timelines expand to fill the year"}.`,"Expectation management: the flags in this report are your pre-mortem — raise them now, in writing, while they're cheap."],
 questions:()=>["Who are ALL the approvers, and have they seen this brief?","How many revision rounds are in scope — and what happens after that?","What does over-delivery look like to you, and what does failure look like?","Is there procurement/legal review, and how long does it historically take?"],
 risks:A=>_flagRisks(A,[`${A.miss.length} information gaps = ${A.miss.length} potential surprise rounds.`,"Hidden-approver risk: the person who kills work in round three is never in the kickoff."]),
 deliverables:()=>["Scope of work with named deliverables, rounds and exclusions","Contact/approval map with turnaround SLAs","Budget tracker with burn visibility the client sees monthly","Weekly status rhythm that surfaces risk early"],
 missing:A=>_missPick(A,["approv","budget","timeline","deadline"],["Change-request process — agree the paper trail before you need it."]),
 next:A=>["Convert this report's red flags into a written assumptions-and-risks note for the client.","Lock the approval chain and rounds count in the SOW.","Book the re-brief session; charge for it if it's real strategy work.","Set the status cadence and share the first risk register this week."]},
"Copywriter":{
 focus:A=>[`Voice territory: ${A.brandOps.voice.principles[0]}.`,`The line that matters: distil “${A.deck[2].p.split("—")[0]}” into five words a stranger repeats.`,`Tagline starters: ${A.brandOps.taglines.slice(0,2).map(t=>`“${t.lines[0]}”`).join(" / ")} — beat them.`,`Banned words for this brief: ${A.challenge.weakWords?A.challenge.weakWords.found.join(", ")+" (all found in the client's own copy)":"the usual suspects — 'quality', 'innovative', 'solutions'"}.`],
 questions:()=>["Can I see the client's complaint logs, reviews, and support chats? That's where the real language lives.","Who legally reviews claims, and what's been rejected before?","Which words does the client love and which are landmines?","Long copy anywhere in this plan, or is everything glanceable?"],
 risks:A=>_flagRisks(A,["Tone drift across deliverables when multiple hands write without a voice guide.","Claims that survive the deck but die in legal."]),
 deliverables:()=>["Voice and tone guide with do/don't examples","Master copy deck: headlines, body, CTAs per deliverable","Naming/tagline options with rationale","Platform-native copy variants (not one script squeezed everywhere)"],
 missing:A=>_missPick(A,["research","success","audience"],["Customer verbatims — real quotes beat invented empathy.","Terminology constraints: regulated words, trademarks, banned claims."]),
 next:()=>["Harvest customer language from reviews/support before writing a word.","Write the one-line truth of the brand; everything else is variations.","Draft in the hardest format first (6-word OOH), then expand.","Read every line aloud in the audience's accent — cut what embarrasses."]},
"Social Media Manager":{
 focus:A=>[`Content pillars: ${A.social.pillars.map(p=>`${p.p} ${p.mix}%`).join(" · ")} — the mix is tuned to this objective.`,`Platform priorities: ${A.ctx.M?A.ctx.M.platforms.split("·").slice(0,3).join("·"):"per market pack"}.`,`Formats that fit: ${A.social.formats.slice(0,4).join("; ")}.`,`Always-on beats spikes: ${A.social.alwaysOn[0]}`],
 questions:()=>["Who approves posts, and how fast? Reactive content dies in 48-hour approval loops.","What's the community management resource — who answers comments at 9pm?","Do we have paid support, or is this organic-only with reach expectations?","What's off-limits for trends/memes participation?"],
 risks:A=>_flagRisks(A,["Calendar-without-community risk: posting schedules that ignore reply capacity build silent, dead accounts.","Platform-copy-paste: one asset everywhere reads as spam on each."]),
 deliverables:A=>["Content pillar system with monthly calendar","Platform playbooks (cadence, format, KPI per platform)","Community management guidelines and escalation paths","Monthly performance report tied to business metrics, not vanity"],
 missing:A=>_missPick(A,["success","channel"],["Access map: who owns the accounts, ad manager and approval tools today?","Historical performance data — what already worked and died here?"]),
 next:A=>["Audit existing accounts before proposing anything (content, cadence, comment sentiment).","Stand up the pillar calendar with two weeks of real content, not placeholders.","Define the reactive-content lane: guardrails, approvers, response SLA.","Set KPI baselines now so month one has a before."]},
"Community Manager":{
 focus:A=>[`Community architecture: ${A.social.community[0]}`,"The comment section IS the brand experience — voice consistency at 9pm matters more than the 9am post.",`Rituals: ${A.social.community[1]||"a weekly moment members expect and co-own"}.`,"Belonging metrics beat reach metrics: retention, repeat participation, member-to-member interaction."],
 questions:()=>["What's the moderation policy — what gets deleted, hidden, answered, escalated?","How much authority do I have to resolve complaints without approvals?","Is there budget for member rewards, meetups, or surprise-and-delight?","Who handles crises after hours?"],
 risks:A=>_flagRisks(A,["Ghost-town risk: launching community spaces without daily human presence.","Burnout/coverage gaps: one person cannot be the brand 24/7 without escalation design."]),
 deliverables:()=>["Community guidelines and moderation playbook","Response library in brand voice (praise, complaints, trolls, crises)","Member ritual calendar and ambassador program design","Weekly community health report (sentiment, response time, repeat engagement)"],
 missing:A=>_missPick(A,["audience","channel"],["Escalation matrix: what I solve vs what goes to client/legal/PR.","Existing community audit — where do fans already gather without us?"]),
 next:()=>["Map where the audience already congregates before building new spaces.","Write the response library before launch week, not during it.","Recruit the first 20 members personally — communities start concierge.","Establish the weekly ritual and protect it like broadcast."]},
"Influencer Marketing Manager":{
 focus:A=>[`Roster shape: ${A.influencers.mixRec.mix} — ${A.influencers.mixRec.note.split(".")[0]}.`,`Creator profiles to hunt: ${A.influencers.profiles.slice(0,3).join("; ")}.`,`Tier economics: ${A.influencers.tiers[1].n} (${A.influencers.tiers[1].cost}) is the workhorse tier here.`,`Non-negotiables: ${A.influencers.rules[0]}`],
 questions:()=>["What's the usage-rights ambition — organic only, or paid amplification of creator content?","Any creator categories or past partners that are off-limits?","Who signs off creator content, and can we protect their native voice in that process?","What does success look like: reach, engagement, conversions with codes, or content library?"],
 risks:A=>_flagRisks(A,["Usage-rights ambush: content re-used beyond contract windows costs double later.","Fake-following waste: vet comment quality, not follower counts.","One-celebrity strategy: a single macro consumes budget and converts nothing."]),
 deliverables:()=>["Creator strategy: tiers, roles, roster criteria","Vetting framework and shortlists with rationale","Brief templates that give creators freedom inside guardrails","Contracts covering usage, exclusivity, disclosure; performance dashboard"],
 missing:A=>_missPick(A,["budget","success"],["Disclosure/compliance requirements for this market and category.","Whitelisting/spark-ads permissions expectations."]),
 next:A=>["Build the pyramid on paper before any outreach: roles per tier, budget per tier.","Vet 90 days of content + comments for every shortlisted creator.","Pilot with 3–5 mid/micro creators before scaling the roster.","Set per-tier KPIs (codes for nano/micro, participation for mid, reach for macro)."]},
"PR Manager":{
 focus:A=>[`The press story: “${(A.ideas.find(i=>i.scores.pr>=8)||A.ideas[0]).title}” — journalists cover tests, fights and firsts; not launches.`,"Earned math: one newsworthy act can outperform the paid plan — engineer the story before the assets.",`Reputation exposure: ${A.flags.length?A.flags[0].title+" becomes OUR crisis if the campaign overpromises publicly":"clean brief, but pre-write the response plan anyway"}.`,"Third-party validation: institutional partners give stories legitimacy money can't buy."],
 questions:()=>["What can the brand PROVE that competitors only claim?","Who is media-trained and available as spokesperson within 2 hours of a story breaking?","Any skeletons — past coverage, disputes, reviews — I should know before pitching?","What's genuinely new here that a cynical journalist would concede is news?"],
 risks:A=>_flagRisks(A,["Launch-as-news fallacy: 'we exist' is not a story; manufactured news gets ignored or mocked.","Crisis asymmetry: earned media cuts both ways and the negative cycle is faster."]),
 deliverables:()=>["Story architecture: hero narrative + angle bank per outlet type","Press materials: releases, fact sheets, spokesperson prep","Media relations plan with target lists and exclusives strategy","Crisis protocol: scenarios, holding statements, decision tree"],
 missing:A=>_missPick(A,["previous","research"],["Media contact history — who covered them before and how it went.","Proof assets: data, demos, access that make the story verifiable."]),
 next:()=>["Find the provable claim and design the public proof moment around it.","Pre-write the crisis scenarios attached to this campaign's risks.","Map 20 target journalists by beat; craft 3 exclusive angles.","Brief the spokesperson before the campaign, not during the first fire."]},
"Photographer":{
 focus:A=>[`Photography style: ${A.identity.routes[0].mood.split(",").slice(0,3).join(",")} — real people, real places over stock gloss.`,`Shot architecture: hero images + system coverage for ${A.social.pillars.length} content pillars.`,`Format reality: master for vertical crop first — ${A.best3[0].vis.split(".")[0].toLowerCase()}.`,"Asset lifespan: shoot the library, not just the campaign — client will reuse for a year."],
 questions:()=>["What's the full usage scope (channels, territories, duration) so rights are priced honestly?","Real locations and real people, or studio and casting? What's the talent budget?","Which existing brand images must these sit beside without clashing?","What's the shot count expectation vs shoot days offered?"],
 risks:A=>_flagRisks(A,["Usage-scope creep: images licensed for social appearing on billboards without repricing.","Weather/location dependencies with no contingency days quoted."]),
 deliverables:()=>["Photography treatment aligned to visual territory","Shot list mapped to deliverables matrix (formats, crops, quantities)","Production plan: locations, casting, permits, contingencies","Colour-graded, released, metadata-tagged asset library"],
 missing:A=>_missPick(A,["deliverab","budget"],["Usage rights expectations in writing.","Location access and permit realities for the market."]),
 next:()=>["Build the shot list from the deliverables matrix backwards.","Scout/cast with the visual territory board in hand, not after.","Lock releases and usage in contracts before the shoot day.","Shoot every hero setup in horizontal AND vertical — no exceptions."]},
"Videographer":{
 focus:A=>[`Formats: hero film + cutdowns is dead; shoot modular for ${A.social.formats.slice(0,2).join(" and ")}.`,`Story engine: ${A.best3[0].mech.split(".")[0]}.`,`Production complexity: the top idea is ${A.best3[0].diff} difficulty — plan crew and days accordingly.`,"Sound-off reality: most views are muted — subtitle and visual-story from frame one."],
 questions:()=>["What's the deliverables spec: durations, ratios, platforms, caption requirements?","Documentary-real or scripted-polished — and does the budget match the answer?","Who has final cut, and how many edit rounds are scoped?","Music licensing budget and territory scope?"],
 risks:A=>_flagRisks(A,["Edit-round spiral: unscoped feedback loops eat post-production margins.","Music licensing surprises: temp-track love with no license budget."]),
 deliverables:()=>["Treatment + storyboards/shot plan","Production schedule with crew, kit and contingency","Edit masters per platform spec + project files handover","Caption/subtitle files and music licenses documented"],
 missing:A=>_missPick(A,["deliverab","deadline"],["Full delivery spec sheet per platform.","Archive/footage access — what already exists to cut from?"]),
 next:()=>["Write the spec sheet before the treatment; formats shape stories.","Board the vertical version first.","Lock music path (library vs composed) at treatment stage.","Schedule the edit review gates with named approvers."]},
"Motion Designer":{
 focus:A=>[`The identity should behave: ${A.identity.routes[0].principles[0]||"design for motion first; the static version is the screenshot"}.`,"First 1.5 seconds decide everything — front-load the idea before any logo.","Template systems over one-offs: the content calendar needs motion the team can reuse.","Sonic pairing: motion without a sound identity is half an asset."],
 questions:()=>["Are there existing motion behaviours (logo animation, transitions) or am I defining them?","What's the render spec matrix — platforms, durations, safe zones, file limits?","Will templates be edited in-house afterwards (After Effects? Canva?) — build accordingly?","Is there a sonic identity or budget to create one?"],
 risks:A=>_flagRisks(A,["Spec drift: motion built to one ratio then 'quickly adapted' to five.","Over-animation: movement that decorates instead of directing attention."]),
 deliverables:()=>["Motion identity: logo behaviour, transitions, type animation rules","Master toolkit templates per recurring format","Platform-spec renders with safe-zone discipline","Handover: project files + usage documentation"],
 missing:A=>_missPick(A,["deliverab"],["Editable-template expectations and the client team's software reality."]),
 next:()=>["Define the three signature motion behaviours before any deliverable.","Prototype in the smallest, most compressed placement first.","Build templates with locked brand layers and open content layers.","Pair with sound early — even a placeholder sonic logo changes timing."]},
"Packaging Designer":{
 focus:A=>A.packaging.relevant?[`Shelf impact: ${A.packaging.shelf[0]}`,`Decision triggers: ${A.packaging.triggers[0]}`,`Structural opportunity: ${A.packaging.structural[0]}`,`Sustainability: ${A.packaging.sustainable[0]}`]:["No physical pack in this brief — but 'digital shelf' logic applies: icon, thumbnail and first screen decide in 3 seconds.","If a physical product exists, get it into the brief; packaging is the highest-frequency brand media.","Shelf-audit thinking still applies to social grids and app-store presence.","Unboxing moments exist for services too: onboarding IS packaging."],
 questions:()=>["What's the retail reality: which shelves, what lighting, what distance, what competitors beside us?","Print processes and cost-per-unit constraints — what finish can the margin afford?","Regulatory requirements: mandatory marks, ingredient panels, language laws?","What does the current pack do well that loyal buyers recognise? (Protect it.)"],
 risks:A=>_flagRisks(A,["Redesign amnesia: changing recognisable assets loyal shoppers use to find the product.","Approval-chain physics: packaging errors are printed in millions, not patched like posts."]),
 deliverables:()=>["Shelf audit with photographic evidence","Design routes on realistic mockups (shelf-distance test)","Print-ready dielines with production specs","Range architecture rules for future SKUs"],
 missing:A=>_missPick(A,["mandat","deliverab"],["Dielines and print specs from the current supplier.","Unit economics: what does the pack cost now and what can it cost?"]),
 next:()=>["Photograph 10 real shelves where this product fights before sketching.","Test routes at 3 metres and thumbnail size, not on cinema screens.","Prototype physically early — packaging lies on screens.","Document the distinctive assets that must survive any redesign."]},
"Brand Designer":{
 focus:A=>[`Identity route: “${A.identity.routes[0].n}” — ${A.identity.routes[0].vibe}`,`Distinctive assets to build: ${A.identity.routes[0].logo.split(";")[0]}.`,`System over logo: type (${A.identity.routes[0].type.split(".")[0]}), colour logic, and rules that survive other hands.`,`Archetype anchor: ${A.brandOps.arch.primary.n} — every design choice should be checkable against it.`],
 questions:()=>["Is this evolution or revolution — what equity must survive?","Where will the identity live hardest: packaging, app, signage, social? Design for that first.","Who applies the identity after handover, and what's their skill level?","What's the trademark/legal clearance process for new marks?"],
 risks:A=>_flagRisks(A,["Committee sanding: distinctive edges eroded round by round until nothing is ownable.","Launch-and-abandon: identities die without governance and asset stewardship."]),
 deliverables:()=>["Identity concept routes with strategic rationale","Full system: logo suite, type, colour (with accessibility ratios), grids","Guidelines document with do/don't clarity","Asset library + templates for the client's reality"],
 missing:A=>_missPick(A,["guideline","mandat"],["Complete application list — you can't design a system for surfaces you haven't seen.","Existing equity audit: what do customers actually recognise today?"]),
 next:()=>["Audit current recognition before proposing change.","Design the system in the hardest application first.","Stress-test with the 'junior designer at 5pm' scenario.","Write governance: who approves new applications after you leave?"]},
"UX/UI Designer":{
 focus:A=>[`The destination matters: ${A.solutions.all.find(s=>s.name.includes("Website"))?.why||"if this campaign converts into a digital journey that leaks, media money evaporates"}.`,"First-session truth: users judge in seconds — the landing must answer 'what, for whom, why now' above the fold.","Conversion path: every campaign promise needs a frictionless fulfilment flow.","Accessibility isn't optional: contrast, targets, and readable type are brand values in interface form."],
 questions:()=>["What does the analytics say about current drop-off points?","What are the technical constraints — platform, CMS, dev capacity?","Which single conversion action defines success for this journey?","Are there existing design-system components or am I starting one?"],
 risks:A=>_flagRisks(A,["Campaign-to-site whiplash: ad promises the interface doesn't keep.","Redesign without data: moving pixels before understanding current behaviour."]),
 deliverables:()=>["Journey map from ad click to conversion","Wireframes → UI designs on the real design system","Prototype for usability validation","Handoff specs + component documentation"],
 missing:A=>_missPick(A,["success","research"],["Analytics access and current funnel data.","Device/browser reality of the actual audience."]),
 next:()=>["Read the analytics before drawing screens.","Prototype the single most valuable journey end-to-end.","Usability-test with five real users before build.","Define the measurement events with dev at design time."]},
"Experiential Designer":{
 focus:A=>[`The physical moment: ${(A.ideas.find(i=>["proof-stunt","partnership-culture"].includes(i.arc))||A.ideas[0]).exp}`,"Content-capture design: every activation is a content factory or a cost centre.","Queue psychology: the experience includes the waiting — design it.","Legacy: what remains after teardown (installation, ritual, story)?"],
 questions:()=>["What are the venue/permit realities and lead times in this market?","Expected footfall and dwell time targets?","What's the capture plan — crew, angles, participant consent?","Weather/systems contingency budget?"],
 risks:A=>_flagRisks(A,["Permit and safety timelines that don't match campaign deadlines.","Instagram-first design that photographs well and experiences poorly."]),
 deliverables:()=>["Experience concept with journey map (approach → participate → share → exit)","Technical drawings, build specs, safety plan","Staffing and run-of-show documentation","Capture plan + post-event content pipeline"],
 missing:A=>_missPick(A,["deadline","budget"],["Venue shortlist with real availability.","Insurance and liability requirements."]),
 next:()=>["Lock venue and permits before creative detail — geography shapes concepts.","Prototype the shareable moment; test with phones in hand.","Design the 10-second version for people who won't stop.","Build the wet-weather/failure plan as a first-class deliverable."]},
"Production Manager":{
 focus:A=>[`Feasibility read: top route is ${A.best3[0].diff} difficulty on a ${(BUDGET_LABELS[A.ctx.budget]||"unspecified").toLowerCase()} — ${A.warns.length?"the report flags real tension here":"schedule is the risk to watch"}.`,`Timeline: ${A.budget.timeline.map(t=>t[0]).join(" → ")}.`,`Hidden costs already identified: ${A.budget.hidden[0]}`,"Vendor architecture: single accountability point or the gaps between vendors eat the margin."],
 questions:()=>["What's immovable: date, budget, or scope? (Pick two.)","Payment terms and PO process — how long does money actually take?","Who signs off at each production gate, with what turnaround?","What's the insurance/compliance baseline for this client?"],
 risks:A=>_flagRisks(A,[`Hidden costs list: ${A.budget.hidden.slice(0,2).join("; ")}.`,"Approval latency: every slow yes compresses the production window."]),
 deliverables:()=>["Master production schedule with critical path","Budget breakdown with contingency lines visible","Vendor contracts and deliverables matrix","Risk register updated weekly"],
 missing:A=>_missPick(A,["deadline","budget","approv"],["Procurement requirements and payment terms.","Existing vendor obligations or preferred-supplier constraints."]),
 next:()=>["Build the backwards schedule from the live date today.","Get quotes with named contingencies, not optimistic bids.","Contract the critical-path vendors first.","Publish the risk register in week one — surprises are a choice."]},
"Client Service Lead":{
 focus:A=>[`Relationship read: a ${A.quality.total}/100 brief means the client needs partnership, not order-taking — the re-brief is your value moment.`,"Stakeholder map: the brief's silence on approvers is the relationship risk.",`Growth lens: this report surfaces ${A.solutions.top.length} solution needs — today's campaign is tomorrow's retainer.`,"Trust currency: raising the hard flags early, kindly, is what separates partners from vendors."],
 questions:()=>["Beyond this project, what does a successful year look like for you personally?","Who above you needs to look good for this to be a win?","What did previous agencies get wrong — and right?","How do you prefer hard news delivered?"],
 risks:A=>_flagRisks(A,["Scope-silence: unmanaged expectations compound into relationship debt.","Single-contact dependency: if your champion leaves, does the relationship?"]),
 deliverables:()=>["Relationship map with influence/interest grid","Account plan: this project → next opportunities","QBR rhythm with value storytelling, not activity lists","Escalation and feedback channels both sides trust"],
 missing:A=>_missPick(A,["approv","previous"],["The client's internal politics — who competes with whom for this budget."]),
 next:A=>["Run the re-brief as a chemistry-building session, not an interrogation.","Map all stakeholders within two weeks; meet the quiet ones.","Send the risks note early — it's a gift wrapped as an email.",`Log the ${A.solutions.top.length} diagnosed needs as pipeline, with dates to raise each.`]},
"Marketing Manager":{
 focus:A=>[`The business case: ${A.bizProblem[0].v.split(".")[0]} — this is what the board hears.`,`Channel logic: ${A.ctx.M?A.ctx.M.platforms.split("·").slice(0,3).join("·"):"per market"} — concentration beats coverage at this budget.`,`Measurement: ${A.deck[7].p.split(".")[0]}.`,`Budget guardrails: ${A.budget.note}`],
 questions:A=>[A.qs[0],"What's the reporting cadence and format leadership actually reads?","Which internal teams must be aligned before external work ships?","What's the approval ceiling I hold vs what escalates?"],
 risks:A=>_flagRisks(A,["Attribution gaps: activity without agreed measurement becomes 'what did we get for that?'","Internal misalignment: sales/product surprises that undercut the campaign promise."]),
 deliverables:()=>["Marketing plan with budget allocation rationale","KPI framework tied to business metrics","Internal alignment brief for sales/product/service teams","Monthly performance narrative for leadership"],
 missing:A=>_missPick(A,["success","budget","competitor"],["Sales data access for closed-loop measurement."]),
 next:()=>["Agree the one number this campaign moves — in writing, with finance.","Brief internal teams before the public sees anything.","Set the measurement baseline this week.","Pre-schedule the leadership narrative moments (launch, mid, results)."]},
"Founder / Business Owner":{
 focus:A=>[`The honest read: ${A.solutions.verdict}`,`Money reality: ${A.budget.note}`,`The one metric: ${A.deck[7].p.split(".")[0]}.`,`Your unfair advantage: ${A.audit.product[0]||"the product act — the strongest marketing is a better product made visible"}.`],
 questions:A=>["What can I promise that my operations can actually keep at 10× volume?",A.qs[0],"Which of these recommendations can I test for almost nothing this month?","What would make me fire this campaign in 60 days?"],
 risks:A=>_flagRisks(A,["Founder-taste trap: building the brand you like instead of the one customers need.","Spreading thin: five channels at 20% beats nothing; one channel at 100% beats five."]),
 deliverables:()=>["The decision: which route, what budget, what success metric","Operational readiness checklist before launch","Weekly numbers ritual (leading indicators, not vanity)","The 'stop rule': pre-agreed criteria for killing what isn't working"],
 missing:A=>A.miss.slice(0,3).concat(["Unit economics headroom — what can you actually afford to acquire a customer for?"]),
 next:A=>[`Start with the cheapest test of “${A.best3[0].title}” — prove the mechanic before scaling spend.`,"Fix the leaks this report found before buying traffic to them.","Put the one metric on a wall you see daily.","Book a 60-day review with the stop rule written down."]}
};

function buildRoleGuide(roleName, customLabel, A){
  const label=(roleName==="Other (custom role)"&&customLabel)?customLabel:roleName;
  const def=ROLES[roleName];
  if(!def){
    return {role:label,custom:true,
      focus:[`Read the Solution Diagnosis first: this brief's strongest signal is ${A.solutions.top[0].name} (${A.solutions.top[0].score}).`,`The core tension to carry into your work: “${A.ctx.ind.emotional}”`,`Top route: “${A.best3[0].title}” — ${A.best3[0].one}`,`Market lens: everything adapts to ${A.ctx.M?A.ctx.M.name:"your market"} — check the Market Intelligence section.`],
      questions:A.qs.slice(0,4),
      risks:_flagRisks(A,[]),
      deliverables:["Define your role's deliverables against the recommended solutions above","Map your dependencies: whose output do you need, who needs yours","Agree your approval chain and rounds","Set your discipline's success metric inside the campaign KPI"],
      missing:A.miss.slice(0,4),
      next:["Extract the sections of this report your discipline owns","Turn the client questions into your kickoff agenda","Flag the risks that touch your lane in writing","Define done: your deliverable list with dates"]};
  }
  return {role:label,custom:false,
    focus:def.focus(A),questions:def.questions(A),risks:def.risks(A),
    deliverables:def.deliverables(A),missing:def.missing(A),next:def.next(A)};
}
