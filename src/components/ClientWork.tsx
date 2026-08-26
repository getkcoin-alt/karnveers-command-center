import { ArrowUpRight, Lock, Smartphone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal, SectionHeading } from "./Reveal";
import {
  CASE_STUDIES,
  CLIENT_DISCIPLINES,
  CLIENT_SITES,
  DELIVERED_PRODUCTS,
  PRIVATE_PORTFOLIO,
} from "@/lib/site";

const caseStudyFor = (name: string) => CASE_STUDIES.find((c) => c.name === name);

function CaseStudyLink({ name }: { name: string }) {
  const study = caseStudyFor(name);
  if (!study) return null;
  return (
    <Link
      to="/work/$slug"
      params={{ slug: study.slug }}
      className="mt-5 inline-block text-sm text-accent hover:underline"
    >
      Read the case study →
    </Link>
  );
}


/**
 * Public client platforms delivered end-to-end by Karnveer Singh —
 * design, SEO/AEO/GEO and full-stack engineering — plus the private portfolio.
 */
export function ClientWork() {
  return (
    <section id="client-work" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading
        eyebrow="05 — Deployments"
        title="Client platforms, built and marketed end-to-end."
        description="UI/UX design, SEO architecture, AEO, GEO (Generative Engine Optimization) and full-stack development on these platforms are done by Karnveer alone — one operator across the whole stack, from wireframe to ranking."
      />

      <Reveal>
        <ul className="mb-10 flex flex-wrap gap-2">
          {CLIENT_DISCIPLINES.map((d) => (
            <li
              key={d}
              className="rounded-full border border-border px-4 py-2 text-xs text-muted-foreground"
            >
              {d}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {CLIENT_SITES.map((site, i) => (
          <Reveal key={site.domain} delay={i * 0.06}>
            <article className="glass glass-hover flex h-full flex-col rounded-3xl p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                    {site.index} · {site.sector}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold">{site.name}</h3>
                </div>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${site.name}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <a
                href={site.url}
                target="_blank"
                rel="noreferrer"
                className="mt-1 font-mono text-xs text-muted-foreground hover:text-accent"
              >
                {site.domain}
              </a>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{site.summary}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {site.scope.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-secondary/60 px-3 py-1.5 text-[11px] text-muted-foreground"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <CaseStudyLink name={site.name} />

            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {DELIVERED_PRODUCTS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <article className="glass glass-hover flex h-full flex-col rounded-3xl p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                    {p.index} · {p.sector}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold">{p.name}</h3>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-accent">
                  <Smartphone className="h-4 w-4" />
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {p.scope.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-secondary/60 px-3 py-1.5 text-[11px] text-muted-foreground"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <CaseStudyLink name={p.name} />
            </article>

          </Reveal>
        ))}
      </div>



      <Reveal delay={0.15}>
        <div className="glass neon-border mt-6 flex flex-col gap-5 rounded-3xl p-8 sm:flex-row sm:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-accent">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
              Private portfolio
            </p>
            <h3 className="mt-2 text-2xl font-semibold">
              {PRIVATE_PORTFOLIO.count} private sites developed &amp; managed
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {PRIVATE_PORTFOLIO.note}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
