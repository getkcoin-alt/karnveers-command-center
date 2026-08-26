#!/usr/bin/env node
/**
 * Build gate: sitemap.xml must exactly match the site's real routes.
 *
 * Fails the build when:
 *  1. an indexable route is MISSING from the sitemap
 *  2. the sitemap lists an EXTRA url that is not a real route (or is noindex /
 *     a machine-readable endpoint that must not be in a sitemap)
 *  3. a <lastmod> is wrong: research notes must use their own published date,
 *     every other entry must omit <lastmod> (no build-time / today fallbacks)
 *  4. a <loc> is relative, duplicated, or not under SITE_URL
 *
 * Route truth comes from the generated route tree (src/routeTree.gen.ts) plus
 * the content collections in src/lib/site.ts that feed the $slug routes.
 *
 * Sitemap truth: the live sitemap when CHECK_SITEMAP_URL is set (e.g.
 * http://localhost:8080), otherwise the entries declared in the sitemap route.
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const errors = [];
const fail = (m) => errors.push(m);
const read = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : null);

/* Routes that exist but must NOT appear in the sitemap. */
const EXCLUDED = new Set(["/search", "/sitemap.xml", "/llms.txt", "/karnveer.json", "/resume.pdf"]);

/* Dynamic route -> collection in src/lib/site.ts that provides its slugs. */
const DYNAMIC = {
  "/projects/$slug": "PROJECTS",
  "/work/$slug": "CASE_STUDIES",
  "/research/$slug": "RESEARCH",
};

/* ----------------------------- site.ts data ------------------------------- */

const site = read("src/lib/site.ts");
if (!site) fail("src/lib/site.ts is missing — route slugs cannot be derived.");

