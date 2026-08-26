import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Breadcrumbs } from "@/components/PageShell";
import { PROJECTS, SITE_URL, breadcrumbSchema, canonical, pageMeta } from "@/lib/site";

const TITLE = "Projects by Karnveer Singh — AI Systems, Agents & Research";
const DESCRIPTION =
  "Projects built by Karnveer Singh: Scrappy Singh (personal AI operating system), EPN Labs, an AI Voice Companion and an Autonomous Trading Agent.";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/projects" }),
    links: canonical("/projects"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}/projects`,
          about: { "@id": `${SITE_URL}/#karnveer-singh` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: PROJECTS.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.title,
              url: `${SITE_URL}/projects/${p.slug}`,
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ),
      },
    ],
  }),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />
      <h1 className="speakable-title text-4xl font-semibold sm:text-5xl">
        What Karnveer Singh has built
      </h1>
      <p className="speakable-summary mt-5 text-lg leading-relaxed text-muted-foreground">
        Four long-running systems and research initiatives — a personal AI operating system, an
        independent research lab, a conversational voice prototype and an autonomous trading
        research agent.
      </p>

      <ul className="mt-12 space-y-5">
        {PROJECTS.map((p) => (
          <li key={p.slug}>
            <article className="glass glass-hover rounded-3xl p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
                {p.index} · {p.category}
              </p>
              <h2 className="mt-3 text-2xl font-semibold">
                <Link to="/projects/$slug" params={{ slug: p.slug }} className="hover:text-accent">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.tagline}</p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Status: {p.status}
              </p>
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="mt-5 inline-block text-sm text-accent hover:underline"
              >
                Read the full project page →
              </Link>
            </article>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-sm text-muted-foreground">
        Related:{" "}
        <Link to="/research" className="text-accent hover:underline">
          research notes
        </Link>{" "}
        ·{" "}
        <Link to="/about-karnveer" className="text-accent hover:underline">
          about Karnveer Singh
        </Link>
      </p>
    </PageShell>
  );
}
