import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell, Breadcrumbs, FaqList } from "@/components/PageShell";
import type { Project, ResearchNote } from "@/lib/site";
import {
  PROJECTS,
  RESEARCH,
  breadcrumbSchema,
  canonical,
  faqSchema,
  pageMeta,
  projectSchema,
} from "@/lib/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }): { project: Project } => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    const project = loaderData?.project;
    if (!project) {
      return {
        meta: [{ title: "Project not found — Karnveer Singh" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${project.title} — ${project.category} by Karnveer Singh`;
    const description = `${project.tagline} Purpose, architecture, challenges, technologies and status of ${project.title}, built by Karnveer Singh.`;
    return {
      meta: pageMeta({ title, description, path: `/projects/${params.slug}`, type: "article" }),
      links: canonical(`/projects/${params.slug}`),
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(projectSchema(project)) },
        { type: "application/ld+json", children: JSON.stringify(faqSchema(project.faqs)) },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
              { name: project.title, path: `/projects/${params.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectPage,
});

function ProjectNotFound() {
  return (
    <PageShell>
      <h1 className="text-3xl font-semibold">Project not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        That project doesn&apos;t exist.{" "}
        <Link to="/projects" className="text-accent hover:underline">
          See all projects
        </Link>
        .
      </p>
    </PageShell>
  );
}

function Block({ id, title, items }: { id: string; title: string; items: string[] }) {
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="text-2xl font-semibold sm:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-3">
        {items.map((t) => (
          <p key={t} className="text-sm leading-relaxed text-muted-foreground">
            {t}
          </p>
        ))}
      </div>
    </section>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData() as { project: Project };
  const related: ResearchNote[] = RESEARCH.filter((n) => project.researchSlugs.includes(n.slug));

  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />

      <article>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{project.category}</p>
        <h1 className="speakable-title mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="speakable-summary mt-5 text-lg leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>

        <dl className="glass mt-8 grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2">
          {project.facts.map((f) => (
            <div key={f.label} className="p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {f.label}
              </dt>
              <dd className="mt-1 text-sm">
                {f.href ? (
                  <a href={f.href} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    {f.value}
                  </a>
                ) : (
                  f.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <Block id="purpose" title="Purpose" items={project.purpose} />
        <Block id="architecture" title="Architecture" items={project.architecture} />
        <Block id="challenges" title="Challenges" items={project.challenges} />

        <section aria-labelledby="tech" className="mt-12">
          <h2 id="tech" className="text-2xl font-semibold sm:text-3xl">
            Technologies
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li key={t} className="rounded-full border border-border px-4 py-2 text-xs text-muted-foreground">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <Block id="research" title="Research" items={project.research} />

        {related.length ? (
          <section aria-labelledby="related-research" className="mt-12">
            <h2 id="related-research" className="text-2xl font-semibold sm:text-3xl">
              Related research notes
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((n) => (
                <li key={n.slug} className="text-sm">
                  <Link to="/research/$slug" params={{ slug: n.slug }} className="font-medium hover:text-accent">
                    {n.title}
                  </Link>
                  <p className="mt-1 text-muted-foreground">{n.summary}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <FaqList faqs={project.faqs} />

        <nav aria-label="More projects" className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Other projects
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {PROJECTS.filter((p) => p.slug !== project.slug).map((p) => (
              <li key={p.slug}>
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="glass glass-hover inline-block rounded-full px-4 py-2 text-sm"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Built by{" "}
            <Link to="/about-karnveer" className="text-accent hover:underline">
              Karnveer Singh
            </Link>
            .
          </p>
        </nav>
      </article>
    </PageShell>
  );
}
