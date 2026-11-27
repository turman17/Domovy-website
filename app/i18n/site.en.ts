import type { SiteCopy } from './types';

export const SITE_EN: SiteCopy = {
  nav: {
    ariaLabel: 'Main',
    what: 'What it does',
    agents: 'Agents',
    safety: 'Safety',
    ask: 'Ask your agent',
    faq: 'FAQ',
    download: 'Download',
  },
  footer: {
    madeBy: 'Made by',
    statusLine: 'Version {version}',
    moreApps: 'More free Mac apps:',
    finderConvert: 'FinderConvert',
    markPeek: 'MarkPeek',
    greeting: 'Evening. The house is in order.',
  },
  home: {
    metaTitle: 'Domovy: tidy up after your AI coding agents on macOS',
    metaDescription:
      'Domovy is a free, open-source macOS app and CLI that finds every AI coding agent session on your Mac, archives the ones worth keeping, deletes the rest properly and shows where the disk space went. Offline, no telemetry.',
    ogDescription:
      'Every Claude Code, Codex, Cursor, Gemini CLI and OpenCode session on your Mac in one table. Archive, delete properly, see the disk. Every change is a plan you approve, with undo.',
    ogImageAlt: 'Domovy: tidy up after your AI coding agents. The Sessions window of the macOS app.',
    appDescription:
      'A native macOS app and CLI that finds every AI coding agent session on the Mac, archives the ones worth keeping, deletes the rest with their companion files and index entries, and shows where the disk space went.',
    heroKicker: 'Domovy (домовий), the house spirit who keeps the home in order',
    heroTitle: 'Tidy up after your AI coding agents.',
    heroLede:
      'Domovy finds every agent session on your Mac, **archives** the ones worth keeping, **deletes the rest properly** and shows where the disk space went. A native macOS app and the `domo` CLI, with the same engine.',
    heroCta: 'Download for macOS',
    heroSource: 'Source on GitHub',
    heroNote: 'Version {version} · macOS 14 or later · GPL-3.0',
    heroInstallLabel: 'Or with Homebrew',
    heroXattrWhy:
      '**Why these lines?** Recent Homebrew loads casks from other taps only after you trust the tap once (`brew trust`; older versions skip it). Domovy is open source but not notarized by Apple, so Gatekeeper blocks the first launch; clearing the quarantine flag once fixes that, or approve it under System Settings → Privacy & Security → Open Anyway.',
    heroShotAlt:
      'The Domovy Sessions window: a sidebar with Sessions, Disk, Processes and a list of agents; a table of sessions with agent, project, last active, size and status; retention notices for Claude Code and Gemini CLI above it; and a transcript preview on the right.',
    heroShotCaption: 'Sessions: every agent in one table, with a transcript preview. Sample data.',

    whatTitle: 'What it does',
    whatParas: [
      'AI agents write a lot to disk and rarely clean up. A Claude Code session is spread over five to ten places; Codex keeps rollouts plus several SQLite indexes; Cursor keeps chats inside one shared database. None of them has a proper “delete this session”, and some delete your history on their own after 30 days.',
      'Domovy knows how each agent stores its sessions, and does the tidying with you, one plan at a time.',
    ],
    whatItems: [
      {
        title: 'Sessions',
        body: 'One table of every session across agents: title, agent, project, last active, size, and status (live, idle, archived, expiring). **Delete** removes a session with its companion files and index entries, so nothing is left dangling. **Archive** compresses cold sessions with APFS transparent compression; the agent can still resume them. When an agent is about to delete history on its own, Domovy says so: “Claude Code deletes sessions older than 30 days. 1 session goes at the next sweep”, with Archive all.',
      },
      {
        title: 'Disk',
        body: 'A per-agent breakdown where every category is marked **safe to remove**, **removable with consequences** (and which ones), or **keep**. Guided cleanups for the Claude Desktop VM bundle, large Codex rollouts, merged agent worktrees and local models (Ollama, LM Studio, Hugging Face).',
      },
      {
        title: 'Processes',
        body: 'Memory and CPU per session, orphaned agent processes and MCP servers left running. You can freeze a process tree and resume it later instead of killing it.',
      },
      {
        title: 'Rules',
        body: 'Optional automatic tidying, such as “archive Codex sessions older than 60 days”. Rules are off until you turn them on, and each run is previewed first.',
      },
      {
        title: 'Search',
        body: 'Search and filter sessions by agent, project and status, search inside transcripts, and press Space for a native transcript preview. A local secret scan finds API keys and tokens in transcripts and can redact them.',
      },
      {
        title: 'Tour',
        body: 'The first launch explains what Domovy reads and what it never does, then a short tour walks through your own numbers. Help › Take the Tour plays it again. A menu bar item shows the total agent footprint and anything that needs attention.',
      },
    ],
    diskAlt:
      'The Disk view: Claude Desktop and Codex categories such as VM bundle, Electron caches, large rollouts and logs database, each labelled Consequences, Safe to remove or Keep, with a one-line explanation, a size and a button such as Review, Clean Up or Show in Finder.',
    diskCaption: 'Disk: every category says what removing it means.',
    tourAlt:
      'The first step of the tour over the Sessions window: “Your AI agents keep 271,2 MB on this Mac”, with how much is safe to remove and how many sessions are live.',
    tourCaption: 'The tour starts with your own numbers.',

    agentsTitle: 'Agents it knows',
    agentsLede:
      'Every adapter reads the agent’s storage format exactly. When it meets a layout or version it does not know, it goes read-only and says why.',
    agentsColumn: 'What Domovy does',
    verifiedLabel: 'Verified on a real install',
    experimentalLabel: 'Experimental',
    agentGroups: [
      {
        title: 'Sessions',
        detail: 'List, preview, delete, archive',
        verified: [
          'Claude Code',
          'Codex (CLI and app)',
          'Gemini CLI',
          'Antigravity CLI',
          'OpenCode',
          'Cursor (state.vscdb and CLI chats)',
          'Zed Agent Panel',
          'VS Code chat (Copilot Chat)',
          'Gemini Code Assist',
        ],
        experimental: [
          'Copilot CLI',
          'Qwen Code',
          'Kimi CLI',
          'Roo Code',
          'Cline',
          'Kilo Code',
          'Crush',
          'Continue',
          'Auggie',
          'Factory Droid',
          'Aider',
          'Grok CLI',
        ],
      },
      {
        title: 'Sessions, read-only',
        detail: 'List and preview',
        verified: [],
        experimental: ['Kiro', 'Goose', 'Amazon Q CLI'],
      },
      {
        title: 'Registry and disk',
        detail: 'Session registry, VM bundle, caches',
        verified: ['Claude Desktop'],
        experimental: [],
      },
      {
        title: 'Disk only',
        detail: 'Footprint and guided cleanups',
        verified: ['Herdr'],
        experimental: ['Windsurf', 'Trae', 'Warp', 'Amp', 'Junie', 'iFlow CLI'],
      },
      {
        title: 'Local models',
        detail: 'List and remove models',
        verified: ['Ollama', 'Hugging Face cache'],
        experimental: ['LM Studio'],
      },
    ],
    agentsNote:
      '**Experimental** agents are built from the agent’s documentation and source code but not yet checked against a real install; the app shows them with a flask badge, and the CLI and MCP server mark them too. If you use one, a [report that it works, or does not](https://github.com/turman17/Domovy/issues) is very welcome.',

    safetyTitle: 'Careful by design',
    safetyLede: 'Domovy changes nothing until you approve a plan. These rules hold in the app, the CLI and the MCP server.',
    safetyItems: [
      {
        title: 'Every change is a plan',
        body: 'You see exactly which files and index entries change, and how much space comes back, before anything happens. For example: “Moves 14 files (212 MB) to the Trash. You can undo this.”',
      },
      {
        title: 'Nothing is deleted permanently by default',
        body: 'Removed files go to the Trash or to Domovy’s quarantine folder.',
      },
      {
        title: 'Every change can be undone',
        body: 'Each change writes an undo entry. Press ⌘Z in the app, or run `domo undo`.',
      },
      {
        title: 'Live sessions are never touched',
        body: 'Domovy checks open files, the agents’ own session markers and lock files, and leaves alone anything written to in the last 10 minutes. If it is unsure, it refuses.',
      },
      {
        title: 'The agent’s own command comes first',
        body: 'Where an agent has one (`codex delete`, `opencode session delete`, `ollama rm`, `hf cache rm`), Domovy uses it, then checks the result.',
      },
      {
        title: 'No database is written while its app runs',
        body: 'Databases are backed up before any write.',
      },
      {
        title: 'Dates stay as they were',
        body: 'Modification times are preserved, so the agents’ own retention keeps working as before.',
      },
      {
        title: 'What agents need to run stays',
        body: 'Settings, sign-in, plugins, skills, memory and `CLAUDE.md` are never removed.',
      },
    ],
    safetyFineprint:
      'The quarantine and undo log live in `~/Library/Application Support/Domovy`. Uninstalling, even with `brew uninstall --zap`, leaves that folder alone.',

    askTitle: 'Ask your agent',
    askLede:
      '`domo` is also an MCP server and an agent skill, so the agent you already work with can list its sessions, check disk use and plan a tidy-up. It shows you the plan; nothing changes until you say yes.',
    askInstallLabel: 'Connect your agents',
    askSteps: [
      {
        title: 'Install',
        body: '`domo install` lets you pick agents, registers Domovy’s MCP server and installs the `domovy` skill. In the app: Domovy › Connect Agents…',
      },
      {
        title: 'Your config stays yours',
        body: 'Domovy uses the agent’s own `mcp add` command where one exists (Claude Code, Codex, Gemini CLI, Qwen Code, Copilot CLI, Kimi CLI). Otherwise it edits the config in place, keeping every other byte and backing the file up first.',
      },
      {
        title: 'Plans need your yes',
        body: 'Agents can list and plan. A delete or archive runs only with the token of a plan the agent showed you. `domo disconnect --all` removes exactly what was added.',
      },
    ],
    askPromptLabel: 'You',
    askPrompt: 'Which of my Codex sessions haven’t I opened in two months? Archive the ones about orbit-api, but show me the plan first.',
    askReplyLabel: 'Your agent, using Domovy',
    askReply:
      'Found 6 Codex sessions last active over 60 days ago; 4 are in orbit-api (38 MB). Plan: archive those 4 in place with APFS compression. They stay resumable, dates are kept, and the undo id is shown afterwards. None of them is live. Go ahead?',
    cliTitle: 'The domo CLI',
    cliBody:
      'The same engine as the app, for scripts and terminals. `rm` and `archive` always plan first: `--dry-run` prints the plan and its digest, and `-y --if-plan <digest>` runs exactly that plan.',
    connectAlt:
      'The Connect your agents sheet: Domovy found 8 agents and offers Set Up All Agents, which adds the MCP server and the domovy skill to each.',
    settingsAlt: 'Domovy Settings, Agents pane, listing each detected agent and whether it is connected.',

    privacyTitle: 'Private, and open source',
    privacyLede: 'Your sessions are your work. They stay on your Mac.',
    privacyItems: [
      {
        title: 'No network',
        body: 'Domovy makes no network connections: no update checks, no analytics, no crash reporting.',
      },
      {
        title: 'No telemetry',
        body: 'Nothing about you or your sessions leaves your Mac.',
      },
      {
        title: 'Transcripts stay local',
        body: 'They may contain secrets. Domovy reads them only to show and search them on your Mac, and never logs their content.',
      },
      {
        title: 'Read-only by default',
        body: 'Nothing changes until you approve a plan. Agent configuration changes only when you connect an agent.',
      },
      {
        title: 'Open source',
        body: 'Free software under the GNU GPL v3.0. Read the code, build it yourself, or [open an issue](https://github.com/turman17/Domovy/issues) on [GitHub](https://github.com/turman17/Domovy).',
      },
    ],

    faqTitle: 'Questions',
    faq: [
      {
        q: 'Could Domovy delete something I still need?',
        a: 'It is built not to. Every change is shown as a plan first, files go to the Trash or Domovy’s quarantine, and undo puts them back. Live sessions, recent sessions and the files agents need to run (settings, sign-in, plugins, skills, memory) are never touched.',
      },
      {
        q: 'Why does macOS block the first launch?',
        a: 'Domovy is not notarized by Apple, so Gatekeeper stops it once. Run `xattr -dr com.apple.quarantine /Applications/Domovy.app`, or open System Settings → Privacy & Security and choose Open Anyway. Builds are signed with a stable identity, so permissions you grant survive updates.',
      },
      {
        q: 'Do I need to grant Full Disk Access?',
        a: 'No. Domovy works without it. With it, Domovy can also measure the few agents that keep data in folders macOS protects.',
      },
      {
        q: 'Can I still resume an archived session?',
        a: 'Yes. Archiving compresses the files in place with APFS transparent compression, so the agent reads them as before. Dates are kept, so the agent’s own retention still applies; Domovy tells you when that is the case.',
      },
      {
        q: 'Can my agent delete sessions on its own once it is connected?',
        a: 'No. Through the MCP server and skill an agent can list sessions and make plans. A change runs only with the token of a plan it showed you, and the session it is running in is always refused.',
      },
      {
        q: 'What happens when an agent updates its storage format?',
        a: 'The adapter checks the layout and version it reads. If it meets one it does not know, it switches that agent to read-only and says why, instead of guessing.',
      },
      {
        q: 'Does Domovy connect to the internet?',
        a: 'No. There are no update checks, analytics or crash reports. Update with `brew upgrade --cask domovy`, or download the new release from GitHub.',
      },
      {
        q: 'How do I uninstall it?',
        a: 'Run `domo disconnect --all` if you connected agents, then `brew uninstall --cask domovy` (or move Domovy.app to the Trash). The quarantine and undo log in `~/Library/Application Support/Domovy` stay until you remove that folder yourself.',
      },
    ],

    downloadTitle: 'Download Domovy',
    downloadLede: 'Version {version} for macOS 14 or later.',
    downloadIconAlt: 'Domovy app icon',
    downloadBrew: {
      title: 'Homebrew',
      body: 'The cask also puts `domo` on your `PATH`.',
    },
    downloadZip: {
      title: 'Zip from GitHub',
      body: 'Download `Domovy-v{version}.zip`, move Domovy.app to `/Applications` and run the same `xattr` line. The app offers to install `domo` (Domovy › Connect Agents…).',
    },
    downloadButton: 'Latest release',
    versionLabel: 'Version',
    releasedLabel: 'Released',
    requiresLabel: 'Requires',
    requiresDetail: 'macOS 14 or later',
    licenseLabel: 'License',
    licenseDetail: 'GPL-3.0',
    downloadFineprint:
      'Release notes are in the [changelog](https://github.com/turman17/Domovy/blob/main/CHANGELOG.md). To build from source you need Xcode 16 and Swift 6; see the [README](https://github.com/turman17/Domovy#building-from-source).',
  },
  notFound: {
    metaTitle: 'Page not found · Domovy',
    heading: 'Nothing here',
    body: 'The domovyk looked in every corner. This page is not in the house.',
    back: 'Back to Domovy',
  },
};
