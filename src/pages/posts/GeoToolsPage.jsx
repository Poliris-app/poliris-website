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

// French version: GeoToolsFrPage.jsx (same facts, keep the two in sync).

// Real screenshot figure: own width/height, lazy, never upscaled.
function Shot({ file, alt, width, height, caption, center = false }) {
  return (
    <figure className={`bp-figure bp-figure--shot${center ? ' bp-figure--center' : ''}`}>
      <img src={`${import.meta.env.BASE_URL}Blogs/geo-tools/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Share image (Open Graph, X, BlogPosting): built from the real ranking screenshot.
const SHARE_IMAGE = {
  path: '/Blogs/geo-tools/og-generative-engine-optimization-tools.webp',
  alt: "Generative Engine Optimization Tools: 10 GEO tools compared, with a Poliris AI Visibility ranking",
  width: 1200,
  height: 630,
};

const SLUG = 'generative-engine-optimization-tools';
const PAGE = `blog/${SLUG}`;
const PUBLISHED = '2026-12-17';
const UPDATED = '2026-12-17';

const TITLE = "Generative Engine Optimization Tools: A Buyer's Guide";
const DESCRIPTION = 'Compare generative engine optimization tools by type, AI engines tracked and entry price (checked Dec 2026), see what free reports cover, and choose well.';
const OG_DESCRIPTION = 'Ten GEO tools compared on engines, entry price and what they do beyond tracking, plus what Search Console and Bing show for free. Prices checked Dec 2026.';
const H1 = 'Generative Engine Optimization Tools: How to Choose the Right One';

// Primary sources: followed, new tab.
const SRC = {
  paper: 'https://arxiv.org/abs/2311.09735',
  aiFeatures: 'https://developers.google.com/search/docs/appearance/ai-features',
  aiGuide: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
  gsc: 'https://support.google.com/webmasters/answer/16984139?hl=en',
  bing: 'https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview',
};
const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
// Vendor pricing pages, cited only in Methodology: nofollow.
const Vendor = ({ href, children }) => <a href={href} target="_blank" rel="nofollow noopener noreferrer">{children}</a>;

const SECTIONS = [
  { id: 'what-is-a-geo-tool',       label: 'What a GEO tool is' },
  { id: 'types-of-geo-tools',       label: 'Types of GEO tools' },
  { id: 'what-ai-engines-recommend', label: 'What a real run shows' },
  { id: 'best-geo-tools-2026',      label: 'The ten tools compared' },
  { id: 'what-to-measure',          label: 'What to measure' },
  { id: 'how-to-choose',            label: 'How to choose' },
  { id: 'free-tools',               label: 'Free reports' },
  { id: 'what-geo-tools-cannot-do', label: "What GEO tools can't do" },
  { id: 'where-poliris-fits',       label: 'Where Poliris fits' },
  { id: 'faq',                      label: 'FAQ' },
  { id: 'methodology',              label: 'Methodology and sources' },
];

// Shown in full on the page (no accordion) and published as FAQPage.
const FAQ_ITEMS = [
  {
    id: 'faq-best-free-geo-tool',
    q: 'What is the best free generative engine optimization tool?',
    a: 'Start with the two first-party reports: the Search Console Generative AI performance report for AI Overviews and AI Mode, and AI Performance in Bing Webmaster Tools for Copilot. Both are free and show your own pages. To see competitors and other engines for free, use a tool with a free plan, such as Poliris or AthenaHQ.',
  },
  {
    id: 'faq-geo-tool-cost',
    q: 'How much do GEO tools cost?',
    a: "On the vendor pages we checked in December 2026, paid entry plans started at €29 or $29 a month and reached several hundred a month for higher prompt volumes. Enterprise plans, such as Profound's, are priced on quote. Compare the cost of one prompt on one engine, because plans count usage differently.",
  },
  {
    id: 'faq-geo-vs-seo-tools',
    q: 'What is the difference between GEO tools and SEO tools?',
    a: 'SEO tools track positions in a list of links. GEO tools track whether AI answers name your brand, cite your site and describe you accurately, across several engines. The two overlap on technical health and content, which is why SEO suites now sell AI add-ons and GEO platforms add technical audits.',
  },
  {
    id: 'faq-how-many-prompts',
    q: 'How many prompts should I track?',
    a: 'For one product in one market, 20 to 50 prompts usually covers the main category, comparison and problem questions. Add prompts per market and language rather than repeating the same set. Fewer, well-chosen prompts tracked over time beat a large list run once, because trends need repeated runs.',
  },
  {
    id: 'faq-schema-llms-txt',
    q: 'Do I need schema markup or llms.txt for GEO?',
    a: 'Google states that AI Overviews and AI Mode need no special markup, schema.org type or llms.txt. Structured data still helps search engines read a page and stay eligible for rich results, and llms.txt has little public evidence of effect. Crawler access, clear answers and third-party mentions matter more.',
  },
  {
    id: 'faq-rerun-frequency',
    q: 'How often should GEO tools re-run prompts?',
    a: 'Weekly runs suit most brands and smooth out run-to-run noise. Move to daily runs around launches, campaigns or reputation issues. In Poliris, auto-run can repeat an audit every day, week or month at a set time, and each run is kept in history so you can compare.',
  },
];

// The ten tools, in the order of the shortlist table (also the ItemList).
const TOOLS = [
  { id: 'tool-poliris',         name: 'Poliris',                       url: `${SITE_URL}/en/` },
  { id: 'tool-peec-ai',         name: 'Peec AI',                       url: 'https://peec.ai/' },
  { id: 'tool-otterly-ai',      name: 'Otterly.AI',                    url: 'https://www.otterly.ai/' },
  { id: 'tool-profound',        name: 'Profound',                      url: 'https://www.tryprofound.com/' },
  { id: 'tool-athenahq',        name: 'AthenaHQ',                      url: 'https://athenahq.ai/' },
  { id: 'tool-scrunch',         name: 'Scrunch',                       url: 'https://scrunch.com/' },
  { id: 'tool-rankscale',       name: 'Rankscale',                     url: 'https://rankscale.ai/' },
  { id: 'tool-se-visible',      name: 'SE Visible',                    url: 'https://visible.seranking.com/' },
  { id: 'tool-semrush',         name: 'Semrush AI Visibility Toolkit', url: 'https://www.semrush.com/' },
  { id: 'tool-ahrefs-brand-radar', name: 'Ahrefs Brand Radar',         url: 'https://ahrefs.com/brand-radar' },
];
const toolId = (name) => TOOLS.find((t) => t.name === name).id;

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

function ToolNote({ name, children }) {
  return (
    <>
      <h3 id={toolId(name)} style={{ scrollMarginTop: '90px' }}>{name}</h3>
      <p>{children}</p>
    </>
  );
}

export default function GeoToolsPage() {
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
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: H1,
      image: [
        { '@type': 'ImageObject', url: `${SITE_URL}${SHARE_IMAGE.path}`, width: SHARE_IMAGE.width, height: SHARE_IMAGE.height },
        { '@type': 'ImageObject', url: `${SITE_URL}/Blogs/covers/${SLUG}-1100.webp`, width: 1100, height: 619 },
      ],
      articleSection: 'AI Visibility',
      keywords: 'generative engine optimization tools, GEO tools, AI visibility tools, AI search tracking',
      about: { '@type': 'Thing', name: 'Generative engine optimization' },
      citation: [
        SRC.paper,
        SRC.aiFeatures,
        SRC.aiGuide,
        'https://support.google.com/webmasters/answer/16984139',
        SRC.bing,
      ],
    },
    // Same crumbs as the default node, with the short page name.
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl(lang, 'home') },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl(lang, 'blog') },
        { '@type': 'ListItem', position: 3, name: 'Generative engine optimization tools', item: url },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${url}#tools`,
      name: 'Generative engine optimization tools compared (checked December 2026)',
      itemListOrder: 'https://schema.org/ItemListUnordered',
      numberOfItems: TOOLS.length,
      itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: t.url })),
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
            Back to blog
          </Link>
          <div className="bp-sidenav-label">On this page</div>
          <nav aria-label="On this page">
            <ul className="bp-sidenav-list">
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className={activeSection === id ? 'bp-active' : ''}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="bp-sidenav-foot">
            <div className="bp-progress-label">Reading progress</div>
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
            Back to blog
          </Link>

          <header className="bp-hero">
            <div className="bp-meta">
              <span className="bp-category">AI Visibility</span>
              <span className="bp-dot" />
              <span>15 min read</span>
              <span className="bp-dot" />
              <span>Poliris Team</span>
              <span className="bp-dot" />
              <span><time dateTime={PUBLISHED}>Dec 17, 2026</time></span>
            </div>
            <h1 className="bp-title">{H1}</h1>
            <p className="bp-deck">Generative engine optimization tools show how AI engines such as ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews mention and cite your brand. They fall into four groups: dedicated trackers, SEO suites with AI add-ons, free first-party reports, and platforms that also help you fix issues. Choose by engines, markets and next actions.</p>
          </header>

          <div className="bp-section">
            <p><em>Disclosure: Poliris publishes this guide and is one of the tools in it. Every price and feature below comes from the vendor's own page, checked on 15 and 16 December 2026. Prices change often, so confirm on the vendor's site before you buy.</em></p>
          </div>

          <Section id="what-is-a-geo-tool" title="What is a generative engine optimization tool?">
            <p>A generative engine optimization (GEO) tool sends real buyer questions to AI engines on a schedule, records which brands each answer names and which sites it cites, and tracks how that changes over time. Better tools also show why a competitor wins and what to change, on your site or on the sources AI trusts.</p>
            <p>The term comes from <Ext href={SRC.paper}>GEO: Generative Engine Optimization</Ext>, a paper by Aggarwal and colleagues accepted to KDD 2024. Its authors reported visibility gains of up to 40% in generative engine responses in their tests, with results that varied by domain. Our glossary has a short <Link to={`/${lang}/glossary#generative-engine-optimization-geo`}>definition of generative engine optimization</Link>.</p>
            <p>A GEO tool is not a rank tracker. An AI answer has no fixed position 1 to 10, and the same question can return different brands from one run to the next. That is why these tools sample prompts repeatedly and report rates, such as how often you are mentioned, how often your site is cited and your share of voice against competitors.</p>
          </Section>

          <Section id="types-of-geo-tools" title="What types of GEO tools are there?">
            <p>There are four types: dedicated AI visibility trackers, SEO suites that added AI tracking, free first-party reports from Google and Bing, and platforms that track, audit and help you act. Most teams pair one paid tool with the free reports, because no single source sees every engine, market and competitor at once.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Type</th>
                    <th scope="col">What you get</th>
                    <th scope="col">Examples (checked Dec 2026)</th>
                    <th scope="col">Best for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Dedicated AI visibility trackers</td>
                    <td>Prompt tracking, mentions, citations and sentiment across several engines</td>
                    <td>Peec AI, Otterly.AI, Profound, AthenaHQ, Scrunch, Rankscale, SE Visible</td>
                    <td>Teams that already own an SEO suite and need AI data next to it</td>
                  </tr>
                  <tr>
                    <td>SEO suites with AI add-ons</td>
                    <td>AI tracking alongside keywords, backlinks and site audits</td>
                    <td>Semrush AI Visibility Toolkit, Ahrefs Brand Radar</td>
                    <td>Teams already paying for that suite</td>
                  </tr>
                  <tr>
                    <td>Free first-party reports</td>
                    <td>Your own impressions or citations inside one company's AI features</td>
                    <td>Google Search Console Generative AI performance report, Bing Webmaster Tools AI Performance</td>
                    <td>Every site, as a baseline</td>
                  </tr>
                  <tr>
                    <td>Track, audit and act platforms</td>
                    <td>Tracking plus technical audit, content and fix workflows in one plan</td>
                    <td>Poliris</td>
                    <td>Small teams that need the work done, not only reported</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="what-ai-engines-recommend" title="What does a real GEO tool run show?">
            <p>On 30 November 2026 we ran 13 buyer questions about AI visibility tools through ChatGPT, Claude, Google AI Overview and Grok in the United States, for a brand we track, here called Brand X. Two competitors were named in 77% of the 52 answers, two in 73% and a fifth in 58%. Brand X was named in none.</p>
            <Shot file="visibility-ranking-2026-11-30.webp" width="368" height="400" center alt="AI visibility ranking: Competitors 1 and 2 at 77%, 3 and 4 at 73%, 5 at 58%, Brand X not mentioned" caption="Visibility Ranking from a Poliris AI Visibility run on 30 November 2026, United States: 13 prompts on 4 engines, 52 answers. Each score is how often the models mentioned the brand, out of 100. Brand names are replaced with generic labels." />
            <p>We publish Brand X's 0 because it shows what a GEO tool is for. A Google ranking for a brand name means little if AI answers to category questions never name you, and you only see that gap by running the questions. One run is a snapshot, not a verdict: answers shift between runs, engines and markets, so read the trend across runs before you act.</p>
          </Section>

          <Section id="best-geo-tools-2026" title="What are the best generative engine optimization tools in 2026?">
            <p>There is no single best GEO tool. This guide compares ten: Poliris, Peec AI, Otterly.AI, Profound, AthenaHQ, Scrunch, Rankscale, SE Visible, the Semrush AI Visibility Toolkit and Ahrefs Brand Radar. The right one depends on your engines, markets, prompt volume, budget, and whether you need reports or help fixing issues.</p>
            <div className="bp-table-wrap">
              <table className="bp-table bp-table--wide">
                <thead>
                  <tr>
                    <th scope="col">Tool</th>
                    <th scope="col">Type</th>
                    <th scope="col">AI engines listed by the vendor</th>
                    <th scope="col">Entry price per month</th>
                    <th scope="col">Free trial</th>
                    <th scope="col">Beyond tracking</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Poliris</td>
                    <td>Track, audit and act</td>
                    <td>Web: ChatGPT, Gemini, AI Mode, AI Overviews, Perplexity, Claude, Grok. API: ChatGPT, Gemini, Claude, Mistral, Grok</td>
                    <td>Free plan $0; Starter $29</td>
                    <td>Free plan: 7 days, 200 credits</td>
                    <td>Technical Audit, Content Writing, action plan, technical fixes</td>
                  </tr>
                  <tr>
                    <td>Peec AI</td>
                    <td>Tracker</td>
                    <td>3 models per plan, chosen from a list that includes ChatGPT, Perplexity, AI Overview, AI Mode and Gemini</td>
                    <td>$95 (50 prompts)</td>
                    <td>Offered, length not stated</td>
                    <td>Crawlability audit for 40+ AI bots, gap analysis</td>
                  </tr>
                  <tr>
                    <td>Otterly.AI</td>
                    <td>Tracker</td>
                    <td>4 of 11 engines per plan</td>
                    <td>€29 excl. tax (16 prompts)</td>
                    <td>Offered, length not stated</td>
                    <td>Crawlability and content checks</td>
                  </tr>
                  <tr>
                    <td>Profound</td>
                    <td>Tracker, enterprise only</td>
                    <td>Up to 11, including ChatGPT, Perplexity, AI Mode, Gemini, Claude and AI Overviews</td>
                    <td>Custom</td>
                    <td>Not stated</td>
                    <td>Not listed on the pricing page</td>
                  </tr>
                  <tr>
                    <td>AthenaHQ</td>
                    <td>Tracker with content actions</td>
                    <td>Free plan: ChatGPT, Perplexity, AI Overviews, Gemini, Copilot. Starter lists 11, adding AI Mode, Claude, Grok and others</td>
                    <td>Free plan $0; Starter $295 (3,600 credits)</td>
                    <td>Free plan; no trial length stated</td>
                    <td>Content optimization agent, on-page and off-page actions</td>
                  </tr>
                  <tr>
                    <td>Scrunch</td>
                    <td>Tracker with site optimization</td>
                    <td>ChatGPT, Perplexity, Gemini, AI Overviews, AI Mode, Copilot, Grok, Meta AI; Claude as an Enterprise add-on</td>
                    <td>$250 (15,000 AI responses)</td>
                    <td>7 days</td>
                    <td>10 pages optimized and 10 generated per month</td>
                  </tr>
                  <tr>
                    <td>Rankscale</td>
                    <td>Tracker</td>
                    <td>17+ on every plan, including ChatGPT, AI Mode, AI Overviews, Gemini, Claude and Perplexity</td>
                    <td>€99 (1,200 credits)</td>
                    <td>7 days</td>
                    <td>50 page audits a month, MCP access</td>
                  </tr>
                  <tr>
                    <td>SE Visible</td>
                    <td>Tracker</td>
                    <td>ChatGPT, AI Overviews, AI Mode, Gemini, Copilot; Claude via API on Agency</td>
                    <td>$89 (75 prompts)</td>
                    <td>14 days</td>
                    <td>Projects and locations per plan</td>
                  </tr>
                  <tr>
                    <td>Semrush AI Visibility Toolkit</td>
                    <td>SEO suite add-on</td>
                    <td>ChatGPT and Google AI Mode named in Semrush's docs</td>
                    <td>$99 per user</td>
                    <td>Not stated on the page we checked</td>
                    <td>Prompt Research, AI Search Site Audit</td>
                  </tr>
                  <tr>
                    <td>Ahrefs Brand Radar</td>
                    <td>SEO suite add-on</td>
                    <td>AI Overviews, AI Mode, ChatGPT, Gemini, Perplexity; Claude in Custom Prompts</td>
                    <td>From £40 (Custom Prompts)</td>
                    <td>Not stated</td>
                    <td>AI Visibility Index from £159</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Prices are the monthly list price on the vendor's page between 15 and 16 December 2026. Currency is as shown to us; Ahrefs displayed GBP, so check the price for your region.</p>
            <p>AI answers do not always match these pages. On 16 December 2026, Google's AI Overview for "generative engine optimization tools" gave SE Visible a 10-day trial, while SE Visible's pricing page says 14 days. The overview for "best GEO tools" priced the Semrush toolkit per domain and described per-engine pricing for Ahrefs Brand Radar; Semrush's docs price it per user, and the Brand Radar page we checked prices by checks. Treat the vendor's own page as the source of truth before you buy.</p>

            <ToolNote name="Poliris">
              Poliris is a search intelligence platform for brand teams, SEO specialists and agencies. <Link to={`/${lang}/visibility`}>AI Visibility tracks mentions, sentiment and cited sources by market</Link>, Technical Audit checks AI crawler access, and Content Writing produces the pages. Watch for: the Free plan covers 2 web models and 10 prompts per audit, and API models need a paid plan.
            </ToolNote>
            <ToolNote name="Peec AI">
              Peec AI offers daily prompt tracking on every self-serve plan, with a choice of which models to track. Watch for: every self-serve plan includes 3 models, and extra models are add-ons, starting at $30 a month on Starter.
            </ToolNote>
            <ToolNote name="Otterly.AI">
              Otterly.AI starts at €29 a month before tax and includes a GEO audit with crawlability and content checks on every plan. Watch for: each plan covers 4 of its 11 engines, and API and MCP access start on Standard at €189.
            </ToolNote>
            <ToolNote name="Profound">
              Profound now sells one Enterprise plan with custom prompt volumes and up to 11 answer engines. Its Starter and Growth plans were retired in September 2026. Watch for: there is no public price, so plan for a sales process.
            </ToolNote>
            <ToolNote name="AthenaHQ">
              AthenaHQ pairs tracking with content and site actions: its Starter plan adds a content optimization agent, on-page and off-page actions, and robots.txt and llms.txt management. Watch for: the jump from the free Essential plan to $295 a month on Starter, with extra credits and API access sold as add-ons.
            </ToolNote>
            <ToolNote name="Scrunch">
              Scrunch tracks 8 engines on its Core plan and adds page optimization and page generation allowances, with Agent Pages for AI agents on Enterprise. Watch for: Claude is an Enterprise add-on, and Core includes 10 optimized and 10 generated pages a month.
            </ToolNote>
            <ToolNote name="Rankscale">
              Rankscale sells credits rather than prompt slots: every plan covers 17+ engines and unlimited prompts, and each run consumes credits. Watch for: REST API access starts on Pro+ at €229, and euro and dollar prices are shown side by side.
            </ToolNote>
            <ToolNote name="SE Visible">
              SE Visible is SE Ranking's standalone AI visibility product, with a 14-day trial and location tracking (1 location per project on Basic, unlimited on Core). Watch for: Claude is tracked through its API and only on the Agency plan at $399.
            </ToolNote>
            <ToolNote name="Semrush AI Visibility Toolkit">
              The toolkit adds Visibility Overview, Competitor Research, Prompt Research, Brand Performance, Prompt Tracking and an AI Search Site Audit to a Semrush subscription. Watch for: $99 is per user license, and the docs we checked name only ChatGPT and Google AI Mode.
            </ToolNote>
            <ToolNote name="Ahrefs Brand Radar">
              Brand Radar splits into Custom Prompts, for your own questions, and an AI Visibility Index with 2,500 checks a month at entry. Cost scales with checks, because each prompt is checked daily on every platform you select. Watch for: Claude uses 8 checks per update.
            </ToolNote>

            <p>For a feature-by-feature view of Poliris against SEO suites, crawlers and AI trackers, see our <Link to={`/${lang}/blog/poliris-comparison`}>Poliris comparison with pricing tables</Link>.</p>
          </Section>

          <Section id="what-to-measure" title="What should a GEO tool measure?">
            <p>At minimum: how often each engine names you, how often it cites your site, which sources it cites instead, how it describes you, and how all of this changes by market and over time. Without source data you can see that you are missing from answers, but not where to fix it.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Metric</th>
                    <th scope="col">Question it answers</th>
                    <th scope="col">Ask the vendor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Visibility or mention rate</td><td>How often do answers name us?</td><td>Is it shown per engine and per prompt, or only blended?</td></tr>
                  <tr><td>Share of voice</td><td>Who wins the answers in our category?</td><td>Who picks the competitor set, you or the tool?</td></tr>
                  <tr><td>Citation rate</td><td>How often is our site a source?</td><td>Does it separate a linked citation from a plain mention?</td></tr>
                  <tr><td>Cited sources</td><td>Which domains does AI trust on our topic?</td><td>Can I see the cited URLs, not only domains?</td></tr>
                  <tr><td>Sentiment</td><td>How do answers describe us?</td><td>Is it scored per answer, and can I read that answer?</td></tr>
                  <tr><td>Markets and languages</td><td>Do results change by country?</td><td>Are runs localized, or US English only?</td></tr>
                  <tr><td>Prompt sampling</td><td>Are results stable enough to act on?</td><td>Are prompts real or synthetic, and how many samples run per prompt?</td></tr>
                  <tr><td>Run history</td><td>Is a change real or noise?</td><td>How often does it re-run, and how long is history kept?</td></tr>
                </tbody>
              </table>
            </div>
            <Shot file="ai-visibility-overview-2026-11-30.webp" width="1126" height="484" alt="Brand X in AI Visibility: 0/100; 2% of 52 answers cite its site; Selection is 51% of cited pages" caption="AI Visibility overview for the same run. Source intelligence breaks citations down by source type and page type. Site names are replaced with generic labels." />
            <p>The source view is where the next action comes from. In this run, pages Poliris classes as Selection, such as shortlists and comparisons, were 51% of the page types the models cited, which tells you the shortlists to get onto are as important as your own site. Our guide to <Link to={`/${lang}/docs/citations`}>finding the sources AI cites for your topic</Link> shows how to work through that list.</p>
            <p>To start before you buy, see <Link to={`/${lang}/blog/ai-visibility-tracking`}>how to track AI visibility without a tool</Link>.</p>
          </Section>

          <Section id="how-to-choose" title="How do you choose a GEO tool?">
            <p>Start from your buyers, not the feature list. List the engines and countries they use, write 20 to 50 questions they really ask, then trial two tools on the same prompts for two weeks. Keep the tool whose data leads to changes you can ship, and compare price per prompt per engine, not plan names.</p>
            <ol className="bp-steps">
              <li><strong>List engines and markets.</strong> Note which assistants your buyers use and in which countries and languages. A tool that skips one of them leaves a blind spot you cannot fix later.</li>
              <li><strong>Write prompts from real demand.</strong> Pull questions from Search Console queries, sales calls, support tickets, Reddit threads and People Also Ask. Mix category questions ("best AI visibility tool for agencies") with problem questions, not only your brand name.</li>
              <li><strong>Fix your competitor set.</strong> Include the brands AI already names in your category, not only the ones you compete with in deals.</li>
              <li><strong>Run the same prompts in two tools.</strong> Use identical prompts, engines and markets during the trial, so differences come from the tool and not the setup.</li>
              <li><strong>Check what each tool tells you to do.</strong> A useful tool points to the pages, sources or technical issues behind a result. If it only shows a score, you still need someone to find the fix.</li>
              <li><strong>Normalize the price.</strong> Plans count prompts, credits, checks or models differently. Work out the cost of one prompt on one engine at the run frequency you need.</li>
            </ol>
          </Section>

          <Section id="free-tools" title="Can free tools replace a paid GEO tool?">
            <p>Not fully. Google Search Console and Bing Webmaster Tools show how your own pages perform inside their AI features, which no third-party tool can see. They do not show competitors, ChatGPT, Claude or Perplexity, or the full prompts behind each answer. Use them as your baseline and a paid tool for the rest.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Free report</th>
                    <th scope="col">What it shows</th>
                    <th scope="col">What it does not show</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><Ext href={SRC.gsc}>Search Console Generative AI performance report</Ext></td>
                    <td>Clicks, impressions and CTR from AI Overviews and AI Mode, by page, country, date and device. Available to all properties worldwide since 31 August 2026</td>
                    <td>Queries, competitors, the Gemini app</td>
                  </tr>
                  <tr>
                    <td><Ext href={SRC.bing}>Bing Webmaster Tools AI Performance</Ext></td>
                    <td>Total citations, average cited pages, a sample of grounding queries, page-level citations and trends across Copilot, Bing AI summaries and select partners. Public preview since 10 February 2026</td>
                    <td>Engines outside Microsoft, competitors</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Google's own guidance on <Ext href={SRC.aiFeatures}>AI features and your website</Ext> says you do not need llms.txt, special markup or special schema.org types to appear in AI Overviews or AI Mode. Treat any tool that sells markup alone as an AI citation lever with care. Google's <Ext href={SRC.aiGuide}>guide to optimizing for generative AI features</Ext> adds that these features rely on its core ranking and quality systems, lists AI-specific tactics it does not use, such as chunking or rewriting content for AI, and points to Search Console for monitoring.</p>
          </Section>

          <Section id="what-geo-tools-cannot-do" title="What can't a GEO tool do?">
            <p>A GEO tool cannot guarantee a mention or citation, see inside every engine, or do the work for you. AI answers vary between runs, prompts are only a sample of real demand, and engines change models often. Treat scores as trends to investigate, and judge a tool by the fixes it helps you ship.</p>
            <p>Tracking shows the gap; closing it takes changes to access, content and third-party sources. If your pages rank on Google and AI still skips them, the usual causes are crawler access, raw HTML, quotable passages and missing third-party mentions, which we cover in <Link to={`/${lang}/blog/ranking-on-google-but-not-cited-by-ai`}>why ranking #1 doesn't guarantee an AI citation</Link>.</p>
          </Section>

          <Section id="where-poliris-fits" title="Where does Poliris fit?">
            <p>Poliris is a search intelligence platform that tracks how AI engines and Google describe your brand and competitors, audits technical SEO and GEO, and helps you act through content and fixes. It suits in-house teams, SEO specialists and agencies who want tracking and execution in one plan, with all tools on every plan.</p>
            <p>In practice that means one workflow: AI Visibility and AI Sentiment show where you are missing and who is cited instead, the <Link to={`/${lang}/technical-audit`}>Technical Audit checks AI crawler access, robots.txt and sitemaps</Link>, and <Link to={`/${lang}/content-writing`}>Content Writing drafts the pages that answer the prompts you lose</Link>. Plans start with a free plan and run from $29 to $189 a month, with 20% off on annual billing; see <Link to={`/${lang}/pricing`}>Poliris pricing and credits</Link>.</p>
            <p><strong><a href="https://app.poliris.io/en" target="_blank" rel="noopener noreferrer">Start free</a></strong> to run your first prompts, or <strong><a href="https://cal.com/team/poliris/discovery-call" target="_blank" rel="noopener noreferrer">book a demo</a></strong> to see a run on your own category.</p>
          </Section>

          <Section id="faq" title="Frequently asked questions">
            <div className="bp-faq bp-faq--static">
              {FAQ_ITEMS.map((item) => (
                <div key={item.id} className="bp-faq-item">
                  <h3 id={item.id} className="bp-faq-q" style={{ scrollMarginTop: '90px' }}>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="methodology" title="Methodology and sources">
            <p>We checked every price and feature on the vendor's own pricing or product page on 15 and 16 December 2026, in US dollars unless the page showed another currency. We did not test each competitor's product; claims about them describe what their pages state. We also checked Google AI Overviews and AI Mode for four tool-selection searches on 16 December 2026, signed out, in the United States. The Brand X data comes from our own Poliris account: one AI Visibility run on 30 November 2026, United States, 13 prompts on ChatGPT, Claude, Google AI Overview and Grok.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Source</th>
                    <th scope="col">What we took from it</th>
                    <th scope="col">Checked</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><Link to={`/${lang}/pricing`}>Poliris pricing</Link></td><td>Plans, prices, models, Free plan limits</td><td>16 Dec 2026</td></tr>
                  <tr><td><Link to={`/${lang}/docs/ai-reputation`}>Poliris AI Reputation docs</Link></td><td>Visibility score definition, auto-run frequency</td><td>15 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://peec.ai/pricing">Peec AI pricing</Vendor></td><td>Plans, prompts, models, add-ons, crawlability audit</td><td>15 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://www.otterly.ai/pricing">Otterly.AI pricing</Vendor></td><td>Plans, prompts, engines, GEO audit</td><td>16 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://www.tryprofound.com/pricing">Profound pricing</Vendor></td><td>Enterprise plan, engines, retired plans</td><td>16 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://visible.seranking.com/pricing/">SE Visible pricing</Vendor></td><td>Plans, prompts, engines, trial</td><td>16 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://www.semrush.com/kb/1493-ai-visibility-toolkit">Semrush AI Visibility Toolkit docs</Vendor></td><td>Components, platforms named, price</td><td>15 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://ahrefs.com/brand-radar">Ahrefs Brand Radar</Vendor></td><td>Platforms, Custom Prompts and AI Visibility Index pricing</td><td>15 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://athenahq.ai/pricing">AthenaHQ pricing</Vendor></td><td>Plans, credits, engines, content features</td><td>16 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://scrunch.com/pricing">Scrunch pricing</Vendor></td><td>Plans, engines, trial, page allowances</td><td>15 Dec 2026</td></tr>
                  <tr><td><Vendor href="https://rankscale.ai/pricing">Rankscale pricing</Vendor></td><td>Plans, credits, engines, trial</td><td>16 Dec 2026</td></tr>
                </tbody>
              </table>
            </div>
          </Section>
        </main>
      </div>
      <RelatedLinks page={PAGE} variant="band" />
      <Footer />
    </div>
  );
}
