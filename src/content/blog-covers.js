// Illustrated cover for each blog post, by slug: which line drawing it
// shows (see MOTIFS in components/BlogCover.jsx) and the short headline
// printed on it. The headline is a 2 to 5 word hook, not the post title.
// Kept in code, not the locale files: the Tolgee sync overwrites existing
// keys and merges blog.posts by index. A post with no entry here still
// gets a cover: the default motif, with its card label as the headline.
export const BLOG_COVERS = {
  'ai-visibility-tracking': {
    motif: 'track',
    headline: { en: 'Track your AI visibility', fr: 'Suivez votre visibilité IA' },
  },
  'generative-engine-optimization-tools': {
    motif: 'tools',
    headline: { en: 'GEO tools, compared', fr: 'Les outils GEO comparés' },
  },
  'ranking-on-google-but-not-cited-by-ai': {
    motif: 'uncited',
    headline: { en: 'Ranked, but not cited', fr: 'Classé, mais pas cité' },
  },
  'ai-content-optimization-brand-visibility': {
    motif: 'cite',
    headline: { en: 'Get your content cited by AI', fr: 'Faites citer vos contenus par l’IA' },
  },
  'poliris-comparison': {
    motif: 'compare',
    headline: { en: 'Poliris, side by side', fr: 'Poliris, point par point' },
  },
  'ai-brand-visibility-strategies': {
    motif: 'chat',
    headline: { en: 'Your brand in AI answers', fr: 'Votre marque dans les réponses IA' },
  },
  'blueprint-for-high-visibility-content': {
    motif: 'layout',
    headline: { en: 'Built to be read by AI', fr: 'Pensé pour être lu par l’IA' },
  },
  'beyond-keywords-ai-content-generation': {
    motif: 'tiles',
    headline: { en: 'Beyond keywords', fr: 'Au-delà des mots-clés' },
  },
  'entity-based-seo': {
    motif: 'graph',
    headline: { en: 'From strings to things', fr: 'Des chaînes aux choses' },
  },
  'death-of-traditional-search-geo-priority': {
    motif: 'search',
    headline: { en: 'Search is now an answer', fr: 'La recherche devient réponse' },
  },
  'why-seo-is-the-cornerstone-of-geo-success': {
    motif: 'blocks',
    headline: { en: 'SEO, the base of GEO', fr: 'Le SEO, socle du GEO' },
  },
};
