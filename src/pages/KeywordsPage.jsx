import { useEffect } from 'react';
import '../visibility.css';
import '../keywords.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import CtaBand from '../components/CtaBand';
import ComparisonLink from '../components/ComparisonLink';
import RelatedLinks from '../components/RelatedLinks';
import {
  KeywordsDashboard,
  KeywordsTable,
  NextSteps,
  AgainstCompetitors,
  CompetitorGaps,
  CityCompare,
  SearchPanel,
} from '../components/KeywordsMockups';
import { useLang } from '../contexts/LangContext';

const HL = ({ children }) => <span className="hl">{children}</span>;

/* Section ids, in the order of the tour cards. */
const SECTIONS = ['list', 'wins', 'rivals', 'local', 'ai', 'ivy'];

/* Lucide icons of the tour cards (list, zap, swords, map-pin, sparkles,
   message-square). */
const TOUR_ICONS = [
  <><path d="M3 12h.01" /><path d="M3 18h.01" /><path d="M3 6h.01" /><path d="M8 12h13" /><path d="M8 18h13" /><path d="M8 6h13" /></>,
  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
  <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M7 16h8" /><path d="M7 11h12" /><path d="M7 6h3" /></>,
  <><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />,
  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
];

/* Icons of the "Quick wins" points (file-pen, pen-line, refresh-cw). */
const WIN_ICONS = [
  <><path d="M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" /></>,
  <><path d="M12 20h9" /><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" /></>,
  <><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></>,
];

function Svg({ children, size = 20 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
  );
}

function Head({ copy, mid = false }) {
  return (
    <div className={`adv-head${mid ? ' mid' : ''} reveal`}>
      <div className="eyebrow">{copy.eyebrow}</div>
      <h2>{copy.h2Pre} <HL>{copy.h2Hl}</HL></h2>
      <p className="lead">{copy.lead}</p>
    </div>
  );
}

