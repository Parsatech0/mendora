# Mendora

**Lightweight, local, bilingual (EN/FA) MCP server for project scanning, diagnostics, security audit, full project inspection and AI-agent handoff — plus an animated landing page and installable desktop apps for Windows, macOS and Linux.**

🌐 Website: **https://parsatech0.github.io/mendora/** · 🇮🇷 **[فارسی ↓](#فارسی)**
⬇️ Downloads: **[Releases](https://github.com/Parsatech0/mendora/releases/latest)** — current release **v0.2.0**
⭐ Star / Follow: **[Parsatech0](https://github.com/Parsatech0)**

---

## What is inside

| Path | What it is |
| --- | --- |
| `server/mendora-mcp.mjs` | The whole MCP server: a zero-dependency Node.js STDIO server |
| `server/mendora-clients.mjs` | AI client definitions, config generation and safe project-local install/merge |
| `desktop/` | Electron app: Project Explorer, AI Agents connectors, diagnostics dashboard, report viewer, command palette + electron-builder config for NSIS/ZIP (Windows), DMG/ZIP (macOS), AppImage/deb/rpm (Linux) |
| `website/` | Static bilingual landing page (Persian default + English, RTL, light/dark, animations) deployed to GitHub Pages |
| `.github/workflows/` | `pages.yml` deploys the site, `release.yml` builds installers + `SHA256SUMS.txt` on `v*` tags, `ci.yml` runs checks |
| `scripts/` | `check.mjs` (syntax + i18n + MCP STDIO smoke test + CLI tests), `check-site.mjs`, `check-desktop.mjs`, `make-icon.ps1` |

## The MCP server

- **Zero dependencies**, Node.js 18+.
- **Read-only toward your source**: it only reads, analyzes, and writes reports to `MENDORA_HOME` (default `~/.mendora`). The only write outside reports happens when you explicitly run `--install <client>` (or click *Install into project* in the desktop app), which merges one entry into a **project-local** AI client config file and keeps everything else in that file untouched.
- **Workspace-confined**: every path argument must stay inside `MENDORA_WORKSPACE`. `mendora_read_file` refuses `.env*` (except `*.example` / `*.sample` / `*.template`), key files (`.pem`, `.key`, `.p12`, `.pfx`, `.jks`) and ignored folders (`node_modules`, `.git`, `dist`, `release`, `coverage`, …).
- **Bilingual**: reports and review briefs in English or Persian.
- **Speaks to AI coding agents**: `initialize` returns instructions that tell OpenCode / Claude Code / Cursor and friends how to use Mendora.

### Tools (9)

| Tool | Description |
| --- | --- |
| `mendora_scan_project` | Languages, file/line counts, git state, package manager, scripts, dependencies |
| `mendora_collect_diagnostics` | `package.json` validity, missing README/.gitignore, JS syntax errors (`node --check`), TODO/FIXME markers |
| `mendora_security_audit` | Hardcoded secrets (AWS, GitHub, Slack, OpenAI, Google keys, private keys, credentials), `.env`/key files, risky patterns (`eval`, `new Function`, …) — evidence is redacted |
| `mendora_generate_report` | Runs scan + diagnostics + audit and saves a bilingual markdown report to `~/.mendora/reports/` |
| `mendora_project_tree` | Full project tree (`depth`, `maxEntries`): names, types, sizes, file/folder counts — powers the desktop Project Explorer |
| `mendora_read_file` | Read a text file inside the workspace (`file`, `startLine`, `maxLines`, `maxBytes`) for preview or agent inspection; sensitive and ignored files are blocked |
| `mendora_search_code` | Search text or a regex across project text files (`query`, `regex`, `caseSensitive`, `maxResults`) with line numbers and previews |
| `mendora_ai_review_brief` | Runs diagnostics + audit and builds a prioritized markdown review brief (`lang`, `focus: all\|security\|diagnostics`) to hand to an AI agent |
| `mendora_ai_client_config` | Ready-to-copy MCP configs for 8 AI clients + whether each one is already configured |

### Resources (5)

`mendora://project/summary` · `mendora://project/tree` · `mendora://project/issues` · `mendora://agents/config` · `mendora://reports/latest`

### Prompts (4)

`full_project_diagnosis` · `security_review` · `fix_issues_with_ai` · `explain_project`

### Environment variables

| Variable | Default | Meaning |
| --- | --- | --- |
| `MENDORA_WORKSPACE` | `process.cwd()` | Root folder the server is allowed to read |
| `MENDORA_HOME` | `~/.mendora` | Where reports are written (`reports/latest.md`) |
| `MENDORA_LANG` | `en` | Default report/brief language: `en` or `fa` |

### Run it

```bash
# Start MCP server over STDIO (what MCP clients spawn)
node server/mendora-mcp.mjs

# One-shot CLI helpers
node server/mendora-mcp.mjs --scan .
node server/mendora-mcp.mjs --diagnose .
node server/mendora-mcp.mjs --audit .
node server/mendora-mcp.mjs --report . --lang fa
node server/mendora-mcp.mjs --tree . --depth 3
node server/mendora-mcp.mjs --search . mendora_project_tree
node server/mendora-mcp.mjs --brief . --lang fa [--focus security|diagnostics]
node server/mendora-mcp.mjs --help
```

## Connect your AI coding agent

Mendora ships config generators for these clients:

| Client id | Config file | Scope | Installable by Mendora |
| --- | --- | --- | --- |
| `opencode` | `opencode.json` | project | ✅ `--install` merges into it |
| `claude` | `.mcp.json` | project | ✅ |
| `cursor` | `.cursor/mcp.json` | project | ✅ |
| `vscode` | `.vscode/mcp.json` (VS Code `servers` format) | project | ✅ |
| `gemini` | `.gemini/settings.json` | project | ✅ |
| `codex` | `~/.codex/config.toml` | global | copy snippet |
| `windsurf` | `~/.codeium/windsurf/mcp_config.json` | global | copy snippet |
| `claude-desktop` | `claude_desktop_config.json` | global | copy snippet |

```bash
# See all clients + configured status for this project
node server/mendora-mcp.mjs --clients .

# Print a ready-to-copy config (writes nothing)
node server/mendora-mcp.mjs --config opencode . --lang fa
node server/mendora-mcp.mjs --config claude .
node server/mendora-mcp.mjs --config vscode .

# Merge Mendora into a project-local client config (existing settings kept)
node server/mendora-mcp.mjs --install opencode .
node server/mendora-mcp.mjs --install claude .
node server/mendora-mcp.mjs --install cursor .
node server/mendora-mcp.mjs --install vscode .
node server/mendora-mcp.mjs --install gemini .

# Produce the brief your agent should start from
node server/mendora-mcp.mjs --brief . --lang fa
```

OpenCode example output (`--config opencode .`):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "mendora": {
      "type": "local",
      "command": ["node", "/absolute/path/to/Mendora/server/mendora-mcp.mjs"],
      "enabled": true,
      "environment": {
        "MENDORA_LANG": "fa",
        "MENDORA_WORKSPACE": "/absolute/path/to/your/project"
      }
    }
  }
}
```

Claude Code example output (`--config claude .`):

```json
{
  "mcpServers": {
    "mendora": {
      "command": "node",
      "args": ["/absolute/path/to/Mendora/server/mendora-mcp.mjs"],
      "env": {
        "MENDORA_LANG": "en",
        "MENDORA_WORKSPACE": "/absolute/path/to/your/project"
      }
    }
  }
}
```

Then ask your agent something like: *"Use Mendora: call mendora_ai_review_brief and fix the high-priority issues."*

## Desktop app

The Electron app bundles `server/` as an extra resource, copies it to `~/.mendora/server/` on launch (so generated configs keep working even for AppImages or after updates), spawns it with `ELECTRON_RUN_AS_NODE=1`, and talks JSON-RPC over STDIO.

What is inside:

- **Dashboard** — one-click scan / diagnostics / audit / report, stat cards, quick links.
- **Project Explorer** — the whole project inside the app: collapsible tree, file filter, syntax-highlighted read-only preview, copy path / copy file / reveal in folder. Sensitive files such as `.env` are listed but blocked from preview.
- **Diagnostics & Security Audit** — structured results plus a **Copy AI prompt** button that builds a review brief and puts it on your clipboard.
- **AI Agents** — 8 client tabs, config preview, *Copy config*, *Install into project* (with configured/not-configured badges), an app-vs-Node command switch (app mode needs no Node.js), and a *Generate review brief* panel.
- **Report** — rendered bilingual markdown + copy button.
- **Command palette** (`Ctrl+K` / `⌘K`) — jump to any view or run any action; EN/FA toggle with full RTL.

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
git tag v0.2.0
git push origin v0.2.0
```

