import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Toaster } from "sonner";

import { BootScreen } from "@/components/BootScreen";
import { CursorGlow } from "@/components/CursorGlow";
import { LazySection } from "@/components/LazySection";
import { Hero, Nav } from "@/components/Hero";
import {
  SITE_FAQS,
  breadcrumbSchema,
  canonical,
  faqSchema,
  organizationSchema,
  professionalServiceSchema,
  pageMeta,
  personSchema,
  websiteSchema,
} from "@/lib/site";

// Below-the-fold sections load as separate chunks, only as they approach the viewport.
const About = lazy(() => import("@/components/AboutExpertise").then((m) => ({ default: m.About })));
const Expertise = lazy(() =>
  import("@/components/AboutExpertise").then((m) => ({ default: m.Expertise })),
);
const Projects = lazy(() =>
  import("@/components/ProjectsLab").then((m) => ({ default: m.Projects })),
);
const StartupLab = lazy(() =>
  import("@/components/ProjectsLab").then((m) => ({ default: m.StartupLab })),
);
const Resume = lazy(() =>
  import("@/components/ResumeTestimonials").then((m) => ({ default: m.Resume })),
);
const Testimonials = lazy(() =>
  import("@/components/ResumeTestimonials").then((m) => ({ default: m.Testimonials })),
);
const ClientWork = lazy(() =>
  import("@/components/ClientWork").then((m) => ({ default: m.ClientWork })),
);
const Contact = lazy(() => import("@/components/Contact").then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import("@/components/Contact").then((m) => ({ default: m.Footer })));

const KnowledgeBase = lazy(() =>
  import("@/components/KnowledgeBase").then((m) => ({ default: m.KnowledgeBase })),
);
const ScrappyTerminal = lazy(() =>
  import("@/components/ScrappyTerminal").then((m) => ({ default: m.ScrappyTerminal })),
);

const TITLE = "Karnveer Singh — AI Automation Partner for Agencies";
const DESCRIPTION =
  "Independent AI automation developer for agencies, startups and growing teams worldwide. Workflow audits, AI agents, CRM and browser automation, backend systems, and white-label delivery.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/", type: "profile" }),
    links: canonical("/"),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(personSchema()) },
      { type: "application/ld+json", children: JSON.stringify(organizationSchema()) },
      { type: "application/ld+json", children: JSON.stringify(professionalServiceSchema()) },
      { type: "application/ld+json", children: JSON.stringify(websiteSchema()) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema(SITE_FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }])),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [booted, setBooted] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [terminal, setTerminal] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    document.body.style.overflow = booted ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [booted]);

  const onGlyphClick = useCallback(() => {
    setClicks((c) => {
      const next = c + 1;
      if (next >= 5) {
        setTerminal(true);
        return 0;
      }
      return next;
    });
  }, []);

  return (
    <>
      <CursorGlow />
      {!booted ? <BootScreen onDone={() => setBooted(true)} /> : null}

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <Nav onGlyphClick={onGlyphClick} />

        <Hero />
        <LazySection>
          <About />
        </LazySection>
        <LazySection minHeight={720}>
          <Projects />
        </LazySection>
        <LazySection minHeight={640}>
          <Resume />
        </LazySection>
        <LazySection>
          <Expertise />
        </LazySection>
        <LazySection minHeight={640}>
          <ClientWork />
        </LazySection>
        <LazySection>
          <StartupLab />
        </LazySection>

        <LazySection minHeight={420}>
          <Testimonials />
        </LazySection>
        <LazySection minHeight={640}>
          <KnowledgeBase />
        </LazySection>
        <LazySection minHeight={560}>
          <Contact />
          <Footer />
        </LazySection>
      </motion.main>

      {terminal ? (
        <Suspense fallback={null}>
          <ScrappyTerminal open={terminal} onClose={() => setTerminal(false)} />
        </Suspense>
      ) : null}
      <Toaster theme="dark" position="bottom-right" />
    </>
  );
}
