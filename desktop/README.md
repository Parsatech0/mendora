# Mendora Desktop

Electron desktop app for Mendora. It bundles the zero-dependency MCP server (`../server/mendora-mcp.mjs`) as an extra resource and gives you a bilingual dashboard to run scan / diagnostics / security audit / report on any folder.

## Installers

Built automatically by `.github/workflows/release.yml` on every `v*` tag and uploaded to [Releases](https://github.com/Parsatech0/mendora/releases):

| OS | Files |
| --- | --- |
| Windows (x64) | `Mendora-Setup-<version>-win-x64.exe` (NSIS installer), `Mendora-<version>-win-x64.zip` |
| macOS (x64 + arm64) | `Mendora-<version>-mac-x64.dmg`, `Mendora-<version>-mac-arm64.dmg`, `.zip` |
| Linux (x64) | `Mendora-<version>-linux-x64.AppImage`, `.deb`, `.rpm` |

Installers are unsigned: on Windows pick **More info → Run anyway** if SmartScreen appears; on macOS right-click the app → **Open**.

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
  - resolves the server script: `../server/mendora-mcp.mjs` in dev, `process.resourcesPath/server/mendora-mcp.mjs` when packaged;
  - spawns it with `process.execPath` + `ELECTRON_RUN_AS_NODE=1` and env `MENDORA_WORKSPACE`, `MENDORA_HOME`, `MENDORA_LANG`;
  - implements a minimal MCP JSON-RPC client over STDIO (`initialize`, `notifications/initialized`, `tools/call`);
  - exposes IPC through `preload.js` (`window.mendora`): `info`, `status`, `setWorkspace`, `call`, `chooseWorkspace`, `openExternal`.
- `renderer.js` / `index.html` / `styles.css`
  - sidebar navigation (Dashboard, Scan, Diagnostics, Security Audit, Report), EN/FA toggle with RTL, workspace picker, stat cards, structured results and rendered markdown report with copy button.
- `package.json` → `build`
  - `files` include only the app shell; `extraResources` copies `../server` into the app's `resources/server`.

## Signing (optional)

Set repository secrets `CSC_LINK` and `CSC_KEY_PASSWORD` (base64 certificate and password) for Windows/macOS signing, and macOS notarization credentials if desired. Without them the workflow builds unsigned artifacts with `CSC_IDENTITY_AUTO_DISCOVERY=false`.
