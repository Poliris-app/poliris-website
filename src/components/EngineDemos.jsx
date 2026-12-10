import { useEffect, useRef, useState } from 'react';
import { useLang } from '../contexts/LangContext';
import { ADS_DEMO_MS, KW_DEMO_MS, RIVALS, SERIES, colorOf } from './adsDemoData';

/*
 * Home page bento, cards 02 (Keywords) and 03 (Ads), told the way the other
 * cards are (Rona's: the Citations and Roadmap demos): the app's own screen,
 * a cursor that walks in and clicks, the row lifting before the click, a
 * short loader, then the screen that click opens. Same classes as card 05
 * (.cit-*, .cg-loading) so they read as one family; what is new is .eng-*
 * (poliris.css). Tristan, 10 Dec 2026, after the 9 Dec meeting: Florian
 * wanted Ads to go overview → click a competitor → its detail, and Keywords
 * to show the real interface.
 */

// Steps fire only while the card is on screen, as in LandingPage.
function makeVisibilityGate() {
  let visible = false;
  let held = [];
  return {
    setVisible(v) {
      visible = v;
      if (v && held.length) {
        const run = held;
        held = [];
        run.forEach((fn) => fn());
      }
    },
    gate(fn) {
      if (visible) fn();
      else held.push(fn);
    },
    clear() {
      held = [];
    },
  };
}

// An element's centre inside the stage, from offsets (a scaled parent would
// skew getBoundingClientRect).
function centreIn(el, stage, dy = 0) {
  if (!el || !stage) return null;
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let node = el;
  while (node && node !== stage) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return node === stage ? { left: x, top: y + dy } : null;
}

function useLoop(stageRef, cycle) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const timers = [];
    let started = false;
    const gate = makeVisibilityGate();
    const after = (ms, fn) => {
      timers.push(setTimeout(() => gate.gate(fn), ms));
    };
    const run = () => cycle(after, run);
    const io = new IntersectionObserver(
      ([e]) => {
        gate.setVisible(e.isIntersecting);
        if (!started && e.intersectionRatio >= 0.3) {
          started = true;
          run();
        }
      },
      { threshold: [0, 0.3] },
    );
    io.observe(stage);
    return () => {
      io.disconnect();
      gate.clear();
      timers.forEach(clearTimeout);
    };
    // The cycle reads refs and setters only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

function Cursor({ at, clicked }) {
  if (!at) return null;
  return (
    <div className={`cit-cursor${at.risen ? ' cit-cursor--risen' : ''}`} style={{ left: at.left, top: at.top }}>
      <svg viewBox="0 0 24 24" fill="#18181B" width="15" height="15" aria-hidden="true">
        <path d="M5 3l14 8-6 2-2 6-6-16z" />
      </svg>
      {clicked && <span className="cit-cursor__ripple" />}
    </div>
  );
}

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="9" height="9" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/* ── 03 · Ads: the app's own path (Tristan, 10 Dec 2026: no loader, the real
   screens). Overview → click a competitor in the chart's legend → its
   "Advertiser" sheet slides in from the right → "See its ads" → the Ads tab
   filtered on it, with its ad cards. ───────────────────────────────────── */

