import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, Breadcrumbs } from "@/components/PageShell";
import { PERSON, PROJECTS, RESEARCH, SITE_URL, canonical } from "@/lib/site";
import { scrollToSection } from "@/lib/scroll-to-section";

const TITLE = "Search — Karnveer Singh (K.V.)";
const DESCRIPTION =
  "Search everything by Karnveer Singh, also known as K.V. — projects, ventures and research notes on AI systems, autonomous agents and market research.";

type Entry = {
  title: string;
  description: string;
  path: string;
  hash?: string;
  kind: "Page" | "Section" | "Project" | "Research";
  keywords: string[];
};

const SECTIONS: Entry[] = [
  {
    title: "About Karnveer",
    description: "Origin story, operating principles and how the systems get built.",
    path: "/",
    hash: "about",
    kind: "Section",
    keywords: ["about", "bio", "story", "who is karnveer", ...PERSON.alternateName],
  },
  {
    title: "Expertise",
    description: "AI automation, agent architecture, market research and systems engineering.",
    path: "/",
    hash: "expertise",
    kind: "Section",
    keywords: ["expertise", "skills", "capabilities", "stack", ...PERSON.roles],
  },
  {
    title: "Research & Ventures",
    description: "Featured projects: Scrappy Singh, EPN Labs, AI Voice Companion, Trading Agent.",
    path: "/",
    hash: "projects",
    kind: "Section",
    keywords: ["projects", "ventures", "work", "portfolio", ...PROJECTS.map((p) => p.title)],
  },
  {
    title: "Startup Lab",
    description: "Experiments and in-progress builds from the lab.",
    path: "/",
    hash: "lab",
    kind: "Section",
    keywords: ["lab", "startup", "experiments"],
  },
  {
    title: "Client Work & Deployments",
    description:
      "Client platforms designed, built and marketed by Karnveer — MI Stones, Janvi Tour & Travels, Scriza and Sky Handlers, plus 100+ private sites.",
    path: "/",
    hash: "client-work",
    kind: "Section",
    keywords: [
      "client work",
      "portfolio",
      "websites",
      "web design",
      "seo",
      "aeo",
      "geo",
      "generative engine optimization",
      "mi stones",
      "themistones",
      "janvi tour",
      "scriza",
      "sky handlers",
      "skyhandlers",
      "jriza",
      "cortex automator",
      "autonomous automation agent",
      "headless browser automation",
      "kali sandbox agent",
      "captcha solving agent",
      "ev charging app",
      "ev bharat",
      "charging station finder",
      "flutter",

      "dumpertrack",
      "bumpermanager",
      "dumper truck",
      "fleet management",

      "marketing",

    ],
  },

  {
    title: "Resume & Timeline",
    description: "Professional timeline at Scriza, IME India and Btrack, plus a downloadable PDF.",
    path: "/",
    hash: "resume",
    kind: "Section",
    keywords: ["resume", "cv", "experience", "timeline", "scriza", "ime india", "btrack"],
  },
  {
    title: "Knowledge Base & FAQ",
    description: "Direct answers about Karnveer Singh, EPN Labs and Scrappy Singh.",
    path: "/",
    hash: "knowledge",
    kind: "Section",
    keywords: ["faq", "questions", "knowledge", "answers"],
  },
  {
    title: "Contact",
    description: "Email, phone and social channels to start a conversation.",
    path: "/",
    hash: "contact",
    kind: "Section",
    keywords: ["contact", "email", "hire", "phone", "reach out", "get in touch"],
  },
  {
    title: "Profile facts",
    description: "Name, aliases, location and experience in a machine-readable list.",
    path: "/about-karnveer",
    hash: "facts",
    kind: "Section",
    keywords: ["facts", "profile", "location", "udaipur", ...PERSON.alternateName],
  },
  {
    title: "Work experience",
    description: "Roles and dates across six-plus years of engineering.",
    path: "/about-karnveer",
    hash: "experience",
    kind: "Section",
    keywords: ["experience", "employment", "history", "jobs"],
  },
  {
    title: "Technology stack",
    description: "Languages, frameworks and infrastructure used day to day.",
    path: "/about-karnveer",
    hash: "stack",
    kind: "Section",
    keywords: ["stack", "tools", "technologies", "tech"],
  },
  {
    title: "EPN Labs",
    description: "The research laboratory founded by Karnveer Singh.",
    path: "/about-karnveer",
    hash: "epn",
    kind: "Section",
    keywords: ["epn labs", "lab", "organization", "founder"],
  },
];


