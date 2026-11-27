import { SITE_EN } from './site.en';
import type { SiteCopy } from './types';

export type Locale = 'en';

export function getSiteCopy(_locale: Locale = 'en'): SiteCopy {
  return SITE_EN;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