> Builds are not code-signed. On Windows choose **More info → Run anyway** if SmartScreen warns; on macOS right-click → **Open**. To sign, add `CSC_LINK` / `CSC_KEY_PASSWORD` (and Apple notarization credentials) as repository secrets.

## Website

`website/` is plain static HTML/CSS/JS — no build step.

- Persian (default, RTL) + English switch, persisted in `localStorage`; every visible string comes from the `I18N` dictionary in `website/app.js`.
- Light/dark theme toggle, preloader, animated gradient blobs + particle canvas, typewriter headline, terminal demo, scroll progress bar, scroll-reveal, tilt/spotlight cards, magnetic buttons, counters, marquee, AI-agents section, FAQ accordion, copy-to-clipboard, OS detection on download cards, live GitHub star count, spark burst on star buttons.
- Preview locally: open `website/index.html` directly, or `npx serve website`.

Every push to `main` that touches `website/` triggers `.github/workflows/pages.yml` and deploys to GitHub Pages.

## Checks

```bash
npm run check
```

Runs `node --check` on all shipped JS, verifies every website and desktop `data-i18n*` key exists in both languages and all local assets referenced by the page exist, smoke-tests the real MCP server over STDIO in Persian (initialize instructions, 9 tools / 5 resources / 4 prompts, report + brief, tree/read/search, path confinement and ignored/sensitive file blocking), and exercises the AI-client CLI (`--config`, `--install` merge, `--clients`, unknown-client rejection).

