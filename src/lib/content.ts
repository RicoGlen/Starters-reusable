export const HERO = {
  eyebrow: "Premium web studio | Nederland",
  headline1: "Websites die",
  headline2: "jouw",
  headlineHighlight: "bedrijf online",
  headline3: "sterker maken.",
  sub:
    "Gebruik deze starter als basis voor snelle, moderne en conversiegerichte websites voor nieuwe klanten. Pas merk, aanbod en content aan per project.",
  bullets: [
    "Herbruikbare basis voor nieuwe klantsites",
    "Snelle lancering met vaste structuur",
    "Mobile-first en performancegericht",
    "Eenvoudig aan te passen per branche",
  ],
  cta1: "Plan een kennismaking",
  cta2: "Bekijk de aanpak",
};

export const TRUST = {
  eyebrow: "Waarom dit een sterke starter is",
  pills: [
    { text: "Modulaire homepage-secties", color: "var(--c-amber)" },
    { text: "Snelle doorvertaling naar nieuwe merken", color: "var(--c-blue)" },
    { text: "Mobile-first en Core Web Vitals gericht", color: "var(--c-sage)" },
    { text: "Heldere contentstructuur voor sales en SEO", color: "var(--c-rose)" },
    { text: "Centrale config voor merk en navigatie", color: "var(--c-amber)" },
    { text: "Makkelijk uit te breiden per klant", color: "var(--c-blue)" },
  ],
};

export const SERVICES_SECTION = {
  eyebrow: "Pakketten",
  title: "Kies de juiste basis",
  sub:
    "Van een compacte starter-site tot een uitgebreid maatwerk traject, allemaal vanuit dezelfde herbruikbare fundering.",
  cardCtaLabel: "Meer info",
};

export interface Service {
  idx: string;
  name: string;
  tier: "amber" | "blue" | "sage";
  timeline: string;
  price: string;
  featured: boolean;
  badge: string | null;
  included: string[];
}

export const SERVICES: Service[] = [
  {
    idx: "01",
    name: "Starter",
    tier: "amber",
    timeline: "4-7 dagen",
    price: "Vanaf EUR 699",
    featured: false,
    badge: null,
    included: [
      "Tot 5 pagina's",
      "Responsief ontwerp",
      "Contactformulier",
      "Basis-SEO setup",
      "Analytics-klaar",
      "1 revisieronde",
    ],
  },
  {
    idx: "02",
    name: "Business",
    tier: "blue",
    timeline: "2-4 weken",
    price: "Vanaf EUR 1.500",
    featured: true,
    badge: "Meest gekozen",
    included: [
      "Tot 12 pagina's",
      "Maatwerk design",
      "CMS of bewerkbare content",
      "Uitgebreide SEO setup",
      "Conversie-optimalisatie",
      "2 revisierondes",
      "Support na livegang",
    ],
  },
  {
    idx: "03",
    name: "Premium",
    tier: "sage",
    timeline: "4-8 weken",
    price: "Prijs op aanvraag",
    featured: false,
    badge: null,
    included: [
      "Onbeperkt pagina's",
      "Volledig maatwerk",
      "Headless CMS of integraties",
      "Geavanceerde animaties",
      "Performance-audit",
      "Meerdere revisierondes",
      "Uitgebreide support",
    ],
  },
];

export const INDUSTRIES_SECTION = {
  eyebrow: "Sectoren",
  title: "Geschikt voor meerdere branches",
  sub:
    "Pas deze starter eenvoudig aan voor dienstverleners, lokale bedrijven, niche merken en groeiende teams.",
};

export const INDUSTRIES = [
  { icon: "MR", label: "Mode & Retail", sub: "Brand sites en webshops", color: "var(--c-rose)" },
  { icon: "AU", label: "Automotive", sub: "Dealers en detailing", color: "var(--c-blue)" },
  { icon: "VG", label: "Vastgoed", sub: "Makelaars en projecten", color: "var(--c-amber)" },
  { icon: "HF", label: "Health & Fitness", sub: "Studios en coaches", color: "var(--c-sage)" },
  { icon: "HR", label: "Horeca", sub: "Restaurants en hotels", color: "var(--c-rose)" },
  { icon: "JF", label: "Juridisch & Finance", sub: "Kantoren en adviseurs", color: "var(--c-blue)" },
  { icon: "BA", label: "Bouw & Ambacht", sub: "Aannemers en installateurs", color: "var(--c-amber)" },
  { icon: "OC", label: "Onderwijs & Coaching", sub: "Trainers en instituten", color: "var(--c-sage)" },
];

