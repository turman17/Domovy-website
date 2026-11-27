import Rich from '@/components/Rich';
import SiteFooter from '@/components/SiteFooter';
import SiteNav from '@/components/SiteNav';
import { formatDate, getSiteCopy } from '@/app/i18n';
import { APP_VERSION, BASE_PATH, RELEASE_DATE, RELEASES_URL, REPO_URL, fillVersion } from '@/app/site';

const SHOT = `${BASE_PATH}/assets/screenshots`;

// Shown verbatim: these are commands, not prose
const BREW_CMD = ['brew trust turman17/tap', 'brew install --cask turman17/tap/domovy', 'xattr -dr com.apple.quarantine /Applications/Domovy.app'].join('\n');
const CONNECT_CMD = [
  'domo install           # pick agents to connect',
  'domo connect --all --dry-run',
  'domo disconnect --all  # removes exactly what was added',
].join('\n');
const CLI_CMD = [
  'domo ls                              # every session; --json for scripts',
  'domo du                              # disk use per agent',
  'domo search "rate limiter"           # inside transcripts',
  'domo rm --older 30d --agent codex --dry-run',
  'domo archive a1b2c3d4',
  'domo undo                            # put the last change back',
].join('\n');

function Prompt({ children }: { children: string }) {
  return (
    <pre className="cmd codeblock">
      <code>{children}</code>
    </pre>
  );
}

