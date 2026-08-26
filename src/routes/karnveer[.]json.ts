import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import {
  PROJECTS,
  SITE_URL,
  organizationSchema,
  personSchema,
  websiteSchema,
} from "@/lib/site";

export const Route = createFileRoute("/karnveer.json")({
  server: {
    handlers: {
      GET: async () => {
        const graph = {
          "@context": "https://schema.org",
          "@graph": [
            personSchema(),
            organizationSchema(),
            websiteSchema(),
            ...PROJECTS.map((p) => ({
              "@type": "CreativeWork",
              "@id": `${SITE_URL}/projects/${p.slug}#project`,
              name: p.title,
              url: `${SITE_URL}/projects/${p.slug}`,
              description: p.tagline,
              creator: { "@id": `${SITE_URL}/#karnveer-singh` },
            })),
          ],
        };

        return new Response(JSON.stringify(graph, null, 2), {
          headers: {
            "Content-Type": "application/ld+json; charset=utf-8",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
