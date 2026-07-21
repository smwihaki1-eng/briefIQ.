/* ============================================================
   BriefIQ — AI Routing Engine
   One interface, many providers. Add a provider by registering
   an object with {id, label, needsKey, call({system,user,key})}.
   ============================================================ */
const AIRouter = {
  providers:{},
  register(c){ this.providers[c.id]=c; },
  /* MIGRATION POINT — if BriefIQ ever becomes hosted/multi-user:
     move key handling server-side (per-user encrypted vault or pass-through
     proxy). NEVER store other users' API keys in shared client storage or
     any shared database in plain text. Today this is a single-user,
     browser-only tool: localStorage is the honest, documented trade-off. */
  keys(){
    try{ return JSON.parse(localStorage.getItem("briefiq_keys")||"{}") }catch(e){ return {} }
  },
  saveKeys(k){ localStorage.setItem("briefiq_keys", JSON.stringify(k)); },
  configured(){ const k=this.keys(); return Object.values(this.providers).filter(p=>k[p.id]); },

  /* --- single provider --- */
  async run(providerId, inputs, modeKey){
    const p=this.providers[providerId];
    if(!p) return {ok:false, provider:providerId, error:"Unknown provider."};
    const raw = await p.call({
      system: SYSTEM_PROMPT,
      user: buildMasterPrompt(inputs, modeKey),
      key: this.keys()[providerId]
    });
    return this.normalise(raw);
  },

  /* --- compare N providers / run all configured, in parallel --- */
  async compare(providerIds, inputs, modeKey){
    const results = await Promise.allSettled(providerIds.map(id=>this.run(id, inputs, modeKey)));
    return results.map((r,i)=> r.status==="fulfilled" ? r.value :
      {ok:false, provider:providerIds[i], error:String(r.reason).slice(0,200)});
  },
  async runAll(inputs, modeKey){
    const ids=this.configured().map(p=>p.id);
    if(!ids.length) return [{ok:false, provider:"none", error:"No API keys configured. Use Manual Mode or the built-in engine."}];
    return this.compare(ids, inputs, modeKey);
  },

  /* --- output normaliser: any provider's text -> one consistent shape --- */
  normalise(raw){
    if(!raw.ok) return raw;
    const parsed = this.parseJSON(raw.text);
    return {
      ok: !!parsed, provider: raw.provider, model: raw.model,
      json: parsed, text: raw.text, usage: raw.usage||null,
      error: parsed ? null : "Model returned unparseable output — shown as raw text.",
      meta:{ receivedAt:new Date().toISOString(), sections: parsed?Object.keys(parsed):[] }
    };
  },
  parseJSON(text){
    if(!text) return null;
    let t = text.trim()
      .replace(/^```(?:json)?/i,"").replace(/```$/,"").trim();
    // salvage: first { to last }
    const a=t.indexOf("{"), b=t.lastIndexOf("}");
    if(a>=0 && b>a) t=t.slice(a,b+1);
    try{ return JSON.parse(t) }catch(e){}
    try{ return JSON.parse(t.replace(/,\s*([}\]])/g,"$1")) }catch(e){}  // trailing commas
    return null;
  }
};
AIRouter.register(ConnectorOpenAI);
AIRouter.register(ConnectorAnthropic);
AIRouter.register(ConnectorGemini);
