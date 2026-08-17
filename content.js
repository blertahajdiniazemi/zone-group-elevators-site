/* =====================================================================
   ZONE GROUP ELEVATORS — SKEDARI I PËRMBAJTJES
   ---------------------------------------------------------------------
   Everything a non-developer needs to change lives in this one file:
   contact details, every visible string, and the service catalogue.
   index.html holds structure only; script.js builds the rest from here.

   >>> PARA PUBLIKIMIT: zëvendësoni të dhënat e kontaktit më poshtë. <<<
   ===================================================================== */

/* --- Kontakti -------------------------------------------------------
   DISPLAY_PHONE  what visitors read
   CALL_PHONE     what tel: and WhatsApp links dial (digits only, +383…)
   -------------------------------------------------------------------- */
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const EMAIL         = "info@zonegroupelevators.com";
const COVERAGE      = "Gjithë Kosova";
const HOURS         = "E hënë – e shtunë, 08:00 – 18:00";
const BASE_CITY     = "Prishtinë";

/* Marka motër — hiqeni linkun nëse nuk ju duhet. */
const SISTER_BRAND = {
  name: "Zone Real Estate",
  url: "https://zonerealestate.net"
};

/* --- Tekstet e ndërfaqes -------------------------------------------- */
const TEXT = {
  brandTop:   "ZONE GROUP",
  brandBottom:"ELEVATORS",

  metaTitle: "Zone Group Elevators — Instalim, mirëmbajtje dhe modernizim ashensorësh",
  metaDesc:  "Zone Group Elevators instalon, mirëmban, modernizon dhe servison ashensorë për ndërtesa banimi, objekte komerciale dhe publike. Kërkoni ofertë ose planifikoni një servis.",

  callLabel:  "Telefono direkt",
  menuOpen:   "Menyja",
  menuClose:  "Mbyll menynë",

  filterAll:  "Të gjitha",
  countOne:   "shërbim",
  countMany:  "shërbime",
  empty:      "Asnjë shërbim në këtë kategori. Telefononi",
  emptyEnd:   "dhe pyesni për kërkesën tuaj.",

  cardMore:   "Detajet",
  cardOffer:  "Kërko ofertë",
  detailOpen: "Shiko detajet për",
  detailClose:"Mbyll",
  detailPoints:"Çfarë përfshihet",
  detailCall: "Telefono",
  detailNote: "Përmendni shërbimin kur telefononi —",

  formSending:  "Duke përgatitur kërkesën…",
  formReadyHead:"Kërkesa juaj është gati",
  formReadyNote:"Zgjidhni si dëshironi ta dërgoni. Të dhënat plotësohen vetvetiu.",
  formEmailBtn: "Dërgo me email",
  formWhatsBtn: "Dërgo në WhatsApp",
  formCallBtn:  "Telefono tani",
  formEditBtn:  "Kthehu te formulari",

  errName:   "Shkruani emrin dhe mbiemrin.",
  errPhone:  "Shkruani një numër telefoni ku mund t'ju kontaktojmë.",
  errPhoneShort: "Numri i telefonit duhet të ketë së paku tetë shifra.",
  errEmail:  "Shkruani një email të vlefshëm ose lëreni fushën bosh.",
  errObject: "Zgjidhni llojin e objektit.",
  errService:"Zgjidhni shërbimin që ju nevojitet.",
  errMessage:"Përshkruani shkurt çfarë ju nevojitet.",
  errSummary:"Plotësoni fushat e shënuara më poshtë."
};

/* --- Navigimi -------------------------------------------------------
   Each entry is also a floor on the shaft indicator, in page order.
   -------------------------------------------------------------------- */
const NAV = [
  { id: "ballina",     label: "Ballina",     nav: false },
  { id: "sherbimet",   label: "Shërbimet",   nav: true  },
  { id: "zgjidhjet",   label: "Zgjidhjet",   nav: true  },
  { id: "instalime",   label: "Instalime",   nav: true  },
  { id: "modernizimi", label: "Modernizimi", nav: true  },
  { id: "mirembajtja", label: "Mirëmbajtja", nav: true  },
  { id: "pse-ne",      label: "Pse ne",      nav: false },
  { id: "procesi",     label: "Procesi",     nav: true  },
  { id: "oferta",      label: "Oferta",      nav: false },
  { id: "kontakti",    label: "Kontakti",    nav: true  }
];

