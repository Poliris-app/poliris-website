// Fetches the platform figures shown in the homepage KPI strip at build time,
// so the prerendered HTML carries current numbers (crawlers and AI fetchers
// don't run JavaScript) instead of an old hardcoded fallback.
//
//   node scripts/fetch-kpi-snapshot.mjs   (runs first in `npm run build`)
//
// Reads VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY (the same public
// RPC KpiStats.jsx calls in the browser) and writes
// src/content/kpi-snapshot.generated.json (gitignored). When the variables
// are missing or the call fails, it writes nothing and the build uses the
// committed src/content/kpi-snapshot.json. Never fails the build.
import fs from 'node:fs';
import path from 'node:path';
import { loadEnv } from 'vite';

const OUT = path.resolve('src/content/kpi-snapshot.generated.json');
const KEYS = ['brands', 'countries', 'offers', 'ai_answers', 'technical_checks', 'pages_crawled'];

const env = { ...loadEnv(process.env.NODE_ENV === 'development' ? 'development' : 'production', process.cwd(), ''), ...process.env };
const base = (env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
const key = env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

async function main() {
  if (!base || !key) {
    console.log('KPI snapshot: no Supabase env vars, using the committed snapshot.');
    return;
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(`${base}/rest/v1/rpc/get_public_stats`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: '{}',
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const values = {};
    for (const k of KEYS) {
      if (typeof data?.[k] !== 'number' || !Number.isFinite(data[k]) || data[k] < 0) throw new Error(`missing or invalid "${k}"`);
      values[k] = data[k];
    }
    const snapshot = { date: new Date().toISOString().slice(0, 10), values };
    fs.writeFileSync(OUT, `${JSON.stringify(snapshot, null, 2)}\n`);
    console.log(`KPI snapshot: ${snapshot.date} ${KEYS.map((k) => `${k}=${values[k]}`).join(' ')}`);
  } catch (err) {
    console.log(`KPI snapshot: live figures unavailable (${err.message}), using the committed snapshot.`);
  } finally {
    clearTimeout(timer);
  }
}

main();
