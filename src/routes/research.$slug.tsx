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