/* --- Ballina --------------------------------------------------------- */
const HERO = {
  eyebrow: "Ashensorë · Instalim, mirëmbajtje, modernizim",
  lineOne: "Lëvizje e sigurt.",
  lineTwo: "Standard më i lartë.",
  tagline: "Instalim, mirëmbajtje, modernizim dhe servis profesional i ashensorëve për ndërtesa banimi, objekte komerciale dhe publike.",
  ctaPrimary:   "Kërko ofertë",
  ctaSecondary: "Shiko shërbimet",
  facts: [
    { label: "Mbulimi",   value: "Gjithë Kosova" },
    { label: "Fusha shërbimi", value: "Shtatë" },
    { label: "Përgjigje", value: "Brenda 24 orëve" }
  ],
  panelLabel: "Kabinë premium",
  panelTitle: "Instalim dhe modernizim",
  panelNote:  "Sisteme të konfiguruara sipas objektit",
  panelImage: "images/kabina-premium.svg",
  panelAlt:   "Vizatim teknik i një kabine ashensori me panel operativ"
};

/* --- Shërbimet ------------------------------------------------------
   category drives the filter bar; icon maps to a key in script.js.
   -------------------------------------------------------------------- */
const SERVICES = [
  {
    title: "Instalimi i ashensorëve",
    category: "Instalim",
    icon: "install",
    image: "images/instalim-i-ri.svg",
    lead: "Instalim profesional për ndërtesa të reja dhe objekte ekzistuese, nga matja e boshtit deri te vënia në punë.",
    body: "Çdo instalim fillon me matjen e boshtit dhe analizën e kërkesave të objektit: numri i kateve, kapaciteti, frekuenca e përdorimit dhe hapësira në dispozicion. Mbi këtë bazë propozojmë sistemin e duhur, përgatisim planin teknik dhe realizojmë montimin me ekip të certifikuar. Para dorëzimit sistemi testohet dhe konfigurohet sipas standardeve të sigurisë, dhe ju pajisim me dokumentacionin teknik.",
    points: [
      "Matje dhe analizë e boshtit para çdo propozimi",
      "Plan teknik i miratuar para fillimit të punës",
      "Montim nga ekip i certifikuar",
      "Testim dhe konfigurim para dorëzimit",
      "Dokumentacion teknik i plotë"
    ]
  },
  {
    title: "Mirëmbajtja e ashensorëve",
    category: "Mirëmbajtje",
    icon: "maintain",
    image: "images/mirembajtje.svg",
    lead: "Kontrolle periodike që e mbajnë ashensorin në punë të sigurt dhe i parandalojnë defektet para se të ndodhin.",
    body: "Mirëmbajtja periodike është mënyra më e lirë për ta mbajtur një ashensor në punë. Në çdo vizitë kontrollojmë sistemin e frenimit, litarët ose rripat, dyert dhe fotoqelizat, panelin e kontrollit, ndriçimin dhe alarmin. Pjesët që fillojnë të konsumohen zëvendësohen para se të shkaktojnë ndalje. Pas çdo vizite merrni raport me gjendjen e sistemit dhe punët e kryera.",
    points: [
      "Kontroll i sistemit të frenimit dhe i litarëve",
      "Kontroll i dyerve, fotoqelizave dhe sensorëve",
      "Testim i alarmit dhe i komunikimit emergjent",
      "Zëvendësim i pjesëve të konsumuara",
      "Raport i shkruar pas çdo vizite"
    ]
  },
  {
    title: "Modernizimi i ashensorëve",
    category: "Modernizim",
    icon: "modernize",
    image: "images/modernizim.svg",
    lead: "Përditësim i sistemeve ekzistuese me teknologji më efikase, komoditet më të lartë dhe standarde më të avancuara sigurie.",
    body: "Një ashensor i vjetër rrallë ka nevojë të zëvendësohet i tëri. Në shumicën e rasteve mjafton modernizimi i pjesëve kritike: kontrolli elektronik, motori, dyert, kabina dhe sistemet e sigurisë. Rezultati është lëvizje më e qetë, konsum më i ulët i energjisë, pritje më e shkurtër dhe një kabinë që duket si e re — zakonisht me kosto dhe ndërprerje dukshëm më të vogël se një instalim i ri.",
    points: [
      "Vlerësim i gjendjes së sistemit ekzistues",
      "Propozim me faza dhe kosto të ndara",
      "Ndërprerje minimale për banorët ose stafin",
      "Konsum më i ulët i energjisë",
      "Standarde bashkëkohore të sigurisë"
    ]
  },
  {
    title: "Servisi dhe riparimi",
    category: "Mirëmbajtje",
    icon: "repair",
    image: "images/dhoma-teknike.svg",
    lead: "Diagnostikim dhe riparim i defekteve teknike — nga ndalja e papritur te problemet e dyerve dhe të kontrollit.",
    body: "Kur një ashensor ndalon, problemi i parë është gjetja e shkakut. Ekipi vjen me pajisje diagnostike, lokalizon defektin dhe ju thotë qartë çfarë duhet riparuar dhe sa kushton para se të fillojë puna. Riparojmë defekte të kontrollit elektronik, dyerve, motorit, sistemit të frenimit dhe sensorëve, duke përdorur pjesë që përputhen me sistemin ekzistues.",
    points: [
      "Diagnostikim me pajisje profesionale",
      "Kosto e qartë para fillimit të riparimit",
      "Riparim i kontrollit, dyerve dhe motorit",
      "Pjesë të përshtatura me sistemin ekzistues",
      "Testim i plotë pas çdo ndërhyrjeje"
    ]
  },
  {
    title: "Ashensorë për ndërtesa banimi",
    category: "Instalim",
    icon: "residential",
    image: "images/ndertesa-moderne.svg",
    lead: "Zgjidhje për ndërtesa kolektive dhe komplekse rezidenciale, të llogaritura sipas numrit të banesave dhe kateve.",
    body: "Në një ndërtesë banimi ashensori punon çdo ditë gjatë tërë vitit, dhe kostoja e mirëmbajtjes ndahet mes banorëve. Prandaj sistemi zgjidhet që në fillim me kapacitet të llogaritur sipas numrit të banesave, me konsum të ulët energjie dhe me pjesë që gjenden lehtë në treg. Bashkëpunojmë me investitorë, administratorë ndërtesash dhe këshilla banorësh.",
    points: [
      "Kapacitet i llogaritur sipas numrit të banesave",
      "Konsum i ulët i energjisë",
      "Punë e qetë, e përshtatshme për ndërtesa banimi",
      "Pjesë të disponueshme lehtë në treg",
      "Bashkëpunim me administratorë dhe këshilla banorësh"
    ]
  },
  {
    title: "Ashensorë për objekte komerciale",
    category: "Instalim",
    icon: "commercial",
    image: "images/dyert-automatike.svg",
    lead: "Sisteme për zyra, hotele, qendra tregtare dhe objekte me fluks të lartë përdoruesish.",
    body: "Në objekte komerciale ashensori matet me kohën e pritjes. Sistemet që instalojmë projektohen për fluks të lartë: shpejtësi dhe kapacitet të përshtatur, dyer me hapje të shpejtë dhe kontroll që i shpërndan thirrjet në mënyrë efikase kur ka disa kabina. Për hotele dhe klinika marrim parasysh edhe qetësinë, qasjen për persona me aftësi të kufizuara dhe transportin e pajisjeve.",
    points: [
      "Projektim sipas fluksit të pritur të përdoruesve",
      "Kontroll efikas kur objekti ka disa kabina",
      "Qasje pa pengesa për të gjithë përdoruesit",
      "Zgjidhje për transport pajisjesh dhe mallrash",
      "Mirëmbajtje me kontratë vjetore"
    ]
  },
  {
    title: "Zgjidhje të personalizuara",
    category: "Konsulencë",
    icon: "custom",
    image: "images/paneli-kontrollit.svg",
    lead: "Konsultim teknik dhe konfigurim i sistemit sipas objektit, kapacitetit dhe kërkesave të projektit.",
    body: "Jo çdo objekt hyn në një katalog. Nëse keni bosht me përmasa jo standarde, kufizime në lartësi, kërkesa arkitektonike për kabinën ose një projekt ende në fazë vizatimi, punojmë me ju dhe me arkitektin derisa të gjejmë konfigurimin që funksionon. Përfshihen zgjedhja e materialeve të kabinës, ndriçimi, paneli operativ dhe integrimi me sistemet e objektit.",
    points: [
      "Konsultim që në fazën e projektimit",
      "Zgjidhje për boshte me përmasa jo standarde",
      "Përzgjedhje materialesh dhe ndriçimi për kabinën",
      "Integrim me sistemet ekzistuese të objektit",
      "Bashkëpunim me arkitektë dhe investitorë"
    ]
  }
];

