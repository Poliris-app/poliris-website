// Extra sections appended to a docs chapter, after its synced blocks. Kept in
// code because the Tolgee sync overwrites existing keys in the docs locales.
// Same shape as a chapter block: { id, title, html }; the title also feeds
// the "On this page" list. Facts only: the reply time is the FAQ page's own
// ("usually within an hour during business hours").
export const DOC_EXTRA_BLOCKS = {
  en: {
    support: [
      {
        id: 'what-to-send',
        title: 'What to include in your message',
        html: `<p>A few details let the team answer in one reply instead of several:</p>
<ul>
  <li>the workspace and project concerned;</li>
  <li>the page or feature, and what you expected to happen;</li>
  <li>the steps that lead to the problem, with a screenshot if you have one;</li>
  <li>for a billing question, the plan you are on.</li>
</ul>
<p>The team usually replies within an hour during business hours.</p>`,
      },
      {
        id: 'quick-answers',
        title: 'Answers you may find right away',
        html: `<ul>
  <li><a href="/en/docs/faq">FAQ</a>: short answers to the questions that come up most often.</li>
  <li><a href="/en/docs/credits">Credits and plans</a>: what is free and what each action costs in credits.</li>
  <li><a href="/en/docs/site-connection">Site connection</a>: connecting your website, the SEO pixel, Search Console and Analytics.</li>
  <li><a href="/en/docs/whats-new">What’s new</a>: what changed in the product, month by month.</li>
</ul>`,
      },
    ],
  },
  fr: {
    support: [
      {
        id: 'what-to-send',
        title: 'Ce qu’il faut indiquer dans votre message',
        html: `<p>Quelques précisions permettent à l’équipe de vous répondre en un seul message&nbsp;:</p>
<ul>
  <li>l’espace de travail et le projet concernés&nbsp;;</li>
  <li>la page ou la fonctionnalité, et ce que vous attendiez&nbsp;;</li>
  <li>les étapes qui mènent au problème, avec une capture d’écran si vous en avez une&nbsp;;</li>
  <li>pour une question de facturation, votre forfait.</li>
</ul>
<p>L’équipe répond généralement dans l’heure pendant les heures ouvrables.</p>`,
      },
      {
        id: 'quick-answers',
        title: 'Des réponses immédiates',
        html: `<ul>
  <li><a href="/fr/docs/faq">FAQ</a>&nbsp;: des réponses courtes aux questions les plus fréquentes.</li>
  <li><a href="/fr/docs/credits">Crédits et forfaits</a>&nbsp;: ce qui est gratuit et le coût en crédits de chaque action.</li>
  <li><a href="/fr/docs/site-connection">Connexion du site</a>&nbsp;: connecter votre site, le pixel SEO, la Search Console et Analytics.</li>
  <li><a href="/fr/docs/whats-new">Nouveautés</a>&nbsp;: ce qui a changé dans le produit, mois par mois.</li>
</ul>`,
      },
    ],
  },
};

/** Extra blocks for a chapter (empty when it has none). */
export const extraBlocksOf = (lang, slug) => DOC_EXTRA_BLOCKS[lang]?.[slug] ?? [];
