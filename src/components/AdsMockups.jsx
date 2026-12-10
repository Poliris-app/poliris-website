import { useLang } from '../contexts/LangContext';
import DashSidebar from './DashSidebar';
import { useDemoClock, easeOut, enter } from './useDemoClock';

/*
 * The ad spy screens of the app (Publicité / Ads), drawn as they look in the
 * product (app: ads/_components/ads-competitor-feed.tsx, ads-spy-overview,
 * ads-ad-card, ads-spy-panels). Sample data on Sony's earbuds against the
 * Keywords page's competitors (Florian, 9 Dec 2026: one example across the
 * site), kept out of snippets; the figures are made up. They reuse the Keywords screens' base (.kwm-* in
 * keywords.css); only what is new is .adm-* (ads.css).
 */

// Competitors as the app colours them (its chart palette); "you" near-black.
const RIVALS = [
  { key: 'you', color: '#16191e' },
  { key: 'Apple', color: '#56b4e9' },
  { key: 'Bose', color: '#e69f00' },
  { key: 'JBL', color: '#cc79a7' },
  { key: 'Samsung', color: '#009e73' },
];

// Live ads at the end of each month, over a year (Dec → Nov). Made-up
// figures (Florian, 9 Dec 2026 meeting): no zigzags, each competitor at its
// own level so the averages differ (small month-to-month moves, no crossing), and one competitor (Samsung) putting a
// lot of ads out at once, so the chart leads to a conclusion.
const SERIES = {
  you: [22, 20, 19, 21, 23, 22, 21, 23, 24, 23, 26, 27],
  Apple: [44, 41, 40, 43, 46, 44, 42, 45, 48, 46, 49, 51],
  Bose: [32, 29, 28, 30, 33, 31, 30, 32, 34, 33, 36, 38],
  JBL: [11, 9, 10, 12, 14, 13, 12, 11, 12, 11, 13, 15],
  Samsung: [7, 6, 8, 7, 9, 8, 7, 9, 10, 34, 61, 72],
};

// New ads launched each month (the "New ads" view of the same chart).
const NEW_SERIES = {
  you: [3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4],
  Apple: [7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8],
  Bose: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6],
  JBL: [1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2],
  Samsung: [1, 1, 1, 1, 1, 1, 1, 1, 2, 25, 31, 14],
};

const I = {
  chevron: <path d="m6 9 6 6 6-6" />,
  refresh: <><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></>,
  search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
  help: <><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></>,
  eye: <><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  play: <path d="M6 3 20 12 6 21 6 3z" />,
  check: <path d="M20 6 9 17l-5-5" />,
  calendar: <><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></>,
  arrow: <path d="m9 18 6-6-6-6" />,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></>,
};
function Ic({ n, s = 14, className, fill = 'none' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{I[n]}</svg>
  );
}

function useMock() {
  const { t } = useLang();
  return t('ads.mock');
}

function colorOf(name) {
  return (RIVALS.find((r) => r.key === name) ?? RIVALS[0]).color;
}

/* ── App header (title, zone, Update, tabs, compared with) ───────── */
function AppHeader({ tab = 0 }) {
  const m = useMock();
  return (
    <div className="kwm-head adm-head">
      <div className="kwm-head-top">
        <div className="kwm-head-titles">
          <div className="kwm-brand">{m.brand}</div>
          <div className="adm-title">
            {m.title}
            <span className="adm-beta">{m.beta}</span>
            <Ic n="help" s={13} className="kwm-muted" />
          </div>
          <div className="kwm-updated">{m.status}</div>
        </div>
        <div className="adm-head-actions">
          <span className="adm-zone">
            <em>{m.zoneLabel}</em>
            <span className="kwm-btn"><i className="adm-dot" />{m.flag} {m.country}<Ic n="chevron" s={13} /></span>
          </span>
          <span className="kwm-btn kwm-btn--primary"><Ic n="refresh" s={13} />{m.update}</span>
        </div>
      </div>
      <div className="adm-tabs-row">
        <div className="kwm-tabs">
          {m.tabs.map((label, i) => (
            <span key={label} className={`kwm-tab${i === tab ? ' kwm-tab--on' : ''}`}>
              {label}
              {i === 1 && <span className="kwm-count">{m.adsCount}</span>}
            </span>
          ))}
        </div>
        <span className="kwm-btn kwm-btn--sm adm-compared">
          <span className="kwm-muted">{m.compared}</span>
          <span className="adm-faces">
            {RIVALS.slice(1).map((r) => <i key={r.key} style={{ background: r.color }}>{r.key[0]}</i>)}
          </span>
          {m.top}
          <Ic n="chevron" s={12} />
        </span>
      </div>
    </div>
  );
}

