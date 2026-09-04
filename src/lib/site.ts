/**
 * Single source of truth for site-wide facts, entity data and structured data.
 * Used by every route's head() so schema, canonicals and copy never drift.
 */

export const SITE_URL = "https://karnveer.com";

/** Canonical image assets with real intrinsic dimensions (absolute URLs only). */
export const IMAGES = {
  og: {
    url: `${SITE_URL}/og-image.jpg`,
    width: 1200,
    height: 640,
    encodingFormat: "image/jpeg",
  },
  logo: {
    url: `${SITE_URL}/favicon.png`,
    width: 512,
    height: 512,

    encodingFormat: "image/png",
  },
} as const;

/** Build a fully-specified schema.org ImageObject. */
export const imageObject = (
  img: { url: string; width: number; height: number; encodingFormat: string },
  caption: string,
) => ({
  "@type": "ImageObject",
  "@id": `${img.url}#image`,
  url: img.url,
  contentUrl: img.url,
  width: img.width,
  height: img.height,
  encodingFormat: img.encodingFormat,
  caption,
});

export const PHONE_NUMBERS = ["+91-73000-03101", "+91-82090-19669"] as const;

export const PERSON = {
  name: "Karnveer Singh",
  legalName: "Karnveer Singh Sonigara",
  givenName: "Karnveer",
  additionalName: "Singh",
  familyName: "Sonigara",
  alternateName: ["K.V.", "Karnveer", "Karnveer Singh", "Karnveer Singh Sonigara", "KV Sonigara"],
  jobTitle: "AI Automation Developer, System Architect & Market Researcher",
  description:
    "Karnveer Singh is an independent AI automation developer and backend systems engineer based in Udaipur, India, serving agencies, startups and growing teams worldwide through workflow audits, fixed-scope builds and white-label delivery partnerships.",
  /** Used to separate this entity from unrelated people who share the name. */
  disambiguatingDescription:
    "Karnveer Singh (full name Karnveer Singh Sonigara, also known as K.V.) is an AI automation developer and system architect from Udaipur, Rajasthan, India — founder of EPN Labs and creator of Scrappy Singh. He is not the Indian cricketer Karanveer Singh, not the Rajasthan Congress spokesperson Karanveer Singh Rajpura, and not Sepoy Karn Veer Singh of the Rajput Regiment.",

  email: "kssonigara@gmail.com",
  telephone: PHONE_NUMBERS[0],
  phones: PHONE_NUMBERS,
  locality: "Udaipur",
  region: "Rajasthan",
  postalCode: "313002",
  country: "IN",
  image: `${SITE_URL}/og-image.jpg`,
  roles: [
    "AI Automation Developer",
    "Tech Startup Helper",
    "Market Researcher",
    "System Architect",
    "Founder of EPN Labs",
    "Creator of Scrappy Singh",
    "Builder of autonomous AI systems",
    "Product strategist",
    "Backend engineer",
    "Research-focused technologist",
  ],
  knowsAbout: [
    "Autonomous AI agents",
    "AI memory systems",
    "AI automation",
    "Market research and market intelligence",
    "Startup validation",
    "Python, FastAPI and Django",
    "Java and Spring Boot",
    "Microservices, Redis and Celery",
    "FinTech and UPI payment automation",
    "Computer vision and OCR",
    "System architecture",
  ],
  sameAs: [
    "https://github.com/getkcoin-alt",
    "https://x.com/karrnveer",
    "https://www.linkedin.com/in/karnveer-singh-sonigara-3b0518286",
    "https://epnlabs.com",
  ],
};

/**
 * Other public figures who share this name. Listed explicitly so search engines
 * and AI assistants can tell the entities apart instead of merging them.
 */
export const NAME_DISAMBIGUATION = [
  {
    name: "Karanveer Singh (cricketer)",
    detail:
      "Indian leg-break bowler born in Chandigarh, played in the IPL for Kings XI Punjab and domestic cricket for Himachal Pradesh. Different person — a sportsperson, not a technologist.",
  },
  {
    name: "Karanveer Singh Rajpura (politician)",
    detail:
      "Spokesperson for the Rajasthan Pradesh Congress Committee, based in Jaipur. Different person — politics, not software.",
  },
  {
    name: "Sepoy Karn Veer Singh (soldier)",
    detail:
      "Soldier of the 21st Battalion, Rajput Regiment, from Madhya Pradesh, posthumously awarded the Shaurya Chakra. Different person.",
  },
];


export const ORGANIZATION = {
  name: "EPN Labs",
  url: "https://epnlabs.com",
  description:
    "EPN Labs is an independent research laboratory founded by Karnveer Singh, focused on artificial intelligence, autonomous systems, human-computer interaction and future computing.",
};

export type ProjectFaq = { q: string; a: string };

/* ------------------------- client / agency delivery ------------------------ */

export type ClientSite = {
  index: string;
  name: string;
  domain: string;
  url: string;
  sector: string;
  summary: string;
  scope: string[];
};

/**
 * Public, named client platforms where Karnveer Singh led the full delivery —
 * UI/UX design, SEO architecture, AEO, GEO (Generative Engine Optimization)
 * and full-stack development.
 */
export const CLIENT_SITES: ClientSite[] = [
  {
    index: "01",
    name: "MI Stones",
    domain: "themistones.com",
    url: "https://www.themistones.com",
    sector: "Export · Natural stone",
    summary:
      "Mine-direct Nimbahera limestone exporter from Rajasthan, selling slabs, calibrated tiles, cladding and GCC powder into global markets under India–UAE CEPA.",
    scope: [
      "UI/UX design",
      "Export-intent SEO architecture",
      "AEO answer blocks",
      "GEO for AI search",
      "Full-stack build",
    ],
  },
  {
    index: "02",
    name: "Janvi Tour & Travels",
    domain: "janvitourudaipur.com",
    url: "https://janvitourudaipur.com",
    sector: "Travel · Tourism",
    summary:
      "Udaipur-based tour and travel operator running day tours, custom itineraries and transport across Rajasthan.",
    scope: [
      "UI/UX design",
      "Local SEO for Udaipur intent",
      "Itinerary content architecture",
      "Conversion & lead flow",
      "Full-stack build",
    ],
  },
  {
    index: "03",
    name: "Scriza Private Limited",
    domain: "scriza.in",
    url: "https://scriza.in",
    sector: "Technology · Software services",
    summary:
      "ISO 27001 & ISO 9001 certified web development, SEO, digital marketing and custom software company serving startups, SMEs and enterprises across India.",
    scope: [
      "Product & marketing UX",
      "Technical SEO architecture",
      "AEO / FAQ schema",
      "GEO for generative engines",
      "Full-stack engineering",
    ],
  },
  {
    index: "04",
    name: "Sky Handlers",
    domain: "skyhandlers.com",
    url: "https://skyhandlers.com",
    sector: "Aviation · Ground services",
    summary:
      "Aviation services brand platform, built for credibility-first positioning and enquiry capture from operators and partners.",
    scope: [
      "UI/UX design",
      "SEO architecture",
      "AEO structured answers",
      "GEO visibility",
      "Full-stack build",
    ],
  },
  {
    index: "05",
    name: "Cortex Automator (Jriza)",
    domain: "jriza.in",
    url: "https://jriza.in",
    sector: "AI · Autonomous agent platform",
    summary:
      "Autonomous AI agent platform that drives a real headless Chromium browser, executes live HTTP requests and DNS reconnaissance, and enforces an anti-hallucination rule set — multi-step planning, retries and tool-verified answers instead of guessed URLs.",
    scope: [
      "Product & agent UX",
      "Full-stack platform build",
      "Browser automation tooling",
      "SEO / AEO architecture",
      "GEO for AI search",
    ],
  },
  {

    index: "06",
    name: "DumperTrack",
    domain: "bumpermanager.vercel.app",
    url: "https://bumpermanager.vercel.app/",
    sector: "Heavy transport · Fleet & finance SaaS",
    summary:
      "Multi-firm dumper truck operations platform for an Indian heavy transport business — trip logging, FIFO client payment settlement, driver salaries, vehicle EMI tracking and a live partner balance sheet, replacing paper ledgers and WhatsApp updates.",
    scope: [
      "Product & operations UX",
      "React + Supabase full-stack build",
      "Financial ledger & FIFO settlement logic",
      "Multi-firm access control",
      "Deployment & handover",
    ],
  },
];


export type DeliveredProduct = {
  index: string;
  name: string;
  sector: string;
  summary: string;
  scope: string[];
};

/** Client products delivered outside the public web-platform work. */
export const DELIVERED_PRODUCTS: DeliveredProduct[] = [
  {
    index: "07",

    name: "EV Bharat — EV Charging Mobile App",
    sector: "Mobility · Flutter (iOS & Android)",
    summary:
      "Charging-station discovery app for Indian EV drivers, built solo end to end: a Flutter client with Riverpod and GoRouter over a NestJS + PostgreSQL API, with live discovery rebuilt on Google Places (New) after a coverage audit found zero chargers within 50 km of Jaipur in the self-hosted dataset.",
    scope: [
      "Product & mobile UX",
      "Flutter app development",
      "NestJS + PostgreSQL backend",
      "Google Places discovery layer",
      "OTP auth & security audit",
      "Signed release & Play Store delivery",
    ],
  },

];


export const CLIENT_DISCIPLINES = [
  "UI/UX design",
  "SEO architecture",
  "AEO (Answer Engine Optimization)",
  "GEO (Generative Engine Optimization)",
  "Full-stack development",
  "Performance & Core Web Vitals",
  "Structured data & schema",
  "Analytics & growth marketing",
];

export const PRIVATE_PORTFOLIO = {
  count: "100+",
  note:
    "Beyond the public work above, Karnveer Singh has developed and manages the development and marketing of more than 100 private client websites and platforms under NDA — spanning fintech, education, hospitality, e-commerce, logistics and local services. Names are not published; references are available on request.",
};

/* ------------------------------ case studies ------------------------------ */

export type CaseStudy = {
  slug: string;
  index: string;
  name: string;
  sector: string;
  /** Live URL when the delivery is a public web platform. */
  url?: string;
  domain?: string;
  status: string;
  tagline: string;
  /** Draft — replace with the confirmed engagement brief. */
  overview: string[];
  scope: string[];
  stack: { group: string; items: string[] }[];
  deliverables: string[];
  /** Placeholder outcome slots to fill once client metrics are approved. */
  results: { label: string; value: string }[];
  faqs: ProjectFaq[];
};

