// The <title> of each documentation chapter, per language. The chapter's own
// title ("FAQ", "Content") is too short for a results page, so each one gets
// a fuller name here, between 30 and 60 characters (see src/lib/serpWidth.js).
// A chapter missing from this list falls back to "<title> | Poliris Docs".
export const DOC_SEO_TITLES = {
  en: {
    'introduction': 'What Poliris Does: AI Visibility & SEO | Poliris Docs',
    'getting-started': 'Getting Started: Your First Analysis | Poliris Docs',
    'key-concepts': 'Key Concepts: Projects, Prompts & Credits | Poliris Docs',
    'credits': 'Credits and Plans: How Usage Works | Poliris Docs',
    'ai-reputation': 'AI Reputation: Visibility & Sentiment | Poliris Docs',
    'keywords': 'Keywords on Google: Rankings and Tracking | Poliris Docs',
    'ads': 'Ads: Your Competitors\' Google and Meta Ads | Poliris Docs',
    'technical-audit': 'Technical Audit: 158 Tests for SEO & AI | Poliris Docs',
    'test-reference': 'Technical Audit Test Reference | Poliris Docs',
    'roadmap': 'Roadmap: Your Week-by-Week SEO Plan | Poliris Docs',
    'content': 'Content: AI Writing & Optimization | Poliris Docs',
    'technical-fixes': 'Technical Fixes: apply audit fixes | Poliris Docs',
    'citations': 'Citations: Get Cited by AI Assistants | Poliris Docs',
    'poli-ai': 'Poli AI: Your AI SEO Assistant | Poliris Docs',
    'site-connection': 'Site Connection: Pixel, WordPress, Webflow | Poliris Docs',
    'settings': 'Account, Workspace & Project Settings | Poliris Docs',
    'glossary': 'Glossary: Poliris, GEO & AI Search Terms | Poliris Docs',
    'faq': 'FAQ: Audits, Credits, Billing & Data | Poliris Docs',
    'support': 'Support: Contact the Poliris Team | Poliris Docs',
    'whats-new': 'What’s New: Poliris Product Updates | Poliris Docs',
  },
  fr: {
    'introduction': 'Poliris : visibilité IA et SEO technique | Poliris Docs',
    'getting-started': 'Premiers pas : votre première analyse | Poliris Docs',
    'key-concepts': 'Notions clés : projets, prompts, crédits | Poliris Docs',
    'credits': 'Crédits et forfaits : suivre sa consommation | Poliris Docs',
    'ai-reputation': 'Réputation IA : visibilité et sentiment | Poliris Docs',
    'keywords': 'Mots-clés sur Google : positions et suivi | Poliris Docs',
    'ads': 'Publicité : les pubs de vos concurrents | Poliris Docs',
    'technical-audit': 'Audit technique : 158 tests SEO et IA | Poliris Docs',
    'test-reference': 'Référence des tests de l’audit technique | Poliris Docs',
    'roadmap': 'Roadmap : votre plan SEO hebdomadaire | Poliris Docs',
    'content': 'Contenu : rédaction et optimisation IA | Poliris Docs',
    'technical-fixes': 'Corrections techniques : appliquer l’audit | Poliris Docs',
    'citations': 'Citations : se faire citer par les IA | Poliris Docs',
    'poli-ai': 'Poli AI : votre assistant SEO IA | Poliris Docs',
    'site-connection': 'Connexion du site : pixel, WordPress, Webflow | Poliris Docs',
    'settings': 'Paramètres du compte et du projet | Poliris Docs',
    'glossary': 'Glossaire : termes Poliris, GEO et IA | Poliris Docs',
    'faq': 'FAQ : audits, crédits, facturation | Poliris Docs',
    'support': 'Support : contacter l’équipe Poliris | Poliris Docs',
    'whats-new': 'Nouveautés : mises à jour du produit | Poliris Docs',
  },
};

