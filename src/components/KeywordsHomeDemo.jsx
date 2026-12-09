import { useLang } from '../contexts/LangContext';
import { useDemoClock, easeOut, clamp01, enter } from './useDemoClock';

/* The home page's Keywords card, animated like the other cards (Tristan,
   9 Dec 2026: Keywords and Ads were the only still ones). The "Find
   keywords" window of Florian's Keywords page (content/keywordsFlorian.js),
   in a 10 s loop: the AI question types itself, its searches arrive with
   their volumes counting up, two are ticked, then tracked every week. */

const CYCLE = 10000;
const Q_START = 300;
const Q_END = 1900;
const ROW_AT = [2100, 2550, 3000];
const TICK_AT = [3900, 4500];
const PRESS_AT = 6300;
const FADE_AT = 9500;

const COPY = {
  en: {
    title: 'Find keywords',
    tabs: ['Suggestions', 'From a page', 'From a competitor', 'From an idea'],
    qLabel: 'AI question',
    question: 'What are the best noise cancelling headphones for long flights?',
    head: ['Keyword', 'Searches', 'Difficulty', 'Your position', 'Best competitor'],
    sub: 'US · mo',
    rows: [
      ['best headphones for long flights', 12100, 'Medium', '#11', 'Bose #2', '#E0A030'],
      ['noise cancelling headphones for travel', 9900, 'Medium', '#6', 'Bose #3', '#E0A030'],
      ['most comfortable headphones for flying', 2900, 'Easy', '–', 'Apple #5', '#3E9A6E'],
    ],
    zone: 'United States',
    selected: (n) => `${n} selected`,
    track: (n) => `★ Track ${n} every week`,
    tracked: (n) => `✓ ${n} tracked every week`,
  },
  fr: {
    title: 'Trouver des mots-clés',
    tabs: ['Suggestions', 'Depuis une page', 'Depuis un concurrent', 'Depuis une idée'],
    qLabel: 'Question IA',
    question: 'Quel est le meilleur casque à réduction de bruit pour les longs vols ?',
    head: ['Mot-clé', 'Recherches', 'Difficulté', 'Votre position', 'Meilleur concurrent'],
    sub: 'FR · mois',
    rows: [
      ['meilleur casque avion', 8100, 'Moyenne', '#11', 'Bose #2', '#E0A030'],
      ['casque réduction de bruit voyage', 6600, 'Moyenne', '#6', 'Bose #3', '#E0A030'],
      ['casque confortable pour avion', 1900, 'Facile', '–', 'Apple #5', '#3E9A6E'],
    ],
    zone: 'France',
    selected: (n) => `${n} sélectionnée${n > 1 ? 's' : ''}`,
    track: (n) => `★ Suivre ${n} chaque semaine`,
    tracked: (n) => `✓ ${n} suivies chaque semaine`,
  },
};

const GRID = '20px minmax(0, 1fr) 62px 86px 70px 104px';

function compactNum(n, lang) {
  if (n >= 1000) {
    const k = Math.round(n / 100) / 10;
    return `${lang === 'fr' ? String(k).replace('.', ',') : k}k`;
  }
  return String(n);
}

function Difficulty({ label, easy }) {
  const c = easy ? '#16a34a' : '#d97706';
  const on = easy ? 1 : 2;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2, height: 14 }}>
        {[6, 10, 14].map((h, i) => (
          <span key={h} style={{ display: 'inline-block', width: 4, height: h, borderRadius: 1, background: i < on ? c : '#e4e4e7' }} />
        ))}
      </span>
      <span style={{ fontSize: 12, fontWeight: 500, color: c }}>{label}</span>
    </span>
  );
}

function Box({ on }) {
  return on ? (
    <span aria-hidden="true" style={{ width: 16, height: 16, borderRadius: 4, background: '#0062FF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
    </span>
  ) : (
    <span aria-hidden="true" style={{ width: 16, height: 16, borderRadius: 4, border: '1.5px solid #c4c4c8', background: '#ffffff', display: 'inline-block', boxSizing: 'border-box' }} />
  );
}

export default function KeywordsHomeDemo() {
  const { lang } = useLang();
  const c = COPY[lang] || COPY.en;
  const [t, ref] = useDemoClock(CYCLE);
  const fade = clamp01((CYCLE - 200 - t) / 300) * (t >= FADE_AT ? clamp01(1 - (t - FADE_AT) / 300) : 1);

  const typed = c.question.slice(0, Math.round(c.question.length * clamp01((t - Q_START) / (Q_END - Q_START))));
  const ticked = TICK_AT.filter((at) => t >= at).length;
  const pressed = t >= PRESS_AT;
  // The Track button breathes once its searches are ticked, until pressed.
  const pulse = ticked === 2 && !pressed ? 0.5 + 0.5 * Math.sin(((t - TICK_AT[1]) / 600) * Math.PI) : 0;

  return (
    <div ref={ref} className="kw-app kwd" style={{ opacity: fade }}>
      <div className="kwd-top">
        <span className="kwd-title">{c.title}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3F3F46" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
      </div>
      <div className="kwd-body">
        <div className="kwd-tabs">
          {c.tabs.map((label, i) => (
            <span key={label} className={i === 0 ? 'on' : ''}>
              {label}
              {i === 0 && <span className="kwd-badge">2</span>}
            </span>
          ))}
        </div>
        <span className="kwd-q">
          <span className="kwd-q-label">{c.qLabel}</span>
          <span className="kwd-q-text">
            “{typed}
            {t < Q_END + 400 && <span className="kwd-caret" style={{ opacity: Math.floor(t / 420) % 2 ? 0 : 1 }}>|</span>}
            {t >= Q_END && '”'}
          </span>
        </span>
        <div className="kwd-table">
          <div className="kwd-row kwd-head" style={{ gridTemplateColumns: GRID }}>
            <span />
            <span>{c.head[0]}</span>
            <span className="kwd-num"><span>{c.head[1]}</span><small>{c.sub}</small></span>
            <span>{c.head[2]}</span>
            <span>{c.head[3]}</span>
            <span>{c.head[4]}</span>
          </div>
          {c.rows.map(([kw, vol, diff, pos, comp, color], i) => {
            const at = ROW_AT[i];
            const n = Math.round(vol * easeOut((t - at) / 900));
            return (
              <div key={kw} className="kwd-row" style={{ gridTemplateColumns: GRID, ...enter(t, at, Infinity, 380), background: i < ticked ? '#F5F9FF' : 'transparent' }}>
                <span><Box on={i < ticked} /></span>
                <span className="kwd-kw">{kw}</span>
                <span className="kwd-num kwd-strong">{compactNum(n, lang)}</span>
                <span><Difficulty label={diff} easy={i === 2} /></span>
                <span className={pos === '–' ? 'kwd-muted' : 'kwd-strong'}>{pos}</span>
                <span className="kwd-comp"><i style={{ background: color }} />{comp}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="kwd-foot">
        <span className="kwd-zone">Zone <span>{c.zone}</span></span>
        <span className="kwd-muted">{c.selected(ticked)}</span>
        <span
          className={`kwd-track${pressed ? ' is-done' : ''}`}
          style={{ opacity: ticked ? 1 : 0.45, boxShadow: `0 0 0 ${Math.round(pulse * 5)}px rgba(0,98,255,${(0.18 * pulse).toFixed(2)})` }}
        >
          {pressed ? c.tracked(2) : c.track(Math.max(ticked, 2))}
        </span>
      </div>
    </div>
  );
}