export default function KeywordsPage() {
  const { t } = useLang();
  const k = (key) => t(`keywords.${key}`);
  const ivy = k('ivy');
  const base = import.meta.env.BASE_URL;

  /* Reveal-on-scroll, as on the other product pages. */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="vis-page kw-page">
      <Seo page="keywords" />
      <Navbar />
      <main>

        {/* ======================== HERO ======================== */}
        <Hero
          eyebrow={k('hero.eyebrow')}
          title={<>{k('hero.titlePre')}<br /><HL>{k('hero.titleHl')}</HL></>}
          lead={k('hero.lead')}
          primaryCta={k('hero.primaryCta')}
          secondaryCta={k('hero.secondaryCta')}
          note={k('hero.note')}
          showAiBand={false}
        />

        {/* ======================== DASHBOARD ======================== */}
        <div className="dash-wrap">
          <div className="wrap reveal">
            <div className="dash-cap"><span className="eyebrow">{k('insideDash')}</span></div>
            <KeywordsDashboard />
          </div>
        </div>

        {/* ======================== TOUR ======================== */}
        <section style={{ background: 'var(--surface-2)', paddingTop: 84, paddingBottom: 84 }}>
          <div className="wrap">
            <div className="sec-head mid reveal">
              <div className="eyebrow">{k('whatsInside.eyebrow')}</div>
              <h2>{k('whatsInside.h2Pre')} <HL>{k('whatsInside.h2Hl')}</HL></h2>
              <p className="lead">{k('whatsInside.lead')}</p>
            </div>
            <div className="tour tour--3 reveal">
              {k('tourCards').map((card, i) => (
                <a key={SECTIONS[i]} href={`#${SECTIONS[i]}`} className="tcard">
                  <div className="tcard-top">
                    <div className="ic"><Svg>{TOUR_ICONS[i]}</Svg></div>
                    <div className="num">0{i + 1}</div>
                  </div>
                  <h3>{card.h3}</h3>
                  <p>{card.p}</p>
                  <span className="jump">{k('seeBelow')} <span className="arr"><Svg size={14}><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></Svg></span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 01 · LIST ======================== */}
        <section id="list">
          <div className="wrap">
            <Head copy={k('list')} mid />
            <div className="kw-visual reveal">
              <KeywordsTable />
            </div>
          </div>
        </section>

        {/* ======================== 02 · QUICK WINS ======================== */}
        <section id="wins" style={{ background: 'var(--surface-2)' }}>
          <div className="wrap">
            <div className="kw-duo">
              <div>
                <Head copy={k('wins')} />
                <ul className="kw-points reveal">
                  {k('wins.points').map((pt, i) => (
                    <li key={pt.tt}>
                      <span className="ic"><Svg>{WIN_ICONS[i]}</Svg></span>
                      <span><span className="tt">{pt.tt}</span><span className="dd">{pt.dd}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal"><NextSteps /></div>
            </div>
          </div>
        </section>

        {/* ======================== 03 · COMPETITORS ======================== */}
        <section id="rivals">
          <div className="wrap">
            <Head copy={k('rivals')} mid />
            <div className="kw-pair reveal">
              <AgainstCompetitors standalone />
              <CompetitorGaps />
            </div>
          </div>
        </section>

        {/* ======================== 04 · YOUR CITY ======================== */}
        <section id="local" style={{ background: 'var(--surface-2)' }}>
          <div className="wrap">
            <Head copy={k('local')} mid />
            <div className="reveal">
              <CityCompare />
            </div>
          </div>
        </section>

        {/* ======================== 05 · GOOGLE AND AI ======================== */}
        <section id="ai">
          <div className="wrap">
            <div className="kw-duo">
              <Head copy={k('ai')} />
              <div className="reveal"><SearchPanel /></div>
            </div>
          </div>
        </section>

        {/* ======================== 06 · IVY ======================== */}
        <section id="ivy">
          <div className="dark reveal">
            <div className="wrap">
              <div className="inner">
                <div className="nora-grid">
                  <div className="vis-agent-body">
                    <div className="agent-pill">
                      <span className="sp">
                        <img loading="lazy" decoding="async" src={`${base}Illustrations/ivy.webp`} alt="Ivy" width="828" height="945" />
                      </span>
                      {ivy.agentPill}
                    </div>
                    <div className="eyebrow nora-eyebrow">{ivy.eyebrow}</div>
                    <h2>{ivy.h2}</h2>
                    <p className="lead">{ivy.lead}</p>
                    <ul className="agent-pts">
                      {ivy.points.map((pt, i) => (
                        <li key={pt.tt}>
                          <span className="ic">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              {i === 0 && <><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>}
                              {i === 1 && <><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></>}
                              {i === 2 && <polyline points="20 6 9 17 4 12" />}
                            </svg>
                          </span>
                          <span>
                            <span className="tt">{pt.tt}</span>
                            <span className="dd">{pt.dd}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="shot">
                    <span className="tab tab--live">{ivy.liveSession}</span>
                    <div className="chat chat--v2">
                      <div className="chat-hdr-v2">
                        <div className="chat-hdr-left">
                          <span className="av av--nora-v2">
                            <img loading="lazy" decoding="async" src={`${base}Illustrations/ivy.webp`} alt="Ivy" width="828" height="945" />
                          </span>
                          <div className="chat-hdr-info">
                            <span className="chat-hdr-name">Ivy</span>
                            <span className="chat-hdr-sub"><span className="chat-online-dot" />{ivy.online}</span>
                          </div>
                        </div>
                        <div className="chat-hdr-right">
                          <span className="chat-hdr-date">{ivy.chatDate}</span>
                        </div>
                      </div>
                      <div className="chat-msgs">
                        {ivy.bubbles.map((bub, i) => (
                          <div key={i} className={`chat-msg chat-msg--${bub.from === 'user' ? 'user' : 'bot'}`}>
                            {bub.from === 'user' ? (
                              <>
                                <div className="bub user" dangerouslySetInnerHTML={{ __html: bub.text }} />
                                <span className="av av--j av--sm">J</span>
                              </>
                            ) : (
                              <>
                                <span className="av av--nora-v2 av--sm">
                                  <img loading="lazy" decoding="async" src={`${base}Illustrations/ivy.webp`} alt="Ivy" width="828" height="945" />
                                </span>
                                <div className="bub bot" dangerouslySetInnerHTML={{ __html: bub.text }} />
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="plan plan--v2">
                        <div className="plan-h plan-h--v2">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
                            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
                          </svg>
                          {ivy.planTitle}
                        </div>
                        <div className="plan-items">
                          {ivy.planItems.map((item, i) => (
                            <div key={i} className="plan-item">
                              <span className="rk">{i + 1}</span>
                              <span className="t">{item.t}</span>
                              <span className={`impact ${item.impact}`}>{item.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== STAKES ======================== */}
        <section style={{ background: 'var(--surface-2)' }}>
          <div className="wrap">
            <div className="sec-head mid reveal" style={{ marginBottom: 42 }}>
              <h2>{k('stakes.h2Pre')} <HL>{k('stakes.h2Hl')}</HL></h2>
            </div>
            <div className="vstakes reveal">
              <div className="vstakes-grid">
                {k('stakes.facts').map((s) => (
                  <div key={s.n}>
                    <div className="n">{s.n}</div>
                    <div className="d">{s.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <RelatedLinks page="keywords" />
        <ComparisonLink />

        <CtaBand
          heading={k('cta.heading')}
          lead={k('cta.lead')}
          primaryCta={k('cta.primaryCta')}
          secondaryCta={k('cta.secondaryCta')}
          note={k('cta.note')}
        />

      </main>
      <Footer />
    </div>
  );
}
