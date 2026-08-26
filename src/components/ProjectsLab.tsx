import { useState } from "react";
import { Eye, Github, Plus } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const GITHUB = "https://github.com/getkcoin-alt";

type Project = {
  index: string;
  title: string;
  hook: string;
  body: string[];
  bullets?: string[];
  quote?: string;
  status: string;
  tech: string[];
  meta: { label: string; value: string; href?: string }[];
};

const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Scrappy Singh",
    hook: "Personal AI that doesn't just answer. It remembers.",
    body: [
      "A personal AI operating system built exclusively for my own workflow. It remembers long-term context, recognizes patterns, and switches into my personalized reasoning style across AI models.",
      "It acts as both mentor and collaborator — not a public product.",
    ],
    bullets: [
      "Long-term memory",
      "Pattern recognition",
      "Multi-model compatible",
      "Persona switching",
      "Prompt boot system",
      "Observation Mode",
      "Context evolution",
      "Thinks before responding",
    ],
    quote: "One prompt. Any AI. Same personality.",
    status: "Active build",
    tech: ["AI Agents", "Memory", "Prompt Systems"],
    meta: [
      { label: "Live", value: "Available on request" },
      { label: "Repository", value: "Private" },
      { label: "Scale", value: "Internal personal system" },
      { label: "Demo", value: "Available during live discussion" },
    ],
  },
  {
    index: "02",
    title: "EPN Labs",
    hook: "Funding tomorrow's research.",
    body: [
      "A long-term vision for an independent research laboratory dedicated to ambitious ideas in artificial intelligence, autonomous systems, human-computer interaction and future technologies.",
      "The goal isn't another startup. It's a place where impossible ideas become engineering projects.",
    ],
    status: "Research Initiative • Raising funds",
    tech: ["Research", "Autonomous Systems", "HCI"],
    meta: [
      { label: "Live", value: "epnlabs.com", href: "https://epnlabs.com" },
      { label: "Repository", value: "Private" },
      { label: "Scale", value: "Early-stage" },
      { label: "Demo", value: "Website", href: "https://epnlabs.com" },
    ],
  },
  {
    index: "03",
    title: "AI Voice Companion",
    hook: "Imagine talking to AI like you're calling your smartest friend.",
    body: [
      "Human-like conversational AI with persistent memory, contextual reasoning, and proactive assistance.",
      "Designed for mentorship, companionship, brainstorming and productivity — not just voice commands.",
    ],
    status: "Prototyping",
    tech: ["Realtime Voice", "Memory", "Reasoning"],
    meta: [
      { label: "Live", value: "Available on request" },
      { label: "Repository", value: "Private" },
      { label: "Scale", value: "Internal prototype" },
      { label: "Demo", value: "Available on request" },
    ],
  },
  {
    index: "04",
    title: "Autonomous Trading Agent",
    hook: "Status: Hibernation Mode 💤",
    body: [
      "A research-first autonomous trading system currently in hibernation while strategies continue to evolve.",
      "Training strategies, learning market behaviour, improving risk management and preparing for autonomous execution — with strategy execution, real-time market-data handling and risk controls.",
    ],
    status: "Hibernating",
    tech: ["Python", "Market Data", "Risk Engine"],
    meta: [
      { label: "Live", value: "Available on request" },
      { label: "Repository", value: "Private" },
      { label: "Scale", value: "Research project" },
      { label: "Demo", value: "Available on request" },
    ],
  },
];