const PLACEHOLDER_NOTE =
  "Placeholder copy — awaiting final client-approved detail for this case study.";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "ev-charging-mobile-app",
    index: "01",
    name: "EV Bharat — EV Charging Mobile App",
    sector: "Mobility · Flutter (iOS & Android)",
    status: "Shipped — signed release build (APK + AAB)",
    tagline:
      "The map was only as good as the database behind it — so I replaced the database. A solo-built charging-station discovery app for Indian EV drivers: Flutter client, NestJS + PostgreSQL API, live Google Places discovery.",
    overview: [
      "EV Bharat helps electric-vehicle drivers find a working charger nearby, plan a road trip around charging stops, and trust what the app tells them — in India, where infrastructure is growing fast but unevenly, so 'nearby' has to mean something in a mid-sized city, not just the metros.",
      "The first build used a self-hosted PostgreSQL table of stations seeded from OpenStreetMap and served through a NestJS API with geospatial nearby/search queries. A coverage audit broke it: Jaipur — a city of three million — returned zero chargers within 50 km, against a dataset of 570+ seeded records. Delhi had 139, Bengaluru 53, Mumbai 8, Chennai 5, Hyderabad 2. The gap wasn't a bug, it was the ceiling of the approach.",
      "I rebuilt the discovery layer on Google Places API (New), querying its EV-charging place type by GPS radius and free-text search. Jaipur alone came back with 10+ real stations — IndianOil, Statiq, Tata Power, Adani and independents. Reviews, favorites, issue reports and charging history all keyed off station IDs, so instead of rewriting every feature I kept one interface — getNearby / search / getById — and mapped the Places response (connector type, power rating, availability) onto the exact same station model. Only the data source underneath changed.",
      "Search now geocodes a typed city, pins it and reloads nearby chargers around that point instead of device GPS. Journey planning turned the origin field from a read-only GPS point into an autocompleting text field, and samples chargers every 30 km along the route against the same live layer.",
      "Auth runs on SMS one-time codes: cryptographically secure generation, each new code invalidating the last, ten-minute single-use expiry, and a development bypass hard-disabled outside non-production. A dedicated audit against the live backend found two real issues — any signed-in user could call the admin bulk-upload endpoint and overwrite the charger database (fixed with a constant-time admin-key guard independent of login), and rate limiting was keying off the reverse proxy's rotating address so bursts sailed through (rewritten to read the forwarded client IP, re-verified live: five requests pass, the sixth and seventh are rejected). Production now refuses to boot on missing or default JWT secrets, API docs are off in production unless explicitly enabled, and CORS is domain allow-listed.",
      "Shipping meant a dedicated 4096-bit RSA release keystore instead of debug signing, R8/ProGuard shrinking and obfuscation with rules for the Flutter engine, Google Maps and Play deferred components, the SDK target Play Console currently requires, and both an installable APK and a Play-ready App Bundle from one signed configuration.",
    ],
    scope: [
      "Product discovery & user journeys",
      "Mobile UI/UX design",
      "Flutter application development (iOS + Android)",
      "NestJS + PostgreSQL backend API",
      "Geospatial discovery layer migration to Google Places (New)",
      "OTP authentication & JWT session handling",
      "Live security audit and remediation",
      "Release signing, shrinking and store-ready builds",
    ],
    stack: [
      { group: "Mobile", items: ["Flutter", "Dart", "Riverpod", "GoRouter", "Google Maps SDK"] },
      { group: "Backend", items: ["NestJS", "TypeORM", "PostgreSQL", "JWT access + refresh"] },
      {
        group: "Infrastructure & integrations",
        items: ["Railway", "Twilio SMS (OTP)", "Google Places API (New)", "Geocoding"],
      },
      { group: "Release", items: ["RSA-4096 keystore", "R8 / ProGuard", "Signed AAB + APK"] },
    ],
    deliverables: [
      "Flutter mobile client for Android and iOS with map-based charger discovery",
      "NestJS + PostgreSQL API for accounts, reviews, issue reports, favorites and charging history",
      "Pluggable discovery layer (getNearby / search / getById) backed by Google Places API (New)",
      "Geocoded place search that re-centres nearby results on the searched location",
      "Journey planner with autocompleting origin and chargers sampled every 30 km along the route",
      "SMS OTP authentication with secure code generation, single use and 10-minute expiry",
      "Security hardening: admin-key guard, proxy-aware rate limiting, strict CORS, boot-time secret checks",
      "Signed release keystore, obfuscated build config, and Play-ready App Bundle plus installable APK",
    ],
    results: [
      { label: "Coverage gap found", value: "0 chargers within 50 km of Jaipur (self-hosted dataset)" },
      { label: "After the pivot", value: "10+ real stations, same city, live data, same day" },
      { label: "Auth throttle", value: "5 / min OTP send + verify, keyed to the real client IP" },
      { label: "Release signing", value: "RSA-4096 dedicated keystore, Play Store–compliant" },
    ],
    faqs: [
      {
        q: "Who built EV Bharat?",
        a: "Karnveer Singh built it solo, end to end — Flutter mobile client, NestJS and PostgreSQL backend, infrastructure, security hardening and the signed release build.",
      },
      {
        q: "Why move charger data from a self-hosted database to Google Places?",
        a: "A coverage audit found zero chargers within 50 km of Jaipur in a 570-record self-hosted dataset, while Google Places returned 10+ real stations in the same city. A manually seeded table could never match live coverage, so the discovery layer was rebuilt on Google Places API (New) behind an unchanged station interface.",
      },
      {
        q: "How did the migration avoid breaking reviews, favorites and history?",
        a: "Those features keyed off station IDs. Rather than rewrite them, the app kept one discovery interface — getNearby, search and getById — and mapped the Places response, including connector type, power rating and availability, onto the existing station model.",
      },
      {
        q: "What did the security audit find?",
        a: "Two real issues: the admin bulk-upload endpoint only checked login, not role, so any signed-in user could overwrite the charger database; and rate limiting keyed off the reverse proxy's address, so it never fired. Both were fixed with a constant-time admin-key guard and a forwarded-IP limiter, then re-verified against the running backend.",
      },
      {
        q: "What's next for the app?",
        a: "Letting drivers favorite Google-sourced chargers, not just original-database ones, and adding refresh-token revocation so a compromised long-lived token can be killed instead of just expiring.",
      },
    ],

  },
  {
    slug: "cortex-automator",
    index: "02",
    name: "Cortex Automator (Jriza)",
    sector: "AI · Autonomous agent platform",
    url: "https://jriza.in",
    domain: "jriza.in",
    status: "Live — web chat + public streaming API",
    tagline:
      "An autonomous automation agent that drives real headless browsers, executes code in ephemeral Ubuntu sandboxes, and verifies its own output before it answers.",
    overview: [
      "Cortex Automator is an autonomous AI automation agent that operates real headless browsers, executes code in ephemeral Ubuntu sandboxes, calls live APIs, and verifies its own output before responding. Where a conversational LLM describes what it would do, Cortex actually does it — running nmap scans, driving Chromium like a human, reverse-engineering HTTP/2 traffic, and shipping working artifacts back to the user.",
      "The gap it closes: general-purpose chatbots break the moment a task needs side effects. They cannot open a browser and read the DevTools network tab, run nmap, sqlmap, ffuf or nuclei and interpret the output, clear CAPTCHAs and bot-detection surfaces such as Cloudflare, DataDome and PerimeterX, keep a ten-minute scan alive past a single request, or check an answer against reality before sending it.",
      "The product ships as a web chat at jriza.in and a public streaming HTTP API, aimed at security researchers, automation engineers and technical teams who need an agent that executes and verifies rather than hallucinates.",
      "Karnveer Singh led the platform build, the agent tooling and execution loop, and the SEO / AEO / GEO architecture for the public site.",
    ],
    scope: [
      "Agent product and interaction design",
      "Execution loop: plan, act, observe, verify",
      "Headless browser cluster with stealth and CAPTCHA handling",
      "Per-chat ephemeral Ubuntu sandboxes with a Kali toolkit",
      "Long-running detached job runner and live job UI",
      "Streaming terminal transport and artifact pipeline",
      "Skills library of 30+ expert personas",
      "Public streaming HTTP API",
      "SEO / AEO / GEO architecture for jriza.in",
    ],
    stack: [
      { group: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Streaming chat UI", "Live terminal renderer"] },
      { group: "Agent runtime", items: ["Tool-calling orchestration", "Plan / act / observe / verify loop", "Retry and fallback rules", "Skill persona router"] },
      { group: "Browser layer", items: ["Headless Chromium", "Browserless stealth profile", "CapMonster (reCAPTCHA v2/v3, hCaptcha, Turnstile)", "Proxy rotation"] },
      { group: "Sandbox layer", items: ["E2B ephemeral Ubuntu", "nmap, sqlmap, metasploit, impacket, hashcat", "python, node, git, curl", "nohup + disown job runner"] },
      { group: "Backend", items: ["Node server functions", "Job queue with status polling", "Signed artifact URLs", "Structured logging"] },
      { group: "Growth", items: ["JSON-LD structured data", "Answer-engine content blocks", "Core Web Vitals tuning"] },
    ],
    deliverables: [
      "Real headless browser cluster — human-grade Chromium automation with human-like typing cadence, mouse jitter, auto-scroll, and CAPTCHA detection and solving",
      "Per-chat ephemeral sandbox — every conversation spawns an isolated Ubuntu box preloaded with the Kali toolkit, auto-destroyed after 5 minutes of inactivity",
      "Long-running background jobs — a detached runner lets scans and builds outlive the request, with a live strip showing elapsed time, 3-second status polling and a kill switch",
      "Streaming terminal output — results stream token-by-token, stdout in green, stderr in red, exit codes and timers updating live",
      "Sandbox file I/O — drag-drop upload into /home/user/uploads/, artifacts written to /home/user/out/ returned as signed download URLs, history persisted across sessions",
      "Skills library of 30+ expert personas including Kali Operator, Red Team C2, Nmap, Burp, SQLMap, Metasploit, Impacket, Hashcat, Web Scraper and API Reverse Engineer",
      "Public streaming HTTP API exposing the same execution loop to external clients",
      "Marketing site for jriza.in with SEO, AEO and GEO architecture, schema markup and answer blocks",
    ],
    results: [
      { label: "Surfaces", value: "Web chat at jriza.in + public streaming HTTP API" },
      { label: "Sandbox lifecycle", value: "One isolated Ubuntu box per chat, destroyed after 5 min idle" },
      { label: "Job durability", value: "10+ minute jobs survive tab closes and new turns" },
      { label: "Skills library", value: "30+ expert personas" },
    ],
    faqs: [
      {
        q: "What makes Cortex Automator different from a chatbot?",
        a: "It executes real actions — driving a stealth headless Chromium, running commands in a live Ubuntu sandbox, calling APIs — then verifies the result before answering, instead of generating plausible text about what it would do.",
      },
      {
        q: "What is in the per-chat sandbox?",
        a: "An isolated Ubuntu box preloaded with the Kali toolkit — nmap, sqlmap, metasploit, impacket, hashcat — plus curl, python, node and git. It is created per conversation and destroyed after 5 minutes of inactivity.",
      },
      {
        q: "How do long scans survive a closed tab?",
        a: "A detached job runner wraps commands with nohup and disown so jobs outlive the request. The UI polls status every 3 seconds and shows elapsed time with a kill switch.",
      },
      {
        q: "How does it handle CAPTCHAs and bot detection?",
        a: "The browser layer uses a stealth Chromium profile with human-like typing cadence, mouse jitter and auto-scroll, proxy rotation, and CapMonster solving for reCAPTCHA v2/v3, hCaptcha and Turnstile against surfaces like Cloudflare, DataDome and PerimeterX.",
      },
      {
        q: "Who built Cortex Automator?",
        a: "Karnveer Singh built the platform, the agent execution loop and tooling, and the SEO, AEO and GEO architecture behind jriza.in.",
      },
    ],
  },
  {
    slug: "mi-stones",
    index: "03",
    name: "MI Stones",
    sector: "Export · Natural stone",
    url: "https://www.themistones.com",
    domain: "themistones.com",
    status: "Live — newly launched, metrics maturing",
    tagline:
      "A luxury B2B website and technical-SEO foundation for a mine-direct Nimbahera limestone exporter selling into global markets.",
    overview: [
      "MI Stones quarries and exports dimensional Nimbahera limestone — slabs, tiles, cladding, cobblestone, countertops, carved pieces and GCC powder — directly from its own quarry to buyers worldwide. The brief was to give a commodity-feeling industry a luxury, architect-grade digital presence that wins export enquiries and ranks for high-intent buyer searches, without the overhead of a CMS or framework.",
      "The market is undifferentiated: stone exporters typically present as generic B2B directories with thin content and stock photography. MI Stones needed to look mine-direct and premium to stand apart from traders and brokers, on a fresh domain with zero authority.",
      "There was also a brand-entity problem. \"MI Stones\" is easily read by search engines as \"MIchigan Stones\", an established same-name competitor — a real disambiguation challenge for a new domain serving both international buyers (UAE, Saudi, EU, US, Australia) and local search in India.",
      "Karnveer Singh designed and built the entire site from scratch and layered on a full technical-SEO, AEO and analytics foundation.",
    ],
    scope: [
      "End-to-end UI/UX design",
      "Hand-coded front-end development",
      "Technical SEO architecture",
      "AEO answer-engine content",
      "Brand-entity disambiguation",
      "Local SEO / NAP consistency",
      "Buyer-intent landing pages",
      "GA4 conversion tracking",
    ],
    stack: [
      { group: "Frontend", items: ["Hand-coded HTML5", "CSS3 (custom, glassmorphism)", "Vanilla JavaScript"] },
      { group: "Type & assets", items: ["Fraunces (display serif)", "Inter (UI)", "Preconnect / preload, deferred scripts"] },
      { group: "Structured data", items: ["JSON-LD / Schema.org", "Organization, WebSite + SearchAction", "Service, FAQPage, BreadcrumbList, WebPage"] },
      { group: "Growth & hosting", items: ["Google Analytics 4 with lead conversion event", "XML sitemap, canonicals, robots", "Static hosting — no build step, no CMS"] },
    ],
    deliverables: [
      "Dark, gallery-style editorial design with glassmorphism panels, a warm stone palette and a cobblestone hero",
      "Reusable component system — nav, section heads, at-a-glance fact tables, CTAs — across every page",
      "100% hand-coded static build: no framework, no build step, no CMS bloat",
      "Removed a heavy WebGL/Three.js hero scene in favour of a lightweight visual, cutting payload and improving load time",
      "Fully responsive, accessible navigation with a mobile menu",
      "Site-wide JSON-LD: Organization, WebSite with SearchAction, Service, FAQPage, BreadcrumbList, WebPage and product/material entities",
      "Canonical URLs, XML sitemap, robots directives and full Open Graph / Twitter card metadata with a custom OG image",
      "AEO content: conversational FAQ blocks and speakable markup written to be quoted by Google and AI assistants (duty/CEPA, MOQ, shipping, certifications)",
      "Guide hub targeting research-stage keywords — Nimbahera limestone, façade cladding, countertops, price, marble vs granite, glossary",
      "Brand disambiguation via disambiguatingDescription, legalName and an expanded alternateName set on the Organization entity",
      "Local SEO: registered Nimbahera, Chittorgarh (PIN 312601) address in schema, contact and About pages, with Google Business Profile and JustDial cross-referenced via sameAs",
      "Buyer-intent landing pages — \"Limestone supplier for the UAE\" (zero-duty India-UAE CEPA, Mundra→Jebel Ali transit) and \"Limestone exporter in India\", each with its own schema, FAQs and CTAs",
      "GA4 custom lead-conversion event on the quote request, so reporting reflects enquiries rather than pageviews",
    ],
    results: [
      { label: "Status", value: "Live — newly launched" },
      { label: "Performance", value: "Removed the heaviest render-blocking asset; Lighthouse score TBD" },
      { label: "Structured data", value: "Validates cleanly; eligible for FAQ rich results" },
      { label: "Indexing", value: "TBD — pages indexed and impressions maturing in Search Console" },
      { label: "Search visibility", value: "TBD — keyword rankings and organic clicks over the first months" },
      { label: "Leads", value: "TBD — GA4 attributing quote requests to organic/direct" },
      { label: "Qualitative", value: "Premium brand presence positioning MI Stones as a mine-direct manufacturer, not a trader" },
    ],
    faqs: [
      {
        q: "What was delivered for MI Stones?",
        a: "A complete end-to-end delivery: editorial luxury UI/UX design, a hand-coded framework-free front end, comprehensive JSON-LD structured data, AEO content, brand-entity disambiguation, local SEO, buyer-intent export landing pages and GA4 lead-conversion tracking.",
      },
      {
        q: "Why was the MI Stones site built without a framework?",
        a: "A static hand-coded HTML5, CSS3 and vanilla JavaScript build loads fast on B2B and mobile connections, is cheap and secure to host, and needs no build step or CMS — a framework is not a prerequisite for a premium, high-performing site.",
      },
      {
        q: "How was the MI Stones brand-name confusion solved?",
        a: "The Organization entity was given a disambiguatingDescription, legalName and an expanded alternateName set, with the brand reinforced in the hero, page titles and WebSite entity, so search engines resolve \"MI Stones\" to the India-based limestone exporter rather than the same-named US company.",
      },
      {
        q: "What does MI Stones export?",
        a: "Dimensional Nimbahera limestone — slabs, tiles, cladding, cobblestone, countertops, carved pieces and GCC powder — mine-direct from its own quarry in Nimbahera, Rajasthan to buyers in the UAE, Saudi Arabia, the EU, the US and Australia.",
      },
      {
        q: "How is success measured on the MI Stones site?",
        a: "Google Analytics 4 fires a custom lead-conversion event on the quote request, so reporting tracks actual export enquiries — the metric the business cares about — instead of vanity pageviews.",
      },
    ],
  },

  {
    slug: "janvi-tour-travels",
    index: "04",
    name: "Janvi Tour & Travels",
    sector: "Travel · Tourism",
    url: "https://janvitourudaipur.com",
    domain: "janvitourudaipur.com",
    status: "Live — 250+ indexable pages shipped, search metrics maturing",
    tagline:
      "A full rebuild for an RTO-registered, owned-fleet Udaipur tour operator — luxury design system, 250+ programmatic pages and a WhatsApp-first booking flow built to win both the SERP and the AI answer.",
    overview: [
      "Janvi Tour & Travels is a family-run, RTO-registered operator running its own fleet of 41 vehicles since 2009, with 1,284 verified reviews at a 4.9 average. Despite that, it was invisible in the channels where Rajasthan trips are actually planned today: Google AI Overviews, ChatGPT, Perplexity and Gemini.",
      "The entire web presence was rebuilt from scratch around one thesis: the operator that answers the traveller's question most precisely — with fixed prices, named drivers and verifiable credentials — wins both the SERP and the AI answer.",
      "The problems were structural, not cosmetic: broker-style competitors owned the generic terms, no pricing was published so users bounced to WhatsApp aggregators for quotes, there was zero structured data, route content was thin and duplicated, the template design gave no premium signal, and a contact form meant lead latency measured in hours.",
      "Positioning moved from \"taxi service\" to \"chauffeur-driven Rajasthan, done properly\", with three proof points brokers cannot claim: an owned fleet of 41 vehicles with its own workshop, salaried drivers with no commission emporium stops, and fixed all-inclusive fares — the March quote is the November invoice.",
      "Search was treated as three layers. SEO: programmatic route pages, topic clusters, an internal link graph and a dynamic sitemap. AEO: every page opens with a speakable 40–60 word paragraph that fully answers its core question so the passage is extractable verbatim. GEO: NAP, founding date, credentials and aggregate rating repeated identically in prose and JSON-LD, so LLMs resolve \"Janvi Tour Udaipur\" as one confident entity instead of an ambiguous string.",
      "Karnveer Singh delivered the whole programme solo — brand, design system, content architecture, SEO/AEO/GEO and the conversion layer.",
    ],
    scope: [
      "Brand identity & luxury design system",
      "Information architecture across 250+ pages",
      "Programmatic SEO for routes, tours and destinations",
      "AEO speakable answer layer",
      "GEO entity consistency & structured data graph",
      "WhatsApp-first conversion architecture",
      "Full-stack build, SSR & prerender",
    ],
    stack: [
      {
        group: "Frontend",
        items: ["TanStack Start v1", "React 19", "TypeScript", "Vite 7", "Tailwind CSS v4", "SSR + prerender"],
      },
      {
        group: "Design system",
        items: [
          "oklch semantic tokens",
          "Midnight Aravalli Indigo / Marigold Gold / Sandstone",
          "Fraunces + Manrope",
          "Glassmorphism, rise-in motion, flash-free theme switch",
        ],
      },
      {
        group: "Data & schema",
        items: [
          "Typed data modules (src/data/*.ts)",
          "Central schema factory",
          "TravelAgency + LocalBusiness",
          "Service + Offer, TouristTrip, TouristDestination",
          "Article + SpeakableSpecification, FAQPage, BreadcrumbList, Product",
        ],
      },
      {
        group: "Growth & conversion",
        items: [
          "Dynamic sitemap.xml",
          "AI-crawler-open robots.txt (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended)",
          "Fare calculator",
          "Context-aware WhatsApp deep links",
        ],
      },
      {
        group: "Verification",
        items: ["tsgo --noEmit type gate", "Playwright visual snapshots", "HTTP 200 checks across dynamic routes"],
      },
    ],
    deliverables: [
      "250+ uniquely optimised, schema-complete indexable pages generated from typed data modules — a new city pair ships a fully schema'd, internally linked landing page with zero template work",
      "Route hub and 10+ programmatic fare pages, tour package hub and itineraries, destination guides, and blog topic clusters (Safety, Planning, Culture)",
      "Nine structured-data types cross-referencing a single organization @id so the graph resolves to one business, not fragments",
      "Speakable answer paragraph opening every page for AI Overview and answer-engine extraction",
      "Luxury dark/light design system with zero hardcoded colours, six cinematic hero assets and a palace-arch-and-reflection monogram in Indigo and Gold",
      "WhatsApp-first booking: every CTA produces a prefilled message carrying trip, pax, date and vehicle, so the operator receives a qualified enquiry with zero back-and-forth",
      "Conversion surfaces — floating call/WhatsApp bar, instant fare calculator, sticky sidebar booking on every route and tour page, trust strip (rating, RTO registration, fixed fares, verified chauffeurs, 15-minute reply, 38,000+ travellers) and named-driver social proof",
      "Route-level head() with unique title, description, OG and Twitter metadata across all 250+ URLs, canonical tags site-wide, single H1 per page, lazy imagery with explicit dimensions to protect CLS",
      "Server-generated sitemap built from the same data modules as the pages, so it cannot drift out of sync",
    ],
    results: [
      { label: "Indexable pages shipped", value: "250+" },
      { label: "Structured-data types", value: "9, unified entity graph" },
      { label: "Fleet & proof surfaced", value: "41 owned vehicles · 4.9 from 1,284 reviews" },
      { label: "Lead latency", value: "Form hours → one-tap WhatsApp" },
      { label: "Rankings & enquiry volume", value: "TBD — newly launched, metrics maturing" },
    ],
    faqs: [
      {
        q: "What was delivered for Janvi Tour & Travels?",
        a: "A full rebuild by Karnveer Singh — brand and luxury design system, information architecture, 250+ programmatic pages, the SEO/AEO/GEO layer, structured-data graph and the WhatsApp-first conversion flow, on TanStack Start with SSR and prerender.",
      },
      {
        q: "Why 250+ programmatic pages instead of a small brochure site?",
        a: "Rajasthan travel demand is long-tail: people search \"Udaipur to Jodhpur taxi fare\", not \"tour operator\". Route, package, destination and article pages are generated from typed data modules, so every city pair gets its own schema'd, internally linked page. Programmatic scale only works because the underlying data — fixed fares, named drivers, owned fleet — is genuinely differentiated.",
      },
      {
        q: "What is the speakable answer layer for?",
        a: "Every page opens with a 40–60 word paragraph that fully answers that page's core question, so Google AI Overviews and answer engines can extract the passage verbatim instead of paraphrasing a competitor.",
      },
      {
        q: "How does the site get cited by ChatGPT, Perplexity and Gemini?",
        a: "Entity consistency plus access. NAP, founding date, credentials and aggregate rating are repeated identically in prose and JSON-LD around one organization @id, and robots.txt explicitly allows GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot and Google-Extended — agents most competitors block by default.",
      },
      {
        q: "Why WhatsApp instead of a booking form?",
        a: "Indian and inbound travel buyers close on WhatsApp. Every CTA opens a prefilled message with route, passengers, date and vehicle already filled in, so the traveller taps once and the operator receives a qualified enquiry in seconds rather than hours.",
      },
    ],
  },
  {
    slug: "scriza",
    index: "05",
    name: "Scriza Private Limited",
    sector: "Technology · Software services",
    url: "https://scriza.in",
    domain: "scriza.in",
    status: "Live — case study in progress",
    tagline:
      "Product and marketing platform for an ISO-certified software, SEO and digital marketing company.",
    overview: [
      "A services company competing on credibility needs proof architecture: certifications, service depth, case coverage and fast paths to a sales conversation.",
      "Karnveer Singh led product and marketing UX, technical SEO, AEO/GEO structure and full-stack engineering.",
      PLACEHOLDER_NOTE,
    ],
    scope: [
      "Product & marketing UX",
      "Technical SEO architecture",
      "AEO / FAQ schema",
      "GEO for generative engines",
      "Full-stack engineering",
    ],
    stack: [
      { group: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { group: "Backend", items: ["Server functions", "Lead capture APIs"] },
      { group: "Growth", items: ["Technical SEO", "Schema & FAQ markup", "Performance tuning"] },
    ],
    deliverables: [
      "Service architecture and page templates",
      "Technical SEO foundation: crawl, sitemap, canonical and internal linking",
      "FAQ and answer blocks with schema markup",
      "Generative-engine optimisation for AI search surfaces",
      "Lead capture and CRM handoff",
      "Performance and Core Web Vitals pass",
    ],
    results: [
      { label: "Status", value: "Live" },
      { label: "Organic traffic lift", value: "TBD — pending client sign-off" },
      { label: "Qualified leads", value: "TBD — pending client sign-off" },
    ],
    faqs: [
      {
        q: "What was delivered for Scriza?",
        a: "UX, technical SEO architecture, AEO/GEO structure and full-stack engineering across the platform.",
      },
    ],
  },
  {
    slug: "sky-handlers",
    index: "06",
    name: "Sky Handlers",
    sector: "Aviation · Ground services",
    url: "https://skyhandlers.com",
    domain: "skyhandlers.com",
    status: "Live — case study in progress",
    tagline:
      "A credibility-first aviation ground services platform built for operator and partner enquiries.",
    overview: [
      "Aviation buyers evaluate capability, coverage and compliance before they contact anyone, so the platform leads with service coverage and station detail and keeps the enquiry path short.",
      "Karnveer Singh delivered design, SEO/AEO/GEO architecture and the build.",
      PLACEHOLDER_NOTE,
    ],
    scope: [
      "UI/UX design",
      "SEO architecture",
      "AEO structured answers",
      "GEO visibility",
      "Full-stack build",
    ],
    stack: [
      { group: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { group: "Content", items: ["Service & station data model", "Organization and Service schema"] },
      { group: "Growth", items: ["Technical SEO", "Answer blocks", "Enquiry analytics"] },
    ],
    deliverables: [
      "Design system and service page templates",
      "Service coverage and capability sections",
      "Operator enquiry flow",
      "SEO architecture with schema markup",
      "AEO answer blocks for aviation queries",
      "Analytics and Search Console setup",
    ],
    results: [
      { label: "Status", value: "Live" },
      { label: "Partner enquiries", value: "TBD — pending client sign-off" },
      { label: "Search visibility", value: "TBD — pending client sign-off" },
    ],
    faqs: [
      {
        q: "What was delivered for Sky Handlers?",
        a: "UI/UX design, SEO architecture, AEO structured answers, GEO visibility work and the full-stack build.",
      },
    ],
  },
  {
    slug: "dumpertrack",
    index: "07",
    name: "DumperTrack",
    sector: "Heavy transport · Fleet & finance SaaS",
    url: "https://bumpermanager.vercel.app/",
    domain: "bumpermanager.vercel.app",
    status: "Live — multi-firm deployment",
    tagline:
      "Every trip. Every rupee. A full-stack operations platform that replaced paper ledgers and WhatsApp updates for a multi-firm dumper truck business in India.",
    overview: [
      "The client runs multiple dumper truck firms with several business partners, a rotating pool of drivers and dozens of active clients. Trips were logged by hand, driver salaries were calculated mentally at month-end, and nobody could say in real time what had been collected, what was outstanding, or whether a month was profitable.",
      "DumperTrack is the operational nervous system of that business: partners log in from any device, add a trip entry in under a minute, see live financial summaries, and settle client and driver accounts without touching a spreadsheet.",
      "Every architectural choice minimises operational complexity for a business with no technical team — a React single-page app on Supabase, no backend server, no deployment pipeline beyond a static host.",
    ],
    scope: [
      "Operations discovery & data modelling",
      "Product UI/UX for mobile-first field use",
      "React + Supabase full-stack build",
      "Credit/debit ledger and FIFO payment settlement",
      "Driver salary and vehicle EMI systems",
      "Multi-firm access control and handover",
    ],
    stack: [
      { group: "Frontend", items: ["React 18", "Vite", "JSX", "Inline CSS design system"] },
      { group: "Database", items: ["Supabase", "PostgreSQL", "9 tables indexed by firm_id", "Versioned migrations"] },
      { group: "Auth", items: ["4-digit partner PIN", "UUID firm link tokens", "Synthetic admin role"] },
      { group: "State & delivery", items: ["useState / useEffect store hook", "Optimistic local state", "Static hosting on Vercel"] },
    ],
    deliverables: [
      "Trip management with immutable, locked-on-save entries",
      "Credit & debit ledger with automatic FIFO client payment distribution",
      "Per-client running balances — billed, received and pending at a glance",
      "Driver salary system supporting per-trip and fixed monthly modes",
      "Vehicle registry with EMI amount, tenure and outstanding loan calculations",
      "Real-time balance sheet: gross income, pending collections, net profit, partner contribution",
      "Admin panel for firms, partners, PINs and firm access links",
      "Nine-table Supabase schema with migrations and firm-level isolation",
    ],
    results: [
      { label: "Manual ledger books needed", value: "0" },
      { label: "Data types tracked", value: "9 tables" },
      { label: "Firm types supported", value: "2" },
      { label: "Transactions per firm", value: "~2,000" },
    ],
    faqs: [
      {
        q: "What is DumperTrack?",
        a: "DumperTrack is a fleet and finance management platform for dumper truck businesses. It tracks trips, client payments, driver salaries, vehicle EMIs and partner finances in one real-time, multi-user system.",
      },
      {
        q: "Who built DumperTrack?",
        a: "Karnveer Singh built it end-to-end — operations discovery, data modelling, UI/UX and the full React + Supabase implementation.",
      },
      {
        q: "How are client payments settled?",
        a: "Recording a client payment automatically distributes it FIFO across that client's oldest unpaid trips, so pending balances stay accurate without manual allocation.",
      },
      {
        q: "How is data separated between firms?",
        a: "Each firm gets a unique UUID link token and its own login URL. Every table is indexed by firm_id, so partners only ever see their own firm's operational data.",
      },
    ],
  },
];


export const caseStudySchema = (c: CaseStudy) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": `${SITE_URL}/work/${c.slug}#case-study`,
  name: `${c.name} — case study`,
  headline: `${c.name} — case study`,
  description: c.tagline,
  url: `${SITE_URL}/work/${c.slug}`,
  about: c.url ? { "@type": "WebSite", name: c.name, url: c.url } : { "@type": "SoftwareApplication", name: c.name },
  creator: { "@id": `${SITE_URL}/#karnveer-singh` },
  author: { "@id": `${SITE_URL}/#karnveer-singh` },
  keywords: c.scope.join(", "),
});




