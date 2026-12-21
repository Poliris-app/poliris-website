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

// French version: AiVisibilityTrackingFrPage.jsx (same facts, keep the two in sync).

// Share image (Open Graph, X, BlogPosting): the cover photo cropped to 1200x630. The French page uses the same file.
const SHARE_IMAGE = {
  path: '/Blogs/ai-visibility-tracking/og-ai-visibility-tracking.webp',
  alt: 'A wooden pegboard laid out like a weekly log, with one row of blue pegs',
  width: 1200,
  height: 630,
};

const SLUG = 'ai-visibility-tracking';
const PAGE = `blog/${SLUG}`;
const PUBLISHED = '2026-12-18';
const UPDATED = '2026-12-18';

const TITLE = 'AI Visibility Tracking: How to Track Your Brand in AI Search';
const DESCRIPTION = 'AI visibility tracking, step by step: the prompts to run in ChatGPT, Gemini, Perplexity and AI Overviews, the metrics to log, and AI traffic in GA4.';
const OG_DESCRIPTION = 'A free tracking method, the prompts and metrics that matter, and where AI traffic shows up in GA4, Search Console and Bing Webmaster Tools.';
const H1 = 'AI Visibility Tracking: How to Track Your Brand in AI Search';

// Primary sources: followed, new tab.
const SRC = {
  ga4Channel: 'https://support.google.com/analytics/answer/9756891?hl=en',
  ga4Custom: 'https://support.google.com/analytics/answer/13051316?hl=en',
  openai: 'https://help.openai.com/en/articles/12627856-publishers-and-developers-faq',
  gsc: 'https://support.google.com/webmasters/answer/16984139?hl=en',
  aiFeatures: 'https://developers.google.com/search/docs/appearance/ai-features',
  bing: 'https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview',
};
const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

const SECTIONS = [
  { id: 'what-is-ai-visibility-tracking', label: 'What it is' },
  { id: 'which-ai-engines',               label: 'Which engines to track' },
  { id: 'track-for-free',                 label: 'Tracking for free' },
  { id: 'which-prompts',                  label: 'Which prompts to track' },
  { id: 'why-answers-change',             label: 'Why answers change' },
  { id: 'metrics',                        label: 'Metrics to report' },
  { id: 'ai-traffic-ga4-search-console',  label: 'AI traffic in GA4' },
  { id: 'track-with-poliris',             label: 'Tracking with Poliris' },
  { id: 'not-mentioned',                  label: 'When AI skips you' },
  { id: 'faq',                            label: 'FAQ' },
  { id: 'sources',                        label: 'Sources' },
];

