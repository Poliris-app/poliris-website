import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Seo from '../../components/Seo';
import Footer from '../../components/Footer';
import { useLang } from '../../contexts/LangContext';
import '../../blog-post.css';
import RelatedLinks from '../../components/RelatedLinks';
import { faqPageNode } from '../../lib/schema';
import { canonicalUrl, SITE_URL } from '../../seo';

// English version: AiVisibilityTrackingPage.jsx (same facts, keep the two in sync).

// Share image (Open Graph, X, BlogPosting): the cover photo cropped to 1200x630, the same file as the English page.
const SHARE_IMAGE = {
  path: '/Blogs/ai-visibility-tracking/og-ai-visibility-tracking.webp',
  alt: 'Un tableau à chevilles en bois, tel un relevé hebdomadaire, avec une rangée de chevilles bleues',
  width: 1200,
  height: 630,
};

const SLUG = 'ai-visibility-tracking';
const PAGE = `blog/${SLUG}`;
const PUBLISHED = '2026-12-18';
const UPDATED = '2026-12-18';

const TITLE = 'Suivi de la visibilité IA : suivre votre marque dans l’IA';
const DESCRIPTION = 'Suivi de la visibilité IA pas à pas : les questions à poser à ChatGPT, Gemini, Perplexity et Aperçus IA, les indicateurs à noter et le trafic IA dans GA4.';
const OG_DESCRIPTION = 'Une méthode gratuite, les questions et indicateurs qui comptent, et où voir le trafic IA dans GA4, Search Console et Bing Webmaster Tools.';
const H1 = 'Suivi de la visibilité IA : comment suivre votre marque dans l’IA';

// Primary sources: followed, new tab.
const SRC = {
  ga4Channel: 'https://support.google.com/analytics/answer/9756891?hl=fr',
  ga4Custom: 'https://support.google.com/analytics/answer/13051316?hl=fr',
  openai: 'https://help.openai.com/en/articles/12627856-publishers-and-developers-faq',
  gsc: 'https://support.google.com/webmasters/answer/16984139?hl=fr',
  aiFeatures: 'https://developers.google.com/search/docs/appearance/ai-features?hl=fr',
  bing: 'https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview',
};
const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

const SECTIONS = [
  { id: 'qu-est-ce-que-le-suivi-de-la-visibilite-ia', label: 'Définition' },
  { id: 'quels-moteurs-suivre',                       label: 'Quels moteurs suivre' },
  { id: 'suivi-gratuit',                              label: 'Suivre gratuitement' },
  { id: 'quelles-questions-suivre',                   label: 'Quelles questions suivre' },
  { id: 'pourquoi-les-reponses-changent',             label: 'Pourquoi les réponses changent' },
  { id: 'indicateurs',                                label: 'Les indicateurs à suivre' },
  { id: 'trafic-ia-ga4-search-console',               label: 'Le trafic IA dans GA4' },
  { id: 'suivre-avec-poliris',                        label: 'Suivre avec Poliris' },
  { id: 'marque-non-mentionnee',                      label: 'Quand l’IA vous ignore' },
  { id: 'faq',                                        label: 'FAQ' },
  { id: 'sources',                                    label: 'Sources' },
];

