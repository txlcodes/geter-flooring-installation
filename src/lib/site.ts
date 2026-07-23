export const site = {
  name: "Geter Flooring Installation",
  shortName: "Geter Flooring",
  email: "info@geterflooring.com", // placeholder — confirm with client
  facebookUrl: "#", // placeholder — swap for the real Facebook page URL once confirmed
  facebookLabel: "Message Us on Facebook",
  address: "Leesburg, GA", // no storefront — home-based, serves Lee County
  mapsHref: "https://maps.google.com/?q=Leesburg,+GA",
  hours: "Message us anytime — we typically reply the same day",
  tagline: "Leesburg's flooring installer — hardwood, LVP, tile, carpet & repair, done right.",
  serving: "Flooring installation & repair for Leesburg & Lee County",
  city: "Leesburg",
  region: "Lee County", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Quality Flooring · Fair Prices", // only shown in wordmark mode
  },

  // ── Header amber strip ───────────────────────────────────────────────
  headerTag: "Leesburg's flooring installer — hardwood, LVP, tile & carpet",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Newly established in Leesburg, GA but backed by years of hands-on flooring experience — hardwood, laminate, LVP, tile and carpet installation, plus floor repair and refinishing, for homeowners across Lee County and Southwest Georgia.",
  footerVisitLine: "Free on-site estimates, by appointment",
  footerAreaSuffix: "and surrounding Southwest Georgia communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for a new floor?",
  ctaHeadingAccent: "Let's talk about your space.",
  ctaSub:
    "Send us a message on Facebook or drop us an email with a few photos and your rough measurements — we'll get back to you the same day with next steps.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Geter Flooring Installation. What can we help you with?",
    quick: [
      { key: "estimate", label: "📐 Get a free estimate" },
      { key: "type", label: "🪵 Ask about a flooring type" },
      { key: "repair", label: "🔧 Floor repair or refinish" },
      { key: "visit", label: "📍 Service area & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      estimate: "Free estimate",
      type: "Flooring type question",
      repair: "Floor repair or refinish",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what room(s) and what type of flooring are you thinking about?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Geter Flooring Installation | Flooring Installation & Repair in Leesburg, GA",
      description:
        "Geter Flooring Installation serves Leesburg, GA and Lee County: hardwood, laminate, LVP, tile and carpet installation, plus floor repair, refinishing and subfloor prep. Message us on Facebook for a free estimate.",
      keywords: [
        "flooring installer Leesburg GA",
        "hardwood floor installation Lee County",
        "laminate flooring installation Georgia",
        "LVP flooring installer Leesburg",
        "tile flooring installation Lee County",
        "carpet installation Leesburg GA",
        "floor refinishing Southwest Georgia",
        "flooring contractor Albany GA",
      ],
    },
    services: {
      title: "Services | Geter Flooring Installation — Leesburg, GA",
      description:
        "Hardwood, laminate, LVP, tile and carpet installation, plus floor repair, refinishing and subfloor prep — Geter Flooring Installation serving Leesburg, GA and Lee County.",
    },
    contact: {
      title: "Contact | Geter Flooring Installation — Leesburg, GA",
      description:
        "Message Geter Flooring Installation on Facebook or send us an email for a free flooring estimate in Leesburg, GA and Lee County.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Leesburg,+GA", icon: "google" },
];

// Contact form service dropdown
export const contactServices = [
  "Hardwood Installation",
  "Laminate / LVP Flooring",
  "Tile Flooring",
  "Carpet Installation",
  "Floor Repair / Refinishing",
  "Subfloor Prep",
  "Something Else",
];
export const contactFormButtonLabel = "Request a Free Estimate";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Free Estimates", icon: "handshake" },
  { label: "All Flooring Types", icon: "boxes" },
  { label: "Clean, Careful Installs", icon: "wrench" },
  { label: "Locally Owned", icon: "store" },
];

// "Tired of…" pain points
export const painPoints = [
  "Installers who never call you back",
  "A quote that changes once the flooring's already ordered",
  "Waiting weeks for a crew to show up",
  "Seams, gaps and squeaks left behind after the \"finished\" job",
  "Being talked into materials you didn't ask for",
  "No one who'll take on a small repair job",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Hands-On Installers",
    desc: "Hardwood, laminate, LVP, tile and carpet installed by someone who measures twice and gets the seams right the first time.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "One clear estimate before materials are ordered or a single plank is laid. No bigger number once the job's underway.",
  },
  {
    icon: "boxes",
    title: "Every Flooring Type",
    desc: "Hardwood, laminate, LVP, tile, carpet, repairs and refinishing — one call covers whatever room you're working on.",
  },
  {
    icon: "store",
    title: "Local & Family-Run",
    desc: "Newly set up right here in Leesburg — not a call center or a franchise crew. Straight answers from someone who knows your name.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Free on-site estimate before any work begins",
  "Clean, careful installs with tight seams and no shortcuts",
  "Old flooring removal and subfloor prep handled for you",
  "Hardwood, laminate, LVP, tile and carpet — one installer",
  "Residential jobs, big or small, done right",
];

// Honest trust strip
export const trustBadges = [
  "Free Estimates",
  "Upfront Pricing",
  "Newly Established",
  "Years of Hands-On Experience",
  "Residential Flooring",
  "Local & Family-Run",
];

