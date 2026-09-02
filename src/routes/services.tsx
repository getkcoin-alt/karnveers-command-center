import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Breadcrumbs, FaqList } from "@/components/PageShell";
import {
  PERSON,
  SERVICES,
  SERVICE_FAQS,
  SITE_URL,
  breadcrumbSchema,
  canonical,
  faqSchema,
  pageMeta,
  serviceSchema,
} from "@/lib/site";

const TITLE = "Hire an AI Agent & Automation Developer — Karnveer Singh";
const DESCRIPTION =
  "Hire Karnveer Singh (K.V.) — AI agent developer, AI automation engineer and AEO/GEO specialist in Udaipur, India. Autonomous agents, automation pipelines, AI search visibility and full-stack delivery.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/services" }),
    links: canonical("/services"),
    scripts: [
      ...SERVICES.map((s) => ({
        type: "application/ld+json",
        children: JSON.stringify(serviceSchema(s)),
      })),
      { type: "application/ld+json", children: JSON.stringify(faqSchema(SERVICE_FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/services#professionalservice`,
          name: "Karnveer Singh — AI agent & automation development",
          url: `${SITE_URL}/services`,
          description: DESCRIPTION,
          founder: { "@id": `${SITE_URL}/#karnveer-singh` },
          email: PERSON.email,
          telephone: PERSON.phones,
          address: {
            "@type": "PostalAddress",
            addressLocality: PERSON.locality,
            addressRegion: PERSON.region,
            postalCode: PERSON.postalCode,
            addressCountry: PERSON.country,
          },
          areaServed: "Worldwide",
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <article>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Work with Karnveer</p>
        <h1 className="speakable-title mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Hire an AI agent and automation developer
        </h1>
        <p className="speakable-summary mt-6 text-lg leading-relaxed text-muted-foreground">
          Karnveer Singh (K.V.) builds autonomous AI agents, AI automation pipelines and
          AEO/GEO-optimized platforms from Udaipur, India, for founders and teams worldwide. Six-plus
          years of production engineering across AI systems, fintech, automation and full-stack
          product delivery — shipped systems, not slide decks.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${PERSON.email}?subject=Project%20enquiry`}
            className="glass glass-hover rounded-full px-6 py-3 text-sm font-medium text-accent"
          >
            Start a project
          </a>
          {PERSON.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/-/g, "")}`}
              className="rounded-full border border-border px-6 py-3 text-sm text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              {phone}
            </a>
          ))}
        </div>

        <section aria-labelledby="offers" className="mt-16">
          <h2 id="offers" className="text-2xl font-semibold sm:text-3xl">
            Services
          </h2>
          <div className="mt-6 grid gap-4">
            {SERVICES.map((s) => (
              <section key={s.slug} id={s.slug} className="glass rounded-3xl p-7">
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                <ul className="mt-5 space-y-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 text-sm text-muted-foreground">
                      <span aria-hidden="true" className="text-accent">
                        →
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="proof" className="mt-16">
          <h2 id="proof" className="text-2xl font-semibold sm:text-3xl">
            Proof of work &amp; Specialized Hire Pages
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Every engagement is documented. Read the{" "}
            <Link to="/work" className="text-accent hover:underline">
              client case studies
            </Link>{" "}
            for delivered platforms and mobile apps, the{" "}
            <Link to="/projects" className="text-accent hover:underline">
              personal projects
            </Link>{" "}
            for agent and AI-system architecture, or the{" "}
            <Link to="/research" className="text-accent hover:underline">
              research notes
            </Link>{" "}
            for the thinking behind them.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/hire/ai-automation-developer-india"
              className="glass glass-hover rounded-xl p-4 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              → Hire AI Automation Developer (India)
            </Link>
            <Link
              to="/hire/it-freelancer-india"
              className="glass glass-hover rounded-xl p-4 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              → Hire Full-Stack IT Freelancer (India)
            </Link>
          </div>
        </section>

        <FaqList faqs={SERVICE_FAQS} id="services-faq" />
      </article>
    </PageShell>
  );
}
