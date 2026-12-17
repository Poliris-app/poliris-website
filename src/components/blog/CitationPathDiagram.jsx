// Figure 1 of "ranking-on-google-but-not-cited-by-ai": the four steps from a
// ranking to a citation, and where a page drops out at each. Static inline
// SVG, prerendered into the HTML (no client JS). Scrolls sideways on narrow
// screens (.bp-figure-scroll) so the labels stay legible.
// `lang` picks the text (en or fr); the drawing is the same in both.
const TEXT = {
  en: {
    title: 'From ranking to citation: four steps where a page can drop out',
    desc: "Step 1, index and rank: Google ranks the page, other engines crawl it with OAI-SearchBot, PerplexityBot or Claude-SearchBot. It breaks if a crawler is blocked or the page uses noindex or nosnippet. Step 2, retrieve: the engine runs related fan-out queries and pulls pages from its index. It breaks if the page isn't in the results for those queries. Step 3, select passages: the engine picks short passages that answer the question on their own. It breaks if the answer is buried, vague or only rendered by JavaScript. Step 4, cite: the answer quotes the passage and links the source. It breaks when third-party pages or a clearer entity win the citation.",
    steps: [
      { head: '1. Index and rank', lines: ['Google ranks your page.', 'Other engines crawl it', 'with their search bots.'] },
      { head: '2. Retrieve', lines: ['The engine runs related', 'fan-out queries and pulls', 'pages from its index.'] },
      { head: '3. Select passages', lines: ['It picks short passages', 'that answer the question', 'on their own.'] },
      { head: '4. Cite', lines: ['The answer quotes the', 'passage and links the', 'source page.'] },
    ],
    breaksHead: 'Where it breaks',
    breaks: [
      ['Blocked crawler,', 'noindex or nosnippet'],
      ['Not in the results for', 'the fan-out queries'],
      ['Answer buried, vague', 'or JavaScript-only'],
      ['Third-party pages or a', 'clearer entity win it'],
    ],
    caption: 'Figure 1. A ranking gets a page into step 1. Each later step is a separate chance to drop out.',
  },
  fr: {
    title: 'Du classement à la citation : quatre étapes où une page peut décrocher',
    desc: "Étape 1, indexer et classer : Google classe la page, les autres moteurs l'explorent avec OAI-SearchBot, PerplexityBot ou Claude-SearchBot. Ça bloque si un robot est bloqué ou si la page utilise noindex ou nosnippet. Étape 2, récupérer : le moteur lance des requêtes associées (query fan-out) et puise des pages dans son index. Ça bloque si la page n'est pas dans les résultats de ces requêtes. Étape 3, choisir des passages : le moteur retient des passages courts qui répondent seuls à la question. Ça bloque si la réponse est enfouie, vague ou affichée seulement par JavaScript. Étape 4, citer : la réponse reprend le passage et renvoie vers la source. Ça bloque quand des pages tierces ou une entité plus claire remportent la citation.",
    steps: [
      { head: '1. Indexer et classer', lines: ['Google classe la page.','Les autres moteurs', "l'explorent avec leurs", 'robots de recherche.'] },
      { head: '2. Récupérer', lines: ['Le moteur lance des', 'requêtes associées', '(fan-out) et puise', 'dans son index.'] },
      { head: '3. Choisir', lines: ['Il retient des passages', 'courts qui répondent', 'seuls à la question.'] },
      { head: '4. Citer', lines: ['La réponse reprend', 'le passage et renvoie', 'vers la page source.'] },
    ],
    breaksHead: 'Là où ça bloque',
    breaks: [
      ['Robot bloqué, noindex', 'ou nosnippet'],
      ['Absente des résultats', 'des requêtes associées'],
      ['Réponse enfouie, vague', 'ou seulement en JavaScript'],
      ['Des pages tierces ou une', 'entité plus claire gagnent'],
    ],
    caption: "Figure 1. Un classement fait entrer une page à l'étape 1. Chaque étape suivante est une occasion distincte de décrocher.",
  },
};

// Box left edges and widths; the last box (the citation) is highlighted.
const BOXES = [
  { x: 10, w: 210 },
  { x: 250, w: 210 },
  { x: 490, w: 210 },
  { x: 730, w: 220 },
];

export default function CitationPathDiagram({ lang = 'en' }) {
  const t = TEXT[lang] ?? TEXT.en;
  return (
    <figure className="bp-figure">
      <div className="bp-figure-scroll">
        <svg role="img" aria-labelledby="fig1-title fig1-desc" viewBox="0 0 960 280" width="100%" xmlns="http://www.w3.org/2000/svg" style={{ fontFamily: 'inherit', minWidth: 720 }}>
          <title id="fig1-title">{t.title}</title>
          <desc id="fig1-desc">{t.desc}</desc>
          <defs>
            <marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#5B6B8C" />
            </marker>
          </defs>
          <g fontSize="15" fill="#1F2A44">
            {BOXES.map(({ x, w }, i) => {
              const last = i === BOXES.length - 1;
              const { head, lines } = t.steps[i];
              return [
                <rect key={`r${i}`} x={x} y="20" width={w} height="150" rx="12" fill={last ? '#EAF2FF' : '#F4F7FC'} stroke={last ? '#7BA7F0' : '#C9D3E6'} />,
                <text key={`h${i}`} x={x + 18} y="52" fontWeight="700" fontSize="17">{head}</text>,
                ...lines.map((line, j) => <text key={`l${i}-${j}`} x={x + 18} y={82 + 22 * j}>{line}</text>),
              ];
            })}
          </g>
          <g stroke="#5B6B8C" strokeWidth="2" markerEnd="url(#fig1-arrow)">
            <line x1="222" y1="95" x2="246" y2="95" />
            <line x1="462" y1="95" x2="486" y2="95" />
            <line x1="702" y1="95" x2="726" y2="95" />
          </g>
          <g fontSize="14" fill="#B42318">
            <text x="10" y="212" fontWeight="700">{t.breaksHead}</text>
            {t.breaks.map(([a, b], i) => [
              <text key={`a${i}`} x={BOXES[i].x} y="240">{a}</text>,
              <text key={`b${i}`} x={BOXES[i].x} y="260">{b}</text>,
            ])}
          </g>
          <line x1="10" y1="190" x2="950" y2="190" stroke="#E3E8F2" />
        </svg>
      </div>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}