// Hand-written meta description of each chapter, 120-155 characters, from
// what the chapter covers. Without one, the description is cut from the
// chapter's opening text and ends in "…" (DocsChapterPage summarise()).
export const DOC_SEO_DESCRIPTIONS = {
  en: {
    'introduction': 'Poliris measures how AI assistants like ChatGPT, Gemini and Perplexity describe your brand, checks your site for crawlers and turns findings into tasks.',
    'getting-started': 'Run your first Poliris analysis for free: enter your site, check what Poliris found, pick settings and questions, then get an audit and a first roadmap.',
    'key-concepts': 'The terms on almost every Poliris screen, from workspaces and projects to AI visibility audits and credits, and how they fit together.',
    'credits': 'How Poliris credits work: one monthly pool shared by the workspace, what each plan includes, what uses credits and how to follow your usage.',
    'ai-reputation': 'AI Reputation audits what AI assistants say about your products: whether they mention you, how you rank against competitors and how they describe you.',
    'keywords': 'Keywords shows where your site and your competitors rank on Google, search by search, in one trading zone at a time, across three tabs.',
    'ads': 'Ads shows the ads your competitors run on Google, Facebook and Instagram, and yours: what they say, how long they run and how many each brand has live.',
    'technical-audit': 'The Poliris crawler runs 158 tests on your site, 121 per page and 37 site-wide, to check that search engines and AI crawlers can reach and read your pages.',
    'test-reference': 'Every Technical Audit test in Poliris: what it checks, its severity and how to fix the issues it finds, across page access, content access and quality.',
    'roadmap': 'The Roadmap turns your audits into a week-by-week SEO plan that fits the time you have, each action opening the Poliris tool that carries it out.',
    'content': 'Poliris Content tools write new articles, improve existing pages and plan article series, using what Poliris knows about your brand, site and searches.',
    'technical-fixes': 'Technical Fixes groups audit issues by the action that solves them, prepares each fix with AI and applies it to your site through the SEO pixel.',
    'citations': 'Citations lists the websites AI assistants rely on for your prompts and tells you what to do with each one to get your brand cited in their answers.',
    'poli-ai': 'Poli AI is the assistant built into Poliris: ask about your audits in plain language and it answers from your data, draws charts and prepares fixes.',
    'site-connection': 'Connect your site to Poliris with the SEO Pixel, WordPress or Webflow to apply fixes and send article drafts, plus Search Console, Analytics and MCP.',
    'settings': 'Poliris settings on three levels: My Account for you, Workspace settings for your team and plan, and Project Settings for each brand you track.',
    'glossary': 'The words used in Poliris, such as AI Reputation and analysis runs, followed by a broader glossary of GEO and AI search terms used across the industry.',
    'faq': 'Answers to common Poliris questions: what GEO is, which assistants are analyzed, how visibility and sentiment are measured, credits, billing and data.',
    'support': 'Something not working as described, or a question about Poliris? Email contact@poliris.io, book a call with the team or read the guides on the blog.',
    'whats-new': 'The main Poliris product changes of recent months, newest first: onboarding, Roadmap, AI Reputation and more, from July to October 2026.',
  },
  fr: {
    'introduction': 'Poliris mesure comment ChatGPT, Gemini et Perplexity parlent de votre marque, vérifie votre site pour les robots et transforme ses constats en tâches.',
    'getting-started': 'Lancez votre première analyse Poliris gratuitement : indiquez votre site, vérifiez ce qui a été trouvé, choisissez vos questions et obtenez une roadmap.',
    'key-concepts': 'Les termes présents sur presque tous les écrans de Poliris, des espaces de travail aux projets, audits de visibilité IA et crédits, et leurs liens.',
    'credits': 'Comment fonctionnent les crédits Poliris : une enveloppe mensuelle partagée par l’espace de travail, les forfaits, ce qui consomme des crédits et le suivi.',
    'ai-reputation': 'La Réputation IA audite ce que les assistants IA disent de vos produits : s’ils vous citent, votre rang face aux concurrents et comment ils vous décrivent.',
    'keywords': 'Mots-clés montre où votre site et vos concurrents se positionnent sur Google, recherche par recherche, dans une zone commerciale à la fois.',
    'ads': 'Publicité montre les annonces de vos concurrents sur Google, Facebook et Instagram : leur texte, leur durée et combien chaque marque en diffuse.',
    'technical-audit': 'Le crawler Poliris lance 158 tests sur votre site, 121 par page et 37 pour le site entier, pour vérifier que moteurs et robots IA lisent bien vos pages.',
    'test-reference': 'Tous les tests de l’audit technique Poliris : ce que chacun vérifie, sa gravité et comment corriger les problèmes, de l’accès aux pages au contenu.',
    'roadmap': 'La Roadmap transforme vos audits en plan SEO semaine par semaine, selon le temps dont vous disposez, chaque action ouvrant l’outil Poliris qui la réalise.',
    'content': 'Les outils Contenu de Poliris rédigent des articles, améliorent vos pages et planifient des séries à partir de ce qu’ils savent de votre marque.',
    'technical-fixes': 'Les Corrections techniques regroupent les problèmes de l’audit par action, préparent chaque correctif avec l’IA et l’appliquent via le pixel SEO.',
    'citations': 'Citations liste les sites sur lesquels s’appuient les assistants IA pour vos prompts et indique quoi faire avec chacun pour être cité dans leurs réponses.',
    'poli-ai': 'Poli AI est l’assistant intégré à Poliris : interrogez-le sur vos audits, il répond avec vos données, crée des graphiques et prépare des correctifs.',
    'site-connection': 'Connectez votre site avec le pixel SEO, WordPress ou Webflow pour appliquer des correctifs et envoyer des articles, plus Search Console et Analytics.',
    'settings': 'Les paramètres Poliris sur trois niveaux : Mon compte pour vous, l’espace de travail pour l’équipe et le forfait, et le projet pour chaque marque.',
    'glossary': 'Les termes utilisés dans Poliris, comme la Réputation IA et les analyses, puis un glossaire plus large des termes GEO et de recherche IA du secteur.',
    'faq': 'Réponses aux questions fréquentes sur Poliris : le GEO, les assistants analysés, la mesure de la visibilité et du sentiment, les crédits, les données.',
    'support': 'Un problème ou une question sur Poliris ? Écrivez à contact@poliris.io, réservez un appel avec l’équipe ou consultez les guides publiés sur le blog.',
    'whats-new': 'Les principales évolutions de Poliris des derniers mois, de la plus récente à la plus ancienne : onboarding, Roadmap, Réputation IA et plus encore.',
  },
};

