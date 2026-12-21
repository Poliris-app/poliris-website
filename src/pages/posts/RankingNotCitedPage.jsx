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

// Real screenshot figure: own width/height, lazy, scales down to the column.
function Shot({ file, alt, width, height, caption }) {
  return (
    <figure className="bp-figure bp-figure--shot">
      <img src={`${import.meta.env.BASE_URL}Blogs/ranking-not-cited/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Share image (Open Graph, X, BlogPosting), cut from the blog card cover.
const SHARE_IMAGE = {
  path: '/Blogs/share/ranking-on-google-but-not-cited-by-ai-1200x630.jpg',
  alt: 'A row of wooden blocks by height, with a blue pin on a short block, not the tallest',
  width: 1200,
  height: 630,
};

// French version: RankingNotCitedFrPage.jsx (same sections, data and figures).
const SLUG = 'ranking-on-google-but-not-cited-by-ai';
const PAGE = `blog/${SLUG}`;
const PUBLISHED = '2026-12-15';
const UPDATED = '2026-12-16';

const TITLE = 'Ranking on Google but Not Cited by AI? Causes and Fixes';
const DESCRIPTION = 'Ranking on Google but not cited by AI? See why the two are separate decisions, the eligibility checks that block citations, and how to test and fix each.';
const OG_DESCRIPTION = "Why a #1 Google ranking doesn't guarantee an AI citation, and a step-by-step diagnostic for AI Overviews, ChatGPT, Perplexity, Claude and Copilot.";
const H1 = "You Rank on Google but AI Doesn't Cite You: Why and How to Fix It";

// Sources cited in the article. External, so they open in a new tab.
const SRC = {
  google: 'https://developers.google.com/search/docs/appearance/ai-features',
  robotsMeta: 'https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag',
  ahrefs: 'https://ahrefs.com/blog/ai-overview-citations-top-10/',
  openai: 'https://developers.openai.com/api/docs/bots',
  perplexity: 'https://docs.perplexity.ai/guides/bots',
  anthropic: 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler',
  bing: 'https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview',
  gemini: 'https://support.google.com/gemini/answer/14143489?hl=en',
  firebase: 'https://firebase.google.com/docs/ai-logic/grounding-google-search',
};
const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

const SECTIONS = [
  { id: 'why-ranking-is-not-citation', label: 'Why ranking #1 is not a citation' },
  { id: 'citation-gap-data',           label: 'The citation gap in real data' },
  { id: 'eligibility',                 label: 'Is your page eligible?' },
  { id: 'javascript',                  label: 'Reading without JavaScript' },
  { id: 'quotable-passages',           label: 'Passages AI can quote' },
  { id: 'third-party-sources',         label: 'Other sites vouching for you' },
  { id: 'entity-clarity',              label: 'Which company you are' },
  { id: 'check-ai-citations',          label: 'Checking AI citations today' },
  { id: 'diagnostic',                  label: 'A diagnostic for this week' },
  { id: 'faq',                         label: 'FAQ' },
];

// Shown in full on the page (no accordion) and published as FAQPage.
const FAQ_ITEMS = [
  {
    q: 'Why does AI cite my competitors instead of me?',
    a: "Usually because the pages AI engines retrieve for your topic name them and not you. In the Brand X data above, media sites and best-of lists took most citations, and those pages listed competitors. Check which sources each engine cites for your prompts, then work on getting included in the ones that matter.",
  },
  {
    q: 'Does schema markup make AI cite my page?',
    a: "No markup guarantees a citation. Google says you don't need AI-specific markup to appear in its AI features, and structured data isn't required, though it still helps with rich results. Use schema to describe what's visibly on the page and your organization accurately, then rely on access, clear passages and outside sources to earn citations.",
  },
  {
    q: 'Does llms.txt help AI engines cite me?',
    a: "Not for Google. Google's documentation says you don't need llms.txt files, AI-specific markup or Markdown versions of pages, and that Google Search doesn't use them. It's fine to maintain one as a convenience file, but don't expect it to fix a citation gap.",
  },
  {
    q: 'Should I block GPTBot?',
    a: "That's a training decision, not a visibility one. OpenAI says GPTBot collects content that may be used to train its models, while OAI-SearchBot surfaces sites in ChatGPT search, and the two are controlled independently. You can block GPTBot and still allow OAI-SearchBot, so your pages stay eligible for ChatGPT search answers.",
  },
  {
    q: 'Should I block Google-Extended?',
    a: "Only if you don't want Gemini to use your pages. Google's documentation says Grounding with Google Search doesn't use pages that disallow Google-Extended, so blocking it can keep you out of Gemini answers built on that grounding. Google-Extended is a control token you set in robots.txt, not a separate crawler.",
  },
  {
    q: 'Can I stop Google from using my page in AI Overviews?',
    a: "Yes, partly. Google says the nosnippet rule keeps a page's content from being used as a direct input for AI Overviews and AI Mode, and max-snippet limits how much can be used. Both also shrink your regular search snippet, and noindex removes the page from Search entirely, so most sites shouldn't use them.",
  },
  {
    q: 'How long do robots.txt changes take to apply?',
    a: "OpenAI says changes for OAI-SearchBot can take about 24 hours, and Perplexity says changes can take up to 24 hours. Anthropic says its crawlers honor robots.txt. After a change, check your server logs for the crawler's next visit before you measure answers again.",
  },
  {
    q: "Can a page that doesn't rank on Google still be cited by AI?",
    a: "Yes. In Ahrefs' 2026 study, many pages cited in AI Overviews didn't appear in the top 100 for the original query, because answers draw on related fan-out queries and other formats such as video. Engines outside Google use their own indexes, so a page can be cited there without ranking in Google at all.",
  },
];

const CURL_EXAMPLE = 'curl -s -A "Mozilla/5.0 (compatible; OAI-SearchBot/1.0)" https://example.com/your-page | grep -c "<h2"';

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

export default function RankingNotCitedPage() {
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
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl(lang, 'home') },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl(lang, 'blog') },
        { '@type': 'ListItem', position: 3, name: 'Ranking on Google but not cited by AI', item: url },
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
              <span><time dateTime={PUBLISHED}>Dec 15, 2026</time></span>
              <span className="bp-dot" />
              <span>Updated <time dateTime={UPDATED}>Dec 16, 2026</time></span>
            </div>
            <h1 className="bp-title">{H1}</h1>
            <p className="bp-deck">Ranking and being cited are two separate decisions. Google's AI features pull pages through its core ranking systems, then fan out into related searches and choose passages. ChatGPT, Perplexity, Claude and Copilot use their own crawlers and indexes. A #1 ranking helps, but it guarantees nothing. Check crawler access, raw HTML, quotable passages, third-party sources and entity clarity.</p>
          </header>

          <div className="bp-section">
            <p>If you are ranking on Google but not cited by AI, or ChatGPT and AI Overviews keep recommending competitors instead of you, the cause is usually one of five things. Most can be tested in an afternoon. Below is each one, how to check it, and a diagnostic you can run this week. For the wider picture of how brands earn mentions in AI answers, start with <Link to={`/${lang}/blog/ai-brand-visibility-strategies`}>how brands get mentioned and cited by AI</Link>.</p>
          </div>

          <Section id="why-ranking-is-not-citation" title="Why doesn't ranking #1 on Google mean AI will cite you?">
            <p>A ranking is a judgment about a whole page for one query. An AI citation is a judgment about a passage, often for a set of related queries the engine generated itself. Google's AI features start from the same index as regular results, but they look wider than the original results page. Other AI engines run their own retrieval entirely.</p>
            <p>Two terms matter here. An AI citation is a source link shown with an answer. A mention is your brand named in the answer text. You can earn one without the other, so measure both.</p>
            <p>Google says its generative AI features "are rooted in our core Search ranking and quality systems." It also describes query fan-out: a set of concurrent, related queries the model generates to fetch more results (<Ext href={SRC.google}>Google Search Central</Ext>). Your page can win the query you track and still lose the fan-out queries the answer is built from.</p>
            <CitationPathDiagram />
            <p>The gap shows up in the data. In a study of 863,000 keyword results and 4 million cited URLs, Ahrefs found that 37.9% of URLs cited in AI Overviews also appeared in the top 10 for the same query (published March 2026, updated May 2026). Its July 2025 study had found about 76%, though Ahrefs notes the two aren't fully comparable because its parsing changed (<Ext href={SRC.ahrefs}>Ahrefs</Ext>).</p>
            <p>Outside Google, each engine finds pages its own way:</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Engine</th>
                    <th scope="col">How it finds web pages</th>
                    <th scope="col">What to check</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Google AI Overviews and AI Mode</td>
                    <td>Google's index and core ranking systems, plus query fan-out</td>
                    <td>Indexing, snippet eligibility, snippet controls</td>
                    <td><Ext href={SRC.google}>Google Search Central</Ext></td>
                  </tr>
                  <tr>
                    <td>Gemini</td>
                    <td>The Gemini app shows source links when a response has them. Grounding with Google Search skips pages that disallow Google-Extended</td>
                    <td>Google indexing, and Google-Extended in robots.txt</td>
                    <td><Ext href={SRC.gemini}>Gemini Apps Help</Ext>, <Ext href={SRC.firebase}>Google Firebase docs</Ext></td>
                  </tr>
                  <tr>
                    <td>ChatGPT search</td>
                    <td>OAI-SearchBot surfaces sites in ChatGPT search; GPTBot is for model training</td>
                    <td>robots.txt rules for OAI-SearchBot</td>
                    <td><Ext href={SRC.openai}>OpenAI</Ext></td>
                  </tr>
                  <tr>
                    <td>Perplexity</td>
                    <td>PerplexityBot indexes pages for results; Perplexity-User fetches pages when a user asks</td>
                    <td>robots.txt rules for PerplexityBot</td>
                    <td><Ext href={SRC.perplexity}>Perplexity</Ext></td>
                  </tr>
                  <tr>
                    <td>Claude</td>
                    <td>Claude-SearchBot indexes for search; Claude-User fetches on request; ClaudeBot is for training</td>
                    <td>robots.txt rules for all three</td>
                    <td><Ext href={SRC.anthropic}>Anthropic</Ext></td>
                  </tr>
                  <tr>
                    <td>Microsoft Copilot</td>
                    <td>Citations reported in Bing Webmaster Tools AI Performance</td>
                    <td>Bing indexing and the AI Performance report</td>
                    <td><Ext href={SRC.bing}>Bing Webmaster Blog</Ext></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="citation-gap-data" title="What does the citation gap look like in real data?">
            <p>We track a B2B software brand, here called Brand X, in Poliris AI Visibility. In a November 30, 2026 run of 13 buyer questions across ChatGPT, Claude, Google AI Overview and Grok in the United States, none of the 52 answers named Brand X and one cited its site. Media sites and best-of lists took most citations.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Measure (AI Visibility, United States, run of November 30, 2026)</th>
                    <th scope="col">Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Answers that named Brand X</td><td>0 of 52</td></tr>
                  <tr><td>Answers that cited Brand X's site</td><td>1 of 52 (Grok, its homepage)</td></tr>
                  <tr><td>ChatGPT, Claude and Google AI Overview answers citing Brand X's site</td><td>0 of 13 each</td></tr>
                  <tr><td>The five most-named tools in the same answers</td><td>Named in 58% to 77% of answers</td></tr>
                  <tr><td>Sites cited across three runs (November 24 to 30)</td><td>728, of which 300 cited competitors but not Brand X</td></tr>
                </tbody>
              </table>
            </div>
            <Shot file="answers-citing-the-site-2026-11-30.webp" width="1126" height="446" alt="AI Visibility: 1 of 52 answers cited Brand X; ChatGPT, Claude and Google AI Overview 0 of 13 each" caption="Figure 2. Answers citing Brand X's site in the November 30, 2026 run, United States. Brand names are replaced with generic labels. Screenshot from Poliris AI Visibility." />
            <p>Google AI Overview behaved differently from the other three engines. In the same project's source data it drew 17% of its citations from community sites such as forums, against 1% or less for ChatGPT, Claude and Grok. One engine's sources aren't another's, so check each engine on its own.</p>
            <Shot file="sources-by-ai-model-2026-11-30.webp" width="746" height="504" alt="Citation sources by AI model: Google AI Overview takes 17% from communities, others 1% or less" caption="Figure 3. Where each AI engine found its sources, by type of site. Screenshot from Poliris AI Visibility." />
            <p>On Google, Brand X isn't on page one for any of the 18 non-branded searches tracked for it (<Link to={`/${lang}/keywords`}>Poliris Keywords</Link>, last updated November 24, 2026). So Brand X has both gaps, not just one. That makes the lesson clearer: in this category, third-party pages decide most answers, and a page-one ranking on its own wouldn't change that. You can see <Link to={`/${lang}/docs/ai-reputation`}>how AI Visibility runs prompts across engines</Link> in the docs.</p>
            <h3>Cited but not named</h3>
            <p>The one answer that cited Brand X's site didn't mention Brand X by name. A page can be used as a source while the brand stays out of the answer text, so track mentions and citations as two separate measures.</p>
          </Section>

          <Section id="eligibility" title="Is your page eligible to be cited at all?">
            <p>Before content quality matters, the page has to be reachable and quotable. Google requires a page to be indexed and eligible to show with a snippet before it can appear in its AI features. Other engines need their search crawler to be allowed in. One blocking rule or snippet directive can remove a ranking page from AI answers entirely.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Check</th>
                    <th scope="col">Why it matters</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>The page is indexed and can show a snippet</td>
                    <td>Google's stated eligibility rule for AI Overviews and AI Mode</td>
                    <td><Ext href={SRC.google}>Google Search Central</Ext></td>
                  </tr>
                  <tr>
                    <td>Your site is included in Search generative AI features in Search Console</td>
                    <td>Google lists this as a requirement on the same page</td>
                    <td><Ext href={SRC.google}>Google Search Central</Ext></td>
                  </tr>
                  <tr>
                    <td>No <code>nosnippet</code> on the page</td>
                    <td>Google says <code>nosnippet</code> also prevents the content from being used as a direct input for AI Overviews and AI Mode</td>
                    <td><Ext href={SRC.robotsMeta}>Google robots meta tag docs</Ext></td>
                  </tr>
                  <tr>
                    <td><code>max-snippet</code> isn't set too low</td>
                    <td>Google says it also limits how much content can be used as input for AI Overviews and AI Mode</td>
                    <td><Ext href={SRC.robotsMeta}>Google robots meta tag docs</Ext></td>
                  </tr>
                  <tr>
                    <td>OAI-SearchBot, PerplexityBot and Claude-SearchBot are allowed in robots.txt</td>
                    <td>These are the search crawlers; blocking them removes you from those engines' search results</td>
                    <td>Vendor docs linked above</td>
                  </tr>
                  <tr>
                    <td>Your CDN or firewall doesn't challenge AI crawlers</td>
                    <td>Bot protection can block crawlers that robots.txt allows</td>
                    <td>Check your CDN's bot settings and server logs</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>A common mistake is treating every AI bot as one switch. OpenAI states that OAI-SearchBot and GPTBot are controlled independently, so you can opt out of training with GPTBot and still appear in ChatGPT search. You can <Link to={`/${lang}/technical-audit`}>check AI crawler access and snippet controls</Link> across every page with Poliris Technical Audit.</p>
            {/* TODO: link "robots.txt rules for each AI crawler" to /en/blog/robots-txt-ai-crawlers once published */}
          </Section>

          <Section id="javascript" title="Can AI crawlers read your page without JavaScript?">
            <p>Only trust what is in the HTML your server sends. Google renders JavaScript, but unless an AI crawler's own documentation says it runs scripts, assume it reads the raw response. If your main copy, headings or JSON-LD are injected client-side, a ranking page can look empty to the engine that is building the answer.</p>
            <p>Test it in two minutes:</p>
            <ol className="bp-steps">
              <li>
                Fetch the raw HTML of your ranking page:
                <pre className="bp-code"><code>{CURL_EXAMPLE}</code></pre>
              </li>
              <li>Search the output for the first sentence of your main answer and for <code>application/ld+json</code>.</li>
              <li>Compare it with the rendered page in your browser's inspector. Anything that appears only after rendering is at risk.</li>
              <li>If content is missing, move it to server-side rendering or static generation for that template.</li>
            </ol>
            {/* TODO: link "whether AI crawlers run JavaScript" to /en/blog/ai-crawlers-javascript once published */}
          </Section>

          <Section id="quotable-passages" title="Does your page answer the question in a passage AI can quote?">
            <p>AI answers are built from passages, not whole pages. A page can rank on overall relevance while burying the actual answer under an introduction, a story or a product pitch. Engines lift short, self-contained passages that state the answer, its conditions and its source in the first sentences of a section.</p>
            <p>Microsoft's guidance for earning citations in Copilot and Bing's AI summaries points the same way: build depth on topics you already cover well, use clear headings, tables and FAQ sections, support claims with examples, data and cited sources, and keep content fresh (<Ext href={SRC.bing}>Bing Webmaster Blog</Ext>). Google puts it simply: optimizing for generative AI search "is optimizing for the search experience, and thus still SEO."</p>
            <p>Here's a real example from our own blog. Our guide to AI brand visibility answered "How soon do results show after setup?" with the first version below. It names no timeframe, no step and no source, so an engine has nothing it can quote with confidence.</p>
            <div className="bp-table-wrap">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th scope="col">Before (published)</th>
                    <th scope="col">After (quotable on its own)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>"Expect early signal from AI brand visibility within the first few cycles and compounding gains after that, as each step is measured rather than assumed. Rushing the setup delays the payoff."</td>
                    <td>"Your first AI Visibility run gives you a baseline as soon as it finishes. OpenAI and Perplexity say robots.txt changes reach their crawlers within about 24 hours. How fast answers change after that varies by engine and prompt, so re-run the same prompts on a fixed schedule and compare like with like."</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Rewrite the sections that should be cited so each one opens with a direct answer. Our guide to <Link to={`/${lang}/blog/ai-content-optimization-brand-visibility`}>rewriting sections so AI can quote them</Link> covers the process, and Poliris Content Writing can rewrite flagged sections against the same criteria.</p>
          </Section>

          <Section id="third-party-sources" title="Are other sites vouching for you?">
            <p>AI answers often cite third-party pages rather than the brand's own site, especially for comparisons and recommendations. If the pages an engine trusts for your topic never mention you, a strong ranking on your own domain won't make up for it. Finding those sources is a separate job from on-page work.</p>
            <p>Video is one example. Among AI Overview citations that didn't rank in Google's top 100 for the query, Ahrefs found 18.2% were YouTube URLs (<Ext href={SRC.ahrefs}>Ahrefs</Ext>). The sources that matter differ by topic, so measure your own category instead of copying someone else's list.</p>
            <p>In Poliris, Citations shows the sites AI assistants use for your prompts. "Review Citation" lists pages that already mention you, and "Acquire Citation" lists trusted sources where you're missing. "Prepare outreach" drafts the email to ask for a link, correct a fact or claim a listing. Poliris doesn't send it for you. You can <Link to={`/${lang}/docs/citations`}>find the sources AI cites for your topic</Link> in the docs.</p>
            <Shot file="cited-sites-ask-to-be-included-2026-11-30.webp" width="1126" height="732" alt={'Cited sites table: media sites citing competitors but not Brand X, each with "Ask to be included"'} caption="Figure 4. Sites AI engines cited across three runs, November 24 to 30, 2026, with the next step for each. Site names are replaced with generic labels. Screenshot from Poliris Citations data." />
          </Section>

          <Section id="entity-clarity" title="Is it clear which company you are?">
            <p>Engines need to know which entity a page is about before they can recommend it. Inconsistent company descriptions, a name shared with another business, or missing Organization data can lead an engine to skip you or describe someone else. This is an entity problem, not a ranking problem, and it needs entity fixes.</p>
            <p>Describe your company the same way on your site, your profiles and directories. Publish Organization structured data with <code>sameAs</code> links to profiles you actually control. Our guide to <Link to={`/${lang}/blog/entity-based-seo`}>entity-based SEO</Link> explains the model.</p>
            <p>Brand X has this problem too. In two signed-out Google searches for its name with US settings on December 15, 2026, Google treated the name as a misspelling of a better-known brand. In the first, the AI Overview described a different company with a similar name first and Brand X second, citing a plugin directory listing rather than Brand X's own site. In the second, it described only the better-known brand. Brand X's site wasn't on the first page either time.</p>
            <p>That's an entity gap, and no amount of ranking work on one page fixes it. The fixes: one consistent description of the brand on every page and profile, Organization data with <code>sameAs</code> links to profiles it controls, and listings on the third-party sites engines already cite for software.</p>
          </Section>

          <Section id="check-ai-citations" title="How do you check whether AI cites you today?">
            <p>Use the reports the platforms provide, then add prompt tracking across engines. Google Search Console and Bing Webmaster Tools now report AI citations for their own surfaces. Neither covers ChatGPT, Perplexity or Claude, so you also need a repeatable set of prompts run across engines on a schedule.</p>
            <ul className="bp-prose-list">
              <li><strong>Google Search Console:</strong> the Generative AI performance report shows clicks and impressions from AI experiences, and impression share shows how often responses linked to your site (<Ext href={SRC.google}>Google Search Central</Ext>).</li>
              <li><strong>Bing Webmaster Tools:</strong> AI Performance, in public preview since February 10, 2026, shows total citations, average cited pages, grounding queries and page-level citations across Copilot, Bing's AI summaries and select partners (<Ext href={SRC.bing}>Bing Webmaster Blog</Ext>).</li>
              <li><strong>Prompt tracking across engines:</strong> Poliris AI Visibility runs your prompts on ChatGPT, Gemini, Perplexity, Claude, Grok, Google AI Mode and Google AI Overview per trading zone. Prompt Explorer shows each engine's answer, and Source Intelligence shows which sites it cited. You can <Link to={`/${lang}/visibility`}>see which prompts and engines mention you</Link>.</li>
            </ul>
            <p>For the full method, see <Link to={`/${lang}/blog/ai-visibility-tracking`}>AI visibility tracking, step by step</Link>.</p>
          </Section>

          <Section id="diagnostic" title="Ranking on Google but not cited by AI: a diagnostic you can run this week">
            <p>Work from access to authority. First confirm engines can reach and quote the page, then check how the page reads in raw HTML, then fix the answer passages, then look at outside sources and entity signals. Re-test the same prompts after each change, so you can see which fix coincided with a new citation.</p>
            <ol className="bp-steps">
              <li><strong>List the gap.</strong> Pick 10 to 20 queries where you rank in the top 3. For each, record whether the AI Overview and two other engines cite you.</li>
              <li><strong>Check crawler rules.</strong> Review robots.txt for OAI-SearchBot, PerplexityBot and Claude-SearchBot, and your CDN's bot settings. In Poliris Technical Audit, the "AI Crawler Strategy (LLM Blockers)" test flags rules that block AI search crawlers.</li>
              <li><strong>Check snippet directives.</strong> Look for <code>nosnippet</code>, <code>data-nosnippet</code> and low <code>max-snippet</code> values. The "Meta Robots Snippet Suppression" test flags them.</li>
              <li><strong>Check raw HTML.</strong> Use the curl test above on each template. The "Document Structure Validity" and "JS Efficiency" tests cover the HTML as sent and script-built content. The <Link to={`/${lang}/docs/test-reference`}>Technical Audit test reference</Link> lists every check.</li>
              <li><strong>Rewrite the answer passages.</strong> Open each target section with a 40 to 60 word answer, add a table or steps where they fit, and cite primary sources.</li>
              <li><strong>Map the cited sources.</strong> Note which third-party pages the engines cite instead of you, and plan outreach or listings.</li>
              <li><strong>Re-run the same prompts</strong> on a fixed schedule and compare like with like.</li>
            </ol>
            <p>Poliris covers steps 2 to 4 in Technical Audit and steps 6 and 7 in AI Visibility, in one workspace. <strong><a href="https://app.poliris.io/en" target="_blank" rel="noopener noreferrer">Start free</a></strong> with a 7-day trial: 200 credits, a 100-page Technical Audit and an AI visibility audit on two AI models.</p>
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
            <p>Want to see where your brand stands across engines before you change anything? <strong><a href="https://cal.com/team/poliris/discovery-call" target="_blank" rel="noopener noreferrer">Book a demo</a></strong> and we'll walk through your prompts, citations and technical blockers.</p>
          </Section>
        </main>
      </div>
      <RelatedLinks page={PAGE} variant="band" />
      <Footer />
    </div>
  );
}
