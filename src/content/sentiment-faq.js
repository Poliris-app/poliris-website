// FAQ on the /sentiment product page. Kept in code, not in the locale files,
// because the Tolgee sync overwrites existing keys there (see hero-h1.js).
// The questions follow what people search when they reach this page in
// Search Console: AI brand sentiment, tracking how AI describes a brand,
// and fixing negative sentiment in AI answers.
export const SENTIMENT_FAQ = {
  en: {
    eyebrow: 'FAQ',
    h2Pre: 'AI brand sentiment,',
    h2Hl: 'answered',
    items: [
      {
        q: 'What is AI brand sentiment?',
        a: 'AI brand sentiment is the tone AI assistants such as ChatGPT, Gemini and Claude use when they describe your brand: positive, neutral or negative. Poliris scores each answer, groups the answers by topic, such as price, quality or support, and rolls them into one sentiment per topic and per model.',
      },
      {
        q: 'How do I track how AI describes my brand?',
        a: 'Ask AI models the questions your buyers ask, on a fixed schedule, and score every answer that mentions you. Poliris Sentiment does this for you: it runs your prompts, scores each answer, shows the sentiment by topic and by model, tracks it over time and links every score to the exact words the AI used.',
      },
      {
        q: 'How do I fix negative brand sentiment in AI answers?',
        a: 'Find the topic and the model behind the negative answers, then read the sources the AI relies on. Correct or complete the facts on your own site, answer the objection clearly on the page that covers it, and get accurate information onto the third-party pages AI cites, such as reviews and comparisons. Then re-run the same prompts to check that the sentiment moved.',
      },
      {
        q: 'Can I compare my AI sentiment with competitors?',
        a: 'Yes. Poliris shows how AI ranks your brand against your competitors, topic by topic, so you can see where a competitor is described more favourably and which topics to work on first.',
      },
    ],
  },
  fr: {
    eyebrow: 'FAQ',
    h2Pre: 'Le sentiment de marque IA,',
    h2Hl: 'en questions',
    items: [
      {
        q: 'Qu’est-ce que le sentiment de marque dans l’IA ?',
        a: 'Le sentiment de marque IA est le ton qu’emploient les assistants IA comme ChatGPT, Gemini ou Claude pour décrire votre marque : positif, neutre ou négatif. Poliris note chaque réponse, regroupe les réponses par sujet (prix, qualité, service…) et en tire un sentiment par sujet et par modèle.',
      },
      {
        q: 'Comment savoir ce que l’IA dit de ma marque ?',
        a: 'Posez aux modèles d’IA les questions de vos acheteurs, à intervalle régulier, et notez chaque réponse qui vous mentionne. Poliris Sentiment le fait pour vous : il lance vos prompts, note chaque réponse, affiche le sentiment par sujet et par modèle, le suit dans le temps et relie chaque score aux mots exacts employés par l’IA.',
      },
      {
        q: 'Comment corriger un sentiment négatif dans les réponses des IA ?',
        a: 'Identifiez le sujet et le modèle à l’origine des réponses négatives, puis lisez les sources sur lesquelles l’IA s’appuie. Corrigez ou complétez les faits sur votre site, répondez clairement à l’objection sur la page concernée et faites figurer des informations exactes sur les pages tierces que l’IA cite, comme les avis et les comparatifs. Relancez ensuite les mêmes prompts pour vérifier que le sentiment a évolué.',
      },
      {
        q: 'Puis-je comparer mon sentiment IA à celui de mes concurrents ?',
        a: 'Oui. Poliris montre comment l’IA classe votre marque face à vos concurrents, sujet par sujet, pour voir où un concurrent est décrit plus favorablement et sur quels sujets agir en priorité.',
      },
    ],
  },
};