// Shown in full on the page (no accordion) and published as FAQPage.
const FAQ_ITEMS = [
  {
    id: 'faq-suivre-chatgpt-gratuitement',
    q: 'Peut-on suivre les mentions de sa marque dans ChatGPT gratuitement ?',
    a: 'Oui. Rédigez 10 à 20 questions d’acheteurs, posez chacune à ChatGPT dans une nouvelle conversation depuis le même pays, et notez s’il vous nomme, s’il cite votre site et comment il vous décrit. Recommencez chaque semaine. Pour les clics, filtrez GA4 sur chatgpt.com, que ChatGPT ajoute aux liens qu’il cite.',
  },
  {
    id: 'faq-ga4-trafic-chatgpt',
    q: 'Google Analytics affiche-t-il le trafic venant de ChatGPT ?',
    a: 'Oui. GA4 dispose d’un canal par défaut Assistant IA pour les visites issues d’assistants reconnus comme ChatGPT, Gemini, Copilot et Grok, et ChatGPT ajoute utm_source=chatgpt.com aux liens de ses résultats de recherche. GA4 ne voit toutefois ni les visites sans référent ni les mentions qui ne génèrent aucun clic.',
  },
  {
    id: 'faq-apercus-ia-search-console',
    q: 'Peut-on voir le trafic des Aperçus IA dans Search Console ?',
    a: 'Oui. Le rapport sur les performances dans l’IA générative de Search Console affiche clics, impressions et CTR issus des Aperçus IA et du Mode IA, par page, pays, date et appareil. Il couvre uniquement votre site, pas vos concurrents, et n’inclut pas l’application Gemini.',
  },
  {
    id: 'faq-frequence',
    q: 'À quelle fréquence vérifier les réponses de l’IA sur sa marque ?',
    a: 'Une fois par semaine convient à la plupart des marques, car les réponses varient d’un essai à l’autre et une tendance hebdomadaire lisse ces écarts. Une fois par mois peut suffire dans une catégorie lente. Vérifiez chaque jour lors d’un lancement, d’une campagne ou d’un problème de réputation, avec les mêmes questions.',
  },
  {
    id: 'faq-concurrents-pas-ma-marque',
    q: 'Pourquoi l’IA cite-t-elle mes concurrents et pas ma marque ?',
    a: 'Le plus souvent parce que les sources utilisées par les moteurs pour votre catégorie nomment vos concurrents et pas vous, ou parce qu’aucune page de votre site ne répond clairement à la question. Vérifiez les sites cités, l’accès des robots IA à vos pages et votre présence dans les sélections publiées par ces sites.',
  },
  {
    id: 'faq-outil-de-suivi',
    q: 'Qu’est-ce qu’un outil de suivi de la visibilité IA ?',
    a: 'C’est un logiciel qui pose vos questions d’acheteurs aux moteurs IA à intervalles fixes et enregistre les marques nommées dans chaque réponse, les sites cités et la façon dont on vous décrit. Il remplace le tableur manuel et conserve l’historique, pour comparer les relevés et les concurrents dans le temps.',
  },
  {
    id: 'faq-mode-ia',
    q: 'Peut-on suivre la présence de sa marque dans le Mode IA de Google ?',
    a: 'Oui, de deux façons. Le rapport sur les performances dans l’IA générative de Search Console affiche les clics et impressions issus du Mode IA pour vos propres pages. Pour savoir quelles marques le Mode IA nomme sur vos questions d’acheteurs, posez-les vous-même ou utilisez un outil qui inclut le Mode IA parmi ses moteurs suivis.',
  },
];

