// Card title and summary for blog posts whose angle changed in code (SEO
// content batch 2). The cards on /blog and the related-links anchors read
// blog.posts, which is Tolgee-managed and still describes the old angle; the
// sync would overwrite an edit there, so the new copy lives here and wins
// over it. Remove an entry once the same copy is in Tolgee.
const NB = ' ';

export const BLOG_CARDS = {
  en: {
    'ai-brand-visibility-strategies': {
      title: 'AI Brand Visibility: How Brands Get Mentioned and Cited by AI',
      desc: 'AI brand visibility is how often ChatGPT, Gemini and Perplexity mention and cite your brand. What it is, how to measure it and what improves it.',
    },
    'ai-content-optimization-brand-visibility': {
      title: 'AI Content Optimization: How to Get Your Content Cited by AI',
      desc: 'How to optimize content so AI assistants cite it: answer the question early, keep your brand voice, use keywords naturally and review every draft.',
    },
    'entity-based-seo': {
      title: 'Entity-Based SEO: From Strings to Things in the AI Era',
      desc: 'Entity-based SEO optimizes for things, not strings: the people, products and places search engines and AI models recognize. What it is and how to start.',
    },
  },
  fr: {
    'ai-brand-visibility-strategies': {
      title: `Visibilité de marque IA${NB}: être cité par les assistants IA`,
      desc: `La visibilité de marque IA mesure à quelle fréquence ChatGPT, Gemini et Perplexity citent votre marque. Définition, mesure et leviers pour l’améliorer.`,
    },
    'ai-content-optimization-brand-visibility': {
      title: 'Optimiser vos contenus pour être cités par les assistants IA',
      desc: `Comment optimiser vos contenus pour que les assistants IA les citent${NB}: réponse en tête de page, ton de marque, mots-clés naturels et relecture humaine.`,
    },
    'entity-based-seo': {
      title: `Le SEO orienté entités${NB}: des mots-clés aux entités`,
      desc: `Le SEO orienté entités optimise pour des choses, pas des chaînes${NB}: personnes, produits et lieux que reconnaissent Google et les IA. Définition et méthode.`,
    },
  },
};

// blog.posts with the code-owned card copy applied. Keeps every other field.
export function withBlogCards(posts, lang) {
  if (!Array.isArray(posts)) return posts;
  const cards = BLOG_CARDS[lang] ?? {};
  return posts.map((p) => (cards[p.slug] ? { ...p, ...cards[p.slug] } : p));
}
