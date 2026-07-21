/* BriefIQ connector — OpenAI (ChatGPT).
   Contract: async call({system, user, key, model?}) -> {ok, provider, model, text, error?}
   NOTE (production): route through a serverless proxy so keys never live in the browser. */
const ConnectorOpenAI = {
  id:"openai", label:"ChatGPT (OpenAI)", defaultModel:"gpt-5.1",
  needsKey:true, keyHint:"sk-…  (platform.openai.com/api-keys)",
  async call({system, user, key, model}){
    /* platform-key path: paid plans route through the serverless proxy (/api/ai);
       bring-your-own-key below stays fully client-side — that's a feature. */
    if(!key && window.BriefIQBackend && BriefIQBackend.aiProxy()){
      const r=await BriefIQBackend.api("/api/ai",{method:"POST",body:{provider:this.id,system,user,model:model||this.defaultModel}});
      return r.data && typeof r.data.ok==="boolean" ? r.data : {ok:false,provider:this.id,error:"Proxy error "+r.status};
    }
    if(!key) return {ok:false, provider:this.id, error:"No OpenAI API key set (AI Settings)."};
    try{
      const res = await fetch("https://api.openai.com/v1/chat/completions",{
        method:"POST",
        headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},
        body:JSON.stringify({
          model: model||this.defaultModel,
          response_format:{type:"json_object"},
          temperature:0.8,
          max_tokens:4096,
          messages:[{role:"system",content:system},{role:"user",content:user}]
        })
      });
      if(!res.ok){const e=await res.text();return {ok:false,provider:this.id,error:`OpenAI ${res.status}: ${e.slice(0,180)}`}}
      const data = await res.json();
      return {ok:true, provider:this.id, model:data.model, text:data.choices?.[0]?.message?.content||"",
        usage:{in:data.usage?.prompt_tokens||0, out:data.usage?.completion_tokens||0}};
    }catch(e){return {ok:false, provider:this.id, error:"Network/CORS error: "+e.message}}
  }
};
