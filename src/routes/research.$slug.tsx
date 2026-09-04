import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell, Breadcrumbs } from "@/components/PageShell";
import type { Project, ResearchNote } from "@/lib/site";
import {
  PROJECTS,
  RESEARCH,
  articleSchema,
  breadcrumbSchema,
  canonical,
  pageMeta,
} from "@/lib/site";

export const Route = createFileRoute("/research/$slug")({
  loader: ({ params }): { note: ResearchNote } => {
    const note = RESEARCH.find((n) => n.slug === params.slug);
    if (!note) throw notFound();
    return { note };
  },
  head: ({ params, loaderData }) => {
    const note = loaderData?.note;
    if (!note) {
      return {
        meta: [{ title: "Research note not found — Karnveer Singh" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${note.title} — Karnveer Singh`;
    return {
      meta: pageMeta({
        title,
        description: note.summary,
        path: `/research/${params.slug}`,
        type: "article",
      }),
      links: canonical(`/research/${params.slug}`),
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(articleSchema(note)) },
        ...(note.faqs?.length
          ? [{
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: note.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.q,
                  acceptedAnswer: { "@type": "Answer", text: faq.a },
                })),
              }),
            }]
          : []),
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Research", path: "/research" },
              { name: note.title, path: `/research/${params.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  notFoundComponent: NoteNotFound,
  component: ResearchNotePage,
});

function NoteNotFound() {
  return (
    <PageShell>
      <h1 className="text-3xl font-semibold">Research note not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        <Link to="/research" className="text-accent hover:underline">
          Browse all research notes
        </Link>
        .
      </p>
    </PageShell>
  );
}

function ResearchNotePage() {
  const { note } = Route.useLoaderData() as { note: ResearchNote };
  const linked: Project[] = PROJECTS.filter((p) => note.projectSlugs.includes(p.slug));

  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Research", path: "/research" },
          { name: note.title, path: `/research/${note.slug}` },
        ]}
      />

      <article>
        <time dateTime={note.published} className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          {note.published}
        </time>
        <h1 className="speakable-title mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          {note.title}
        </h1>
        <p className="speakable-summary mt-5 text-lg leading-relaxed text-muted-foreground">
          {note.summary}
        </p>

        <div className="mt-10 space-y-5">
          {note.body.map((p) => (
            <p key={p} className="text-base leading-8 text-muted-foreground">
              {p}
            </p>
          ))}
        </div>

        {note.repository ? (
          <div className="glass mt-10 rounded-2xl p-6">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Open architecture</p>
            <h2 className="mt-3 text-2xl font-semibold">Review and improve Vault Zeta</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Read the schemas, challenge the boundaries, propose an ADR, or contribute a conformance test.
            </p>
            <a
              href={note.repository}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground"
            >
              Collaborate on GitHub
            </a>
          </div>
        ) : null}

        {note.architecture?.length ? (
          <section aria-labelledby="architecture" className="mt-14">
            <h2 id="architecture" className="text-2xl font-semibold sm:text-3xl">The four-part architecture</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {note.architecture.map((layer) => (
                <div key={layer.name} className="glass rounded-2xl p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{layer.role}</p>
                  <h3 className="mt-2 text-xl font-semibold">{layer.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{layer.description}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {note.loop?.length ? (
          <section aria-labelledby="agent-loop" className="mt-14">
            <h2 id="agent-loop" className="text-2xl font-semibold sm:text-3xl">The continuity loop</h2>
            <ol className="mt-5 flex flex-wrap gap-2">
              {note.loop.map((step, index) => (
                <li key={step} className="glass rounded-full px-4 py-2 text-sm">
                  <span className="mr-2 font-mono text-accent">{String(index + 1).padStart(2, "0")}</span>{step}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {note.sections?.map((section) => (
          <section key={section.heading} className="mt-14">
            <h2 className="text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
            <div className="mt-5 space-y-5">
              {section.paragraphs.map((p) => (
                <p key={p} className="text-base leading-8 text-muted-foreground">{p}</p>
              ))}
            </div>
            {section.bullets?.length ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {section.bullets.map((item) => (
                  <li key={item} className="glass rounded-xl p-4 text-sm leading-6 text-muted-foreground">{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {note.faqs?.length ? (
          <section aria-labelledby="frequent-questions" className="mt-14">
            <h2 id="frequent-questions" className="text-2xl font-semibold sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-6 space-y-3">
              {note.faqs.map((faq) => (
                <details key={faq.q} className="glass rounded-xl p-5">
                  <summary className="cursor-pointer font-semibold">{faq.q}</summary>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {note.sources?.length ? (
          <section aria-labelledby="sources" className="mt-14">
            <h2 id="sources" className="text-xl font-semibold">Technical references</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {note.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {note.slug === "vault-zeta-ai-agent-memory-architecture" ? (
          <section className="glass mt-14 rounded-2xl p-6">
            <h2 className="text-2xl font-semibold">Need this architecture adapted to your product?</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Karnveer Singh works with global startups, agencies and product teams on durable AI agents,
              memory systems and human-controlled automation.
            </p>
            <Link to="/services" className="mt-5 inline-flex text-sm font-semibold text-accent hover:underline">
              Explore AI architecture services →
            </Link>
          </section>
        ) : null}

        {linked.length ? (
          <section aria-labelledby="linked-projects" className="mt-14">
            <h2 id="linked-projects" className="text-2xl font-semibold sm:text-3xl">
              Where this shows up
            </h2>
            <ul className="mt-4 space-y-3">
              {linked.map((p) => (
                <li key={p.slug} className="text-sm">
                  <Link to="/projects/$slug" params={{ slug: p.slug }} className="font-medium hover:text-accent">
                    {p.title}
                  </Link>
                  <p className="mt-1 text-muted-foreground">{p.tagline}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <nav aria-label="More research" className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            More research notes
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {RESEARCH.filter((n) => n.slug !== note.slug).map((n) => (
              <li key={n.slug}>
                <Link
                  to="/research/$slug"
                  params={{ slug: n.slug }}
                  className="glass glass-hover inline-block rounded-full px-4 py-2 text-sm"
                >
                  {n.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Written by{" "}
            <Link to="/about-karnveer" className="text-accent hover:underline">
              Karnveer Singh
            </Link>
            , founder of{" "}
            <Link to="/projects/$slug" params={{ slug: "epn-labs" }} className="text-accent hover:underline">
              EPN Labs
            </Link>
            .
          </p>
        </nav>
      </article>
    </PageShell>
  );
}
