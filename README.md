# Mendora

**Lightweight, local, bilingual (EN/FA) MCP server for project scanning, diagnostics, security audit and markdown reports — plus an animated landing page and installable desktop apps for Windows, macOS and Linux.**

🌐 Website: **https://parsatech0.github.io/mendora/**
⬇️ Downloads: **https://github.com/Parsatech0/mendora/releases** · direct v0.1.0 files: **https://github.com/Parsatech0/mendora/tree/downloads**
⭐ Star / Follow: **[Parsatech0](https://github.com/Parsatech0)**

---

## What is inside

| Path | What it is |
| --- | --- |
| `server/mendora-mcp.mjs` | The whole MCP server: one zero-dependency Node.js file over STDIO |
| `desktop/` | Electron app (dashboard for the same server) + electron-builder config for NSIS/ZIP (Windows), DMG/ZIP (macOS), AppImage/deb/rpm (Linux) |
| `website/` | Static bilingual landing page (Persian default + English, RTL, light/dark, animations) deployed to GitHub Pages |
| `.github/workflows/` | `pages.yml` deploys the site, `release.yml` builds installers for all 3 OSes on `v*` tags, `ci.yml` runs checks |
| `scripts/` | `check.mjs` (syntax + i18n + MCP STDIO smoke test), `check-site.mjs`, `make-icon.ps1` |

## The MCP server

- **Zero dependencies**, Node.js 18+.
- **Read-only** toward your project: it only reads, analyzes, and writes reports to `MENDORA_HOME` (default `~/.mendora`).
- **Workspace-confined**: any `path` argument must stay inside `MENDORA_WORKSPACE`.
- **Bilingual**: reports in English or Persian.

### Tools

| Tool | Description |
| --- | --- |
| `mendora_scan_project` | Languages, file/line counts, git state, package manager, scripts, dependencies |
| `mendora_collect_diagnostics` | `package.json` validity, missing README/.gitignore, JS syntax errors (`node --check`), TODO/FIXME markers |
| `mendora_security_audit` | Hardcoded secrets (AWS, GitHub, Slack, OpenAI, Google keys, private keys, credentials), `.env`/key files, risky patterns (`eval`, `new Function`, …) — evidence is redacted |
| `mendora_generate_report` | Runs scan + diagnostics + audit and saves a bilingual markdown report to `~/.mendora/reports/` |

Resources: `mendora://project/summary`, `mendora://reports/latest`
Prompts: `full_project_diagnosis`, `security_review`

### Environment variables

| Variable | Default | Meaning |
| --- | --- | --- |
| `MENDORA_WORKSPACE` | `process.cwd()` | Root folder the server is allowed to read |
| `MENDORA_HOME` | `~/.mendora` | Where reports are written (`reports/latest.md`) |
| `MENDORA_LANG` | `en` | Default report language: `en` or `fa` |

### Run it

```bash
# Start MCP server over STDIO (what MCP clients spawn)
node server/mendora-mcp.mjs

# One-shot CLI helpers
node server/mendora-mcp.mjs --scan .
node server/mendora-mcp.mjs --diagnose .
node server/mendora-mcp.mjs --audit .
node server/mendora-mcp.mjs --report . --lang fa
```

### Connect an MCP client (OpenCode example)

```json
{
  "mcp": {
    "mendora": {
      "type": "local",
      "command": ["node", "/absolute/path/to/Mendora/server/mendora-mcp.mjs"],
      "environment": {
        "MENDORA_WORKSPACE": "/absolute/path/to/your/project",
        "MENDORA_LANG": "fa",
        "MENDORA_HOME": "~/.mendora"
      }
    }
  }
}
```

Use the same command/args/environment shape in any MCP client (Claude Desktop, Cursor, …).

## Desktop app

The Electron app bundles `server/` as an extra resource, spawns it with `ELECTRON_RUN_AS_NODE=1`, talks JSON-RPC over STDIO, and gives you a bilingual dashboard (workspace picker, one-click scan / diagnostics / audit / report, rendered markdown report, copy button).

```bash
cd desktop
npm install
npm start            # run in dev
npm run dist         # build installers for the current OS into desktop/release
npm run dist:win     # Windows: NSIS Setup .exe + .zip
npm run dist:mac     # macOS: .dmg + .zip (x64 + arm64)
npm run dist:linux   # Linux: .AppImage + .deb + .rpm
```

Installers are produced by GitHub Actions on every `v*` tag:

```bash
git tag v0.1.0
git push origin v0.1.0
```

> Builds are not code-signed. On Windows choose **More info → Run anyway** if SmartScreen warns; on macOS right-click → **Open**. To sign, add `CSC_LINK` / `CSC_KEY_PASSWORD` (and Apple notarization credentials) as repository secrets.

## Website

`website/` is plain static HTML/CSS/JS — no build step.

- Persian (default, RTL) + English switch, persisted in `localStorage`; every visible string comes from the `I18N` dictionary in `website/app.js`.
- Light/dark theme toggle, preloader, animated gradient blobs + particle canvas, typewriter headline, terminal demo, scroll progress bar, scroll-reveal, tilt/spotlight cards, magnetic buttons, counters, marquee, FAQ accordion, copy-to-clipboard, OS detection on download cards, live GitHub star count, spark burst on star buttons.
- Preview locally: open `website/index.html` directly, or `npx serve website`.

Every push to `main` that touches `website/` triggers `.github/workflows/pages.yml` and deploys to GitHub Pages.

## Checks

```bash
npm run check
```

Runs `node --check` on all shipped JS, verifies every `data-i18n*` key exists in both languages and all local assets referenced by the page exist, then smoke-tests the real MCP server over STDIO in Persian (initialize, tools/resources/prompts lists, all 4 tools, report file written).

## License

MIT © 2026 Parsatech0

---

## فارسی

**سرور MCP سبک، محلی و دوزبانه (EN/FA) برای اسکن پروژه، تشخیص مشکلات، ممیزی امنیتی و گزارش مارک‌داون — به‌همراه سایت انیمیشنی و اپ دسکتاپ قابل نصب برای ویندوز، مک و لینوکس.**

🌐 سایت: **https://parsatech0.github.io/mendora/**
⬇️ دانلودها: **https://github.com/Parsatech0/mendora/releases** · فایل‌های مستقیم v0.1.0: **https://github.com/Parsatech0/mendora/tree/downloads**

### چه چیزی داخل پروژه است؟

| مسیر | توضیح |
| --- | --- |
| `server/mendora-mcp.mjs` | تمام سرور MCP: یک فایل Node.js بدون هیچ وابستگی روی STDIO |
| `desktop/` | اپ Electron + پیکربندی electron-builder برای نصب‌کننده ویندوز (NSIS + ZIP)، مک (DMG + ZIP) و لینوکس (AppImage + deb + rpm) |
| `website/` | سایت استاتیک دوزبانه (پیش‌فرض فارسی + انگلیسی، RTL، تم روشن/تاریک، افکت‌های متحرک) برای GitHub Pages |
| `.github/workflows/` | `pages.yml` استقرار سایت، `release.yml` ساخت نصب‌کننده‌ها با تگ `v*`، `ci.yml` اجرای بررسی‌ها |
| `scripts/` | `check.mjs` (بررسی نحو + کلیدهای ترجمه + تست واقعی MCP)، `check-site.mjs`، `make-icon.ps1` |

### ابزارهای MCP

| ابزار | کار |
| --- | --- |
| `mendora_scan_project` | زبان‌ها، تعداد فایل و خط، وضعیت گیت، مدیر بسته، اسکریپت‌ها و وابستگی‌ها |
| `mendora_collect_diagnostics` | اعتبار `package.json`، نبود README و gitignore.، خطاهای نحوی JS و نشانه‌های TODO/FIXME |
| `mendora_security_audit` | اسرار هاردکدشده (کلیدهای AWS، GitHub، Slack، OpenAI، Google، کلید خصوصی و رمز)، فایل‌های `.env` و کلید، الگوهای پرخطر مثل `eval` — شواهد پاک‌سازی می‌شوند |
| `mendora_generate_report` | اجرای کامل اسکن + تشخیص + ممیزی و ذخیره گزارش مارک‌داون دوزبانه در `~/.mendora/reports/` |

منابع: `mendora://project/summary` و `mendora://reports/latest` — پرامپت‌ها: `full_project_diagnosis` و `security_review`

### متغیرهای محیطی

| متغیر | پیش‌فرض | معنی |
| --- | --- | --- |
| `MENDORA_WORKSPACE` | `process.cwd()` | پوشه‌ای که سرور اجازه خواندن آن را دارد |
| `MENDORA_HOME` | `~/.mendora` | محل ذخیره گزارش‌ها (`reports/latest.md`) |
| `MENDORA_LANG` | `en` | زبان پیش‌فرض گزارش: `en` یا `fa` |

### اجرا

```bash
node server/mendora-mcp.mjs                      # شروع سرور MCP روی STDIO
node server/mendora-mcp.mjs --scan .             # اسکن پروژه
node server/mendora-mcp.mjs --diagnose .         # تشخیص
node server/mendora-mcp.mjs --audit .            # ممیزی امنیتی
node server/mendora-mcp.mjs --report . --lang fa # گزارش فارسی
npm run check                                    # اجرای همه بررسی‌ها
```

### اپ دسکتاپ

```bash
cd desktop
npm install
npm start        # اجرا در حالت توسعه
npm run dist     # ساخت نصب‌کننده‌های سیستم‌عامل فعلی در desktop/release
```

اپ دسکتاپ سرور را همراه خود دارد (`extraResources`)، آن را با `ELECTRON_RUN_AS_NODE=1` اجرا می‌کند و داشبورد دوزبانه با انتخاب پوشه، اسکن، تشخیص، ممیزی امنیتی، گزارش و دکمه کپی مارک‌داون در اختیار می‌گذارد.

نصب‌کننده‌ها در هر تگ `v*` توسط GitHub Actions برای هر سه سیستم‌عامل ساخته و به Releases آپلود می‌شوند:

```bash
git tag v0.1.0
git push origin v0.1.0
```

> نصب‌کننده‌ها امضای تجاری ندارند؛ در ویندوز **More info → Run anyway** و در مک کلیک راست → **Open** را بزنید. برای امضا می‌توانید `CSC_LINK` و `CSC_KEY_PASSWORD` را به‌عنوان Secret مخزن تنظیم کنید.

### سایت

سایت در `website/` است و بیلد نمی‌خواهد. کلید زبان فارسی/انگلیسی با `localStorage` ذخیره می‌شود و تمام متن‌ها از دیکشنری `I18N` در `website/app.js` می‌آیند. هر پوش به `main` که `website/` را تغییر دهد، سایت را به‌صورت خودکار روی GitHub Pages مستقر می‌کند.

## مجوز

MIT © 2026 Parsatech0