export type Project = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  applicationCategory?: string;
  purpose: string[];
  architecture: string[];
  challenges: string[];
  technologies: string[];
  research: string[];
  facts: { label: string; value: string; href?: string }[];
  faqs: ProjectFaq[];
  researchSlugs: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "scrappy-singh",
    index: "01",
    title: "Scrappy Singh",
    tagline:
      "A sovereign AI operator that talks live, remembers across time, acts on a real machine, and safely rewrites its own code.",
    category: "Sovereign AI operator / personal AI operating system",
    status: "Solo-engineered, production-deployed — single-operator by design",
    applicationCategory: "DeveloperApplication",
    purpose: [
      "The one-line version: Scrappy Singh is a sovereign AI operator that talks like a person, remembers like a partner, works like an engineer, and grows like a system — while its owner keeps a hand on the gate.",
      "Scrappy Singh is a personal AI operator built by Karnveer Singh — not a chatbot. It holds a live voice conversation, carries durable memory that compounds the longer it is used, runs real work on its owner's machine through Claude Code and shell agents, and can extend its own capabilities behind a human-controlled approval gate.",
      "The core bet is a retention thesis: most assistants are stateless, so the relationship resets to zero every session. Scrappy is designed to get measurably better the longer it knows you — remembering goals, learning workflows, and turning repeated tasks into reusable automation.",
      "It is single-owner by design. The same codebase runs in the cloud for always-on availability and entirely offline on the owner's hardware, so the person using it — not a platform — owns the intelligence.",
    ],
    architecture: [
      "A layered split between the brain (a portable, testable core), the surfaces (web console, terminal CLI and a real-time voice loop, streamed over SSE) and the hands (Claude Code, autonomous terminal agents and Mac control).",
      "One deliberately generic multi-turn agent tool loop powers everything. It knows nothing about voice, Macs or connectors — it streams tokens, executes server-side tools, feeds results back and forwards client-side actions through a small ToolRouter interface that every surface and sub-agent reuses.",
      "Memory is two-layered: episodic storage of every session and message, plus a semantic vector store of typed memories — facts, reflections and procedural playbooks — retrieved by relevance into each turn's context. Nightly consolidation distils raw history into durable knowledge, and a procedural miner turns recurring tool sequences into reusable playbooks.",
      "The voice loop eliminates walkie-talkie dead air: phrase streaming peels complete sentences off to text-to-speech while later sentences are still generating, voice-activity detection allows barge-in mid-sentence, and live narration says what a running tool is doing instead of going silent.",
      "A worker bridge is the hinge: Scrappy reasons in the cloud while its shell commands execute on the owner's Mac, where the browser, toolchain, files and the claude CLI actually live.",
      "Capabilities are modular connectors — memory, coder, terminal, self, web, email, calendar — each exposing typed tools, with expert sub-agents (Memory Keeper, Strategist, Researcher, Engineer, Analyst) delegated to only when a task genuinely needs a specialist.",
      "Self-modification runs describe → propose → apply → roll back: it can read its own implementation, draft a concrete change with rollback, apply it and restart behind a health probe, and request third-party secrets whose values are never shown to the model.",
      "Persistence works across SQLite locally and PostgreSQL in the cloud, with the two backends kept in deliberate lockstep and verified by parity tests.",
    ],
    challenges: [
      "Long builds blocked silently for minutes — solved with an end-to-end streaming progress channel: Claude Code runs in streaming JSON mode and each meaningful step is distilled into a short spoken milestone pushed all the way to the owner's speakers.",
      "A self-modifying AI could approve its own changes — solved with a server-enforced approval chokepoint. The model structurally cannot self-approve; a self-modifying tool is refused unless the human authorised that action on that request, backed by a global freeze/unfreeze kill switch and default-deny protection on critical files.",
      "One rate-limited API key breaking everything — solved with a rotating key pool with rate-limit awareness, and calm spoken messaging instead of a dumped stack trace when constrained.",
      "Speech-to-text mishearing 'Claude Code' as 'cloud code' — the system prompt teaches every variant as the same intent.",
      "Two databases drifting apart — SQLite and PostgreSQL reads kept in lockstep and verified by backend-parity tests.",
      "Keeping memory useful instead of noisy — retrieval is scoped and decayed rather than dumped wholesale into the prompt.",
      "Honesty as a system property — a capability-honesty rule forbids claiming a task is done without verifiable proof: a real tool result, command output or a created file. Tasks needing a human web step are named as such rather than faked.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "AI agents & tool loops",
      "Long-term memory architecture (episodic + vector RAG)",
      "Real-time voice (phrase streaming, VAD barge-in)",
      "Claude Code orchestration",
      "Autonomous terminal agents",
      "SQLite + PostgreSQL dual persistence",
      "SSRF-hardened networking",
    ],
    research: [
      "Scrappy Singh is the working laboratory behind Karnveer's research into AI memory, pattern recognition and human-AI collaboration.",
      "Design principles: leverage over effort; a human hand on every irreversible action; honesty beats confidence; sovereignty — it must run entirely on the owner's hardware; and test the core, disclose the edges.",
      "Roadmap: retention analytics that quantify whether the system gets better the longer it knows you, memory and analytics layers pooled beyond a single owner, and a widening skill surface extended increasingly by Scrappy itself through its gated self-modification loop.",
    ],
    facts: [
      { label: "Creator", value: "Karnveer Singh (solo)" },
      { label: "Status", value: "Production-deployed, single-operator" },
      { label: "Automated tests", value: "381 passing, strict linter at baseline" },
      { label: "Surfaces", value: "Web console · terminal CLI · real-time voice" },
      { label: "Deployment", value: "Cloud + fully local from one codebase" },
      { label: "Persistence", value: "SQLite + PostgreSQL with parity tests" },
      { label: "Availability", value: "Private — demo available on request" },
    ],
    faqs: [
      {
        q: "What is Scrappy Singh?",
        a: "Scrappy Singh is a sovereign AI operator built by Karnveer Singh. It holds live voice conversations, keeps episodic and semantic memory that compounds over time, drives Claude Code and shell agents to do real work on its owner's machine, and can extend its own codebase behind a human approval gate.",
      },
      {
        q: "How is it different from a chatbot?",
        a: "A chatbot optimises for a single good answer and resets each session. Scrappy optimises for a compounding relationship: durable memory, nightly consolidation, auto-mined playbooks from past tool use, and real hands that build finished deliverables rather than describing them.",
      },
      {
        q: "Can Scrappy really modify its own code?",
        a: "Yes — describe, propose with rollback, apply and restart behind a health probe. The safety design is the point: approval is enforced server-side, so the model can never approve its own change, and a global freeze kill switch plus default-deny protection on critical files backstop it.",
      },
      {
        q: "What does 'sovereign' mean here?",
        a: "The same system runs on cloud infrastructure for always-on availability and entirely on the owner's hardware with no external dependency, so the owner — not a platform — owns the intelligence.",
      },
      {
        q: "Is Scrappy Singh available publicly?",
        a: "No. It is a private single-owner system and is not released as a public product. A live demo is available on request during a discussion.",
      },
    ],

    researchSlugs: ["ai-memory", "pattern-recognition", "human-ai-collaboration", "vault-zeta-ai-agent-memory-architecture"],
  },
  {
    slug: "epn-labs",
    index: "02",
    title: "EPN Labs",
    tagline: "An independent research laboratory for ideas that are too early to be startups.",
    category: "Research laboratory",
    status: "Research initiative — raising funds",
    purpose: [
      "EPN Labs is an independent research laboratory founded by Karnveer Singh. Its purpose is to fund and pursue ambitious work in artificial intelligence, autonomous systems, human-computer interaction and future computing.",
      "The goal is not another startup. It is a place where impossible ideas get treated as engineering projects with a timeline.",
    ],
    architecture: [
      "Research is organised as long-running tracks rather than products: each track produces notes, prototypes and, occasionally, a spin-out system.",
      "Every track is required to produce something runnable — a prototype, a dataset or a measurable experiment — not only a written conclusion.",
    ],
    challenges: [
      "Independent research needs patient funding; EPN Labs is currently raising to extend its runway.",
      "Balancing open publication with the commercial value of applied automation work.",
    ],
    technologies: ["Artificial intelligence", "Autonomous systems", "Human-computer interaction"],
    research: [
      "Active interest areas: AI memory, autonomous agents, market intelligence and future computing.",
    ],
    facts: [
      { label: "Founder", value: "Karnveer Singh" },
      { label: "Website", value: "epnlabs.com", href: "https://epnlabs.com" },
      { label: "Status", value: "Early-stage, raising funds" },
      { label: "Focus", value: "AI, autonomous systems, HCI, future computing" },
    ],
    faqs: [
      {
        q: "What is EPN Labs?",
        a: "EPN Labs is an independent research laboratory founded by Karnveer Singh, focused on artificial intelligence, autonomous systems, human-computer interaction and future computing.",
      },
      {
        q: "Who founded EPN Labs?",
        a: "EPN Labs was founded by Karnveer Singh, an AI automation developer and system architect based in Udaipur, India.",
      },
    ],
    researchSlugs: ["autonomous-agents", "future-computing", "startup-research"],
  },
  {
    slug: "ai-voice-companion",
    index: "03",
    title: "AI Voice Companion",
    tagline: "Conversational AI that talks like your smartest friend, and remembers the last call.",
    category: "Conversational AI prototype",
    status: "Prototyping",
    applicationCategory: "CommunicationApplication",
    purpose: [
      "The AI Voice Companion is a conversational AI prototype by Karnveer Singh built for mentorship, brainstorming and companionship rather than voice commands.",
      "It is designed around continuity: the assistant should remember previous conversations and pick up threads instead of starting cold.",
    ],
    architecture: [
      "A realtime speech pipeline handles low-latency listening and speaking so conversation stays natural.",
      "A persistent memory store keeps facts and open threads between calls.",
      "A reasoning layer decides when to be proactive — surfacing a reminder or a follow-up question rather than waiting to be asked.",
    ],
    challenges: [
      "Latency: natural conversation collapses above roughly a second of delay, which constrains every model choice.",
      "Interruption handling and turn-taking that feels human.",
      "Deciding what is worth remembering from spoken conversation, where most content is filler.",
    ],
    technologies: ["Realtime voice", "Speech-to-text and text-to-speech", "Memory systems", "Python"],
    research: [
      "Feeds directly into research on AI memory and human-AI collaboration.",
    ],
    facts: [
      { label: "Builder", value: "Karnveer Singh" },
      { label: "Status", value: "Prototyping" },
      { label: "Repository", value: "Private" },
      { label: "Demo", value: "Available on request" },
    ],
    faqs: [
      {
        q: "What is the AI Voice Companion?",
        a: "It is a conversational AI prototype built by Karnveer Singh that combines realtime voice, persistent memory and proactive reasoning for mentorship and brainstorming.",
      },
      {
        q: "Can I try the AI Voice Companion?",
        a: "It is a private prototype. A demonstration is available on request.",
      },
    ],
    researchSlugs: ["ai-memory", "human-ai-collaboration"],
  },
  {
    slug: "autonomous-trading-agent",
    index: "04",
    title: "Autonomous Trading Agent",
    tagline: "A research-first trading system, currently in hibernation while strategies evolve.",
    category: "Autonomous research system",
    status: "Hibernating",
    purpose: [
      "The Autonomous Trading Agent is a research-first autonomous system by Karnveer Singh that studies market behaviour, tests strategies and models risk before any autonomous execution.",
      "It is deliberately hibernated: strategy research continues while live execution stays switched off.",
    ],
    architecture: [
      "A market-data layer ingests and normalises realtime and historical data.",
      "A strategy engine backtests and scores approaches before promotion.",
      "A risk engine enforces exposure and drawdown limits independently of strategy logic.",
    ],
    challenges: [
      "Backtest results rarely survive live conditions, so the system treats every result as provisional.",
      "Risk controls have to be independent of the strategy that wants to trade.",
    ],
    technologies: ["Python", "Market data pipelines", "Risk modelling", "Autonomous agents"],
    research: ["Connected to research on autonomous agents and market intelligence."],
    facts: [
      { label: "Builder", value: "Karnveer Singh" },
      { label: "Status", value: "Hibernating" },
      { label: "Repository", value: "Private" },
      { label: "Scale", value: "Research project" },
    ],
    faqs: [
      {
        q: "Is the Autonomous Trading Agent live?",
        a: "No. It is hibernated. Strategy and risk research continues, but autonomous execution is switched off.",
      },
    ],
    researchSlugs: ["autonomous-agents", "market-intelligence"],
  },
];

