/* ============================================================
   Global Market Intelligence
   Each market pack adapts: cultural insights, consumer behaviour,
   media habits, platforms, influencer rates, budget bands, retail,
   tone, risks, regulatory sensitivities — and rewrites the engine's
   copy through localisation swaps. Selecting a market changes the
   analysis; nothing is hard-coded to one country.
   ============================================================ */

const BUDGET_LABELS={micro:"Micro budget",small:"Small budget",medium:"Medium budget",large:"Large budget",major:"Major budget","":"Not specified"};

function mkSwaps(M){
  if(M.profile==="kenya")return M.extraSwaps||[];
  const S=[
    [/Kenyan/g, M.adj],[/Kenya/g, M.name],
    [/Nairobi(\s?\+\s?Kisumu\s?\+\s?Mombasa)?/g, M.city],[/Kisumu|Mombasa/g, M.city2],
    [/M-?Pesa( Fuliza)?|Fuliza/g, M.pay],
    [/\bduka(s)?\b/gi, (m)=>M.shop+(/s$/i.test(m)?"s":"")],
    [/\bmatatu(s)?\b/gi, M.transit],
    [/\bboda( rider(s)?)?\b/gi, M.courier],
    [/\bSheng\b/g,"local slang"],
    [/vernacular radio/gi, M.localMedia],
    [/vernacular/gi,"local-language"],
    [/\bchama(s)?\b/gi,"savings circle$1"],
    [/harambee/gi,"community fundraising"],
    [/kibanda( culture| tour)?/gi,"street-food$1"],
    [/nyama choma/gi,"barbecue"],[/mandazi/gi,"morning pastries"],[/\bmtumba\b/gi,"thrift"],
    [/KEBS mark/gi,"local standards mark"],
    [/Safaricom/g,"the market's dominant brand"],
    [/gengetone( cover art| visuals)?/gi, M.music+"$1"],
    [/\bsacco(s)?\b/gi,"co-op$1"],
    [/\bmtaa\b/gi,"neighbourhood"],[/\bbaraza(s)?\b/gi,"town hall$1"],
    [/\bokoa\b/gi,"top-up"],
    [/'?Stima imepotea'? is a shared national experience with its own comedy genre/g,"Power-cut humour is its own shared cultural genre"],
    [/'Sonko Friday' or end-month content/g,"a payday-synced weekly moment"],
    [/Lakini Kwa Ground/g,"Straight From The Ground"],
    [/kwa ground/gi,"on the ground"],
    [/Mzuka/g,"Rush"],
    [/\bKES\b/g, M.cur],
    [/GDC\/signwriter lettering/g,"local signwriter lettering"]
  ];
  if(M.chatSwap)S.push([/WhatsApp( Status)?/g, M.chatSwap]);
  if(M.profile==="developed")S.push(
    [/school-fees season \(Jan\/May\/Sep\)/g,"back-to-school and holiday retail seasons"],
    [/school[- ]fees/gi,"family big-ticket"],
    [/\bairtime\b/gi,"gift credit"],
    [/USSD\/short-code vendor/g,"promo-mechanics vendor"],
    [/\bUSSD\b/g,"app/QR codes"],
    [/\b(county|counties)\b/g,(m)=>m[0]==="c"?"region"+(m.endsWith("ies")?"s":""):"Region"],
    [/Are we designing for a KES 1M reality or a KES 10M reality\?/g,`Are we designing for a modest reality or a big-budget reality?`],
    [/A decent TVC alone starts around KES 3–5M before any airtime\./g,"A decent TVC alone typically consumes most of a small budget before any media."]
  );
  return (M.extraSwaps||[]).concat(S);
}

