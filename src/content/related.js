// Internal links between product pages, documentation chapters and blog
// posts, keyed by page. RelatedLinks.jsx renders them as plain <a href>
// links in the prerendered HTML.
//
// Why: Search Console showed most blog posts as "Crawled - currently not
// indexed" and most docs chapters as "Discovered - currently not indexed".
// Those pages were linked only from the blog index or the docs navigation,
// which tells search engines they matter little. Each link here is a
// topical match: a reader of the first page has a reason to open the second.
//
// Keys: product page keys from src/seo.js PAGE_SLUGS, or "blog/<slug>".
// docs: chapter slugs (src/content/docs-structure.js); posts: blog slugs
// (src/seo.js BLOG_POST_SLUGS), or { slug, anchor } to set the link text
// instead of the post's card title (anchor: a string, or { en, fr }); product: a product page key.
// A post missing in a language (src/seo.js POST_LANGS) is skipped there.
export const RELATED = {
  visibility: {
    docs: ['ai-reputation', 'citations', 'glossary'],
    posts: [
      'ai-brand-visibility-strategies',
      { slug: 'ai-visibility-tracking', anchor: { en: 'AI visibility tracking: a step-by-step guide', fr: 'Suivi de la visibilité IA : le guide pas à pas' } },
      { slug: 'ranking-on-google-but-not-cited-by-ai', anchor: { en: 'Why a page that ranks isn\'t cited by AI', fr: "Pourquoi une page bien classée n'est pas citée par l'IA" } },
      { slug: 'generative-engine-optimization-tools', anchor: { en: "Generative engine optimization tools: a buyer's guide", fr: 'Outils GEO : le guide pour bien choisir' } },
      'ai-content-optimization-brand-visibility',
      'entity-based-seo',
    ],
  },
  sentiment: {
    docs: ['ai-reputation', 'key-concepts'],
    posts: ['ai-brand-visibility-strategies', 'death-of-traditional-search-geo-priority'],
  },
  'technical-audit': {
    docs: ['technical-audit', 'technical-fixes', 'test-reference'],
    posts: [
      { slug: 'ranking-on-google-but-not-cited-by-ai', anchor: { en: 'Ranking but not cited by AI', fr: "Positionné mais pas cité par l'IA" } },
      'why-seo-is-the-cornerstone-of-geo-success',
      'entity-based-seo',
    ],
  },
  keywords: {
    docs: ['keywords', 'ai-reputation'],
    posts: ['beyond-keywords-ai-content-generation', 'why-seo-is-the-cornerstone-of-geo-success'],
  },
  ads: {
    docs: ['ads', 'credits'],
    posts: ['ai-brand-visibility-strategies'],
  },
  'content-writing': {
    docs: ['content', 'keywords'],
    posts: ['ai-content-optimization-brand-visibility', 'ai-brand-visibility-strategies', 'beyond-keywords-ai-content-generation'],
  },
  pricing: {
    docs: ['credits', 'getting-started'],
    posts: [],
  },

  'blog/why-seo-is-the-cornerstone-of-geo-success': {
    product: 'technical-audit',
    docs: ['technical-audit'],
    posts: ['entity-based-seo', 'death-of-traditional-search-geo-priority'],
  },
  'blog/death-of-traditional-search-geo-priority': {
    product: 'visibility',
    docs: ['ai-reputation'],
    posts: ['why-seo-is-the-cornerstone-of-geo-success', 'ai-brand-visibility-strategies'],
  },
  'blog/entity-based-seo': {
    product: 'visibility',
    docs: ['citations'],
    posts: [
      'why-seo-is-the-cornerstone-of-geo-success',
      { slug: 'ranking-on-google-but-not-cited-by-ai', anchor: { en: 'Ranking on Google but not cited by AI', fr: "Positionné sur Google mais pas cité par l'IA" } },
      'blueprint-for-high-visibility-content',
    ],
  },
  'blog/beyond-keywords-ai-content-generation': {
    product: 'content-writing',
    docs: ['content'],
    posts: ['blueprint-for-high-visibility-content', 'ai-content-optimization-brand-visibility'],
  },
  'blog/blueprint-for-high-visibility-content': {
    product: 'content-writing',
    docs: ['content'],
    posts: ['beyond-keywords-ai-content-generation', 'ai-content-optimization-brand-visibility'],
  },
  'blog/ai-brand-visibility-strategies': {
    product: 'visibility',
    docs: ['ai-reputation'],
    posts: ['ranking-on-google-but-not-cited-by-ai', 'ai-content-optimization-brand-visibility', 'death-of-traditional-search-geo-priority', 'entity-based-seo'],
  },
  'blog/poliris-comparison': {
    product: 'pricing',
    docs: ['getting-started'],
    posts: ['generative-engine-optimization-tools', 'ai-brand-visibility-strategies'],
  },
  'blog/ai-content-optimization-brand-visibility': {
    product: 'content-writing',
    docs: ['content'],
    posts: [
      'ai-brand-visibility-strategies',
      { slug: 'ranking-on-google-but-not-cited-by-ai', anchor: { en: 'Why ranking pages still miss AI citations', fr: "Pourquoi une page bien positionnée n'est pas citée" } },
      'beyond-keywords-ai-content-generation',
      'blueprint-for-high-visibility-content',
    ],
  },
  'blog/ranking-on-google-but-not-cited-by-ai': {
    product: 'technical-audit',
    docs: ['test-reference', 'citations'],
    posts: ['ai-brand-visibility-strategies', 'entity-based-seo', 'ai-content-optimization-brand-visibility'],
  },
  'blog/generative-engine-optimization-tools': {
    product: 'visibility',
    docs: ['citations', 'ai-reputation'],
    posts: ['poliris-comparison', 'ranking-on-google-but-not-cited-by-ai', 'ai-brand-visibility-strategies'],
  },
  'blog/ai-visibility-tracking': {
    product: 'visibility',
    docs: ['ai-reputation', 'citations'],
    posts: ['ai-brand-visibility-strategies', 'generative-engine-optimization-tools', 'ranking-on-google-but-not-cited-by-ai'],
  },
};
