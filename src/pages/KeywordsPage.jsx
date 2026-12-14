import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../keywords-florian.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import CtaBand from '../components/CtaBand';
import RelatedLinks from '../components/RelatedLinks';
import { KEYWORDS_BODY } from '../content/keywordsFlorian';
import { useLang } from '../contexts/LangContext';
import { faqPageNode } from '../lib/schema';

const HL = ({ children }) => <span className="hl">{children}</span>;

export default function KeywordsPage() {
  const { t, lang } = useLang();
  const k = (key) => t(`kwd.${key}`);
  const faqSchema = faqPageNode(lang, 'keywords', k('faq')?.items);

  /* Reveal-on-scroll, as on the other product pages. */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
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
    <div className="kw2-page">
      <Seo page="keywords" schema={[faqSchema]} />
      <Navbar />
      <main>
        <Hero
          eyebrow={k('hero.eyebrow')}
          title={<>{k('hero.titlePre')}<br /><HL>{k('hero.titleHl')}</HL></>}
          lead={k('hero.lead')}
          primaryCta={k('hero.primaryCta')}
          secondaryCta={k('hero.secondaryCta')}
          showAiBand={false}
        />

        {/* Dashboard, tour and the four steps (Florian's design). */}
        <div
          className="kwf kwp"
          dangerouslySetInnerHTML={{ __html: KEYWORDS_BODY[lang] || KEYWORDS_BODY.en }}
        />

        <section className="home-faq" id="faq">
          <div className="container home-faq__inner">
            <div className="sec-head reveal">
              <div className="eyebrow">{k('faq.eyebrow')}</div>
              <h2 className="sec-h2">{k('faq.h2Pre')} <HL>{k('faq.h2Hl')}</HL></h2>
            </div>
            <div className="home-faq__list reveal">
              {k('faq.items').map((item) => (
                <details key={item.q} className="home-faq__item">
                  <summary className="home-faq__q">
                    <span>{item.q}</span>
                    <span className="home-faq__icon" aria-hidden="true">+</span>
                  </summary>
                  <p className="home-faq__a">{item.a}</p>
                </details>
              ))}
            </div>
            <Link to={`/${lang}/faqs`} className="home-faq__all">{t('home.faq').allLink} →</Link>
          </div>
        </section>

        <RelatedLinks page="keywords" variant="band" comparison />

        <CtaBand
          heading={k('cta.heading')}
          lead={k('cta.lead')}
          primaryCta={k('cta.primaryCta')}
          secondaryCta={k('cta.secondaryCta')}
        />
      </main>
      <Footer />
    </div>
  );
}