const MARKET_DEFAULTS={
  profile:"emerging", adj:"local", cur:"USD", pay:"mobile wallets", shop:"corner store",
  transit:"minibus", courier:"delivery rider", localMedia:"community radio", city:"the capital",
  city2:"secondary cities", music:"the local music scene", chatSwap:null, langs:"Local language + English",
  platforms:"WhatsApp (community & commerce) · TikTok (discovery) · Instagram (curation) · YouTube (depth) · Facebook (mass reach)",
  media:"Mobile-first; TV and radio still anchor mass trust; data cost shapes consumption.",
  behaviour:"Value-conscious, community-influenced decisions; recommendations from trusted people outweigh advertising.",
  retail:"Fragmented trade — small independent retail carries volume; the shopkeeper's recommendation is the last medium.",
  influencer:"Micro and nano creators carry trust; celebrity endorsement buys reach, not belief.",
  budgetNote:"Production is affordable relative to global rates; media is where budgets strain.",
  tone:"Direct, warm, witty. Respect intelligence; avoid corporate distance and imported irony.",
  risks:"Tone-deaf wealth imagery; ignoring local language; assuming global-template humour lands.",
  regulatory:"Standard advertising codes; verify category-specific rules (alcohol, betting, health, finance).",
  bands:{low:"$3K – 15K",mid:"$20K – 80K",high:"$120K – 600K+"},
  infCosts:["Product/gift – $50 per post","$50 – 400 per post","$400 – 1.5K per deliverable","$1.5K – 8K per campaign","$10K+ per campaign"]
};

const MARKETS={};
function defMarket(key,o){MARKETS[key]=Object.assign({},MARKET_DEFAULTS,{name:key},o);}

defMarket("Global / Multi-market",{profile:"developed",adj:"global",cur:"USD",pay:"digital payments",shop:"convenience store",transit:"transit",courier:"courier",localMedia:"local media",city:"major cities",city2:"regional cities",music:"the streaming charts",
 langs:"English + market languages (localise per market)",
 platforms:"Prioritise per market — default: TikTok/Reels (discovery) · Instagram · YouTube · WhatsApp or the market's dominant messenger · LinkedIn (B2B)",
 media:"Assume nothing — media mix must be set per market; digital video is the only near-universal.",
 behaviour:"Behaviour diverges sharply by market; test creative in 2–3 lead markets before scaling.",
 retail:"Mixed modern/traditional trade by market; e-commerce penetration varies 5–35%.",
 influencer:"Build per-market creator rosters; global ambassadors only for tentpole moments.",
 budgetNote:"Use lead-market pilots; global rollouts multiply production via adaptation, not reshoots.",
 tone:"One brand voice, locally translated by native writers — never just linguistically translated.",
 risks:"The 'global template' trap: one campaign exported unmodified reads as foreign everywhere.",
 regulatory:"Per-market clearance required; privacy (GDPR/CCPA), claims substantiation, category rules vary.",
 bands:{low:"$15K – 60K (per market pilot)",mid:"$80K – 300K",high:"$500K – 3M+"},
 infCosts:["Product/gift – $100","$100 – 1K per post","$1K – 5K per deliverable","$5K – 30K per campaign","$50K+ per campaign"]});

defMarket("Kenya",{profile:"kenya",adj:"Kenyan",cur:"KES",langs:"Swahili, English, Sheng + vernaculars",city:"Nairobi",city2:"Kisumu / Mombasa",music:"gengetone",pay:"M-Pesa",shop:"duka",transit:"matatu",courier:"boda rider",localMedia:"vernacular radio",
 platforms:"WhatsApp (the real social network) · TikTok · Instagram · X (commentary culture) · YouTube · vernacular radio as honorary social",
 media:"Mobile-first, data-budgeted daily; vernacular radio owns trust beyond cities; 7–9pm is the national attention window.",
 behaviour:"Communal money culture (chamas, harambee); purchases in small units, timed to payday and school-fees calendars; M-Pesa is default rails.",
 retail:"Duka/agent networks dominate; 'weka kwa deni' credit relationships; shelf = wire cage at 3 metres.",
 influencer:"Comedy creators and micro-experts over celebrities; creator WhatsApp groups are the trade press.",
 budgetNote:"KES budgets; TVC-grade production from ~KES 3M; radio + creators deliver the best trust-per-shilling.",
 tone:"Sheng-inflected wit, hustle-respecting, never condescending; self-aware humour outperforms gloss.",
 risks:"Tone-deaf wealth flexing; 'poverty porn' NGO aesthetics; borrowing Sheng badly (the internet audits).",
 regulatory:"KEBS marks matter for FMCG trust; betting/alcohol heavily regulated; mobile-money promos need care.",
 bands:{low:"KES 300K – 1.5M",mid:"KES 2M – 8M",high:"KES 12M – 40M+"},
 infCosts:["Product/airtime – KES 10K per post","KES 10K – 80K per post","KES 80K – 300K per deliverable","KES 300K – 1M+ per campaign","KES 1M – 10M+ per campaign"]});

