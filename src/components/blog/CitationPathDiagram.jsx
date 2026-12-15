// Figure 1 of "ranking-on-google-but-not-cited-by-ai": the four steps from a
// ranking to a citation, and where a page drops out at each. Static inline
// SVG, prerendered into the HTML (no client JS). Scrolls sideways on narrow
// screens (.bp-figure-scroll) so the labels stay legible.
export default function CitationPathDiagram() {
  return (
    <figure className="bp-figure">
      <div className="bp-figure-scroll">
        <svg role="img" aria-labelledby="fig1-title fig1-desc" viewBox="0 0 960 280" width="100%" xmlns="http://www.w3.org/2000/svg" style={{ fontFamily: 'inherit', minWidth: 720 }}>
          <title id="fig1-title">From ranking to citation: four steps where a page can drop out</title>
          <desc id="fig1-desc">Step 1, index and rank: Google ranks the page, other engines crawl it with OAI-SearchBot, PerplexityBot or Claude-SearchBot. It breaks if a crawler is blocked or the page uses noindex or nosnippet. Step 2, retrieve: the engine runs related fan-out queries and pulls pages from its index. It breaks if the page isn't in the results for those queries. Step 3, select passages: the engine picks short passages that answer the question on their own. It breaks if the answer is buried, vague or only rendered by JavaScript. Step 4, cite: the answer quotes the passage and links the source. It breaks when third-party pages or a clearer entity win the citation.</desc>
          <defs>
            <marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#5B6B8C" />
            </marker>
          </defs>
          <g fontSize="15" fill="#1F2A44">
            <rect x="10" y="20" width="210" height="150" rx="12" fill="#F4F7FC" stroke="#C9D3E6" />
            <text x="28" y="52" fontWeight="700" fontSize="17">1. Index and rank</text>
            <text x="28" y="82">Google ranks your page.</text>
            <text x="28" y="104">Other engines crawl it</text>
            <text x="28" y="126">with their search bots.</text>
            <rect x="250" y="20" width="210" height="150" rx="12" fill="#F4F7FC" stroke="#C9D3E6" />
            <text x="268" y="52" fontWeight="700" fontSize="17">2. Retrieve</text>
            <text x="268" y="82">The engine runs related</text>
            <text x="268" y="104">fan-out queries and pulls</text>
            <text x="268" y="126">pages from its index.</text>
            <rect x="490" y="20" width="210" height="150" rx="12" fill="#F4F7FC" stroke="#C9D3E6" />
            <text x="508" y="52" fontWeight="700" fontSize="17">3. Select passages</text>
            <text x="508" y="82">It picks short passages</text>
            <text x="508" y="104">that answer the question</text>
            <text x="508" y="126">on their own.</text>
            <rect x="730" y="20" width="220" height="150" rx="12" fill="#EAF2FF" stroke="#7BA7F0" />
            <text x="748" y="52" fontWeight="700" fontSize="17">4. Cite</text>
            <text x="748" y="82">The answer quotes the</text>
            <text x="748" y="104">passage and links the</text>
            <text x="748" y="126">source page.</text>
          </g>
          <g stroke="#5B6B8C" strokeWidth="2" markerEnd="url(#fig1-arrow)">
            <line x1="222" y1="95" x2="246" y2="95" />
            <line x1="462" y1="95" x2="486" y2="95" />
            <line x1="702" y1="95" x2="726" y2="95" />
          </g>
          <g fontSize="14" fill="#B42318">
            <text x="10" y="212" fontWeight="700">Where it breaks</text>
            <text x="10" y="240">Blocked crawler,</text>
            <text x="10" y="260">noindex or nosnippet</text>
            <text x="250" y="240">Not in the results for</text>
            <text x="250" y="260">the fan-out queries</text>
            <text x="490" y="240">Answer buried, vague</text>
            <text x="490" y="260">or JavaScript-only</text>
            <text x="730" y="240">Third-party pages or a</text>
            <text x="730" y="260">clearer entity win it</text>
          </g>
          <line x1="10" y1="190" x2="950" y2="190" stroke="#E3E8F2" />
        </svg>
      </div>
      <figcaption>Figure 1. A ranking gets a page into step 1. Each later step is a separate chance to drop out.</figcaption>
    </figure>
  );
}
