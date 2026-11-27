import { getSiteCopy } from '@/app/i18n';
import { AUTHOR_URL, BASE_PATH, FINDERCONVERT_URL, MARKPEEK_URL, REPO_URL, fillVersion } from '@/app/site';

export default function SiteFooter() {
  const copy = getSiteCopy();
  const c = copy.nav;
  const f = copy.footer;
  const home = `${BASE_PATH}/`;
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>
          © 2026 Domovy · <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener">GPL-3.0</a> ·{' '}
          {fillVersion(f.statusLine)} · {f.madeBy}{' '}
          <a href={AUTHOR_URL} target="_blank" rel="noopener">turman17</a>
        </span>
        <span className="footer-links">
          <a href={`${home}#what`}>{c.what}</a>
          <a href={`${home}#agents`}>{c.agents}</a>
          <a href={`${home}#safety`}>{c.safety}</a>
          <a href={`${home}#ask`}>{c.ask}</a>
          <a href={`${home}#faq`}>{c.faq}</a>
          <a href={REPO_URL} target="_blank" rel="noopener">GitHub</a>
        </span>
      </div>
      <div className="footer-sub">
        <span className="footer-siblings">
          {f.moreApps} <a href={FINDERCONVERT_URL}>{f.finderConvert}</a> · <a href={MARKPEEK_URL}>{f.markPeek}</a>
        </span>
        <span className="footer-greeting">{f.greeting}</span>
      </div>
    </footer>
  );
}