defMarket("Nigeria",{adj:"Nigerian",cur:"NGN",langs:"English, Pidgin, Yoruba, Hausa, Igbo",city:"Lagos",city2:"Abuja / Port Harcourt",music:"afrobeats",pay:"bank-transfer apps (OPay, Moniepoint)",shop:"kiosk",transit:"danfo",courier:"okada rider",localMedia:"pidgin radio and Nollywood media",
 platforms:"WhatsApp · Instagram (aspiration engine) · TikTok · X (the loudest commentary culture in Africa) · YouTube",
 media:"Nollywood and music culture dominate attention; X drives national conversation; radio anchors the mass market.",
 behaviour:"Hustle-maximalist, status-expressive; 'soft life' aspiration vs cost-of-living reality is the master tension.",
 retail:"Open markets + kiosks dominate; e-commerce hampered by logistics/trust — pay-on-delivery persists.",
 influencer:"Skit-makers are the biggest media channel in the country; music co-signs carry enormous weight.",
 budgetNote:"NGN volatility affects planning — price in short windows; production talent is world-class and export-ready.",
 tone:"Big, confident, funny, streetwise. Understatement dies here; wit and swagger win.",
 risks:"Tribal/religious tone-deafness; flaunting wealth amid hardship reads badly; slow meme response = mockery.",
 regulatory:"ARCON pre-approval for ads; strict rules on claims; betting and alcohol restrictions by state.",
 bands:{low:"₦2M – 10M",mid:"₦15M – 60M",high:"₦100M – 500M+"},
 infCosts:["Product/gift – ₦100K per post","₦100K – 800K per post","₦800K – 3M per deliverable","₦3M – 15M per campaign","₦20M+ per campaign"]});

defMarket("South Africa",{adj:"South African",cur:"ZAR",langs:"English, Zulu, Xhosa, Afrikaans +8 official",city:"Johannesburg",city2:"Cape Town / Durban",music:"amapiano",pay:"instant EFT and SnapScan",shop:"spaza shop",transit:"minibus taxi",courier:"delivery biker",localMedia:"community radio",
 platforms:"WhatsApp · TikTok · Instagram · Facebook (still huge mass reach) · YouTube",
 media:"Sophisticated dual economy: DStv/streaming urban audiences + taxi-rank radio mass market; sport is religion.",
 behaviour:"High brand literacy, deep inequality — creative must navigate both economies without patronising either.",
 retail:"Modern trade (Shoprite, Pick n Pay) + spaza informal sector; loyalty programmes highly developed.",
 influencer:"Amapiano artists and comedy creators lead culture; authenticity policed hard by Black Twitter (X).",
 budgetNote:"World-class production at 40–60% of European rates; the Loeries set a high creative bar.",
 tone:"Sharp, culturally fluent, unafraid of satire — SA rewards brave humour (Nando's set the standard).",
 risks:"Race and inequality tone-deafness is career-ending; token diversity reads instantly.",
 regulatory:"ARB codes; B-BBEE considerations in partnerships; alcohol advertising restrictions tightening.",
 bands:{low:"R80K – 400K",mid:"R500K – 2M",high:"R3M – 15M+"},
 infCosts:["Product/gift – R2K per post","R2K – 15K per post","R15K – 60K per deliverable","R60K – 250K per campaign","R400K+ per campaign"]});