/* --- Zgjidhje për çdo objekt ---------------------------------------- */
const SOLUTIONS = {
  eyebrow: "Zgjidhje për çdo objekt",
  title: "Sistemi zgjidhet sipas objektit, jo anasjelltas",
  body: "Dy ndërtesa me të njëjtin numër katesh mund të kërkojnë dy ashensorë krejt të ndryshëm. Para se të propozojmë çfarëdo sistemi, matim dhe vlerësojmë gjashtë gjëra.",
  image: "images/ndertesa-moderne.svg",
  imageAlt: "Vizatim teknik i një ndërtese moderne me bosht ashensori të xhamtë",
  factors: [
    { label: "Lloji i ndërtesës",      value: "Banim, zyra, hotel, klinikë apo objekt publik" },
    { label: "Numri i kateve",         value: "Nga objekte të ulëta te ndërtesa shumëkatëshe" },
    { label: "Kapaciteti i nevojshëm", value: "Numri i personave dhe pesha maksimale" },
    { label: "Frekuenca e përdorimit", value: "Sa ngarkohet sistemi në orët e pikut" },
    { label: "Kërkesat teknike",       value: "Përmasat e boshtit, energjia, hapësira teknike" },
    { label: "Standardet e sigurisë",  value: "Pajisjet mbrojtëse dhe kontrollet e detyrueshme" }
  ],
  buildingsLabel: "Punojmë me",
  buildings: [
    "Ndërtesa banimi", "Banesa kolektive", "Zyra", "Hotele",
    "Qendra tregtare", "Klinika dhe spitale", "Objekte publike",
    "Objekte komerciale", "Ndërtesa të reja", "Objekte për modernizim"
  ]
};

