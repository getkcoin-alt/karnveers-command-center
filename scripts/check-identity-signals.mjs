#!/usr/bin/env node
/**
 * Build gate: identity-signal consistency for /karnveer and /services.
 *
 * Live mode (server reachable — auto-detects http://localhost:8080, or set
 * CHECK_IDENTITY_URL): parses the served HTML and asserts, per page:
 *   - exactly one <link rel="canonical">, absolute and self-referencing
 *   - exactly one og:url, identical to the canonical
 *   - no robots noindex / nofollow meta
 *   - every JSON-LD block parses, carries @context + @type
 *   - every @id is an absolute https URL on the site origin
 *   - no duplicate @id across blocks on the same page (except pure references)
 *   - each block's `url` (when present) is absolute and on-site
 *   - the page's primary node self-references the canonical URL
 *   - identity references resolve to the canonical person/website/org @ids
 *     that the homepage actually defines
 *
 * Static mode (no server): regex checks on the route sources so the gate
 * still catches drift in CI without a running app.
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const errors = [];
const fail = (m) => errors.push(m);
const read = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : null);

const site = read("src/lib/site.ts") ?? "";
const SITE_URL = site.match(/export const SITE_URL\s*=\s*["'`]([^"'`]+)["'`]/)?.[1];
if (!SITE_URL) {
  console.error("✗ Identity-signal check failed: SITE_URL missing from src/lib/site.ts");
  process.exit(1);
}

/** Canonical entity ids the whole graph must point at. */
const ENTITY_IDS = {
  person: `${SITE_URL}/#karnveer-singh`,
  website: `${SITE_URL}/#website`,
  organization: `${SITE_URL}/#epn-labs`,
};

const PAGES = [
  { path: "/karnveer", file: "src/routes/karnveer.tsx", primary: "ProfilePage" },
  { path: "/services", file: "src/routes/services.tsx", primary: "ProfessionalService" },
];

/* --------------------------- static source checks -------------------------- */

for (const id of Object.values(ENTITY_IDS)) {
  const frag = id.replace(SITE_URL, "").replace("/#", "#");
  if (!site.includes(`\${SITE_URL}/${frag}`))
    fail(`src/lib/site.ts never defines the canonical entity id ${id}.`);
}

for (const { path, file, primary } of PAGES) {
  const src = read(file);
  if (!src) {
    fail(`${file} is missing.`);
    continue;
  }
  if (!src.includes(`"@type": "${primary}"`))
    fail(`${file} no longer emits its primary ${primary} JSON-LD node.`);
  if (!src.includes(`\${SITE_URL}${path}#${primary.toLowerCase()}`))
    fail(`${file} primary node must use a stable @id of ${SITE_URL}${path}#${primary.toLowerCase()}.`);
  if (!src.includes(`url: \`\${SITE_URL}${path}\``))
    fail(`${file} primary node must self-reference url ${SITE_URL}${path}.`);
  if (!src.includes(ENTITY_IDS.person.replace(SITE_URL, "${SITE_URL}")))
    fail(`${file} JSON-LD must link back to the person entity ${ENTITY_IDS.person}.`);
  if (/"nofollow"|noindex/i.test(src)) fail(`${file} contains a noindex/nofollow directive.`);
}

/* ------------------------------- live checks ------------------------------- */

