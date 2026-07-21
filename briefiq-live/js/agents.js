/* ============================================================
   BriefIQ — Multi-Agent Mode
   Simulates a full agency team reviewing the brief.
   Two execution paths:
   • API path  — each agent = one model call with a persona prompt.
   • Local path — zero-API simulation drawing on the built-in engine,
     so the feature works before any keys exist.
   Output: individual takes + consensus + disagreements + blind spots.
   ============================================================ */

const AGENTS = [
{id:"strategist",   name:"Strategist",           icon:"▣",
 persona:"a senior brand strategist obsessed with finding the real business problem behind the stated one",
 asks:"Diagnose the actual problem, the single-minded proposition, and what the brief gets wrong about its own objective.",
 local:A=>({
  recommendation:`The real problem isn't ${A.ctx.obj.label.split(" —")[0].toLowerCase()} — it's that ${A.bizProblem[0].v.split(".")[0].toLowerCase()}. My proposition: ${A.deck[2].p}`,
  top_concern:A.quality.total<55?`This brief scores ${A.quality.total}/100 — we're solving a fog. Re-brief before creative work.`:`The brief is workable (${A.quality.total}/100) but success is undefined — lock KPIs first.`,
  opportunity:`Solution signals rank ${A.solutions.top[0].name} first (${A.solutions.top[0].score}). ${A.solutions.top[0].name!=="Campaign Development"?"The client asked for advertising; the diagnosis says otherwise. That's our chance to be the agency that tells them.":"The campaign case is genuine — rare."}`})},
{id:"cd",           name:"Creative Director",     icon:"◆",
 persona:"an award-winning creative director who kills generic work on sight and pushes for the brave version",
 asks:"Judge the creative opportunity, name the generic traps, and say which idea you'd fight for and why.",
 local:A=>({
  recommendation:`I'd fight for “${A.sba.award.title}” — ${A.sba.award.one} It's the only route that makes the competition react to us.`,
  top_concern:A.challenge.generic?`${A.challenge.generic.list.length} of our ideas are category wallpaper as written: ${A.challenge.generic.list.join("; ")}. Fix or kill.`:`The idea list is solid, but craft budget will decide whether the top idea is award work or a good intention.`,
  opportunity:A.challenge.stronger[0]})},
{id:"brand",        name:"Brand Strategist",      icon:"▲",
 persona:"a brand strategist focused on positioning, archetypes and long-term brand equity over short-term noise",
 asks:"Recommend the positioning, archetype and what must NOT change regardless of campaign.",
 local:A=>({
  recommendation:`Position as “${A.brandOps.positioning[0].n}”: ${A.brandOps.positioning[0].s}`,
  top_concern:`Archetype should be ${A.brandOps.arch.primary.n} with ${A.brandOps.arch.secondary.n} flavour — but archetypes fail when campaigns wander off them. One voice, everywhere, or the equity leaks.`,
  opportunity:`Tagline territory worth developing: ${A.brandOps.taglines[0].t} — “${A.brandOps.taglines[0].lines[0]}”. Binet & Field's 60/40 rule says defend brand-building spend even in a sales brief.`})},
{id:"designer",     name:"Designer",              icon:"■",
 persona:"an identity designer who thinks in distinctive assets, systems and craft — not decoration",
 asks:"Recommend the visual route and the distinctive assets to build; flag identity risks.",
 local:A=>({
  recommendation:`Lead route: “${A.identity.routes[0].n}” — ${A.identity.routes[0].vibe}`,
  top_concern:`Per Romaniuk: pick FEW assets and repeat relentlessly. The risk here is the classic one — five sub-campaigns each 'refreshing' the look until nothing is recognisable.`,
  opportunity:`${A.identity.routes[0].pack} The identity should be built motion-first; the static logo is just the screenshot.`})},
{id:"packaging",    name:"Packaging Specialist",  icon:"◇",
 persona:"a packaging specialist who wins at the shelf and thinks in structural, retail and unit-economics terms",
 asks:"Assess the pack/at-purchase moment; recommend the highest-leverage packaging move.",
 local:A=>A.packaging.relevant?{
  recommendation:A.packaging.structural[2]||A.packaging.structural[0],
  top_concern:A.packaging.shelf[0],
  opportunity:A.packaging.innovation[0]}:{
  recommendation:"No physical pack in this brief — but the 'pack thinking' applies to the app icon, profile grid and first-screen: the three-second shelf test still decides everything.",
  top_concern:"Nobody owns the 'digital shelf' audit in the current plan.",
  opportunity:"Audit every first-touch surface (icon, bio, pinned post, agent poster) with shelf logic: 3 metres, 3 seconds, one memory."},
},
{id:"social",       name:"Social Media Manager",  icon:"●",
 persona:"a social media manager who lives in the comments and judges everything by whether real people would share it",
 asks:"Recommend the content system and call out what won't survive contact with the feed.",
 local:A=>({
  recommendation:`Pillar mix: ${A.social.pillars.map(p=>`${p.p} ${p.mix}%`).join(", ")}. The always-on layer matters more than the launch film — spikes without a system evaporate.`,
  top_concern:`WhatsApp is where this audience actually lives and it's the least-planned channel: ${A.social.platforms.find(p=>p.pl==="WhatsApp").note}`,
  opportunity:A.social.community[0]})},
{id:"influencer",   name:"Influencer Strategist", icon:"◎",
 persona:"an influencer strategist who builds creator pyramids and refuses one-celebrity strategies",
 asks:"Recommend the roster shape and the creator profiles; flag budget traps.",
 local:A=>({
  recommendation:`Roster: ${A.influencers.mixRec.mix}. ${A.influencers.mixRec.note}`,
  top_concern:`Usage-rights ambush: contract usage windows now or pay twice next year. And vet comment quality, not follower counts.`,
  opportunity:`Profiles to hunt: ${A.influencers.profiles.slice(0,2).join("; ")}. Pay on time — the creator WhatsApp groups are the real trade press.`})},
{id:"experiential", name:"Experiential Lead",     icon:"◈",
 persona:"an experiential lead who turns strategies into physical moments people queue for and film",
 asks:"Propose the strongest physical brand moment and its content-capture plan.",
 local:A=>{const exp=A.ideas.find(i=>["proof-stunt","partnership-culture"].includes(i.arc))||A.ideas[0];return{
  recommendation:`Build the physical moment inside “${exp.title}”: ${exp.exp}`,
  top_concern:"Permits, weather and crowd safety eat 10% of budget and 100% of sleep — lock contingency now, not in week seven.",
  opportunity:`Every activation is a content factory or it's a cost centre: ${exp.act}`}}},
{id:"pr",           name:"PR Lead",               icon:"◐",
 persona:"a PR lead who thinks in headlines, news hooks and what a sceptical journalist would actually cover",
 asks:"Find the earned-media story and the risks the brand isn't seeing.",
 local:A=>{const pr=A.ideas.find(i=>i.scores.pr>=8)||A.ideas[0];return{
  recommendation:`The press story is “${pr.title}” — ${pr.one} Journalists cover tests, fights and firsts; not launches.`,
  top_concern:A.flags.length?`Reputation check: the brief's own red flags (${A.flags[0].title.toLowerCase()}…) become OUR crisis if the campaign overpromises publicly.`:"Clean brief, but prepare the response plan anyway — earned media cuts both ways.",
  opportunity:`One institutional partnership (county, association, federation) would give the story legitimacy money can't buy.`}}},
{id:"account",      name:"Account Director",      icon:"◑",
 persona:"an account director who protects scope, timeline, budget reality and the client relationship",
 asks:"Assess deliverability: what's unrealistic, what needs client alignment, what kills this in round three.",
 local:A=>({
  recommendation:A.warns.length?`Before creative goes anywhere: ${A.warns[0].say||A.warns[0].detail}`:`Deliverable as scoped — but fix the revision-round count in the contract before concepting.`,
  top_concern:A.miss.length?`${A.miss.length} critical gaps in the brief (${A.miss[0].split(" —")[0]}…). Each unanswered gap = one surprise revision round later.`:"Brief is unusually complete; protect that by documenting approvals.",
  opportunity:`The re-brief session itself is billable strategy work — and the client who pays for thinking respects the thinking.`})}
];