## License

MIT © 2026 Parsatech0

---

## فارسی

**سرور MCP سبک، محلی و دوزبانه (EN/FA) برای اسکن پروژه، تشخیص مشکلات، ممیزی امنیتی، مرور کامل پروژه و تحویل مشکلات به عامل‌های هوش مصنوعی — به‌همراه سایت انیمیشنی و اپ دسکتاپ قابل نصب برای ویندوز، مک و لینوکس.**

🌐 سایت: **https://parsatech0.github.io/mendora/**
⬇️ دانلودها: **[Releases](https://github.com/Parsatech0/mendora/releases/latest)** — نسخه فعلی **v0.2.0**

### چه چیزی داخل پروژه است؟

| مسیر | توضیح |
| --- | --- |
| `server/mendora-mcp.mjs` | تمام سرور MCP: یک سرور Node.js بدون هیچ وابستگی روی STDIO |
| `server/mendora-clients.mjs` | تعریف کلاینت‌های AI، ساخت کانفیگ و نصب/ادغام ایمن در سطح پروژه |
| `desktop/` | اپ Electron: مرورگر پروژه، اتصال به عامل‌های AI، داشبورد تشخیص، نمایش گزارش و پالت دستور + پیکربندی electron-builder برای ویندوز (NSIS + ZIP)، مک (DMG + ZIP) و لینوکس (AppImage + deb + rpm) |
| `website/` | سایت استاتیک دوزبانه (پیش‌فرض فارسی + انگلیسی، RTL، تم روشن/تاریک، افکت‌های متحرک) برای GitHub Pages |
| `.github/workflows/` | `pages.yml` استقرار سایت، `release.yml` ساخت نصب‌کننده‌ها و `SHA256SUMS.txt` با تگ `v*`، `ci.yml` اجرای بررسی‌ها |
| `scripts/` | `check.mjs`، `check-site.mjs`، `check-desktop.mjs`، `make-icon.ps1` |

### ابزارهای MCP (۹ ابزار)

| ابزار | کار |
| --- | --- |
| `mendora_scan_project` | زبان‌ها، تعداد فایل و خط، وضعیت گیت، مدیر بسته، اسکریپت‌ها و وابستگی‌ها |
| `mendora_collect_diagnostics` | اعتبار `package.json`، نبود README و gitignore.، خطاهای نحوی JS و نشانه‌های TODO/FIXME |
| `mendora_security_audit` | اسرار هاردکدشده (کلیدهای AWS، GitHub، Slack، OpenAI، Google، کلید خصوصی و رمز)، فایل‌های `.env` و کلید، الگوهای پرخطر مثل `eval` — شواهد پاک‌سازی می‌شوند |
| `mendora_generate_report` | اجرای کامل اسکن + تشخیص + ممیزی و ذخیره گزارش مارک‌داون دوزبانه در `~/.mendora/reports/` |
| `mendora_project_tree` | درخت کامل پروژه (`depth`، `maxEntries`): نام، نوع، حجم و شمارش فایل و پوشه — موتور مرورگر پروژه در اپ دسکتاپ |
| `mendora_read_file` | خواندن فایل متنی داخل فضای کاری (`file`، `startLine`، `maxLines`، `maxBytes`) برای پیش‌نمایش یا بررسی توسط عامل؛ فایل‌های حساس و پوشه‌های نادیده‌گرفته‌شده مسدودند |
| `mendora_search_code` | جست‌وجوی متن یا regex در فایل‌های متنی (`query`، `regex`، `caseSensitive`، `maxResults`) همراه با شماره خط و پیش‌نمایش |
| `mendora_ai_review_brief` | اجرای تشخیص + ممیزی و ساخت خلاصه بازبینی اولویت‌دار مارک‌داون (`lang`، `focus: all\|security\|diagnostics`) برای دادن به عامل AI |
| `mendora_ai_client_config` | کانفیگ آمادهٔ MCP برای ۸ کلاینت AI و وضعیت پیکربندی هر کدام |

منابع (۵): `mendora://project/summary` · `mendora://project/tree` · `mendora://project/issues` · `mendora://agents/config` · `mendora://reports/latest`

پرامپت‌ها (۴): `full_project_diagnosis` · `security_review` · `fix_issues_with_ai` · `explain_project`

### متغیرهای محیطی

| متغیر | پیش‌فرض | معنی |
| --- | --- | --- |
| `MENDORA_WORKSPACE` | `process.cwd()` | پوشه‌ای که سرور اجازه خواندن آن را دارد |
| `MENDORA_HOME` | `~/.mendora` | محل ذخیره گزارش‌ها (`reports/latest.md`) |
| `MENDORA_LANG` | `en` | زبان پیش‌فرض گزارش و خلاصه بازبینی: `en` یا `fa` |

سرور نسبت به سورس پروژه فقط‌خواندنی است. تنها نوشتن‌ها: گزارش محلی در `~/.mendora`، و دستور صریح `--install <client>` که فقط یک ورودی داخل کانفیگ کلاینت در پروژه ادغام می‌کند و بقیه فایل را دست‌نخورده نگه می‌دارد. `mendora_read_file` خواندن `.env*` (به‌جز `*.example`)، فایل‌های کلید (`.pem`، `.key`، `.p12`، `.pfx`، `.jks`) و پوشه‌های نادیده‌گرفته‌شده را رد می‌کند.

### اجرا

```bash
node server/mendora-mcp.mjs                      # شروع سرور MCP روی STDIO
node server/mendora-mcp.mjs --scan .             # اسکن پروژه
node server/mendora-mcp.mjs --diagnose .         # تشخیص
node server/mendora-mcp.mjs --audit .            # ممیزی امنیتی
node server/mendora-mcp.mjs --report . --lang fa # گزارش فارسی
node server/mendora-mcp.mjs --tree . --depth 3   # درخت پروژه
node server/mendora-mcp.mjs --search . mendora_project_tree
node server/mendora-mcp.mjs --brief . --lang fa  # خلاصه بازبینی برای عامل AI
node server/mendora-mcp.mjs --help
npm run check                                    # اجرای همه بررسی‌ها
```

### اتصال به عامل‌های هوش مصنوعی

| شناسه کلاینت | فایل کانفیگ | محدوده | نصب خودکار |
| --- | --- | --- | --- |
| `opencode` | `opencode.json` | پروژه | ✅ `--install` ادغام می‌کند |
| `claude` | `.mcp.json` | پروژه | ✅ |
| `cursor` | `.cursor/mcp.json` | پروژه | ✅ |
| `vscode` | `.vscode/mcp.json` (ساختار `servers`) | پروژه | ✅ |
| `gemini` | `.gemini/settings.json` | پروژه | ✅ |
| `codex` | `~/.codex/config.toml` | سراسری | کپی دستی |
| `windsurf` | `~/.codeium/windsurf/mcp_config.json` | سراسری | کپی دستی |
| `claude-desktop` | `claude_desktop_config.json` | سراسری | کپی دستی |

```bash
node server/mendora-mcp.mjs --clients .                  # دیدن کلاینت‌ها و وضعیت پیکربندی
node server/mendora-mcp.mjs --config opencode . --lang fa # چاپ کانفیگ آماده (بدون نوشتن فایل)
node server/mendora-mcp.mjs --install claude .            # ادغام مندورا در .mcp.json پروژه
node server/mendora-mcp.mjs --install cursor .            # ادغام در .cursor/mcp.json
node server/mendora-mcp.mjs --install vscode .            # ادغام در .vscode/mcp.json
node server/mendora-mcp.mjs --install gemini .            # ادغام در .gemini/settings.json
node server/mendora-mcp.mjs --brief . --lang fa           # خلاصه بازبینی اولویت‌دار برای عامل
```

بعد به عامل خودت بگو: «از Mendora استفاده کن: `mendora_ai_review_brief` را صدا بزن و مشکلات با اولویت بالا را رفع کن.»

### اپ دسکتاپ

```bash
cd desktop
npm install
npm start        # اجرا در حالت توسعه
npm run dist     # ساخت نصب‌کننده‌های سیستم‌عامل فعلی در desktop/release
```

اپ دسکتاپ سرور را همراه خود دارد (`extraResources`)، آن را در `~/.mendora/server/` کپی می‌کند تا کانفیگ‌های ساخته‌شده همیشه معتبر بمانند، و با `ELECTRON_RUN_AS_NODE=1` اجرا می‌کند. امکانات:

- **داشبورد** — اجرای یک‌کلیکی اسکن، تشخیص، ممیزی و گزارش همراه با کارت‌های آماری و لینک‌های سریع.
- **مرورگر پروژه** — کل پروژه داخل اپ: درخت بازشو، فیلتر فایل، پیش‌نمایش کد رنگی فقط‌خواندنی، کپی مسیر/فایل و نمایش در پوشه. فایل‌هایی مثل `.env` در درخت دیده می‌شوند اما پیش‌نمایش‌شان مسدود است.
- **تشخیص و ممیزی امنیتی** — نتایج ساخت‌یافته + دکمهٔ **کپی پرامپت AI**.
- **اتصال به AI** — ۸ کلاینت، پیش‌نمایش کانفیگ، کپی، نصب در پروژه، نشانگر پیکربندی، سوییچ حالت اپ/Node (حالت اپ حتی به Node.js نیاز ندارد) و پنل ساخت خلاصه بازبینی.
- **گزارش** — نمایش مارک‌داون دوزبانه + کپی.
- **پالت دستور** (`Ctrl+K`) و رابط کامل فارسی/انگلیسی با RTL.

نصب‌کننده‌ها در هر تگ `v*` توسط GitHub Actions برای هر سه سیستم‌عامل ساخته و به Releases آپلود می‌شوند:

```bash
git tag v0.2.0
git push origin v0.2.0
```

> نصب‌کننده‌ها امضای تجاری ندارند؛ در ویندوز **More info → Run anyway** و در مک کلیک راست → **Open** را بزنید. برای امضا می‌توانید `CSC_LINK` و `CSC_KEY_PASSWORD` را به‌عنوان Secret مخزن تنظیم کنید.

### سایت

سایت در `website/` است و بیلد نمی‌خواهد. کلید زبان فارسی/انگلیسی با `localStorage` ذخیره می‌شود و تمام متن‌ها از دیکشنری `I18N` در `website/app.js` می‌آیند. هر پوش به `main` که `website/` را تغییر دهد، سایت را به‌صورت خودکار روی GitHub Pages مستقر می‌کند.

## مجوز

MIT © 2026 Parsatech0