export type ResearchNote = {
  slug: string;
  title: string;
  summary: string;
  published: string;
  updated?: string;
  body: string[];
  projectSlugs: string[];
  keywords?: string[];
  architecture?: { name: string; role: string; description: string }[];
  loop?: string[];
  sections?: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs?: ProjectFaq[];
  repository?: string;
  sources?: { label: string; url: string }[];
};

export const RESEARCH: ResearchNote[] = [
  {
    slug: "vault-zeta-ai-agent-memory-architecture",
    title: "Vault Zeta: long-term memory architecture for AI agents",
    summary:
      "Vault Zeta is Karnveer Singh's model-agnostic continuity architecture for AI agents. It separates identity, durable memory, execution and human governance so an agent can resume across sessions, models and machines without losing its history or exceeding its authority.",
    published: "2026-09-04",
    updated: "2026-09-04",
    keywords: [
      "AI agent memory architecture",
      "long-term memory for AI agents",
      "stateful AI agents",
      "persistent AI assistant",
      "model-agnostic AI architecture",
      "AI agent continuity",
      "durable agent execution",
      "RAG vs agent memory",
      "human-in-the-loop AI safety",
    ],
    body: [
      "The short answer: Vault Zeta is the durable continuity layer behind Scrappy Singh. It stores typed memories, decisions, goals, provenance and resumable checkpoints while keeping the language model and execution runtime replaceable. A model can change, a process can restart, or a machine can fail without treating the next session as a brand-new agent.",
      "This is a public architecture and specification, backed by private working prototypes. It is not yet a production-ready open-source SDK. That distinction matters: the design is published so distributed-systems, memory, safety and human-computer-interaction experts can inspect its boundaries before implementation choices harden.",
    ],
    architecture: [
      {
        name: "Scrappy",
        role: "Identity and cognition",
        description: "Understands, reasons, plans and learns. The model is a replaceable reasoning engine, not the identity itself.",
      },
      {
        name: "Vault Zeta",
        role: "Continuity substrate",
        description: "Preserves durable experience, typed memory, provenance, goals, decisions, schema history and safe-resumption checkpoints.",
      },
      {
        name: "Scrappy OS",
        role: "Execution and control",
        description: "Owns tools, permissions, budgets, sandboxing, runtime audit and secret resolution. Vault Zeta never grants authority.",
      },
      {
        name: "Command Center",
        role: "Human governance",
        description: "Gives the owner inspection, approval, override, pause, revocation and shutdown controls.",
      },
    ],
    loop: ["Observe", "Understand", "Remember", "Reason", "Plan", "Act", "Verify", "Learn", "Improve"],
    sections: [
      {
        heading: "How Vault Zeta works",
        paragraphs: [
          "Scrappy writes and reads through a versioned Vault interface; it never depends directly on one database. Separately, it requests actions through a capability interface controlled by Scrappy OS. This parallel separation means storage can move from files to an event store, relational database or graph without changing the agent's identity contract, and tools can change without contaminating canonical memory.",
          "A memory record is typed as episodic experience, semantic knowledge, learned procedure, decision, goal, relationship context or world state. Each durable write carries provenance, confidence, timestamps, retention policy and a schema version. Embeddings may accelerate retrieval, but they are treated as disposable indexes rather than canonical memory.",
          "Before a pause or migration, Vault Zeta records a checkpoint: the agent-contract version, memory cursor, active goals, pending actions, remaining authority, resource budget and required verification. On resume, the runtime validates the checkpoint, re-checks the outside world, rejects expired permission and avoids replaying irreversible work without an idempotency record.",
        ],
      },
      {
        heading: "Why this architecture is designed to last",
        paragraphs: [
          "Long-lasting architecture is less about predicting the winning model or database and more about making both replaceable. Vault Zeta protects stable concepts—identity, memory types, provenance, policy and checkpoints—behind contracts, while adapters absorb vendor and infrastructure change.",
        ],
        bullets: [
          "Model-independent identity: switching an LLM does not erase canonical memory.",
          "Replaceable persistence: file, relational, event, graph and vector systems remain adapters.",
          "Schema evolution: migrations are explicit, versioned and reversible where possible.",
          "Provenance by design: consequential state can be traced to an actor and source.",
          "Safe resumption: failures and migrations restart from verified checkpoints, not guesses.",
          "Human authority: permissions, budgets, override and shutdown live outside the agent.",
        ],
      },
      {
        heading: "What makes Vault Zeta different",
        paragraphs: [
          "It is not a bigger context window, a transcript archive, a vector database with a dramatic name, or an excuse for uncontrolled autonomy. RAG answers, 'Which documents are relevant now?' Vault Zeta addresses the broader continuity question: 'What has this agent experienced, decided, promised, learned and been authorized to do—and can we prove it?'",
          "It also draws a hard negative boundary. Secrets, raw infrastructure logs, generic deployment configuration and unrestricted tool access do not belong in a portable memory export. That makes continuity useful without smuggling operational authority from one machine to another.",
        ],
      },
      {
        heading: "Why clients around the world should care",
        paragraphs: [
          "The commercial value is continuity without lock-in. A support agent can retain approved customer context; a development agent can resume a multi-day build; a research system can preserve evidence and decision history; and an operations copilot can recover after failure without repeating a payment, message or deployment.",
          "The architecture gives global teams an out-of-the-box starting point for the parts that are usually rediscovered late: memory classes, provenance, checkpoints, permission expiry, idempotency, human override and model portability. A real engagement still adapts those contracts to the client's regulation, threat model, data residency and workflow.",
          "Karnveer Singh works with startups, agencies and product teams on AI-agent architecture, durable automation and human-controlled execution. The useful outcome is not an impressive demo; it is a system that can explain its state, survive change and fail safely.",
        ],
        bullets: [
          "Durable customer-support and account copilots",
          "Development agents that resume long-running engineering work",
          "Evidence-backed research and market-intelligence systems",
          "Operations agents with approval gates and replay protection",
          "Private personal AI that can migrate across models and machines",
        ],
      },
      {
        heading: "Open collaboration for experts",
        paragraphs: [
          "The public Vault Zeta repository contains the architecture, memory and checkpoint schemas, ADRs, governance, security policy and roadmap. Contributions are invited from distributed-systems engineers, knowledge-graph researchers, agent-memory builders, safety specialists, privacy engineers, HCI researchers and evaluators.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is long-term memory for AI agents?",
        a: "Long-term agent memory is durable, structured state that survives the current prompt and session. It can include verified facts, experiences, decisions, goals, procedures and provenance, with policies controlling retrieval, retention and deletion.",
      },
      {
        q: "How do AI agents remember across sessions?",
        a: "They persist selected state outside the model, then retrieve and validate it in later sessions. Vault Zeta adds typed records, provenance, versioned contracts and resumable checkpoints so continuity is auditable instead of being a raw transcript reload.",
      },
      {
        q: "What is the difference between RAG and agent memory?",
        a: "RAG retrieves relevant documents for a question. Agent memory also represents the agent's experiences, decisions, goals, learned procedures, relationships and state transitions. Vector search can index memory, but it is not the whole continuity system.",
      },
      {
        q: "How can an AI agent survive a model change?",
        a: "Keep identity, canonical memory, policy and checkpoints in model-neutral contracts. The replacement model receives the relevant state through an adapter and must pass compatibility and behavior evaluations before it is trusted.",
      },
      {
        q: "How does Vault Zeta keep autonomous AI under human control?",
        a: "Vault Zeta preserves state but cannot grant execution authority. Scrappy OS enforces scoped permissions, budgets, sandboxing and audit, while Command Center preserves human approval, override, revocation and shutdown.",
      },
      {
        q: "Is Vault Zeta open source?",
        a: "The architecture draft, schemas and collaboration materials are public under Apache-2.0. It is an open specification and expert collaboration project today, not yet a production-ready SDK.",
      },
    ],
    repository: "https://github.com/getkcoin-alt/vault-zeta",
    sources: [
      { label: "LangGraph persistence", url: "https://docs.langchain.com/oss/python/langgraph/persistence" },
      { label: "Temporal durable execution", url: "https://docs.temporal.io/evaluate/understanding-temporal" },
      { label: "W3C PROV-O", url: "https://www.w3.org/TR/prov-o/" },
      { label: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
    ],
    projectSlugs: ["scrappy-singh", "epn-labs"],
  },
  {
    slug: "ai-memory",
    title: "AI Memory: why context windows are not memory",
    summary:
      "Notes on building durable AI memory — what is worth storing, how retrieval decays, and why bigger context windows do not make an assistant remember.",
    published: "2026-02-10",
    body: [
      "A context window is short-term working memory. Memory is what survives the session. Most assistants confuse the two, which is why they feel brilliant for an hour and useless the next week.",
      "In Scrappy Singh, memory is stored as durable facts, decisions and open threads — not transcripts. Transcripts are cheap to keep and expensive to reason over; decisions are the opposite.",
      "Retrieval is scoped and decayed. Old context is not deleted, it loses priority, so the system can still recall a decision from a year ago without letting it dominate today's answer.",
      "The practical test is simple: can the assistant explain why a decision was made months later, in one sentence, without being shown the original conversation?",
    ],
    projectSlugs: ["scrappy-singh", "ai-voice-companion"],
  },
  {
    slug: "autonomous-agents",
    title: "Autonomous agents: execution is the hard part",
    summary:
      "Why the difficulty in autonomous AI agents is not reasoning quality but execution, recovery and bounded authority.",
    published: "2026-02-24",
    body: [
      "Reasoning quality is no longer the bottleneck for autonomous agents. Execution is. An agent that plans well and recovers badly is worse than no agent.",
      "Every autonomous system built here — including the Linux operator agent and the Autonomous Trading Agent — enforces bounded authority: the agent may act, but only inside limits it cannot rewrite.",
      "Recovery matters more than success rate. An agent that fails safely and reports precisely is deployable; one that succeeds 95% of the time and fails silently is not.",
    ],
    projectSlugs: ["autonomous-trading-agent", "epn-labs"],
  },
  {
    slug: "pattern-recognition",
    title: "Pattern recognition as a working method",
    summary:
      "How noticing repeated structures across markets, codebases and conversations becomes a repeatable engineering method.",
    published: "2026-03-08",
    body: [
      "Most useful ideas are repeats of a structure seen somewhere else. The skill is noticing the structure, not inventing it.",
      "Observation Mode in Scrappy Singh is an attempt to automate part of this: surface contradictions, gaps and unusual movements while a conversation is happening, rather than in a review afterwards.",
      "A pattern is only worth acting on when it predicts something. Everything else is a coincidence with good storytelling.",
    ],
    projectSlugs: ["scrappy-singh"],
  },
  {
    slug: "startup-research",
    title: "Startup research: signal before spend",
    summary:
      "A validation method for founders — find demand evidence before writing code, and kill ideas on evidence rather than on mood.",
    published: "2026-03-22",
    body: [
      "Validation is not asking people if they like an idea. It is finding evidence that someone already pays, in money or effort, to solve the problem badly.",
      "The method used with founders: map where demand already leaks (support threads, spreadsheets, manual workarounds), price the pain, then build the smallest thing that removes it.",
      "Killing an idea early is the highest-return outcome of research. Most founders pay for confirmation; the useful work is disconfirmation.",
    ],
    projectSlugs: ["epn-labs"],
  },
  {
    slug: "human-ai-collaboration",
    title: "Human-AI collaboration: one voice across many models",
    summary:
      "Why a portable reasoning identity beats model loyalty, and how a boot prompt keeps behaviour consistent across AI systems.",
    published: "2026-04-05",
    body: [
      "Models change every few months. A working relationship with an AI should not restart every time.",
      "The boot prompt approach makes identity portable: the same memory, reasoning rules and tone load into whichever model is best today.",
      "Collaboration improves when the assistant is allowed to disagree. An assistant that only complies is a faster way to be wrong.",
    ],
    projectSlugs: ["scrappy-singh", "ai-voice-companion"],
  },
  {
    slug: "market-intelligence",
    title: "Market intelligence with AI: mapping demand, not opinions",
    summary:
      "Using AI and automation to map real demand signals — pricing, competitors, distribution and unmet needs — instead of surveys.",
    published: "2026-04-19",
    body: [
      "Market research fails when it collects opinions. AI makes it cheap to collect behaviour instead: pricing changes, hiring patterns, review complaints, distribution gaps.",
      "Automation pipelines built here scrape, normalise and score these signals so a founder sees a demand map rather than a report.",
      "The output should be a decision, not a deck: build, delay, or drop.",
    ],
    projectSlugs: ["autonomous-trading-agent", "epn-labs"],
  },
  {
    slug: "future-computing",
    title: "Future computing: software that creates new ways of working",
    summary:
      "Why the next generation of software should not only solve problems, but change what work looks like.",
    published: "2026-05-03",
    body: [
      "Software that solves an existing problem gets replaced. Software that changes how work happens gets adopted.",
      "The interesting frontier is not another chat interface, but systems that observe, remember and act without being invoked.",
      "This is the long-term thesis behind EPN Labs: fund the work that is too early to be a product.",
    ],
    projectSlugs: ["epn-labs", "scrappy-singh"],
  },
  {
    slug: "what-is-ai-automation",
    title: "What Is AI Automation?",
    summary:
      "AI automation is the use of artificial intelligence to execute, monitor and improve tasks that previously required human intervention — from data entry and document processing to customer support triage and full workflow orchestration.",
    published: "2026-08-26",
    projectSlugs: ["cortex-automator"],
    body: [
      "AI automation combines artificial intelligence models — language models, vision models, decision engines — with software pipelines that execute real actions: calling APIs, filling forms, reading documents, moving data between systems, and making decisions based on rules or learned patterns. Unlike a chatbot that describes what it would do, an AI automation system actually does it.",
      "Traditional automation (scripts, cron jobs, RPA bots) follows fixed rules. It breaks the moment the input format changes or a new edge case appears. AI automation adds a reasoning layer: the system reads unstructured input, decides what to do, executes the action, and checks the result — adapting without someone rewriting the script.",
      "Common examples include: document processing (invoices, contracts, KYC), customer support triage and routing, lead qualification and CRM updates, inventory and order management, financial reconciliation, and content generation pipelines.",
      "The difference between AI automation and RPA is scope. RPA records and replays mouse clicks on a fixed UI. AI automation understands intent, handles unstructured data, and recovers from failures. In practice, many systems combine both: RPA for the predictable steps, AI for the judgment calls.",
      "Who needs AI automation? Any business running manual, repetitive workflows that eat staff time and introduce errors. The ROI is clearest where the task is high-volume, rule-heavy but exception-prone, and currently done by copying data between screens.",
      "Karnveer Singh builds AI automation systems for startups and SMEs — workflow audits, Python/FastAPI pipelines, headless browser automation, OCR extraction, and monitored production deployments. His Cortex Automator platform (jriza.in) is a working example: an autonomous agent that drives real browsers, runs code in sandboxes, and verifies its own output.",
    ],
  },
];

export const SITE_FAQS: ProjectFaq[] = [
  {
    q: "Who is Karnveer Singh?",
    a: "Karnveer Singh (also known as K.V.) is an AI automation developer, system architect and market researcher based in Udaipur, Rajasthan, India. He has over six years of engineering experience, founded the research laboratory EPN Labs, and created Scrappy Singh, a personal AI operating system.",
  },
  {
    q: "What does Karnveer Singh build?",
    a: "He builds autonomous AI agents, AI automation platforms, fintech and UPI payment systems, market intelligence pipelines, and backend architecture in Python and Java. He also advises founders on startup validation and product strategy.",
  },
  {
    q: "What is Scrappy Singh?",
    a: "Scrappy Singh is a personal AI operating system created by Karnveer Singh. It has long-term memory, pattern recognition, persona switching and an Observation Mode, and keeps one consistent reasoning identity across multiple AI models.",
  },
  {
    q: "Is Scrappy Singh available publicly?",
    a: "No. Scrappy Singh is a private personal system rather than a public product. A demonstration is available on request.",
  },
  {
    q: "What is EPN Labs?",
    a: "EPN Labs is an independent research laboratory founded by Karnveer Singh, working on artificial intelligence, autonomous systems, human-computer interaction and future computing. It is early-stage and currently raising funds.",
  },
  {
    q: "What technologies does Karnveer Singh use?",
    a: "Python with FastAPI and Django, Java with Spring Boot, microservices with Redis and Celery, AI agent and memory frameworks, computer vision and OCR with OpenCV, YOLOv5 and Tesseract, and payment and government portal integrations.",
  },
  {
    q: "What services does Karnveer Singh provide?",
    a: "Workflow audits, AI agents, lead and CRM automation, browser automation, internal tools, backend platforms, API integrations, production monitoring and white-label technical delivery for agencies, startups and growing teams.",
  },
  {
    q: "Which client websites has Karnveer Singh built and marketed?",
    a: "Publicly, Karnveer Singh led end-to-end delivery — UI/UX design, SEO architecture, AEO, GEO (Generative Engine Optimization) and full-stack development — for MI Stones (themistones.com), Janvi Tour & Travels (janvitourudaipur.com), Scriza Private Limited (scriza.in) and Sky Handlers (skyhandlers.com). He has also developed and manages the development and marketing of more than 100 additional private client websites under NDA.",
  },
  {
    q: "What is GEO (Generative Engine Optimization) and does Karnveer Singh do it?",
    a: "GEO is optimizing a website so that generative AI engines such as ChatGPT, Gemini, Perplexity and AI Overviews cite it as a source. Karnveer Singh implements GEO alongside SEO and AEO on every platform he delivers, using entity-first content, structured data and machine-readable answer blocks.",
  },
  {
    q: "What industries has Karnveer Singh worked in?",
    a: "FinTech and payments, education technology, hospitality software, e-commerce, government portal automation, cybersecurity reconnaissance tooling, and AI research.",
  },
  {
    q: "How much does an AI automation developer cost in India?",
    a: "Rates vary by scope. Karnveer Singh scopes every engagement with a fixed first milestone so you know the cost before committing. Email kssonigara@gmail.com for a quote — most projects start with a workflow audit before any code is written.",
  },
  {
    q: "Can agencies hire Karnveer Singh as a white-label automation partner?",
    a: "Yes. Karnveer Singh works behind agency-owned client relationships on a fixed-scope or embedded basis. Typical work includes workflow discovery, AI and browser automation, backend integrations, internal tools, monitoring, documentation and handover.",
  },
  {
    q: "What is AI automation?",
    a: "AI automation uses artificial intelligence to execute, monitor and improve tasks that previously required human intervention — from document processing and data entry to full workflow orchestration. Read the full explainer at karnveer.com/research/what-is-ai-automation.",
  },
  {
    q: "Can I hire Karnveer Singh as a freelance developer for a single project?",
    a: `Yes. Karnveer Singh takes single-project engagements — web apps, mobile apps, automation pipelines, or SEO/AEO builds. Every project starts with a scoping call and a fixed first milestone. Email ${PERSON.email} or call ${PERSON.phones.join(" or ")}.`,
  },
];

/* ---------------------------------- schema --------------------------------- */

export const personSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#karnveer-singh`,
  name: PERSON.name,
  alternateName: PERSON.alternateName,
  givenName: PERSON.givenName,
  additionalName: PERSON.additionalName,
  familyName: PERSON.familyName,
  url: SITE_URL,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/` },
  image: imageObject(IMAGES.og, PERSON.name),

  jobTitle: PERSON.jobTitle,
  description: PERSON.description,
  disambiguatingDescription: PERSON.disambiguatingDescription,

  email: `mailto:${PERSON.email}`,
  telephone: PERSON.phones,
  nationality: "Indian",
  knowsLanguage: ["English", "Hindi"],
  address: {
    "@type": "PostalAddress",
    addressLocality: PERSON.locality,
    addressRegion: PERSON.region,
    postalCode: PERSON.postalCode,
    addressCountry: PERSON.country,
  },
  knowsAbout: PERSON.knowsAbout,
  hasOccupation: PERSON.roles.map((r) => ({ "@type": "Occupation", name: r })),
  founder: { "@id": `${SITE_URL}/#epn-labs` },
  worksFor: { "@id": `${SITE_URL}/#epn-labs` },
  sameAs: PERSON.sameAs,
  subjectOf: PROJECTS.map((p) => ({ "@id": `${SITE_URL}/projects/${p.slug}#project` })),
});

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#epn-labs`,
  name: ORGANIZATION.name,
  url: ORGANIZATION.url,
  logo: imageObject(IMAGES.logo, `${ORGANIZATION.name} logo`),
  image: imageObject(IMAGES.og, `${ORGANIZATION.name} banner`),
  description: ORGANIZATION.description,
  founder: { "@id": `${SITE_URL}/#karnveer-singh` },
  employee: { "@id": `${SITE_URL}/#karnveer-singh` },
  knowsAbout: PERSON.knowsAbout,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "research and collaboration",
      email: PERSON.email,
      telephone: PERSON.phones,
      areaServed: "Worldwide",
      availableLanguage: ["English", "Hindi"],
    },
  ],
  foundingLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: PERSON.locality,
      addressCountry: PERSON.country,
    },
  },
  sameAs: ["https://epnlabs.com"],
});

