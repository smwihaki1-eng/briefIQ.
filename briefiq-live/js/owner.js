/* ============================================================
   BriefIQ — Owner / Admin layer
   One platform, two workspaces:
     · "admin"  — BriefIQ Admin (owner-only: experimental features,
                  prompt editing, reference libraries, frameworks,
                  pricing, analytics, feature releases)
     · "user"   — BriefIQ User Platform (polished, live features only)
   All owner data is localStorage-backed and mirrors a REST backend:
   swap OwnerStore.read/write for fetch() calls and the shapes hold.
   NOTE: this is client-side gating — enough to separate the owner
   workspace from the customer experience in one browser/deployment,
   but real multi-user security needs a server. The schema is ready.
   ============================================================ */

const OwnerStore = {
  read(key, fallback){ try{ const v=JSON.parse(localStorage.getItem(key)); return v==null?fallback:v }catch(e){ return fallback } },
  write(key, val){ localStorage.setItem(key, JSON.stringify(val)); },
  KEYS:{
    owner:      "briefiq_owner",           // {passHash, createdAt}
    workspace:  "briefiq_workspace",       // "admin" | "user"
    usage:      "briefiq_usage_v1",        // [{type,at,meta}]
    favs:       "briefiq_favs",            // [{projectId,title,note,at}]
    refs:       "briefiq_admin_refs",      // custom reference library (merged into engine CASES)
    frameworks: "briefiq_admin_frameworks",// custom strategic territories (merged into TERRITORIES)
    models:     "briefiq_admin_models",    // strategic models (injected into AI instructions)
    sources:    "briefiq_admin_sources",   // research + inspiration sources (injected into AI instructions)
    prompts:    "briefiq_admin_prompts",   // custom prompt templates
    ai:         "briefiq_admin_ai",        // {instructions} — appended to every AI prompt
    pricing:    "briefiq_admin_pricing",   // {plans:[{plan,amount,per,features[],cta,hot,badge}]}
    notes:      "briefiq_admin_notes",     // [{id,title,body,at}]
    flags:      "briefiq_flags",           // [{id,name,desc,status:draft|testing|approved|live,at}]
    users:      "briefiq_admin_users"      // [{id,name,email,role,plan,permissions[],status}]
  }
};

/* ---------------- OWNER GATE ---------------- */
const Owner = {
  async hash(s){
    if(crypto && crypto.subtle){
      const b=await crypto.subtle.digest("SHA-256", new TextEncoder().encode("briefiq·"+s));
      return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
    }
    let h=0; for(let i=0;i<s.length;i++){h=(h<<5)-h+s.charCodeAt(i);h|=0} return "f"+h; // ancient-browser fallback
  },
  exists(){ return !!OwnerStore.read(OwnerStore.KEYS.owner, null); },
  async setup(pass){
    const rec={passHash: await this.hash(pass), createdAt:new Date().toISOString()};
    OwnerStore.write(OwnerStore.KEYS.owner, rec);
    sessionStorage.setItem("briefiq_owner_session","1");
    return true;
  },
  async unlock(pass){
    const rec=OwnerStore.read(OwnerStore.KEYS.owner, null);
    if(!rec) return false;
    const ok=(await this.hash(pass))===rec.passHash;
    if(ok) sessionStorage.setItem("briefiq_owner_session","1");
    return ok;
  },
  lock(){ sessionStorage.removeItem("briefiq_owner_session"); },
  isUnlocked(){ return sessionStorage.getItem("briefiq_owner_session")==="1"; }
};

/* ---------------- WORKSPACES ---------------- */
const Workspace = {
  get(){ return (Owner.isUnlocked() && OwnerStore.read(OwnerStore.KEYS.workspace,"user")==="admin") ? "admin" : "user"; },
  set(ws){ OwnerStore.write(OwnerStore.KEYS.workspace, ws==="admin"?"admin":"user"); },
  isAdmin(){ return this.get()==="admin"; }
};

/* ---------------- FEATURE RELEASE SYSTEM ----------------
   Lifecycle: draft → testing → approved → live.
   draft:    visible only inside the Owner Dashboard (build stage)
   testing:  runs in the Admin workspace only (private testing)
   approved: still admin-only — cleared for release, one click from live
   live:     visible to every user on the public platform            */
const Features = {
  all(){ return OwnerStore.read(OwnerStore.KEYS.flags, []); },
  get(id){ return this.all().find(f=>f.id===id); },
  save(list){ OwnerStore.write(OwnerStore.KEYS.flags, list); },
  upsert(f){
    const list=this.all(); const i=list.findIndex(x=>x.id===f.id);
    f.at=new Date().toISOString();
    if(i>=0) list[i]=Object.assign(list[i],f); else list.push(f);
    this.save(list); return f;
  },
  remove(id){ this.save(this.all().filter(f=>f.id!==id)); },
  setStatus(id,status){ const f=this.get(id); if(f){f.status=status; this.upsert(f);} },
  /* the one gate the app calls */
  isOn(id){
    const f=this.get(id);
    if(!f) return false;
    if(f.status==="live") return true;
    if((f.status==="testing"||f.status==="approved") && Workspace.isAdmin()) return true;
    return false;
  },
  /* first-run seed: one real experimental feature to prove the pipeline */
  seed(){
    if(this.all().length) return;
    this.save([{id:"export-json",name:"Export JSON (raw analysis)",desc:"Adds an 'Export JSON' button to the Export section — downloads the full analysis object for pipelines/backends. Test it in the Admin workspace, then push live.",status:"testing",at:new Date().toISOString()}]);
  }
};