/* ── Live ads month by month, one line per competitor ─────────────── */
function LinesChart({ tall = false, fresh = false }) {
  const m = useMock();
  const data = fresh ? NEW_SERIES : SERIES;
  const W = 520;
  const H = tall ? 230 : 170;
  const max = fresh ? 36 : 80;
  const x = (i) => 8 + (i * (W - 16)) / 11;
  const y = (v) => H - 6 - (v / max) * (H - 18);
  const names = RIVALS.map((r) => (r.key === 'you' ? m.you : r.key));
  return (
    <div className="kwm-card adm-chart">
      <div className="adm-chart-head">
        <div>
          <div className="kwm-card-title">{m.chartTitle}</div>
          <div className="kwm-card-sub">{fresh ? m.chartToggle[1] : m.chartSub}</div>
        </div>
        <div className="adm-chart-tools">
          <span className="adm-seg">{m.chartToggle.map((l, i) => <span key={l} className={i === (fresh ? 1 : 0) ? 'on' : ''}>{l}</span>)}</span>
          <span className="adm-seg">{m.platforms.map((l, i) => <span key={l} className={i === 0 ? 'on' : ''}>{l}</span>)}</span>
          <span className="kwm-btn kwm-btn--sm"><Ic n="calendar" s={12} />{m.period}<Ic n="chevron" s={12} /></span>
        </div>
      </div>
      <div className="adm-chart-body">
        <ul className="adm-legend">
          {RIVALS.map((r, i) => (
            <li key={r.key} className={r.key === 'you' ? 'you' : ''}>
              <i style={{ background: r.color }} />
              <span>
                <b>{names[i]}</b>
                <small>{data[r.key][11]} {m.lastMonth}</small>
              </span>
            </li>
          ))}
        </ul>
        <div className="adm-plot">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((k) => k * (max / 4)).map((v) => (
              <line key={v} x1="0" x2={W} y1={y(v)} y2={y(v)} stroke="#eef0f3" strokeWidth="1" />
            ))}
            {RIVALS.slice().reverse().map((r) => (
              <polyline
                key={r.key}
                fill="none"
                stroke={r.color}
                strokeWidth={r.key === 'you' ? 2.6 : 1.8}
                strokeLinejoin="round"
                strokeLinecap="round"
                points={data[r.key].map((v, i) => `${x(i)},${y(v)}`).join(' ')}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="adm-months">{m.months.map((mo) => <span key={mo}>{mo}</span>)}</div>
        </div>
      </div>
    </div>
  );
}

/* ── Hero: the Overview tab ────────────────────────────────────────── */
export function AdsDashboard() {
  const m = useMock();
  return (
    <div className="hero__dashboard kwm" data-nosnippet="" aria-hidden="true">
      <div className="hdash__v2-body">
        <DashSidebar current="ads" project={m.brand} />
        <div className="kwm-main">
          <AppHeader tab={0} />
          <div className="kwm-body">
            <div className="kwm-zone-title">{m.country}</div>
            <div className="kwm-zone-sub">{m.zoneSub}</div>
            <div className="adm-tiles">
              {m.tiles.map((tile) => (
                <div key={tile.label} className="kwm-card kwm-tile">
                  <span className="kwm-tile-label">{tile.label}</span>
                  <b>{tile.value}</b>
                  <span className="adm-tile-sub">{tile.sub}</span>
                </div>
              ))}
            </div>
            <LinesChart />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── One ad as a card on the wall ─────────────────────────────────── */
// The ads' visuals: free Unsplash photos (Unsplash license, commercial use),
// earbuds with no brand in sight (Tristan, 10 Dec 2026: the drawn earbuds
// looked odd; real brand ads would be their artwork on our sales page).
// Black earbuds: TheRegisti; earbud in an ear: Mark Paton.
const ART_PHOTOS = {
  // The earbuds sit low in the frame: the crop keeps them in.
  Samsung: { src: 'ads/earbuds-black.webp', w: 640, h: 427, pos: 'center 80%' },
  Bose: { src: 'ads/earbuds-ear.webp', w: 640, h: 427 },
};

function Art({ card }) {
  const photo = ART_PHOTOS[card.name];
  return (
    <div className="adm-art">
      {photo && (
        <img
          src={`${import.meta.env.BASE_URL}${photo.src}`}
          alt={`${card.name} · ${card.art ?? ''}`.replace(/ · $/, '')}
          width={photo.w}
          height={photo.h}
          loading="lazy"
          decoding="async"
          style={photo.pos ? { objectPosition: photo.pos } : undefined}
        />
      )}
      {card.art && <span className="adm-art-tag">{card.art}</span>}
      {card.format === 'video' && <span className="adm-play"><Ic n="play" s={16} fill="currentColor" /></span>}
    </div>
  );
}

function AdCard({ card }) {
  const m = useMock();
  const google = card.platform === 'Google';
  return (
    <div className={`kwm-card adm-card${card.you ? ' adm-card--you' : ''}`}>
      <div className="adm-card-top">
        <div className="adm-card-who">
          <b>{card.name}</b>
          <span className="kwm-muted">{card.domain}</span>
        </div>
        <span className={`adm-plat adm-plat--${google ? 'google' : 'meta'}`}>{card.platform}</span>
      </div>
      <div className="adm-card-meta">
        <i className="adm-dot adm-dot--live" />
        {m.runningFor} {card.live}
        <span className="adm-fmt">{m.formats[card.format]}</span>
      </div>
      {google ? (
        <div className="adm-serp">
          <div className="adm-serp-src">
            <span className="adm-fav" style={{ background: colorOf(card.name) }}>{card.name[0]}</span>
            <span>
              <b>{m.sponsored}</b>
              <small>{card.domain}</small>
            </span>
          </div>
          <div className="adm-serp-title">{card.title}</div>
          <p>{card.body}</p>
          {card.links && <div className="adm-serp-links">{card.links.map((l) => <span key={l}>{l}<Ic n="arrow" s={11} /></span>)}</div>}
        </div>
      ) : (
        <div className="adm-meta-ad">
          <p>{card.body}</p>
          <Art card={card} />
        </div>
      )}
      <div className="adm-card-stat"><Ic n={google ? 'eye' : 'users'} s={13} />{card.stat}</div>
      <div className="adm-card-foot">
        <span className="kwm-muted">{card.since}</span>
        <span className="kwm-btn kwm-btn--sm adm-detail-btn">{m.seeDetail}</span>
      </div>
    </div>
  );
}

/* ── 01 · The Ads tab: filters and the wall ───────────────────────── */
export function AdsWall() {
  const m = useMock();
  return (
    <div className="kwm-frame" data-nosnippet="" aria-hidden="true">
      <AppHeader tab={1} />
      <div className="adm-wall-body">
        <div className="kwm-card adm-filters">
          <span className="kwm-searchbox"><Ic n="search" s={13} />{m.search}</span>
          <span className="kwm-btn">{m.competitorsAll}<Ic n="chevron" s={12} /></span>
          <span className="adm-seg">{m.platforms.map((l, i) => <span key={l} className={i === 0 ? 'on' : ''}>{l}</span>)}</span>
          <span className="adm-seg"><span className="on">{m.live}</span><span>{m.allStatus}</span></span>
          <span className="kwm-btn">{m.allFormats}<Ic n="chevron" s={12} /></span>
          <span className="kwm-btn">{m.sortNew}<Ic n="chevron" s={12} /></span>
          <span className="adm-count kwm-muted">{m.count}</span>
        </div>
        <div className="adm-grid">
          {m.cards.map((card) => <AdCard key={`${card.name}-${card.platform}`} card={card} />)}
        </div>
      </div>
    </div>
  );
}

/* ── 02 · One ad's detail (the panel) ─────────────────────────────── */
export function AdDetail() {
  const m = useMock();
  const card = m.cards.find((c) => c.name === m.detailName);
  const max = Math.max(...m.ages.map((a) => a[1] + a[2]));
  return (
    <div className="kwm-card kwm-card--lift adm-detail" data-nosnippet="" aria-hidden="true">
      <div className="adm-detail-head">
        <div className="adm-card-who">
          <b className="adm-detail-name">{m.detailName}</b>
          <span className="kwm-muted">{m.detailDomain}</span>
          <span className="adm-card-meta">
            <i className="adm-dot adm-dot--live" />{m.runningFor} {card.live}
            <span className="adm-fmt">{m.formats.video}</span>
          </span>
        </div>
        <span className="adm-plat adm-plat--meta">Meta</span>
      </div>
      <div className="adm-detail-grid">
        <div className="adm-detail-left">
          <p>{m.detailText}</p>
          <Art card={card} />
        </div>
        <div className="adm-detail-right">
          <div className="adm-sec">{m.theAd}</div>
          {m.rows.map(([k, v]) => (
            <div key={k} className="adm-row"><span>{k}</span><b>{v}</b></div>
          ))}
          <div className="adm-sec">{m.reachTitle}</div>
          <div className="adm-reach-total">{m.reachTotal}</div>
          <div className="adm-reach-sub">{m.reachSub}</div>
          <div className="adm-reach-legend"><span><i className="w" />{m.women}</span><span><i className="h" />{m.men}</span></div>
          {m.ages.map(([age, w, h, n]) => (
            <div key={age} className="adm-age">
              <span>{age}</span>
              <span className="adm-age-bar">
                <i className="w" style={{ width: `${(w / max) * 100}%` }} />
                <i className="h" style={{ width: `${(h / max) * 100}%` }} />
              </span>
              <b>{n}</b>
            </div>
          ))}
          <div className="adm-paid">{m.paidBy}</div>
        </div>
      </div>
    </div>
  );
}

/* ── 03 · Against competitors, larger ─────────────────────────────── */
export function RivalsChart() {
  return (
    <div className="adm-rivals" data-nosnippet="" aria-hidden="true">
      {/* Live ads, not new ones (Tristan, 10 Dec 2026): the level each
          competitor holds and the one that jumps. */}
      <LinesChart tall />
    </div>
  );
}

/* ── 04 · Estimated budget, competitor by competitor ──────────────── */
export function BudgetTable() {
  const m = useMock();
  return (
    <div className="kwm-card kwm-card--lift adm-budget" data-nosnippet="" aria-hidden="true">
      <div className="kwm-card-title">{m.budgetTitle}</div>
      <div className="kwm-card-sub">{m.budgetSub}</div>
      <div className="adm-budget-rows">
        <div className="adm-budget-row adm-budget-row--head">
          {m.budgetCols.map((c) => <span key={c}>{c}</span>)}
        </div>
        {m.budget.map((r) => (
          <div key={r.name} className={`adm-budget-row${r.you ? ' adm-budget-row--you' : ''}`}>
            <span className="adm-budget-name">
              <i style={{ background: colorOf(r.you ? 'you' : r.name) }} />
              {r.name}
            </span>
            <span className="num">{r.g}</span>
            <span className="num">{r.m}</span>
            <span className="adm-budget-total">
              <span className="kwm-track"><span style={{ width: `${r.w}%`, background: colorOf(r.you ? 'you' : r.name) }} /></span>
              <b>{r.t}</b>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 05 · Analyse any site: the bar and its suggestions ───────────── */
export function AnalyseBar() {
  const m = useMock();
  return (
    <div className="adm-analyse" data-nosnippet="" aria-hidden="true">
      <div className="kwm-card adm-analyse-bar">
        <span className="adm-analyse-label"><Ic n="search" s={14} />{m.analyse}</span>
        <span className="kwm-btn"><Ic n="globe" s={13} />{m.worldwide}<Ic n="chevron" s={12} /></span>
        <span className="kwm-btn kwm-btn--focus adm-analyse-input">{m.typed}<i className="adm-caret" /></span>
        <span className="kwm-btn kwm-btn--primary">{m.analyseBtn}</span>
      </div>
      <div className="kwm-card kwm-card--lift adm-suggest">
        {m.groups.map((g, gi) => (
          <div key={g} className="adm-suggest-group">
            <div className="adm-suggest-head">{g}</div>
            {m.hits.filter((h) => h.g === gi).map((h, i) => (
              <div key={h.name} className={`adm-hit${gi === 1 && i === 0 ? ' adm-hit--on' : ''}`}>
                <span className="adm-fav" style={{ background: gi === 2 ? '#9ca3af' : colorOf('Samsung') }}>{h.name[0]}</span>
                <span className="adm-hit-name">
                  {h.name}
                  {h.verified && <span className="adm-verified"><Ic n="check" s={10} /></span>}
                </span>
                <span className="kwm-muted">{h.sub}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Home page's platform card: two ads of the wall ─────────────── */
/* The home page's Ads card, animated like the other cards (Tristan, 9 Dec
   2026: Keywords and Ads were the only still ones). A 10 s loop: two
   competitors' ads arrive, the filter goes to Meta and one ad's reach
   counts up, then the next two arrive and a video ad does the same. */
const PREVIEW_CYCLE = 10000;
const PREVIEW_PAIRS = [['Apple', 'Samsung'], ['JBL', 'Bose']];

function countUp(stat, p, lang) {
  // "284 610 personnes touchées" -> the number counting up, the words kept.
  const m = /^(\d[\d\s\u00a0\u202f,.]*\d)(.*)$/.exec(stat || '');
  if (!m) return stat;
  const target = Number(m[1].replace(/[^\d]/g, ''));
  if (!target) return stat;
  const n = Math.round(target * p);
  return `${n.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')}${m[2]}`;
}

export function AdsPreview() {
  const m = useMock();
  const { lang } = useLang();
  const [t, ref] = useDemoClock(PREVIEW_CYCLE);
  const pair = t < 5000 ? 0 : 1;
  const base = pair * 5000;
  const local = t - base;
  // The platform filter: Google and Meta, then Meta while a Meta ad is
  // opened, then back.
  const metaOnly = local >= 2200 && local < 4400;
  const cards = PREVIEW_PAIRS[pair].map((n) => m.cards.find((c) => c.name === n)).filter(Boolean);
  const leaveAt = pair === 0 ? 4700 : 4600;
  return (
    <div className="kwm adm-preview adm-preview--live" data-nosnippet="" aria-hidden="true" ref={ref}>
      <div className="kwm-card adm-filters adm-preview-bar" style={enter(t, 0, Infinity, 300)}>
        <span className="adm-seg">
          {m.platforms.map((l, i) => (
            <span key={l} className={(metaOnly ? i === 2 : i === 0) ? 'on' : ''}>{l}</span>
          ))}
        </span>
        <span className="adm-count kwm-muted">{m.count}</span>
      </div>
      <div className="adm-grid adm-grid--two">
        {cards.map((card, i) => {
          const google = card.platform === 'Google';
          const focus = !google && metaOnly;
          const reach = focus ? easeOut((local - 2500) / 1400) : 1;
          const style = enter(local, 200 + i * 320, leaveAt, 420);
          return (
            <div
              key={card.domain}
              className={`adm-preview-slot${focus ? ' is-focus' : ''}`}
              style={{ ...style, opacity: style.opacity * (metaOnly && google ? 0.28 : 1) }}
            >
              <AdCard card={focus ? { ...card, stat: countUp(card.stat, reach, lang) } : card} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
