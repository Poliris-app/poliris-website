import { Link } from 'react-router-dom';
import { useLang } from '../contexts/LangContext';
import { HUB_INTROS } from '../content/hub-intros';
import '../hub-intro.css';

// What a hub (/docs, /blog, /glossary) covers, who it is for, and where to
// start. Placed inside the page's own content column so it shares its width
// and left edge. Copy: src/content/hub-intros.js.
export default function HubIntro({ hub }) {
  const { lang } = useLang();
  const copy = HUB_INTROS[lang]?.[hub] ?? HUB_INTROS.en[hub];
  if (!copy) return null;
  const titleId = `hub-intro-${hub}`;

  return (
    <section className="hub-intro" aria-labelledby={titleId}>
      <p className="hub-intro__text">{copy.intro}</p>
      <div className="hub-intro__start">
        <h2 className="hub-intro__title" id={titleId}>{copy.title}</h2>
        <ul className="hub-intro__list">
          {copy.links.map((l) => (
            <li key={l.to}>
              <Link to={`/${lang}/${l.to}`} className="hub-intro__link">{l.label}</Link>
              <span className="hub-intro__note">{l.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