defMarket("Ghana",{adj:"Ghanaian",cur:"GHS",langs:"English, Twi, Ga, Ewe",city:"Accra",city2:"Kumasi",music:"highlife and afrobeats",pay:"MoMo (MTN Mobile Money)",shop:"container shop",transit:"trotro",courier:"okada rider",localMedia:"local-language radio",
 platforms:"WhatsApp · TikTok · Instagram · Facebook · X",
 media:"Radio remains king; church networks are major information channels; December ('Detty December') owns the cultural calendar.",
 behaviour:"Respect-culture and community standing shape purchases; MoMo made mobile payments universal.",
 retail:"Markets and container shops dominate; trader relationships (market queens) gatekeep categories.",
 influencer:"Comedy and lifestyle creators strong; diaspora creators drive December economy.",
 budgetNote:"Modest media costs; December inflation on talent/venues is real — book early.",
 tone:"Warm, respectful, playfully proud; hospitality culture rewards generous-spirited brands.",
 risks:"Disrespecting elders/tradition; ignoring church culture; treating Ghana as 'small Nigeria'.",
 regulatory:"FDA Ghana approval for health/food claims; betting ads under increasing scrutiny.",
 bands:{low:"GH₵40K – 200K",mid:"GH₵250K – 1M",high:"GH₵1.5M – 8M+"},
 infCosts:["Product/gift – GH₵1K per post","GH₵1K – 8K per post","GH₵8K – 30K per deliverable","GH₵30K – 120K per campaign","GH₵200K+ per campaign"]});

defMarket("Egypt",{adj:"Egyptian",cur:"EGP",langs:"Arabic (Egyptian dialect), English",city:"Cairo",city2:"Alexandria",music:"mahraganat and Arabic pop",pay:"wallets (Vodafone Cash, InstaPay)",shop:"kiosk",transit:"microbus",courier:"delivery rider",localMedia:"Ramadan TV and local radio",
 platforms:"Facebook (still dominant) · Instagram · TikTok · WhatsApp · YouTube",
 media:"Ramadan is the Super Bowl month — a third of annual adspend; TV drama culture shapes national conversation.",
 behaviour:"Family-centred decisions; humour is the national language; price sensitivity acute under inflation.",
 retail:"Kiosks and souks + growing modern trade; delivery apps booming in cities.",
 influencer:"Comedy creators enormous; football stars are demigods (handle rights carefully).",
 budgetNote:"Ramadan premiums 3–5× on media and talent; plan the year around it.",
 tone:"Funny, warm, family-aware; Egyptian humour is quick and self-deprecating — match its speed.",
 risks:"Religious and political missteps carry real consequences; conservative visual norms in family media.",
 regulatory:"Content censorship applies; approvals needed for outdoor; religious sensitivities in casting/copy.",
 bands:{low:"E£150K – 800K",mid:"E£1M – 5M",high:"E£8M – 40M+"},
 infCosts:["Product/gift – E£5K per post","E£5K – 40K per post","E£40K – 150K per deliverable","E£150K – 800K per campaign","E£1M+ per campaign"]});

defMarket("United Arab Emirates",{profile:"developed",adj:"Emirati/Gulf",cur:"AED",langs:"Arabic, English (lingua franca), Hindi/Urdu widely spoken",city:"Dubai",city2:"Abu Dhabi",music:"khaleeji pop and global charts",pay:"cards and Apple Pay",shop:"baqala",transit:"metro",courier:"delivery rider",localMedia:"radio and mall media",chatSwap:null,
 platforms:"Instagram (the region's shop window) · TikTok · WhatsApp · Snapchat (huge in Gulf) · LinkedIn (B2B hub)",
 media:"Premium OOH culture (the world's glossiest); influencer economy is professionalised and licensed.",
 behaviour:"90% expat mosaic — segment by community, not just demographics; luxury literacy extremely high.",
 retail:"Mall culture + q-commerce (15-minute delivery); Ramadan and DSF drive retail calendar.",
 influencer:"Licensed influencer market (permit required); polished lifestyle content dominates; mega-influencers actually convert here.",
 budgetNote:"Premium market rates — Dubai costs rival London; production quality expectations are global-tier.",
 tone:"Aspirational, polished, respectful; humour works but stays classy; Arabic-English code-switching natural.",
 risks:"Cultural/religious missteps carry legal risk, not just PR risk; alcohol/dating references restricted.",
 regulatory:"UAE media law: influencer licences mandatory, no alcohol/gambling promotion, modesty norms in visuals.",
 bands:{low:"AED 40K – 150K",mid:"AED 200K – 800K",high:"AED 1.2M – 6M+"},
 infCosts:["Gift – AED 1K per post","AED 1K – 8K per post","AED 8K – 40K per deliverable","AED 40K – 200K per campaign","AED 350K+ per campaign"]});

