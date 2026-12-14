import { useLang } from '../contexts/LangContext';
import { postUpdatedOf } from '../content/posts-updated';

// "Updated Dec 9, 2026" / "Mis à jour le 9 déc. 2026" in a post's meta line,
// in the same format as the publication date before it. Shown only when the
// post changed after it was published. Formatted in UTC so the date shown is
// the date written down, whatever the reader's timezone.
export default function PostUpdated({ slug }) {
  const { lang, t } = useLang();
  const updated = postUpdatedOf(lang, slug);
  const posts = t('blog.posts');
  const published = Array.isArray(posts) ? posts.find((p) => p.slug === slug)?.dateValue : null;
  if (!updated || (published && updated <= published)) return null;

  const label = new Date(`${updated}T00:00:00Z`).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
    timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric',
  });
  return (
    <>
      <span className="bp-dot" />
      <span>{lang === 'fr' ? 'Mis à jour le ' : 'Updated '}<time dateTime={updated}>{label}</time></span>
    </>
  );
}
