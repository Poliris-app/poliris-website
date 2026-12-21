// When each blog post was last changed, per language: shown as "Updated
// <date>" next to the publication date and published as dateModified.
// Dates are the last commit that touched the post's page file. Update the
// date when you change a post's copy (not for code-only refactors).
// The comparison post keeps its own date in polirisComparison.*.js.
export const POSTS_UPDATED = {
  en: {
    'why-seo-is-the-cornerstone-of-geo-success': '2026-12-15',
    'death-of-traditional-search-geo-priority': '2026-11-27',
    'entity-based-seo': '2026-12-09',
    'beyond-keywords-ai-content-generation': '2026-12-09',
    'blueprint-for-high-visibility-content': '2026-11-27',
    'ai-brand-visibility-strategies': '2026-12-17',
    'ai-content-optimization-brand-visibility': '2026-12-09',
    'ranking-on-google-but-not-cited-by-ai': '2026-12-16',
    'generative-engine-optimization-tools': '2026-12-17',
    'ai-visibility-tracking': '2026-12-18',
  },
  fr: {
    'why-seo-is-the-cornerstone-of-geo-success': '2026-12-15',
    'death-of-traditional-search-geo-priority': '2026-12-09',
    'entity-based-seo': '2026-12-09',
    'beyond-keywords-ai-content-generation': '2026-12-09',
    'blueprint-for-high-visibility-content': '2026-11-27',
    'ai-brand-visibility-strategies': '2026-12-17',
    'ai-content-optimization-brand-visibility': '2026-12-09',
    'ranking-on-google-but-not-cited-by-ai': '2026-12-16',
    'generative-engine-optimization-tools': '2026-12-17',
    'ai-visibility-tracking': '2026-12-18',
  },
};

/** ISO date a post was last updated in this language, or null. */
export const postUpdatedOf = (lang, slug) => POSTS_UPDATED[lang]?.[slug] ?? null;
