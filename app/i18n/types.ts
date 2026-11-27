/**
 * Every user-visible string on the site. English only for now; a second language would add
 * site.<locale>.ts next to site.en.ts and a [locale] route, as in the FinderConvert and MarkPeek sites.
 *
 * Strings may use three inline markers, rendered by components/Rich.tsx:
 *   **bold text**            -> <strong>
 *   [link text](#privacy)    -> <a href>
 *   `code`                   -> <code>
 */
export type Titled = { title: string; body: string };

export type SiteCopy = {
  nav: {
    ariaLabel: string;
    what: string;
    agents: string;
    safety: string;
    ask: string;
    faq: string;
    /** Nav link to the download section, e.g. "Download" */
    download: string;
  };
  footer: {
    /** e.g. "Made by" - followed by a link to the author */
    madeBy: string;
    /** e.g. "Version {version}" */
    statusLine: string;
    /** e.g. "More free Mac apps:" - followed by the sibling app links */
    moreApps: string;
    finderConvert: string;
    markPeek: string;
    /** The domovyk's one-line greeting */
    greeting: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    ogDescription: string;
    ogImageAlt: string;
    /** Used in the SoftwareApplication structured data */
    appDescription: string;
    /** Small line above the title: the name and its meaning */
    heroKicker: string;
    heroTitle: string;
    /** May contain **bold** and `code` */
    heroLede: string;
    heroCta: string;
    heroSource: string;
    /** May contain {version} */
    heroNote: string;
    heroInstallLabel: string;
    /** Short "why" under the xattr line, may contain `code` and [links] */
    heroXattrWhy: string;
    heroShotAlt: string;
    heroShotCaption: string;

    whatTitle: string;
    whatParas: string[];
    whatItems: Titled[];
    diskAlt: string;
    diskCaption: string;
    tourAlt: string;
    tourCaption: string;

    agentsTitle: string;
    agentsLede: string;
    agentsColumn: string;
    verifiedLabel: string;
    experimentalLabel: string;
    agentGroups: { title: string; detail: string; verified: string[]; experimental: string[] }[];
    agentsNote: string;

    safetyTitle: string;
    safetyLede: string;
    safetyItems: Titled[];
    safetyFineprint: string;

    askTitle: string;
    askLede: string;
    askInstallLabel: string;
    askSteps: Titled[];
    askPromptLabel: string;
    askPrompt: string;
    askReplyLabel: string;
    askReply: string;
    cliTitle: string;
    cliBody: string;
    connectAlt: string;
    settingsAlt: string;

    privacyTitle: string;
    privacyLede: string;
    privacyItems: Titled[];

    faqTitle: string;
    faq: { q: string; a: string }[];

    downloadTitle: string;
    /** May contain {version} */
    downloadLede: string;
    downloadIconAlt: string;
    downloadBrew: Titled;
    downloadZip: Titled;
    downloadButton: string;
    versionLabel: string;
    releasedLabel: string;
    requiresLabel: string;
    requiresDetail: string;
    licenseLabel: string;
    licenseDetail: string;
    /** May contain `code` and [links] */
    downloadFineprint: string;
  };
  notFound: {
    metaTitle: string;
    heading: string;
    body: string;
    back: string;
  };
};