/* --- Instalime të reja ----------------------------------------------- */
const INSTALL = {
  eyebrow: "Instalime të reja",
  title: "Nga konsultimi te vënia në punë",
  body: "Për ndërtesa të reja, sa më herët të përfshihemi aq më i lirë del sistemi. Kur boshti planifikohet bashkë me ashensorin, shmangen ndryshimet e kushtueshme në fazën e ndërtimit dhe kabina del me përmasat maksimale që lejon hapësira.",
  note: "Punojmë me investitorë, kompani ndërtimi dhe arkitektë që nga faza e vizatimit.",
  image: "images/instalim-i-ri.svg",
  imageAlt: "Vizatim teknik i boshtit të ashensorit me shina, kabinë dhe kundërpeshë",
  phases: [
    { title: "Matja dhe analiza e boshtit",     text: "Verifikojmë përmasat, hapësirën teknike dhe furnizimin me energji." },
    { title: "Zgjedhja e sistemit",             text: "Përcaktojmë kapacitetin, shpejtësinë, dyert dhe pajisjen e kabinës." },
    { title: "Montimi nga ekipi teknik",        text: "Shinat, kabina, motori dhe kontrolli montohen sipas planit të miratuar." },
    { title: "Testimi dhe vënia në punë",       text: "Sistemi testohet nën ngarkesë dhe dorëzohet me dokumentacion." }
  ]
};

