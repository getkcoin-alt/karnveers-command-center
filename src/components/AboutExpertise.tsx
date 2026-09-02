import { FileText } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const STORY = [
  "I work with agencies, founders and growing teams that are losing time to repetitive operations or need a dependable technical partner behind client delivery.",
  "The engagement starts by mapping one expensive workflow. I identify the handoffs, failure points and integrations, then define a fixed first milestone before code begins.",
  "From there I build the working system: AI agents, browser automation, CRM and reporting pipelines, internal tools, APIs and production monitoring.",
  "I also run independent research through EPN Labs and build long-horizon systems such as Scrappy Singh. Scriza remains the professional foundation and guardian behind my journey.",
];

const STATS = [
  { k: "Years engineering", v: "6+" },
  { k: "Systems shipped", v: "20+" },
  { k: "Autonomous agents", v: "4" },
  { k: "Domains covered", v: "8" },
];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading
        eyebrow="01 — Origin"
        title="One operator from workflow to production."
        description="Independent AI automation developer and backend systems engineer — based in Udaipur, working worldwide."
      />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {STORY.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-base leading-8 text-muted-foreground sm:text-lg">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.32}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              <FileText className="h-4 w-4" /> Karnveer Singh Resume.pdf
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="glass grid grid-cols-2 gap-px overflow-hidden rounded-3xl">
            {STATS.map((s) => (
              <div key={s.k} className="p-6">
                <p className="text-aurora text-3xl font-semibold">{s.v}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.k}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const EXPERTISE = [
  { title: "Workflow Audits", note: "Find the highest-value process to automate first" },
  {
    title: "White-label Delivery",
    note: "Technical execution behind agency-owned client relationships",
  },
  {
    title: "Lead & CRM Automation",
    note: "Qualification, enrichment, routing and follow-up systems",
  },
  {
    title: "Reporting & Operations",
    note: "Reliable data movement, dashboards and recurring workflows",
  },
  { title: "Browser Automation", note: "Resilient multi-step execution across web tools" },
  { title: "Backend & Integrations", note: "FastAPI, Django, Spring Boot, APIs and webhooks" },
  { title: "AI Agents", note: "Tool use, orchestration, memory and verification" },
  { title: "Document Intelligence", note: "OCR, extraction, classification and structured output" },
  {
    title: "Full-stack Products",
    note: "React, TypeScript and production-ready application delivery",
  },
  { title: "FinTech Systems", note: "UPI payouts, merchant integrations and reconciliation" },
  { title: "Market Intelligence", note: "Research pipelines, demand mapping and signal discovery" },
  {
    title: "Production Reliability",
    note: "Monitoring, retries, alerts, documentation and handover",
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading
        eyebrow="04 — Capabilities"
        title="Automation that removes operational drag."
        description="Focused audits, fixed-scope builds and embedded delivery partnerships for agencies, startups and growing teams."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXPERTISE.map((e, i) => (
          <Reveal key={e.title} delay={(i % 3) * 0.06}>
            <div className="glass glass-hover group h-full rounded-2xl p-6">
              <div
                className="mb-5 h-1 w-10 rounded-full"
                style={{ background: "var(--gradient-aurora)" }}
              />
              <h3 className="text-lg font-semibold">{e.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.note}</p>
              <span className="mt-6 block font-mono text-[10px] uppercase tracking-[0.3em] text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                module active
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