// Smooth line through the points, like the app's chart (monotone-ish).
function smoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const [x0, y0] = pts[i - 1] || pts[i];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const [x3, y3] = pts[i + 2] || pts[i + 1];
    const c1 = [x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6];
    const c2 = [x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${x2} ${y2}`;
  }
  return d;
}

function Lines({ series, colors, w, h, max, months }) {
  const x = (i) => 6 + (i * (w - 12)) / 11;
  const y = (v) => h - 4 - (v / max) * (h - 10);
  return (
    <div className="eap-plot">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true" style={{ height: h }}>
        {[0.25, 0.5, 0.75, 1].map((k) => (
          <line key={k} x1="0" x2={w} y1={y(max * k)} y2={y(max * k)} stroke="#eef0f3" strokeWidth="1" />
        ))}
        {series.map((s, i) => (
          <path
            key={s.key}
            d={smoothPath(s.values.map((v, j) => [x(j), y(v)]))}
            fill="none"
            stroke={colors[i]}
            strokeWidth={s.key === 'you' ? 2.2 : 1.6}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {months && (
        <div className="eap-months">
          {months.map((mo) => (
            <span key={mo}>{mo}</span>
          ))}
        </div>
      )}
    </div>
  );
}

const Check = () => (
  <svg viewBox="0 0 24 24" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </svg>
);

function AdTile({ ad, d }) {
  const google = ad.platform === 'Google';
  return (
    <div className="eap-ad">
      <div className="eap-ad-top">
        <span className="eap-ad-who">
          <b>{d.advertiser}</b>
          <Check />
        </span>
        <span className={`eap-plat eap-plat--${google ? 'google' : 'meta'}`}>{ad.platform}</span>
      </div>
      <div className="eap-ad-domain">{ad.domain}</div>
      <span className="eap-runs">
        <i />
        <b>{ad.days}</b> · {ad.since}
      </span>
      {google ? (
        <div className="eap-serp">
          <div className="eap-serp-src">
            <span className="eap-fav">S</span>
            <span>
              Samsung
              <small>{ad.url}</small>
            </span>
          </div>
          <div className="eap-serp-title">{ad.title}</div>
          <p>{ad.body}</p>
        </div>
      ) : (
        <div className="eap-meta">
          {ad.photo && (
            <img
              src={`${import.meta.env.BASE_URL}${ad.photo}`}
              alt=""
              width="640"
              height="427"
              loading="lazy"
              decoding="async"
              style={ad.pos ? { objectPosition: ad.pos } : undefined}
            />
          )}
          {ad.video && <span className="eap-play">▶</span>}
          <p>{ad.body}</p>
          <small>Ad · Samsung</small>
        </div>
      )}
    </div>
  );
}

export function EngineAdsDemo() {
  const { t } = useLang();
  const d = t('home.engine.demo.adsFlow');
  const m = t('ads.mock');
  const stageRef = useRef(null);
  const legendRef = useRef(null);
  const seeAdsRef = useRef(null);
  const [cursor, setCursor] = useState(null);
  const [clicked, setClicked] = useState(false);
  const [hover, setHover] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [tab, setTab] = useState(0); // 0 overview, 1 ads
  const [fading, setFading] = useState(false);

  useLoop(stageRef, (after, again) => {
    const at = (ref, risen = true, dy = 0) => {
      const c = centreIn(ref.current, stageRef.current, dy);
      return c && { ...c, risen };
    };
    const click = (ms) => {
      after(ms, () => setClicked(true));
      after(ms + 450, () => setClicked(false));
    };
    setFading(false);
    setTab(0);
    setSheet(false);
    setHover(false);
    setClicked(false);
    setCursor(null);
    // Samsung in the legend: its advertiser sheet slides in.
    after(1100, () => setCursor(at(legendRef, false, 26)));
    after(1800, () => setCursor(at(legendRef)));
    after(1950, () => setHover(true));
    click(2600);
    after(2900, () => {
      setHover(false);
      setSheet(true);
    });
    // "See its ads": the Ads tab, filtered on Samsung.
    after(5600, () => setCursor(at(seeAdsRef)));
    click(6400);
    after(6700, () => {
      setSheet(false);
      setTab(1);
    });
    after(7400, () => setCursor(null));
    after(ADS_DEMO_MS - 500, () => setFading(true));
    after(ADS_DEMO_MS - 300, again);
  });

  const colors = RIVALS.map((r) => r.color);
  const series = RIVALS.map((r) => ({ key: r.key, values: SERIES[r.key] }));
  const names = RIVALS.map((r) => (r.key === 'you' ? m.you : r.key));
  const samsung = SERIES.Samsung;
  const launched = samsung.map((v, i) => Math.max(1, i ? v - samsung[i - 1] + 3 : 3));

  return (
    <div className={`cit-stage eng-stage eap${fading ? ' cit-stage--fading' : ''}`} ref={stageRef} aria-hidden="true" data-nosnippet="">
      <div className="eap-head">
        <div className="eap-head-top">
          <div>
            <div className="eap-brand">Sony</div>
            <div className="eap-title">
              {m.title}
              <span className="eap-beta">{m.beta}</span>
            </div>
          </div>
          <span className="eap-update">{m.update}</span>
        </div>
        <div className="eap-tabs">
          <span className={tab === 0 ? 'on' : ''}>{m.tabs[0]}</span>
          <span className={tab === 1 ? 'on' : ''}>
            {m.tabs[1]}
            <i>{m.adsCount}</i>
          </span>
          <span className="eap-compared">
            {m.compared}
            <span className="eap-faces">
              {RIVALS.slice(1).map((r) => (
                <i key={r.key} style={{ background: r.color }} />
              ))}
            </span>
            {m.top}
          </span>
        </div>
      </div>

      {tab === 0 && (
        <div className="eap-body">
          <div className="eap-tiles">
            {m.tiles.map((tile) => (
              <div key={tile.label} className="eap-tile">
                <span>{tile.label}</span>
                <b>{tile.value}</b>
                <small>{tile.sub}</small>
              </div>
            ))}
          </div>
          <div className="eap-chart">
            <div className="eap-chart-head">
              <div>
                <b>{m.chartTitle}</b>
                <small>{m.chartSub}</small>
              </div>
              <span className="eap-seg">
                <span className="on">{m.chartToggle[0]}</span>
                <span>{m.chartToggle[1]}</span>
              </span>
            </div>
            <div className="eap-chart-body">
              <ul className="eap-legend">
                {RIVALS.map((r, i) => (
                  <li
                    key={r.key}
                    ref={r.key === 'Samsung' ? legendRef : undefined}
                    className={`${r.key === 'you' ? 'you' : ''}${r.key === 'Samsung' && hover ? ' hover' : ''}`}
                  >
                    <i style={{ background: r.color }} />
                    <span>
                      <b>{names[i]}</b>
                      <small>
                        {SERIES[r.key][11]} {m.lastMonth}
                      </small>
                    </span>
                  </li>
                ))}
              </ul>
              <Lines series={series} colors={colors} w={300} h={120} max={80} months={d.monthsShort} />
            </div>
          </div>
        </div>
      )}

      {tab === 1 && (
        <div className="eap-body">
          <div className="eap-filters">
            <span className="eap-search">{d.searchAds}</span>
            <span className="eap-filter eap-filter--on">{d.filterOn}</span>
            <span className="eap-seg">
              <span className="on">{m.platforms[0]}</span>
              <span>{m.platforms[1]}</span>
              <span>{m.platforms[2]}</span>
            </span>
            <small className="eap-count">{d.count}</small>
          </div>
          <div className="eap-adhead">
            <b>Samsung</b>
            <span>{d.seeProfile}</span>
          </div>
          <div className="eap-ads">
            {d.ads.map((ad) => (
              <AdTile key={ad.title || ad.body} ad={ad} d={d} />
            ))}
          </div>
        </div>
      )}

      <div className={`eap-dim${sheet ? ' on' : ''}`} />
      <div className={`eap-sheet${sheet ? ' on' : ''}`}>
        <div className="eap-sheet-top">
          <small>{d.sheetKicker}</small>
          <div>
            <b>Samsung</b>
            <span className="eap-flag">🇫🇷 France</span>
          </div>
        </div>
        <div className="eap-sheet-body">
          <div className="eap-who">
            <span className="eap-logo">S</span>
            <div>
              <div>
                <b>Samsung</b>
                <span className="eap-direct">{d.direct}</span>
              </div>
              <small>{d.sheetSub}</small>
            </div>
          </div>
          <div className="eap-chips">
            <span className="eap-chip">
              <b>Google</b> {d.googleLive}
            </span>
            <span className="eap-chip">{d.googleAdvertiser}</span>
          </div>
          <div className="eap-stats">
            {d.stats.map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <b>{v}</b>
              </div>
            ))}
          </div>
          <div className="eap-hist">
            <b>{d.history}</b>
            <div className="eap-hist-keys">
              <span className="blue">
                <small>{d.histKeys[0]}</small>
                <b>{samsung[11]}</b>
              </span>
              <span className="amber">
                <small>{d.histKeys[1]}</small>
                <b>{d.histLaunched}</b>
              </span>
            </div>
            <div className="eap-hist-plot">
              <div className="eap-bars">
                {launched.map((v, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed months
                  <i key={i} style={{ height: `${Math.min(100, v * 3)}%` }} />
                ))}
              </div>
              <Lines series={[{ key: 'Samsung', values: samsung }]} colors={['#2563eb']} w={300} h={70} max={80} />
            </div>
          </div>
        </div>
        <div className="eap-sheet-foot">
          <span className="eap-btn">{d.manage}</span>
          <span className="eap-btn eap-btn--primary" ref={seeAdsRef}>
            {d.seeAds}
          </span>
        </div>
      </div>
      <Cursor at={cursor} clicked={clicked} />
    </div>
  );
}

/* ── 02 · Keywords: Position filter in its header, then follow a search ── */

const POS_STYLE = (p) => {
  if (p == null) return null;
  const c = p <= 3 ? ['#dcfce7', '#15803d'] : p <= 10 ? ['#e8f0ff', '#2563eb'] : p <= 20 ? ['#fef3c7', '#a16207'] : ['#fee2e2', '#b91c1c'];
  return { background: c[0], color: c[1] };
};
const OPP_STYLE = { quick: ['#dcfce7', '#15803d'], gap: ['#eef4ff', '#1d4ed8'], defend: ['#ffedd5', '#c2410c'] };
const BAND_DOTS = ['#16a34a', '#2563eb', '#eab308', '#f97316', '#d4d4d8'];

const Star = ({ on }) => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill={on ? '#f97316' : 'none'} stroke={on ? '#f97316' : '#94a3b8'} strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export function EngineKeywordsDemo() {
  const { t } = useLang();
  const d = t('home.engine.demo.kwFlow');
  const stageRef = useRef(null);
  const headRef = useRef(null);
  const optRef = useRef(null);
  const starRef = useRef(null);
  const [cursor, setCursor] = useState(null);
  const [clicked, setClicked] = useState(false);
  const [menu, setMenu] = useState(false);
  const [optOn, setOptOn] = useState(false);
  const [filtered, setFiltered] = useState(false);
  const [starred, setStarred] = useState(false);
  const [fading, setFading] = useState(false);

  useLoop(stageRef, (after, again) => {
    const at = (ref, risen = true, dy = 0) => {
      const c = centreIn(ref.current, stageRef.current, dy);
      return c && { ...c, risen };
    };
    const click = (ms) => {
      after(ms, () => setClicked(true));
      after(ms + 450, () => setClicked(false));
    };
    setFading(false);
    setMenu(false);
    setOptOn(false);
    setFiltered(false);
    setStarred(false);
    setClicked(false);
    setCursor(null);
    // The Position header: its menu opens.
    after(1000, () => setCursor(at(headRef, false, 30)));
    after(1700, () => setCursor(at(headRef)));
    click(2200);
    after(2400, () => setMenu(true));
    // "4 to 10": the list keeps those searches, a chip says so.
    after(3200, () => setCursor(at(optRef)));
    after(3700, () => setOptOn(true));
    click(3900);
    after(4400, () => {
      setMenu(false);
      setFiltered(true);
    });
    // Follow the first one each week: its star.
    after(5400, () => setCursor(at(starRef)));
    click(6100);
    after(6300, () => setStarred(true));
    after(7000, () => setCursor(null));
    after(KW_DEMO_MS - 600, () => setFading(true));
    after(KW_DEMO_MS - 400, again);
  });

  const rows = filtered ? d.rows.filter((r) => r.pos != null && r.pos >= 4 && r.pos <= 10) : d.rows;

  return (
    <div className={`cit-stage eng-stage${fading ? ' cit-stage--fading' : ''}`} ref={stageRef} aria-hidden="true" data-nosnippet="">
      <div className="cit-card">
        <div className="cit-hdr">
          <div className="th-box-hdr">{d.title}</div>
          <div className="cit-sub">{d.sub}</div>
        </div>
        <div className="eng-kw-bar">
          <span className="eng-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width="9" height="9" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            {d.search}
          </span>
          {filtered && (
            <span className="eng-chip">
              {d.chip}
              <span aria-hidden="true">×</span>
            </span>
          )}
          <span className="cit-filter eng-find">{d.find}</span>
        </div>
        <div className="cit-table eng-kw-table">
          <div className="cit-thead">
            <span>{d.heads[0]}</span>
            <span>{d.heads[1]}</span>
            <span ref={headRef} className={`eng-head${menu || filtered ? ' eng-head--on' : ''}`}>
              {d.heads[2]}
              {filtered && <i className="eng-dot" />}
              <Chevron />
            </span>
            <span className="eng-head">
              {d.heads[3]}
              <Chevron />
            </span>
            <span className="eng-head eng-right">
              {d.heads[4]}
              <Chevron />
            </span>
            <span className="eng-head">
              {d.heads[5]}
              <Chevron />
            </span>
          </div>
          <div className="cit-tbody eng-kw-body">
            {rows.map((r, i) => (
              <div key={r.kw} className="cit-row">
                <span ref={i === 0 && filtered ? starRef : undefined} className={`eng-star${i === 0 && starred ? ' eng-star--pop' : ''}`}>
                  <Star on={i === 0 && starred && filtered} />
                </span>
                <span className="eng-kw">
                  <b>{r.kw}</b>
                  <small>{r.page || d.noPage}</small>
                </span>
                <span>
                  {r.pos != null ? (
                    <span className="eng-pos" style={POS_STYLE(r.pos)}>
                      #{r.pos}
                    </span>
                  ) : (
                    <span className="cit-dash">{d.notRanking}</span>
                  )}
                </span>
                <span className="eng-name">
                  <i style={{ background: colorOf(r.comp) }} />
                  <span className={r.pos == null || r.cr < r.pos ? 'eng-ahead' : ''}>
                    {r.comp} #{r.cr}
                  </span>
                </span>
                <span className="eng-num eng-right">{r.vol}</span>
                <span>
                  <span className="cit-pill" style={{ background: OPP_STYLE[r.opp][0], color: OPP_STYLE[r.opp][1] }}>
                    {d.opp[r.opp]}
                  </span>
                </span>
              </div>
            ))}
          </div>
          {menu && (
            <div className="eng-menu">
              <div className="eng-menu-title">{d.sortTitle}</div>
              <div className="eng-menu-opt">{d.sortAsc}</div>
              <div className="eng-menu-opt">{d.sortDesc}</div>
              <div className="eng-menu-title eng-menu-title--sep">{d.heads[2]}</div>
              {d.bands.map((b, i) => (
                <div key={b} ref={i === 1 ? optRef : undefined} className={`eng-menu-opt${i === 1 && optOn ? ' eng-menu-opt--on' : ''}`}>
                  <i style={{ background: BAND_DOTS[i] }} />
                  <span>{b}</span>
                  <small>{d.bandCounts[i]}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Cursor at={cursor} clicked={clicked} />
    </div>
  );
}
