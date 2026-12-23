// Sample data shared by the Ads mockups (AdsMockups.jsx) and the home
// page's Ads card (EngineDemos.jsx): made-up figures on Sony's earbuds.

// Competitors as the app colours them (its chart palette); "you" near-black.
export const RIVALS = [
  { key: 'you', color: '#16191e' },
  { key: 'Apple', color: '#56b4e9' },
  { key: 'Bose', color: '#e69f00' },
  { key: 'JBL', color: '#cc79a7' },
  { key: 'Samsung', color: '#009e73' },
];

// Live ads at the end of each month, over a year (Dec → Nov). Made-up
// figures (Florian, 9 Dec 2026 meeting): no zigzags, each competitor at its
// own level so the averages differ (small month-to-month moves, no crossing), and one competitor (Samsung) putting a
// lot of ads out at once, so the chart leads to a conclusion.
export const SERIES = {
  you: [22, 20, 19, 21, 23, 22, 21, 23, 24, 23, 26, 27],
  Apple: [44, 41, 40, 43, 46, 44, 42, 45, 48, 46, 49, 51],
  Bose: [32, 29, 28, 30, 33, 31, 30, 32, 34, 33, 36, 38],
  JBL: [11, 9, 10, 12, 14, 13, 12, 11, 12, 11, 13, 15],
  Samsung: [7, 6, 8, 7, 9, 8, 7, 9, 10, 34, 61, 72],
};

export function colorOf(name) {
  return (RIVALS.find((r) => r.key === name) ?? RIVALS[0]).color;
}

// One length for every card of the home page showcase (LandingPage
// ENGINE_CARD_MS): each demo's loop runs exactly this long, so every card
// stays selected for the same time. 15s is the longest demo (Site Health).
export const ENGINE_DEMO_MS = 15000;
export const ADS_DEMO_MS = ENGINE_DEMO_MS;
export const KW_DEMO_MS = ENGINE_DEMO_MS;