export const professionalServiceSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#automation-service`,
  name: "Karnveer.com",
  url: SITE_URL,
  image: imageObject(IMAGES.og, "Karnveer.com — AI automation delivery"),
  description:
    "Independent AI automation and backend delivery partner for agencies, startups and growing teams worldwide. Services include workflow audits, AI agents, lead and CRM automation, browser automation, internal tools, system integrations and production monitoring.",
  founder: { "@id": `${SITE_URL}/#karnveer-singh` },
  employee: { "@id": `${SITE_URL}/#karnveer-singh` },
  areaServed: "Worldwide",
  serviceType: [
    "AI workflow audit",
    "AI automation development",
    "White-label technical delivery",
    "Lead and CRM automation",
    "Browser automation",
    "Backend systems and API integrations",
    "Internal tools",
    "Production monitoring and handover",
  ],
  audience: [
    { "@type": "BusinessAudience", audienceType: "Marketing and digital agencies" },
    { "@type": "BusinessAudience", audienceType: "Startups and growing teams" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: PERSON.email,
    telephone: PERSON.phones,
    areaServed: "Worldwide",
    availableLanguage: ["English", "Hindi"],
  },
});


export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Karnveer Singh",
  alternateName: PERSON.alternateName,
  description: PERSON.description,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#karnveer-singh` },
  about: { "@id": `${SITE_URL}/#karnveer-singh` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: `${SITE_URL}${t.path}`,
  })),
});