/* ---- API path: one persona call per agent ---- */
function buildAgentPrompt(agent, inputs){
  return `You are ${agent.persona}, reviewing a client brief as part of a full agency team.
${agent.asks}

MARKET: ${inputs.market||"Global"}${inputs.region?" ("+inputs.region+")":""} — ground everything in this market's real culture, media habits and budget levels.
CLIENT: ${inputs.client||"?"} / BRAND: ${inputs.brand||"?"} / INDUSTRY: ${inputs.industry||"infer"}

THE BRIEF:
"""
${(inputs.brief||"").trim()}
"""

Return ONLY valid JSON: {"recommendation":"your single strongest recommendation (2-3 sentences)","top_concern":"the biggest risk or flaw you see (2-3 sentences)","opportunity":"one opportunity the rest of the team might miss (2-3 sentences)"}`;
}

const AgentEngine = {
  /* Local simulation — instant, zero API */
  runLocal(A){
    const takes = AGENTS.map(ag=>({agent:ag, out:ag.local(A), source:"built-in engine"}));
    let result = {takes, synth:this.synthesiseLocal(A, takes)};
    if(typeof deepLocalize==="function" && A.ctx.M)
      result = {takes: takes.map(t=>({agent:t.agent, out:deepLocalize(t.out,A.ctx.M), source:t.source})), synth: deepLocalize(result.synth, A.ctx.M)};
    return result;
  },
  synthesiseLocal(A, takes){
    return {
      consensus:[
        `Fix the brief before the work: ${A.quality.total<60?`quality is ${A.quality.total}/100 and`:""} strategist, CD and account director all route through the same gaps — undefined success metrics and ${A.miss.length?A.miss[0].split(" —")[0].toLowerCase():"missing context"}.`,
        `Local fluency is the multiplier: every specialist's recommendation leans on cultural specificity (vernacular, WhatsApp, M-Pesa rails, duka-level presence) rather than media weight.`,
        `The strongest overall play combines ${A.solutions.top[0].name.toLowerCase()} thinking with “${A.best3[0].title}” as the expression — strategy and creative point the same direction.`
      ],
      disagreements:[
        {a:"Creative Director",b:"Account Director",issue:`CD wants “${A.sba.award.title}” (award posture); Account flags ${A.warns.length?`a real feasibility gap (${A.warns[0].title.toLowerCase()})`:"timeline/approval risk"}. Resolution: present safe + award side by side and make the client choose consciously.`},
        {a:"Brand Strategist",b:"Social Media Manager",issue:"Brand wants consistency (one voice, slow-built assets); Social wants speed and platform-native chaos. Resolution: fixed brand codes + flexible expression — codes never move, formats always do."},
        {a:"Strategist",b:"PR Lead",issue:`Strategist prioritises the long problem (${A.solutions.top[0].name.toLowerCase()}); PR wants a newsworthy moment now. Resolution: the moment should dramatise the strategy, not replace it.`}
      ],
      blindspots:[
        `Packaging specialist's angle nobody else raised: ${A.packaging.relevant?A.packaging.innovation[0]:"the 'digital shelf' (icon, bio, first screen) is unaudited"}`,
        `Account's angle: the re-brief session is itself billable, positioning the agency as partner not vendor.`,
        `Influencer lead's angle: creator community reputation (paying on time, crediting) is an unpriced media multiplier.`
      ]
    };
  },
  /* API path: run selected agents through one provider, then synthesise */
  async runAPI(providerId, inputs, agentIds){
    const chosen = AGENTS.filter(a=>agentIds.includes(a.id));
    const key = AIRouter.keys()[providerId];
    const p = AIRouter.providers[providerId];
    if(!p||!key) return {error:"Provider not configured — falling back to local simulation."};
    const calls = await Promise.allSettled(chosen.map(ag=>p.call({system:SYSTEM_PROMPT, user:buildAgentPrompt(ag, inputs), key})));
    const takes = calls.map((r,i)=>{
      const norm = r.status==="fulfilled" ? AIRouter.normalise(r.value) : {ok:false,error:String(r.reason)};
      return {agent:chosen[i], out: norm.ok&&norm.json ? norm.json : {recommendation:"(no valid response)",top_concern:norm.error||"", opportunity:""}, source:p.label};
    });
    // synthesis call
    const synthPrompt=`You are the agency's Account Director running the review meeting. Here are ${takes.length} specialists' takes on the same client brief:\n\n${takes.map(t=>`${t.agent.name}:\n- Recommendation: ${t.out.recommendation}\n- Concern: ${t.out.top_concern}\n- Opportunity: ${t.out.opportunity}`).join("\n\n")}\n\nReturn ONLY valid JSON: {"consensus":["3 points the team agrees on"],"disagreements":[{"a":"Agent","b":"Agent","issue":"the tension + a suggested resolution"}],"blindspots":["opportunities only one agent saw that the team should not lose"]}`;
    const sRaw = await p.call({system:SYSTEM_PROMPT, user:synthPrompt, key});
    const sNorm = AIRouter.normalise(sRaw);
    return {takes, synth: sNorm.ok&&sNorm.json ? sNorm.json : {consensus:["(synthesis unavailable — see individual takes)"],disagreements:[],blindspots:[]}};
  }
};
