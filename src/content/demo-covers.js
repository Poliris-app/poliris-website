// "What the demo covers" section on /demo. Kept in code because the Tolgee
// sync overwrites existing locale keys. Every figure is one the site already
// publishes: 10 AI engines on every plan, 150+ checks per page and 8B+
// Google keywords (comparison post, product pages); the free plan's
// onboarding analysis and 100-page audit (docs, Credits and plans).
export const DEMO_COVERS = {
  en: {
    eyebrow: 'What the demo covers',
    heading: 'An hour on your own brand',
    lead: 'The demo runs Poliris on your brand, so the GEO scores and AI citations you see are real ones, not a sample account.',
    items: [
      { title: 'AI visibility', to: 'visibility', desc: 'How 10 AI engines, including ChatGPT, Gemini and Perplexity, mention your brand, which sources they cite and how competitors compare.' },
      { title: 'Technical audit', to: 'technical-audit', desc: 'The 150+ checks run on each page for Google and AI crawlers, and the fixes you can push live from the platform.' },
      { title: 'Keywords', to: 'keywords', desc: 'Volume and difficulty from a database of 8B+ Google keywords, with rank tracking on Google.' },
      { title: 'Action plan', to: 'docs/roadmap', desc: 'Both audits turned into a week-by-week plan, tracked on an execution board.' },
    ],
    selfServe: 'Prefer to look on your own first? The free plan includes the onboarding analysis and a 100-page technical audit.',
    selfServeLink: 'Compare plans',
  },
  fr: {
    eyebrow: 'Le contenu de la démo',
    heading: 'Une heure sur votre propre marque',
    lead: 'La démo lance Poliris sur votre marque : les scores GEO et les citations IA que vous voyez sont les vôtres, pas ceux d’un compte de démonstration.',
    items: [
      { title: 'Visibilité IA', to: 'visibility', desc: 'Comment 10 moteurs IA, dont ChatGPT, Gemini et Perplexity, citent votre marque, quelles sources ils utilisent et où se situent vos concurrents.' },
      { title: 'Audit technique', to: 'technical-audit', desc: 'Les 150+ contrôles menés sur chaque page pour Google et les robots des IA, et les correctifs à mettre en ligne depuis la plateforme.' },
      { title: 'Mots-clés', to: 'keywords', desc: 'Le volume et la difficulté issus d’une base de plus de 8 milliards de mots-clés Google, avec le suivi des positions.' },
      { title: 'Plan d’action', to: 'docs/roadmap', desc: 'Les deux audits transformés en plan semaine par semaine, suivi sur un tableau d’exécution.' },
    ],
    selfServe: 'Vous préférez découvrir seul d’abord ? Le forfait gratuit inclut l’analyse d’accueil et un audit technique de 100 pages.',
    selfServeLink: 'Comparer les forfaits',
  },
};
