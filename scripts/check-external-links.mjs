// Checks every external link in the built site (dist/) and reports the ones
// that no longer answer: 4xx/5xx statuses and DNS failures.
// Not part of `npm run build`, since it needs the network and third-party
// sites can be slow or block bots. Run after a build:
//   npm run links:check            (fails with exit 1 on broken links)
//   npm run links:check -- --warn  (reports only)
// Sites that refuse or stall automated requests (401/403/429, dropped
// connections, timeouts) are listed apart as "blocked", not broken: open
// them in a browser to confirm.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve('dist');
const OWN = /^https?:\/\/(www\.)?poliris\.io(\/|$)/;
const SKIP = /^https?:\/\/(localhost|127\.0\.0\.1)|^https?:\/\/fonts\.(googleapis|gstatic)\.com/;
const TIMEOUT_MS = 30000;
const CONCURRENCY = 6;
const WARN_ONLY = process.argv.includes('--warn');

async function htmlFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const decode = (u) => u.replace(/&amp;/g, '&');

// url -> Set of pages that link to it
const links = new Map();
for (const file of await htmlFiles(DIST)) {
  const page = '/' + path.relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = await readFile(file, 'utf8');
  for (const m of html.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"#]+)[^"]*"/g)) {
    const url = decode(m[1]);
    if (OWN.test(url) || SKIP.test(url)) continue;
    if (!links.has(url)) links.set(url, new Set());
    links.get(url).add(page);
  }
}

async function check(url) {
  const opts = (method) => ({
    method,
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-checker)', accept: 'text/html,*/*' },
  });
  try {
    let res = await fetch(url, opts('HEAD'));
    // Many servers reject HEAD; retry with GET before calling it broken.
    if (res.status >= 400) res = await fetch(url, opts('GET'));
    return { status: res.status };
  } catch (err) {
    return { status: 0, error: err.name === 'TimeoutError' ? 'timeout' : (err.cause?.code || err.message) };
  }
}

const urls = [...links.keys()];
const results = new Map();
let next = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (next < urls.length) {
    const url = urls[next++];
    results.set(url, await check(url));
  }
}));

const blocked = [];
const broken = [];
for (const [url, r] of results) {
  // A dropped connection or a stalled response is how bot protection
  // usually answers, so it counts as blocked, not broken.
  const dropped = r.status === 0 && /UND_ERR_SOCKET|ECONNRESET|timeout/.test(r.error);
  if ([401, 403, 429].includes(r.status) || dropped) blocked.push([url, r]);
  else if (r.status === 0 || r.status >= 400) broken.push([url, r]);
}
const show = ([url, r]) => {
  const pages = [...links.get(url)];
  console.log(`  ${r.status || r.error}  ${url}`);
  console.log(`      on ${pages.slice(0, 3).join(', ')}${pages.length > 3 ? ` and ${pages.length - 3} more` : ''}`);
};

console.log(`External links: ${urls.length} checked, ${broken.length} broken, ${blocked.length} blocked by the site.`);
if (broken.length) { console.log('\n✗ Broken'); broken.forEach(show); }
if (blocked.length) { console.log('\n? Blocked (check in a browser)'); blocked.forEach(show); }
if (broken.length && !WARN_ONLY) process.exit(1);