export default function HomePage() {
  const c = getSiteCopy().home;

  return (
    <>
      <SiteNav />

      <header className="hero" id="top">
        <div className="hero-copy">
          <p className="kicker">{c.heroKicker}</p>
          <h1>{c.heroTitle}</h1>
          <p className="lede">
            <Rich text={c.heroLede} />
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={RELEASES_URL}>
              {c.heroCta}
            </a>
            <a className="btn btn-secondary" href={REPO_URL}>
              {c.heroSource}
            </a>
          </div>
          <p className="hero-note">{fillVersion(c.heroNote)}</p>
        </div>
        <div className="hero-install">
          <p className="label">{c.heroInstallLabel}</p>
          <Prompt>{BREW_CMD}</Prompt>
          <p className="fineprint">
            <Rich text={c.heroXattrWhy} />
          </p>
        </div>
        <figure className="shot hero-shot">
          <picture>
            <source srcSet={`${SHOT}/sessions-dark.webp`} media="(prefers-color-scheme: dark)" />
            <img src={`${SHOT}/sessions-light.webp`} alt={c.heroShotAlt} width={1800} height={1067} fetchPriority="high" />
          </picture>
          <figcaption>{c.heroShotCaption}</figcaption>
        </figure>
      </header>

      <main>
        <section className="section" id="what">
          <h2>{c.whatTitle}</h2>
          {c.whatParas.map((p) => (
            <p className="prose" key={p}>
              <Rich text={p} />
            </p>
          ))}
          <dl className="rows">
            {c.whatItems.map((item) => (
              <div className="row" key={item.title}>
                <dt>{item.title}</dt>
                <dd>
                  <Rich text={item.body} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="shot-pair">
            <figure className="shot">
              <img src={`${SHOT}/disk.webp`} alt={c.diskAlt} width={1800} height={1067} loading="lazy" />
              <figcaption>{c.diskCaption}</figcaption>
            </figure>
            <figure className="shot">
              <img src={`${SHOT}/tour.webp`} alt={c.tourAlt} width={1800} height={1067} loading="lazy" />
              <figcaption>{c.tourCaption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section" id="agents">
          <h2>{c.agentsTitle}</h2>
          <p className="section-lede">{c.agentsLede}</p>
          <div className="agent-table" role="table" aria-label={c.agentsTitle}>
            <div className="agent-head" role="row">
              <span role="columnheader">{c.agentsColumn}</span>
              <span role="columnheader">
                <span className="badge badge-verified" aria-hidden="true">✓</span> {c.verifiedLabel}
              </span>
              <span role="columnheader">
                <span className="badge badge-experimental" aria-hidden="true">⚗</span> {c.experimentalLabel}
              </span>
            </div>
            {c.agentGroups.map((g) => (
              <div className="agent-row" role="row" key={g.title}>
                <div role="rowheader" className="agent-group">
                  <strong>{g.title}</strong>
                  <span>{g.detail}</span>
                </div>
                {[
                  { names: g.verified, label: c.verifiedLabel, kind: 'verified' },
                  { names: g.experimental, label: c.experimentalLabel, kind: 'experimental' },
                ].map((col) => (
                  <div role="cell" className={`agent-cell agent-cell-${col.kind}`} key={col.kind}>
                    <span className="agent-cell-label">{col.label}</span>
                    {col.names.length ? (
                      <ul className="agent-list">
                        {col.names.map((n) => (
                          <li key={n}>{n}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="agent-none">—</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="fineprint">
            <Rich text={c.agentsNote} />
          </p>
        </section>

        <section className="section" id="safety">
          <h2>{c.safetyTitle}</h2>
          <p className="section-lede">{c.safetyLede}</p>
          <ol className="promises">
            {c.safetyItems.map((s, i) => (
              <li key={s.title}>
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>
                    <Rich text={s.body} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="fineprint">
            <Rich text={c.safetyFineprint} />
          </p>
        </section>

        <section className="section" id="ask">
          <h2>{c.askTitle}</h2>
          <p className="section-lede">
            <Rich text={c.askLede} />
          </p>
          <div className="split">
            <div>
              <p className="label">{c.askInstallLabel}</p>
              <Prompt>{CONNECT_CMD}</Prompt>
              <dl className="rows rows-tight">
                {c.askSteps.map((s) => (
                  <div className="row" key={s.title}>
                    <dt>{s.title}</dt>
                    <dd>
                      <Rich text={s.body} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="chat" aria-label={`${c.askPromptLabel} / ${c.askReplyLabel}`} role="group">
              <div className="chat-msg chat-you">
                <span className="chat-who">{c.askPromptLabel}</span>
                <p>{c.askPrompt}</p>
              </div>
              <div className="chat-msg chat-agent">
                <span className="chat-who">{c.askReplyLabel}</span>
                <p>{c.askReply}</p>
              </div>
            </div>
          </div>
          <div className="shot-pair">
            <figure className="shot">
              <img src={`${SHOT}/connect.webp`} alt={c.connectAlt} width={1800} height={1067} loading="lazy" />
            </figure>
            <figure className="shot">
              <img src={`${SHOT}/settings.webp`} alt={c.settingsAlt} width={1800} height={1104} loading="lazy" />
            </figure>
          </div>
          <h3 className="subhead">{c.cliTitle}</h3>
          <p className="prose">
            <Rich text={c.cliBody} />
          </p>
          <Prompt>{CLI_CMD}</Prompt>
        </section>

        <section className="section" id="privacy">
          <h2>{c.privacyTitle}</h2>
          <p className="section-lede">{c.privacyLede}</p>
          <dl className="rows">
            {c.privacyItems.map((item) => (
              <div className="row" key={item.title}>
                <dt>{item.title}</dt>
                <dd>
                  <Rich text={item.body} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section" id="faq">
          <h2>{c.faqTitle}</h2>
          <div className="faq">
            {c.faq.map((item) => (
              <div className="faq-item" key={item.q}>
                <h3>{item.q}</h3>
                <p>
                  <Rich text={item.a} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="section section-download" id="download">
          <img src={`${BASE_PATH}/assets/icon-144.png`} alt={c.downloadIconAlt} width={96} height={96} loading="lazy" className="cta-icon" />
          <h2>{c.downloadTitle}</h2>
          <p className="section-lede">{fillVersion(c.downloadLede)}</p>
          <dl className="status-card">
            <div>
              <dt>{c.versionLabel}</dt>
              <dd>{APP_VERSION}</dd>
            </div>
            <div>
              <dt>{c.releasedLabel}</dt>
              <dd>
                <time dateTime={RELEASE_DATE}>{formatDate(RELEASE_DATE)}</time>
              </dd>
            </div>
            <div>
              <dt>{c.requiresLabel}</dt>
              <dd>{c.requiresDetail}</dd>
            </div>
            <div>
              <dt>{c.licenseLabel}</dt>
              <dd>{c.licenseDetail}</dd>
            </div>
          </dl>
          <div className="install-options">
            <div className="install-option">
              <h3>{c.downloadBrew.title}</h3>
              <p>
                <Rich text={c.downloadBrew.body} />
              </p>
              <Prompt>{BREW_CMD}</Prompt>
            </div>
            <div className="install-option">
              <h3>{c.downloadZip.title}</h3>
              <p>
                <Rich text={fillVersion(c.downloadZip.body)} />
              </p>
              <p className="download-files">
                <a className="btn btn-primary" href={RELEASES_URL}>
                  {c.downloadButton}
                </a>
              </p>
            </div>
          </div>
          <p className="fineprint">
            <Rich text={c.heroXattrWhy} />
          </p>
          <p className="fineprint">
            <Rich text={c.downloadFineprint} />
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