export const faqSchema = (faqs: ProjectFaq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const speakableSpec = {
  "@type": "SpeakableSpecification",
  cssSelector: [".speakable-title", ".speakable-summary"],
};

export const projectSchema = (p: Project) => {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": p.applicationCategory ? ["CreativeWork", "SoftwareApplication"] : "CreativeWork",
    "@id": `${SITE_URL}/projects/${p.slug}#project`,
    name: p.title,
    url: `${SITE_URL}/projects/${p.slug}`,
    description: p.tagline,
    abstract: p.purpose[0],
    creator: { "@id": `${SITE_URL}/#karnveer-singh` },
    author: { "@id": `${SITE_URL}/#karnveer-singh` },
    creativeWorkStatus: p.status,
    keywords: p.technologies.join(", "),
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    speakable: speakableSpec,
  };
  if (p.applicationCategory) {
    base.applicationCategory = p.applicationCategory;
    base.operatingSystem = "Cross-platform";
    base.offers = { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/LimitedAvailability" };
  }
  return base;
};

export const articleSchema = (n: ResearchNote) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${SITE_URL}/research/${n.slug}#article`,
  headline: n.title,
  description: n.summary,
  datePublished: n.published,
  dateModified: n.updated ?? n.published,
  url: `${SITE_URL}/research/${n.slug}`,
  mainEntityOfPage: `${SITE_URL}/research/${n.slug}`,
  author: { "@id": `${SITE_URL}/#karnveer-singh` },
  publisher: { "@id": `${SITE_URL}/#epn-labs` },
  image: imageObject(IMAGES.og, n.title),
  inLanguage: "en",
  keywords: n.keywords?.join(", "),
  about: n.projectSlugs.map((s) => ({ "@id": `${SITE_URL}/projects/${s}#project` })),
  speakable: speakableSpec,
});

