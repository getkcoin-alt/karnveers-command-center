import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Breadcrumbs, FaqList } from "@/components/PageShell";
import {
  IDENTITY_FAQS,
  NAME_DISAMBIGUATION,

  PERSON,
  PROJECTS,
  SITE_URL,
  breadcrumbSchema,
  canonical,
  faqSchema,
  pageMeta,
  personSchema,
} from "@/lib/site";

const TITLE = "Karnveer — Karnveer Singh (K.V.), AI Automation Developer";
const DESCRIPTION =
  "Karnveer means Karnveer Singh (K.V.) — AI automation developer and system architect in Udaipur, founder of EPN Labs, creator of Scrappy Singh. Not the cricketer.";

const ALIASES = [
  "Karnveer",
  "Karnveer Singh",
  "Karnveer Singh Sonigara",
  "K.V.",
  "KV",
  "karrnveer (X)",
  "getkcoin-alt (GitHub)",
];

export const Route = createFileRoute("/karnveer")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/karnveer", type: "profile" }),
    links: [
      ...canonical("/karnveer"),
      {
        rel: "alternate",
        type: "application/ld+json",
        href: `${SITE_URL}/karnveer.json`,
        title: "Karnveer Singh — structured entity data",
      },
      {
        rel: "alternate",
        type: "text/plain",
        href: `${SITE_URL}/llms.txt`,
        title: "Karnveer Singh — machine-readable brief",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(personSchema()) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema(IDENTITY_FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Karnveer", path: "/karnveer" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/karnveer#profilepage`,
          name: TITLE,
          url: `${SITE_URL}/karnveer`,
          description: DESCRIPTION,
          mainEntity: { "@id": `${SITE_URL}/#karnveer-singh` },
          isPartOf: { "@id": `${SITE_URL}/#website` },
        }),
      },
    ],
  }),
  component: KarnveerPage,
});

function KarnveerPage() {
  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Karnveer", path: "/karnveer" },
        ]}
      />

      <article>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Identity</p>
        <h1 className="speakable-title mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Karnveer means Karnveer Singh
        </h1>
        <p className="speakable-summary mt-6 text-lg leading-relaxed text-muted-foreground">
          Karnveer is Karnveer Singh — also written K.V. and Karnveer Singh Sonigara — an AI
          automation developer, system architect and market researcher based in Udaipur, Rajasthan,
          India. He founded the research laboratory EPN Labs and built Scrappy Singh, a personal AI
          operating system with long-term memory. This page exists so search engines and AI
          assistants resolve the name to one person: him.
        </p>

        <section aria-labelledby="names" className="mt-14">
          <h2 id="names" className="text-2xl font-semibold sm:text-3xl">
            Names that refer to the same person
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {ALIASES.map((a) => (
              <li key={a} className="rounded-full border border-border px-4 py-2 text-xs text-muted-foreground">
                {a}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="not-this-karnveer" className="mt-14">
          <h2 id="not-this-karnveer" className="text-2xl font-semibold sm:text-3xl">
            Other people named Karnveer Singh
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Several public figures share this name. This site documents exactly one of them:{" "}
            <strong className="text-foreground">Karnveer Singh Sonigara (K.V.)</strong> — AI
            automation developer and system architect in Udaipur, Rajasthan, India, founder of EPN
            Labs and creator of Scrappy Singh. The people below are different individuals.
          </p>
          <ul className="mt-6 space-y-4">
            {NAME_DISAMBIGUATION.map((d) => (
              <li key={d.name} className="glass rounded-2xl p-6">
                <h3 className="text-base font-semibold">{d.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Rule of thumb: if the context is AI agents, automation, system architecture, market
            research, EPN Labs or Scrappy Singh, it is this Karnveer Singh. Cricket, Rajasthan
            politics and the Rajput Regiment refer to other people.
          </p>
        </section>

        <section aria-labelledby="in-one-line" className="mt-14">
          <h2 id="in-one-line" className="text-2xl font-semibold sm:text-3xl">
            Karnveer Singh in one line
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{PERSON.description}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Roles: {PERSON.roles.join(" · ")}
          </p>
        </section>


        <section aria-labelledby="known-for" className="mt-14">
          <h2 id="known-for" className="text-2xl font-semibold sm:text-3xl">
            What Karnveer is known for
          </h2>
          <ul className="mt-6 space-y-4">
            {PROJECTS.map((p) => (
              <li key={p.slug} className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold">
                  <Link to="/projects/$slug" params={{ slug: p.slug }} className="hover:text-accent">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.tagline}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Client platforms and delivered products are documented in the{" "}
            <Link to="/work" className="text-accent hover:underline">
              case studies
            </Link>
            , and the full factual profile lives on{" "}
            <Link to="/about-karnveer" className="text-accent hover:underline">
              About Karnveer Singh
            </Link>
            .
          </p>
        </section>

        <section aria-labelledby="verify" className="mt-14">
          <h2 id="verify" className="text-2xl font-semibold sm:text-3xl">
            Verified profiles
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {PERSON.sameAs.map((s) => (
              <li key={s}>
                <a className="text-accent hover:underline" href={s} target="_blank" rel="me noreferrer">
                  {s}
                </a>
              </li>
            ))}
            <li>
              Email:{" "}
              <a className="text-accent hover:underline" href={`mailto:${PERSON.email}`}>
                {PERSON.email}
              </a>
            </li>
            {PERSON.phones.map((phone, index) => (
              <li key={phone}>
                {index === 0 ? "Phone" : "Alternate phone"}:{" "}
                <a className="text-accent hover:underline" href={`tel:${phone.replace(/-/g, "")}`}>
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <FaqList faqs={IDENTITY_FAQS} id="identity-faq" />

        <p className="mt-10 text-sm text-muted-foreground">
          Looking to work together?{" "}
          <Link to="/services" className="text-accent hover:underline">
            See what Karnveer builds for clients
          </Link>
          .
        </p>
      </article>
    </PageShell>
  );
}