// Shown in full on the page (no accordion) and published as FAQPage.
const FAQ_ITEMS = [
  {
    id: 'faq-track-chatgpt-free',
    q: 'Can I track brand mentions in ChatGPT for free?',
    a: 'Yes. Write 10 to 20 buyer questions, ask ChatGPT each one in a fresh chat from the same country, and log whether it names you, cites your site and how it describes you. Repeat weekly. For clicks, filter GA4 for chatgpt.com, which ChatGPT adds to the links it cites.',
  },
  {
    id: 'faq-ga4-chatgpt-traffic',
    q: 'Does Google Analytics show traffic from ChatGPT?',
    a: 'Yes. GA4 has an AI Assistant default channel for visits from recognized assistants such as ChatGPT, Gemini, Copilot and Grok, and ChatGPT adds utm_source=chatgpt.com to links from its search results. GA4 still misses visits without a referrer and mentions that send no click.',
  },
  {
    id: 'faq-ai-overviews-search-console',
    q: 'Can I see AI Overviews traffic in Search Console?',
    a: 'Yes. The Generative AI performance report in Search Console shows clicks, impressions and CTR from AI Overviews and AI Mode, by page, country, date and device. It covers your own site only, not competitors, and it does not include the Gemini app.',
  },
  {
    id: 'faq-how-often',
    q: 'How often should I check AI answers for my brand?',
    a: 'Weekly suits most brands, because answers vary from run to run and a weekly trend smooths that out. Monthly can work in a slow category. Check daily around launches, campaigns or a reputation issue, and keep the same questions so the runs stay comparable.',
  },
  {
    id: 'faq-competitors-not-brand',
    q: 'Why does AI mention my competitors but not my brand?',
    a: 'Usually because the sources engines rely on for your category name your competitors and not you, or because no page on your site answers the question plainly. Check which sites the answers cite, whether AI crawlers can read your pages, and whether you appear on the shortlists those sites publish.',
  },
  {
    id: 'faq-what-is-tracker',
    q: 'What is an AI visibility tracker?',
    a: 'An AI visibility tracker is software that sends your buyer questions to AI engines on a schedule and records which brands each answer names, which sites it cites and how it describes you. It replaces the manual spreadsheet and keeps the history, so you can compare runs and competitors over time.',
  },
  {
    id: 'faq-ai-mode',
    q: 'Can I track mentions in Google AI Mode?',
    a: 'Yes, in two ways. Search Console\'s Generative AI performance report shows clicks and impressions from AI Mode for your own pages. To see which brands AI Mode names for your buyer questions, run those questions yourself or use a tool that includes AI Mode in its tracked engines.',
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

export default function AiVisibilityTrackingPage() {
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
      articleSection: 'AI Visibility',
      keywords: 'AI visibility tracking, how to track AI visibility, AI brand monitoring, track brand mentions in ChatGPT, AI referral traffic GA4',
      about: [
        { '@type': 'Thing', name: 'AI search visibility' },
        { '@type': 'Thing', name: 'Brand monitoring' },
      ],
      citation: [
        'https://support.google.com/analytics/answer/9756891',
        'https://support.google.com/analytics/answer/13051316',
        SRC.openai,
        'https://support.google.com/webmasters/answer/16984139',
        SRC.aiFeatures,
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
        { '@type': 'ListItem', position: 3, name: 'AI Visibility Tracking', item: url },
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
              <span>13 min read</span>
              <span className="bp-dot" />
              <span>Poliris Team</span>
              <span className="bp-dot" />
              <span><time dateTime={PUBLISHED}>Dec 18, 2026</time></span>
            </div>
            <h1 className="bp-title">{H1}</h1>
            <p className="bp-deck">AI visibility tracking means running a fixed set of buyer questions through ChatGPT, Gemini, Perplexity, Claude, Copilot and Google AI Overviews on a schedule. You log whether each answer names your brand, cites your site and describes you correctly, then compare runs over time and check AI referral traffic in GA4.</p>
          </header>

          <Section id="what-is-ai-visibility-tracking" title="What is AI visibility tracking?">
            <p>AI visibility tracking, also called AI brand monitoring, means checking on a schedule whether AI assistants name your brand when buyers ask about your category, whether they link to your site, and what they say about you. A mention, a citation and a recommendation are different signals, so log them separately instead of counting one blended number.</p>
            <Table
              cols={['Signal', 'What it is', 'Why it matters']}
              rows={[
                ['Mention', 'The answer names your brand', 'Buyers see you at all'],
                ['Recommendation', 'The answer suggests you as an option to choose', 'Closest to a buying decision'],
                ['Citation', 'The answer links to a page on your site as a source', 'Can send traffic, and shows which page the engine trusts'],
                ['Sentiment', 'How the answer describes you: positive, neutral or negative', 'A mention can still hurt you'],
                ['Cited sources', 'The other sites the answer relies on', 'Tells you where to earn mentions'],
              ]}
            />
            <p>Our guide to <Link to={`/${lang}/blog/ai-brand-visibility-strategies`}>how brands get mentioned and cited by AI</Link> covers why these signals move. This guide is about measuring them.</p>
          </Section>

          <Section id="which-ai-engines" title="Which AI engines should you track?">
            <p>Track the assistants your buyers use, in the countries where you sell. For most brands that means ChatGPT, Gemini, Perplexity, Claude and Copilot, plus Google AI Overviews and AI Mode, because they sit inside Google Search itself. Only Google and Microsoft give site owners first-party data, and only for their own surfaces.</p>
            <Table
              cols={['Engine', 'What you can see from outside', 'Free first-party data']}
              rows={[
                ['ChatGPT', 'The answer, named brands, linked sources', <>None on mentions; referral clicks reach your analytics tagged {utm}</>],
                ['Gemini', 'The answer and any source links it shows', 'None'],
                ['Perplexity', 'The answer and its numbered sources', 'None'],
                ['Claude', 'The answer and any sources from web search', 'None'],
                ['Copilot', 'The answer and its cited links', 'Bing Webmaster Tools AI Performance'],
                ['Google AI Overviews and AI Mode', 'The summary and its source links', 'Search Console Generative AI performance report'],
                ['Grok', 'The answer and any sources', 'None'],
              ]}
            />
            <p>Start with the three or four engines your buyers use most, then widen. Tracking eight engines in one market tells you less than tracking four engines in each market you sell in.</p>
          </Section>

          <Section id="track-for-free" title="How do you track AI visibility for free?">
            <p>Write 10 to 20 buyer questions, ask ChatGPT and each other engine the same questions in a fresh session from the same country, and log the result of every answer in a spreadsheet. Repeat on the same day each week. It costs only time, and it shows whether a tracking tool is worth paying for.</p>
            <ol className="bp-steps">
              <li><strong>Write the questions.</strong> Use questions buyers ask before they know your name, such as "best payroll software for a 20-person company", not "is [your brand] good". Leave branded questions for a separate check.</li>
              <li><strong>Control the setup.</strong> Use a fresh chat with no memory or custom instructions, the same country and language each time, and note whether web search was on.</li>
              <li><strong>Ask every engine the same wording.</strong> Changing a single word changes the answer, so copy and paste.</li>
              <li><strong>Log every answer.</strong> Record one row per question and engine (template below).</li>
              <li><strong>Re-run on a fixed day.</strong> Weekly suits most brands. Keep the questions fixed for at least a month before you change them, so runs stay comparable.</li>
            </ol>
            <Table
              minWidth="1100px"
              cols={['Date', 'Engine', 'Question', 'Mentioned?', 'Position in answer', 'Recommended?', 'Cited your URL', 'Sentiment', 'Competitors named', 'Sources cited']}
              rows={[
                ['2026-12-18', 'ChatGPT', 'best payroll software for a 20-person company', 'Yes', '3 of 5', 'No', 'None', 'Neutral', 'Brand A, Brand B, Brand C', '2 review sites, 1 vendor blog'],
              ]}
            />
            <p><em>Example row with placeholder brands. Log every answer, including the ones where you are absent: those rows are the ones that show the gap.</em></p>
            <p>The manual method breaks down past a few dozen questions per engine, per market. That is when a tool earns its cost, mostly by running the same prompts on a schedule and keeping the history.</p>
          </Section>

          <Section id="which-prompts" title="Which prompts should you track?">
            <p>Track the questions that lead to a purchase in your category: category questions, comparisons, alternatives to a named competitor, and problems your product solves. Pull them from real demand, such as Search Console queries, sales calls, support tickets and People Also Ask. Keep branded questions in a separate group.</p>
            <Table
              cols={['Prompt type', 'Example', 'What it tells you']}
              rows={[
                ['Category', '"best project management tool for agencies"', 'Whether you make the shortlist'],
                ['Comparison', '"[Tool A] vs [Tool B] for a small team"', 'How you are positioned against named rivals'],
                ['Alternative', '"alternatives to [competitor]"', 'Whether you are suggested when buyers leave a rival'],
                ['Problem', '"how to stop missing client deadlines"', 'Whether you appear before buyers know the category'],
                ['Branded', '"is [your brand] good for agencies"', 'Whether facts about you are correct'],
              ]}
            />
            <p>Start with 10 to 20 questions for one product in one market. As you add comparison and problem questions, 20 to 50 per market usually covers the main buying paths. Add a set per market and language instead of translating one list word for word.</p>
          </Section>

          <Section id="why-answers-change" title="Why do AI answers change from one run to the next?">
            <p>AI answers are generated each time, not retrieved from a fixed list. The same question can name different brands from one run to the next, and engines change models, search sources and features often. One run is a snapshot. Read the trend across several runs before you decide anything.</p>
            <p>Three habits keep the noise down. Ask each question more than once per run, or run it on more than one day, and count how often you appear rather than whether you appeared once. Compare the same engine, country and language over time, not one engine against another. Note model and product changes in your log, because a drop on the day an engine ships a new model says more about the engine than about your brand.</p>
          </Section>

          <Section id="metrics" title="Which metrics should you report?">
            <p>Report how often answers name you, how often they cite your site, your share against competitors, where you appear in the answer, and how you are described. Track each by engine, market and prompt group. Without the cited sources behind each answer, you can see that you are missing but not where to fix it.</p>
            <Table
              cols={['Metric', 'How to calculate it', 'What a low number points to']}
              rows={[
                ['Mention rate', 'Answers that name the brand ÷ answers checked', 'Weak presence on the sources engines use for your category'],
                ['Share of voice', 'Your mentions ÷ mentions of all tracked brands', 'Competitors own the comparisons and shortlists'],
                ['Average position', 'Average rank of the brand when it appears', 'You are named, but as an afterthought'],
                ['Citation rate', 'Answers that cite a page on your domain ÷ answers checked', 'No page answers the question in a form engines can quote'],
                ['Sentiment', 'Share of positive, neutral and negative mentions', 'Outdated or negative descriptions on third-party pages'],
                ['Cited sources', 'Domains and URLs the answers rely on', 'The sites to earn coverage on'],
              ]}
            />
            <p>There is no universal "good" share of voice. Compare yourself with the competitors the engines already name in your category, and with your own trend.</p>
          </Section>

          <Section id="ai-traffic-ga4-search-console" title="How do you see AI traffic in GA4 and Search Console?">
            <p>GA4 now groups visits from recognized AI assistants into an AI Assistant channel, and ChatGPT tags the links it cites with {utm}. Search Console reports clicks from AI Overviews and AI Mode, and Bing Webmaster Tools reports Copilot citations. None of them shows mentions that send no click.</p>
            <p><strong>GA4.</strong> Google defines the <Ext href={SRC.ga4Channel}>AI Assistant default channel</Ext> as visits from sources like ChatGPT, Gemini, Deepseek, Copilot or Grok, and excludes Google's AI Overviews and AI Mode. When the referrer matches Google's list, the session medium is set to <code>ai-assistant</code>. Open Reports, then Acquisition, then Traffic acquisition, and look for the AI Assistant row.</p>
            <p><strong>ChatGPT links.</strong> OpenAI's <Ext href={SRC.openai}>publisher FAQ</Ext> says ChatGPT adds {utm} to referral URLs from its search results, provided you allow OAI-SearchBot. Filter Session source for chatgpt.com to see those visits and their landing pages.</p>
            <p><strong>Assistants outside Google's list.</strong> Google does not publish the full referrer list. If you see AI referrers under Referral, build a <Ext href={SRC.ga4Custom}>custom channel group</Ext> with a source rule that matches their domains, such as perplexity.ai and claude.ai, and place it above Referral.</p>
            <p><strong>Search Console.</strong> The <Ext href={SRC.gsc}>Generative AI performance report</Ext> shows clicks, impressions and CTR from AI Overviews and AI Mode, by page, country, date and device. It does not include the Gemini app. Google also points to <Ext href={SRC.aiFeatures}>Search Console Insights</Ext> for the query groups that led to appearances in AI Overviews and AI Mode.</p>
            <p><strong>Bing Webmaster Tools.</strong> <Ext href={SRC.bing}>AI Performance</Ext> reports citations of your pages across Copilot, Bing AI summaries and select partners, in public preview since 10 February 2026.</p>
            <Table
              cols={['Source', 'What it counts', 'What it misses']}
              rows={[
                ['GA4 AI Assistant channel', 'Sessions from recognized AI assistants', "Visits with no referrer, assistants not on Google's list, AI Overviews and AI Mode"],
                [utm, 'Clicks on links ChatGPT cites', 'Mentions with no link, copied URLs'],
                ['Search Console Generative AI report', 'Clicks and impressions in AI Overviews and AI Mode', 'Competitors, other engines, the Gemini app'],
                ['Bing AI Performance', 'Citations in Copilot and Bing AI summaries', 'Engines outside Microsoft'],
              ]}
            />
            <p>Treat this traffic as a floor, not a total. Many answers name a brand without a link, and buyers who read your name and search for it later arrive as branded search or direct traffic.</p>
          </Section>

          <Section id="track-with-poliris" title="How do you track AI visibility with Poliris?">
            <p>In Poliris AI Visibility you choose a product, a trading zone and a language, and Poliris writes 20 buyer questions with 10 preselected. It runs them on the models you pick, shows which answers mention you and which sources they cite, and can repeat the run every day, week or month.</p>
            <p>The workflow follows the manual method, without the spreadsheet:</p>
            <ol className="bp-steps">
              <li><strong>Set the scope.</strong> Pick the product, the trading zone and the language. Each trading zone gets its own audit, so markets stay separate, and an audit can be copied to a new zone.</li>
              <li><strong>Review the questions.</strong> Keep at least 5 of the 10 preselected questions, swap in your own with Add Prompt, and choose 3 to 5 topics.</li>
              <li><strong>Choose the models.</strong> Web models include ChatGPT, Gemini, Perplexity, Claude, Grok, Google AI Mode and Google AI Overview. API models need a paid plan.</li>
              <li><strong>Read the results.</strong> The AI Visibility score shows how often the models mention your brand, out of 100. Prompt Explorer shows each question with the model answers, and Source intelligence shows the share of answers citing your site and the domains they cite instead.</li>
              <li><strong>Check how you are described.</strong> <Link to={`/${lang}/sentiment`}>AI Sentiment scores each answer as positive, neutral or negative by topic</Link>, so you can see which buying criteria hurt you.</li>
              <li><strong>Schedule and compare.</strong> Auto-run repeats the audit every day, week or month at a set time. History shows each past run, and Export downloads the data to Excel.</li>
            </ol>
            <p>Our <Link to={`/${lang}/docs/ai-reputation`}>AI Reputation docs explain each score and setting</Link>, and <Link to={`/${lang}/visibility`}>AI Visibility tracks share of voice and cited sources by market</Link>. The Free plan runs a 7-day trial with 200 credits, 2 web models and 10 prompts per audit; paid plans start at $29 a month on <Link to={`/${lang}/pricing`}>Poliris pricing</Link>.</p>
            <p><strong><a href="https://app.poliris.io/en" target="_blank" rel="noopener noreferrer">Start free</a></strong> to run your first questions, or <strong><a href="https://cal.com/team/poliris/discovery-call" target="_blank" rel="noopener noreferrer">book a demo</a></strong> to see a run on your own category.</p>
          </Section>

          <Section id="not-mentioned" title="What should you do when AI doesn't mention your brand?">
            <p>Look at the answers where competitors appear and you don't, then work back from the sources they cite. The usual causes are crawler access, no page that answers the question plainly, and too few third-party mentions. Fix those, keep the same prompts, and judge the result across several runs.</p>
            <ul>
              <li><strong>Access.</strong> Check that search crawlers such as OAI-SearchBot, PerplexityBot and Claude-SearchBot can fetch your pages, and that the content is in the raw HTML. The <Link to={`/${lang}/technical-audit`}>Technical Audit checks AI crawler access and robots.txt</Link>.</li>
              <li><strong>Answers.</strong> Give each buyer question a page that answers it in the first lines, in a passage an engine can quote. Our article on <Link to={`/${lang}/blog/ranking-on-google-but-not-cited-by-ai`}>why ranking #1 doesn't guarantee an AI citation</Link> goes through each cause.</li>
              <li><strong>Sources.</strong> The cited sources column is your outreach list: reviews, comparisons and directories that engines already trust. Our guide to <Link to={`/${lang}/docs/citations`}>finding the sources AI cites for your topic</Link> shows how to work through it.</li>
            </ul>
            <p>If you are choosing software for this, our comparison of <Link to={`/${lang}/blog/generative-engine-optimization-tools`}>generative engine optimization tools by type and price</Link> lists ten options with prices checked in December 2026.</p>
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

          <Section id="sources" title="Sources">
            <Table
              cols={['Source', 'What we took from it', 'Checked']}
              rows={[
                [<Ext key="s1" href={SRC.ga4Channel}>Google Analytics Help: traffic-source dimensions</Ext>, 'AI Assistant channel definition, sources named, exclusions, ai-assistant medium', '18 Dec 2026'],
                [<Ext key="s2" href={SRC.ga4Custom}>Google Analytics Help: custom channel groups</Ext>, 'Building your own AI assistants channel', '18 Dec 2026'],
                [<Ext key="s3" href={SRC.openai}>OpenAI Publishers and Developers FAQ</Ext>, 'utm_source=chatgpt.com on ChatGPT search referrals, OAI-SearchBot access', '18 Dec 2026'],
                [<Ext key="s4" href={SRC.gsc}>Search Console Help: Generative AI performance report</Ext>, 'Metrics, dimensions, surfaces covered, Gemini app excluded', '18 Dec 2026'],
                [<Ext key="s5" href={SRC.aiFeatures}>Google Search Central: AI features and your website</Ext>, 'Monitoring in Search Console, Insights query groups and impression share', '18 Dec 2026'],
                [<Ext key="s6" href={SRC.bing}>Bing Webmaster Blog: AI Performance</Ext>, 'Copilot and Bing AI citations report, public preview date', '16 Dec 2026'],
                [<Link key="s7" to={`/${lang}/docs/ai-reputation`}>Poliris AI Reputation docs</Link>, 'Setup, questions, models, scores, auto-run, history, export', '18 Dec 2026'],
                [<Link key="s8" to={`/${lang}/pricing`}>Poliris pricing</Link>, 'Free plan limits, Starter price', '18 Dec 2026'],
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