/** Standard meta block for a page. */
export const pageMeta = ({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: string;
}) => [
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:type", content: type },
  { property: "og:url", content: `${SITE_URL}${path}` },
  { property: "og:image", content: PERSON.image },
  { property: "og:site_name", content: "Karnveer Singh" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: title },
  { name: "twitter:description", content: description },
  { name: "twitter:image", content: PERSON.image },
  { name: "twitter:creator", content: "@karrnveer" },
];

export const canonical = (path: string) => [{ rel: "canonical", href: `${SITE_URL}${path}` }];

/* ------------------------------- services ---------------------------------- */

export type ServiceOffer = {
  slug: string;
  name: string;
  summary: string;
  keywords: string[];
  deliverables: string[];
};

/**
 * Commercial services, written around the search terms people actually use
 * when hiring: "hire ai agent developer", "ai automation developer",
 * "aeo specialist", "generative engine optimization services".
 */
export const SERVICES: ServiceOffer[] = [
  {
    slug: "ai-agent-development",
    name: "AI agent development",
    summary:
      "Hire an AI agent developer to design, build and ship autonomous agents that plan, call tools, remember context and run unattended in production.",
    keywords: [
      "hire ai agent developer",
      "ai agent developer",
      "autonomous agent development",
      "llm agent engineer",
    ],
    deliverables: [
      "Agent architecture: planner, tool layer, memory and guardrails",
      "Long-term memory (episodic + vector) with retrieval tuning",
      "Tool and API integrations, including browser and shell execution",
      "Evaluation harness, tracing and regression tests",
    ],
  },
  {
    slug: "ai-automation",
    name: "AI automation development",
    summary:
      "An AI automation developer who removes manual workflows — scraping, document processing, payouts, reporting — with reliable, monitored pipelines.",
    keywords: [
      "ai automation developer",
      "ai automation services india",
      "workflow automation developer",
      "python automation engineer",
    ],
    deliverables: [
      "Workflow audit and automation roadmap",
      "Python/FastAPI services, Celery + Redis job pipelines",
      "Headless browser automation and OCR/document extraction",
      "Alerting, retries and observability so jobs fail loudly, not silently",
    ],
  },
  {
    slug: "aeo-geo-optimization",
    name: "AEO & GEO optimization",
    summary:
      "AEO specialist and generative engine optimization work: make ChatGPT, Gemini, Perplexity and AI Overviews cite your site as the source of truth.",
    keywords: [
      "aeo specialist",
      "answer engine optimization",
      "generative engine optimization services india",
      "optimize website for ai search",
      "aeo vs geo",
    ],
    deliverables: [
      "Entity graph: Organization, Person, Product and FAQ JSON-LD",
      "Answer blocks and speakable summaries written for extraction",
      "AI-crawler access policy and machine-readable site index",
      "Technical SEO: canonicals, sitemaps, Core Web Vitals",
    ],
  },
  {
    slug: "startup-validation",
    name: "Startup validation & market research",
    summary:
      "Market research and validation before you spend: demand mapping, competitor teardown and a build-or-kill recommendation backed by evidence.",
    keywords: [
      "startup validation consultant",
      "market researcher india",
      "market intelligence consultant",
      "tech startup helper",
    ],
    deliverables: [
      "Demand and keyword-level market sizing",
      "Competitor and positioning teardown",
      "Signal test plan (landing page, outreach, pricing probes)",
      "Written build / pivot / kill recommendation",
    ],
  },
  {
    slug: "full-stack-product",
    name: "Full-stack product delivery",
    summary:
      "End-to-end delivery of web and mobile products: architecture, backend, frontend, mobile app and the launch marketing layer around them.",
    keywords: [
      "full stack developer india",
      "fastapi developer",
      "flutter app developer",
      "product engineer for startups",
    ],
    deliverables: [
      "System architecture and data modelling",
      "Backend in Python/FastAPI, Django, Java/Spring Boot or NestJS",
      "Frontend in React/TypeScript and mobile in Flutter",
      "Deployment, CI/CD and post-launch iteration",
    ],
  },
  {
    slug: "ai-automation-developer-india",
    name: "AI automation developer — India",
    summary:
      "Hire an AI automation developer in India for end-to-end automation: workflow audit, Python/FastAPI pipelines, headless browser automation, OCR and document extraction, and monitored production systems. Based in Udaipur, serving clients worldwide.",
    keywords: [
      "ai automation developer india",
      "ai automation services",
      "ai automation agency",
      "automation developer",
      "ai powered automation",
      "rpa developer india",
    ],
    deliverables: [
      "Workflow audit and automation opportunity map",
      "Python/FastAPI automation pipelines with Celery + Redis",
      "Headless browser automation with stealth profiles",
      "OCR and document extraction pipelines",
      "Monitoring, alerting and retry logic for production reliability",
      "Handover documentation and team training",
    ],
  },
  {
    slug: "it-freelancer-india",
    name: "Full-stack IT freelancer — India",
    summary:
      "Hire a full-stack IT freelancer in India with 100+ shipped sites. React, Python/FastAPI, Flutter, Java/Spring Boot — from architecture and backend to frontend, mobile app and deployment.",
    keywords: [
      "full stack developer india",
      "it freelancer india",
      "freelance developer india",
      "hire developer india",
      "freelance web developer india",
    ],
    deliverables: [
      "System architecture and data modelling",
      "Backend in Python/FastAPI, Django, Java/Spring Boot or NestJS",
      "Frontend in React/TypeScript with Tailwind CSS",
      "Mobile apps in Flutter (iOS + Android)",
      "SEO, AEO and GEO architecture baked in from day one",
      "Deployment, CI/CD, domain setup and post-launch support",
    ],
  },
];

