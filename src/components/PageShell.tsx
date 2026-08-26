import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { GLYPHS } from "./BootScreen";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about-karnveer" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Research", to: "/research" },
];

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {trail.map((t, i) => (
          <li key={t.path} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {i === trail.length - 1 ? (
              <span aria-current="page" className="text-accent">
                {t.name}
              </span>
            ) : (
              <Link to={t.path} className="transition-colors hover:text-foreground">
                {t.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh">
      <div className="absolute inset-0 grid-veil" aria-hidden="true" />
      <header className="relative z-10 flex justify-center px-4 pt-4">
        <nav
          aria-label="Primary"
          className="glass flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5"
        >
          <Link
            to="/"
            aria-label="Karnveer Singh — home"
            className="flex items-center gap-1.5 rounded-full px-2 py-1 text-lg"
          >
            {GLYPHS.map((g) => (
              <span key={g} aria-hidden="true">
                {g}
              </span>
            ))}
          </Link>
          <ul className="flex items-center gap-1">
            {NAV.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeProps={{ className: "text-foreground" }}
                  className="rounded-full px-3 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="relative z-10 mx-auto max-w-4xl px-5 pb-24 pt-16 sm:pt-24">{children}</main>
      <footer className="relative z-10 border-t border-border/60 px-5 py-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Karnveer Singh — Udaipur, Rajasthan, India</p>
          <ul className="flex flex-wrap gap-4">
            <li>
              <a href="https://github.com/getkcoin-alt" rel="me noreferrer" target="_blank" className="hover:text-foreground">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://x.com/karrnveer" rel="me noreferrer" target="_blank" className="hover:text-foreground">
                X
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/karnveer-singh-sonigara-3b0518286"
                rel="me noreferrer"
                target="_blank"
                className="hover:text-foreground"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://epnlabs.com" rel="noreferrer" target="_blank" className="hover:text-foreground">
                EPN Labs
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export function FaqList({ faqs, id = "faq" }: { faqs: { q: string; a: string }[]; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-16">
      <h2 id={`${id}-heading`} className="text-2xl font-semibold sm:text-3xl">
        Frequently asked questions
      </h2>
      <dl className="mt-6 space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="glass rounded-2xl p-6">
            <dt className="text-base font-semibold">{f.q}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