export const PROCESS_SECTION = {
  eyebrow: "Werkwijze",
  title: "Van starter naar klantsite",
  sub: "Een vaste aanpak maakt het sneller om nieuwe websites op te zetten zonder kwaliteit te verliezen.",
};

export interface ProcessStep {
  n: string;
  title: string;
  color: string;
  desc: string;
  duration: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    n: "01",
    title: "Merk invullen",
    color: "var(--c-blue)",
    desc: "Werk naam, contactinfo, navigatie en metadata bij in de site-config voor de nieuwe klant.",
    duration: "30-60 min",
  },
  {
    n: "02",
    title: "Content aanpassen",
    color: "var(--c-amber)",
    desc: "Vervang headlines, diensten, sectoren en voorbeelden in de centrale contentlaag.",
    duration: "1-2 dagen",
  },
  {
    n: "03",
    title: "Design finetunen",
    color: "var(--c-sage)",
    desc: "Stem kleuren, beeldtaal en details af op het merk zonder de basisstructuur opnieuw op te bouwen.",
    duration: "1-3 dagen",
  },
  {
    n: "04",
    title: "Lanceren",
    color: "var(--c-rose)",
    desc: "Controleer de site, rond klantfeedback af en zet de nieuwe website live.",
    duration: "1 dag",
  },
];

export const CAREPLUS = {
  eyebrow: "Support",
  title: "Ook bruikbaar als support-propositie",
  sub:
    "Deze sectie kan per klant worden ingezet voor onderhoud, support, hosting of een doorlopend optimalisatiepakket na livegang.",
  cta: "Bespreek support",
  features: [
    "Updates en onderhoud",
    "Uptime monitoring",
    "Snelheidsoptimalisatie",
    "Beveiligingscontroles",
    "Kleine contentwijzigingen",
    "Snelle supportlijnen",
  ],
};

export const SHOWCASE_SECTION = {
  eyebrow: "Voorbeelden",
  title: "Gebruik cases als inspiratie",
  sub: "Vervang deze demo-projecten door echte klantcases zodra je de starter inzet.",
};

export interface ShowcaseItem {
  name: string;
  sector: string;
  desc: string;
  bg: string;
  accent: string;
  href?: string;
}

export const SHOWCASE: ShowcaseItem[] = [
  {
    name: "Northline Studio",
    sector: "Creative Services",
    desc: "Merksite voor een boutique studio met duidelijke CTA's en sterke caseblokken.",
    bg: "oklch(0.22 0.05 30)",
    accent: "var(--c-rose)",
  },
  {
    name: "Drive Detail",
    sector: "Automotive",
    desc: "Servicegerichte site met prijspakketten, vertrouwen en eenvoudige lead capture.",
    bg: "oklch(0.20 0.06 245)",
    accent: "var(--c-blue)",
  },
  {
    name: "Oak & Stone",
    sector: "Home Services",
    desc: "Lokale bedrijfswebsite met focus op autoriteit, snelheid en offerte-aanvragen.",
    bg: "oklch(0.21 0.05 155)",
    accent: "var(--c-sage)",
  },
];

export const CONTACT_SECTION = {
  eyebrow: "Contact",
  title: "Start het volgende project",
  sub: "Vertel kort voor welk type klantsite je deze starter wilt inzetten.",
  successTitle: "Bericht ontvangen",
  successSub: "We nemen binnen 1 werkdag contact op.",
  optionsLegend: "Ik ben geinteresseerd in",
  options: ["Starter", "Business", "Premium", "Redesign", "Support", "Anders"],
  fields: {
    name: "Naam",
    company: "Bedrijf",
    email: "E-mailadres",
    message: "Bericht",
  },
  placeholders: {
    name: "Jouw naam",
    company: "Bedrijfsnaam (optioneel)",
    email: "jouw@email.nl",
    message: "Vertel iets over het project...",
  },
  submitLabel: "Verstuur aanvraag",
};

export const CONTACT_INFO = {
  studio: "Nederland\nRemote-first",
  response: "Binnen 1 werkdag\nMa-Vr",
  werkgebied: "Heel Nederland\nEn remote daarbuiten",
  languages: "Nederlands\nEnglish",
};