/* --- Modernizimi ----------------------------------------------------- */
const MODERNIZE = {
  eyebrow: "Modernizimi i ashensorëve",
  title: "Mbani boshtin. Ndërroni atë që ka rëndësi",
  body: "Modernizimi bëhet me faza, sipas buxhetit dhe sipas asaj që ka nevojë më urgjente. Këto janë pjesët që përditësohen më shpesh.",
  image: "images/modernizim.svg",
  imageAlt: "Krahasim teknik mes një kabine të vjetër dhe një kabine të modernizuar",
  items: [
    { title: "Kontroll elektronik",         text: "Panel kontrolli i ri, me diagnostikë dhe ndalje më të buta." },
    { title: "Panele operative",            text: "Butona dhe ekrane të lexueshme, me sinjalizim zanor." },
    { title: "Dyert automatike",            text: "Hapje e qetë, sensorë sigurie dhe mbyllje e kontrolluar." },
    { title: "Motorë dhe sisteme lëvizëse", text: "Lëvizje pa dridhje dhe konsum dukshëm më i ulët." },
    { title: "Ndriçim",                     text: "Ndriçim LED me jetëgjatësi të lartë dhe energji minimale." },
    { title: "Kabina",                      text: "Materiale të reja, pasqyrë, dysheme dhe dorëza sipas objektit." },
    { title: "Sisteme sigurie",             text: "Frenim emergjent, alarm dhe komunikim me botën e jashtme." },
    { title: "Teknologji efikase",          text: "Rikuperim energjie dhe kursim kur ashensori nuk përdoret." }
  ]
};

/* --- Mirëmbajtje dhe servis ------------------------------------------ */
const MAINTENANCE = {
  eyebrow: "Mirëmbajtje dhe servis",
  title: "Defektet lajmërohen para se të ndodhin",
  body: "Shumica e ndaljeve nuk vijnë papritur. Dyer që mbyllen ngadalë, dridhje në nisje, zhurmë nga dhoma teknike apo ndriçim që pulson janë shenja që një kontroll periodik i kap me kohë — kur riparimi është ende i vogël dhe ashensori nuk ka nevojë të dalë nga përdorimi.",
  image: "images/dhoma-teknike.svg",
  imageAlt: "Vizatim teknik i dhomës së makinerisë me motor, rrotë tërheqëse dhe panel kontrolli",
  plans: [
    {
      title: "Kontratë mirëmbajtjeje",
      lead: "Për ndërtesa që duan kosto të parashikueshme.",
      points: [
        "Vizita periodike sipas planit të rënë dakord",
        "Raport i shkruar pas çdo kontrolli",
        "Prioritet në rast defekti",
        "Çmim vjetor i njohur paraprakisht"
      ]
    },
    {
      title: "Ndërhyrje me thirrje",
      lead: "Për defekte të veçanta ose objekte pa kontratë.",
      points: [
        "Diagnostikim në objekt",
        "Kosto e qartë para fillimit të punës",
        "Riparim dhe testim i plotë",
        "Rekomandime me shkrim pas ndërhyrjes"
      ]
    }
  ]
};

/* --- Pse Zone Group Elevators ---------------------------------------------- */
const REASONS = {
  eyebrow: "Pse Zone Group Elevators?",
  title: "Tetë arsye që i mbajmë me punë, jo me fjalë",
  items: [
    { title: "Ekspertizë profesionale",   text: "Ekip teknik i trajnuar për instalim, modernizim dhe diagnostikim." },
    { title: "Instalime të sigurta",      text: "Asnjë sistem nuk dorëzohet para se të plotësojë kërkesat e sigurisë." },
    { title: "Teknologji moderne",        text: "Kontroll elektronik, motorë efikasë dhe dyer bashkëkohore." },
    { title: "Standard i lartë i punës",  text: "Punë e pastër në objekt dhe afate që i komunikojmë qartë." },
    { title: "Zgjidhje të personalizuara",text: "Konfigurimi ndjek objektin, kërkesat dhe buxhetin tuaj." },
    { title: "Mirëmbajtje profesionale",  text: "Kontrolle periodike me raport të shkruar pas çdo vizite." },
    { title: "Mbështetje teknike",        text: "Një numër i vetëm për pyetje teknike, servis dhe pjesë." },
    { title: "Përkushtim ndaj sigurisë",  text: "Siguria e përdoruesit është kriteri i parë në çdo vendim teknik." }
  ]
};

