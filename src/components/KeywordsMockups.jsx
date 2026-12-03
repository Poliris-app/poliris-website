import { useLang } from '../contexts/LangContext';
import DashSidebar from './DashSidebar';

/*
 * The Keywords screens of the app, drawn as they look in the product
 * (app: keywords/_components/overview-tab.tsx, keywords-tab.tsx, the search
 * panel; docs screenshots s53–s57). Sample data, kept out of snippets.
 *
 * Colours are the app's: position bands use its severity scale (top 3
 * green, 4 to 10 the brand blue, 11 to 20 yellow, below orange), competitors
 * its chart palette, "you" its near-black.
 */

const BAND = {
  p3: '#16a34a',
  p10: '#0062ff',
  p20: '#eab308',
  p100: '#f97316',
  none: '#e1e7ef',
};
const BAND_ORDER = ['p3', 'p10', 'p20', 'p100', 'none'];

// Searches of today's list in each band at the end of each month, over a
// year of work (486 searches; the rest of a bar is "not in the top 100").
const MONTHS_EN = [
  { p3: 28, p10: 46, p20: 40, p100: 38, none: 0 },
  { p3: 32, p10: 50, p20: 42, p100: 38, none: 0 },
  { p3: 36, p10: 54, p20: 44, p100: 38, none: 0 },
  { p3: 42, p10: 60, p20: 46, p100: 38, none: 0 },
  { p3: 50, p10: 64, p20: 46, p100: 36, none: 0 },
  { p3: 60, p10: 70, p20: 48, p100: 36, none: 0 },
  { p3: 82, p10: 88, p20: 50, p100: 34, none: 26 },
  { p3: 104, p10: 102, p20: 58, p100: 38, none: 30 },
  { p3: 120, p10: 112, p20: 64, p100: 40, none: 30 },
  { p3: 140, p10: 126, p20: 68, p100: 42, none: 30 },
  { p3: 156, p10: 138, p20: 70, p100: 44, none: 30 },
  { p3: 168, p10: 144, p20: 72, p100: 46, none: 30 },
];
const LIST_EN = 486;
const LIST_FR = 412;
const MONTHS_FR = MONTHS_EN.map((m) => m && Object.fromEntries(
  Object.entries(m).map(([k, v]) => [k, Math.round((v * LIST_FR) / LIST_EN)]),
));

// Against competitors: searches each one has on page one, on the list.
const RIVALS = [
  { name: null, en: 312, fr: 268, color: '#16191e' },
  { name: 'Bose', en: 187, fr: 171, color: '#cc79a7' },
  { name: 'Apple', en: 164, fr: 140, color: '#56b4e9' },
  { name: 'Samsung', en: 121, fr: 98, color: '#d55e00' },
  { name: 'Sennheiser', en: 76, fr: 61, color: '#0062ff' },
  { name: 'Jabra', en: 48, fr: 40, color: '#e69f00' },
];

const I = {
  chevron: <path d="m6 9 6 6 6-6" />,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  refresh: <><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></>,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></>,
  search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
  star: <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />,
  info: <><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></>,
  x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  pin: <><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></>,
};
function Ic({ n, s = 14, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{I[n]}</svg>
  );
}

/** A position as the app shows it: #9 in its band's tint. */
export function Pos({ p, none = '–' }) {
  if (p == null) return <span className="kwm-pos kwm-pos--none">{none}</span>;
  const band = p <= 3 ? 'p3' : p <= 10 ? 'p10' : p <= 20 ? 'p20' : 'p100';
  return <span className={`kwm-pos kwm-pos--${band}`}>#{p}</span>;
}

function useMock() {
  const { t, lang } = useLang();
  return { m: t('keywords.mock'), fr: lang === 'fr' };
}

