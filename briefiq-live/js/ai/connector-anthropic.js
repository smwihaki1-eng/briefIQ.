/* BriefIQ connector — Anthropic (Claude).
   Contract: async call({system, user, key, model?}) -> {ok, provider, model, text, error?}
   Anthropic supports direct browser calls with the dangerous-direct-browser-access header;
   for production, still prefer a serverless proxy. */
const ConnectorAnthropic = {
  id:"anthropic", label:"Claude (Anthropic)", defaultModel:"claude-sonnet-5",
  needsKey:true, keyHint:"sk-ant-…  (console.anthropic.com)",
  async call({system, user, key, model}){
    /* platform-key path: paid plans route through the serverless proxy (/api/ai);
       bring-your-own-key below stays fully client-side — that's a feature. */
    if(!key && window.BriefIQBackend && BriefIQBackend.aiProxy()){
      const r=await BriefIQBackend.api("/api/ai",{method:"POST",body:{provider:this.id,system,user,model:model||this.defaultModel}});
      return r.data && typeof r.data.ok==="boolean" ? r.data : {ok:false,provider:this.id,error:"Proxy error "+r.status};
    }
    if(!key) return {ok:false, provider:this.id, error:"No Anthropic API key set (AI Settings)."};
    try{
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{
          "content-type":"application/json",
          "x-api-key":key,
          "anthropic-version":"2023-06-01",
          "anthropic-dangerous-direct-browser-access":"true"
        },
        body:JSON.stringify({
          model: model||this.defaultModel,
          max_tokens:4096,
          system: system,
          messages:[{role:"user",content:user}]
        })
      });
      if(!res.ok){const e=await res.text();return {ok:false,provider:this.id,error:`Anthropic ${res.status}: ${e.slice(0,180)}`}}
      const data = await res.json();
      return {ok:true, provider:this.id, model:data.model, text:data.content?.[0]?.text||"",
        usage:{in:data.usage?.input_tokens||0, out:data.usage?.output_tokens||0}};
    }catch(e){return {ok:false, provider:this.id, error:"Couldn't reach api.anthropic.com from this browser (often CORS/network, not your key). Manual Mode always works: copy the Master Prompt into claude.ai and paste the JSON back. ("+e.message+")"}}
  }
};
