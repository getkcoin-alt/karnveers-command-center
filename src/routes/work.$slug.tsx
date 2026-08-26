import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell, Breadcrumbs, FaqList } from "@/components/PageShell";
import { CortexArchitecture } from "@/components/CortexArchitecture";
import type { CaseStudy } from "@/lib/site";
import {
  CASE_STUDIES,
  breadcrumbSchema,
  canonical,
  caseStudySchema,
  faqSchema,
  pageMeta,
} from "@/lib/site";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }): { study: CaseStudy } => {
    const study = CASE_STUDIES.find((c) => c.slug === params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ params, loaderData }) => {
    const study = loaderData?.study;
    if (!study) {
      return {
        meta: [
          { title: "Case study not found — Karnveer Singh" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${study.name} — case study by Karnveer Singh`;
    const description = `${study.tagline} Scope, tech stack, deliverables and outcomes of the ${study.name} delivery by Karnveer Singh.`;
    return {
      meta: pageMeta({ title, description, path: `/work/${params.slug}`, type: "article" }),
      links: canonical(`/work/${params.slug}`),
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(caseStudySchema(study)) },
        { type: "application/ld+json", children: JSON.stringify(faqSchema(study.faqs)) },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Client work", path: "/work" },
              { name: study.name, path: `/work/${params.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <PageShell>
      <h1 className="text-3xl font-semibold">Case study not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        That case study doesn&apos;t exist.{" "}
        <Link to="/work" className="text-accent hover:underline">
          See all client work
        </Link>
        .
      </p>
    </PageShell>
  ),
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { study } = Route.useLoaderData() as { study: CaseStudy };

  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Client work", path: "/work" },
          { name: study.name, path: `/work/${study.slug}` },
        ]}
      />

      <article>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{study.sector}</p>
        <h1 className="speakable-title mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          {study.name}
        </h1>
        <p className="speakable-summary mt-5 text-lg leading-relaxed text-muted-foreground">
          {study.tagline}
        </p>

        <p className="mt-6 inline-block rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {study.status}
        </p>

        {study.url ? (
          <p className="mt-4 text-sm">
            <a
              href={study.url}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              {study.domain} ↗
            </a>
          </p>
        ) : null}

        <section aria-labelledby="overview" className="mt-12">
          <h2 id="overview" className="text-2xl font-semibold sm:text-3xl">
            Overview
          </h2>
          <div className="mt-4 space-y-3">
            {study.overview.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
        </section>

        {study.slug === "cortex-automator" ? <CortexArchitecture /> : null}

        <section aria-labelledby="scope" className="mt-12">
          <h2 id="scope" className="text-2xl font-semibold sm:text-3xl">
            Scope
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {study.scope.map((s) => (
              <li
                key={s}
                className="rounded-full border border-border px-4 py-2 text-xs text-muted-foreground"
              >
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stack" className="mt-12">
          <h2 id="stack" className="text-2xl font-semibold sm:text-3xl">
            Tech stack
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {study.stack.map((g) => (
              <div key={g.group} className="glass rounded-2xl p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                  {g.group}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {g.items.map((i) => (
                    <li key={i} className="text-sm text-muted-foreground">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="deliverables" className="mt-12">
          <h2 id="deliverables" className="text-2xl font-semibold sm:text-3xl">
            Deliverables
          </h2>
          <ul className="mt-4 space-y-2">
            {study.deliverables.map((d) => (
              <li key={d} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span aria-hidden="true" className="text-accent">
                  ▸
                </span>
                {d}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="results" className="mt-12">
          <h2 id="results" className="text-2xl font-semibold sm:text-3xl">
            Outcomes
          </h2>
          <dl className="glass mt-4 grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2">
            {study.results.map((r) => (
              <div key={r.label} className="p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {r.label}
                </dt>
                <dd className="mt-1 text-sm">{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <FaqList faqs={study.faqs} />

        <nav aria-label="More case studies" className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Other case studies
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {CASE_STUDIES.filter((c) => c.slug !== study.slug).map((c) => (
              <li key={c.slug}>
                <Link
                  to="/work/$slug"
                  params={{ slug: c.slug }}
                  className="glass glass-hover inline-block rounded-full px-4 py-2 text-sm"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </PageShell>
  );
}
