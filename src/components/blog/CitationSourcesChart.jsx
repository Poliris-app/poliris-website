// Figure 2 of "ranking-on-google-but-not-cited-by-ai": share of citations by
// type of site in our own AI Visibility runs. Static inline SVG, prerendered
// into the HTML (no client JS). Scrolls sideways on narrow screens.
export default function CitationSourcesChart() {
  return (
    <figure className="bp-figure">
      <div className="bp-figure-scroll">
        <svg role="img" aria-labelledby="fig2-title fig2-desc" viewBox="0 0 720 330" width="100%" xmlns="http://www.w3.org/2000/svg" style={{ fontFamily: 'inherit', minWidth: 540, maxWidth: 640 }}>
          <title id="fig2-title">Where AI answers about AI visibility tools found their sources</title>
          <desc id="fig2-desc">Share of citations by type of site across three Poliris AI Visibility runs, November 24 to 30, 2026, United States: media sites 47 percent, competitor sites 25 percent, partnership sites 23 percent, communities 2 percent, platforms 1 percent, references 1 percent, poliris.io under 1 percent.</desc>
          <g fontSize="15" fill="#1F2A44">
            <text x="0" y="38">Media sites</text>
            <text x="0" y="80">Competitor sites</text>
            <text x="0" y="122">Partnerships</text>
            <text x="0" y="164">Communities</text>
            <text x="0" y="206">Platforms</text>
            <text x="0" y="248">References</text>
            <text x="0" y="290" fontWeight="700">poliris.io</text>
          </g>
          <g fill="#3B6FD8">
            <rect x="170" y="22" width="451" height="22" rx="4" />
            <rect x="170" y="64" width="240" height="22" rx="4" />
            <rect x="170" y="106" width="221" height="22" rx="4" />
            <rect x="170" y="148" width="19" height="22" rx="4" />
            <rect x="170" y="190" width="10" height="22" rx="4" />
            <rect x="170" y="232" width="10" height="22" rx="4" />
          </g>
          <rect x="170" y="274" width="4" height="22" rx="2" fill="#B42318" />
          <g fontSize="15" fill="#1F2A44" fontWeight="700">
            <text x="631" y="38">47%</text>
            <text x="420" y="80">25%</text>
            <text x="401" y="122">23%</text>
            <text x="199" y="164">2%</text>
            <text x="190" y="206">1%</text>
            <text x="190" y="248">1%</text>
            <text x="184" y="290" fill="#B42318">under 1%</text>
          </g>
        </svg>
      </div>
      <figcaption>Figure 2. Share of citations by type of site, three Poliris AI Visibility runs, November 24 to 30, 2026, United States. Source: our own workspace.</figcaption>
    </figure>
  );
}