const SITE_URL = site?.match(/export const SITE_URL\s*=\s*["'`]([^"'`]+)["'`]/)?.[1];
if (!SITE_URL) fail("SITE_URL is not exported from src/lib/site.ts.");

/** Returns the source text of `export const NAME ... = [ ... ];` */
function collectionSource(name) {
  if (!site) return "";
  const start = site.indexOf(`export const ${name}`);
  if (start === -1) {
    fail(`src/lib/site.ts does not export ${name} — cannot derive its routes.`);
    return "";
  }
  const open = site.indexOf("[", start);
  const end = site.indexOf("\n];", open);
  return end === -1 ? site.slice(open) : site.slice(open, end);
}

function slugsOf(name) {
  const src = collectionSource(name);
  return [...src.matchAll(/^\s{2}\s*slug:\s*["'`]([^"'`]+)["'`]/gm)].map((m) => m[1]);
}

/** slug -> published date, for the research collection. */
function publishedDates(name) {
  const src = collectionSource(name);
  const map = new Map();
  let slug = null;
  for (const line of src.split("\n")) {
    const s = line.match(/^\s{2}\s*slug:\s*["'`]([^"'`]+)["'`]/);
    if (s) slug = s[1];
    const p = line.match(/^\s*published:\s*["'`]([^"'`]+)["'`]/);
    if (p && slug) map.set(slug, p[1]);
  }
  return map;
}

const RESEARCH_DATES = publishedDates("RESEARCH");

/* --------------------------- expected routes ------------------------------ */

const tree = read("src/routeTree.gen.ts");
if (!tree) fail("src/routeTree.gen.ts is missing — run the dev server or build once.");

const treeBlock = tree?.match(/export interface FileRoutesByTo \{([\s\S]*?)\n\}/)?.[1] ?? "";
const declared = [...treeBlock.matchAll(/^\s*'([^']+)':/gm)].map((m) => m[1]);
if (!declared.length) fail("Could not read any routes from src/routeTree.gen.ts.");

/** path -> expected lastmod (undefined = must have no lastmod) */
const expected = new Map();

for (const route of declared) {
  if (EXCLUDED.has(route)) continue;
  const collection = DYNAMIC[route];
  if (collection) {
    for (const slug of slugsOf(collection)) {
      const path = route.replace("$slug", slug);
      expected.set(path, collection === "RESEARCH" ? RESEARCH_DATES.get(slug) : undefined);
    }
    continue;
  }
  if (route.includes("$")) {
    fail(`Route ${route} has a dynamic segment with no slug source in scripts/check-sitemap.mjs.`);
    continue;
  }
  expected.set(route, undefined);
}

/* ---------------------------- actual sitemap ------------------------------ */

const base = process.env.CHECK_SITEMAP_URL;
let xml = null;

if (base) {
  try {
    const res = await fetch(new URL("/sitemap.xml", base));
    if (res.status !== 200) fail(`GET /sitemap.xml returned ${res.status} (expected 200).`);
    else xml = await res.text();
  } catch (err) {
    fail(`GET /sitemap.xml failed: ${err.message}`);
  }
}

/** [{ path, lastmod }] */
let actual = [];

if (xml) {
  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  if (!urlBlocks.length) fail("Served sitemap.xml contains no <url> entries.");
  for (const block of urlBlocks) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim();
    if (!loc) {
      fail("A sitemap <url> entry has no <loc>.");
      continue;
    }
    if (!/^https:\/\//.test(loc)) {
      fail(`Sitemap <loc> "${loc}" is not an absolute https URL.`);
      continue;
    }
    if (SITE_URL && !loc.startsWith(`${SITE_URL}/`) && loc !== SITE_URL) {
      fail(`Sitemap <loc> "${loc}" is not under SITE_URL (${SITE_URL}).`);
      continue;
    }
    actual.push({ path: loc.slice(SITE_URL.length) || "/", lastmod });
  }
} else {
  // Static analysis of the sitemap route source.
  const sitemapSrc = read("src/routes/sitemap[.]xml.ts");
  if (!sitemapSrc) {
    fail("src/routes/sitemap[.]xml.ts is missing.");
  } else {
    if (!sitemapSrc.includes("${SITE_URL}${e.path}"))
      fail("sitemap route must emit absolute `${SITE_URL}${path}` <loc> values.");

    for (const m of sitemapSrc.matchAll(/\{\s*path:\s*["'`]([^"'`]+)["'`]([^}]*)\}/g)) {
      if (m[1].includes("${")) continue; // template path from a .map() spread
      const rest = m[2];
      const lastmod = /lastmod:/.test(rest) ? "<dynamic>" : undefined;
      actual.push({ path: m[1], lastmod });
    }

    for (const [route, collection] of Object.entries(DYNAMIC)) {
      const prefix = route.replace("/$slug", "");
      const spread = new RegExp(`\\.\\.\\.${collection}\\.map\\(([\\s\\S]{0,400}?)\\)\\,`);
      const hit = sitemapSrc.match(spread);
      if (!hit) {
        fail(`sitemap route does not spread ${collection} entries for ${prefix}/*.`);
        continue;
      }
      const body = hit[1];
      if (!body.includes(`${prefix}/$`))
        fail(`sitemap route's ${collection} entries do not emit ${prefix}/<slug> paths.`);
      const usesPublished = /lastmod:\s*\w+\.published/.test(body);
      for (const slug of slugsOf(collection)) {
        actual.push({
          path: `${prefix}/${slug}`,
          lastmod: usesPublished ? RESEARCH_DATES.get(slug) ?? "<dynamic>" : undefined,
        });
      }
    }
  }
}

/* ------------------------------- compare ---------------------------------- */

const seen = new Set();
for (const { path } of actual) {
  if (seen.has(path)) fail(`Sitemap lists ${path} more than once.`);
  seen.add(path);
}

for (const path of expected.keys()) {
  if (!seen.has(path)) fail(`Route ${path} exists but is MISSING from sitemap.xml.`);
}

for (const { path, lastmod } of actual) {
  if (EXCLUDED.has(path)) {
    fail(`Sitemap lists ${path}, which must not be in the sitemap (noindex or non-page endpoint).`);
    continue;
  }
  if (!expected.has(path)) {
    fail(`Sitemap lists ${path}, which is not a real route (EXTRA entry — would 404).`);
    continue;
  }

  const want = expected.get(path);
  if (want === undefined) {
    if (lastmod)
      fail(
        `Sitemap sets <lastmod> "${lastmod}" on ${path}, but there is no page-specific timestamp for it — omit <lastmod>.`,
      );
    continue;
  }
  if (!lastmod) {
    fail(`Sitemap is missing <lastmod> ${want} on ${path}.`);
    continue;
  }
  if (!/^\d{4}-\d{2}-\d{2}(T[\d:.+Z-]+)?$/.test(lastmod)) {
    fail(`Sitemap <lastmod> "${lastmod}" on ${path} is not a valid W3C date.`);
    continue;
  }
  if (lastmod.slice(0, 10) !== want.slice(0, 10))
    fail(`Sitemap <lastmod> on ${path} is ${lastmod} but the content date is ${want}.`);
}

/* -------------------------------- report ---------------------------------- */

if (errors.length) {
  console.error("\n✗ Sitemap check failed:\n");
  for (const e of errors) console.error(`  • ${e}`);
  console.error("");
  process.exit(1);
}

console.log(
  `✓ Sitemap check passed: ${actual.length} urls match ${expected.size} routes${base ? " (live)" : ""}, lastmod values verified.`,
);
