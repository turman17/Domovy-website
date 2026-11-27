import type { MetadataRoute } from 'next';
import { SITE_URL } from './site';

export const dynamic = 'force-static';

// On a project site this file lands at /Domovy-website/robots.txt; crawlers only read the
// host root, so it matters once the site moves to its own domain. The sitemap link still helps.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}sitemap.xml`,
  };
}