export function Projects() {
  const [open, setOpen] = useState<string | null>("01");

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading
        eyebrow="02 — Classified"
        title="Research & Ventures."
        description="Long-term systems and research initiatives. Open a file to see what's inside the lab."
      />


      <div className="space-y-4">
        {PROJECTS.map((p, i) => {
          const expanded = open === p.index;
          return (
            <Reveal key={p.index} delay={i * 0.05}>
              <article className="glass glass-hover overflow-hidden rounded-3xl">
                <button
                  onClick={() => setOpen(expanded ? null : p.index)}
                  aria-expanded={expanded}
                  className="flex w-full items-start gap-5 p-6 text-left sm:p-8"
                >
                  <span className="font-mono text-xs text-accent">{p.index}</span>
                  <span className="flex-1">
                    <span className="block text-xl font-semibold sm:text-2xl">{p.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{p.hook}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:inline">
                      {p.status}
                    </span>
                    <Plus
                      className={`h-5 w-5 text-accent transition-transform duration-500 ${
                        expanded ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-out ${
                    expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-border/60 px-6 pb-8 pt-6 sm:px-8">
                      {p.body.map((line) => (
                        <p key={line} className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {line}
                        </p>
                      ))}

                      {p.bullets ? (
                        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                          {p.bullets.map((b) => (
                            <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span className="text-accent">▹</span> {b}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {p.quote ? (
                        <p className="text-aurora mt-6 text-lg font-semibold">“{p.quote}”</p>
                      ) : null}

                      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                        {p.meta.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-2xl border border-border/70 bg-secondary/30 px-4 py-3"
                          >
                            <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                              {m.label}
                            </dt>
                            <dd className="mt-1 text-sm">
                              {m.href ? (
                                <a
                                  href={m.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-accent hover:underline"
                                >
                                  {m.value}
                                </a>
                              ) : (
                                m.value
                              )}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <ul className="mt-6 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>

                      <a
                        href={GITHUB}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                      >
                        <Github className="h-3.5 w-3.5" /> github.com/getkcoin-alt
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="glass neon-border mt-8 rounded-3xl p-8 sm:p-10">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            <Eye className="h-3.5 w-3.5" /> Observation Mode
          </span>
          <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">
            Most AI answers questions.
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Observation Mode notices things you never asked. It looks for hidden opportunities,
            contradictions, missing information, unusual market movements, startup ideas and
            invisible patterns while conversations happen.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

const SYSTEMS = [
  {
    name: "Autonomous Linux AI Agent",
    stage: "Shipped",
    note: "Operates a full Linux environment — commands, files, processes, self-directed tasks.",
  },
  {
    name: "AI-Agent App Delivery",
    stage: "In production",
    note: "Agents shipping web + mobile apps end to end: architecture, code, testing, deployment, security.",
  },
  {
    name: "UPI Payout Engine",
    stage: "Live",
    note: "PhonePe, Paytm, HDFC and YONO SBI payouts with direct merchant integration — no third-party API.",
  },
  {
    name: "Identity Verifier Suite",
    stage: "Live",
    note: "PAN, Aadhaar, RC and insurance verification via OCR, Redis sessions and FastAPI microservices.",
  },
  {
    name: "HRMS with Face Recognition",
    stage: "Shipped",
    note: "Biometric attendance built on OpenCV and face recognition.",
  },
  {
    name: "Number Management System",
    stage: "Shipped",
    note: "Provision, rotate and track virtual numbers across messaging and OTP workflows.",
  },
  {
    name: "Recon & Lead Bots",
    stage: "Ongoing",
    note: "Bug-bounty scanners (Nmap, Nuclei) and Google Maps + WhatsApp lead generation.",
  },
  {
    name: "Government Portal Automation",
    stage: "Ongoing",
    note: "ITR, TDSCPC, Vahan, UIDAI, Udyam and insurance workflows automated end to end.",
  },
];

export function StartupLab() {
  return (
    <section id="lab" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/2 h-72 w-72 rounded-full opacity-25 blur-[120px]"
        style={{ background: "var(--gradient-aurora)" }}
      />
      <SectionHeading
        eyebrow="06 — Startup Lab"
        title="Systems in orbit."
        description="Agents, engines and automations already running — plus the ones still being trained."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SYSTEMS.map((idea, i) => (
          <Reveal key={idea.name} delay={(i % 4) * 0.07}>
            <div
              className="glass neon-border animate-float-slow h-full rounded-3xl p-6"
              style={{ animationDelay: `${(i % 4) * 1.4}s` }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                {idea.stage}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{idea.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{idea.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
