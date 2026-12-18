import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import CtaBand from '../components/CtaBand';
import useReveal from '../hooks/useReveal';
import { useLang } from '../contexts/LangContext';
import { withBlogCards } from '../content/blog-cards';
import HubIntro from '../components/HubIntro';
import '../blog.css';

// Cover images, by post slug. Files live in public/Blogs/covers as
// <slug>-640.webp and <slug>-1100.webp, cut from the 1280x720 sources in
// public/Blogs (all 16:9, so 640x360 and 1100x619). `pos` is an optional
// crop focus inside the 16:10 card frame.
// Not in the locale files on purpose: an image is not a translation, and
// Tolgee merges blog.posts by index.
const COVERS = {
  'why-seo-is-the-cornerstone-of-geo-success': {
    alt: {
      en: 'Three stone blocks stacked into a stepped foundation under a clear sky',
      fr: 'Trois blocs de pierre empilés en fondation à degrés sous un ciel clair',
    },
  },
  'beyond-keywords-ai-content-generation': {
    alt: {
      en: 'Scattered letter tiles beside a closed leather-bound book',
      fr: 'Des lettres en bois éparpillées à côté d’un livre relié en cuir',
    },
  },
  'blueprint-for-high-visibility-content': {
    alt: {
      en: 'Neatly layered sheets of cream and blue paper',
      fr: 'Des feuilles de papier crème et bleues superposées avec soin',
    },
  },
  'death-of-traditional-search-geo-priority': {
    pos: '85% 50%',
    alt: {
      en: 'An old card catalog drawer pulled open in the dark',
      fr: 'Un vieux tiroir de fichier bibliothécaire ouvert dans la pénombre',
    },
  },
  'entity-based-seo': {
    alt: {
      en: 'A ball-and-stick model of linked nodes with one blue node at its center',
      fr: 'Un modèle de nœuds reliés par des tiges, avec un nœud bleu au centre',
    },
  },
  'ai-brand-visibility-strategies': {
    pos: '70% 50%',
    alt: {
      en: 'Warm light spilling across the floor from an open doorway',
      fr: 'Une lumière chaude qui se répand au sol depuis une porte ouverte',
    },
  },
  'poliris-comparison': {
    alt: {
      en: 'Calipers, rulers, a protractor and other measuring tools laid side by side',
      fr: 'Pieds à coulisse, règles, rapporteur et autres outils de mesure alignés',
    },
  },
  'ai-content-optimization-brand-visibility': {
    alt: {
      en: 'A grid of dark cubes with one cube glowing white',
      fr: 'Une grille de cubes sombres dont un seul brille en blanc',
    },
  },
  'ranking-on-google-but-not-cited-by-ai': {
    alt: {
      en: 'A row of wooden blocks by height, with a blue pin on a short block, not the tallest',
      fr: 'Blocs de bois rangés par hauteur, une punaise bleue sur un bloc bas, pas le plus haut',
    },
  },
  'generative-engine-optimization-tools': {
    pos: '60% 50%',
    alt: {
      en: 'Five wooden magnifying glasses in a row, one with a blue lens set slightly apart',
      fr: 'Cinq loupes en bois alignées, dont une à verre bleu légèrement à l’écart',
    },
  },
  'ai-visibility-tracking': {
    alt: {
      en: 'A wooden pegboard laid out like a weekly log, with one row of blue pegs',
      fr: 'Un tableau à chevilles en bois, tel un relevé hebdomadaire, avec une rangée de chevilles bleues',
    },
  },
};

// The post's cover image, or for a post without one, a flat ink panel with
// its topic. `lead` is the large lead story at the top (loaded eagerly).
function Cover({ post, lang, lead = false }) {
  const c = COVERS[post.slug];
  const base = `/Blogs/covers/${post.slug}`;
  return (
    <div className={`blog-cover${lead ? ' blog-cover--lead' : ''}${c ? '' : ' blog-cover--plain'}`}>
      {c ? (
        <>
          <img
            src={`${base}-640.webp`}
            srcSet={`${base}-640.webp 640w, ${base}-1100.webp 1100w`}
            sizes={lead ? '(max-width: 880px) 100vw, 600px' : '(max-width: 560px) 100vw, (max-width: 880px) 50vw, 340px'}
            width="640"
            height="360"
            alt={c.alt[lang] ?? c.alt.en}
            loading={lead ? 'eager' : 'lazy'}
            decoding="async"
            style={c.pos ? { objectPosition: c.pos } : undefined}
          />
          <span className="blog-cover-tag">{post.label}</span>
        </>
      ) : (
        <span className="blog-cover-label">{post.label}</span>
      )}
    </div>
  );
}

