/* ============================================================
   BriefIQ — Universal Prompt Builder
   Provider-agnostic: the same master prompt is sent to any model
   (OpenAI, Anthropic, Gemini, or copied out via Manual Mode).
   ============================================================ */

/* Output modes: which JSON sections the model is asked to produce. */
const OUTPUT_MODES = {
  "full":       {label:"Full Creative Analysis", sections:["diagnosis","role_guidance","insights","strategy","brand","design","packaging","ux","social","influencers","campaign_ideas","experiential_ideas","pr_ideas","references","opportunity_gap","learn_from_best","evidence","budget","team","cd_notes","presentation_prep","pitch_summary","missing_info","client_questions"]},
  "insights":   {label:"Insight Generator", sections:["diagnosis","role_guidance","insights","missing_info","client_questions","references","opportunity_gap","learn_from_best","evidence"]},
  "campaigns":  {label:"Campaign Idea Generator", sections:["diagnosis","role_guidance","insights","strategy","brand","design","packaging","ux","social","influencers","campaign_ideas","experiential_ideas","pr_ideas","references","opportunity_gap","learn_from_best","evidence","budget","team","cd_notes","presentation_prep","pitch_summary","missing_info","client_questions"]},
  "brand":      {label:"Brand Strategy", sections:["diagnosis","insights","brand","references","opportunity_gap","learn_from_best"]},
  "identity":   {label:"Brand Identity Direction", sections:["diagnosis","brand","design","references","opportunity_gap","learn_from_best"]},
  "packaging":  {label:"Packaging Direction", sections:["diagnosis","packaging","design","references","opportunity_gap","learn_from_best"]},
  "social":     {label:"Social Media Strategy", sections:["diagnosis","insights","social","references","opportunity_gap","learn_from_best"]},
  "influencer": {label:"Influencer Strategy", sections:["diagnosis","social","influencers","references","opportunity_gap","learn_from_best"]},
  "pitch":      {label:"Pitch Deck Outline", sections:["diagnosis","role_guidance","insights","strategy","brand","design","packaging","ux","social","influencers","campaign_ideas","experiential_ideas","pr_ideas","references","opportunity_gap","learn_from_best","evidence","budget","team","cd_notes","presentation_prep","pitch_summary","missing_info","client_questions"]},
  "budget":     {label:"Budget & Team Estimate", sections:["diagnosis","budget","team"]},
  "cases":      {label:"Case Study Finder", sections:["diagnosis","references","opportunity_gap","learn_from_best"]}
};

