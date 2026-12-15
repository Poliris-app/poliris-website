import { Head } from 'vite-react-ssg';
import { useLang } from '../contexts/LangContext';
import {
  getMeta,
  canonicalUrl,
  SITE_NAME,
  SITE_URL,
  DEFAULT_LANG,
  hreflangCodes,
  pageLangs,
} from '../seo';
import { buildPageGraph, serializeGraph } from '../lib/schema';
import { postUpdatedOf } from '../content/posts-updated';

// Share/preview image (1200x630) used by Google, LinkedIn, Slack, X, etc.
// Without it Google picks an arbitrary image off the page for the thumbnail.
const OG_IMAGE = `${SITE_URL}/og-image.png`;

// Per-page <head>: title, description, canonical, hreflang alternates,
// Open Graph and Twitter cards. Also sets <html lang> for the current page.
// Drop <Seo page="..." /> at the top of each route component. Blog posts pass
// type="article" so Open Graph presents them as articles.
// `schema`: extra JSON-LD nodes for this page (FAQPage, DefinedTermSet,
// the product with offers...). `modified`: ISO date the content was last
// reviewed, when the page shows one. See src/lib/schema.js.
// `ogDescription`: a share-card description when it differs from the meta one.
// `image`: a page's own share image, { path, alt, width, height } with path
// under public/ (1200x630). Used for Open Graph, X and the BlogPosting image.
export default function Seo({ page, title: titleOverride, description: descriptionOverride, type = 'website', modified, schema = [], ogDescription, image }) {
  const { lang, t } = useLang();
  // Pages generated from content (documentation chapters, blog posts) carry
  // their own title and description rather than having an entry in src/seo.js.
  const meta = getMeta(lang, page);
  const title = titleOverride || meta.title;
  const description = descriptionOverride || meta.description;
  const canonical = canonicalUrl(lang, page);
  // Only languages the page exists in. A page in a single language (a post
  // not translated yet) has no alternates, so no hreflang at all rather than
  // one pointing at a missing /fr/ URL.
  const langs = pageLangs(page);
  const hasAlternates = langs.length > 1;
  const ogLocale = lang === 'fr' ? 'fr_FR' : 'en_US';

  // Blog posts: the publication date shown on /blog comes from blog.posts.
  const slug = page.startsWith('blog/') ? page.slice(5) : null;
  const posts = slug ? t('blog.posts') : null;
  const post = Array.isArray(posts) ? posts.find((p) => p.slug === slug) : undefined;
  // Product names exactly as the navigation menu shows them.
  const menu = t('nav.productsMenu');
  const features = Array.isArray(menu) ? menu.map((m) => m.label).filter(Boolean) : [];
  // A post that doesn't pass its own date uses src/content/posts-updated.js.
  const dateModified = modified || (slug ? postUpdatedOf(lang, slug) : null);
  const ogImage = image ? `${SITE_URL}${image.path}` : OG_IMAGE;
  const graph = buildPageGraph({ lang, page, title, description, type, modified: dateModified, post, features, image: image ? ogImage : undefined, extra: schema });

  return (
    <Head>
      <html lang={lang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* hreflang alternates: each language plus the markets it serves
          (HREFLANG_REGIONS in src/seo.js), then x-default. */}
      {hasAlternates && langs.flatMap((l) => hreflangCodes(l).map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={canonicalUrl(l, page)} />
      )))}
      {hasAlternates && <link rel="alternate" hrefLang="x-default" href={canonicalUrl(DEFAULT_LANG, page)} />}

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content={String(image?.width ?? 1200)} />
      <meta property="og:image:height" content={String(image?.height ?? 630)} />
      <meta property="og:image:alt" content={image?.alt || SITE_NAME} />

      {modified ? <meta property="article:modified_time" content={modified} /> : null}
      {type === 'article' && post?.dateValue ? <meta property="article:published_time" content={post.dateValue} /> : null}

      {/* Structured data: one graph per page, prerendered into the HTML. */}
      <script type="application/ld+json">{serializeGraph(graph)}</script>

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={ogDescription || description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={image?.alt || SITE_NAME} />
    </Head>
  );
}
