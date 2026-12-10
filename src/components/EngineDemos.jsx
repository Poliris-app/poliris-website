import { useEffect, useRef, useState } from 'react';
import { useLang } from '../contexts/LangContext';
import { AdCard } from './AdsMockups';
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

/* ── 03 · Ads: overview → click Samsung → its ads ─────────────────── */

function Spark({ values, color }) {
  const max = 80;
  const w = 90;
  const h = 22;
  const pts = values.map((v, i) => `${(i * w) / (values.length - 1)},${h - 2 - (v / max) * (h - 4)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true" className="eng-spark">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function EngineAdsDemo() {
  const { t } = useLang();
  const d = t('home.engine.demo.adsFlow');
  const m = t('ads.mock');
  const stageRef = useRef(null);
  const targetRef = useRef(null);
  const [cursor, setCursor] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [screen, setScreen] = useState(0); // 0 overview, 1 loading, 2 Samsung's ads
  const [fading, setFading] = useState(false);

  useLoop(stageRef, (after, again) => {
    const goTo = (next) => {
      setFading(true);
      after(200, () => {
        setScreen(next);
        setFading(false);
      });
    };
    setScreen(0);
    setFading(false);
    setZoomed(false);
    setClicked(false);
    setCursor(null);
    after(1300, () => setCursor(centreIn(targetRef.current, stageRef.current, 26)));
    after(2000, () => setCursor({ ...centreIn(targetRef.current, stageRef.current), risen: true }));
    after(2250, () => setZoomed(true));
    after(3050, () => setClicked(true));
    after(3550, () => setCursor(null));
    after(3950, () => goTo(1));
    after(5600, () => goTo(2));
    after(12600, () => {
      setZoomed(false);
      setClicked(false);
      goTo(0);
    });
    after(ADS_DEMO_MS - 400, again);
  });

  const budget = Object.fromEntries((m.budget || []).map((b) => [b.you ? 'you' : b.name, b.t]));
  const rows = RIVALS.map((r) => {
    const s = SERIES[r.key];
    return {
      key: r.key,
      name: r.key === 'you' ? m.you : r.key,
      color: r.color,
      series: s,
      live: s[11],
      delta: s[11] - s[8],
      budget: budget[r.key] ?? '–',
    };
  }).sort((a, b) => b.live - a.live);
  const samsungCards = (m.cards || []).filter((c) => c.name === 'Samsung');

  return (
    <div className={`cit-stage eng-stage${fading ? ' cit-stage--fading' : ''}`} ref={stageRef} aria-hidden="true" data-nosnippet="">
      {screen === 0 && (
        <div className="cit-card">
          <div className="cit-hdr">
            <div className="th-box-hdr">{d.title}</div>
            <div className="cit-sub">{d.sub}</div>
          </div>
          <div className="cit-filters">
            {d.filters.map((f) => (
              <span key={f} className="cit-filter">
                {f}
                <Chevron />
              </span>
            ))}
          </div>
          <div className="cit-table eng-ads-table">
            <div className="cit-thead">
              {d.heads.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            <div className="cit-tbody">
              {rows.map((r) => {
                const isTarget = r.key === 'Samsung';
                return (
                  <div
                    key={r.key}
                    ref={isTarget ? targetRef : undefined}
                    className={`cit-row${isTarget && zoomed ? ' cit-row--zoomed' : ''}${isTarget && zoomed && clicked ? ' cit-row--pulse' : ''}`}
                  >
                    <span className="eng-name">
                      <i style={{ background: r.color }} />
                      <b className={r.key === 'you' ? 'eng-you' : ''}>{r.name}</b>
                    </span>
                    <span className="eng-num">
                      {r.live}
                      {r.delta > 0 && <small className={r.delta >= 20 ? 'eng-up eng-up--big' : 'eng-up'}>+{r.delta}</small>}
                    </span>
                    <span>
                      <Spark values={r.series} color={r.color} />
                    </span>
                    <span className="eng-num">{r.budget}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {screen === 1 && (
        <div className="cg-loading">
          <span className="cg-spinner" />
          <div className="cg-loading-title">{d.loading}</div>
          <div className="cg-loading-sub">{d.loadingSub}</div>
        </div>
      )}
      {screen === 2 && (
        <div className="cit-card eng-detail">
          <div className="cit-hdr eng-detail-hdr">
            <div>
              <div className="th-box-hdr">
                <span className="eng-name">
                  <i style={{ background: colorOf('Samsung') }} />
                  <b>Samsung</b>
                </span>
              </div>
              <div className="cit-sub">{samsungCards[0]?.domain}</div>
            </div>
            <span className="cit-pill cit-pill--high">{d.live}</span>
          </div>
          <div className="kwm adm-preview">
            <div className="adm-grid adm-grid--two">
              {samsungCards.map((card) => (
                <div key={`${card.name}-${card.platform}`} className="adm-preview-slot">
                  <AdCard card={card} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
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
    after(KW_DEMO_MS - 1400, () => setFading(true));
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
