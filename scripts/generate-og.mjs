// Renders the 1200x630 social preview card into public/assets/og/home.jpg.
// Copy comes from the site's dictionary, so re-run `npm run og` after changing the title or version.
// Needs Node 22.18+ (imports the .ts dictionary directly) and Google Chrome.
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUBLIC = join(ROOT, 'public');
const asset = (p) => pathToFileURL(join(PUBLIC, p)).href;

const { SITE_EN: copy } = await import('../app/i18n/site.en.ts');
const { APP_VERSION } = await import('../app/site.ts');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#14151b;color:#ececf3;
  font-family:-apple-system,'SF Pro Display',Helvetica,sans-serif}
.mono{font-family:'JetBrains Mono','SF Mono',Menlo,monospace}
.left{position:absolute;left:72px;top:64px;bottom:64px;width:560px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:14px;font-weight:700;font-size:32px;letter-spacing:-.5px}
.brand img{width:64px;height:64px}
h1{font-weight:800;font-size:64px;letter-spacing:-.03em;line-height:1.04;margin-top:48px}
.note{margin-top:auto;font-size:22px;color:#a6a8ba}
.kicker{margin-top:16px;font-size:20px;color:#b4b9ff}
.shot{position:absolute;left:670px;top:92px;width:620px;height:446px;border-radius:14px;overflow:hidden;
  box-shadow:0 30px 70px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.1)}
.shot img{width:auto;height:100%;display:block}
.bar{position:absolute;left:0;right:0;bottom:0;height:12px;background:#5157d4}
</style><body>
<div class="left">
  <div class="brand"><img src="${asset('assets/icon-192.png')}"><span>Domovy</span></div>
  <h1>${esc(copy.home.heroTitle)}</h1>
  <p class="kicker mono">Sessions · Disk · Processes · domo CLI · MCP</p>
  <p class="note">Open source · macOS 14+ · v${esc(APP_VERSION)} · Offline</p>
</div>
<div class="shot"><img src="${asset('assets/screenshots/sessions-dark.webp')}"></div>
<div class="bar"></div></body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = join(tmpdir(), 'domovy-og.html');
writeFileSync(tmp, html);
await tab.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
const out = join(PUBLIC, 'assets/og/home.jpg');
mkdirSync(join(out, '..'), { recursive: true });
await tab.screenshot({ path: out, type: 'jpeg', quality: 86 });
console.log(out.replace(ROOT, ''));
await browser.close();
