import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Seo from '../../components/Seo';
import Footer from '../../components/Footer';
import { useLang } from '../../contexts/LangContext';
import '../../blog-post.css';
import RelatedLinks from '../../components/RelatedLinks';
import { faqPageNode } from '../../lib/schema';
import { canonicalUrl } from '../../seo';
import CitationPathDiagram from '../../components/blog/CitationPathDiagram';

// French version of RankingNotCitedPage.jsx: same structure, sources, data
// and figures. The screenshots show the Poliris interface in English, so the
// brand is called "Marque X" in the text and the captions say the interface
// is in English. Google quotes are our translations of the English docs.

// Real screenshot figure: own width/height, lazy, scales down to the column.
function Shot({ file, alt, width, height, caption }) {
  return (
    <figure className="bp-figure bp-figure--shot">
      <img src={`${import.meta.env.BASE_URL}Blogs/ranking-not-cited/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Share image (Open Graph, X, BlogPosting): the same image as the English post.
const SHARE_IMAGE = {
  path: '/Blogs/share/ranking-on-google-but-not-cited-by-ai-1200x630.jpg',
  alt: 'Blocs de bois rangés par hauteur, une punaise bleue sur un bloc bas, pas le plus haut',
  width: 1200,
  height: 630,
};

const SLUG = 'ranking-on-google-but-not-cited-by-ai';
const PAGE = `blog/${SLUG}`;
const PUBLISHED = '2026-12-15';
const UPDATED = '2026-12-16';

const TITLE = "Positionné sur Google mais pas cité par les IA : pourquoi ?";
const DESCRIPTION = "Bien positionné sur Google mais pas cité par l'IA ? Pourquoi ce sont deux décisions distinctes, ce qui bloque les citations et comment le corriger.";
const OG_DESCRIPTION = "Pourquoi une 1re position sur Google ne garantit pas une citation par l'IA, et un diagnostic étape par étape pour AI Overviews, ChatGPT, Perplexity, Claude et Copilot.";
const H1 = "Bien positionné sur Google mais pas cité par l'IA : pourquoi et comment y remédier";

// Sources cited in the article. External, so they open in a new tab.
// Google's pages open in French where Google provides a translation.
const SRC = {
  google: 'https://developers.google.com/search/docs/appearance/ai-features?hl=fr',
  robotsMeta: 'https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag?hl=fr',
  ahrefs: 'https://ahrefs.com/blog/ai-overview-citations-top-10/',
  openai: 'https://developers.openai.com/api/docs/bots',
  perplexity: 'https://docs.perplexity.ai/guides/bots',
  anthropic: 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler',
  bing: 'https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview',
  gemini: 'https://support.google.com/gemini/answer/14143489?hl=fr',
  firebase: 'https://firebase.google.com/docs/ai-logic/grounding-google-search?hl=fr',
};
const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

const SECTIONS = [
  { id: 'why-ranking-is-not-citation', label: 'Pourquoi la 1re place ne suffit pas' },
  { id: 'citation-gap-data',           label: "L'écart dans des données réelles" },
  { id: 'eligibility',                 label: 'Votre page est-elle éligible ?' },
  { id: 'javascript',                  label: 'Lecture sans JavaScript' },
  { id: 'quotable-passages',           label: "Des passages que l'IA peut citer" },
  { id: 'third-party-sources',         label: "D'autres sites qui parlent de vous" },
  { id: 'entity-clarity',              label: 'Quelle entreprise êtes-vous ?' },
  { id: 'check-ai-citations',          label: "Vérifier vos citations par l'IA" },
  { id: 'diagnostic',                  label: 'Un diagnostic pour cette semaine' },
  { id: 'faq',                         label: 'FAQ' },
];

// Shown in full on the page (no accordion) and published as FAQPage.
const FAQ_ITEMS = [
  {
    q: "Pourquoi l'IA cite-t-elle mes concurrents plutôt que moi ?",
    a: "En général parce que les pages que les moteurs d'IA récupèrent sur votre sujet nomment vos concurrents, pas vous. Dans les données de Marque X, les sites médias et les classements « meilleurs outils » ont reçu la plupart des citations, et ces pages listaient des concurrents. Vérifiez les sources citées par chaque moteur pour vos prompts, puis visez celles qui comptent.",
  },
  {
    q: "Le balisage schema fait-il citer ma page par l'IA ?",
    a: "Aucun balisage ne garantit une citation. Google indique qu'aucun balisage propre à l'IA n'est nécessaire pour apparaître dans ses fonctionnalités d'IA, et que les données structurées ne sont pas obligatoires, même si elles restent utiles pour les résultats enrichis. Utilisez schema pour décrire fidèlement ce qui est visible sur la page et votre organisation, puis comptez sur l'accès, des passages clairs et des sources externes pour obtenir des citations.",
  },
  {
    q: "Le fichier llms.txt aide-t-il les moteurs d'IA à me citer ?",
    a: "Pas pour Google. Sa documentation indique que vous n'avez besoin ni de fichiers llms.txt, ni de balisage propre à l'IA, ni de versions Markdown de vos pages, et que la recherche Google ne les utilise pas. Vous pouvez en tenir un à jour par commodité, mais ne comptez pas sur lui pour combler un écart de citation.",
  },
  {
    q: "Faut-il bloquer GPTBot ?",
    a: "C'est une décision sur l'entraînement, pas sur la visibilité. OpenAI indique que GPTBot collecte du contenu susceptible de servir à entraîner ses modèles, tandis qu'OAI-SearchBot fait apparaître les sites dans la recherche ChatGPT, et que les deux se contrôlent indépendamment. Vous pouvez bloquer GPTBot et autoriser OAI-SearchBot : vos pages restent alors éligibles aux réponses de la recherche ChatGPT.",
  },
  {
    q: "Faut-il bloquer Google-Extended ?",
    a: "Seulement si vous ne voulez pas que Gemini utilise vos pages. Selon la documentation de Google, l'ancrage avec la recherche Google n'utilise pas les pages qui interdisent Google-Extended : le bloquer peut donc vous exclure des réponses de Gemini construites sur cet ancrage. Google-Extended est un jeton de contrôle que vous définissez dans le robots.txt, pas un robot distinct.",
  },
  {
    q: "Puis-je empêcher Google d'utiliser ma page dans les AI Overviews ?",
    a: "Oui, en partie. Selon Google, la règle nosnippet empêche le contenu d'une page d'être utilisé comme source directe pour les AI Overviews et AI Mode, et max-snippet limite la quantité de contenu utilisable. Les deux réduisent aussi votre extrait dans les résultats classiques, et noindex retire complètement la page de la recherche : la plupart des sites ne devraient donc pas les utiliser.",
  },
  {
    q: "Combien de temps faut-il pour qu'une modification du robots.txt s'applique ?",
    a: "OpenAI indique que les modifications pour OAI-SearchBot peuvent prendre environ 24 heures, et Perplexity qu'elles peuvent prendre jusqu'à 24 heures. Anthropic indique que ses robots respectent le robots.txt. Après une modification, vérifiez dans vos journaux serveur le passage suivant du robot avant de mesurer à nouveau les réponses.",
  },
  {
    q: "Une page qui n'est pas classée sur Google peut-elle quand même être citée par l'IA ?",
    a: "Oui. Dans l'étude 2026 d'Ahrefs, de nombreuses pages citées dans les AI Overviews ne figuraient pas dans le top 100 pour la requête d'origine, car les réponses s'appuient sur des requêtes associées (query fan-out) et sur d'autres formats comme la vidéo. Les moteurs extérieurs à Google utilisent leur propre index : une page peut donc y être citée sans être classée du tout sur Google.",
  },
];

const CURL_EXAMPLE = 'curl -s -A "Mozilla/5.0 (compatible; OAI-SearchBot/1.0)" https://example.com/votre-page | grep -c "<h2"';

function Section({ id, title, children }) {
  const num = String(SECTIONS.findIndex((x) => x.id === id) + 1).padStart(2, '0');
  return (
    <section className="bp-section" id={id} style={{ scrollMarginTop: '90px' }}>
      <div className="bp-section-header">
        <span className="bp-num" aria-hidden="true">{num}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default function RankingNotCitedFrPage() {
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
  const schema = [
    // Merged into the default BlogPosting node: the headline is the H1.
    { '@type': 'BlogPosting', '@id': `${url}#article`, headline: H1 },
    // Same crumbs as the default node, with the short page name.
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: canonicalUrl(lang, 'home') },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl(lang, 'blog') },
        { '@type': 'ListItem', position: 3, name: "Positionné sur Google mais pas cité par l'IA", item: url },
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
              <span>15 min de lecture</span>
              <span className="bp-dot" />
              <span>Équipe Poliris</span>
              <span className="bp-dot" />
              <span><time dateTime={PUBLISHED}>15 déc. 2026</time></span>
              <span className="bp-dot" />
              <span>Mis à jour le <time dateTime={UPDATED}>16 déc. 2026</time></span>
            </div>
            <h1 className="bp-title">{H1}</h1>
            <p className="bp-deck">Être bien classé et être cité sont deux décisions distinctes. Les fonctionnalités d'IA de Google sélectionnent les pages grâce à ses systèmes de classement principaux, puis lancent des recherches associées et choisissent des passages. ChatGPT, Perplexity, Claude et Copilot utilisent leurs propres robots et leurs propres index. Une 1re position aide, mais ne garantit rien. Vérifiez l'accès des robots, le HTML brut, les passages citables, les sources tierces et la clarté de l'entité.</p>
          </header>

          <div className="bp-section">
            <p>Si vous êtes bien positionné sur Google mais pas cité par l'IA, ou si ChatGPT et les AI Overviews recommandent sans cesse vos concurrents plutôt que vous, la cause tient généralement à l'un de cinq points. La plupart se testent en un après-midi. Voici chacun d'eux, comment le vérifier, et un diagnostic à faire cette semaine. Pour une vue d'ensemble de la façon dont les marques obtiennent des mentions dans les réponses de l'IA, commencez par notre guide sur <Link to={`/${lang}/blog/ai-brand-visibility-strategies`}>la visibilité de marque IA et les citations par les IA</Link>.</p>
          </div>

          <Section id="why-ranking-is-not-citation" title="Pourquoi être 1er sur Google ne garantit-il pas une citation par l'IA ?">
            <p>Un classement est un jugement porté sur une page entière, pour une requête. Une citation par l'IA est un jugement porté sur un passage, souvent pour un ensemble de requêtes associées que le moteur a lui-même générées. Les fonctionnalités d'IA de Google partent du même index que les résultats classiques, mais elles regardent plus large que la page de résultats d'origine. Les autres moteurs d'IA utilisent entièrement leur propre système de recherche.</p>
            <p>Deux notions comptent ici. Une citation par l'IA est un lien vers une source affiché avec une réponse. Une mention, c'est votre marque nommée dans le texte de la réponse. Vous pouvez obtenir l'une sans l'autre&nbsp;: mesurez donc les deux.</p>
            <p>Google indique que ses fonctionnalités d'IA générative «&nbsp;reposent sur nos systèmes principaux de classement et de qualité de la recherche&nbsp;» (notre traduction). Il décrit aussi le query fan-out&nbsp;: un ensemble de requêtes associées, lancées en parallèle, que le modèle génère pour obtenir davantage de résultats (<Ext href={SRC.google}>Google Search Central</Ext>). Votre page peut gagner la requête que vous suivez et perdre les requêtes associées à partir desquelles la réponse est construite.</p>
            <CitationPathDiagram lang="fr" />
            <p>L'écart se voit dans les données. Dans une étude portant sur 863&nbsp;000 résultats de mots-clés et 4 millions d'URL citées, Ahrefs a constaté que 37,9&nbsp;% des URL citées dans les AI Overviews figuraient aussi dans le top 10 pour la même requête (étude publiée en mars 2026, mise à jour en mai 2026). Son étude de juillet 2025 avait trouvé environ 76&nbsp;%, mais Ahrefs précise que les deux ne sont pas entièrement comparables, car sa méthode d'analyse a changé (<Ext href={SRC.ahrefs}>Ahrefs</Ext>).</p>
            <p>En dehors de Google, chaque moteur trouve les pages à sa manière&nbsp;:</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Moteur</th>
                    <th scope="col">Comment il trouve les pages web</th>
                    <th scope="col">Ce qu'il faut vérifier</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Google AI Overviews et AI Mode</td>
                    <td>L'index et les systèmes de classement principaux de Google, plus le query fan-out</td>
                    <td>Indexation, éligibilité à l'extrait, directives d'extrait</td>
                    <td><Ext href={SRC.google}>Google Search Central</Ext></td>
                  </tr>
                  <tr>
                    <td>Gemini</td>
                    <td>L'application Gemini affiche des liens vers les sources quand une réponse en comporte. L'ancrage avec la recherche Google ignore les pages qui interdisent Google-Extended</td>
                    <td>Indexation Google, et Google-Extended dans le robots.txt</td>
                    <td><Ext href={SRC.gemini}>Aide Applications Gemini</Ext>, <Ext href={SRC.firebase}>documentation Google Firebase</Ext></td>
                  </tr>
                  <tr>
                    <td>Recherche ChatGPT</td>
                    <td>OAI-SearchBot fait apparaître les sites dans la recherche ChatGPT&nbsp;; GPTBot sert à l'entraînement des modèles</td>
                    <td>Règles robots.txt pour OAI-SearchBot</td>
                    <td><Ext href={SRC.openai}>OpenAI</Ext></td>
                  </tr>
                  <tr>
                    <td>Perplexity</td>
                    <td>PerplexityBot indexe les pages pour les résultats&nbsp;; Perplexity-User récupère les pages quand un utilisateur le demande</td>
                    <td>Règles robots.txt pour PerplexityBot</td>
                    <td><Ext href={SRC.perplexity}>Perplexity</Ext></td>
                  </tr>
                  <tr>
                    <td>Claude</td>
                    <td>Claude-SearchBot indexe pour la recherche&nbsp;; Claude-User récupère les pages à la demande&nbsp;; ClaudeBot sert à l'entraînement</td>
                    <td>Règles robots.txt pour les trois</td>
                    <td><Ext href={SRC.anthropic}>Anthropic</Ext></td>
                  </tr>
                  <tr>
                    <td>Microsoft Copilot</td>
                    <td>Citations remontées dans le rapport AI Performance de Bing Webmaster Tools</td>
                    <td>Indexation Bing et rapport AI Performance</td>
                    <td><Ext href={SRC.bing}>Blog Bing Webmaster</Ext></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="citation-gap-data" title="À quoi ressemble l'écart de citation dans des données réelles ?">
            <p>Nous suivons une marque de logiciels B2B, appelée ici Marque X («&nbsp;Brand X&nbsp;» sur les captures d'écran, dont l'interface est en anglais), dans Visibilité IA de Poliris. Lors d'une analyse du 30 novembre 2026 portant sur 13 questions d'acheteurs posées à ChatGPT, Claude, Google AI Overview et Grok aux États-Unis, aucune des 52 réponses n'a nommé Marque X et une seule a cité son site. Les sites médias et les classements de type «&nbsp;meilleurs outils&nbsp;» ont reçu la plupart des citations.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Mesure (Visibilité IA, États-Unis, analyse du 30 novembre 2026)</th>
                    <th scope="col">Résultat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Réponses qui ont nommé Marque X</td><td>0 sur 52</td></tr>
                  <tr><td>Réponses qui ont cité le site de Marque X</td><td>1 sur 52 (Grok, sa page d'accueil)</td></tr>
                  <tr><td>Réponses de ChatGPT, Claude et Google AI Overview citant le site de Marque X</td><td>0 sur 13 pour chacun</td></tr>
                  <tr><td>Les cinq outils les plus nommés dans ces mêmes réponses</td><td>Nommés dans 58&nbsp;% à 77&nbsp;% des réponses</td></tr>
                  <tr><td>Sites cités sur trois analyses (du 24 au 30 novembre)</td><td>728, dont 300 citaient des concurrents mais pas Marque X</td></tr>
                </tbody>
              </table>
            </div>
            <Shot file="answers-citing-the-site-2026-11-30.webp" width="1126" height="446" alt="Visibilité IA : 1 réponse sur 52 cite Marque X, 0 sur 13 pour ChatGPT, Claude et AI Overview" caption="Figure 2. Réponses citant le site de Marque X lors de l'analyse du 30 novembre 2026, États-Unis. Les noms de marques sont remplacés par des libellés génériques. Capture d'écran de Visibilité IA de Poliris (interface en anglais)." />
            <p>Google AI Overview s'est comporté différemment des trois autres moteurs. Dans les données de sources du même projet, il a tiré 17&nbsp;% de ses citations de sites communautaires comme les forums, contre 1&nbsp;% ou moins pour ChatGPT, Claude et Grok. Les sources d'un moteur ne sont pas celles d'un autre&nbsp;: vérifiez donc chaque moteur séparément.</p>
            <Shot file="sources-by-ai-model-2026-11-30.webp" width="746" height="504" alt="Sources par modèle d'IA : Google AI Overview en tire 17 % des communautés, les autres 1 % ou moins" caption="Figure 3. Où chaque moteur d'IA a trouvé ses sources, par type de site. Capture d'écran de Visibilité IA de Poliris (interface en anglais)." />
            <p>Sur Google, Marque X n'apparaît en première page sur aucune des 18 recherches hors marque suivies pour elle (Mots-clés de Poliris, dernière mise à jour le 24 novembre 2026). Marque X cumule donc les deux écarts, pas un seul. La leçon n'en est que plus claire&nbsp;: dans cette catégorie, ce sont les pages tierces qui déterminent la plupart des réponses, et une place en première page ne suffirait pas, à elle seule, à changer cela. La documentation explique <Link to={`/${lang}/docs/ai-reputation`}>comment Visibilité IA lance les prompts sur les différents moteurs</Link>.</p>
            <h3>Citée mais pas nommée</h3>
            <p>La seule réponse qui a cité le site de Marque X ne mentionnait pas Marque X par son nom. Une page peut servir de source sans que la marque apparaisse dans le texte de la réponse&nbsp;: suivez donc les mentions et les citations comme deux mesures distinctes.</p>
          </Section>

          <Section id="eligibility" title="Votre page peut-elle seulement être citée ?">
            <p>Avant que la qualité du contenu entre en jeu, la page doit être accessible et citable. Google exige qu'une page soit indexée et éligible à l'affichage avec un extrait pour pouvoir apparaître dans ses fonctionnalités d'IA. Les autres moteurs ont besoin que leur robot de recherche soit autorisé. Une seule règle de blocage ou directive d'extrait peut faire disparaître une page bien classée des réponses de l'IA.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Vérification</th>
                    <th scope="col">Pourquoi c'est important</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>La page est indexée et peut s'afficher avec un extrait</td>
                    <td>C'est la règle d'éligibilité que Google énonce pour les AI Overviews et AI Mode</td>
                    <td><Ext href={SRC.google}>Google Search Central</Ext></td>
                  </tr>
                  <tr>
                    <td>Votre site est inclus dans les fonctionnalités d'IA générative de la recherche, dans Search Console</td>
                    <td>Google en fait une condition sur la même page</td>
                    <td><Ext href={SRC.google}>Google Search Central</Ext></td>
                  </tr>
                  <tr>
                    <td>Pas de <code>nosnippet</code> sur la page</td>
                    <td>Selon Google, <code>nosnippet</code> empêche aussi le contenu d'être utilisé comme source directe pour les AI Overviews et AI Mode</td>
                    <td><Ext href={SRC.robotsMeta}>Documentation Google sur la balise meta robots</Ext></td>
                  </tr>
                  <tr>
                    <td><code>max-snippet</code> n'est pas réglé trop bas</td>
                    <td>Selon Google, cette directive limite aussi la quantité de contenu utilisable comme source pour les AI Overviews et AI Mode</td>
                    <td><Ext href={SRC.robotsMeta}>Documentation Google sur la balise meta robots</Ext></td>
                  </tr>
                  <tr>
                    <td>OAI-SearchBot, PerplexityBot et Claude-SearchBot sont autorisés dans le robots.txt</td>
                    <td>Ce sont les robots de recherche&nbsp;; les bloquer vous retire des résultats de recherche de ces moteurs</td>
                    <td>Documentation des éditeurs, liens ci-dessus</td>
                  </tr>
                  <tr>
                    <td>Votre CDN ou votre pare-feu ne bloque pas les robots IA</td>
                    <td>La protection anti-bots peut bloquer des robots que le robots.txt autorise</td>
                    <td>Vérifiez les réglages anti-bots de votre CDN et vos journaux serveur</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Une erreur fréquente consiste à traiter tous les robots IA comme un seul interrupteur. OpenAI indique qu'OAI-SearchBot et GPTBot se contrôlent indépendamment&nbsp;: vous pouvez refuser l'entraînement avec GPTBot tout en apparaissant dans la recherche ChatGPT. L'Audit Technique de Poliris permet de <Link to={`/${lang}/technical-audit`}>vérifier l'accès des robots IA et les directives d'extrait</Link> sur toutes vos pages.</p>
          </Section>

          <Section id="javascript" title="Les robots IA peuvent-ils lire votre page sans JavaScript ?">
            <p>Ne vous fiez qu'à ce qui figure dans le HTML envoyé par votre serveur. Google exécute le JavaScript, mais à moins que la documentation d'un robot IA n'indique qu'il exécute les scripts, partez du principe qu'il lit la réponse brute. Si votre texte principal, vos titres ou votre JSON-LD sont injectés côté client, une page bien classée peut sembler vide au moteur qui construit la réponse.</p>
            <p>Faites le test en deux minutes&nbsp;:</p>
            <ol className="bp-steps">
              <li>
                Récupérez le HTML brut de votre page bien classée&nbsp;:
                <pre className="bp-code"><code>{CURL_EXAMPLE}</code></pre>
              </li>
              <li>Cherchez dans le résultat la première phrase de votre réponse principale, ainsi que <code>application/ld+json</code>.</li>
              <li>Comparez avec la page rendue dans l'inspecteur de votre navigateur. Tout ce qui n'apparaît qu'après le rendu est à risque.</li>
              <li>S'il manque du contenu, passez ce modèle de page au rendu côté serveur ou à la génération statique.</li>
            </ol>
          </Section>

          <Section id="quotable-passages" title="Votre page répond-elle à la question dans un passage que l'IA peut citer ?">
            <p>Les réponses de l'IA sont construites à partir de passages, pas de pages entières. Une page peut se classer grâce à sa pertinence globale tout en enfouissant la vraie réponse sous une introduction, une anecdote ou un argumentaire commercial. Les moteurs reprennent des passages courts et autonomes qui donnent la réponse, ses conditions et sa source dès les premières phrases d'une section.</p>
            <p>Les recommandations de Microsoft pour obtenir des citations dans Copilot et dans les résumés IA de Bing vont dans le même sens&nbsp;: approfondir les sujets que vous couvrez déjà bien, utiliser des titres clairs, des tableaux et des FAQ, étayer vos affirmations par des exemples, des données et des sources citées, et garder vos contenus à jour (<Ext href={SRC.bing}>Blog Bing Webmaster</Ext>). Google le résume simplement&nbsp;: optimiser pour la recherche par IA générative, «&nbsp;c'est optimiser pour l'expérience de recherche, donc toujours du SEO&nbsp;» (notre traduction).</p>
            <p>Voici un exemple réel tiré de notre propre blog. Notre guide sur la visibilité de marque IA répondait à la question «&nbsp;En combien de temps les résultats apparaissent-ils après la mise en place&nbsp;?&nbsp;» avec la première version ci-dessous. Elle ne donne ni délai, ni étape, ni source&nbsp;: un moteur n'a rien qu'il puisse citer avec confiance.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Avant (version publiée)</th>
                    <th scope="col">Après (citable tel quel)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>«&nbsp;Réponse courte&nbsp;: attendez-vous à un premier signal de la visibilité de marque IA dès les premiers cycles, puis à des gains cumulatifs par la suite, puisque chaque étape est mesurée plutôt que supposée. Précipiter la mise en place retarde le retour sur investissement.&nbsp;»</td>
                    <td>«&nbsp;Votre première analyse AI Visibility vous donne un point de référence dès qu'elle est terminée. OpenAI et Perplexity indiquent que leurs robots prennent en compte une modification du robots.txt dans un délai d'environ 24&nbsp;heures. Le délai avant que les réponses évoluent dépend ensuite du moteur et du prompt. Relancez donc les mêmes prompts à intervalle fixe pour comparer ce qui est comparable.&nbsp;»</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Réécrivez les sections qui doivent être citées pour que chacune commence par une réponse directe. Notre guide pour <Link to={`/${lang}/blog/ai-content-optimization-brand-visibility`}>optimiser vos contenus pour être cités par les IA</Link> détaille la méthode, et Rédaction IA de Poliris peut réécrire les sections signalées selon les mêmes critères.</p>
          </Section>

          <Section id="third-party-sources" title="D'autres sites se portent-ils garants de vous ?">
            <p>Les réponses de l'IA citent souvent des pages tierces plutôt que le site de la marque, surtout pour les comparatifs et les recommandations. Si les pages auxquelles un moteur fait confiance sur votre sujet ne vous mentionnent jamais, un bon classement sur votre propre domaine ne compensera pas. Trouver ces sources est un travail distinct de l'optimisation de vos pages.</p>
            <p>La vidéo en est un exemple. Parmi les citations des AI Overviews qui ne figuraient pas dans le top 100 de Google pour la requête, Ahrefs a constaté que 18,2&nbsp;% étaient des URL YouTube (<Ext href={SRC.ahrefs}>Ahrefs</Ext>). Les sources qui comptent varient selon le sujet&nbsp;: mesurez votre propre catégorie au lieu de copier la liste de quelqu'un d'autre.</p>
            <p>Dans Poliris, Citations montre les sites que les assistants IA utilisent pour vos prompts. «&nbsp;Vérifier la citation&nbsp;» liste les pages qui vous mentionnent déjà, et «&nbsp;Acquisition de citations&nbsp;» liste les sources de confiance où vous êtes absent. «&nbsp;Préparer la prise de contact&nbsp;» rédige l'e-mail pour demander un lien, corriger une information ou réclamer une fiche. Poliris ne l'envoie pas à votre place. La documentation explique comment <Link to={`/${lang}/docs/citations`}>trouver les sources que l'IA cite sur votre sujet</Link>.</p>
            <Shot file="cited-sites-ask-to-be-included-2026-11-30.webp" width="1126" height="732" alt="Sites cités : des médias citent des concurrents mais pas Marque X, avec « Ask to be included »" caption="Figure 4. Sites cités par les moteurs d'IA sur trois analyses, du 24 au 30 novembre 2026, avec l'action suivante pour chacun. Les noms de sites sont remplacés par des libellés génériques. Capture d'écran des données Citations de Poliris (interface en anglais)." />
          </Section>

          <Section id="entity-clarity" title="Est-il clair de quelle entreprise il s'agit ?">
            <p>Les moteurs doivent savoir de quelle entité parle une page avant de pouvoir la recommander. Des descriptions d'entreprise incohérentes, un nom partagé avec une autre société ou l'absence de données Organization peuvent amener un moteur à vous ignorer ou à décrire quelqu'un d'autre. C'est un problème d'entité, pas de classement, et il se règle par des corrections d'entité.</p>
            <p>Décrivez votre entreprise de la même façon sur votre site, vos profils et les annuaires. Publiez des données structurées Organization avec des liens <code>sameAs</code> vers les profils que vous contrôlez réellement. Notre guide sur le <Link to={`/${lang}/blog/entity-based-seo`}>SEO orienté entités</Link> explique le principe.</p>
            <p>Marque X a aussi ce problème. Lors de deux recherches Google sur son nom, sans être connecté et avec des paramètres américains, le 15 décembre 2026, Google a traité le nom comme une faute de frappe d'une marque plus connue. Dans la première, l'AI Overview décrivait d'abord une autre entreprise au nom proche, puis Marque X en second, en citant une fiche d'annuaire d'extensions plutôt que le site de Marque X. Dans la seconde, il ne décrivait que la marque plus connue. Le site de Marque X n'apparaissait en première page dans aucun des deux cas.</p>
            <p>C'est un écart d'entité, et aucun travail de classement sur une seule page ne le corrige. Les corrections&nbsp;: une description cohérente de la marque sur chaque page et chaque profil, des données Organization avec des liens <code>sameAs</code> vers les profils qu'elle contrôle, et des fiches sur les sites tiers que les moteurs citent déjà pour les logiciels.</p>
          </Section>

          <Section id="check-ai-citations" title="Comment savoir si l'IA vous cite aujourd'hui ?">
            <p>Utilisez les rapports fournis par les plateformes, puis ajoutez un suivi des prompts sur plusieurs moteurs. Google Search Console et Bing Webmaster Tools indiquent désormais les citations par l'IA sur leurs propres surfaces. Aucun des deux ne couvre ChatGPT, Perplexity ou Claude&nbsp;: il vous faut donc aussi un ensemble de prompts reproductible, lancé sur plusieurs moteurs à intervalle régulier.</p>
            <ul className="bp-prose-list">
              <li><strong>Google Search Console&nbsp;:</strong> le rapport sur les performances de l'IA générative (Generative AI performance) indique les clics et les impressions issus des expériences d'IA, et la part d'impressions montre à quelle fréquence les réponses ont renvoyé vers votre site (<Ext href={SRC.google}>Google Search Central</Ext>).</li>
              <li><strong>Bing Webmaster Tools&nbsp;:</strong> AI Performance, en préversion publique depuis le 10 février 2026, indique le total des citations, le nombre moyen de pages citées, les requêtes d'ancrage (grounding queries) et les citations page par page dans Copilot, les résumés IA de Bing et certains partenaires (<Ext href={SRC.bing}>Blog Bing Webmaster</Ext>).</li>
              <li><strong>Suivi des prompts sur plusieurs moteurs&nbsp;:</strong> Visibilité IA de Poliris lance vos prompts sur ChatGPT, Gemini, Perplexity, Claude, Grok, Google AI Mode et Google AI Overview, par zone commerciale. L'Explorateur de Prompts affiche la réponse de chaque moteur, et Intelligence des sources montre les sites qu'il a cités. Vous pouvez <Link to={`/${lang}/visibility`}>voir quels prompts et quels moteurs vous mentionnent</Link>.</li>
            </ul>
          </Section>

          <Section id="diagnostic" title="Positionné sur Google mais pas cité par l'IA : un diagnostic à faire cette semaine">
            <p>Avancez de l'accès vers l'autorité. Vérifiez d'abord que les moteurs peuvent atteindre et citer la page, puis comment elle se lit en HTML brut, corrigez ensuite les passages de réponse, puis examinez les sources externes et les signaux d'entité. Relancez les mêmes prompts après chaque changement, pour voir quelle correction a coïncidé avec une nouvelle citation.</p>
            <ol className="bp-steps">
              <li><strong>Listez l'écart.</strong> Choisissez 10 à 20 requêtes sur lesquelles vous êtes dans le top 3. Pour chacune, notez si l'AI Overview et deux autres moteurs vous citent.</li>
              <li><strong>Vérifiez les règles des robots.</strong> Contrôlez le robots.txt pour OAI-SearchBot, PerplexityBot et Claude-SearchBot, ainsi que les réglages anti-bots de votre CDN. Dans l'Audit Technique de Poliris, le test «&nbsp;Stratégie de robots d'exploration IA (bloqueurs de LLM)&nbsp;» signale les règles qui bloquent les robots de recherche IA.</li>
              <li><strong>Vérifiez les directives d'extrait.</strong> Cherchez <code>nosnippet</code>, <code>data-nosnippet</code> et les valeurs de <code>max-snippet</code> trop basses. Le test «&nbsp;Suppression de l'extrait par la balise Meta Robots&nbsp;» les signale.</li>
              <li><strong>Vérifiez le HTML brut.</strong> Faites le test curl ci-dessus sur chaque modèle de page. Les tests «&nbsp;Validité de la structure du document&nbsp;» et «&nbsp;Efficacité du JS&nbsp;» couvrent le HTML tel qu'il est envoyé et le contenu construit par des scripts. La <Link to={`/${lang}/docs/test-reference`}>référence des tests de l'Audit Technique</Link> liste toutes les vérifications.</li>
              <li><strong>Réécrivez les passages de réponse.</strong> Ouvrez chaque section ciblée par une réponse de 40 à 60 mots, ajoutez un tableau ou des étapes quand c'est pertinent, et citez des sources primaires.</li>
              <li><strong>Cartographiez les sources citées.</strong> Notez les pages tierces que les moteurs citent à votre place, et planifiez une prise de contact ou des inscriptions.</li>
              <li><strong>Relancez les mêmes prompts</strong> à intervalle fixe et comparez ce qui est comparable.</li>
            </ol>
            <p>Poliris couvre les étapes 2 à 4 avec l'Audit Technique et les étapes 6 et 7 avec Visibilité IA, dans un seul espace de travail. <strong><a href="https://app.poliris.io" target="_blank" rel="noopener noreferrer">Commencez gratuitement</a></strong> avec un essai de 7&nbsp;jours&nbsp;: 200 crédits, un Audit Technique de 100 pages et un audit de visibilité IA sur deux modèles d'IA.</p>
          </Section>

          <Section id="faq" title="FAQ">
            {/* Same rows as the accordion FAQ on other posts, answers always shown. */}
            <div className="bp-faq bp-faq--static">
              {FAQ_ITEMS.map((item) => (
                <div key={item.q} className="bp-faq-item">
                  <h3 className="bp-faq-q">{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
            <p>Vous voulez savoir où en est votre marque sur les différents moteurs avant de changer quoi que ce soit&nbsp;? <strong><a href="https://cal.com/team/poliris/discovery-call" target="_blank" rel="noopener noreferrer">Réservez une démo</a></strong> et nous passerons en revue vos prompts, vos citations et vos blocages techniques.</p>
          </Section>
        </main>
      </div>
      <RelatedLinks page={PAGE} variant="band" />
      <Footer />
    </div>
  );
}