function Section({ id, title, children }) {
  const num = String(SECTIONS.findIndex((x) => x.id === id) + 1).padStart(2, '0');
  return (
    <section className="bp-section">
      <div className="bp-section-header">
        <span className="bp-num" aria-hidden="true">{num}</span>
        <h2 id={id} style={{ scrollMarginTop: '90px' }}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

// A table with a header row; rows are arrays of cells (strings or JSX).
function Table({ cols, rows, minWidth }) {
  return (
    <div className="bp-table-wrap">
      <table className="bp-table" style={minWidth ? { minWidth } : undefined}>
        <thead>
          <tr>{cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AiVisibilityTrackingFrPage() {
  const { lang } = useLang();
  const [activeSection, setActiveSection] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0);
      let current = '';
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) current = id;
      });
      setActiveSection(current);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const url = canonicalUrl(lang, PAGE);
  const utm = <code>utm_source=chatgpt.com</code>;
  const schema = [
    // Merged into the default BlogPosting node: the headline is the H1.
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: H1,
      image: [
        { '@type': 'ImageObject', url: `${SITE_URL}${SHARE_IMAGE.path}`, width: SHARE_IMAGE.width, height: SHARE_IMAGE.height },
        { '@type': 'ImageObject', url: `${SITE_URL}/Blogs/covers/${SLUG}-1100.webp`, width: 1100, height: 619 },
      ],
      articleSection: 'Visibilité IA',
      keywords: 'suivi de la visibilité IA, surveillance de marque IA, suivre sa marque dans ChatGPT, Mode IA, trafic IA GA4',
      about: [
        { '@type': 'Thing', name: 'Visibilité dans la recherche IA' },
        { '@type': 'Thing', name: 'Surveillance de marque' },
      ],
      citation: [
        SRC.ga4Channel,
        SRC.ga4Custom,
        SRC.openai,
        SRC.gsc,
        'https://developers.google.com/search/docs/appearance/ai-features',
        SRC.bing,
      ],
    },
    // Same crumbs as the default node, with the short page name.
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: canonicalUrl(lang, 'home') },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl(lang, 'blog') },
        { '@type': 'ListItem', position: 3, name: 'Suivi de la visibilité IA', item: url },
      ],
    },
    faqPageNode(lang, PAGE, FAQ_ITEMS),
  ];

  return (
    <div className="bp-page">
      <Seo page={PAGE} type="article" title={TITLE} description={DESCRIPTION} ogDescription={OG_DESCRIPTION} image={SHARE_IMAGE} modified={UPDATED} schema={schema} />
      <Navbar />

      <div className="bp-layout">

        {/* ── Sidenav ── */}
        <aside className="bp-sidenav">
          <Link to={`/${lang}/blog`} className="bp-back-link">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Retour au blog
          </Link>
          <div className="bp-sidenav-label">Sur cette page</div>
          <nav aria-label="Sur cette page">
            <ul className="bp-sidenav-list">
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className={activeSection === id ? 'bp-active' : ''}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="bp-sidenav-foot">
            <div className="bp-progress-label">Progression de lecture</div>
            <div className="bp-progress-track">
              <div className="bp-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </aside>

        {/* ── Article ── */}
        <main className="bp-main bp-main--links">

          <Link to={`/${lang}/blog`} className="bp-back-link bp-back-mobile">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Retour au blog
          </Link>

          <header className="bp-hero">
            <div className="bp-meta">
              <span className="bp-category">Visibilité IA</span>
              <span className="bp-dot" />
              <span>14 min de lecture</span>
              <span className="bp-dot" />
              <span>Équipe Poliris</span>
              <span className="bp-dot" />
              <span><time dateTime={PUBLISHED}>18 déc. 2026</time></span>
            </div>
            <h1 className="bp-title">{H1}</h1>
            <p className="bp-deck">Le suivi de la visibilité IA consiste à poser régulièrement la même liste de questions d’acheteurs à ChatGPT, Gemini, Perplexity, Claude, Copilot et aux Aperçus IA de Google. Pour chaque réponse, vous notez si elle cite votre marque, renvoie vers votre site et vous décrit correctement, puis vous comparez les relevés et le trafic IA dans GA4.</p>
          </header>

          <Section id="qu-est-ce-que-le-suivi-de-la-visibilite-ia" title="Qu’est-ce que le suivi de la visibilité IA&nbsp;?">
            <p>Le suivi de la visibilité IA, aussi appelé surveillance de marque IA, consiste à vérifier à intervalles fixes si les assistants IA nomment votre marque quand un acheteur pose une question sur votre catégorie, s’ils renvoient vers votre site et ce qu’ils disent de vous. Mention, citation et recommandation sont des signaux distincts&nbsp;: notez-les séparément.</p>
            <Table
              cols={['Signal', 'Ce que c’est', 'Pourquoi c’est important']}
              rows={[
                ['Mention', 'La réponse nomme votre marque', 'L’acheteur vous voit, tout simplement'],
                ['Recommandation', 'La réponse vous propose comme option à choisir', 'Le signal le plus proche d’une décision d’achat'],
                ['Citation', 'La réponse renvoie vers une page de votre site comme source', 'Peut générer du trafic et montre quelle page le moteur juge fiable'],
                ['Sentiment', 'La façon dont la réponse vous décrit : positive, neutre ou négative', 'Une mention peut aussi vous desservir'],
                ['Sources citées', 'Les autres sites sur lesquels la réponse s’appuie', 'Vous indique où obtenir des mentions'],
              ]}
            />
            <p>Notre guide sur <Link to={`/${lang}/blog/ai-brand-visibility-strategies`}>comment les marques sont mentionnées et citées par l’IA</Link> explique pourquoi ces signaux évoluent. Ce guide-ci porte sur leur mesure.</p>
          </Section>

          <Section id="quels-moteurs-suivre" title="Quels moteurs IA faut-il suivre&nbsp;?">
            <p>Suivez les assistants que vos acheteurs utilisent, dans les pays où vous vendez. Pour la plupart des marques&nbsp;: ChatGPT, Gemini, Perplexity, Claude et Copilot, plus les Aperçus IA et le Mode IA de Google, intégrés au moteur de recherche lui-même. Seuls Google et Microsoft fournissent des données propriétaires aux éditeurs, et uniquement pour leurs propres surfaces.</p>
            <Table
              cols={['Moteur', 'Ce que vous voyez de l’extérieur', 'Données propriétaires gratuites']}
              rows={[
                ['ChatGPT', 'La réponse, les marques citées, les sources liées', <>Aucune sur les mentions&nbsp;; les clics arrivent dans votre outil d’analyse avec {utm}</>],
                ['Gemini', 'La réponse et les liens sources affichés', 'Aucune'],
                ['Perplexity', 'La réponse et ses sources numérotées', 'Aucune'],
                ['Claude', 'La réponse et les sources issues de la recherche web', 'Aucune'],
                ['Copilot', 'La réponse et ses liens cités', 'Rapport AI Performance de Bing Webmaster Tools'],
                ['Aperçus IA et Mode IA de Google', 'Le résumé et ses liens sources', 'Rapport sur les performances dans l’IA générative de Search Console'],
                ['Grok', 'La réponse et ses éventuelles sources', 'Aucune'],
              ]}
            />
            <p>Commencez par les trois ou quatre moteurs que vos acheteurs utilisent le plus, puis élargissez. Suivre huit moteurs sur un seul marché vous apprend moins que suivre quatre moteurs sur chaque marché où vous vendez.</p>
          </Section>

          <Section id="suivi-gratuit" title="Comment suivre la visibilité IA gratuitement&nbsp;?">
            <p>Rédigez 10 à 20 questions d’acheteurs, posez-les à ChatGPT et aux autres moteurs dans une nouvelle session, depuis le même pays, et notez le résultat de chaque réponse dans un tableur. Recommencez le même jour chaque semaine. La méthode ne coûte que du temps et montre si un outil de suivi vaut son prix.</p>
            <ol className="bp-steps">
              <li><strong>Rédigez les questions.</strong> Choisissez des questions que l’acheteur pose avant de connaître votre nom, par exemple «&nbsp;meilleur logiciel de paie pour une entreprise de 20 salariés&nbsp;», et non «&nbsp;[votre marque] est-elle bien&nbsp;». Gardez les questions de marque pour un contrôle à part.</li>
              <li><strong>Fixez les conditions.</strong> Nouvelle conversation sans mémoire ni instructions personnalisées, même pays et même langue à chaque fois, et notez si la recherche web était activée.</li>
              <li><strong>Posez exactement la même formulation partout.</strong> Un seul mot changé modifie la réponse&nbsp;: copiez-collez.</li>
              <li><strong>Notez chaque réponse.</strong> Une ligne par question et par moteur (modèle ci-dessous).</li>
              <li><strong>Relancez à jour fixe.</strong> Une fréquence hebdomadaire convient à la plupart des marques. Gardez les mêmes questions au moins un mois pour que les relevés restent comparables.</li>
            </ol>
            <Table
              minWidth="1100px"
              cols={['Date', 'Moteur', 'Question', 'Mentionnée ?', 'Position dans la réponse', 'Recommandée ?', 'URL citée', 'Sentiment', 'Concurrents cités', 'Sources citées']}
              rows={[
                ['2026-12-18', 'ChatGPT', 'meilleur logiciel de paie pour une entreprise de 20 salariés', 'Oui', '3 sur 5', 'Non', 'Aucune', 'Neutre', 'Marque A, Marque B, Marque C', '2 sites d’avis, 1 blog éditeur'],
              ]}
            />
            <p><em>Exemple de ligne avec des marques fictives. Notez toutes les réponses, y compris celles où vous êtes absent&nbsp;: ce sont elles qui révèlent l’écart.</em></p>
            <p>La méthode manuelle atteint ses limites au-delà de quelques dizaines de questions par moteur et par marché. C’est là qu’un outil se justifie, surtout parce qu’il relance les mêmes questions à date fixe et conserve l’historique.</p>
          </Section>

          <Section id="quelles-questions-suivre" title="Quelles questions faut-il suivre&nbsp;?">
            <p>Suivez les questions qui mènent à un achat dans votre catégorie&nbsp;: questions de catégorie, comparatifs, alternatives à un concurrent nommé et problèmes que votre produit résout. Partez de la demande réelle&nbsp;: requêtes Search Console, appels commerciaux, tickets de support et «&nbsp;Autres questions posées&nbsp;». Gardez les questions de marque dans un groupe séparé.</p>
            <Table
              cols={['Type de question', 'Exemple', 'Ce qu’elle vous apprend']}
              rows={[
                ['Catégorie', '« meilleur outil de gestion de projet pour agences »', 'Si vous figurez dans la sélection'],
                ['Comparatif', '« [Outil A] ou [Outil B] pour une petite équipe »', 'Votre positionnement face à des concurrents nommés'],
                ['Alternative', '« alternatives à [concurrent] »', 'Si l’on vous propose quand un acheteur quitte un concurrent'],
                ['Problème', '« comment ne plus rater les délais clients »', 'Si vous apparaissez avant que l’acheteur connaisse la catégorie'],
                ['Marque', '« [votre marque] convient-elle aux agences »', 'Si les informations sur vous sont exactes'],
              ]}
            />
            <p>Commencez avec 10 à 20 questions pour un produit sur un marché. En ajoutant comparatifs et problèmes, 20 à 50 questions par marché couvrent en général les principaux parcours d’achat. Créez une liste par marché et par langue plutôt que de traduire une liste mot à mot.</p>
          </Section>

          <Section id="pourquoi-les-reponses-changent" title="Pourquoi les réponses de l’IA changent-elles d’une fois à l’autre&nbsp;?">
            <p>Les réponses de l’IA sont générées à chaque fois, et non tirées d’une liste fixe. La même question peut citer des marques différentes d’un essai à l’autre, et les moteurs changent souvent de modèle, de sources et de fonctionnalités. Un relevé n’est qu’un instantané&nbsp;: lisez la tendance sur plusieurs relevés avant de décider quoi que ce soit.</p>
            <p>Trois habitudes réduisent le bruit. Posez chaque question plusieurs fois par relevé, ou sur plusieurs jours, et comptez la fréquence d’apparition plutôt qu’une apparition isolée. Comparez le même moteur, le même pays et la même langue dans le temps, pas un moteur contre un autre. Notez les changements de modèle et de produit dans votre journal&nbsp;: une baisse le jour où un moteur publie un nouveau modèle en dit plus sur le moteur que sur votre marque.</p>
          </Section>

          <Section id="indicateurs" title="Quels indicateurs faut-il suivre&nbsp;?">
            <p>Suivez la fréquence à laquelle les réponses vous nomment, la fréquence à laquelle elles citent votre site, votre part face aux concurrents, votre place dans la réponse et la façon dont on vous décrit. Découpez chaque indicateur par moteur, marché et groupe de questions. Sans les sources citées, vous voyez votre absence mais pas où agir.</p>
            <Table
              cols={['Indicateur', 'Calcul', 'Ce qu’un chiffre faible indique']}
              rows={[
                ['Taux de mention', 'Réponses qui citent la marque ÷ réponses analysées', 'Présence faible sur les sources que les moteurs utilisent pour votre catégorie'],
                ['Part de voix', 'Vos mentions ÷ mentions de toutes les marques suivies', 'Les concurrents dominent les comparatifs et les sélections'],
                ['Position moyenne', 'Rang moyen de la marque quand elle apparaît', 'Vous êtes cité, mais en fin de liste'],
                ['Taux de citation', 'Réponses qui citent une page de votre domaine ÷ réponses analysées', 'Aucune page ne répond à la question sous une forme citable'],
                ['Sentiment', 'Part des mentions positives, neutres et négatives', 'Descriptions datées ou négatives sur des pages tierces'],
                ['Sources citées', 'Domaines et URL sur lesquels s’appuient les réponses', 'Les sites où obtenir une présence'],
              ]}
            />
            <p>Il n’existe pas de «&nbsp;bonne&nbsp;» part de voix universelle. Comparez-vous aux concurrents que les moteurs citent déjà dans votre catégorie, et à votre propre tendance.</p>
          </Section>

          <Section id="trafic-ia-ga4-search-console" title="Comment voir le trafic IA dans GA4 et Search Console&nbsp;?">
            <p>GA4 regroupe désormais les visites issues des assistants IA reconnus dans un canal Assistant IA, et ChatGPT ajoute {utm} aux liens qu’il cite. Search Console mesure les clics issus des Aperçus IA et du Mode IA, et Bing Webmaster Tools les citations dans Copilot. Aucun de ces outils ne voit les mentions sans clic.</p>
            <p><strong>GA4.</strong> Google définit le <Ext href={SRC.ga4Channel}>canal par défaut Assistant IA</Ext> comme les visites provenant d’assistants tels que ChatGPT, Gemini, Deepseek, Copilot ou Grok, en excluant les Aperçus IA et le Mode IA de Google. Quand le site référent figure dans la liste de Google, le support de la session vaut <code>ai-assistant</code>. Cherchez la ligne Assistant IA dans les rapports Acquisition.</p>
            <p><strong>Liens ChatGPT.</strong> La <Ext href={SRC.openai}>FAQ éditeurs d’OpenAI</Ext> indique que ChatGPT ajoute {utm} aux URL issues de ses résultats de recherche, à condition d’autoriser OAI-SearchBot. Filtrez la source de session sur chatgpt.com pour voir ces visites et leurs pages de destination.</p>
            <p><strong>Assistants absents de la liste de Google.</strong> Google ne publie pas la liste complète des sites référents. Si des référents IA apparaissent sous Référence, créez un <Ext href={SRC.ga4Custom}>groupe de canaux personnalisé</Ext> avec une règle de source sur leurs domaines, comme perplexity.ai et claude.ai, placé au-dessus de Référence.</p>
            <p><strong>Search Console.</strong> Le <Ext href={SRC.gsc}>rapport sur les performances dans l’IA générative</Ext> affiche clics, impressions et CTR issus des Aperçus IA et du Mode IA, par page, pays, date et appareil. Il n’inclut pas l’application Gemini. Google renvoie aussi vers <Ext href={SRC.aiFeatures}>Search Console Insights</Ext> pour les groupes de requêtes à l’origine des apparitions dans les Aperçus IA et le Mode IA.</p>
            <p><strong>Bing Webmaster Tools.</strong> <Ext href={SRC.bing}>AI Performance</Ext> mesure les citations de vos pages dans Copilot, les résumés IA de Bing et certains partenaires, en préversion publique depuis le 10 février 2026.</p>
            <Table
              cols={['Source', 'Ce qu’elle compte', 'Ce qu’elle ne voit pas']}
              rows={[
                ['Canal Assistant IA de GA4', 'Les sessions issues des assistants IA reconnus', 'Les visites sans référent, les assistants hors liste Google, les Aperçus IA et le Mode IA'],
                [utm, 'Les clics sur les liens cités par ChatGPT', 'Les mentions sans lien, les URL copiées'],
                ['Rapport IA générative de Search Console', 'Clics et impressions dans les Aperçus IA et le Mode IA', 'Les concurrents, les autres moteurs, l’application Gemini'],
                ['AI Performance de Bing', 'Les citations dans Copilot et les résumés IA de Bing', 'Les moteurs hors Microsoft'],
              ]}
            />
            <p>Considérez ce trafic comme un plancher, pas un total. Beaucoup de réponses nomment une marque sans lien, et l’acheteur qui retient votre nom puis le recherche plus tard arrive en recherche de marque ou en accès direct.</p>
          </Section>

          <Section id="suivre-avec-poliris" title="Comment suivre la visibilité IA avec Poliris&nbsp;?">
            <p>Dans Visibilité IA de Poliris, vous choisissez un produit, une zone commerciale et une langue, et Poliris rédige 20 questions d’acheteurs dont 10 présélectionnées. Il les pose aux modèles choisis, montre quelles réponses vous mentionnent et quelles sources elles citent, et peut relancer l’audit chaque jour, chaque semaine ou chaque mois.</p>
            <p>Le déroulé reprend la méthode manuelle, sans le tableur&nbsp;:</p>
            <ol className="bp-steps">
              <li><strong>Définissez le périmètre.</strong> Choisissez le produit, la zone commerciale et la langue. Chaque zone commerciale a son propre audit, ce qui garde les marchés séparés, et un audit peut être copié vers une nouvelle zone.</li>
              <li><strong>Validez les questions.</strong> Gardez au moins 5 des 10 questions présélectionnées, ajoutez les vôtres avec «&nbsp;Ajouter un prompt&nbsp;» et choisissez 3 à 5 axes à explorer.</li>
              <li><strong>Choisissez les modèles.</strong> Les modèles gratuits (interface web) comprennent ChatGPT, Gemini, Perplexity, Claude, Grok, Google AI Mode et Google AI Overview. Les modèles API demandent un forfait payant.</li>
              <li><strong>Lisez les résultats.</strong> Le score de Visibilité IA indique, sur 100, à quelle fréquence les modèles mentionnent votre marque. L’Explorateur de Prompts affiche chaque question avec les réponses des modèles, et l’Intelligence des sources montre la part de réponses qui citent votre site et les domaines cités à la place.</li>
              <li><strong>Vérifiez comment on vous décrit.</strong> <Link to={`/${lang}/sentiment`}>Sentiment IA classe chaque réponse en positive, neutre ou négative par axe</Link>, pour repérer les critères d’achat qui vous pénalisent.</li>
              <li><strong>Planifiez et comparez.</strong> L’exécution automatique relance l’audit chaque jour, chaque semaine ou chaque mois à heure fixe. L’Historique conserve chaque relevé, et «&nbsp;Exporter&nbsp;» télécharge les données au format Excel.</li>
            </ol>
            <p>Notre <Link to={`/${lang}/docs/ai-reputation`}>documentation Réputation IA détaille chaque score et chaque réglage</Link>, et <Link to={`/${lang}/visibility`}>Visibilité IA suit la part de voix et les sources citées par marché</Link>. L’offre gratuite donne un essai de 7 jours avec 200 crédits, 2 modèles web et 10 prompts par audit&nbsp;; les offres payantes commencent à 27&nbsp;€ HT par mois sur les <Link to={`/${lang}/pricing`}>tarifs Poliris</Link>.</p>
            <p><strong><a href="https://app.poliris.io/fr" target="_blank" rel="noopener noreferrer">Commencez gratuitement</a></strong> pour lancer vos premières questions, ou <strong><a href="https://cal.com/team/poliris/discovery-call" target="_blank" rel="noopener noreferrer">réservez une démo</a></strong> pour voir un audit sur votre propre catégorie.</p>
          </Section>

          <Section id="marque-non-mentionnee" title="Que faire quand l’IA ne mentionne pas votre marque&nbsp;?">
            <p>Partez des réponses où vos concurrents apparaissent et pas vous, puis remontez jusqu’aux sources qu’elles citent. Les causes habituelles&nbsp;: l’accès des robots, l’absence de page qui répond clairement à la question, et trop peu de mentions sur des sites tiers. Corrigez-les, gardez les mêmes questions et jugez le résultat sur plusieurs relevés.</p>
            <ul>
              <li><strong>Accès.</strong> Vérifiez que les robots de recherche comme OAI-SearchBot, PerplexityBot et Claude-SearchBot peuvent récupérer vos pages, et que le contenu figure dans le HTML brut. L’<Link to={`/${lang}/technical-audit`}>Audit Technique vérifie l’accès des robots IA et le robots.txt</Link>.</li>
              <li><strong>Réponses.</strong> Donnez à chaque question d’acheteur une page qui y répond dès les premières lignes, dans un passage qu’un moteur peut citer. Notre article sur <Link to={`/${lang}/blog/ranking-on-google-but-not-cited-by-ai`}>pourquoi être 1er sur Google ne garantit pas une citation par l’IA</Link> passe chaque cause en revue.</li>
              <li><strong>Sources.</strong> La colonne des sources citées est votre liste de prospection&nbsp;: avis, comparatifs et annuaires auxquels les moteurs font déjà confiance. Notre guide pour <Link to={`/${lang}/docs/citations`}>trouver les sources que l’IA cite sur votre sujet</Link> montre comment la traiter.</li>
            </ul>
            <p>Si vous cherchez un logiciel pour cela, notre comparatif des <Link to={`/${lang}/blog/generative-engine-optimization-tools`}>outils GEO par type et par prix</Link> présente dix options avec des prix vérifiés en décembre 2026.</p>
          </Section>

          <Section id="faq" title="Questions fréquentes">
            <div className="bp-faq bp-faq--static">
              {FAQ_ITEMS.map((item) => (
                <div key={item.id} className="bp-faq-item">
                  <h3 id={item.id} className="bp-faq-q" style={{ scrollMarginTop: '90px' }}>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="sources" title="Sources">
            <Table
              cols={['Source', 'Ce que nous en avons retenu', 'Vérifié le']}
              rows={[
                [<Ext key="s1" href={SRC.ga4Channel}>Aide Google Analytics&nbsp;: dimensions de source de trafic</Ext>, 'Définition du canal Assistant IA, sources citées, exclusions, support ai-assistant', '18 déc. 2026'],
                [<Ext key="s2" href={SRC.ga4Custom}>Aide Google Analytics&nbsp;: groupes de canaux personnalisés</Ext>, 'Créer votre propre canal pour les assistants IA', '18 déc. 2026'],
                [<Ext key="s3" href={SRC.openai}>FAQ éditeurs et développeurs d’OpenAI</Ext>, 'utm_source=chatgpt.com sur les visites issues de la recherche ChatGPT, accès d’OAI-SearchBot', '18 déc. 2026'],
                [<Ext key="s4" href={SRC.gsc}>Aide Search Console&nbsp;: rapport sur les performances dans l’IA générative</Ext>, 'Métriques, dimensions, surfaces couvertes, application Gemini exclue', '18 déc. 2026'],
                [<Ext key="s5" href={SRC.aiFeatures}>Google Search Central&nbsp;: fonctionnalités IA et votre site</Ext>, 'Suivi dans Search Console, groupes de requêtes et part d’impressions dans Insights', '18 déc. 2026'],
                [<Ext key="s6" href={SRC.bing}>Blog Bing Webmaster&nbsp;: AI Performance</Ext>, 'Rapport des citations dans Copilot et les résumés IA de Bing, date de la préversion publique', '16 déc. 2026'],
                [<Link key="s7" to={`/${lang}/docs/ai-reputation`}>Documentation Poliris Réputation IA</Link>, 'Configuration, questions, modèles, scores, exécution automatique, historique, export', '18 déc. 2026'],
                [<Link key="s8" to={`/${lang}/pricing`}>Tarifs Poliris</Link>, 'Limites de l’offre gratuite, prix de l’offre Starter', '18 déc. 2026'],
              ]}
            />
          </Section>
        </main>
      </div>
      <RelatedLinks page={PAGE} variant="band" />
      <Footer />
    </div>
  );
}
