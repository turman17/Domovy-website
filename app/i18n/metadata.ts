import type { Metadata } from 'next';
import { BASE_PATH, SITE_URL } from '@/app/site';
import { getSiteCopy } from './index';

/** 1200x630 card rendered by scripts/generate-og.mjs */
function ogCard(name: string, alt: string) {
  return { url: `${SITE_URL}assets/og/${name}.jpg`, width: 1200, height: 630, alt };
}

/** Icons, manifest and referrer policy shared by every page. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  referrer: 'strict-origin-when-cross-origin',
  robots: { index: true, follow: true },
  // Site paths, not absolute URLs, so icons also load on localhost and preview builds
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon.ico`, sizes: '48x48 32x32 16x16', type: 'image/x-icon' },
      { url: `${BASE_PATH}/assets/favicon-16.png`, sizes: '16x16', type: 'image/png' },
      { url: `${BASE_PATH}/assets/favicon-32.png`, sizes: '32x32', type: 'image/png' },
      { url: `${BASE_PATH}/assets/icon-192.png`, sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: `${BASE_PATH}/assets/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' }],
  },
  manifest: `${BASE_PATH}/site.webmanifest`,
};

export function homeMetadata(): Metadata {
  const c = getSiteCopy().home;
  const image = ogCard('home', c.ogImageAlt);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: SITE_URL },
    openGraph: {
      title: c.metaTitle,
      description: c.ogDescription,
      url: SITE_URL,
      siteName: 'Domovy',
      locale: 'en_US',
      images: [image],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: c.metaTitle,
      description: c.ogDescription,
      images: [image.url],
    },
  };
}
