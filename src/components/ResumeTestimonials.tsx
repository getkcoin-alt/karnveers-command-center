import { useState, type FormEvent } from "react";
import { Download, Eye } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { Reveal, SectionHeading } from "./Reveal";

const TIMELINE = [
  {
    year: "Feb 2022 — Present",
    role: "Senior Software Developer",
    org: "Scriza Pvt. Ltd, Noida",
    note: "Built multiple production systems including AI-driven application delivery, UPI payout automation, automation suites, Edu2All School ERP, hotel management, fintech products and autonomous agents. Mentored interns and set agile workflows.",
  },
  {
    year: "Feb 2021 — Oct 2022",
    role: "Tech Software Support",
    org: "IME India Pvt. Ltd, Noida",
    note: "Backend support for in-house Java systems and automation. Built a WhatsApp Messenger tool and chatbot modules.",
  },
  {
    year: "Jan 2017 — Jan 2021",
    role: "Junior Developer",
    org: "Btrack World Pvt. Ltd, Udaipur",
    note: "Backend platforms for E-commerce, FinTech and MLM products.",
  },
];

const SKILLS = [
  { name: "Python & FastAPI / Django", level: 95 },
  { name: "AI Agents & Automation", level: 92 },
  { name: "Microservices, Redis & Celery", level: 88 },
  { name: "Java / Spring Boot", level: 82 },
  { name: "Computer Vision & OCR", level: 78 },
];

const DOMAINS = [
  "Government portal automations — ITR, Vahan, UIDAI, Udyam",
  "Payment gateways — merchant pay-in / pay-out, UPI flows",
  "Recon bots — Nmap, WhatWeb, Nuclei",
  "Lead generation — Google Maps + WhatsApp scraping",
  "Offline license key systems with OTP verification",
];

export function Resume() {
  return (
    <section id="resume" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading
        eyebrow="03 — Dossier"
        title="Six years on the record."
        description="Senior Software Developer — scalable automation systems, RESTful APIs and enterprise applications in Python and Java."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <div className="glass flex h-full flex-col justify-between rounded-3xl p-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Preview</p>
              <object
                data="/resume.pdf#toolbar=0&navpanes=0"
                type="application/pdf"
                className="mt-5 aspect-[3/4] w-full rounded-2xl border border-border/80 bg-secondary/30"
                aria-label="Karnveer Singh resume preview"
              >
                <iframe
                  src="/resume.pdf"
                  title="Karnveer Singh resume preview"
                  className="h-full w-full rounded-2xl"
                />
              </object>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <MagneticButton href="/resume.pdf?download=1" strength={0.25}>
                <Download className="h-4 w-4" /> Download Resume
              </MagneticButton>
              <MagneticButton href="/resume.pdf" variant="ghost" strength={0.25}>
                <Eye className="h-4 w-4" /> Open PDF
              </MagneticButton>
            </div>
          </div>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.06}>
            <div className="glass rounded-3xl p-7">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Timeline</p>
              <ol className="mt-6 space-y-6 border-l border-border pl-6">
                {TIMELINE.map((t) => (
                  <li key={t.year} className="relative">
                    <span
                      className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full"
                      style={{ background: "var(--gradient-aurora)" }}
                    />
                    <p className="font-mono text-xs text-muted-foreground">{t.year}</p>
                    <p className="mt-1 font-semibold">
                      {t.role} · <span className="text-muted-foreground">{t.org}</span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal delay={0.1}>
              <div className="glass h-full rounded-3xl p-7">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Skills</p>
                <ul className="mt-6 space-y-4">
                  {SKILLS.map((s) => (
                    <li key={s.name}>
                      <div className="flex justify-between text-sm">
                        <span>{s.name}</span>
                        <span className="text-muted-foreground">{s.level}%</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${s.level}%`, background: "var(--gradient-aurora)" }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="glass h-full rounded-3xl p-7">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                  Special domains
                </p>
                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {DOMAINS.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="text-accent">▹</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const PHILOSOPHY = [
  "Technology is becoming cheaper.",
  "Execution is becoming faster.",
  "The rare skill is seeing patterns before everyone else.",
];

export function Testimonials() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading eyebrow="07 — Signal" title="Philosophy." />
      <div className="grid gap-5 md:grid-cols-3">
        {PHILOSOPHY.map((line, i) => (
          <Reveal key={line} delay={i * 0.08}>
            <figure className="glass glass-hover h-full rounded-3xl p-7">
              <span className="font-mono text-xs text-accent">{`0${i + 1}`}</span>
              <blockquote className="mt-4 text-lg font-medium leading-relaxed">{line}</blockquote>
            </figure>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.24}>
        <p className="mt-8 text-base text-muted-foreground">
          That&apos;s what I spend my time building.
        </p>
      </Reveal>

      <Reveal delay={0.3}>
        <div className="glass neon-border mt-10 rounded-3xl p-7 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            Testimonials — pending
          </p>
          <h3 className="mt-4 text-2xl font-semibold">Worked with me? Leave a signal.</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Founders, clients and colleagues — drop feedback and it may appear here.
          </p>
          <FeedbackForm />
        </div>
      </Reveal>
    </section>
  );
}

function FeedbackForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(
      `Testimonial from ${String(data.get("name") ?? "")} — karn.world`,
    );
    const body = encodeURIComponent(
      `${String(data.get("feedback") ?? "")}\n\n—\n${String(data.get("name") ?? "")}\n${String(
        data.get("role") ?? "",
      )}`,
    );
    window.location.href = `mailto:kssonigara@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  };

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          name="name"
          placeholder="Your name"
          aria-label="Your name"
          className="w-full rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
        />
        <input
          name="role"
          placeholder="Role & company"
          aria-label="Role and company"
          className="w-full rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
        />
      </div>
      <textarea
        required
        name="feedback"
        rows={4}
        placeholder="What was it like working together?"
        aria-label="Your feedback"
        className="w-full resize-none rounded-xl border border-input bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
      />
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-colors duration-300 hover:bg-accent hover:text-accent-foreground"
      >
        Submit feedback
      </button>
      {sent ? (
        <p className="text-xs text-muted-foreground">
          Thanks — your mail client should be open with the feedback pre-filled.
        </p>
      ) : null}
    </form>
  );
}
