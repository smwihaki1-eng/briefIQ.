/* BriefIQ connector — Google Gemini.
   Contract: async call({system, user, key, model?}) -> {ok, provider, model, text, error?} */
const ConnectorGemini = {
  id:"gemini", label:"Gemini (Google)", defaultModel:"gemini-2.5-pro",
  needsKey:true, keyHint:"AIza…  (aistudio.google.com/apikey)",
  async call({system, user, key, model}){
    /* platform-key path: paid plans route through the serverless proxy (/api/ai);
       bring-your-own-key below stays fully client-side — that's a feature. */
    if(!key && window.BriefIQBackend && BriefIQBackend.aiProxy()){
      const r=await BriefIQBackend.api("/api/ai",{method:"POST",body:{provider:this.id,system,user,model:model||this.defaultModel}});
      return r.data && typeof r.data.ok==="boolean" ? r.data : {ok:false,provider:this.id,error:"Proxy error "+r.status};
    }
    if(!key) return {ok:false, provider:this.id, error:"No Gemini API key set (AI Settings)."};
    const m = model||this.defaultModel;
    try{
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          systemInstruction:{parts:[{text:system}]},
          contents:[{role:"user",parts:[{text:user}]}],
          generationConfig:{responseMimeType:"application/json",maxOutputTokens:8192,temperature:0.8}
        })
      });
      if(!res.ok){const e=await res.text();return {ok:false,provider:this.id,error:`Gemini ${res.status}: ${e.slice(0,180)}`}}
      const data = await res.json();
      return {ok:true, provider:this.id, model:m, text:data.candidates?.[0]?.content?.parts?.[0]?.text||"",
        usage:{in:data.usageMetadata?.promptTokenCount||0, out:data.usageMetadata?.candidatesTokenCount||0}};
    }catch(e){return {ok:false, provider:this.id, error:"Network/CORS error: "+e.message}}
  }
};
