import { getSiteCopy } from '@/app/i18n';
import { BASE_PATH } from '@/app/site';

export default function SiteNav() {
  const c = getSiteCopy().nav;
  const home = `${BASE_PATH}/`;
  return (
    <nav className="nav" aria-label={c.ariaLabel}>
      <div className="nav-inner">
        <a className="brand" href={home}>
          <img src={`${BASE_PATH}/assets/brand-64.png`} alt="" width={28} height={28} />
          <span>Domovy</span>
        </a>
        <div className="nav-links">
          <a href={`${home}#what`} className="nav-link nav-link-secondary">{c.what}</a>
          <a href={`${home}#agents`} className="nav-link nav-link-secondary">{c.agents}</a>
          <a href={`${home}#safety`} className="nav-link">{c.safety}</a>
          <a href={`${home}#ask`} className="nav-link nav-link-secondary">{c.ask}</a>
          <a href={`${home}#faq`} className="nav-link nav-link-secondary">{c.faq}</a>
          <a href={`${home}#download`} className="nav-cta">{c.download}</a>
        </div>
      </div>
    </nav>
  );
}