const candidate = process.env.CHECK_IDENTITY_URL ?? process.env.CHECK_CRAWLABLE_URL ?? "http://localhost:8080";
const reachable = await fetch(candidate, { method: "GET" })
  .then((r) => r.ok)
  .catch(() => false);

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`, "i"))?.[1] ?? "";

if (reachable) {
  for (const { path, primary } of PAGES) {
    const label = `GET ${path}`;
    const res = await fetch(new URL(path, candidate), { redirect: "manual" });
    if (res.status !== 200) {
      fail(`${label} returned ${res.status} (expected 200).`);
      continue;
    }
    const html = await res.text();

    const canonicals = (html.match(/<link[^>]+rel="canonical"[^>]*>/gi) ?? []).map((t) => attr(t, "href"));
    if (canonicals.length !== 1)
      fail(`${label} has ${canonicals.length} canonical tags (expected exactly 1).`);
    if (canonicals[0] && canonicals[0] !== `${SITE_URL}${path}`)
      fail(`${label} canonical is "${canonicals[0]}" (expected ${SITE_URL}${path}).`);

    const ogUrls = (html.match(/<meta[^>]+property="og:url"[^>]*>/gi) ?? []).map((t) => attr(t, "content"));
    if (ogUrls.length !== 1) fail(`${label} has ${ogUrls.length} og:url tags (expected exactly 1).`);
    if (ogUrls[0] && ogUrls[0] !== canonicals[0])
      fail(`${label} og:url "${ogUrls[0]}" does not match canonical "${canonicals[0]}".`);

    if (/<meta[^>]+name="robots"[^>]+content="[^"]*(noindex|nofollow)/i.test(html))
      fail(`${label} serves a robots noindex/nofollow meta tag.`);

    const blocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(
      (m) => m[1],
    );
    if (!blocks.length) {
      fail(`${label} serves no JSON-LD.`);
      continue;
    }

    const seenIds = new Map();
    const definedIds = new Set();
    const referencedIds = new Set();
    let primarySeen = false;

    const walk = (node, isRoot, blockIdx) => {
      if (Array.isArray(node)) return node.forEach((n) => walk(n, isRoot, blockIdx));
      if (!node || typeof node !== "object") return;

      const id = node["@id"];
      const keys = Object.keys(node).filter((k) => k !== "@id" && k !== "@context");
      if (typeof id === "string") {
        if (!/^https:\/\//.test(id)) fail(`${label} JSON-LD @id "${id}" is not an absolute https URL.`);
        else if (!id.startsWith(SITE_URL))
          fail(`${label} JSON-LD @id "${id}" is off-origin (expected ${SITE_URL}...).`);
        if (keys.length === 0) referencedIds.add(id);
        else {
          definedIds.add(id);
          if (seenIds.has(id) && seenIds.get(id) !== blockIdx)
            fail(`${label} defines duplicate JSON-LD @id "${id}" in two blocks.`);
          seenIds.set(id, blockIdx);
        }
      }

      if (node.url && typeof node.url === "string" && !/^https:\/\//.test(node.url))
        fail(`${label} JSON-LD url "${node.url}" is not absolute.`);

      if (node["@type"] === primary) {
        primarySeen = true;
        if (node.url !== `${SITE_URL}${path}`)
          fail(`${label} ${primary} node url is "${node.url}" (expected ${SITE_URL}${path}).`);
        if (node["@id"] !== `${SITE_URL}${path}#${primary.toLowerCase()}`)
          fail(`${label} ${primary} node @id is "${node["@id"]}" (expected ${SITE_URL}${path}#${primary.toLowerCase()}).`);
      }

      for (const v of Object.values(node)) if (v && typeof v === "object") walk(v, false, blockIdx);
    };

    blocks.forEach((raw, i) => {
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (e) {
        fail(`${label} JSON-LD block #${i + 1} is not valid JSON: ${e.message}`);
        return;
      }
      const roots = Array.isArray(parsed) ? parsed : parsed["@graph"] ? parsed["@graph"] : [parsed];
      const top = Array.isArray(parsed) ? parsed : [parsed];
      for (const t of top) {
        if (t && typeof t === "object" && !t["@context"])
          fail(`${label} JSON-LD block #${i + 1} is missing @context.`);
      }
      for (const r of roots) {
        if (r && typeof r === "object" && !r["@type"])
          fail(`${label} JSON-LD block #${i + 1} has a node without @type.`);
      }
      walk(parsed, true, i);
    });

    if (!primarySeen) fail(`${label} is missing its primary ${primary} JSON-LD node.`);

    // Cross-page references must resolve to a real, reachable page on the site.
    for (const ref of referencedIds) {
      if (definedIds.has(ref)) continue;
      if (Object.values(ENTITY_IDS).includes(ref)) continue;
      if (ref.startsWith(`${SITE_URL}/#`)) continue; // homepage-graph entities
      const target = ref.split("#")[0].replace(SITE_URL, "");
      const ok = await fetch(new URL(target, candidate), { redirect: "manual" })
        .then((r) => r.status === 200)
        .catch(() => false);
      if (!ok)
        fail(`${label} references JSON-LD @id "${ref}" whose page ${target} is not reachable (404/redirect).`);
    }


    if (![...referencedIds, ...definedIds].includes(ENTITY_IDS.person))
      fail(`${label} JSON-LD never links to the canonical person entity ${ENTITY_IDS.person}.`);
  }

  // The homepage must actually define the entities the other pages reference.
  const homeHtml = await fetch(candidate).then((r) => r.text());
  const homeBlocks = [...homeHtml.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1])
    .join(" ");
  for (const [name, id] of Object.entries(ENTITY_IDS)) {
    if (!homeBlocks.includes(`"@id":"${id}"`) && !homeBlocks.includes(`"@id": "${id}"`))
      fail(`Homepage JSON-LD does not define the ${name} entity ${id} that other pages reference.`);
  }
} else {
  console.log("• Server not reachable — ran static identity checks only.");
}

if (errors.length) {
  console.error("\n✗ Identity-signal check failed:\n");
  for (const e of errors) console.error(`  • ${e}`);
  console.error("");
  process.exit(1);
}

console.log(
  `✓ Identity-signal check passed for ${PAGES.map((p) => p.path).join(", ")}${reachable ? " (live)" : " (static)"}.`,
);
