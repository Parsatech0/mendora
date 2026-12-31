# Mendora Desktop

Electron desktop app for Mendora. It bundles the zero-dependency MCP server (`../server`) as an extra resource and gives you a bilingual dashboard to scan your project, browse every file, audit security, generate reports and connect AI coding agents such as OpenCode and Claude Code.

## Installers

Built automatically by `.github/workflows/release.yml` on every `v*` tag and uploaded to [Releases](https://github.com/Parsatech0/mendora/releases/latest) along with `SHA256SUMS.txt`:

| OS | Files |
| --- | --- |
| Windows (x64) | `Mendora-Setup-<version>-win-x64.exe` (NSIS installer), `Mendora-<version>-win-x64.zip` |
| macOS (x64 + arm64) | `Mendora-<version>-mac-x64.dmg`, `Mendora-<version>-mac-arm64.dmg`, `.zip` |
| Linux (x64) | `Mendora-<version>-linux-x86_64.AppImage`, `Mendora-<version>-linux-amd64.deb`, `Mendora-<version>-linux-x86_64.rpm` |

Current version: **v0.2.0**.

Installers are unsigned: on Windows pick **More info → Run anyway** if SmartScreen appears; on macOS right-click the app → **Open**.

## What is inside

- **Dashboard** — one-click scan / diagnostics / security audit / report, stat cards and quick links to the other views.
- **Project Explorer** — the whole project inside the app: collapsible tree with filter, syntax-highlighted read-only preview, copy path / copy file / reveal in folder. `.env` and key files are listed but blocked from preview.
- **Diagnostics** & **Security Audit** — structured results plus a **Copy AI prompt** button that builds a prioritized review brief and copies it for your AI agent.
- **AI Agents** — configs for 8 clients (OpenCode, Claude Code, Cursor, VS Code, Gemini CLI, Codex, Windsurf, Claude Desktop), copy config, install into project for project-local clients (with a configured badge), an app-vs-Node command switch (app mode needs no Node.js), and a *Generate review brief* panel.
- **Report** — rendered bilingual markdown report with copy button.
- **Command palette** (`Ctrl+K` / `⌘K`) — jump to any view or run any action.
- **EN/FA** toggle with full RTL.

## Run from source

```bash
cd desktop
npm install
npm start          # electron .
npm run pack       # unpacked folder build
npm run dist       # installers for the current OS → desktop/release
npm run dist:win   # Windows only
npm run dist:mac   # macOS only (must run on macOS)
npm run dist:linux # Linux only (must run on Linux)
```

## How it works

- `main.js`
  - resolves the bundled server: `../server` in dev, `process.resourcesPath/server` when packaged;
  - `ensureServerCopy()` copies the server to `~/.mendora/server/` on launch so generated client configs stay valid for AppImages and across updates;
  - spawns it with `ELECTRON_RUN_AS_NODE=1` (via `process.execPath` or `APPIMAGE`) and env `MENDORA_WORKSPACE`, `MENDORA_HOME`, `MENDORA_LANG`;
  - implements a minimal MCP JSON-RPC client over STDIO and loads `server/mendora-clients.mjs` for client definitions;
  - exposes IPC through `preload.js` (`window.mendora`): `info`, `status`, `setWorkspace`, `call`, `chooseWorkspace`, `openExternal`, `revealFile`, `aiClients`, `installClient`.
- `renderer.js` / `index.html` / `styles.css`
  - sidebar navigation (Dashboard, Project Explorer, Diagnostics, Security Audit, AI Agents, Report), workspace picker, EN/FA dictionaries, command palette, project tree + file preview, AI client panel and report viewer.
- `package.json` → `build`
  - `files` include only the app shell; `extraResources` copies `../server` into the app's `resources/server`.

## Signing (optional)

Set repository secrets `CSC_LINK` and `CSC_KEY_PASSWORD` (base64 certificate and password) for Windows/macOS signing, and macOS notarization credentials if desired. Without them the workflow builds unsigned artifacts with `CSC_IDENTITY_AUTO_DISCOVERY=false`.
