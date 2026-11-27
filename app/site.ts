export const SITE_URL = 'https://turman17.github.io/Domovy-website/';
export const BASE_PATH = '/Domovy-website';
export const REPO_URL = 'https://github.com/turman17/Domovy';
export const AUTHOR_URL = 'https://github.com/turman17';
export const SITE_UPDATED = '2026-11-27';

/** Sibling apps by the same author, linked from the footer. */
export const FINDERCONVERT_URL = 'https://turman17.github.io/FinderConvert-website/';
export const MARKPEEK_URL = 'https://turman17.github.io/MarkPeek-website/';

/**
 * The current public release. On a new release, update these two and SITE_UPDATED;
 * copy strings use {version}, which fillVersion() replaces.
 */
export const APP_VERSION = '1.0.0';
export const RELEASE_DATE = '2026-11-27';
export const RELEASES_URL = `${REPO_URL}/releases/latest`;

export const fillVersion = (s: string) => s.replaceAll('{version}', APP_VERSION);