/* ---------------- USAGE ANALYTICS ---------------- */
const Usage = {
  log(type, meta){
    const list=OwnerStore.read(OwnerStore.KEYS.usage, []);
    list.push({type, at:new Date().toISOString(), meta:meta||{}});
    if(list.length>5000) list.splice(0, list.length-5000);
    OwnerStore.write(OwnerStore.KEYS.usage, list);
  },
  all(){ return OwnerStore.read(OwnerStore.KEYS.usage, []); },
  count(type){ return this.all().filter(e=>e.type===type).length; },
  byKey(type, key){
    const m={};
    this.all().filter(e=>e.type===type).forEach(e=>{const k=(e.meta&&e.meta[key])||"—"; m[k]=(m[k]||0)+1});
    return m;
  },
  byDay(days=14){
    const m={}; const now=Date.now();
    for(let i=days-1;i>=0;i--){ m[new Date(now-i*864e5).toISOString().slice(0,10)]=0; }
    this.all().forEach(e=>{const d=e.at.slice(0,10); if(d in m) m[d]++});
    return m;
  }
};

/* ---------------- USERS & PERMISSIONS (backend-ready) ---------------- */
const AdminUsers = {
  all(){
    let list=OwnerStore.read(OwnerStore.KEYS.users, null);
    if(!list){
      list=[{id:"local-user",name:"Local User",email:null,role:"owner",plan:"studio",status:"active",
             permissions:["analyse","export","ai-keys","agency-room","compare-models"]}];
      OwnerStore.write(OwnerStore.KEYS.users, list);
    }
    return list;
  },
  save(list){ OwnerStore.write(OwnerStore.KEYS.users, list); },
  upsert(u){
    const list=this.all(); const i=list.findIndex(x=>x.id===u.id);
    if(i>=0) list[i]=Object.assign(list[i],u); else list.push(u);
    this.save(list); return u;
  },
  remove(id){ this.save(this.all().filter(u=>u.id!==id)); }
};

/* ---------------- ADMIN AI-PROMPT LAYER ----------------
   Everything the owner adds here is injected into every prompt sent
   to any model (and Manual Mode): extra instructions, strategic
   models, research/inspiration sources. Read by prompt-builder.js. */
function adminPromptExtras(){
  try{
    const ai=OwnerStore.read(OwnerStore.KEYS.ai, {});
    const models=OwnerStore.read(OwnerStore.KEYS.models, []);
    const sources=OwnerStore.read(OwnerStore.KEYS.sources, []);
    const parts=[];
    if(ai.instructions) parts.push("OWNER INSTRUCTIONS (from the BriefIQ administrator — follow these in addition to the standards above):\n"+ai.instructions);
    if(models.length) parts.push("STRATEGIC MODELS TO APPLY where relevant:\n"+models.map(m=>`- ${m.name}: ${m.desc||""}`).join("\n"));
    if(sources.length) parts.push("ADDITIONAL RESEARCH / INSPIRATION SOURCES to draw on and cite:\n"+sources.map(s=>`- ${s.name}${s.url?` (${s.url})`:""}${s.note?` — ${s.note}`:""}`).join("\n"));
    return parts.length ? "\n\n"+parts.join("\n\n") : "";
  }catch(e){ return ""; }
}

/* ---------------- APP-SIDE UI HOOKS ----------------
   On app.html / index.html: show the Owner button + workspace switch
   only when an owner session is active. Regular users never see it. */
function __ownerTopbarInit(){
  const btns=document.querySelector(".topbtns");
  if(!btns || !document.getElementById("btnAnalyse")) return;  // app page only
  Features.seed();
  if(!Owner.isUnlocked()) return;
  const ws=Workspace.get();
  const sw=document.createElement("button");
  sw.className="btn"; sw.id="btnWorkspace";
  sw.title="Switch workspace";
  sw.textContent=ws==="admin"?"◈ Admin Workspace":"◇ User Workspace";
  sw.style.borderColor=ws==="admin"?"var(--orange)":"";
  sw.style.color=ws==="admin"?"var(--orange)":"";
  sw.addEventListener("click",()=>{Workspace.set(ws==="admin"?"user":"admin");location.reload()});
  const own=document.createElement("button");
  own.className="btn"; own.id="btnOwner"; own.textContent="⚙ Owner";
  own.addEventListener("click",()=>location.href="admin.html");
  btns.insertBefore(sw, btns.firstChild);
  btns.insertBefore(own, btns.firstChild);
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",__ownerTopbarInit);
else __ownerTopbarInit();