defMarket("India",{adj:"Indian",cur:"INR",langs:"Hindi, English + 20 major regional languages",city:"Mumbai",city2:"Delhi / Bengaluru",music:"film music and indie",pay:"UPI",shop:"kirana store",transit:"auto-rickshaw",courier:"delivery rider",localMedia:"regional-language TV and YouTube",
 platforms:"WhatsApp (universal) · Instagram Reels · YouTube (the deep engine) · ShareChat/Moj (Bharat audiences) · LinkedIn (B2B)",
 media:"Cricket + Bollywood = mass attention; regional-language content outgrows English 10:1; UPI made payment friction zero.",
 behaviour:"Value-engineering national sport; family approval shapes big purchases; festive season (Diwali) drives 40% of categories.",
 retail:"12M+ kirana stores are the backbone; q-commerce exploding in metros; trust marks matter.",
 influencer:"Regional-language creators are the growth engine; cricket and film stars for tentpoles only.",
 budgetNote:"Production highly cost-effective; media at scale is expensive — regional focus beats national spray.",
 tone:"Emotionally rich, family-warm, value-smart; festival-fluent; Hinglish natural in metros.",
 risks:"Religious/regional insensitivity; one-India assumptions (it's 20 markets); colourism in casting under scrutiny.",
 regulatory:"ASCI codes; influencer disclosure mandatory; surrogate advertising rules for alcohol; data law (DPDP).",
 bands:{low:"₹8L – 40L",mid:"₹50L – 2Cr",high:"₹3Cr – 15Cr+"},
 infCosts:["Product/gift – ₹20K per post","₹20K – 1.5L per post","₹1.5L – 8L per deliverable","₹8L – 50L per campaign","₹1Cr+ per campaign"]});

defMarket("Indonesia",{adj:"Indonesian",cur:"IDR",langs:"Bahasa Indonesia + regional languages",city:"Jakarta",city2:"Surabaya / Bandung",music:"pop and dangdut",pay:"GoPay/OVO/DANA",shop:"warung",transit:"angkot",courier:"ojek rider",localMedia:"local TV and radio",
 platforms:"TikTok (world's most TikTok-native market) · WhatsApp · Instagram · YouTube · Shopee Live (commerce-content fusion)",
 media:"TikTok Shop merged content and commerce; TV still anchors mass market; Ramadan reshapes the calendar.",
 behaviour:"Community-first (gotong royong); halal-consciousness mainstream; live-commerce shopping is entertainment.",
 retail:"Warungs everywhere + marketplace apps (Shopee/Tokopedia) dominate e-commerce.",
 influencer:"Live-sellers and micro-creators convert directly; KOL economy deeply professionalised.",
 budgetNote:"Efficient production; TikTok-first budgets outperform TV-first for most categories under 40.",
 tone:"Friendly, humble, communal, fun; hard-sell reads rude; soft story + strong promo works.",
 risks:"Religious insensitivity; Java-centrism (17,000 islands); ignoring halal expectations.",
 regulatory:"Halal certification for F&B/cosmetics; content decency rules; fintech promos regulated by OJK.",
 bands:{low:"Rp50M – 250M",mid:"Rp300M – 1.2B",high:"Rp2B – 10B+"},
 infCosts:["Product/gift – Rp2M per post","Rp2M – 15M per post","Rp15M – 60M per deliverable","Rp60M – 300M per campaign","Rp500M+ per campaign"]});

defMarket("Brazil",{adj:"Brazilian",cur:"BRL",langs:"Portuguese (never Spanish!)",city:"São Paulo",city2:"Rio de Janeiro",music:"funk and sertanejo",pay:"Pix",shop:"mercadinho",transit:"metro/bus",courier:"moto courier",localMedia:"Globo TV and WhatsApp forwards",
 platforms:"WhatsApp (universal) · Instagram (top-3 global market) · TikTok · YouTube · Kwai (interior audiences)",
 media:"Globo still shapes national conversation; carnival and football own the calendar; Pix made payments instant and free.",
 behaviour:"Sociable, expressive, humour-forward; instalment culture ('parcelado') shapes pricing psychology.",
 retail:"Modern trade + neighbourhood mercadinhos; social commerce via WhatsApp is enormous.",
 influencer:"Creator economy top-5 globally; comedy and beauty verticals massive; fan armies mobilise fast.",
 budgetNote:"Strong production industry; São Paulo rates approach European levels, interior far cheaper.",
 tone:"Warm, funny, musical, physical; Brazilian Portuguese wordplay beloved; formality reads cold.",
 risks:"Class insensitivity; using Spanish (instant credibility death); political polarisation landmines.",
 regulatory:"CONAR self-regulation; strict children's advertising rules; betting ads newly regulated.",
 bands:{low:"R$50K – 250K",mid:"R$300K – 1.2M",high:"R$2M – 10M+"},
 infCosts:["Product/gift – R$1K per post","R$1K – 10K per post","R$10K – 50K per deliverable","R$50K – 250K per campaign","R$500K+ per campaign"]});

