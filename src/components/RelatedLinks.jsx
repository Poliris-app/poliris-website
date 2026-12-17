import { Link } from 'react-router-dom';
import { useLang } from '../contexts/LangContext';
import { RELATED } from '../content/related';
import { DOC_SEO_TITLES } from '../content/docs-seo';
import { withBlogCards } from '../content/blog-cards';
import { PAGE_SLUGS } from '../seo';
import { stripBrand } from '../lib/schema';
import '../related-links.css';

// Product pages in navigation-menu order, so their names come from the menu
// (nav.productsMenu) exactly as visitors see them.
const PRODUCT_ORDER = ['visibility', 'sentiment', 'technical-audit', 'content-writing', 'keywords', 'ads'];

const href = (lang, path) => `/${lang}/${path}`;

/**
 * "Learn more" block: links from this page to related documentation
 * chapters, blog posts and the matching product page (src/content/related.js).
 * Plain links in the prerendered HTML, so crawlers follow them without JS.
 * `page`: a product page key ("visibility") or "blog/<slug>".
 * `variant`: "band" (product pages, pricing and blog posts: a full-width band
 *   of link cards near the footer) or "inline" (plain links inside a column).
 * `comparison`: adds the comparison post as its own column.
 */
export default function RelatedLinks({ page, variant = 'inline', comparison = false }) {
  const { lang, t } = useLang();
  const entry = RELATED[page];
  if (!entry) return null;

  const docTitles = DOC_SEO_TITLES[lang] ?? DOC_SEO_TITLES.en;
  const posts = withBlogCards(t('blog.posts'), lang);
  const postTitle = (slug) => {
    const p = Array.isArray(posts) ? posts.find((x) => x.slug === slug) : null;
    return p?.title ? String(p.title).replace(/\.\s*$/, '') : null;
  };
  const menu = t('nav.productsMenu');
  const productName = (key) => {
    const i = PRODUCT_ORDER.indexOf(key);
    if (i >= 0 && Array.isArray(menu) && menu[i]?.label) return menu[i].label;
    return key === 'pricing' ? t('relatedLinks.pricing') : null;
  };

  const groups = [
    {
      label: t('relatedLinks.docs'),
      items: (entry.docs ?? [])
        .filter((slug) => docTitles[slug])
        .map((slug) => ({ to: href(lang, `docs/${slug}`), text: stripBrand(docTitles[slug]) })),
    },
    {
      label: t('relatedLinks.posts'),
      items: (entry.posts ?? [])
        .map((p) => (typeof p === 'string' ? { slug: p } : p))
        .filter(({ slug }) => postTitle(slug))
        .map(({ slug, anchor }) => ({ to: href(lang, `blog/${slug}`), text: (typeof anchor === 'object' ? anchor?.[lang] : anchor) || postTitle(slug) })),
    },
    {
      label: t('relatedLinks.product'),
      items: entry.product && productName(entry.product)
        ? [{ to: href(lang, PAGE_SLUGS[entry.product]), text: productName(entry.product) }]
        : [],
    },
    // The comparison post as its own column. The link text names the other
    // tools on purpose: it is the anchor text search engines read for it.
    {
      label: t('comparisonLink.lead'),
      items: comparison
        ? [{ to: href(lang, 'blog/poliris-comparison'), text: t('comparisonLink.link') }]
        : [],
    },
  ].filter((g) => g.items.length);

  if (!groups.length) return null;

  const band = variant === 'band';
  const content = (
    <>
      <h2 id="related-links-title" className="related-links__title">{t('relatedLinks.heading')}</h2>
      <div className="related-links__groups">
        {groups.map((g) => (
          <div key={g.label} className="related-links__group">
            <p className="related-links__label">{g.label}</p>
            <ul className="related-links__list">
              {g.items.map((it) => (
                <li key={it.to}>
                  {band ? (
                    <Link to={it.to} className="related-links__card" title={it.text}>
                      <span className="related-links__text">{it.text}</span>
                      <svg className="related-links__arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                        <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  ) : (
                    <Link to={it.to} className="related-links__a">{it.text}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );

  return band ? (
    <section className="related-links related-links--band" aria-labelledby="related-links-title">
      <div className="related-links__inner">{content}</div>
    </section>
  ) : (
    <section className="related-links" aria-labelledby="related-links-title">{content}</section>
  );
}
