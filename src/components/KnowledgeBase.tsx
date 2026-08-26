import { Link } from "@tanstack/react-router";
import { Reveal, SectionHeading } from "./Reveal";
import { FaqList } from "./PageShell";
import { PROJECTS, RESEARCH, SITE_FAQS } from "@/lib/site";

/**
 * Answer-engine oriented section: plain-language answers to the questions
 * humans and AI assistants ask about Karnveer Singh, plus semantic internal
 * links into the project and research pages.
 */
export function KnowledgeBase() {
  return (
    <section id="knowledge" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-36">
      <SectionHeading
        eyebrow="08 — Index"
        title="Who is Karnveer Singh?"
        description="Karnveer Singh (K.V.) is an AI automation developer, system architect and market researcher in Udaipur, India — founder of EPN Labs and creator of Scrappy Singh, a personal AI operating system with long-term memory."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-3xl p-7">
            <h3 className="text-lg font-semibold">Project files</h3>
            <ul className="mt-4 space-y-3">
              {PROJECTS.map((p) => (
                <li key={p.slug} className="text-sm">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="font-medium hover:text-accent"
                  >
                    {p.title}
                  </Link>
                  <p className="mt-1 text-muted-foreground">{p.tagline}</p>
                </li>
              ))}
            </ul>
            <Link to="/projects" className="mt-5 inline-block text-sm text-accent hover:underline">
              All projects →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass h-full rounded-3xl p-7">
            <h3 className="text-lg font-semibold">Research notes</h3>
            <ul className="mt-4 space-y-3">
              {RESEARCH.map((n) => (
                <li key={n.slug} className="text-sm">
                  <Link
                    to="/research/$slug"
                    params={{ slug: n.slug }}
                    className="font-medium hover:text-accent"
                  >
                    {n.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/research" className="mt-5 inline-block text-sm text-accent hover:underline">
              All research notes →
            </Link>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <FaqList faqs={SITE_FAQS} id="faq" />
      </Reveal>

      <Reveal delay={0.16}>
        <p className="mt-10 text-sm text-muted-foreground">
          Looking for a factual, machine-readable profile?{" "}
          <Link to="/about-karnveer" className="text-accent hover:underline">
            Read the full profile of Karnveer Singh
          </Link>
          . Searching just{" "}
          <Link to="/karnveer" className="text-accent hover:underline">
            “Karnveer”
          </Link>
          ? That name means Karnveer Singh (K.V.). To work together, see{" "}
          <Link to="/services" className="text-accent hover:underline">
            services and how to hire him
          </Link>
          .
        </p>
      </Reveal>
    </section>
  );
}