const ENTRIES: Entry[] = [
  {
    title: "Karnveer Singh — Home",
    description: PERSON.description,
    path: "/",
    kind: "Page",
    keywords: [...PERSON.alternateName, "KV", "K V", ...PERSON.roles],
  },
  {
    title: "Karnveer — identity",
    description:
      "Karnveer means Karnveer Singh (K.V.) — aliases, verified profiles and what he is known for.",
    path: "/karnveer",
    kind: "Page",
    keywords: ["karnveer", "kv", "k v", "k.v.", "identity", "who is karnveer", "sonigara", "alias"],
  },
  {
    title: "Services — hire Karnveer Singh",
    description:
      "AI agent development, AI automation, AEO/GEO optimization, startup validation and full-stack delivery.",
    path: "/services",
    kind: "Page",
    keywords: [
      "services",
      "hire",
      "hire ai agent developer",
      "ai agent developer",
      "ai automation developer",
      "aeo specialist",
      "answer engine optimization",
      "generative engine optimization services",
      "startup validation",
      "consulting",
      "freelance",
    ],
  },
  {
    title: "About Karnveer Singh",
    description:
      "Factual profile of Karnveer Singh (K.V.): roles, timeline, location and technology stack.",
    path: "/about-karnveer",
    kind: "Page",
    keywords: [...PERSON.alternateName, "KV", "K V", "about", "biography", "profile"],
  },
  ...SECTIONS,
  ...PROJECTS.map<Entry>((p) => ({
    title: p.title,
    description: p.tagline,
    path: `/projects/${p.slug}`,
    kind: "Project",
    keywords: [p.category, p.status, ...p.technologies],
  })),
  ...RESEARCH.map<Entry>((n) => ({
    title: n.title,
    description: n.summary,
    path: `/research/${n.slug}`,
    kind: "Research",
    keywords: ["research", "notes"],
  })),
];

const search = (q: string) => {
  const term = q.trim().toLowerCase();
  if (!term) return ENTRIES;
  const words = term.split(/\s+/);
  return ENTRIES.filter((e) => {
    const haystack = [e.title, e.description, e.kind, ...e.keywords].join(" ").toLowerCase();
    return words.every((w) => haystack.includes(w));
  });
};

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s.q === "string" ? s.q : "" }),
  head: ({ match }) => {
    const q = (match.search as { q?: string })?.q ?? "";
    return {
      meta: [
        { title: q ? `Search: ${q} — Karnveer Singh` : TITLE },
        { name: "description", content: DESCRIPTION },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${SITE_URL}/search` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: canonical("/search"),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SearchResultsPage",
            name: TITLE,
            url: `${SITE_URL}/search`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#karnveer-singh` },
          }),
        },
      ],
    };
  },
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [value, setValue] = useState(q);
  const results = search(q);

  return (
    <PageShell>
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Search", path: "/search" },
        ]}
      />
      <h1 className="text-4xl font-semibold sm:text-5xl">Search this site</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        Everything published by Karnveer Singh — also known as K.V. — across
        projects, ventures and research notes.
      </p>

      <form
        role="search"
        className="mt-8 flex gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          navigate({ search: { q: value } });
        }}
      >
        <label htmlFor="site-search" className="sr-only">
          Search karnveer.com
        </label>
        <input
          id="site-search"
          name="q"
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Try “Scrappy Singh”, “EPN Labs”, “AI memory”…"
          className="glass w-full rounded-2xl border border-border/40 bg-transparent px-5 py-3 text-base outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="glass glass-hover rounded-2xl px-6 py-3 text-sm font-medium text-accent"
        >
          Search
        </button>
      </form>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
        {results.length} result{results.length === 1 ? "" : "s"}
        {q ? ` for “${q}”` : ""}
      </p>

      <ul className="mt-6 space-y-4">
        {results.map((r) => (
          <li key={`${r.path}#${r.hash ?? ""}`}>
            <article className="glass glass-hover rounded-3xl p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                {r.kind}
              </span>
              <h2 className="mt-2 text-xl font-semibold">
                <ResultLink entry={r} />
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
              {r.hash && (
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-accent/70">
                  {r.path}#{r.hash}
                </p>
              )}
            </article>
          </li>
        ))}
      </ul>


      {results.length === 0 && (
        <p className="mt-6 text-sm text-muted-foreground">
          Nothing matched. Browse{" "}
          <Link to="/projects" className="text-accent hover:underline">
            projects
          </Link>{" "}
          or{" "}
          <Link to="/research" className="text-accent hover:underline">
            research notes
          </Link>
          .
        </p>
      )}
    </PageShell>
  );
}

function ResultLink({ entry }: { entry: Entry }) {
  const router = useRouter();

  if (!entry.hash) {
    return (
      <Link to={entry.path} className="hover:text-accent">
        {entry.title}
      </Link>
    );
  }

  const href = `${entry.path}#${entry.hash}`;

  return (
    <a
      href={href}
      className="hover:text-accent"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        void router.navigate({ to: entry.path }).then(() => {
          scrollToSection(entry.hash!);
        });
      }}
    >
      {entry.title}
    </a>
  );
}
