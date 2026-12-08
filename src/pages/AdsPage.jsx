import { useEffect, useState } from 'react';
import '../visibility.css';
import '../keywords.css';
import '../ads.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import CtaBand from '../components/CtaBand';
import RelatedLinks from '../components/RelatedLinks';
import {
  AdsDashboard,
  AdsWall,
  AdDetail,
  RivalsChart,
  BudgetTable,
  AnalyseBar,
} from '../components/AdsMockups';
import { useLang } from '../contexts/LangContext';

const HL = ({ children }) => <span className="hl">{children}</span>;

/* Section ids, in the order of the tour cards. */
const SECTIONS = ['wall', 'detail', 'rivals', 'budget', 'any'];

/* Lucide icons of the tour cards (layout-grid, scan-eye, chart-line,
   wallet, globe). */
const TOUR_ICONS = [
  <><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></>,
  <><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><circle cx="12" cy="12" r="1" /><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" /></>,
  <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="m19 9-5 5-4-4-3 3" /></>,
  <><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /></>,
  <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></>,
];

/* Icons of the ad-detail points (calendar, users, hand-coins). */
const DETAIL_ICONS = [
  <><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></>,
  <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  <><path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" /><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" /><path d="m2 16 6 6" /><circle cx="16" cy="9" r="2.9" /><circle cx="6" cy="5" r="3" /></>,
];

/* Icons of the audience cards (megaphone, briefcase). */
const AUDIENCE_ICONS = [
  <><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /><path d="M8 6v8" /></>,
  <><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" /></>,
];

/* Where the ads come from, under the hero: the platforms' own marks,
   to say which places are read (not a partner badge). */
function Platforms({ label }) {
  return (
    <div className="ads-platforms">
      <span className="ads-platforms-label">{label}</span>
      <span className="ads-platform">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8.1z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>
        Google
      </span>
      <span className="ads-platform">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.4 19.5v-6h2l.3-2.4h-2.3V9.6c0-.7.2-1.2 1.2-1.2h1.2V6.3a16 16 0 0 0-1.8-.1c-1.8 0-3 1.1-3 3.1v1.8H9v2.4h2v6z"/></svg>
        Facebook
      </span>
      <span className="ads-platform">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><defs><linearGradient id="ads-ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FEDA75"/><stop offset=".35" stopColor="#FA7E1E"/><stop offset=".6" stopColor="#D62976"/><stop offset="1" stopColor="#4F5BD5"/></linearGradient></defs><rect x="1" y="1" width="22" height="22" rx="6.5" fill="url(#ads-ig)"/><rect x="6" y="6" width="12" height="12" rx="3.8" fill="none" stroke="#fff" strokeWidth="1.8"/><circle cx="12" cy="12" r="2.9" fill="none" stroke="#fff" strokeWidth="1.8"/><circle cx="16.3" cy="7.7" r="1" fill="#fff"/></svg>
        Instagram
      </span>
    </div>
  );
}

/* The FAQ accordion, as on the Content Writing page. */
function FaqAccordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="ads-faq reveal">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
            <button type="button" className="faq-q" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
              <span className="faq-num">0{i + 1}</span>
              <span className="faq-qtxt">{item.q}</span>
              <span className="faq-chevron"><Svg size={16}><path d="m6 9 6 6 6-6" /></Svg></span>
            </button>
            <div className="faq-body"><p className="faq-a">{item.a}</p></div>
          </div>
        );
      })}
    </div>
  );
}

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

