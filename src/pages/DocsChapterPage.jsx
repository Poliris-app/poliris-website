import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import DocsShell from '../components/docs/DocsShell';
import DocsProse from '../components/docs/DocsProse';
import { extraBlocksOf } from '../content/docs-extra';
import DocsTests from '../components/docs/DocsTests';
import ChapterIcon from '../components/docs/ChapterIcon';
import { useLang } from '../contexts/LangContext';
import { DOC_CHAPTERS } from '../content/docs-structure';
import { getChapter, getChapterIndex } from '../content/docs-content';
import { trackEvent } from '../lib/analytics';
import { fitDescription } from '../lib/serpWidth';
import { DOC_SEO_TITLES, DOC_SEO_DESCRIPTIONS, DOC_H1, DOC_OPENERS, DOC_OPENER_LABEL } from '../content/docs-seo';
import { updatedOf } from '../content/docs-updated';

// The authored copy is HTML with entities (&nbsp;, &rsquo;…); a meta
// description is plain text, so both the tags and the entities come out.
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…', laquo: '«', raquo: '»', rsaquo: '›', rarr: '→', middot: '·', times: '×' };
const plainText = (html) => String(html ?? '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(Number(d)))
  .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n] ?? m)
  .replace(/\s+/g, ' ')
  // Dropping a tag leaves a space where the markup was, which shows up as
  // "( Keywords on Google …)" once a bracket sits against one.
  .replace(/([([])\s+/g, '$1')
  .replace(/\s+([)\],.])/g, '$1')
  .trim();

// The meta description: the opening copy of the chapter, topped up with the
// following sections when it is too short to describe the page, then cut to
// the length a results page shows (see src/lib/serpWidth.js).
function summarise(htmls) {
  let text = '';
  for (const html of htmls) {
    text = `${text} ${plainText(html)}`.trim();
    if (text.length >= 120) break;
  }
  return fitDescription(text);
}

// The test reference opens with its counters, which read as loose numbers in a
// results page; its lede is written to describe the chapter on its own.
const LEDE = /<p class="lede">([\s\S]*?)<\/p>/i;
const ledeOf = (html) => LEDE.exec(String(html ?? ''))?.[1] ?? html;

// "11 November 2026" / "11 novembre 2026". Formatted in UTC, so the date
// shown is the date written down whatever the reader's timezone.
function formatUpdated(iso, lang) {
  if (!iso) return null;
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(d);
}

// Which "On this page" entry the reader is in: the last section whose top
// has scrolled past the upper third of the viewport.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] ?? null);
  const key = ids.join('|');
  useEffect(() => {
    const els = key ? key.split('|').map((id) => document.getElementById(id)).filter(Boolean) : [];
    if (!els.length) return undefined;
    const onScroll = () => {
      const line = window.innerHeight / 3;
      let current = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      // The last sections can never reach that line: at the bottom of the
      // page, the section the reader picked in "On this page" wins if it is
      // on screen, else the last one showing.
      const picked = els.find((el) => `#${el.id}` === window.location.hash);
      const pickedTop = picked ? picked.getBoundingClientRect().top : NaN;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        const onScreen = els.filter((el) => el.getBoundingClientRect().top < window.innerHeight);
        current = (onScreen.includes(picked) ? picked : onScreen[onScreen.length - 1] ?? els[els.length - 1]).id;
      } else if (pickedTop >= -8 && pickedTop <= line) {
        // A short section the reader just jumped to keeps the highlight while
        // its heading sits at the top, even if the next one starts within
        // the upper third; scrolling on hands it over as usual.
        current = picked.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    // Picking a section already on screen at the bottom scrolls nothing,
    // so the hash change alone has to move the highlight.
    window.addEventListener('hashchange', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onScroll);
    };
  }, [key]);
  return active;
}

