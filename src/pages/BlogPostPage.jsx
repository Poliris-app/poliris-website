import { useParams, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useLang } from '../contexts/LangContext';
import { trackEvent } from '../lib/analytics';
import SeoGeoCornerstonePage from './posts/SeoGeoCornerstonePage';
import SeoGeoCornerstoneFrPage from './posts/SeoGeoCornerstoneFrPage';
import DeathOfTraditionalSearchPage from './posts/DeathOfTraditionalSearchPage';
import DeathOfTraditionalSearchFrPage from './posts/DeathOfTraditionalSearchFrPage';
import EntityBasedSeoPage from './posts/EntityBasedSeoPage';
import EntityBasedSeoFrPage from './posts/EntityBasedSeoFrPage';
import BeyondKeywordsPage from './posts/BeyondKeywordsPage';
import BeyondKeywordsFrPage from './posts/BeyondKeywordsFrPage';
import HighVisibilityContentPage from './posts/HighVisibilityContentPage';
import HighVisibilityContentFrPage from './posts/HighVisibilityContentFrPage';
import AiBrandVisibilityPage from './posts/AiBrandVisibilityPage';
import AiBrandVisibilityFrPage from './posts/AiBrandVisibilityFrPage';
import PolirisComparisonPage from './posts/PolirisComparisonPage';
import PolirisComparisonFrPage from './posts/PolirisComparisonFrPage';
import AiContentOptimizationPage from './posts/AiContentOptimizationPage';
import AiContentOptimizationFrPage from './posts/AiContentOptimizationFrPage';
import RankingNotCitedPage from './posts/RankingNotCitedPage';
import RankingNotCitedFrPage from './posts/RankingNotCitedFrPage';
import GeoToolsPage from './posts/GeoToolsPage';
import GeoToolsFrPage from './posts/GeoToolsFrPage';
import AiVisibilityTrackingPage from './posts/AiVisibilityTrackingPage';
import AiVisibilityTrackingFrPage from './posts/AiVisibilityTrackingFrPage';

const POST_MAP = {
  en: {
    'why-seo-is-the-cornerstone-of-geo-success': SeoGeoCornerstonePage,
    'death-of-traditional-search-geo-priority': DeathOfTraditionalSearchPage,
    'entity-based-seo': EntityBasedSeoPage,
    'beyond-keywords-ai-content-generation': BeyondKeywordsPage,
    'blueprint-for-high-visibility-content': HighVisibilityContentPage,
    'ai-brand-visibility-strategies': AiBrandVisibilityPage,
    'poliris-comparison': PolirisComparisonPage,
    'ai-content-optimization-brand-visibility': AiContentOptimizationPage,
    'ranking-on-google-but-not-cited-by-ai': RankingNotCitedPage,
    'generative-engine-optimization-tools': GeoToolsPage,
    'ai-visibility-tracking': AiVisibilityTrackingPage,
  },
  fr: {
    'why-seo-is-the-cornerstone-of-geo-success': SeoGeoCornerstoneFrPage,
    'death-of-traditional-search-geo-priority': DeathOfTraditionalSearchFrPage,
    'entity-based-seo': EntityBasedSeoFrPage,
    'beyond-keywords-ai-content-generation': BeyondKeywordsFrPage,
    'blueprint-for-high-visibility-content': HighVisibilityContentFrPage,
    'ai-brand-visibility-strategies': AiBrandVisibilityFrPage,
    'poliris-comparison': PolirisComparisonFrPage,
    'ai-content-optimization-brand-visibility': AiContentOptimizationFrPage,
    'ranking-on-google-but-not-cited-by-ai': RankingNotCitedFrPage,
    'generative-engine-optimization-tools': GeoToolsFrPage,
    'ai-visibility-tracking': AiVisibilityTrackingFrPage,
  },
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const { lang } = useLang();
  const langMap = POST_MAP[lang] ?? POST_MAP.en;
  const Component = langMap[slug];

  useEffect(() => {
    if (Component) trackEvent('blog_article_read', { slug, lang });
  }, [slug]);

  if (!Component) {
    return <Navigate to={`/${lang}/blog`} replace />;
  }

  return <Component />;
}