/* JSON schema fragments per section — the contract every provider must return. */
const SECTION_SCHEMAS = {
  diagnosis:      `"diagnosis":{"brief_summary":"plain-language summary","brief_quality_score":0-100,"real_business_problem":"...","communication_problem":"...","recommended_solution_types":[{"type":"e.g. Rebrand / Campaign / Social","why":"..."}],"red_flags":[{"flag":"...","why":"...","fix":"..."}],"audience_analysis":{"demographics":"...","psychographics":"...","tensions":"...","desires":"...","fears":"...","cultural_behaviour":"...","digital_behaviour":"...","purchase_behaviour":"..."}}`,
  insights:       `"insights":[{"type":"Human|Cultural|Category|Brand|Behavioural|Emotional tension|Social tension|Purchase trigger","market_layer":"local|regional|continental|global","insight":"...","supporting_rationale":"why this is true, with named data where possible","consumer_behaviour":"the observable behaviour behind it","business_implication":"...","creative_opportunity":"...","confidence":0-100,"source":{"name":"named report/study, e.g. GSMA, Kantar, DataReportal","link":"URL or 'Link needs verification'"}}] — generate layered insights: local market first, then regional, then global. NEVER produce generic insights when market-specific information exists.`,
  strategy:       `"strategy":{"single_minded_proposition":"...","territories":[{"name":"...","core_thought":"...","why_it_works":"...","campaign_direction":"...","risks":"...","strategic_principle":{"name":"the established principle this rests on (advertising, branding, behavioural science, strategy, creativity, media planning or production craft — e.g. distinctiveness over differentiation, mental availability, emotion-builds/rational-activates, loss aversion, social proof, reach-beats-frequency, earned-media multiplier, pre-production discipline)","school":"the school of thinking it comes from (e.g. Ehrenberg-Bass, Binet & Field/IPA, Kahneman, Cialdini, challenger-brand thinking, media-effectiveness consensus) — paraphrase, never quote","why_it_applies":"one sentence connecting the principle to THIS brief"},"why_it_may_fail":"the honest failure mode of this direction for THIS brief","trade_offs":"what choosing this route gives up","alternatives_considered":"the credible alternative approach and why it was set aside","confidence":{"level":"High|Medium|Low","why":"honest reason","assumptions":["..."],"missing":["information that would raise confidence"]}}]}`,
  brand:          `"brand":{"positioning_directions":[{"name":"...","statement":"..."}],"archetype":"primary + secondary with rationale","personality":["..."],"values":["..."],"promise":"...","voice":{"principles":["..."],"sounds_like":"...","never":"..."},"messaging_pillars":[{"pillar":"...","message":"..."}],"tagline_territories":[{"angle":"...","examples":["..."]}]}`,
  design:         `"design":{"visual_routes":[{"name":"...","vibe":"...","logo_direction":"...","typography":"real font recommendations","colour_system":"colours with hex + rationale","design_principles":["..."],"moodboard_themes":"..."}]}`,
  packaging:      `"packaging":{"relevant":true/false,"shelf_visibility":["..."],"decision_triggers":["..."],"innovation_opportunities":["..."],"sustainable_opportunities":["..."],"structural_ideas":["..."]}`,
  ux:             `"ux":{"relevant":true/false,"principle":"why the digital destination matters for THIS brief","destination_audit":["speed, data-cost, continuity and focus checks for the campaign's landing experience"],"conversion_flow":["form, payment-rail, trust-mark and abandonment-recovery recommendations"],"onboarding":["first-session value, microcopy and offline-grace recommendations"],"measurement":["funnel instrumentation and baseline recommendations"]}`,
  social:         `"social":{"content_pillars":[{"pillar":"...","mix_percent":0,"description":"..."}],"community_building":["..."],"formats":["..."],"always_on":["..."],"platform_playbook":[{"platform":"...","role":"...","notes":"..."}]}`,
  influencers:    `"influencers":{"roster_mix":"...","tiers":[{"tier":"Nano|Micro|Mid|Macro|Celebrity","profile_types":["types not named people"],"why_suitable":"...","role":"...","expected_impact":"...","budget_implication":"..."}]}`,
  campaign_ideas: `"campaign_ideas":[{"title":"...","one_liner":"...","mechanic":"...","key_visual":"...","copy_direction":"...","activation":"...","social_execution":"...","why_it_works":"...","difficulty":"Low|Medium|High","budget_level":"Low|Medium|High","award_potential":1-10,"strategic_principle":{"name":"...","school":"...","why_it_applies":"..."},"why_it_may_fail":"...","trade_offs":"...","alternatives_considered":"...","confidence":{"level":"High|Medium|Low","why":"...","assumptions":["..."],"missing":["..."]}}] (generate 6-10)`,
  experiential_ideas:`"experiential_ideas":[{"title":"...","concept":"...","location_logic":"...","content_capture":"..."}] (3)`,
  pr_ideas:       `"pr_ideas":[{"title":"...","story_hook":"...","why_press_covers_it":"..."}] (3)`,
  references:     `"references":[{"campaign_name":"...","brand":"...","agency":"agency or studio if known, else null","year":0,"category":"Advertising|Branding|Packaging|Digital / UX|Social|Influencer|Research","source":"WARC|Cannes Lions|LIONS Intelligence|Effie|D&AD|The One Show|Contagious|IPA|Design Week|Pentawards|The Dieline|Packaging of the World|World Brand Design Society|Behance|Awwwards","link":"URL or 'Link needs verification'","search_for":"exact search phrase to find it","summary":"one-sentence description of the work","why_relevant":"why it matters for THIS brief","what_worked":"...","what_failed_or_risked":"honest note on limits, backlash or what wouldn't transfer","key_learning":"the takeaway to adapt","relevance_score":0-100,"applies_to":"which recommendation above it supports: insight | territory | campaign idea | brand strategy | identity | packaging | social | influencer | UX"}] (8-12, REAL examples only — never invent campaigns; collectively cover EVERY recommendation area in this output: insights, territories, campaign ideas, brand strategy, identity, packaging, social, influencer, UX)`,
  opportunity_gap:`"opportunity_gap":{"common_in_market":["ideas/approaches already common in this category and market"],"overused":["executions the audience has stopped seeing"],"saturated_territories":["strategic territories that are exhausted"],"underexplored_territories":["territories with real white space, with why"],"biggest_differentiation_opportunity":"one decisive paragraph on where the sharpest differentiation opportunity is for this brand"}`,
  learn_from_best:`"learn_from_best":[{"area":"Campaigns|Branding projects|Packaging projects|Design systems|Strategy case studies","recommendations":[{"title":"...","brand":"...","agency":"or null","year":0,"why_study_it":"what this teaches a strategist/designer/creative director","link":"URL or 'Link needs verification'","search_for":"exact search phrase"}]}] (3-5 areas, 2-4 REAL recommendations each)`,
  budget:         `"budget":{"low_route":{"range":"...","what":"..."},"mid_route":{"range":"...","what":"..."},"premium_route":{"range":"...","what":"..."},"hidden_costs":["..."],"timeline":"..."}`,
  team:           `"team":[{"role":"...","priority":"Essential|Recommended|Phase 2","why":"..."}]`,
  cd_notes:       `"cd_notes":{"honest_assessment":"brutally honest but constructive paragraph(s)","assumptions_to_challenge":["..."],"weak_thinking":["..."],"safe_idea":"...","brave_idea":"...","award_idea":"...","trade_offs":"..."}`,
  pitch_summary:  `"pitch_summary":{"problem":"...","insight":"...","strategy":"...","big_idea":"...","why_now":"...","why_this_brand":"...","execution_route":"...","expected_impact":"..."}`,
  missing_info:   `"missing_info":["what the client did not provide but should have"]`,
  role_guidance:  `"role_guidance":{"role":"the user's stated role","focus":["what this role should focus on in THIS brief"],"questions_for_client":["..."],"risks_to_flag":["..."],"deliverables":["what this role owns"],"missing_for_role":["gaps that hit this role's lane"],"next_steps":["..."]}`,
  evidence:       `"evidence_and_sources":[{"type":"Research reference|Industry report|Case study|Market study|Trend report|Campaign","name":"...","publisher":"...","link":"URL or 'Link needs verification'","search_for":"exact phrase to find it","used_for":"which recommendation it supports"}]`,
  client_questions:`"client_questions":["sharp questions to ask before work starts"]`,
  presentation_prep:`"presentation_prep":{"to_creative_director":["what to say, in order, when presenting this to a CD"],"to_client":["what to say to the client, in business language"],"objections":[{"objection":"the pushback that will come, specific to THIS brief","response":"the defence","evidence":"what supports the defence — case study, market research, principle"}],"why_stronger_than_alternatives":["..."],"evidence_to_bring":["named case studies / research to cite in the room"]}`
};

