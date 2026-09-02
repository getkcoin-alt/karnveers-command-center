import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "@tanstack/react-router";
import { GLYPHS } from "./BootScreen";
import { MagneticButton } from "./MagneticButton";
import { ParticleField } from "./ParticleField";
import { scrollToSection } from "@/lib/scroll-to-section";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#lab" },
  { label: "Deployments", href: "#client-work" },
  { label: "Resume", href: "#resume" },
  { label: "Expertise", href: "#expertise" },
  { label: "FAQ", href: "#knowledge" },
  { label: "Contact", href: "#contact" },
];

const ROLES = [
  "AI Automation Delivery Partner",
  "Autonomous Agent Engineer",
  "White-label Technical Partner",
  "Workflow & Backend Architect",
  "Product Engineer",
];

export function Nav({ onGlyphClick }: { onGlyphClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) window.history.replaceState(null, "", window.location.pathname);
      return;
    }
    scrollToSection(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="w-full max-w-5xl">
        <nav
          aria-label="Primary"
          className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-full px-3 py-2.5 transition-all duration-500 sm:px-4 ${
            scrolled || open ? "glass shadow-[var(--shadow-elevated)]" : "border border-transparent"
          }`}
        >
          <button
            onClick={onGlyphClick}
            aria-label="Karnveer Singh — hidden interface"
            className="flex shrink-0 items-center gap-1.5 rounded-full px-1 py-1 text-lg transition-transform duration-300 hover:scale-110 sm:px-2"
            style={{ filter: "drop-shadow(0 0 12px oklch(0.7 0.17 240 / 60%))" }}
          >
            {GLYPHS.map((g) => (
              <span key={g}>{g}</span>
            ))}
          </button>

          <ul className="hidden min-w-0 items-center justify-end gap-0.5 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.href);
                  }}
                  className="whitespace-nowrap rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="lg:hidden" aria-hidden="true" />

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go("#contact");
              }}
              className="hidden shrink-0 rounded-full border border-border px-4 py-2 text-xs font-medium tracking-wide text-foreground transition-colors hover:border-accent/60 hover:text-accent sm:block"
            >
              Let&apos;s Build
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="primary-mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent/60 hover:text-accent lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-px w-4 bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="primary-mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass mt-2 rounded-3xl p-3 shadow-[var(--shadow-elevated)] lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-1">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        go(l.href);
                      }}
                      className="block rounded-2xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-2 grid grid-cols-2 gap-1 border-t border-border/60 pt-2">
                <Link
                  to="/projects"
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  All projects
                </Link>
                <Link
                  to="/research"
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  Research notes
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-28">
      <div className="absolute inset-0 grid-veil" aria-hidden="true" />
      <ParticleField />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-50 blur-[120px]"
        style={{ background: "var(--gradient-aurora)" }}
      />
      <div className="animate-float-slow pointer-events-none absolute -left-10 top-1/4 hidden h-40 w-40 rotate-12 rounded-3xl border border-border/60 backdrop-blur-sm lg:block" />
      <div className="animate-float-slow pointer-events-none absolute -right-6 bottom-24 hidden h-28 w-28 rounded-full border border-accent/30 lg:block" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-xs uppercase tracking-[0.4em] text-accent"
        >
          Available for global freelance projects
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-5xl font-semibold leading-[0.95] sm:text-7xl md:text-8xl"
        >
          <span className="text-aurora">Karnveer Singh</span>
          <span className="mt-4 block text-base font-medium tracking-[0.18em] text-muted-foreground sm:text-lg md:text-xl">
            AI Automation Partner for Agencies &amp; Growing Teams
          </span>
        </motion.h1>

        <div className="mt-6 flex h-8 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={ROLES[i]}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45 }}
              className="text-lg text-muted-foreground sm:text-xl"
            >
              {ROLES[i]}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.9 }}
          className="mx-auto mt-6 max-w-xl text-balance text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          I turn repetitive operations into reliable AI workflows—lead routing, CRM updates,
          reporting, browser automation, internal tools and custom backend systems. Start with a
          focused workflow audit and a fixed first milestone.
        </motion.p>

        <motion.ul
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.68, duration: 0.8 }}
          className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground"
          aria-label="Engagement highlights"
        >
          {[
            "Worldwide delivery",
            "White-label friendly",
            "6+ years engineering",
            "Fixed first milestone",
          ].map((item) => (
            <li
              key={item}
              className="rounded-full border border-border/80 bg-background/40 px-3 py-2 backdrop-blur-sm"
            >
              {item}
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="#contact">Start with a Workflow Audit</MagneticButton>
          <MagneticButton href="#client-work" variant="ghost">
            See Delivered Systems
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