export default function DocsChapterPage() {
  const { chapter: slug } = useParams();
  const { hash } = useLocation();
  const { lang, tolgee } = useLang();

  const meta = DOC_CHAPTERS.find((c) => c.slug === slug);
  const copy = meta ? getChapter(slug, lang, tolgee) : null;

  useEffect(() => {
    if (slug) trackEvent('docs_chapter_viewed', { chapter: slug });
  }, [slug]);

  // A link from another chapter lands on "#anchor"; once the new chapter has
  // rendered, bring that section into view.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [slug, hash]);

  const index = useMemo(() => getChapterIndex(lang, tolgee), [lang, tolgee]);
  const pos = index.findIndex((c) => c.slug === slug);
  const prev = pos > 0 ? index[pos - 1] : null;
  const next = pos >= 0 && pos < index.length - 1 ? index[pos + 1] : null;

  // The synced chapter blocks, then any sections kept in code (docs-extra.js).
  const blocks = [...(copy?.blocks ?? []), ...extraBlocksOf(lang, slug)];
  const onThisPage = !copy ? [] : meta.kind === 'tests'
    ? (copy.categories ?? []).map((c) => ({ id: c.id, title: c.title }))
    : blocks.filter((b) => b.title).map((b) => ({ id: b.id, title: b.title }));
  const activeId = useActiveSection(onThisPage.map((s) => s.id));

  // An unknown chapter goes back to the documentation index rather than
  // falling through to the catch-all 404 redirect.
  if (!meta || !copy) return <Navigate to={`/${lang}/docs`} replace />;

  const group = copy.breadcrumb?.[1];

  // Hand-written description first (docs-seo.js); the cut-down opening copy
  // only for a chapter that has none yet.
  const description = DOC_SEO_DESCRIPTIONS[lang]?.[slug] ?? (meta.kind === 'tests'
    ? summarise([ledeOf(copy.intro)])
    : summarise((copy.blocks ?? []).map((b) => b.html)));
  // A descriptive H1; the short chapter title stays in the sidebar and breadcrumb.
  const h1 = DOC_H1[lang]?.[slug] ?? copy.title;
  // What the reader will be able to do; same note style as the chapter callouts.
  const opener = DOC_OPENERS[lang]?.[slug];
  const seoTitle = DOC_SEO_TITLES[lang]?.[slug] ?? `${copy.title} | Poliris Docs`;
  const updated = updatedOf(slug);
  const updatedLabel = formatUpdated(updated, lang);

  return (
    <DocsShell
      activeSlug={slug}
      aside={onThisPage.length > 1 ? (
        <nav className="docs-toc" aria-label={lang === 'fr' ? 'Sur cette page' : 'On this page'}>
          <p className="docs-toc__label">{lang === 'fr' ? 'Sur cette page' : 'On this page'}</p>
          <ul>
            {onThisPage.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={s.id === activeId ? 'is-active' : undefined}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    >
      <Seo page={`docs/${slug}`} title={seoTitle} description={description} modified={updated} />

      <nav className="docs-crumbs" aria-label={lang === 'fr' ? 'Fil d’Ariane' : 'Breadcrumb'}>
        <Link to={`/${lang}/docs`}>{copy.breadcrumb?.[0] ?? 'Docs'}</Link>
        {copy.breadcrumb?.slice(1, -1).map((c) => <span key={c}>{c}</span>)}
        <span aria-current="page">{copy.title}</span>
      </nav>

      <header className="docs-chapter__head">
        <ChapterIcon slug={slug} size="lg" />
        <div>
          {group ? <p className="docs-chapter__eyebrow">{group}</p> : null}
          <h1 className="docs-h1">{h1}</h1>
          {updatedLabel ? (
            <p className="docs-chapter__updated">
              {lang === 'fr' ? 'Mis \u00e0 jour le ' : 'Last updated '}
              <time dateTime={updated}>{updatedLabel}</time>
            </p>
          ) : null}
        </div>
      </header>

      {opener ? (
        <div className="docs-rich docs-opener">
          <div className="callout">
            <p><strong>{DOC_OPENER_LABEL[lang] ?? DOC_OPENER_LABEL.en}</strong>, {opener}</p>
          </div>
        </div>
      ) : null}

      {meta.kind === 'tests'
        ? <DocsTests chapter={copy} slug={slug} />
        : <DocsProse blocks={blocks} slug={slug} />}

      <nav className="docs-pager" aria-label={lang === 'fr' ? 'Chapitres' : 'Chapters'}>
        {prev ? (
          <Link className="docs-pager__link" to={`/${lang}/docs/${prev.slug}`} rel="prev">
            <span>← {lang === 'fr' ? 'Précédent' : 'Previous'}</span>
            {prev.title}
          </Link>
        ) : <span />}
        {next ? (
          <Link className="docs-pager__link docs-pager__link--next" to={`/${lang}/docs/${next.slug}`} rel="next">
            <span>{lang === 'fr' ? 'Suivant' : 'Next'} →</span>
            {next.title}
          </Link>
        ) : <span />}
      </nav>
    </DocsShell>
  );
}