export default function AdsPage() {
  const { t } = useLang();
  const a = (key) => t(`ads.${key}`);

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
    <div className="vis-page kw-page ads-page">
      <Seo page="ads" />
      <Navbar />
      <main>

        {/* ======================== HERO ======================== */}
        <Hero
          eyebrow={a('hero.eyebrow')}
          title={<>{a('hero.titlePre')}<br /><HL>{a('hero.titleHl')}</HL></>}
          lead={a('hero.lead')}
          primaryCta={a('hero.primaryCta')}
          secondaryCta={a('hero.secondaryCta')}
          note={a('hero.note')}
          showAiBand={false}
          websiteCapture={a('hero.capture')}
          bottom={<Platforms label={a('hero.platformsLabel')} />}
        />

        {/* ======================== DASHBOARD ======================== */}
        <div className="dash-wrap">
          <div className="wrap reveal">
            <div className="dash-cap"><span className="eyebrow">{a('insideDash')}</span></div>
            <AdsDashboard />
          </div>
        </div>

        {/* ======================== TOUR ======================== */}
        <section style={{ background: 'var(--surface-2)', paddingTop: 84, paddingBottom: 84 }}>
          <div className="wrap">
            <div className="sec-head mid reveal">
              <div className="eyebrow">{a('whatsInside.eyebrow')}</div>
              <h2>{a('whatsInside.h2Pre')} <HL>{a('whatsInside.h2Hl')}</HL></h2>
              <p className="lead">{a('whatsInside.lead')}</p>
            </div>
            <div className="tour tour--3 reveal">
              {a('tourCards').map((card, i) => (
                <a key={SECTIONS[i]} href={`#${SECTIONS[i]}`} className="tcard">
                  <div className="tcard-top">
                    <div className="ic"><Svg>{TOUR_ICONS[i]}</Svg></div>
                    <div className="num">0{i + 1}</div>
                  </div>
                  <h3>{card.h3}</h3>
                  <p>{card.p}</p>
                  <span className="jump">{a('seeBelow')} <span className="arr"><Svg size={14}><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></Svg></span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 01 · THE WALL ======================== */}
        <section id="wall">
          <div className="wrap">
            <Head copy={a('wall')} mid />
            <div className="kw-visual reveal">
              <AdsWall />
            </div>
          </div>
        </section>

        {/* ======================== 02 · EACH AD ======================== */}
        <section id="detail" style={{ background: 'var(--surface-2)' }}>
          <div className="wrap">
            <div className="kw-duo">
              <div>
                <Head copy={a('detail')} />
                <ul className="kw-points reveal">
                  {a('detail.points').map((pt, i) => (
                    <li key={pt.tt}>
                      <span className="ic"><Svg>{DETAIL_ICONS[i]}</Svg></span>
                      <span><span className="tt">{pt.tt}</span><span className="dd">{pt.dd}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal"><AdDetail /></div>
            </div>
          </div>
        </section>

        {/* ======================== 03 · COMPETITORS ======================== */}
        <section id="rivals">
          <div className="wrap">
            <Head copy={a('rivals')} mid />
            <div className="kw-visual reveal" style={{ maxWidth: 1000, margin: '44px auto 0' }}>
              <RivalsChart />
            </div>
          </div>
        </section>

        {/* ======================== 04 · BUDGET ======================== */}
        <section id="budget" style={{ background: 'var(--surface-2)' }}>
          <div className="wrap">
            <div className="kw-duo">
              <Head copy={a('budget')} />
              <div className="reveal"><BudgetTable /></div>
            </div>
          </div>
        </section>

        {/* ======================== 05 · ANY SITE ======================== */}
        <section id="any">
          <div className="wrap">
            <div className="kw-duo">
              <Head copy={a('any')} />
              <div className="reveal"><AnalyseBar /></div>
            </div>
          </div>
        </section>

        {/* ======================== STAKES ======================== */}
        <section style={{ background: 'var(--surface-2)' }}>
          <div className="wrap">
            <div className="sec-head mid reveal" style={{ marginBottom: 42 }}>
              <h2>{a('stakes.h2Pre')} <HL>{a('stakes.h2Hl')}</HL></h2>
            </div>
            <div className="vstakes reveal">
              <div className="vstakes-grid">
                {a('stakes.facts').map((s) => (
                  <div key={s.n}>
                    <div className="n">{s.n}</div>
                    <div className="d">{s.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================== WHO IT'S FOR ======================== */}
        <section>
          <div className="wrap">
            <div className="sec-head mid reveal">
              <div className="eyebrow">{a('audience.eyebrow')}</div>
              <h2>{a('audience.h2Pre')} <HL>{a('audience.h2Hl')}</HL></h2>
            </div>
            <div className="ads-audience reveal">
              {a('audience.cards').map((card, i) => (
                <div key={card.title} className="ads-audience-card">
                  <div className="ads-audience-ic"><Svg>{AUDIENCE_ICONS[i]}</Svg></div>
                  <h3>{card.title}</h3>
                  <ul>
                    {card.points.map((pt) => (
                      <li key={pt}><Svg size={16}><path d="M20 6 9 17l-5-5" /></Svg><span>{pt}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== FAQ ======================== */}
        <section style={{ background: 'var(--surface-2)' }}>
          <div className="wrap">
            <div className="sec-head mid reveal">
              <div className="eyebrow">{a('faq.eyebrow')}</div>
              <h2>{a('faq.h2Pre')} <HL>{a('faq.h2Hl')}</HL></h2>
            </div>
            <FaqAccordion items={a('faq.items')} />
          </div>
        </section>

        <RelatedLinks page="ads" variant="band" comparison />

        <CtaBand
          heading={a('cta.heading')}
          lead={a('cta.lead')}
          primaryCta={a('cta.primaryCta')}
          secondaryCta={a('cta.secondaryCta')}
          note={a('cta.note')}
        />

      </main>
      <Footer />
    </div>
  );
}
