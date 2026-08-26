import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Breadcrumbs } from "@/components/PageShell";
import {
  CASE_STUDIES,
  PRIVATE_PORTFOLIO,
  SITE_URL,
  breadcrumbSchema,
  canonical,
  pageMeta,
} from "@/lib/site";

const TITLE = "Client work & case studies — Karnveer Singh";
const DESCRIPTION =
  "Case studies of client platforms and products delivered by Karnveer Singh — EV charging mobile app in Flutter, Cortex Automator, MI Stones, Janvi Tour & Travels, Scriza and Sky Handlers.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/work" }),
    links: canonical("/work"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}/work`,
          about: { "@id": `${SITE_URL}/#karnveer-singh` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: CASE_STUDIES.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              url: `${SITE_URL}/work/${c.slug}`,
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Client work", path: "/work" },
          ]),
        ),
      },
    ],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Client work", path: "/work" },
        ]}
      />
      <h1 className="speakable-title text-4xl font-semibold sm:text-5xl">
        Projects delivered to clients
      </h1>
      <p className="speakable-summary mt-5 text-lg leading-relaxed text-muted-foreground">
        Case studies for platforms and products delivered by Karnveer Singh — design, SEO/AEO/GEO
        architecture and full-stack or mobile engineering on every one. Metrics marked TBD are
        awaiting client sign-off.
      </p>

      <ul className="mt-12 space-y-5">
        {CASE_STUDIES.map((c) => (
          <li key={c.slug}>
            <article className="glass glass-hover rounded-3xl p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
                {c.index} · {c.sector}
              </p>
              <h2 className="mt-3 text-2xl font-semibold">
                <Link to="/work/$slug" params={{ slug: c.slug }} className="hover:text-accent">
                  {c.name}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.tagline}</p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Status: {c.status}
              </p>
              <Link
                to="/work/$slug"
                params={{ slug: c.slug }}
                className="mt-5 inline-block text-sm text-accent hover:underline"
              >
                Read the case study →
              </Link>
            </article>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-sm leading-relaxed text-muted-foreground">
        {PRIVATE_PORTFOLIO.count} additional private sites are developed and managed under NDA.{" "}
        {PRIVATE_PORTFOLIO.note}
      </p>
    </PageShell>
  );
}
