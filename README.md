# Domovy Website

Landing page for [Domovy](../Domovy), a free, open-source macOS app and `domo` CLI that tidies up after AI coding agents. Next.js 15 static export, React 19, TypeScript. Architecture mirrors Converter-website (FinderConvert) and MarkPeek-website, without guides or extra locales.

## Develop

```bash
npm install
npm run dev -- -p 3003   # http://localhost:3003/Domovy-website/
npx tsc --noEmit
```

## Test

With the dev server running on port 3003:

```bash
npm test
```

`tests/images.spec.ts` checks images, icons, social cards, canonical URLs and overflow for every page in the sitemap. `tests/site.spec.ts` checks the sections, links, agents table and dark mode, and writes full-page captures (desktop and mobile, light and dark) to `test-results/screenshots/`.

## Build

```bash
npm run build   # exports to out/
```

Do not run a build while `next dev` is running; stop dev and `rm -rf .next` first.

## Deploy

GitHub Pages project site at https://turman17.github.io/Domovy-website/ via `.github/workflows/deploy.yml` (push to `main`). `next.config.mjs` sets `basePath: '/Domovy-website'` and `trailingSlash: true`; `public/.nojekyll` lets `_next/` be served. With a custom domain, drop `basePath`, update `app/site.ts` (`SITE_URL`, `BASE_PATH`) and the paths in `public/site.webmanifest`, and add a `CNAME` file.

## Releases

The site describes the release set in `app/site.ts` (`APP_VERSION`, `RELEASE_DATE`). Download buttons point at `releases/latest`, so they keep working between site updates. For a new app release: update those two and `SITE_UPDATED`, check the copy against the changelog, run `npm run og` (the card shows the version), and update `public/llms.txt`. Copy strings use `{version}` instead of a literal version number.

## Copy

All visible text lives in `app/i18n/site.en.ts` (typed by `types.ts`); commands stay in `components/pages/HomePage.tsx`. Follow the app's tone: plain, specific, calm. No urgency, no fear numbers. The domovyk is a light accent only (hero kicker, footer greeting, 404). There are no pricing, payment or donation sections: Domovy is free software. Copy is checked against `../Domovy` (README, CHANGELOG, CLI help); do not describe features beyond it.

## Icons, screenshots and social card

- Icons in `public/` come from `../Domovy/App/Assets.xcassets/AppIcon.appiconset` (1024 px master; 16/32/64 px favicons use the set's own small renditions). `brand-64.png`, `apple-touch-icon.png` and `icon-maskable-512.png` are cropped to the rounded square, without the macOS grid padding.
- Screenshots in `public/assets/screenshots/` are WebP conversions of `../Domovy/docs/screenshots/*.png` (synthetic sample data). The hero swaps `sessions-light` / `sessions-dark` with the colour scheme.
- `public/assets/og/home.jpg` (1200x630) is rendered by `npm run og` (headless Chrome).

## Notes

- Palette: night indigo from the app icon, neutral backgrounds; light and dark follow `prefers-color-scheme`.
- Analytics slot is a comment in `components/RootDocument.tsx`.
