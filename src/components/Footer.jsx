import { useLang } from '../contexts/LangContext';

// Products/For teams/How-it-works are anchors into homepage sections, so
// they need the /{lang}/ prefix to work from any page, not just Home.
const FOOTER_HREFS = (lang) => [
  // The product carousel (#products) is hidden for now; the engine section
  // is where the homepage presents the products.
  `/${lang}/#engine`,
  `/${lang}/#team`,
  `/${lang}/docs`,
  `/${lang}/demo`,
  `/${lang}/blog`,
];

// "For teams" (1) is hidden for now — no section to point it at yet.
// Indices match footer.links in locales/*.js.
const HIDDEN_INDICES = new Set([1]);

// "Pricing" (3) has no page yet, so it's relabeled to Get a demo until
// one exists — reuses the same copy as the navbar's CTA.
const PRICING_INDEX = 3;

// Labels for the locale-prefixed legal links below (see LEGAL_LINKS in
// the render — hrefs are built per-lang there, same as Mentions légales).
// `labelKey` maps to footer.privacyPolicy/termsOfService.
const LEGAL_LINK_ITEMS = [
  { slug: 'privacy', labelKey: 'privacyPolicy' },
  { slug: 'terms', labelKey: 'termsOfService' },
];

export default function Footer() {
  const { lang, t } = useLang();
  const links = t('footer.links');
  const hrefs = FOOTER_HREFS(lang);

  return (
    <footer className="footer">
      <div className="footer__inner">
        <a href={`/${lang}/`} className="footer__logo">
          <img loading="lazy" decoding="async" src={`${import.meta.env.BASE_URL}Logo-Poliris-1.png`} alt="Poliris" width="218" height="54" />
        </a>
        <nav className="footer__nav">
          {links.map((label, i) => (
            !HIDDEN_INDICES.has(i) && (
              <a key={i} href={hrefs[i]} className="footer__link">
                {i === PRICING_INDEX ? t('nav.getDemo') : label}
              </a>
            )
          ))}
        </nav>
        <div className="footer__badges">
          {/* Comparateur-IA verification badge. Their monthly checker reads
              the raw HTML, so this must stay a plain prerendered link: keep
              the exact href/img, and never add rel="nofollow". Display size
              is set in CSS (.cia-badge img). */}
          <a href="https://comparateur-ia.com/outils-ia/poliris/" className="cia-badge">
            <img loading="lazy" decoding="async"
              src="https://comparateur-ia.com/wp-content/uploads/2026/08/badge-verifie-comparateur-ia.svg"
              alt="Vérifié par Comparateur-IA"
              width="180"
              height="52"
            />
          </a>
          {/* Toolradar review badge. Same rule: keep the exact href/img as
              Toolradar gave it, never rel="nofollow". Display size is set in
              CSS (.toolradar-badge img). */}
          <a href="https://toolradar.com/tools/poliris" target="_blank" rel="noopener" className="toolradar-badge">
            <img loading="lazy" decoding="async"
              src="https://toolradar.com/api/badge/poliris?type=review&style=light&v=5"
              alt="Poliris on Toolradar"
              width="280"
              height="80"
            />
          </a>
        </div>
      </div>
      <div className="footer__legal">
        <p className="footer__copy">{t('footer.copy')}</p>
        <nav className="footer__legal-nav">
          {/* Locale-prefixed directly so it navigates straight to the
              active language's page instead of round-tripping through
              the bare-URL redirects in vercel.json. */}
          {LEGAL_LINK_ITEMS.map(({ slug, labelKey }) => (
            <a key={slug} href={`/${lang}/${slug}`} className="footer__link">{t(`footer.${labelKey}`)}</a>
          ))}
          <a href={`/${lang}/mentions-legales`} className="footer__link">{t('footer.legalNotice')}</a>
        </nav>
      </div>
    </footer>
  );
}