/* ── App header (title, zone menu, tabs) ─────────────────────────── */
function AppHeader({ tab = 0 }) {
  const { m } = useMock();
  return (
    <div className="kwm-head">
      <div className="kwm-head-top">
        <div className="kwm-head-titles">
          <div className="kwm-brand">{m.brand}</div>
          <div className="kwm-title">{m.title}</div>
          <div className="kwm-updated">{m.updated}</div>
        </div>
        <div className="kwm-head-actions">
          <span className="kwm-btn kwm-btn--zone"><em>{m.zoneShort}</em>{m.zone}<Ic n="chevron" s={13} /></span>
          <span className="kwm-btn"><Ic n="users" s={13} />{m.competitorsBtn}</span>
          <span className="kwm-btn kwm-btn--icon"><Ic n="download" s={13} /></span>
          <span className="kwm-btn kwm-btn--primary"><Ic n="refresh" s={13} />{m.update}</span>
        </div>
      </div>
      <div className="kwm-tabs">
        {m.tabs.map((label, i) => (
          <span key={label} className={`kwm-tab${i === tab ? ' kwm-tab--on' : ''}`}>
            {label}
            {i === 1 && <span className="kwm-count">{m.listCount}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Month-by-month chart ─────────────────────────────────────────── */
function MonthChart() {
  const { m, fr } = useMock();
  const data = fr ? MONTHS_FR : MONTHS_EN;
  const total = fr ? LIST_FR : LIST_EN;
  return (
    <div className="kwm-card kwm-chart">
      <div className="kwm-card-title">{m.chartTitle}</div>
      <div className="kwm-card-sub">{m.chartSub}</div>
      <div className="kwm-bars">
        {data.map((d, i) => (
          <div key={i} className="kwm-bar">
            <div className="kwm-stack">
              {d && BAND_ORDER.slice().reverse().map((k) => (
                <span key={k} style={{ flexGrow: d[k], background: BAND[k] }} />
              ))}
              {d && <span style={{ flexGrow: total - BAND_ORDER.reduce((a, k) => a + d[k], 0), background: BAND.none }} />}
            </div>
            <span className="kwm-month">{m.months[i]}</span>
          </div>
        ))}
      </div>
      <div className="kwm-legend">
        {BAND_ORDER.map((k) => (
          <span key={k}><i style={{ background: BAND[k] }} />{m.legend[k]}</span>
        ))}
      </div>
    </div>
  );
}

/* ── Against competitors ─────────────────────────────────────────── */
export function AgainstCompetitors({ standalone = false }) {
  const { m, fr } = useMock();
  const max = Math.max(...RIVALS.map((r) => (fr ? r.fr : r.en)));
  return (
    <div className={`kwm-card kwm-against${standalone ? ' kwm-card--lift' : ''}`}>
      <div className="kwm-card-title">{m.againstTitle}</div>
      <div className="kwm-card-sub">{m.againstSub}</div>
      <div className="kwm-against-rows">
        {RIVALS.map((r, i) => {
          const v = fr ? r.fr : r.en;
          return (
            <div key={i} className={`kwm-against-row${i === 0 ? ' kwm-against-row--you' : ''}`}>
              <span className="kwm-rank">#{i + 1}</span>
              <span className="kwm-against-mid">
                <span className="kwm-against-name"><i style={{ background: r.color }} />{r.name ?? m.you}</span>
                <span className="kwm-track"><span style={{ width: `${(v / max) * 100}%`, background: r.color }} /></span>
              </span>
              <span className="kwm-against-n">{v}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Hero dashboard: the Overview tab inside the app frame ───────── */
export function KeywordsDashboard() {
  const { m } = useMock();
  return (
    <div className="hero__dashboard kwm" data-nosnippet="" aria-hidden="true">
      <div className="hdash__v2-body">
        <DashSidebar current="keywords" />
        <div className="kwm-main">
          <AppHeader tab={0} />
          <div className="kwm-body">
            <div className="kwm-zone-title">{m.zoneTitle}</div>
            <div className="kwm-zone-sub">{m.zoneSub}</div>
            <div className="kwm-tiles">
              {m.tiles.map((tile) => (
                <div key={tile.label} className="kwm-card kwm-tile">
                  <span className="kwm-tile-label">{tile.label}<Ic n="info" s={12} /></span>
                  <b>{tile.value}</b>
                </div>
              ))}
            </div>
            <div className="kwm-split">
              <MonthChart />
              <AgainstCompetitors />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 01 · The Keywords tab (filters rail + table) ────────────────── */
export function KeywordsTable() {
  const { m } = useMock();
  const c = m.cols;
  return (
    <div className="kwm-frame" data-nosnippet="" aria-hidden="true">
      <AppHeader tab={1} />
      <div className="kwm-list">
        <aside className="kwm-card kwm-rail">
          <div className="kwm-rail-head">{m.railWhy}</div>
          {m.why.map((w) => (
            <div key={w.label} className="kwm-rail-row">
              <span><i style={{ background: w.color }} />{w.label}</span>
              <b>{w.n}</b>
            </div>
          ))}
        </aside>
        <div className="kwm-list-main">
          <div className="kwm-toolbar">
            <span className="kwm-searchbox"><Ic n="search" s={13} />{m.search}</span>
            <span className="kwm-btn"><Ic n="search" s={13} />{m.findKeywords}</span>
          </div>
          <div className="kwm-card kwm-table-card">
            <div className="kwm-table-scroll">
              <table className="kwm-table">
                <thead>
                  <tr>
                    <th className="kwm-th-star"><Ic n="star" s={12} /></th>
                    <th>{c.keyword}<small>{c.keywordSub}</small></th>
                    <th>{c.position}<small>{c.positionSub}</small></th>
                    <th>{c.competitor}<small>{c.competitorSub}</small></th>
                    <th className="num">{c.searches}<small>{c.aMonth}</small></th>
                    <th className="num">{c.visits}<small>{c.aMonth}</small></th>
                    <th>{c.opportunity}</th>
                  </tr>
                </thead>
                <tbody>
                  {m.rows.map((r) => (
                    <tr key={r.k}>
                      <td className="kwm-td-star"><Ic n="star" s={14} /></td>
                      <td>
                        <span className="kwm-k">{r.k}</span>
                        <span className={`kwm-page${r.page ? '' : ' kwm-page--none'}`}>{r.page || m.noPage}</span>
                      </td>
                      <td><Pos p={r.pos} /></td>
                      <td className="kwm-muted">{r.rival}</td>
                      <td className="num">{r.s}</td>
                      <td className="num">{r.v}</td>
                      <td>{r.opp && <span className={`kwm-badge kwm-badge--${r.opp === 'gap' ? 'info' : 'success'}`}>{m[r.opp]}</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 02 · Next steps card ────────────────────────────────────────── */
const STEP_BADGE = { quick_win: 'success', gap: 'info', dropped: 'warning', track: 'info' };
export function NextSteps() {
  const { m } = useMock();
  return (
    <div className="kwm-card kwm-card--lift kwm-steps" data-nosnippet="" aria-hidden="true">
      <div className="kwm-steps-head">
        <div>
          <div className="kwm-card-title">{m.stepsTitle}</div>
          <div className="kwm-card-sub">{m.stepsSub}</div>
        </div>
        <span className="kwm-link">{m.seeAll}</span>
      </div>
      {m.steps.map((s) => (
        <div key={s.k} className="kwm-step">
          <span><span className={`kwm-badge kwm-badge--${STEP_BADGE[s.kind]}`}>{s.label}</span></span>
          <span className="kwm-step-mid">
            <span className="kwm-k">{s.k}</span>
            <span className="kwm-step-why">{s.why}</span>
          </span>
          <span className="kwm-btn kwm-btn--sm">{s.act}</span>
        </div>
      ))}
    </div>
  );
}

/* ── 03 · Searches competitors win without you ───────────────────── */
export function CompetitorGaps() {
  const { m } = useMock();
  return (
    <div className="kwm-card kwm-card--lift kwm-gaps" data-nosnippet="" aria-hidden="true">
      <div className="kwm-card-title">{m.gapsTitle}</div>
      <div className="kwm-card-sub">{m.gapsSub}</div>
      <div className="kwm-gaps-rows">
        {m.gaps.map((g) => (
          <div key={g.k} className="kwm-gap">
            <span className="kwm-step-mid">
              <span className="kwm-k">{g.k}</span>
              <span className="kwm-step-why">{g.who}</span>
            </span>
            <span className="kwm-gap-s">{g.s}</span>
            <span className="kwm-btn kwm-btn--sm">{m.writeArticle}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 04 · The same searches, country vs city ─────────────────────── */
export function CityCompare() {
  const { t } = useLang();
  const { m } = useMock();
  const l = t('keywords.local');
  const side = (kind) => (
    <div className={`kwm-card kwm-card--lift kwm-place${kind === 'city' ? ' kwm-place--city' : ''}`}>
      <div className="kwm-place-head">
        <span className={`kwm-place-tag kwm-place-tag--${kind}`}>
          <Ic n={kind === 'city' ? 'pin' : 'globe'} s={12} />
          {kind === 'city' ? l.cityLabel : l.countryLabel}
        </span>
        <span className="kwm-btn kwm-btn--zone kwm-btn--static">{kind === 'city' ? m.cityZone : m.countryZone}<Ic n="chevron" s={12} /></span>
      </div>
      <div className="kwm-place-rows">
        {m.cityKeywords.map((k) => {
          const v = k[kind];
          return (
            <div key={k.k} className="kwm-place-row">
              <span className="kwm-k">{k.k}</span>
              <span className="kwm-place-s">{v.s} {m.perMonth}</span>
              <Pos p={v.pos} none={m.notTop100} />
            </div>
          );
        })}
      </div>
      <p className="kwm-place-note">{kind === 'city' ? l.cityNote : l.countryNote}</p>
    </div>
  );
  return (
    <div className="kwm-city" data-nosnippet="" aria-hidden="true">
      <div className="kwm-city-brand">{m.cityBrand}</div>
      <div className="kwm-city-grid">
        {side('country')}
        {side('city')}
      </div>
    </div>
  );
}

/* ── 05 · The panel of one search, with "Add to AI Visibility" ──── */
export function SearchPanel() {
  const { m } = useMock();
  return (
    <div className="kwm-card kwm-card--lift kwm-panel" data-nosnippet="" aria-hidden="true">
      <div className="kwm-panel-top">
        <div>
          <div className="kwm-panel-kicker">{m.panelKicker}</div>
          <div className="kwm-panel-kw">{m.panelKeyword}</div>
        </div>
        <Ic n="x" s={15} className="kwm-muted" />
      </div>
      <div className="kwm-panel-body">
        <div className="kwm-card kwm-panel-pos">
          <div>
            <div className="kwm-card-sub">{m.panelPosLabel}</div>
            <span className="kwm-pos kwm-pos--p10 kwm-pos--lg">{m.panelPos}</span>
            <div className="kwm-card-sub">{m.panelPage}</div>
          </div>
          <div className="kwm-panel-btns">
            <span className="kwm-btn kwm-btn--stack">{m.checkNow}<small>{m.checkNowSub}</small></span>
            <span className="kwm-btn kwm-btn--primary kwm-btn--stack">{m.track}<small>{m.trackSub}</small></span>
          </div>
        </div>
        <div className="kwm-panel-sec">{m.panelSearchTitle}</div>
        <div className="kwm-panel-stats">
          {m.panelStats.map((s, i) => (
            <div key={s.label} className="kwm-card kwm-panel-stat">
              <span>{s.label}</span>
              <b className={i === 1 ? 'kwm-hard' : ''}>{i === 1 && <span className="kwm-diff"><i /><i /><i /></span>}{s.value}</b>
            </div>
          ))}
        </div>
        <div className="kwm-toast"><Ic n="check" s={13} />{m.aiAdded}</div>
      </div>
      <div className="kwm-panel-foot">
        {m.panelActions.map((a, i) => (
          <span key={a} className={`kwm-btn${i === 1 ? ' kwm-btn--focus' : ''}`}>{a}</span>
        ))}
        <span className="kwm-btn kwm-btn--primary">{m.panelPrimary}</span>
      </div>
    </div>
  );
}