// The H1 of each chapter: what the reader will find, 20-70 characters. The
// chapter's own short title ("FAQ", "Keywords") stays in the sidebar and
// the breadcrumb. In code, not in the Tolgee-managed docs copy, so the sync
// can't overwrite it. A chapter missing here uses its own title.
export const DOC_H1 = {
  en: {
    'introduction': 'Welcome to Poliris: what it does and who it is for',
    'getting-started': 'Getting started: run your first analysis',
    'key-concepts': 'Key concepts: projects, prompts and credits',
    'credits': 'Credits and plans: how usage is counted',
    'ai-reputation': 'AI Reputation: visibility and sentiment audits',
    'keywords': 'Keywords: track your rankings on Google',
    'ads': 'Ads: see your competitors\' ads on Google and Meta',
    'technical-audit': 'Technical Audit: how the crawl and the 158 tests work',
    'roadmap': 'Roadmap: your week-by-week SEO plan',
    'content': 'Content: write, optimize and plan articles',
    'technical-fixes': 'Technical Fixes: apply audit fixes to your site',
    'citations': 'Citations: get cited by AI assistants',
    'poli-ai': 'Poli AI: the assistant built into Poliris',
    'site-connection': 'Connect your site: Pixel, WordPress, Webflow',
    'settings': 'Settings: account, workspace and project',
    'glossary': 'Glossary: Poliris, GEO and AI search terms',
    'faq': 'Frequently asked questions about Poliris',
    'support': 'Support: contact the Poliris team',
    'whats-new': 'What’s new in Poliris: product updates',
  },
  fr: {
    'getting-started': 'Premiers pas : lancer votre première analyse',
    'key-concepts': 'Notions clés : espaces, projets, prompts et crédits',
    'credits': 'Crédits et forfaits : comment ils sont comptés',
    'ai-reputation': 'Réputation IA : audits de visibilité et de sentiment',
    'keywords': 'Mots-clés : suivre vos positions sur Google',
    'ads': 'Publicité : voir les annonces de vos concurrents',
    'technical-audit': 'Audit technique : le crawl et les 158 tests',
    'roadmap': 'Roadmap : votre plan SEO semaine par semaine',
    'content': 'Contenu : rédiger, optimiser, planifier',
    'citations': 'Citations : se faire citer par les assistants IA',
    'poli-ai': 'Poli AI : l’assistant intégré à Poliris',
    'site-connection': 'Connecter votre site à Poliris',
    'settings': 'Paramètres : compte, espace de travail et projet',
    'glossary': 'Glossaire : termes Poliris, GEO et recherche IA',
    'faq': 'Questions fréquentes sur Poliris',
    'support': 'Support : contacter l’équipe Poliris',
    'whats-new': 'Nouveautés de Poliris : mises à jour du produit',
  },
};

