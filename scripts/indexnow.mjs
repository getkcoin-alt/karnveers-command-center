#!/usr/bin/env node
/**
 * IndexNow submitter (Bing, Yandex, Seznam, Naver).
 *
 * Reads the live sitemap and submits every <loc> to api.indexnow.org so
 * participating engines re-crawl changed URLs within minutes instead of days.
 *
 *   node scripts/indexnow.mjs                 # submit every sitemap URL
 *   node scripts/indexnow.mjs /karnveer /services   # submit specific paths
 *
 * The key file must stay reachable at https://karnveer.com/<KEY>.txt
 * (public/e93dd5c8af3c49099a787aa17a67aac0.txt).
 */
const HOST = "karnveer.com";
const SITE_URL = `https://${HOST}`;
const KEY = "e93dd5c8af3c49099a787aa17a67aac0";

const args = process.argv.slice(2);

async function sitemapUrls() {
  const res = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!res.ok) throw new Error(`GET /sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const urlList = args.length
  ? args.map((p) => (p.startsWith("http") ? p : `${SITE_URL}${p.startsWith("/") ? p : `/${p}`}`))
  : await sitemapUrls();

if (!urlList.length) {
  console.error("No URLs to submit.");
  process.exit(1);
}

// Verify the key file is live — IndexNow rejects submissions without it.
const keyRes = await fetch(`${SITE_URL}/${KEY}.txt`);
const keyBody = keyRes.ok ? (await keyRes.text()).trim() : "";
if (keyBody !== KEY) {
  console.error(
    `✗ Key file not live at ${SITE_URL}/${KEY}.txt (status ${keyRes.status}). Publish the site first.`,
  );
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
});

const body = await res.text();
if (res.status !== 200 && res.status !== 202) {
  console.error(`✗ IndexNow returned ${res.status}: ${body}`);
  process.exit(1);
}
console.log(`✓ Submitted ${urlList.length} URLs to IndexNow (HTTP ${res.status}).`);