/* --- Si funksionon --------------------------------------------------- */
const PROCESS = {
  eyebrow: "Si funksionon?",
  title: "Gjashtë hapa, pa surpriza",
  steps: [
    { title: "Na kontaktoni",                       text: "Telefononi ose plotësoni formularin dhe përshkruani shkurt objektin." },
    { title: "Analizojmë objektin dhe kërkesat",    text: "Vizitojmë objektin, masim boshtin dhe vlerësojmë kushtet teknike." },
    { title: "Propozojmë zgjidhjen e përshtatshme", text: "Merrni propozim me sistemin e rekomanduar, afatin dhe koston." },
    { title: "Planifikojmë dhe realizojmë punën",   text: "Caktojmë datat, koordinohemi me objektin dhe kryejmë ndërhyrjen." },
    { title: "Testojmë dhe konfigurojmë sistemin",  text: "Sistemi testohet nën ngarkesë para se të vihet në përdorim." },
    { title: "Ofrojmë mirëmbajtje dhe mbështetje",  text: "Vazhdojmë me kontrolle periodike dhe mbetemi të arritshëm." }
  ]
};

/* --- Kërko ofertë ---------------------------------------------------- */
const OFFER = {
  eyebrow: "Kërko ofertë",
  title: "Na tregoni për objektin",
  body: "Plotësoni formularin dhe kthehemi me një propozim. Nëse e keni më shpejt me telefon, numri është poshtë — përgjigjemi edhe atje.",
  submit: "Përgatit kërkesën",
  requiredNote: "Fushat me * janë të detyrueshme.",
  objectTypes: [
    "Ndërtesë banimi", "Banesa kolektive", "Zyra", "Hotel",
    "Qendër tregtare", "Klinikë ose spital", "Objekt publik",
    "Objekt komercial", "Ndërtesë e re në projekt", "Tjetër"
  ],
  serviceTypes: [
    "Instalim i ri", "Modernizim", "Mirëmbajtje", "Servis ose riparim", "Konsultim teknik"
  ],
  fields: {
    name:    { label: "Emri dhe mbiemri *", placeholder: "p.sh. Arben Krasniqi" },
    phone:   { label: "Telefoni *",         placeholder: "p.sh. 049 123 456" },
    email:   { label: "Email",              placeholder: "emri@shembull.com" },
    object:  { label: "Lloji i objektit *", placeholder: "Zgjidhni llojin e objektit" },
    service: { label: "Shërbimi *",         placeholder: "Zgjidhni shërbimin" },
    floors:  { label: "Numri i kateve",     placeholder: "p.sh. 6" },
    message: { label: "Kërkesa juaj *",     placeholder: "Përshkruani shkurt objektin dhe çfarë ju nevojitet…" }
  },
  mailSubject: "Kërkesë për ofertë — Zone Group Elevators"
};

/* --- Kontakti -------------------------------------------------------- */
const CONTACT = {
  eyebrow: "Kontakti",
  title: "Flisni drejtpërdrejt me ekipin",
  body: "Pronarë banesash, administratorë ndërtesash, arkitektë, kompani ndërtimi dhe biznese — na kontaktoni për çfarëdo pyetjeje teknike ose kërkesë për ofertë.",
  footerNote: "Keni një ashensor që ka nevojë për servis ose modernizim? Telefononi dhe bisedojmë."
};

window.ZONE = {
  DISPLAY_PHONE, CALL_PHONE, EMAIL, COVERAGE, HOURS, BASE_CITY, SISTER_BRAND,
  TEXT, NAV, HERO, SERVICES, SOLUTIONS, INSTALL, MODERNIZE,
  MAINTENANCE, REASONS, PROCESS, OFFER, CONTACT
};
