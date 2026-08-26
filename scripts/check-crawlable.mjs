#!/usr/bin/env node
/**
 * Build gate: fails if the public SEO surfaces (/karnveer, /services and the
 * other indexable routes below) stop being publicly crawlable.
 *
 * Checks, per route:
 *  1. robots.txt does not disallow the path for `*` or Googlebot
 *  2. the route file exists and declares a self-referencing absolute canonical
 *  3. og:url self-references the same path (via pageMeta({ path }))
 *  4. no `robots: noindex` meta and no redirect away from the route
 *  5. the path is present in the sitemap route
 *
 * Plus global checks: absolute https SITE_URL, robots.txt Sitemap directive,
 * no sitewide noindex in __root.tsx.
 *
 * Optional live check: set CHECK_CRAWLABLE_URL=http://localhost:8080 to also
 * fetch each route and assert 200 + canonical tag in the served HTML.
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const errors = [];
const fail = (msg) => errors.push(msg);

const read = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : null);

/** Routes that must stay publicly crawlable. */
const ROUTES = [
  { path: "/karnveer", file: "src/routes/karnveer.tsx" },
  { path: "/services", file: "src/routes/services.tsx" },
  { path: "/", file: "src/routes/index.tsx" },
  { path: "/about-karnveer", file: "src/routes/about-karnveer.tsx" },
  { path: "/projects", file: "src/routes/projects.index.tsx" },
  { path: "/work", file: "src/routes/work.index.tsx" },
  { path: "/research", file: "src/routes/research.index.tsx" },
];

/* ------------------------------- site.ts ---------------------------------- */

const site = read("src/lib/site.ts");
if (!site) fail("src/lib/site.ts is missing — canonical helpers cannot be verified.");

const siteUrlMatch = site?.match(/export const SITE_URL\s*=\s*["'`]([^"'`]+)["'`]/);
const SITE_URL = siteUrlMatch?.[1];
if (!SITE_URL) fail("SITE_URL is not exported from src/lib/site.ts.");
else if (!/^https:\/\/[^/]+$/.test(SITE_URL))
  fail(`SITE_URL must be an absolute https origin with no trailing slash (got "${SITE_URL}").`);

if (site && !/export const canonical\s*=\s*\(path: string\)[\s\S]*?\$\{SITE_URL\}\$\{path\}/.test(site))
  fail("canonical() in src/lib/site.ts must emit an absolute `${SITE_URL}${path}` href.");

if (site && !/property: "og:url", content: `\$\{SITE_URL\}\$\{path\}`/.test(site))
  fail("pageMeta() in src/lib/site.ts must emit a self-referencing absolute og:url.");

/* ------------------------------ robots.txt --------------------------------- */

const robots = read("public/robots.txt");
if (!robots) {
  fail("public/robots.txt is missing — crawlers get no explicit allowance.");
} else {
  if (!/^Sitemap:\s*https:\/\/\S+\/sitemap\.xml\s*$/m.test(robots))
    fail("public/robots.txt has no absolute `Sitemap: https://.../sitemap.xml` directive.");

  // Parse into user-agent groups.
  const groups = [];
  let current = null;
  for (const raw of robots.split("\n")) {
    const line = raw.replace(/#.*$/, "").trim();
    if (!line) continue;
    const [k, ...rest] = line.split(":");
    const key = k.trim().toLowerCase();
    const value = rest.join(":").trim();
    if (key === "user-agent") {
      if (!current || current.rules.length) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
    } else if ((key === "disallow" || key === "allow") && current) {
      current.rules.push({ type: key, value });
    }
  }

  const blocks = (agent, path) => {
    const group =
      groups.find((g) => g.agents.includes(agent)) ?? groups.find((g) => g.agents.includes("*"));
    if (!group) return false;
    let verdict = null;
    let len = -1;
    for (const rule of group.rules) {
      if (!rule.value) continue; // empty Disallow = allow all
      if (path.startsWith(rule.value) && rule.value.length > len) {
        len = rule.value.length;
        verdict = rule.type;
      }
    }
    return verdict === "disallow";
  };

  for (const { path } of ROUTES) {
    for (const agent of ["*", "googlebot"]) {
      if (blocks(agent, path))
        fail(`robots.txt blocks ${path} for user-agent "${agent}" — it must stay crawlable.`);
    }
  }
}

/* -------------------------------- routes ----------------------------------- */

const rootRoute = read("src/routes/__root.tsx") ?? "";
if (/name:\s*["']robots["'][^}]*noindex/i.test(rootRoute))
  fail("src/routes/__root.tsx sets a sitewide robots noindex — this deindexes the whole site.");

const sitemap = read("src/routes/sitemap[.]xml.ts");
if (!sitemap) fail("src/routes/sitemap[.]xml.ts is missing.");

for (const { path, file } of ROUTES) {
  const src = read(file);
  if (!src) {
    fail(`${file} is missing — ${path} would 404.`);
    continue;
  }

  const canonicalCall = new RegExp(`canonical\\(\\s*["']${path}["']\\s*\\)`);
  const rawCanonical = new RegExp(`rel:\\s*["']canonical["'][\\s\\S]{0,120}?\\$\\{SITE_URL\\}${path}["'\`]`);
  if (!canonicalCall.test(src) && !rawCanonical.test(src))
    fail(`${file} has no self-referencing canonical for ${path}.`);

  const pageMetaPath = new RegExp(`path:\\s*["']${path}["']`);
  const rawOgUrl = new RegExp(`property:\\s*["']og:url["'][\\s\\S]{0,120}?\\$\\{SITE_URL\\}${path}["'\`]`);
  if (!pageMetaPath.test(src) && !rawOgUrl.test(src))
    fail(`${file} has no self-referencing og:url for ${path}.`);

  if (/name:\s*["']robots["'][^}]*noindex/i.test(src))
    fail(`${file} sets robots noindex on ${path} — it must stay indexable.`);

  if (/beforeLoad[\s\S]{0,400}?throw\s+redirect\(/.test(src))
    fail(`${file} redirects away from ${path} before load — crawlers never reach the content.`);

  if (sitemap && !new RegExp(`path:\\s*["']${path}["']`).test(sitemap) && path !== "/")
    fail(`${path} is missing from src/routes/sitemap[.]xml.ts.`);
}

/* ------------------------------ live check --------------------------------- */

const base = process.env.CHECK_CRAWLABLE_URL;
if (base) {
  for (const { path } of ROUTES) {
    try {
      const res = await fetch(new URL(path, base), { redirect: "manual" });
      if (res.status !== 200) {
        fail(`GET ${path} returned ${res.status} (expected 200).`);
        continue;
      }
      const html = await res.text();
      if (!html.includes(`rel="canonical" href="${SITE_URL}${path}"`) && !html.includes(`${SITE_URL}${path}"`))
        fail(`GET ${path} served HTML without an absolute canonical for ${path}.`);
      if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html))
        fail(`GET ${path} served a robots noindex meta tag.`);
    } catch (err) {
      fail(`GET ${path} failed: ${err.message}`);
    }
  }
}

/* -------------------------------- report ----------------------------------- */

if (errors.length) {
  console.error("\n✗ Crawlability check failed:\n");
  for (const e of errors) console.error(`  • ${e}`);
  console.error("");
  process.exit(1);
}

console.log(
  `✓ Crawlability check passed for ${ROUTES.length} routes (canonical, og:url, robots.txt, sitemap).`,
);
