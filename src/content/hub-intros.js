// Intro and "start here" links for the hub pages (/docs, /blog, /glossary).
// The hero copy above them is Tolgee-managed; this block is code-owned so the
// sync can't overwrite it. Each intro says what the hub covers and who it is
// for, in 40-60 words; each link points to a page that exists today.
const NB = ' ';

export const HUB_INTROS = {
  en: {
    docs: {
      intro: 'These guides are for the marketers, SEO specialists and agencies who use Poliris. They explain each tool step by step: how AI Reputation audits what assistants say about your brand, how the Technical Audit checks your site for crawlers, and how the Roadmap, Content and Technical Fixes turn findings into work.',
      title: 'Start here',
      links: [
        { to: 'docs/getting-started', label: 'Getting started', note: 'Run your first analysis for free' },
        { to: 'docs/key-concepts', label: 'Key concepts', note: 'Workspaces, projects, prompts and credits' },
        { to: 'docs/credits', label: 'Credits and plans', note: 'What each plan includes and what uses credits' },
        { to: 'docs/faq', label: 'FAQ', note: 'Short answers to common questions' },
      ],
    },
    blog: {
      intro: 'The Poliris blog explains how search is changing as AI assistants answer more questions, and what to do about it. Posts cover AI brand visibility, generative engine optimization (GEO), technical SEO for AI crawlers and content that AI assistants cite, with steps you can apply to your own site.',
      title: 'Start here',
      links: [
        { to: 'blog/ai-brand-visibility-strategies', label: 'AI brand visibility', note: 'How brands get mentioned and cited by AI' },
        { to: 'blog/why-seo-is-the-cornerstone-of-geo-success', label: 'SEO and GEO', note: 'Why technical SEO comes first' },
        { to: 'blog/entity-based-seo', label: 'Entity-based SEO', note: 'From keyword strings to things' },
        { to: 'blog/poliris-comparison', label: 'Poliris comparison', note: 'How Poliris compares with other SEO and GEO tools' },
      ],
    },
    glossary: {
      intro: 'This glossary defines the words you meet in Poliris and across SEO and AI search. Use the Poliris Terms tab for words specific to the product and the GEO & AI tab for industry vocabulary. Every term has its own link, so you can share a definition or cite it.',
      title: 'Start here',
      links: [
        { to: 'glossary#generative-engine-optimization-geo', label: 'Generative Engine Optimization (GEO)', note: 'The practice this site is about' },
        { to: 'glossary#citation', label: 'Citation', note: 'When an AI answer names your page as a source' },
        { to: 'glossary#knowledge-graph', label: 'Knowledge Graph', note: 'How search engines connect entities' },
        { to: 'docs/glossary', label: 'Docs glossary', note: 'The terms used inside the Poliris app' },
      ],
    },
  },
  fr: {
    docs: {
      intro: `Ces guides s’adressent aux marketeurs, spécialistes SEO et agences qui utilisent Poliris. Ils expliquent chaque outil pas à pas${NB}: comment la Réputation IA audite ce que les assistants disent de votre marque, comment l’audit technique vérifie votre site pour les robots, et comment la Roadmap, le Contenu et les Corrections techniques transforment les constats en actions.`,
      title: 'Par où commencer',
      links: [
        { to: 'docs/getting-started', label: 'Premiers pas', note: 'Lancer votre première analyse gratuitement' },
        { to: 'docs/key-concepts', label: 'Notions clés', note: 'Espaces de travail, projets, prompts et crédits' },
        { to: 'docs/credits', label: 'Crédits et forfaits', note: 'Ce que comprend chaque forfait et ce qui consomme des crédits' },
        { to: 'docs/faq', label: 'Questions fréquentes', note: 'Des réponses courtes aux questions courantes' },
      ],
    },
    blog: {
      intro: `Le blog Poliris explique comment la recherche évolue à mesure que les assistants IA répondent à plus de questions, et comment s’y adapter. Les articles traitent de la visibilité de marque IA, du GEO, du SEO technique pour les robots IA et des contenus que les assistants citent, avec des étapes applicables à votre site.`,
      title: 'Par où commencer',
      links: [
        { to: 'blog/ai-brand-visibility-strategies', label: 'Visibilité de marque IA', note: 'Comment les marques sont citées par les IA' },
        { to: 'blog/why-seo-is-the-cornerstone-of-geo-success', label: 'SEO et GEO', note: 'Pourquoi le SEO technique passe en premier' },
        { to: 'blog/entity-based-seo', label: 'SEO orienté entités', note: 'Des chaînes de mots aux choses' },
        { to: 'blog/poliris-comparison', label: 'Comparatif Poliris', note: 'Poliris face aux autres outils SEO et GEO' },
      ],
    },
    glossary: {
      intro: `Ce glossaire définit les termes que vous rencontrez dans Poliris et dans le SEO et la recherche IA. L’onglet Termes Poliris regroupe le vocabulaire du produit, l’onglet GEO & IA celui du secteur. Chaque terme a son propre lien${NB}: vous pouvez partager ou citer une définition.`,
      title: 'Par où commencer',
      links: [
        { to: 'glossary#generative-engine-optimization-geo', label: 'Generative Engine Optimization (GEO)', note: 'La discipline au cœur de ce site' },
        { to: 'glossary#citation', label: 'Citation', note: 'Quand une réponse IA cite votre page comme source' },
        { to: 'glossary#graphe-de-connaissances', label: 'Graphe de Connaissances', note: 'Comment les moteurs relient les entités' },
        { to: 'docs/glossary', label: 'Glossaire de la documentation', note: 'Les termes utilisés dans l’application Poliris' },
      ],
    },
  },
};