defMarket("Mexico",{adj:"Mexican",cur:"MXN",langs:"Spanish (Mexican)",city:"Mexico City",city2:"Guadalajara / Monterrey",music:"regional mexicano and pop",pay:"cash + OXXO pay and SPEI",shop:"tiendita",transit:"combi",courier:"delivery rider",localMedia:"broadcast TV and radio",
 platforms:"WhatsApp · Facebook (still massive) · TikTok · Instagram · YouTube",
 media:"TV retains unusual strength; memes travel through WhatsApp family groups; football and lucha libre are cultural glue.",
 behaviour:"Family-centred, tradition-proud, humour-loving; cash still ~80% of transactions — OXXO is payment infrastructure.",
 retail:"Tienditas + OXXO's 21K stores; modern trade growing; mercados set food culture.",
 influencer:"Comedy and family creators strong; celebrity culture crossover with US Latino market.",
 budgetNote:"Cost-effective production hub (US productions shoot here); media rates moderate.",
 tone:"Warm, witty, double-meaning wordplay (albur-adjacent, carefully); death/Día de Muertos imagery is celebration not gloom.",
 risks:"Narco-aesthetic missteps; classism; treating Mexico as generic 'Latin America'.",
 regulatory:"COFEPRIS for health claims; front-of-pack warning labels on food; alcohol ad restrictions.",
 bands:{low:"MX$100K – 500K",mid:"MX$600K – 2.5M",high:"MX$4M – 20M+"},
 infCosts:["Product/gift – MX$5K per post","MX$5K – 40K per post","MX$40K – 150K per deliverable","MX$150K – 800K per campaign","MX$1.5M+ per campaign"]});

defMarket("United States",{profile:"developed",adj:"American",cur:"USD",langs:"English, Spanish (60M+ speakers)",city:"New York",city2:"Los Angeles / Chicago",music:"the streaming charts",pay:"cards, Apple Pay and Venmo",shop:"convenience store",transit:"commute",courier:"gig courier",localMedia:"podcasts and streaming audio",chatSwap:"group texts and DMs",
 platforms:"TikTok · Instagram · YouTube · X (news/commentary) · Reddit (research/trust) · LinkedIn (B2B)",
 media:"Fragmented streaming landscape; podcasts own commute trust; retail media networks (Amazon/Walmart) eat budgets; the Super Bowl remains the one shared moment.",
 behaviour:"Convenience-maximalist, review-dependent (Reddit/reviews before purchase), subscription-fatigued, values-signalling in purchases.",
 retail:"Amazon default + big-box; DTC brands live and die on CAC; retail media pay-to-play.",
 influencer:"Mature creator economy; UGC-style ads outperform polished; FTC disclosure enforced.",
 budgetNote:"The world's most expensive attention: CPMs and production rates 3–10× emerging markets; niche targeting beats mass.",
 tone:"Fast, self-aware, culturally current; earnestness works if authentic; corporate-speak dies on arrival.",
 risks:"Political polarisation (every stance alienates someone); cancel-velocity high; cultural appropriation scrutiny.",
 regulatory:"FTC disclosure rules; state privacy laws (CCPA+); heavily litigated claims environment — substantiate everything.",
 bands:{low:"$15K – 60K",mid:"$80K – 300K",high:"$500K – 3M+"},
 infCosts:["Product/gift – $100 per post","$100 – 1K per post","$1K – 5K per deliverable","$5K – 30K per campaign","$50K – 500K+ per campaign"]});

