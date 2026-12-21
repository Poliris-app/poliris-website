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
import BlogCover from '../components/BlogCover';
import { BLOG_COVERS } from '../content/blog-covers';
import '../blog.css';

// The post's illustrated cover (components/BlogCover.jsx), with its motif
// and short headline from content/blog-covers.js. A post with no entry
// there still gets one: the default drawing, its label as the headline.
// `tint` alternates wash and ice across the grid; the lead story is deep.
function Cover({ post, lang, tint = 'wash', lead = false }) {
  const c = BLOG_COVERS[post.slug];
  return (
    <BlogCover
      motif={c?.motif}
      tint={tint}
      eyebrow={post.label}
      headline={c ? (c.headline[lang] ?? c.headline.en) : post.label}
      lead={lead}
    />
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
  // `featured` if any, else the newest. The rest stay
  // in date order below. While filtering or searching, every match is a
  // plain card.
  const showFeatured = filterIdx === 0 && !search && filtered.length > 0;
  const featured = showFeatured
    ? filtered.find(p => p.featured) ?? filtered[0]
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
                <Cover post={featured} lang={lang} tint="deep" lead />
                <div className="blog-featured-body">
                  <p className="blog-kicker">
                    <span className="blog-tag">{featured.label}</span>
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
                    <Cover post={post} lang={lang} tint={i % 2 ? 'ice' : 'wash'} />
                    <div className="blog-card-body">
                      <span className="blog-tag">{post.label}</span>
                      {/* h2, not h3: each card is a top-level item of the
                          list under the page's h1. As an h3 the page ran
                          h1 -> h3 with no h2 between them, which is the
                          "H2: Non-Sequential" flag. Size comes from the
                          class, so this changes the outline only. */}
                      <h2 className="blog-card-title">{post.title}</h2>
                      <p className="blog-card-desc">{post.desc}</p>
                      <time className="blog-card-date" dateTime={post.dateValue}>{post.date}</time>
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
