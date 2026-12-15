import { MetadataRoute } from 'next';
import { locales, defaultLocale, type Locale } from '@/i18n/config';
import { BLOG_POSTS } from '@/data/blog-posts';
import { localizedUrl } from '@/lib/seo';

/**
 * Bumped by hand when marketing copy changes. Using `new Date()` here would
 * tell crawlers every page changed on every deploy, which devalues the signal.
 */
const CONTENT_LAST_MODIFIED = '2026-11-05';

type Route = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
  /** Overrides CONTENT_LAST_MODIFIED for pages whose copy changed on another date. */
  lastModified?: string;
  /** Locale for x-default when the page's main audience isn't Spanish-speaking. */
  xDefault?: Locale;
};

const ROUTES: Route[] = [
  { path: '', changeFrequency: 'monthly', priority: 1.0 },
  { path: 'colegios', changeFrequency: 'monthly', priority: 0.9 },
  { path: 'empresas', changeFrequency: 'monthly', priority: 0.9 },
  { path: 'salud', changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-14', xDefault: 'en' },
  { path: 'blog', changeFrequency: 'weekly', priority: 0.7 },
  { path: 'accesibilidad', changeFrequency: 'yearly', priority: 0.3 },
];

function languagesFor(path: string, xDefault: Locale = defaultLocale) {
  return {
    ...Object.fromEntries(locales.map((l) => [l, localizedUrl(l, path)])),
    'x-default': localizedUrl(xDefault, path),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const mainPages = ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: localizedUrl(locale, route.path),
      lastModified: new Date(route.lastModified ?? CONTENT_LAST_MODIFIED),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages: languagesFor(route.path, route.xDefault) },
    }))
  );

  const blogPosts = BLOG_POSTS.flatMap((post) =>
    locales.map((locale) => ({
      url: localizedUrl(locale, `blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
      alternates: { languages: languagesFor(`blog/${post.slug}`) },
    }))
  );

  return [...mainPages, ...blogPosts];
}