defMarket("United Kingdom",{profile:"developed",adj:"British",cur:"GBP",langs:"English",city:"London",city2:"Manchester / Birmingham",music:"grime and pop",pay:"contactless cards",shop:"corner shop",transit:"the Tube",courier:"delivery rider",localMedia:"BBC radio and podcasts",chatSwap:null,
 platforms:"WhatsApp · TikTok · Instagram · YouTube · X · LinkedIn (B2B)",
 media:"World's most awarded ad culture — the public expects good advertising; Christmas ads are national events; football is the attention spine.",
 behaviour:"Irony-literate, deal-savvy, self-deprecating; overt boasting is fatal; understatement is the flex.",
 retail:"Grocery multiples (Tesco/Sainsbury's) dominate; meal-deal culture; charity-shop chic mainstream.",
 influencer:"Authenticity-policed hard; comedy and football creators strong; ASA disclosure enforced.",
 budgetNote:"Premium production culture; London rates high but world-class craft; regional production growing.",
 tone:"Wit first — dry, self-aware, understated; sentimentality earns its place only at Christmas.",
 risks:"Trying too hard; class tone-deafness; American-style earnestness reads as fake.",
 regulatory:"ASA/CAP codes strictly enforced; HFSS food ad restrictions; gambling ad rules tightening.",
 bands:{low:"£12K – 50K",mid:"£60K – 250K",high:"£400K – 2M+"},
 infCosts:["Product/gift – £80 per post","£80 – 800 per post","£800 – 4K per deliverable","£4K – 25K per campaign","£40K+ per campaign"]});

defMarket("Germany",{profile:"developed",adj:"German",cur:"EUR",langs:"German",city:"Berlin",city2:"Munich / Hamburg",music:"hip-hop and techno",pay:"cards and PayPal (cash persists)",shop:"Späti/kiosk",transit:"U-Bahn",courier:"delivery rider",localMedia:"public radio and podcasts",chatSwap:null,
 platforms:"WhatsApp · Instagram · YouTube (long-form strength) · TikTok · LinkedIn/Xing (B2B)",
 media:"Public broadcasters retain trust; print survives here more than anywhere; efficiency claims resonate.",
 behaviour:"Research-thorough, privacy-protective, quality-over-hype; Stiftung Warentest ratings move markets.",
 retail:"Discounter culture (Aldi/Lidl) shapes value psychology; cash usage highest in Western Europe.",
 influencer:"Credibility over glamour; expert creators outperform lifestyle; disclosure strictly enforced.",
 budgetNote:"Solid production infrastructure; media efficient; legal review non-negotiable line item.",
 tone:"Clear, substantiated, quietly confident; humour works when precise; hype language triggers scepticism.",
 risks:"Unsubstantiated superlatives (legally actionable); privacy missteps; greenwashing claims (heavily policed).",
 regulatory:"UWG competition law — comparative claims risky; GDPR enforcement serious; Werberat standards.",
 bands:{low:"€15K – 60K",mid:"€80K – 300K",high:"€450K – 2.5M+"},
 infCosts:["Product/gift – €100 per post","€100 – 900 per post","€900 – 4.5K per deliverable","€4.5K – 25K per campaign","€45K+ per campaign"]});

defMarket("Japan",{profile:"developed",adj:"Japanese",cur:"JPY",langs:"Japanese",city:"Tokyo",city2:"Osaka",music:"J-pop and city pop",pay:"IC cards and PayPay",shop:"konbini",transit:"trains",courier:"delivery service",localMedia:"TV and LINE News",chatSwap:"LINE",
 platforms:"LINE (the everything app) · X (Japan is its strongest market) · YouTube · Instagram · TikTok",
 media:"TV still remarkably powerful; train OOH premium; character/mascot culture (yuru-chara) is mainstream branding.",
 behaviour:"Quality-obsessed, detail-attentive, risk-averse purchasing; word-of-mouth slow to build, durable once earned; konbini = daily ritual.",
 retail:"Konbini perfection (7-Eleven/Lawson/FamilyMart) sets service standards; department store gifting culture; packaging IS the product experience.",
 influencer:"Talent agencies mediate; VTubers and character IP huge; understated integration over hard endorsement.",
 budgetNote:"High production standards and costs; long lead times; agency relationships gatekeep media.",
 tone:"Polite, precise, seasonally aware; whimsy and cuteness coexist with craftsmanship; loud hard-sell reads vulgar.",
 risks:"Ignoring seasonal/gifting calendar; over-direct comparative claims; casual tone with wrong register.",
 regulatory:"JARO standards; premiums/prize promotions regulated (Keihyōhō); stealth marketing ban (2023).",
 bands:{low:"¥2M – 8M",mid:"¥10M – 40M",high:"¥60M – 300M+"},
 infCosts:["Product/gift – ¥15K per post","¥15K – 120K per post","¥120K – 600K per deliverable","¥600K – 3M per campaign","¥5M+ per campaign"]});

