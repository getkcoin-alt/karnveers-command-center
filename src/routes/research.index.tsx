import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Breadcrumbs } from "@/components/PageShell";
import { RESEARCH, SITE_URL, breadcrumbSchema, canonical, pageMeta } from "@/lib/site";

const TITLE = "Research Notes — Karnveer Singh on AI Memory & Autonomous Agents";
const DESCRIPTION =
  "Research notes by Karnveer Singh on AI memory, autonomous agents, pattern recognition, startup research, human-AI collaboration, market intelligence and future computing.";

export const Route = createFileRoute("/research/")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/research" }),
    links: canonical("/research"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}/research`,
          author: { "@id": `${SITE_URL}/#karnveer-singh` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: RESEARCH.map((n, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: n.title,
              url: `${SITE_URL}/research/${n.slug}`,
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Research", path: "/research" },
          ]),
        ),
      },
    ],
  }),
  component: ResearchIndex,
});

function ResearchIndex() {
  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Research", path: "/research" },
        ]}
      />
      <h1 className="speakable-title text-4xl font-semibold sm:text-5xl">Research notes</h1>
      <p className="speakable-summary mt-5 text-lg leading-relaxed text-muted-foreground">
        Working notes from Karnveer Singh on the questions behind the systems he builds — AI memory,
        autonomous agents, pattern recognition, startup research, human-AI collaboration, market
        intelligence and future computing.
      </p>

      <ul className="mt-12 space-y-5">
        {RESEARCH.map((n) => (
          <li key={n.slug}>
            <article className="glass glass-hover rounded-3xl p-7">
              <time dateTime={n.published} className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
                {n.published}
              </time>
              <h2 className="mt-3 text-xl font-semibold">
                <Link to="/research/$slug" params={{ slug: n.slug }} className="hover:text-accent">
                  {n.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.summary}</p>
            </article>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-sm text-muted-foreground">
        Related:{" "}
        <Link to="/projects" className="text-accent hover:underline">
          projects
        </Link>{" "}
        ·{" "}
        <Link to="/about-karnveer" className="text-accent hover:underline">
          about Karnveer Singh
        </Link>
      </p>
    </PageShell>
  );
}
