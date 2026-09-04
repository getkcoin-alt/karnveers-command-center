import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { CASE_STUDIES, PROJECTS, RESEARCH, SITE_URL } from "@/lib/site";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/karnveer", changefreq: "monthly", priority: "0.9" },
          { path: "/about-karnveer", changefreq: "monthly", priority: "0.9" },
          { path: "/services", changefreq: "monthly", priority: "0.9" },
          { path: "/projects", changefreq: "monthly", priority: "0.9" },
          ...PROJECTS.map((p) => ({
            path: `/projects/${p.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/work", changefreq: "monthly", priority: "0.9" },
          ...CASE_STUDIES.map((c) => ({
            path: `/work/${c.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/research", changefreq: "weekly", priority: "0.8" },
          ...RESEARCH.map((n) => ({
            path: `/research/${n.slug}`,
            lastmod: n.updated ?? n.published,
            changefreq: "yearly" as const,
            priority: "0.7",
          })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${SITE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
