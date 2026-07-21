/* ============================================================
   Central Brand Configuration
   Nothing about the product identity is hard-coded in the app.
   Change the name, logo, tagline, colours, fonts and copy here
   (or via Settings → Brand in the app — overrides persist in
   localStorage and win over these defaults).
   ============================================================ */

const BRAND_DEFAULTS = {
  name: "BriefIQ",
  logoText: "Brief|IQ",          // "|" splits the accent-coloured part
  tagline: "Creative Intelligence OS",
  heroTitle: "The brief is lying to you.|We find the truth.",   // "|" = line break; part 2 is accented
  heroSub: "A Creative Intelligence Operating System for agencies, freelancers, strategists, designers, social media managers, influencer marketers, packaging designers and creative directors — in any market on earth.",
  pricingLede: "One saved half-day of strategy work covers a year of Pro. That's the maths.",
  ctaLabel: "Analyse a Brief",
  accent: "#FF4D00",             // website-design poster orange
  accentDark: "#c23a00",         // readable orange for text on white
  button: "#FF4D00",             // button colour (light mode); dark mode uses accent
  font: "poster",                // poster | editorial | modern | classic
  featureNames: {
    diagnosis: "Solution Diagnosis",
    agencyRoom: "The Agency Room",
    inspiration: "Inspiration Engine",
    challenge: "Creative Director Challenge"
  }
};

/* 20 alternative names + taglines (also available in Settings → Brand → positioning picker) */
const NAME_OPTIONS = [
  {name:"BriefIQ",        tag:"Creative Intelligence OS"},
  {name:"BriefEngine",    tag:"Turn messy briefs into sharp strategy."},
  {name:"Insightsmith",   tag:"The insight engine for modern creative teams."},
  {name:"StratOS",        tag:"The strategy operating system for agencies."},
  {name:"The Planning Room", tag:"A full strategy department, on demand."},
  {name:"CreativeIQ",     tag:"Brand intelligence for teams that ship."},
  {name:"Northform",      tag:"Cultural intelligence, campaign-ready."},
  {name:"BriefLab",       tag:"Dissect the brief. Defend the idea."},
  {name:"AgencyMind",     tag:"An AI creative director that argues back."},
  {name:"SignalCraft",    tag:"Market intelligence for creative decisions."},
  {name:"The Brief Desk", tag:"Where briefs get interrogated before work begins."},
  {name:"Praxia",         tag:"Creative operations, minus the chaos."},
  {name:"TerraBrand",     tag:"The brand operating system for global teams."},
  {name:"Idea Forge",     tag:"Campaign intelligence with receipts."},
  {name:"Clarity Engine", tag:"From vague ask to defensible strategy."},
  {name:"CultureRead",    tag:"Cultural intelligence for every market you enter."},
  {name:"PitchProof",     tag:"Strategy you can defend in any boardroom."},
  {name:"Brandwork OS",   tag:"The operating system for brand builders."},
  {name:"Sharpen",        tag:"Better briefs. Braver work. Bigger outcomes."},
  {name:"The Second Opinion", tag:"Ten specialists reviewing every brief you get."}
];

const FONT_SETS = {
  poster:   {serif:"'Anton',Impact,sans-serif", sans:"'Space Grotesk',system-ui,sans-serif"},
  editorial:{serif:"'Fraunces',Georgia,serif", sans:"'Space Grotesk',system-ui,sans-serif"},
  modern:   {serif:"'Space Grotesk',system-ui,sans-serif", sans:"'Space Grotesk',system-ui,sans-serif"},
  classic:  {serif:"Georgia,'Times New Roman',serif", sans:"system-ui,-apple-system,'Segoe UI',sans-serif"}
};

const Brand = {
  get(){
    let o={};
    try{o=JSON.parse(localStorage.getItem("briefiq_brand")||"{}")}catch(e){}
    return Object.assign({},BRAND_DEFAULTS,o);
  },
  save(overrides){ localStorage.setItem("briefiq_brand",JSON.stringify(overrides)); this.apply(); },
  reset(){ localStorage.removeItem("briefiq_brand"); this.apply(); },
  apply(){
    const b=this.get(), root=document.documentElement;
    root.style.setProperty("--accent",b.accent);
    root.style.setProperty("--accent-text-light",b.accentDark);
    root.style.setProperty("--btn",b.button);
    const f=FONT_SETS[b.font]||FONT_SETS.editorial;
    root.style.setProperty("--serif",f.serif);
    root.style.setProperty("--sans",f.sans);
    // text hooks
    document.title=document.title.replace(/^[^—–|]+/, b.name+" ");
    document.querySelectorAll("[data-brand=name]").forEach(el=>el.textContent=b.name);
    document.querySelectorAll("[data-brand=tagline]").forEach(el=>el.textContent=b.tagline);
    document.querySelectorAll("[data-brand=logo]").forEach(el=>{
      const [a,z]=b.logoText.includes("|")?b.logoText.split("|"):[b.name,""];
      el.innerHTML=`<span class="slogo"><b>${a}</b><i>${z}</i></span><small>${b.tagline}</small>`;
    });
    document.querySelectorAll("[data-brand=heroTitle]").forEach(el=>{
      const [a,z]=b.heroTitle.includes("|")?b.heroTitle.split("|"):[b.heroTitle,""];
      el.innerHTML=`${a}${z?`<br><em>${z}</em>`:""}`;
    });
    document.querySelectorAll("[data-brand=heroSub]").forEach(el=>el.textContent=b.heroSub);
    document.querySelectorAll("[data-brand=pricingLede]").forEach(el=>el.textContent=b.pricingLede);
    document.querySelectorAll("[data-brand=cta]").forEach(el=>el.textContent=b.ctaLabel+" →");
  }
};

/* ---------------- THEME (light / dark) ---------------- */
const Theme = {
  get(){ return localStorage.getItem("briefiq_theme") || (matchMedia&&matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"); },
  set(t){ localStorage.setItem("briefiq_theme",t); this.apply(); },
  toggle(){ this.set(this.get()==="dark"?"light":"dark"); },
  apply(){
    const t=this.get();
    document.documentElement.setAttribute("data-theme",t);
    document.querySelectorAll("[data-theme-toggle]").forEach(el=>el.textContent=t==="dark"?"☀ Light":"☾ Dark");
  }
};

function __initBrandTheme(){
  Theme.apply(); Brand.apply();
  document.querySelectorAll("[data-theme-toggle]").forEach(el=>el.addEventListener("click",()=>Theme.toggle()));
}
/* Robust init: works whether scripts load at body-end, in head, or async */
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",__initBrandTheme);
else __initBrandTheme();
