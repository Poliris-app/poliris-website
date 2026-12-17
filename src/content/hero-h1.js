// Product page H1s that carry the page's main topic, so the H1 matches the
// title and description (src/seo.js). Kept in code, not in the locale files,
// because the Tolgee sync overwrites existing keys there.
// Two-part entries ({ pre, hl }) keep the hero's highlighted second half;
// plain strings render as they did before. Limits: 20-70 characters.
export const HERO_H1 = {
  en: {
    faqs: 'Poliris FAQ: pricing, credits and GEO',
    'content-writing': { pre: 'The AI content writer', hl: 'built for your brand' },
    'technical-audit': { pre: 'A technical SEO audit', hl: 'built for the AI era' },
    demo: 'Book a demo: see how AI describes your brand',
    sentiment: { pre: 'AI brand sentiment:', hl: 'see how AI describes you' },
  },
  fr: {
    faqs: 'FAQ Poliris : tarifs, crédits, GEO et visibilité IA',
    'content-writing': { pre: 'La rédaction IA', hl: 'pensée pour votre marque' },
    'technical-audit': { pre: "L'audit technique SEO", hl: "conçu pour l'ère de l'IA" },
    demo: "Démo Poliris : voyez comment l'IA vous décrit",
    sentiment: { pre: 'Sentiment de marque IA :', hl: "ce que l'IA dit de vous" },
  },
};

/** The code H1 for a page, or undefined to keep the locale one. */
export const heroH1 = (lang, page) => (HERO_H1[lang] ?? HERO_H1.en)[page];
