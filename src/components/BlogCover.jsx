// Illustrated blog cover: a soft blue ground, the topic and a short
// headline on the left, a flat line drawing on the right, and one
// quarter-circle accent. Every post uses the same template so the grid
// reads as one set. Colours come from the tint class in blog.css
// (wash, ice, deep); the SVG parts take them through the f-/s- classes.
// Decorative for screen readers: the card's own title and tag say it all.

const SPARKLE = 'c1.5 6 2.5 7 8.5 8.5c-6 1.5-7 2.5-8.5 8.5c-1.5-6-2.5-7-8.5-8.5c6-1.5 7-2.5 8.5-8.5z';

const MOTIFS = {
  // A page with one highlighted line and a check badge: content cited by AI.
  cite: (
    <>
      <rect x="30" y="15" width="120" height="140" rx="10" className="f-card s-line" strokeWidth="3" />
      <path d="M50 42h70M50 58h80M50 74h55" className="s-soft" strokeWidth="6" />
      <rect x="44" y="88" width="94" height="18" rx="5" className="f-soft" />
      <path d="M52 97h62" className="s-line" strokeWidth="6" />
      <path d="M50 122h70M50 138h45" className="s-soft" strokeWidth="6" />
      <circle cx="152" cy="40" r="22" className="f-line s-card" strokeWidth="3" />
      <path d="M142 40l7 7 13-13" className="s-white" strokeWidth="4" />
    </>
  ),
  // A comparison table with one highlighted column of checks.
  compare: (
    <>
      <rect x="15" y="25" width="170" height="120" rx="10" className="f-card s-line" strokeWidth="3" />
      <rect x="75" y="26.5" width="55" height="28" className="f-soft" />
      <path d="M15 55h170M15 85h170M15 115h170M75 25v120M130 25v120" className="s-line" strokeWidth="2.5" />
      <path d="M28 40h32M28 70h30M28 100h34M28 130h26" className="s-soft" strokeWidth="6" />
      <path d="M92 70l6 6 11-11M92 100l6 6 11-11M92 130l6 6 11-11" className="s-line" strokeWidth="4" />
      <path d="M148 70h14M148 100h14M148 130h14" className="s-soft" strokeWidth="5" />
    </>
  ),
  // A question and an AI answer that names the brand.
  chat: (
    <>
      <rect x="15" y="18" width="120" height="44" rx="16" className="f-card s-line" strokeWidth="3" />
      <path d="M33 40h72" className="s-soft" strokeWidth="6" />
      <rect x="50" y="76" width="135" height="76" rx="16" className="f-line s-card" strokeWidth="3" />
      <path d="M68 98h60M68 130h90" className="s-white" strokeOpacity="0.55" strokeWidth="6" />
      <rect x="64" y="107" width="62" height="16" rx="8" className="f-white" />
      <path d="M74 115h42" className="s-line" strokeWidth="5" />
      <path d={`M168 34${SPARKLE}`} className="f-line" />
    </>
  ),
  // A well-structured page: heading, paragraph, list, callout.
  layout: (
    <>
      <rect x="30" y="12" width="140" height="146" rx="10" className="f-card s-line" strokeWidth="3" />
      <rect x="48" y="30" width="80" height="13" rx="4" className="f-line" />
      <path d="M48 58h104M48 72h90" className="s-soft" strokeWidth="6" />
      <circle cx="52" cy="92" r="4" className="f-line" />
      <path d="M64 92h70" className="s-soft" strokeWidth="6" />
      <circle cx="52" cy="108" r="4" className="f-line" />
      <path d="M64 108h58" className="s-soft" strokeWidth="6" />
      <rect x="48" y="122" width="104" height="22" rx="5" className="f-soft" />
    </>
  ),
  // Linked entities around one central node.
  graph: (
    <>
      <path d="M100 85L40 40M100 85L165 45M100 85L35 130M100 85L160 135M100 85L100 18M40 40L100 18M160 135L35 130" className="s-line" strokeWidth="3" />
      <circle cx="40" cy="40" r="11" className="f-card s-line" strokeWidth="3" />
      <circle cx="165" cy="45" r="11" className="f-card s-line" strokeWidth="3" />
      <circle cx="35" cy="130" r="11" className="f-card s-line" strokeWidth="3" />
      <circle cx="160" cy="135" r="11" className="f-card s-line" strokeWidth="3" />
      <circle cx="100" cy="18" r="9" className="f-soft s-line" strokeWidth="3" />
      <circle cx="100" cy="85" r="20" className="f-line s-card" strokeWidth="3" />
    </>
  ),
  // A search bar over an AI answer card.
  search: (
    <>
      <rect x="15" y="22" width="170" height="38" rx="19" className="f-card s-line" strokeWidth="3" />
      <circle cx="38" cy="40" r="8" className="s-line" strokeWidth="3" />
      <path d="M44 46l6 6" className="s-line" strokeWidth="3" />
      <path d="M60 41h78" className="s-soft" strokeWidth="6" />
      <rect x="15" y="76" width="170" height="78" rx="12" className="f-card s-line" strokeWidth="3" />
      <path d={`M38 88${SPARKLE}`} className="f-line" />
      <path d="M58 97h96M32 118h130M32 136h88" className="s-soft" strokeWidth="6" />
    </>
  ),
  // Stacked foundation blocks: SEO as the base of GEO.
  blocks: (
    <>
      <rect x="22" y="116" width="156" height="36" rx="6" className="f-line s-card" strokeWidth="3" />
      <rect x="44" y="78" width="112" height="36" rx="6" className="f-soft s-line" strokeWidth="3" />
      <rect x="66" y="40" width="68" height="36" rx="6" className="f-card s-line" strokeWidth="3" />
      <path d={`M100 8${SPARKLE}`} className="f-line" />
    </>
  ),
  // Letter tiles turning into an AI spark: beyond keywords.
  tiles: (
    <>
      <g transform="rotate(-8 50 110)">
        <rect x="22" y="80" width="54" height="54" rx="10" className="f-card s-line" strokeWidth="3" />
        <text x="49" y="117" textAnchor="middle" className="bcov-letter f-line">K</text>
      </g>
      <g transform="rotate(6 108 100)">
        <rect x="80" y="72" width="54" height="54" rx="10" className="f-soft s-line" strokeWidth="3" />
        <text x="107" y="109" textAnchor="middle" className="bcov-letter f-line">W</text>
      </g>
      <rect x="128" y="22" width="56" height="56" rx="12" className="f-line s-card" strokeWidth="3" />
      <path d="M156 32c2.2 9 3.6 10.4 12.6 12.6c-9 2.2-10.4 3.6-12.6 12.6c-2.2-9-3.6-10.4-12.6-12.6c9-2.2 10.4-3.6 12.6-12.6z" className="f-white" />
      <path d="M140 100c10 2 20 10 22 24" className="s-line" strokeWidth="3" strokeDasharray="2 7" />
    </>
  ),
  // A tracking chart: visibility logged over time, rising.
  track: (
    <>
      <rect x="15" y="18" width="170" height="134" rx="10" className="f-card s-line" strokeWidth="3" />
      <path d="M33 38h52" className="s-soft" strokeWidth="6" />
      <path d="M33 72h134M33 100h134M33 128h134" className="s-soft" strokeWidth="2.5" />
      <path d="M36 122L68 106L100 111L132 82L162 58" className="s-line" strokeWidth="4" />
      <circle cx="36" cy="122" r="6" className="f-card s-line" strokeWidth="3" />
      <circle cx="68" cy="106" r="6" className="f-card s-line" strokeWidth="3" />
      <circle cx="100" cy="111" r="6" className="f-card s-line" strokeWidth="3" />
      <circle cx="132" cy="82" r="6" className="f-card s-line" strokeWidth="3" />
      <circle cx="162" cy="58" r="10" className="f-line s-card" strokeWidth="3" />
    </>
  ),
  // A shortlist of tools under a magnifying glass: choosing the right one.
  tools: (
    <>
      <rect x="15" y="16" width="138" height="38" rx="10" className="f-card s-line" strokeWidth="3" />
      <rect x="15" y="64" width="138" height="38" rx="10" className="f-soft s-line" strokeWidth="3" />
      <rect x="15" y="112" width="138" height="38" rx="10" className="f-card s-line" strokeWidth="3" />
      <circle cx="35" cy="35" r="7" className="f-soft" />
      <circle cx="35" cy="83" r="7" className="f-line" />
      <circle cx="35" cy="131" r="7" className="f-soft" />
      <path d="M54 35h70M54 131h62" className="s-soft" strokeWidth="6" />
      <path d="M54 83h38" className="s-line" strokeWidth="6" />
      <path d="M155 113l24 26" className="s-card" strokeWidth="15" />
      <path d="M155 113l24 26" className="s-line" strokeWidth="9" />
      <circle cx="137" cy="93" r="27" className="f-card s-line" strokeWidth="5" />
      <path d="M125 93l8 8 16-16" className="s-line" strokeWidth="5" />
    </>
  ),
  // First in the search results, but an empty slot in the AI answer.
  uncited: (
    <>
      <rect x="15" y="14" width="126" height="84" rx="10" className="f-card s-line" strokeWidth="3" />
      <rect x="26" y="25" width="104" height="24" rx="6" className="f-soft" />
      <circle cx="40" cy="37" r="6" className="f-line" />
      <path d="M56 37h58" className="s-line" strokeWidth="6" />
      <path d="M40 64h74M40 81h54" className="s-soft" strokeWidth="6" />
      <rect x="62" y="84" width="123" height="70" rx="14" className="f-line s-card" strokeWidth="3" />
      <path d="M80 103h80" className="s-white" strokeOpacity="0.55" strokeWidth="6" />
      <rect x="78" y="118" width="66" height="20" rx="10" className="s-white" strokeWidth="2.5" strokeDasharray="3 6" />
    </>
  ),
};

export default function BlogCover({ motif = 'cite', tint = 'wash', eyebrow, headline, lead = false }) {
  return (
    <div className={`blog-cover bcov bcov--${tint}${lead ? ' blog-cover--lead' : ''}`} aria-hidden="true">
      <span className="bcov-accent" />
      <div className="bcov-text">
        {eyebrow && <span className="bcov-eyebrow">{eyebrow}</span>}
        {headline && <span className="bcov-headline">{headline}</span>}
        <span className="bcov-rule" />
      </div>
      <span className="bcov-mark">Poliris</span>
      <svg className="bcov-art" viewBox="0 0 200 170" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {MOTIFS[motif] ?? MOTIFS.cite}
      </svg>
    </div>
  );
}