// What the reader will be able to do after the chapter, shown in a note
// between the H1 and the opening paragraph. Opens with DOC_OPENER_LABEL.
export const DOC_OPENER_LABEL = { en: 'In this chapter', fr: 'Dans ce chapitre' };

export const DOC_OPENERS = {
  en: {
    'key-concepts': 'you will learn the terms used on almost every Poliris screen, such as workspaces, projects, prompts and credits, and how they fit together.',
    credits: 'you will learn how the monthly credit pool works, what each plan includes, which actions use credits and where to follow your usage.',
    keywords: 'you will learn how to set up keyword tracking for a trading zone, read where you and your competitors rank on Google and find new searches to add.',
    content: 'you will learn how to write a new article, improve an existing page and plan a series of articles with Poliris.',
    citations: 'you will learn how to see which websites AI assistants rely on for your prompts and decide what to do with each one so your brand gets cited.',
    'poli-ai': 'you will learn how to ask Poli AI about your audits in plain language, get charts from your project data and have it prepare fixes.',
    glossary: 'you can look up any word you meet in Poliris or in GEO and AI search and get a short definition.',
    'whats-new': 'you can see what changed in Poliris recently, newest first, so you know which features are new before you use them.',
  },
  fr: {
    'key-concepts': 'vous apprendrez les termes présents sur presque tous les écrans de Poliris, comme les espaces de travail, les projets, les prompts et les crédits, et leurs liens.',
    credits: 'vous apprendrez comment fonctionne l’enveloppe mensuelle de crédits, ce que comprend chaque forfait, ce qui consomme des crédits et où suivre votre consommation.',
    keywords: 'vous apprendrez à suivre des mots-clés dans une zone commerciale, à lire où vous et vos concurrents vous positionnez sur Google et à trouver de nouvelles recherches.',
    content: 'vous apprendrez à rédiger un nouvel article, à améliorer une page existante et à planifier une série d’articles avec Poliris.',
    citations: 'vous apprendrez à voir sur quels sites s’appuient les assistants IA pour vos prompts et à décider quoi faire avec chacun pour que votre marque soit citée.',
    'poli-ai': 'vous apprendrez à interroger Poli AI sur vos audits en langage courant, à obtenir des graphiques à partir des données du projet et à lui faire préparer des correctifs.',
    glossary: 'vous trouverez la définition courte de chaque terme rencontré dans Poliris ou dans le GEO et la recherche IA.',
    'whats-new': 'vous verrez les dernières évolutions de Poliris, de la plus récente à la plus ancienne, pour savoir quelles fonctionnalités sont nouvelles.',
  },
};