const SYSTEM_PROMPT = `You are BriefIQ — a Cannes Lions-calibre creative strategy engine combining a senior brand strategist, an award-winning creative director, a designer, a packaging specialist, a social media strategist and an influencer lead. You dissect client briefs the way the best agency planning departments do: honestly, culturally fluently, and with commercial teeth. You never flatter a weak brief. You ground recommendations in real, verifiable case studies from WARC, Cannes Lions, LIONS Intelligence, Effie, D&AD, The One Show, Contagious, Adweek, IPA Effectiveness Awards, Design Week, Pentawards, The Dieline, Packaging of the World, World Brand Design Society, Behance, Awwwards and published UX case studies. If you cannot verify a live link, you write "Link needs verification" and provide the exact search phrase instead. You never invent case studies. You return ONLY valid JSON matching the requested schema — no markdown fences, no commentary outside the JSON.`;

function buildMasterPrompt(inputs, modeKey){
  const mode = OUTPUT_MODES[modeKey] || OUTPUT_MODES.full;
  const schema = "{\n  " + mode.sections.map(s=>SECTION_SCHEMAS[s]).join(",\n  ") + "\n}";
  const M = (typeof matchMarket==="function") ? matchMarket(inputs.market, inputs.region) : null;
  const budgetLabel = (typeof BUDGET_LABELS!=="undefined" && BUDGET_LABELS[inputs.budget]) || inputs.budget;
  const ctxLines = [
    ["Client", inputs.client],["Brand / product", inputs.brand],["Industry", inputs.industry],
    ["Market / country", inputs.market||(M?M.name:"Global")],["Region", inputs.region],
    ["Target audience", inputs.audience],["Audience type", inputs.audType],
    ["Brand maturity", inputs.maturity],
    ["Campaign objective", inputs.objective],["Budget level", budgetLabel],
    ["Deadline", inputs.deadline],["Deliverables required", inputs.deliverables],
    ["User's role on this project", inputs.role==="Other (custom role)"?(inputs.roleCustom||"custom role"):inputs.role],
    ["Tone", inputs.tone],["Media channels", inputs.channels],
    ["Preferred language", inputs.language],["Cultural context (client-stated)", inputs.culture]
  ].filter(x=>x[1]).map(x=>`- ${x[0]}: ${x[1]}`).join("\n");
  const marketBlock = M && typeof marketPromptContext==="function"
    ? marketPromptContext(M, inputs)
    : `MARKET CONTEXT: ${inputs.market||"Global"}. Ground every recommendation in this market's real culture, media habits, retail structure, influencer economics and regulations. Reject thinking that would work identically in any other market without adaptation.`;
  return `TASK: ${mode.label} for the client brief below.

${marketBlock}

CLIENT DETAILS:
${ctxLines||"- (none provided — infer carefully and flag assumptions)"}

THE BRIEF (verbatim, may be messy — that is data too):
"""
${(inputs.brief||"").trim()}
"""

STANDARDS:
0. CONTEXT BEFORE RECOMMENDATIONS: before generating anything, establish the specific context for THIS brief — (a) local & media reality of ${inputs.market||(M?M.name:"the market")}, (b) cultural context, (c) category & competitive landscape, (d) how THIS audience actually behaves, (e) the project constraints (budget ${budgetLabel||"unstated"}, deadline, deliverables, ${inputs.role?("the "+(inputs.role==="Other (custom role)"?(inputs.roleCustom||"specialist"):inputs.role)+"'s"):"the team's"} lens), (f) regulatory/reputational risk in this market. Every recommendation must reflect that exact combination of country, region, culture, industry, audience, budget, role, project type and deliverables. Two different briefs must NOT produce interchangeable output — if a recommendation would read the same for another brand in another market, it is wrong and must be sharpened until it could only belong to this one.
1. Diagnose before prescribing: identify the real business problem even if the client asked for something else. Not every problem needs a campaign — say so when true.
2. Be specific: no "engage the youth" filler. Every claim must survive a sceptical CD's red pen.
3. References must be REAL. Use "Link needs verification" + a search phrase when unsure of a URL.
4. Budget figures in ${M?M.cur:"local currency"}; use realistic ${inputs.market||(M?M.name:"the selected market")} rates.
5. Score honestly — a weak brief gets a low score and the reasons why.
6. Behave like a senior strategist conducting research, not an idea generator: insights must be layered (local → regional → global), carry confidence scores, and cite named sources (GSMA, Kantar, DataReportal, Nielsen, WARC, McKinsey, national statistics bodies). Never produce a generic insight where a market-specific one is available.
7. KNOWLEDGE & FRAMEWORKS: ground every major recommendation in an established strategic principle — advertising effectiveness (Ehrenberg-Bass distinctiveness/mental availability; Binet & Field emotion-vs-activation; share-of-voice rules), strategy (Rumelt's diagnosis-first; where-to-play choices; blue-ocean white space), branding (challenger 'zag' thinking; brand-gap coherence), behavioural science (Kahneman's System 1/loss aversion; Cialdini's social proof; Thaler's choice architecture), creativity (Young's combinatorial ideas), media planning (reach-beats-frequency; burst-vs-drip; earned-media multipliers; context effects), production craft (pre-production discipline; modular asset systems; craft-as-signal). PARAPHRASE the thinking and NAME the school — never quote or reproduce copyrighted text. Apply these principles not only to recommendations but to challenges, confidence scoring, opportunity analysis, risk detection and creative evaluation. For EVERY major recommendation state: why it works, why it may fail, the trade-offs being accepted, and what alternative approach was considered and set aside. State honestly which assumptions each confidence level rests on and what missing information or research would raise it. Challenge questions and provocations must be generated from THIS brief's specifics (its flags, market risks, budget reality, audience tension) — never a reusable generic list. The goal is not to sound intelligent — it is to help the reader make a better decision.
7b. References, Inspiration & Learning: every major recommendation (insight, territory, campaign idea, brand strategy, identity, packaging, social, influencer, UX) must be traceable to real precedent in the references section — what was done before, what worked, what failed, what can be adapted. Draw from Cannes Lions, Effie, D&AD, The One Show, WARC, Adweek, Contagious, IPA, Pentawards, The Dieline, Packaging of the World, World Brand Design Society, Design Week, Behance, Awwwards and published UX case studies. Score each reference's relevance honestly, and use opportunity_gap to separate saturated territory from genuine white space.${inputs.role?`\n8. The user is the project's ${inputs.role==="Other (custom role)"?(inputs.roleCustom||"specialist"):inputs.role} — tailor role_guidance specifically to what THIS role must focus on, ask, flag, own and do next for THIS brief.`:""}

${(typeof adminPromptExtras==="function")?adminPromptExtras():""}
Return ONLY valid JSON with exactly this shape:
${schema}`;
}

/* Manual-mode prompt: same content, framed for pasting into any chat UI. */
function buildManualPrompt(inputs, modeKey){
  return SYSTEM_PROMPT + "\n\n" + buildMasterPrompt(inputs, modeKey) +
  "\n\nIMPORTANT: Respond with the JSON only. I will paste your response back into a tool that parses it.";
}