/* Region fallbacks when country = Other */
const REGION_FALLBACKS={
"Africa":"Kenya","Middle East":"United Arab Emirates","South Asia":"India","Southeast Asia":"Indonesia",
"East Asia":"Japan","Europe":"United Kingdom","North America":"United States","Latin America":"Brazil",
"Oceania":"United Kingdom","Global":"Global / Multi-market"};

function matchMarket(country,region){
  if(country&&MARKETS[country])return finishMarket(MARKETS[country]);
  if(region&&REGION_FALLBACKS[region]){
    const base=Object.assign({},MARKETS[REGION_FALLBACKS[region]]);
    if(country&&country!=="Other"){base.name=country;base.adj=country;}
    else base.name=region+" (regional profile)";
    return finishMarket(base);
  }
  return finishMarket(Object.assign({},MARKETS["Global / Multi-market"],country&&country!=="Other"?{name:country,adj:country}:{}));
}
function finishMarket(M){const out=Object.assign({},M);out.swaps=mkSwaps(out);return out}

/* Deep localisation of the whole analysis object */
function localizeStr(s,M){
  if(!M||!M.swaps||!M.swaps.length||typeof s!=="string")return s;
  let r=s;for(const[re,rep]of M.swaps)r=r.replace(re,rep);return r;
}
function deepLocalize(v,M){
  if(!M||!M.swaps||!M.swaps.length)return v;
  const memo=new WeakMap();
  const walk=x=>{
    if(typeof x==="string")return localizeStr(x,M);
    if(x instanceof RegExp||typeof x==="function")return x;
    if(Array.isArray(x)){
      if(memo.has(x))return memo.get(x);
      const arr=[];memo.set(x,arr);
      x.forEach(i=>arr.push(walk(i)));return arr;
    }
    if(x&&typeof x==="object"){
      if(x.url&&x.take)return x;              // never rewrite case-study references
      if(x.swaps&&x.bands)return x;           // never rewrite the market pack itself
      if(memo.has(x))return memo.get(x);
      const r={};memo.set(x,r);
      for(const k in x)r[k]=walk(x[k]);
      return r;
    }
    return x;
  };
  return walk(v);
}

/* Rows for the Market Intelligence section + prompt context */
function marketIntelRows(M){
  return [
    {k:"Market",v:`${M.name} — ${M.langs}`},
    {k:"Platform priorities",v:M.platforms},
    {k:"Media habits",v:M.media},
    {k:"Consumer behaviour",v:M.behaviour},
    {k:"Retail & packaging",v:M.retail},
    {k:"Influencer market",v:M.influencer},
    {k:"Budget reality",v:M.budgetNote},
    {k:"Tone that works",v:M.tone},
    {k:"Creative risks",v:M.risks},
    {k:"Regulatory & sensitivities",v:M.regulatory}
  ];
}
function marketPromptContext(M,inputs){
  return `MARKET CONTEXT — ${M.name}:
- Languages: ${M.langs}${inputs&&inputs.language?` (client preference: ${inputs.language})`:""}
- Platform priorities: ${M.platforms}
- Media habits: ${M.media}
- Consumer behaviour: ${M.behaviour}
- Retail: ${M.retail}
- Influencer market: ${M.influencer}
- Budget reality: ${M.budgetNote}
- Tone that works: ${M.tone}
- Creative risks: ${M.risks}
- Regulatory/sensitivities: ${M.regulatory}
Ground every recommendation in THIS market's reality. Reject thinking that would work identically in any other market without adaptation.`;
}
