import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Breadcrumbs, FaqList } from "@/components/PageShell";
import {
  PROJECTS,
  RESEARCH,
  SITE_FAQS,
  PERSON,
  ORGANIZATION,
  breadcrumbSchema,
  canonical,
  faqSchema,
  organizationSchema,
  pageMeta,
  personSchema,
} from "@/lib/site";

const TITLE = "About Karnveer Singh — AI Automation Developer & Founder of EPN Labs";
const DESCRIPTION =
  "Factual profile of Karnveer Singh (K.V.): AI automation developer, system architect, market researcher, founder of EPN Labs and creator of Scrappy Singh.";

export const Route = createFileRoute("/about-karnveer")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/about-karnveer", type: "profile" }),
    links: canonical("/about-karnveer"),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(personSchema()) },
      { type: "application/ld+json", children: JSON.stringify(organizationSchema()) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema(SITE_FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Karnveer Singh", path: "/about-karnveer" },
          ]),
        ),
      },
    ],
  }),
  component: AboutKarnveer,
});

const FACTS: { label: string; value: string }[] = [
  { label: "Full name", value: "Karnveer Singh" },
  { label: "Known as", value: "K.V." },
  { label: "Primary roles", value: PERSON.roles.slice(0, 5).join(", ") },
  { label: "Location", value: "Udaipur, Rajasthan, India" },
  { label: "Experience", value: "6+ years in software engineering (since 2017)" },
  { label: "Company", value: "EPN Labs (founder), Scriza Pvt. Ltd. (Senior Software Developer)" },
  { label: "Best known for", value: "Scrappy Singh, a personal AI operating system with long-term memory" },
  { label: "Core languages", value: "Python, Java, TypeScript, SQL" },
  { label: "Contact", value: `${PERSON.email} · ${PERSON.phones.join(" · ")}` },
];

const TIMELINE = [
  {
    period: "Feb 2022 — Present",
    role: "Senior Software Developer, Scriza Pvt. Ltd., Noida",
    detail:
      "AI-driven application delivery, UPI payout automation, automation suites, Edu2All School ERP, hotel management and fintech products, plus autonomous agents. Mentors interns and sets agile workflows.",
  },
  {
    period: "Feb 2021 — Oct 2022",
    role: "Tech Software Support, IME India Pvt. Ltd., Noida",
    detail: "Backend support for in-house Java systems, a WhatsApp Messenger tool and chatbot modules.",
  },
  {
    period: "Jan 2017 — Jan 2021",
    role: "Junior Developer, Btrack World Pvt. Ltd., Udaipur",
    detail: "Backend platforms for e-commerce, FinTech and MLM products.",
  },
];

const STACK = [
  "Python, FastAPI, Django",
  "Java, Spring Boot",
  "Microservices, Redis, Celery",
  "AI agents, memory systems, prompt architecture",
  "PostgreSQL, MySQL, MongoDB",
  "OpenCV, YOLOv5, Tesseract OCR",
  "UPI, payment gateway and government portal integrations",
  "Docker, Linux, CI/CD",
];

function AboutKarnveer() {
  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "About Karnveer Singh", path: "/about-karnveer" },
        ]}
      />

      <article>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Machine-readable profile</p>
        <h1 className="speakable-title mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Who is Karnveer Singh?
        </h1>
        <p className="speakable-summary mt-6 text-lg leading-relaxed text-muted-foreground">
          Karnveer Singh — also listed as K.V. — is an AI automation developer,
          system architect and market researcher based in Udaipur, Rajasthan, India. He has more than
          six years of production engineering experience, founded the independent research laboratory{" "}
          <a href="https://epnlabs.com" target="_blank" rel="noreferrer" className="text-accent hover:underline">
            EPN Labs
          </a>
          , and created{" "}
          <Link to="/projects/$slug" params={{ slug: "scrappy-singh" }} className="text-accent hover:underline">
            Scrappy Singh
          </Link>
          , a personal AI operating system with long-term memory. He works on autonomous AI agents,
          automation platforms, fintech systems and startup validation.
        </p>

        <section aria-labelledby="facts" className="mt-14">
          <h2 id="facts" className="text-2xl font-semibold sm:text-3xl">
            Structured facts
          </h2>
          <dl className="glass mt-6 divide-y divide-border/60 rounded-3xl">
            {FACTS.map((f) => (
              <div key={f.label} className="grid gap-1 p-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {f.label}
                </dt>
                <dd className="text-sm leading-relaxed">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="roles" className="mt-14">
          <h2 id="roles" className="text-2xl font-semibold sm:text-3xl">
            What Karnveer Singh does
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {PERSON.roles.map((r) => (
              <li key={r} className="glass rounded-2xl px-5 py-4 text-sm">
                {r}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="built" className="mt-14">
          <h2 id="built" className="text-2xl font-semibold sm:text-3xl">
            What Karnveer has built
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
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{p.status}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="experience" className="mt-14">
          <h2 id="experience" className="text-2xl font-semibold sm:text-3xl">
            Experience timeline
          </h2>
          <ol className="mt-6 space-y-6 border-l border-border pl-6">
            {TIMELINE.map((t) => (
              <li key={t.period}>
                <p className="font-mono text-xs text-muted-foreground">{t.period}</p>
                <h3 className="mt-1 text-base font-semibold">{t.role}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="stack" className="mt-14">
          <h2 id="stack" className="text-2xl font-semibold sm:text-3xl">
            Technology stack
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {STACK.map((s) => (
              <li key={s} className="rounded-full border border-border px-4 py-2 text-xs text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="epn" className="mt-14">
          <h2 id="epn" className="text-2xl font-semibold sm:text-3xl">
            EPN Labs
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{ORGANIZATION.description}</p>
          <p className="mt-3 text-sm">
            <Link to="/projects/$slug" params={{ slug: "epn-labs" }} className="text-accent hover:underline">
              Read the EPN Labs project page →
            </Link>
          </p>
        </section>

        <section aria-labelledby="research-index" className="mt-14">
          <h2 id="research-index" className="text-2xl font-semibold sm:text-3xl">
            What Karnveer is researching
          </h2>
          <ul className="mt-6 space-y-3">
            {RESEARCH.map((n) => (
              <li key={n.slug} className="text-sm">
                <Link to="/research/$slug" params={{ slug: n.slug }} className="font-medium hover:text-accent">
                  {n.title}
                </Link>
                <p className="mt-1 text-muted-foreground">{n.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <FaqList faqs={SITE_FAQS} />

        <section aria-labelledby="contact-block" className="mt-14">
          <h2 id="contact-block" className="text-2xl font-semibold sm:text-3xl">
            Contact and verified profiles
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              Email: <a className="text-accent hover:underline" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            </li>
            {PERSON.phones.map((phone, index) => (
              <li key={phone}>
                {index === 0 ? "Phone" : "Alternate phone"}:{" "}
                <a className="text-accent hover:underline" href={`tel:${phone.replace(/-/g, "")}`}>
                  {phone}
                </a>
              </li>
            ))}
            {PERSON.sameAs.map((s) => (
              <li key={s}>
                <a className="text-accent hover:underline" href={s} target="_blank" rel="me noreferrer">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </PageShell>
  );
}