// What We Do (image cards)
export const services = [
  {
    title: "Hardwood Flooring Installation",
    desc: "Solid and engineered hardwood installed and finished clean — tight seams, level subfloor, and a finish that's built to last.",
    img: "/images/hardwood-floor.jpg",
  },
  {
    title: "Laminate & LVP Flooring",
    desc: "Laminate and luxury vinyl plank installed fast and durable — a great fit for kitchens, bathrooms and busy family rooms.",
    img: "/images/laminate-flooring.jpg",
  },
  {
    title: "Tile Flooring Installation",
    desc: "Tile installed with even spacing and clean grout lines for kitchens, bathrooms, entryways and anywhere that needs to hold up.",
    img: "/images/tile-flooring.jpg",
  },
  {
    title: "Carpet Installation",
    desc: "Carpet and padding installed and stretched properly — no ripples, no loose seams, just a soft floor that stays looking new.",
    img: "/images/carpet-installation.jpg",
  },
  {
    title: "Floor Repair & Refinishing",
    desc: "Squeaky boards, water damage, worn finish or scratched hardwood — repaired, sanded and refinished back to like-new.",
    img: "/images/floor-refinishing.jpg",
  },
  {
    title: "Subfloor Preparation",
    desc: "A flat, solid, dry subfloor before anything gets installed on top — the step that decides whether your new floor lasts.",
    img: "/images/subfloor-prep.jpg",
  },
];

export const reasons = [
  {
    title: "Real Installers, Real Work",
    desc: "Every floor is measured, prepped and installed by someone who's done this for years — not a rotating crew of subs.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before materials are ordered. No surprise numbers once the old flooring is already out.",
  },
  {
    title: "Every Room, Every Flooring Type",
    desc: "Hardwood, laminate, LVP, tile or carpet — one installer for the whole house instead of juggling different contractors.",
  },
  {
    title: "Hometown, Not a Franchise",
    desc: "Newly set up in Leesburg with years of hands-on experience behind it — straight answers and fair prices, every job.",
  },
];

export const steps = [
  {
    title: "Message Us",
    desc: "Send a message on Facebook or an email with a few photos of the room and what you have in mind.",
  },
  {
    title: "Free On-Site Estimate",
    desc: "We come out, measure the space, look at the subfloor, and talk through flooring options that fit your budget.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One clear number before any materials are ordered or any old flooring comes up.",
  },
  {
    title: "Clean, Careful Install",
    desc: "Old flooring removed, subfloor prepped, and your new floor installed with tight seams and no shortcuts.",
  },
  {
    title: "Walkthrough & Done",
    desc: "We walk the finished floor with you before we call it done — no loose ends, no follow-up punch list.",
  },
];

export const testimonials = [
  {
    name: "Denise W.",
    area: "Leesburg, GA",
    text: "Had LVP put down through our kitchen and hallway. Showed up when he said he would, gave us one price and stuck to it, and the seams are barely visible. Couldn't ask for more.",
  },
  {
    name: "Marcus T.",
    area: "Albany, GA",
    text: "We had an old hardwood floor that looked rough for years. Had it sanded and refinished and it looks brand new — floor's the first thing people notice walking in now.",
  },
  {
    name: "Patricia G.",
    area: "Sylvester, GA",
    text: "Needed carpet replaced in three bedrooms on short notice. Got a fair quote fast, the install was clean, and there wasn't a single ripple anywhere. Will call again for the next room.",
  },
];

export const areas = [
  "Leesburg",
  "Smithville",
  "Albany",
  "Sylvester",
  "Americus",
  "Dawson",
  "Cordele",
  "Camilla",
  "Lee County",
  "Dougherty County",
  "Worth County",
  "Sumter County",
];

export const faqs = [
  {
    q: "Are you new? Do you have experience with flooring?",
    a: "We're a newly established business here in Leesburg, but the installer behind it has years of hands-on flooring experience. You're getting an experienced hand with a hometown shop's attention to detail.",
  },
  {
    q: "What types of flooring do you install?",
    a: "Hardwood, laminate, LVP (luxury vinyl plank), tile and carpet, plus floor repair, refinishing and subfloor prep. One call covers whatever room you're working on.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. We'll come out, measure the space, and give you one clear estimate before any materials are ordered — no surprise numbers once the old flooring is out.",
  },
  {
    q: "How do I get a quote?",
    a: "Message us on Facebook or send an email with a few photos of the room and rough measurements. We'll follow up the same day to schedule a free on-site estimate.",
  },
  {
    q: "Do you remove the old flooring?",
    a: "Yes. Removal of the old flooring and any needed subfloor prep is part of the job — you don't need to clear it out yourself beforehand unless you'd like to.",
  },
  {
    q: "Can you repair an existing floor instead of replacing it?",
    a: "Often, yes. Squeaky boards, water-damaged sections, worn finish or a few damaged tiles can usually be repaired or refinished instead of a full replacement — ask and we'll take a look.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in Leesburg and serve Lee County along with nearby Albany, Sylvester, Americus, Dawson, Cordele, Camilla and the rest of Southwest Georgia.",
  },
  {
    q: "Do you only do small jobs, or full-home flooring too?",
    a: "Both. A single room, a full-home flooring replacement, or just a repair — we take on residential jobs of any size.",
  },
];

export const gallery = [
  { img: "/images/hardwood-floor.jpg", title: "Hardwood installation & refinishing" },
  { img: "/images/laminate-flooring.jpg", title: "Laminate & LVP flooring" },
  { img: "/images/tile-flooring.jpg", title: "Tile flooring installation" },
  { img: "/images/carpet-installation.jpg", title: "Carpet installation" },
  { img: "/images/floor-refinishing.jpg", title: "Floor repair & refinishing" },
  { img: "/images/subfloor-prep.jpg", title: "Subfloor preparation" },
];