export default function BlogPage() {
  useReveal();
  const { t, lang } = useLang();
  const [search, setSearch] = useState('');
  const [filterIdx, setFilterIdx] = useState(0);

  const bh      = t('blog.hero');
  const bcta    = t('blog.cta');
  const cats    = t('blog.categories');
  const rawPosts = withBlogCards(t('blog.posts'), lang);
  // Sort by dateValue (not array position): the array's own order has to stay
  // stable for the Tolgee live-translation overlay, which merges blog.posts
  // by index (see LangContext.jsx deepMerge) — so newly added posts get
  // appended rather than inserted at the front. dateValue is a plain ISO
  // string Tolgee doesn't manage, so sorting by it is what actually puts the
  // newest post first on the page regardless of where it sits in the file.
  const sortedPosts = [...rawPosts].sort((a, b) => (b.dateValue ?? '').localeCompare(a.dateValue ?? ''));
  const filtered = sortedPosts.filter(p => {
    const matchCat = filterIdx === 0 || p.category === cats[filterIdx];
    const q = search.toLowerCase();
    const matchSearch = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  // One post leads, large, when the full list is shown: one marked
  // `featured` if any, else the newest post that has a cover image (a lead
  // without a picture is a big empty panel), else the newest. The rest stay
  // in date order below. While filtering or searching, every match is a
  // plain card.
  const showFeatured = filterIdx === 0 && !search && filtered.length > 0;
  const featured = showFeatured
    ? filtered.find(p => p.featured) ?? filtered.find(p => COVERS[p.slug]) ?? filtered[0]
    : null;
  const grid = featured ? filtered.filter(p => p !== featured) : filtered;
  const postUrl = (p) => (p.slug ? `/${lang}/blog/${p.slug}` : '#');

  return (
    <div>
      <Seo page="blog" />
      <Navbar />
      <main>
        <Hero
          eyebrow={bh.eyebrow}
          title={bh.title}
          lead={bh.lead}
          primaryCta={bh.primaryCta}
          secondaryCta={bh.secondaryCta}
          showAiBand={false}
        />

        <section className="blog-sec">
          <div className="blog-wrap">
            <HubIntro hub="blog" />

            {/* Filter bar */}
            <div className="blog-filter-bar">
              <div className="blog-search">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>
                </svg>
                <input
                  type="text"
                  placeholder={t('blog.searchPlaceholder')}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <div className="blog-pills">
                {cats.map((cat, i) => (
                  <button
                    key={cat}
                    className={`blog-pill${filterIdx === i ? ' blog-pill--active' : ''}`}
                    onClick={() => setFilterIdx(i)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Lead story: the newest post */}
            {featured && (
              <Link key={`lead-${filterIdx}`} to={postUrl(featured)} className="blog-featured">
                <Cover post={featured} lang={lang} lead />
                <div className="blog-featured-body">
                  <p className="blog-kicker">
                    <span className="blog-kicker-topic">{featured.label}</span>
                    <time dateTime={featured.dateValue}>{featured.date}</time>
                  </p>
                  <h2 className="blog-featured-title">{featured.title}</h2>
                  <p className="blog-featured-desc">{featured.desc}</p>
                  <span className="blog-read">{t('blog.readArticle')}</span>
                </div>
              </Link>
            )}

            {/* Grid */}
            {grid.length > 0 ? (
              <div className="blog-grid" key={`grid-${filterIdx}`}>
                {/* Keyed on the category so a filter change replays the entrance. */}
                {grid.map((post, i) => (
                  <Link key={post.id} to={postUrl(post)} className="blog-card" style={{ '--i': Math.min(i, 8) }}>
                    <Cover post={post} lang={lang} />
                    <div className="blog-card-body">
                      <time className="blog-card-date" dateTime={post.dateValue}>{post.date}</time>
                      {/* h2, not h3: each card is a top-level item of the
                          list under the page's h1. As an h3 the page ran
                          h1 -> h3 with no h2 between them, which is the
                          "H2: Non-Sequential" flag. Size comes from the
                          class, so this changes the outline only. */}
                      <h2 className="blog-card-title">{post.title}</h2>
                      <p className="blog-card-desc">{post.desc}</p>
                      <span className="blog-read blog-read--card">{t('blog.readArticle')}</span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              !featured && <p className="blog-empty">{t('blog.noResults')}</p>
            )}

          </div>
        </section>

        <CtaBand
          heading={bcta.heading}
          lead={bcta.lead}
          primaryCta={bcta.primaryCta}
          secondaryCta={bcta.secondaryCta}
          note={bcta.note}
        />
      </main>
      <Footer />
    </div>
  );
}
