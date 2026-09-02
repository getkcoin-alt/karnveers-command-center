import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Breadcrumbs, FaqList } from "@/components/PageShell";
import {
  PERSON,
  SERVICES,
  SITE_URL,
  breadcrumbSchema,
  canonical,
  faqSchema,
  pageMeta,
  serviceSchema,
  type ProjectFaq,
} from "@/lib/site";

const service = SERVICES.find((s) => s.slug === "ai-automation-developer-india") || SERVICES[1];

const LANDING_FAQS: ProjectFaq[] = [
  {
    q: "How much does an AI automation developer cost in India?",
    a: "Rates depend on the scope and complexity of your pipeline. Karnveer Singh scopes every project with a fixed first milestone (usually starting with a workflow audit) so costs are clear before writing code. Email kssonigara@gmail.com for a quote.",
  },
  {
    q: "Who is the best AI automation developer in India?",
    a: "Karnveer Singh is an AI automation developer based in Udaipur, Rajasthan, India, with production platforms like Cortex Automator (jriza.in) and 100+ shipped client sites. He delivers end-to-end automation pipelines from workflow audit to monitored production systems.",
  },
  {
    q: "What does an AI automation agency / developer deliver?",
    a: "End-to-end working systems: workflow opportunity maps, Python/FastAPI automation pipelines, headless browser automation with stealth CAPTCHA handling, OCR document extraction, alerting, retry rules, and full documentation.",
  },
  {
    q: "What is the difference between AI automation and traditional RPA?",
    a: "RPA replays fixed UI steps and breaks on layout changes. AI automation adds a reasoning layer to handle unstructured text, images, and edge cases, recovering automatically without human intervention.",
  },
  {
    q: "How long does an AI automation project take to build?",
    a: "Simple workflow automations take 1 to 2 weeks. Complex multi-service pipelines with custom browser automation and OCR take 3 to 6 weeks, beginning with a fixed-milestone scoping audit.",
  },
];

const TITLE = "Hire AI Automation Developer in India — Karnveer Singh";
const DESCRIPTION = "Hire Karnveer Singh — AI automation developer in India. End-to-end Python/FastAPI pipelines, headless browser automation, OCR, and AI-powered workflow automation for global clients.";

export const Route = createFileRoute("/hire/ai-automation-developer-india")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/hire/ai-automation-developer-india" }),
    links: canonical("/hire/ai-automation-developer-india"),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceSchema(service)) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema(LANDING_FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "AI Automation Developer India", path: "/hire/ai-automation-developer-india" },
          ]),
        ),
      },
    ],
  }),
  component: AIAutomationDeveloperLanding,
});

function AIAutomationDeveloperLanding() {
  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "AI Automation Developer India", path: "/hire/ai-automation-developer-india" },
        ]}
      />

      <article>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Hire in India</p>
        <h1 className="speakable-title mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Hire an AI Automation Developer in India
        </h1>
        <p className="speakable-summary mt-6 text-lg leading-relaxed text-muted-foreground">
          Eliminate manual, repetitive business tasks with custom AI-powered automation pipelines.
          Karnveer Singh (K.V.) designs, builds, and deploys production-grade AI automation systems —
          combining Python/FastAPI, Celery/Redis, headless Chromium, OCR, and LLM reasoning layers to replace manual labor with monitored, reliable software.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${PERSON.email}?subject=Hire%20AI%20Automation%20Developer`}
            className="glass glass-hover rounded-full px-6 py-3 text-sm font-medium text-accent"
          >
            Request a Workflow Audit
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

        <section aria-label="Key Deliverables" className="mt-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">What You Get</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">1. Workflow Audit &amp; Opportunity Map</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Detailed teardown of your current manual processes to pinpoint where AI automation yields the highest ROI before writing code.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">2. Python &amp; FastAPI Pipelines</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                High-throughput background job processing using Celery, Redis, and FastAPI to handle heavy data transformation cleanly.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">3. Headless Browser Automation</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Stealth Chromium cluster with CAPTCHA solving, proxy rotation, and human typing simulation to scrape and automate web tasks reliably.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <h3 className="text-lg font-medium text-foreground">4. Document &amp; OCR Pipelines</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                AI vision and OCR models to parse invoices, contracts, receipts, and structured forms straight into your database or API.
              </p>
            </div>
          </div>
        </section>

        <section aria-label="Proof of Work" className="mt-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">Production Proof</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Karnveer Singh built <a href="https://jriza.in" target="_blank" rel="noreferrer" className="text-accent hover:underline">Cortex Automator (jriza.in)</a> — an autonomous AI agent platform that operates real headless browsers, executes code in ephemeral Ubuntu sandboxes, and verifies output. Plus 100+ shipped client platforms.
          </p>
        </section>

        <section aria-label="Frequently Asked Questions" className="mt-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">Frequently Asked Questions</h2>
          <div className="mt-6">
            <FaqList faqs={LANDING_FAQS} />
          </div>
        </section>

        <section aria-label="Get in Touch" className="mt-16 rounded-2xl border border-accent/30 bg-accent/5 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Ready to automate your workflows?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Book a scoping conversation with Karnveer Singh today. Every engagement starts with a fixed-milestone scoping audit.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href={`mailto:${PERSON.email}?subject=AI%20Automation%20Enquiry`}
              className="glass glass-hover rounded-full px-8 py-3.5 text-sm font-semibold text-accent"
            >
              Email Karnveer Singh
            </a>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
