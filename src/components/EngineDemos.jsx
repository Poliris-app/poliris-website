import { useEffect, useId, useRef, useState } from 'react';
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

// The showcase window's inside at 1440px wide, the size these demos are laid
// out for. A smaller window (a laptop around 1100px) shrinks the whole stage
// to fit, as ContentGenDemo does, instead of cutting its bottom off.
const FIT_W = 481;
const FIT_H = 349;

function useFitShowcase(stageRef) {
  useEffect(() => {
    const stage = stageRef.current;
    const body = stage?.parentElement;
    if (!stage || !body || !stage.closest('.engine-showcase__panel')) return undefined;
    const fit = () => {
      const cs = getComputedStyle(body);
      const w = body.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const h = body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const s = Math.min(w / FIT_W, h / FIT_H);
      const shrink = s > 0 && s < 0.995;
      stage.style.width = shrink ? `${FIT_W}px` : '';
      stage.style.height = shrink ? `${FIT_H}px` : '';
      stage.style.scale = shrink ? String(s) : '';
      stage.style.transformOrigin = shrink ? '0 0' : '';
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(body);
    return () => ro.disconnect();
  }, [stageRef]);
}

function useLoop(stageRef, cycle) {
  useFitShowcase(stageRef);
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

// The History chart's 12 month slots, as fractions of its width (CSS mirrors
// them in .eap-bars: 2% each side, 96% split in 12).
const HIST_EDGE = 0.02;
const HIST_SLOT = 0.96 / 12;
// The month the cursor hovers once the line is drawn: October, Samsung's
// autumn jump.
const HIST_HOVER = 10;
// Its launched ads, split as the app's tooltip shows them.
const HIST_SPLIT = { google: 21, meta: 9 };
const HIST_W = 300;
const HIST_H = 70;
const HIST_MAX = 80;

function Lines({ series, colors, w, h, max, months, band = false, drawn }) {
  // band: each point at the centre of its month's bar (the History chart,
  // where bars sit under the line, as in the app's chart).
  const x = band ? (i) => w * (HIST_EDGE + (i + 0.5) * HIST_SLOT) : (i) => 6 + (i * (w - 12)) / 11;
  const y = (v) => h - 4 - (v / max) * (h - 10);
  // drawn (when given): the lines draw in from the left, the grid stays put.
  const clipId = useId();
  const reveal = drawn !== undefined;
  return (
    <div className="eap-plot">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true" style={{ height: h }}>
        {reveal && (
          <defs>
            <clipPath id={clipId}>
              <rect className={`eap-reveal${drawn ? ' on' : ''}`} x="0" y="0" height={h} />
            </clipPath>
          </defs>
        )}
        {[0.25, 0.5, 0.75, 1].map((k) => (
          <line key={k} x1="0" x2={w} y1={y(max * k)} y2={y(max * k)} stroke="#eef0f3" strokeWidth="1" />
        ))}
        <g clipPath={reveal ? `url(#${clipId})` : undefined}>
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
        </g>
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

function AdTile({ ad, d, tileRef, hover }) {
  const google = ad.platform === 'Google';
  return (
    <div className={`eap-ad${hover ? ' eap-ad--hover' : ''}`} ref={tileRef}>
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
              alt={ad.photoAlt || ad.body}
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

// One ad, opened from the Ads tab: the ad itself, its run, and the people
// it reached by age and gender (the Ads page's ad detail, in small).
function AdDetailSheet({ d, ad, open, bars, sinceOn, sinceRef }) {
  const x = d.adDetail;
  const max = Math.max(...x.ages.map(([, w, h]) => w + h));
  return (
    <div className={`eap-sheet eap-adx${open ? ' on' : ''}`}>
      <div className="eap-sheet-top">
        <small>{x.kicker}</small>
        <div>
          <b>{d.advertiser}</b>
          <span className="eap-plat eap-plat--meta">{ad.platform}</span>
        </div>
      </div>
      <div className="eap-sheet-body">
        <div className="eap-adx-top">
          <div className="eap-adx-art">
            <img
              src={`${import.meta.env.BASE_URL}${ad.photo}`}
              alt={ad.photoAlt || ad.body}
              width="640"
              height="427"
              loading="lazy"
              decoding="async"
              style={ad.pos ? { objectPosition: ad.pos } : undefined}
            />
            <p>{ad.body}</p>
          </div>
          <div className="eap-adx-rows">
            {x.rows.map(([k, v], i) => (
              <div key={k} ref={i === 1 ? sinceRef : undefined} className={`eap-adx-row${i === 1 && sinceOn ? ' on' : ''}`}>
                <span>{k}</span>
                <b>
                  {i === 1 && <i className="eap-adx-live" />}
                  {v}
                </b>
              </div>
            ))}
          </div>
        </div>
        <div className="eap-adx-reach">
          <div className="eap-adx-reach-head">
            <span>
              <small>{x.reachTitle}</small>
              <b>{x.reachTotal}</b>
              <small>{x.reachSub}</small>
            </span>
            <span className="eap-adx-legend">
              <span><i className="w" />{x.women}</span>
              <span><i className="h" />{x.men}</span>
            </span>
          </div>
          {x.ages.map(([age, w, h, n]) => (
            <div key={age} className="eap-adx-age">
              <span>{age}</span>
              <span className="eap-adx-bar">
                <i className="w" style={{ width: bars ? `${(w / max) * 100}%` : 0 }} />
                <i className="h" style={{ width: bars ? `${(h / max) * 100}%` : 0 }} />
              </span>
              <b>{n}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="eap-sheet-foot eap-adx-foot">
        <small>{x.paidBy}</small>
      </div>
    </div>
  );
}

export function EngineAdsDemo() {
  const { t, lang } = useLang();
  const d = t('home.engine.demo.adsFlow');
  const m = t('ads.mock');
  const stageRef = useRef(null);
  const legendRef = useRef(null);
  const seeAdsRef = useRef(null);
  const adRef = useRef(null);
  const sinceRef = useRef(null);
  const [cursor, setCursor] = useState(null);
  const histRef = useRef(null);
  const [histDrawn, setHistDrawn] = useState(false);
  const [histHover, setHistHover] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [hover, setHover] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [tab, setTab] = useState(0); // 0 overview, 1 ads
  const [adHover, setAdHover] = useState(false);
  const [detail, setDetail] = useState(false);
  const [bars, setBars] = useState(false);
  const [sinceOn, setSinceOn] = useState(false);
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
    setAdHover(false);
    setDetail(false);
    setBars(false);
    setSinceOn(false);
    setHistDrawn(false);
    setHistHover(false);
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
    // Its History line draws in, up to the autumn jump; then the cursor
    // hovers October, as the app's chart hovers (the month's column, its
    // point and its figures).
    after(3250, () => setHistDrawn(true));
    after(4300, () => setCursor(at(histRef)));
    after(4900, () => setHistHover(true));
    // "See its ads": the Ads tab, filtered on Samsung.
    after(6300, () => setCursor(at(seeAdsRef)));
    after(6450, () => setHistHover(false));
    click(7100);
    after(7400, () => {
      setSheet(false);
      setTab(1);
    });
    // Open its first ad (the first tile: the only one phones show too):
    // since when it runs, who it reaches, who paid (Ads page, 02 · Each ad).
    // Aimed at the tile's light header, not its photo: the black cursor
    // would vanish on the dark image.
    after(8200, () => setCursor(at(adRef, false, -24)));
    after(8800, () => {
      setCursor(at(adRef, true, -52));
      setAdHover(true);
    });
    click(9300);
    after(9600, () => {
      setAdHover(false);
      setDetail(true);
    });
    after(10050, () => setBars(true));
    // "Still running": the ad that keeps running is the one that pays.
    after(11200, () => setCursor(at(sinceRef)));
    after(11900, () => setSinceOn(true));
    after(13000, () => setCursor(null));
    after(ADS_DEMO_MS - 500, () => setFading(true));
    // Faded out: close the detail now, without its slide (see .eap-sheet).
    after(ADS_DEMO_MS - 330, () => {
      setDetail(false);
      setBars(false);
      setSinceOn(false);
      setHistDrawn(false);
      setHistHover(false);
    });
    after(ADS_DEMO_MS - 300, again);
  });

  const colors = RIVALS.map((r) => r.color);
  const series = RIVALS.map((r) => ({ key: r.key, values: SERIES[r.key] }));
  const names = RIVALS.map((r) => (r.key === 'you' ? m.you : r.key));
  const samsung = SERIES.Samsung;
  const launched = samsung.map((v, i) => Math.max(1, i ? v - samsung[i - 1] + 3 : 3));
  // The app's tooltip title: short month and 2-digit year ("Oct 26").
  // The series ends on November (index 11), so slot i is month i - 1 of 2026.
  const histMonth = new Date(2026, HIST_HOVER - 1, 1).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', { month: 'short', year: '2-digit' });
  const histLeft = (HIST_EDGE + (HIST_HOVER + 0.5) * HIST_SLOT) * 100;
  const histDotTop = HIST_H - 4 - (samsung[HIST_HOVER] / HIST_MAX) * (HIST_H - 10);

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
            {d.ads.map((ad, i) => (
              <AdTile key={ad.title || ad.body} ad={ad} d={d} tileRef={i === 0 ? adRef : undefined} hover={i === 0 && adHover} />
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
            <div className={`eap-hist-plot${histHover ? ' is-hover' : ''}`}>
              <div className="eap-bars">
                {launched.map((v, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed months
                  <span key={i} className={i === HIST_HOVER ? 'is-on' : undefined}>
                    <i style={{ height: `${Math.min(100, v * 3)}%` }} />
                  </span>
                ))}
              </div>
              <Lines series={[{ key: 'Samsung', values: samsung }]} colors={['#2563eb']} w={HIST_W} h={HIST_H} max={HIST_MAX} band drawn={histDrawn} />
              <span className="eap-hist-dot" style={{ left: `${histLeft}%`, top: histDotTop }} />
              {/* Where the cursor rests: inside October's bar, clear of the dot. */}
              <span className="eap-hist-marker" ref={histRef} style={{ left: `${histLeft}%`, top: HIST_H - 22 }} />
              <div className="eap-hist-tip" style={{ right: `calc(${100 - histLeft}% + 12px)` }}>
                <b>{histMonth}</b>
                <span>
                  <i className="blue" />
                  {d.histKeys[0]} : <em>{samsung[HIST_HOVER]}</em>
                </span>
                <span>
                  <i className="amber" />
                  {d.histLaunchedTab} : <em>{`${launched[HIST_HOVER]} (Google ${HIST_SPLIT.google}, Meta ${HIST_SPLIT.meta})`}</em>
                </span>
              </div>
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

      <div className={`eap-dim${detail ? ' on' : ''}`} />
      <AdDetailSheet d={d} ad={d.ads[0]} open={detail} bars={bars} sinceOn={sinceOn} sinceRef={sinceRef} />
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

// The starred search's searches a month in its country, Dec 2025 → Nov 2026:
// a January peak (new-year running), a summer low, back to 22.2k, the volume
// its row shows. Made-up figures.
const KW_MONTHS = [
  [2025, 12, 19800], [2026, 1, 27100], [2026, 2, 23400], [2026, 3, 24600],
  [2026, 4, 22900], [2026, 5, 22200], [2026, 6, 21500], [2026, 7, 20100],
  [2026, 8, 18600], [2026, 9, 21000], [2026, 10, 22200], [2026, 11, 22200],
];
// The app's month initials (keywords panels.tsx MONTHS), in every language.
const MONTH_INITIALS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

/* The app's "Searches a month" chart (keywords panels.tsx SearchesLine),
   copied with its geometry, gridlines, dashed average and labels: the peak,
   the low and the latest month carry their value, a hovered month its full
   figure under a dashed column. Here the demo's cursor does the hovering.
   An HTML marker sits on each point, since the cursor aims from offsets. */
function SearchesLine({ d, lang, hover, drawn, markerRef, markerAt }) {
  const clipId = useId();
  const W = 420;
  const H = 168;
  const L = 40;
  const R = 14;
  const T = 24;
  const B = 34;
  const compact = new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 });
  const full = new Intl.NumberFormat(lang);
  const monthName = (m, style = 'short') =>
    new Date(Date.UTC(m[0], m[1] - 1, 1)).toLocaleDateString(lang, { month: style, year: 'numeric', timeZone: 'UTC' });
  const vols = KW_MONTHS.map((m) => m[2]);
  // As the app's searchTrend (lib/keywords-from-audit.ts): a rounded
  // average, and the last 3 months' mean against the 3 before.
  const average = Math.round(vols.reduce((sum, v) => sum + v, 0) / vols.length);
  const mean = (list) => list.reduce((sum, v) => sum + v, 0) / list.length;
  const change3 = Math.round(((mean(vols.slice(-3)) - mean(vols.slice(-6, -3))) / mean(vols.slice(-6, -3))) * 100);
  const max = Math.max(1, ...vols);
  const step = (() => {
    const raw = max / 4;
    const pow = 10 ** Math.floor(Math.log10(raw));
    const n = raw / pow;
    return Math.max(1, (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow);
  })();
  const top = step * 4;
  const x = (i) => L + (i * (W - L - R)) / (KW_MONTHS.length - 1);
  const y = (v) => T + (1 - v / top) * (H - T - B);
  const last = KW_MONTHS.length - 1;
  const peakAt = vols.indexOf(Math.max(...vols));
  const lowAt = vols.indexOf(Math.min(...vols));
  const pts = KW_MONTHS.map((m, i) => `${x(i).toFixed(1)},${y(m[2]).toFixed(1)}`);
  const labelled = new Set([peakAt, lowAt, last]);
  const shown = hover;
  const pct = shown == null ? '' : `${vols[shown] >= average ? '+' : ''}${Math.round(((vols[shown] - average) / average) * 100)}%`;
  return (
    <div className="eng-sl">
      <div className="eng-sl-head">
        <span>{d.slTitle}</span>
        <small>
          {monthName(KW_MONTHS[0])} – {monthName(KW_MONTHS[last])}
        </small>
      </div>
      <div className="eng-sl-plot">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" aria-hidden="true">
          <defs>
            <clipPath id={clipId}>
              <rect className={`eng-sl-reveal${drawn ? ' on' : ''}`} x="0" y="0" height={H} />
            </clipPath>
          </defs>
          {[0, 1, 2, 3, 4].map((k) => (
            <g key={k}>
              <line x1={L} x2={W - R} y1={y(step * k)} y2={y(step * k)} stroke="var(--border)" strokeWidth={1} />
              <text x={L - 6} y={y(step * k) + 3.5} textAnchor="end" className="eng-sl-muted" fontSize={10}>
                {compact.format(step * k)}
              </text>
            </g>
          ))}
          <g>
            <line x1={L} x2={W - R} y1={y(average)} y2={y(average)} stroke="var(--fg5)" strokeWidth={1} strokeDasharray="4 4" opacity={0.6} />
            <text x={L + 10} y={y(average) - 4} textAnchor="start" className="eng-sl-muted" fontSize={9}>
              {fill(d.slAvg, { value: compact.format(average) })}
            </text>
          </g>
          <g clipPath={`url(#${clipId})`}>
            <polyline points={`${x(0)},${y(0)} ${pts.join(' ')} ${x(last)},${y(0)}`} fill="#0062ff" fillOpacity={0.06} stroke="none" />
            <polyline points={pts.join(' ')} fill="none" stroke="#0062ff" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          </g>
          {shown != null && (
            <line x1={x(shown)} x2={x(shown)} y1={T - 8} y2={H - B} stroke="#0062ff" strokeWidth={1} strokeDasharray="3 3" />
          )}
          {KW_MONTHS.map((m, i) => {
            const big = labelled.has(i) || shown === i;
            const label =
              shown === i
                ? full.format(m[2])
                : labelled.has(i) && shown == null
                  ? i === peakAt && peakAt !== last
                    ? fill(d.slPeak, { value: compact.format(m[2]) })
                    : i === lowAt && lowAt !== last
                      ? fill(d.slLow, { value: compact.format(m[2]) })
                      : compact.format(m[2])
                  : '';
            const january = m[1] === 1 || i === 0;
            return (
              <g key={`${m[0]}-${m[1]}`} className={`eng-sl-pt${drawn ? ' on' : ''}`} style={{ transitionDelay: `${0.1 + i * 0.07}s` }}>
                <circle cx={x(i)} cy={y(m[2])} r={big ? 4 : 3} fill="#0062ff" stroke="#fff" strokeWidth={1.5} />
                {label && (
                  <text
                    x={x(i)}
                    y={y(m[2]) - 9}
                    textAnchor={i === last ? 'end' : i === 0 ? 'start' : 'middle'}
                    className="eng-sl-strong"
                    fontSize={10.5}
                    fontWeight={600}
                  >
                    {label}
                  </text>
                )}
                <text x={x(i)} y={H - B + 14} textAnchor="middle" className={shown === i ? 'eng-sl-strong' : 'eng-sl-muted'} fontSize={10} fontWeight={shown === i ? 600 : 400}>
                  {MONTH_INITIALS[m[1] - 1]}
                </text>
                {january && (
                  <text x={x(i)} y={H - B + 27} textAnchor="middle" className="eng-sl-muted" fontSize={9}>
                    {m[0]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <i
          ref={markerRef}
          className="eng-sl-marker"
          style={{ left: `${(x(markerAt) / W) * 100}%`, top: `${(y(vols[markerAt]) / H) * 100}%` }}
        />
      </div>
      <p className="eng-sl-hint">
        {shown != null
          ? fill(d.slHover, { month: monthName(KW_MONTHS[shown], 'long'), value: compact.format(vols[shown]), pct })
          : d.slHint}
      </p>
      {/* The four figures under the app's chart (its Stat cards). */}
      <div className="eng-sl-stats">
        <div>
          <small>{d.slStats[0]}</small>
          <b>{fill(d.slPerMonth, { n: compact.format(average) })}</b>
        </div>
        <div>
          <small>{d.slStats[1]}</small>
          <b>{compact.format(vols[peakAt])}</b>
          <small className="eng-sl-sub">{monthName(KW_MONTHS[peakAt])}</small>
        </div>
        <div>
          <small>{d.slStats[2]}</small>
          <b>{compact.format(vols[lowAt])}</b>
          <small className="eng-sl-sub">{monthName(KW_MONTHS[lowAt])}</small>
        </div>
        <div>
          <small>{d.slStats[3]}</small>
          <b className={change3 > 0 ? 'eng-sl-up' : change3 < 0 ? 'eng-sl-down' : undefined}>
            {change3 === 0 ? d.slStable : `${change3 > 0 ? '+' : ''}${change3}%`}
          </b>
          <small className="eng-sl-sub">{d.slVs3}</small>
        </div>
      </div>
    </div>
  );
}

// The app's difficulty bars (keywords bits.tsx Difficulty): 1, 2 or 3 of 3.
function DifficultyBars({ level, label }) {
  const n = level === 'easy' ? 1 : level === 'medium' ? 2 : 3;
  return (
    <span className={`eng-kd eng-kd--${level}`}>
      <span aria-hidden="true">
        {/* The app's 6/10/14px bars, at the demo's scale. */}
        {[4, 6.5, 9].map((h, i) => (
          <i key={h} className={i < n ? 'on' : undefined} style={{ height: h }} />
        ))}
      </span>
      {label}
    </span>
  );
}

// The month the cursor hovers in the searches chart: January, the peak.
const KW_HOVER_AT = 1;

export function EngineKeywordsDemo() {
  const { t, lang } = useLang();
  const d = t('home.engine.demo.kwFlow');
  const stageRef = useRef(null);
  const headRef = useRef(null);
  const optRef = useRef(null);
  const starRef = useRef(null);
  const kwRef = useRef(null);
  const peakRef = useRef(null);
  const [cursor, setCursor] = useState(null);
  const [clicked, setClicked] = useState(false);
  const [menu, setMenu] = useState(false);
  const [optOn, setOptOn] = useState(false);
  const [filtered, setFiltered] = useState(false);
  const [starred, setStarred] = useState(false);
  const [rowHover, setRowHover] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [hover, setHover] = useState(null);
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
    setRowHover(false);
    setSheet(false);
    setDrawn(false);
    setHover(null);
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
    // Open the search just starred: the app's search panel, its four cards
    // and its searches a month over the year.
    after(7000, () => setCursor(at(kwRef)));
    after(7500, () => setRowHover(true));
    click(7900);
    after(8200, () => {
      setRowHover(false);
      setSheet(true);
    });
    after(8650, () => setDrawn(true));
    // Hover January, the peak: its full figure under a dashed column, and
    // how far it is above the average.
    after(9900, () => setCursor(at(peakRef)));
    after(10700, () => setHover(KW_HOVER_AT));
    // The cursor leaves: the peak, low and latest labels come back.
    after(12500, () => {
      setCursor(null);
      setHover(null);
    });
    after(KW_DEMO_MS - 600, () => setFading(true));
    // Faded out: close the panel now, without its slide (see .eap-sheet).
    after(KW_DEMO_MS - 430, () => {
      setSheet(false);
      setDrawn(false);
    });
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
                <span ref={i === 0 && filtered ? kwRef : undefined} className={`eng-kw${i === 0 && rowHover ? ' eng-kw--hover' : ''}`}>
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

      <div className={`eap-dim${sheet ? ' on' : ''}`} />
      <div className={`eap-sheet eng-tr${sheet ? ' on' : ''}`}>
        <div className="eap-sheet-top">
          <small>{d.trKicker}</small>
          <div>
            <b>{d.rows.find((r) => r.pos != null && r.pos >= 4 && r.pos <= 10).kw}</b>
          </div>
        </div>
        <div className="eap-sheet-body">
          <span className="eng-tr-tracked">
            <Star on />
            {d.trTracked}
          </span>
          <b className="eng-tr-h">{d.trSearch}</b>
          {/* The app's four cards (keywords panels.tsx, "The search"). */}
          <div className="eng-tr-cards">
            <div>
              <small>{d.trCards[0]}</small>
              <b>{new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 }).format(KW_MONTHS[KW_MONTHS.length - 1][2])}</b>
            </div>
            <div>
              <small>{d.trCards[1]}</small>
              <DifficultyBars level="medium" label={d.trDifficulty} />
            </div>
            <div>
              <small>{d.trCards[2]}</small>
              <b>{new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' }).format(0.94)}</b>
            </div>
            <div>
              <small>{d.trCards[3]}</small>
              <b>{d.trIntent}</b>
            </div>
          </div>
          <SearchesLine d={d} lang={lang} hover={hover} drawn={drawn} markerRef={peakRef} markerAt={KW_HOVER_AT} />
        </div>
      </div>
      <Cursor at={cursor} clicked={clicked} />
    </div>
  );
}
