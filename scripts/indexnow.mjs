// Tells IndexNow engines (Bing, Yandex, Seznam, Naver...) which pages changed,
// so they recrawl them without waiting for the sitemap.
//
// The key is public by design: public/<KEY>.txt holds it and proves we own the
// host. It is not a secret.
//
// Which URLs: the ones whose content hash or <lastmod> changed in
// scripts/sitemap-lastmod.json between two commits (new and removed pages
// included). The hash covers each page's <main> text only (see
// generate-sitemap.mjs), so header, footer and nav edits don't ping anything.
//
//   node scripts/indexnow.mjs --from <sha> --to <sha> [--dry-run]
//   node scripts/indexnow.mjs --all [--dry-run]          every URL in the manifest
//   node scripts/indexnow.mjs --urls <url> <url> ... [--dry-run]
//
// Runs after each production deploy from .github/workflows/indexnow.yml.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const HOST = 'poliris.io';
const KEY = '3ea81c17c423f37833223ad2c5ccd860';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MANIFEST = 'scripts/sitemap-lastmod.json';
const BATCH = 10000; // IndexNow limit per request

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const value = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const dryRun = flag('--dry-run');

function manifestAt(sha) {
  try {
    return JSON.parse(execFileSync('git', ['show', `${sha}:${MANIFEST}`], { encoding: 'utf8' }));
  } catch {
    return {}; // manifest did not exist at that commit
  }
}

function changedUrls(from, to) {
  const a = manifestAt(from);
  const b = manifestAt(to);
  const urls = new Set();
  for (const [url, entry] of Object.entries(b)) {
    if (!a[url] || a[url].hash !== entry.hash || a[url].lastmod !== entry.lastmod) urls.add(url);
  }
  for (const url of Object.keys(a)) if (!b[url]) urls.add(url); // removed: engines recrawl and drop them
  return [...urls];
}

function pickUrls() {
  if (flag('--urls')) return args.slice(args.indexOf('--urls') + 1).filter((a) => !a.startsWith('--'));
  if (flag('--all')) return Object.keys(JSON.parse(fs.readFileSync(MANIFEST, 'utf8')));
  const from = value('--from');
  const to = value('--to');
  if (!from || !to) {
    console.error('Pass --from <sha> --to <sha>, --all, or --urls <url>...');
    process.exit(2);
  }
  return changedUrls(from, to);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function keyIsLive() {
  // The deploy may still be propagating; retry for about two minutes.
  for (let i = 0; i < 7; i++) {
    try {
      const res = await fetch(KEY_LOCATION, { cache: 'no-store' });
      if (res.ok && (await res.text()).trim() === KEY) return true;
    } catch { /* retry */ }
    await sleep(20_000);
  }
  return false;
}

async function main() {
  if (!fs.existsSync(`public/${KEY}.txt`)) {
    console.error(`IndexNow: public/${KEY}.txt is missing`);
    process.exit(1);
  }
  const urls = [...new Set(pickUrls())].filter((u) => u.startsWith(`https://${HOST}/`));
  if (!urls.length) {
    console.log('IndexNow: no changed pages, nothing to submit.');
    return;
  }
  console.log(`IndexNow: ${urls.length} URL(s)\n  ${urls.join('\n  ')}`);
  if (dryRun) {
    console.log('IndexNow: dry run, nothing sent.');
    return;
  }
  if (!(await keyIsLive())) {
    console.error(`IndexNow: ${KEY_LOCATION} is not serving the key, not submitting.`);
    process.exit(1);
  }
  for (let i = 0; i < urls.length; i += BATCH) {
    const urlList = urls.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    });
    // 200 = received, 202 = received and key check pending. Anything else is an error.
    const body = await res.text();
    console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URL(s)${body ? `: ${body.slice(0, 300)}` : ''}`);
    if (res.status !== 200 && res.status !== 202) process.exit(1);
  }
}

main().catch((err) => {
  console.error('IndexNow:', err);
  process.exit(1);
});
