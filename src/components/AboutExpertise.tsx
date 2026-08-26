import { FileText } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const STORY = [
  "I'm not just a software developer. I enjoy finding patterns that most people miss.",
  "Sometimes that becomes an AI assistant. Sometimes it's a startup. Sometimes it's automation that saves thousands of hours.",
  "I believe software shouldn't just solve problems — it should create entirely new ways of working.",
  "Today I'm focused on AI agents, startup validation, automation, market intelligence, and products that can scale globally. That philosophy shows up across production AI applications, automation platforms, fintech systems and autonomous agents.",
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
        title="A story, not a skill list."
        description="Senior Software Developer turned AI systems builder — Udaipur, Rajasthan."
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
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.k}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const EXPERTISE = [
  { title: "AI Agents", note: "Orchestration, tools, memory" },
  { title: "Autonomous Systems", note: "Self-directed multi-step execution" },
  { title: "Startup Validation", note: "Signal before spend" },
  { title: "Market Research", note: "Demand mapping & intelligence" },
  { title: "Product Strategy", note: "Positioning to roadmap" },
  { title: "FinTech", note: "UPI payouts, merchant integrations" },
  { title: "Automation Platforms", note: "Scraping, bots, workflow removal" },
  { title: "AI Voice Systems", note: "Natural, contextual conversation" },
  { title: "Backend Architecture", note: "FastAPI, Django, Spring Boot" },
  { title: "Microservices", note: "Redis, Celery, event-driven" },
  { title: "AI-first Applications", note: "Shipped end to end with agents" },
  { title: "Computer Vision & OCR", note: "OpenCV, YOLOv5, Tesseract" },
];

export function Expertise() {
  return (
    <section id="expertise" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading
        eyebrow="04 — Capabilities"
        title="What I build."
        description="AI-driven applications, fintech systems, automation suites, microservices and full-stack delivery."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXPERTISE.map((e, i) => (
          <Reveal key={e.title} delay={(i % 3) * 0.06}>
            <div className="glass glass-hover group h-full rounded-2xl p-6">
              <div className="mb-5 h-1 w-10 rounded-full" style={{ background: "var(--gradient-aurora)" }} />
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
