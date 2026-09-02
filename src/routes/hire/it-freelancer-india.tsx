import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Breadcrumbs, FaqList } from "@/components/PageShell";
import {
  PERSON,
  SERVICES,
  CLIENT_SITES,
  PRIVATE_PORTFOLIO,
  canonical,
  faqSchema,
  pageMeta,
  serviceSchema,
  breadcrumbSchema,
  type ProjectFaq,
} from "@/lib/site";

const service = SERVICES.find((s) => s.slug === "it-freelancer-india") || SERVICES[4];

const LANDING_FAQS: ProjectFaq[] = [
  {
    q: "How do I hire a freelance developer in India?",
    a: `Email ${PERSON.email} or call ${PERSON.phones.join(" or ")}. Every project with Karnveer Singh starts with a initial scoping conversation and a fixed first milestone to establish architecture, timeline, and cost upfront.`,
  },
  {
    q: "What tech stack does Karnveer Singh work with?",
    a: "Backend: Python (FastAPI, Django), Java (Spring Boot), Node.js/NestJS. Frontend: React, TypeScript, Tailwind CSS, TanStack Router/Next.js. Mobile: Flutter (iOS + Android). Infrastructure: PostgreSQL, Redis, Docker, Railway, Cloudflare.",
  },
  {
    q: "What is included in full-stack freelance delivery?",
    a: "Complete end-to-end delivery: UI/UX design, database schema, REST/GraphQL API, web or mobile frontend, technical SEO/AEO/GEO architecture, CI/CD deployment, and handover documentation.",
  },
  {
    q: "Can I hire Karnveer Singh for a single project or milestone?",
    a: "Yes. Karnveer takes single-project engagements as well as ongoing advisory roles. Whether it is an MVP, a full web application, a mobile app, or a system refactor, work is scoped in clear fixed milestones.",
  },
];

const TITLE = "Hire Full-Stack IT Freelancer in India (100+ Sites Shipped) — Karnveer Singh";
const DESCRIPTION = "Hire Karnveer Singh — Full-stack IT freelancer in India with 100+ shipped web and mobile platforms. Python, React, Flutter, Java — end-to-end product engineering.";

export const Route = createFileRoute("/hire/it-freelancer-india")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/hire/it-freelancer-india" }),
    links: canonical("/hire/it-freelancer-india"),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceSchema(service)) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema(LANDING_FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "IT Freelancer India", path: "/hire/it-freelancer-india" },
          ]),
        ),
      },
    ],
  }),
  component: ITFreelancerLanding,
});

function ITFreelancerLanding() {
  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "IT Freelancer India", path: "/hire/it-freelancer-india" },
        ]}
      />

      <article>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Hire Freelancer in India</p>
        <h1 className="speakable-title mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Hire a Full-Stack IT Freelancer in India — 100+ Sites Shipped
        </h1>
        <p className="speakable-summary mt-6 text-lg leading-relaxed text-muted-foreground">
          Looking for a senior, reliable full-stack developer in India to turn your product vision into production code?
          Karnveer Singh (K.V.) brings 6+ years of full-stack engineering experience, having shipped over {PRIVATE_PORTFOLIO.count} web applications, mobile apps, and custom platforms for startups and businesses worldwide.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${PERSON.email}?subject=Hire%20Full-Stack%20Freelancer`}
            className="glass glass-hover rounded-full px-6 py-3 text-sm font-medium text-accent"
          >
            Start a Project
          </a>
          {PERSON.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/-/g, "")}`}
              className="rounded-full border border-border px-6 py-3 text-sm text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              {phone}
            </a>
          ))}
        </div>

        <section aria-label="Core Capabilities" className="mt-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">Full-Stack Stack &amp; Disciplines</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">Backend &amp; APIs</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Python (FastAPI, Django), Java (Spring Boot), Node.js (NestJS). High-concurrency microservices, PostgreSQL schema design, Redis caching.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">Frontend Engineering</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                React, TypeScript, Tailwind CSS, TanStack Start, Next.js. Fast, accessible, dark-mode-first interfaces built for high conversion.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">Mobile Development</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Flutter (Dart) cross-platform iOS &amp; Android apps. State management with Riverpod, offline caching, and Google Play/App Store publishing.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">SEO, AEO &amp; GEO Built-In</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Technical SEO, JSON-LD structured data, speakable tags, and AEO answer engine blocks so search engines and AI assistants cite your business.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">FinTech &amp; Automation</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                UPI payment processing, FIFO ledger settlement systems, automated billing, and heavy dumper/fleet operations software.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">DevOps &amp; Security</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Docker, Railway, Cloudflare, JWT auth, proxy-aware rate limiting, constant-time security guards, and CI/CD pipelines.
              </p>
            </div>
          </div>
        </section>

        <section aria-label="Selected Shipped Platforms" className="mt-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">Selected Public Deliveries</h2>
          <div className="mt-8 space-y-4">
            {CLIENT_SITES.map((site) => (
              <div key={site.domain} className="glass rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground">{site.name}</h3>
                  <span className="font-mono text-xs text-accent">{site.sector}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{site.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {site.scope.map((item) => (
                    <span key={item} className="rounded-md border border-border/80 bg-background/50 px-2.5 py-1 text-xs text-muted-foreground">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Frequently Asked Questions" className="mt-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">Frequently Asked Questions</h2>
          <div className="mt-6">
            <FaqList faqs={LANDING_FAQS} />
          </div>
        </section>

        <section aria-label="Hire Karnveer" className="mt-16 rounded-2xl border border-accent/30 bg-accent/5 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Have a project in mind?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Work directly with a single senior engineer who handles architecture, code, design, and deployment without agency overhead.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href={`mailto:${PERSON.email}?subject=Freelance%20Developer%20Enquiry`}
              className="glass glass-hover rounded-full px-8 py-3.5 text-sm font-semibold text-accent"
            >
              Get in Touch
            </a>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