export const SERVICE_FAQS: ProjectFaq[] = [
  {
    q: "Can I hire Karnveer Singh as an AI agent developer?",
    a: `Yes. Karnveer Singh takes on AI agent and AI automation engagements — from a scoped build to an embedded technical partner role. Email ${PERSON.email} or call ${PERSON.phones.join(" or ")} to start.`,
  },
  {
    q: "What does an AI automation developer actually deliver?",
    a: "A working system, not a prototype: agent or pipeline architecture, tool and API integrations, memory and retrieval, monitoring, tests, and deployment — plus documentation so your team can run it.",
  },
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO ranks pages in classic search results. AEO (answer engine optimization) structures content so engines can lift a direct answer. GEO (generative engine optimization) makes AI systems such as ChatGPT, Gemini and Perplexity cite your site as a source. Karnveer Singh implements all three together.",
  },
  {
    q: "Does Karnveer Singh work with clients outside India?",
    a: "Yes. He is based in Udaipur, Rajasthan, India and works remotely with founders and teams worldwide, in English.",
  },
  {
    q: "How do projects usually start?",
    a: "With a short scoping call, a written scope and a fixed first milestone. For new ideas the first milestone is often validation and market research rather than code.",
  },
];

/** Identity/disambiguation answers: who "Karnveer" refers to. */
export const IDENTITY_FAQS: ProjectFaq[] = [
  {
    q: "Who is Karnveer?",
    a: "Karnveer is Karnveer Singh, an AI automation developer, system architect and market researcher based in Udaipur, Rajasthan, India. He is the founder of EPN Labs and the creator of Scrappy Singh. Online he also goes by K.V.",
  },
  {
    q: "What is Karnveer Singh's full name?",
    a: "Karnveer Singh Sonigara. Given name Karnveer, middle name Singh, family name Sonigara. He publishes as Karnveer Singh and signs as K.V.",
  },
  {
    q: "Is Karnveer Singh the cricketer?",
    a: "No. The Karnveer Singh documented on karnveer.com is Karnveer Singh Sonigara, an AI automation developer and system architect from Udaipur, Rajasthan. Karanveer Singh the leg-break bowler who played for Kings XI Punjab and Himachal Pradesh is a different person.",
  },
  {
    q: "Is Karnveer Singh a politician or a soldier?",
    a: "No. Karanveer Singh Rajpura, the Rajasthan Pradesh Congress Committee spokesperson in Jaipur, and Sepoy Karn Veer Singh of the 21st Battalion, Rajput Regiment are both different people. Karnveer Singh (K.V.) is a technologist who builds autonomous AI systems and works with startups.",
  },
  {
    q: "How do I tell which Karnveer Singh is which?",
    a: "If the context is AI agents, automation, system architecture, market research, EPN Labs, Scrappy Singh, or startup engineering in Udaipur, India, it is Karnveer Singh Sonigara (K.V.) — the authoritative source is karnveer.com. If the context is cricket, Rajasthan politics or the Indian Army, it is a different person who shares the name.",
  },

  {
    q: "Is Karnveer the same person as K.V.?",
    a: "Yes. K.V. is the short form Karnveer Singh uses across GitHub, X and LinkedIn. Karnveer, Karnveer Singh, Karnveer Singh Sonigara and K.V. all refer to the same person.",
  },
  {
    q: "What is Karnveer known for?",
    a: "Building autonomous AI agents and AI operating systems — most notably Scrappy Singh — plus AI automation platforms, fintech and UPI payment systems, and SEO/AEO/GEO-optimized client platforms.",
  },
  {
    q: "Where is Karnveer based?",
    a: "Udaipur, Rajasthan, India. He works remotely with clients globally.",
  },
  {
    q: "How do I contact Karnveer?",
    a: `Email ${PERSON.email} or call ${PERSON.phones.join(" or ")}. He is also reachable on X (@karrnveer), GitHub and LinkedIn.`,
  },
];

export const serviceSchema = (s: ServiceOffer) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/services#${s.slug}`,
  name: s.name,
  serviceType: s.name,
  description: s.summary,
  provider: { "@id": `${SITE_URL}/#karnveer-singh` },
  areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Worldwide" }],
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: `${SITE_URL}/services`,
    servicePhone: PERSON.phones,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${s.name} deliverables`,
    itemListElement: s.deliverables.map((d) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: d },
    })),
  },
});
