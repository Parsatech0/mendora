/* ============================================================
   Mendora — landing page behaviour
   ============================================================ */
(function () {
  'use strict';

  const REPO = 'Parsatech0/mendora';
  const USER = 'Parsatech0';
  const REPO_URL = 'https://github.com/' + REPO;

  const I18N = {
    fa: {
      'meta.title': 'Mendora — تشخیص و ممیزی پروژه با MCP',
      'meta.desc': 'Mendora — سرور MCP سبک، محلی و دوزبانه برای اسکن پروژه، تشخیص مشکلات، ممیزی امنیتی و گزارش مارک‌داون. نسخه دسکتاپ برای ویندوز، مک و لینوکس.',
      'nav.home': 'خانه',
      'nav.features': 'امکانات',
      'nav.how': 'نحوه کار',
      'nav.tools': 'ابزارها',
      'nav.download': 'دانلود',
      'nav.faq': 'سوالات',
      'nav.star': 'ستاره در گیت‌هاب',
      'theme.toggle': 'تغییر تم روشن/تاریک',
      'hero.eyebrow': 'بومی MCP • کاملاً محلی • دوزبانه EN/FA',
      'hero.title1': 'پروژه‌ات را',
      'hero.sub': 'یک سرور MCP سبک، بدون وابستگی و کاملاً محلی که پروژه‌ات را اسکن می‌کند، خطاهای واقعی را پیدا می‌کند، اسرار را ممیزی می‌کند و گزارش مارک‌داون دوزبانه می‌سازد — بدون اینکه حتی یک فایل پروژه را تغییر دهد.',
      'hero.ctaDownload': 'دانلود اپ دسکتاپ',
      'hero.ctaStar': 'ستاره در گیت‌هاب',
      'hero.starsLabel': 'ستاره',
      'hero.chip1': 'ابزار MCP',
      'hero.chip2': 'وابستگی',
      'hero.chip3': 'محلی و فقط‌خواندنی',
      'hero.chip4': 'خروجی دوزبانه',
      'hero.fc2': 'ممیزی امنیتی',
      'hero.fc3': 'فقط‌خواندنی',
      'stats.tools': 'ابزار MCP',
      'stats.resources': 'منبع و ۲ پرامپت',
      'stats.os': 'سیستم‌عامل با نصب‌کننده',
      'stats.local': 'محلی، بدون ارسال داده',
      'features.eyebrow': 'چرا مندورا؟',
      'features.title1': 'ابزار واقعی، امنیت واقعی —',
      'features.title2': 'نه یک چت‌بات',
      'features.sub': 'سرور MCP مندورا کارهای مشخصی را انجام می‌دهد: می‌خواند، تحلیل می‌کند و گزارش می‌دهد. هیچ چیز الکی «تعمیر شده» اعلام نمی‌شود.',
      'feature1.title': 'بومی MCP',
      'feature1.desc': '۴ ابزار، ۲ منبع و ۲ پرامپت روی STDIO. در OpenCode، Claude Desktop، Cursor و هر کلاینت MCP دیگری کار می‌کند.',
      'feature2.title': 'فقط‌خواندنی و امن',
      'feature2.desc': 'سرور هیچ فایلی از پروژه را تغییر نمی‌دهد. همه مسیرها به فضای کاری محدودند و شواهد اسرار پیش از نمایش پاک‌سازی می‌شوند.',
      'feature3.title': 'بدون هیچ وابستگی',
      'feature3.desc': 'یک فایل Node.js خالص؛ نه npm install، نه بیلد سنگین. کافی است node را اجرا کنید و سرور بالا می‌آید.',
      'feature4.title': 'دوزبانه واقعی EN / FA',
      'feature4.desc': 'گزارش‌ها، پرامپت‌ها، خروجی‌ها و رابط کاربری همگی به انگلیسی و فارسی با پشتیبانی کامل RTL هستند.',
      'feature5.title': 'ممیزی امنیتی',
      'feature5.desc': 'کشف کلیدها و توکن‌های هاردکدشده، فایل‌های env. و کلید، و الگوهای پرخطر مثل eval و new Function — همراه با گزارش پاک‌سازی‌شده.',
      'feature6.title': 'اپ دسکتاپ سه‌سیستم‌عاملی',
      'feature6.desc': 'نصب‌کننده ویندوز (exe.)، مک (dmg.) و لینوکس (AppImage / deb / rpm) که سرور را همراه خود دارد و با یک کلیک اجرا می‌شود.',
      'how.eyebrow': 'نحوه کار',
      'how.title1': 'از پوشه پروژه تا',
      'how.title2': 'گزارش کامل',
      'how.sub': 'چهار قدم ساده — همه‌چیز روی سیستم خودت و از طریق MCP یا اپ دسکتاپ اجرا می‌شود، نه در سرور کسی دیگر.',
      'step1.title': 'پوشه پروژه را بده',
      'step1.desc': 'در اپ دسکتاپ پوشه را انتخاب کن یا در کلاینت MCP متغیر <code>MENDORA_WORKSPACE</code> را تنظیم کن.',
      'step2.title': 'اسکن و تشخیص',
      'step2.desc': 'زبان‌ها، فایل‌ها، خطوط، وضعیت گیت، اسکریپت‌ها، اعتبار <code>package.json</code>، خطاهای نحوی JS و نشانه‌های TODO پیدا می‌شوند.',
      'step3.title': 'ممیزی امنیتی',
      'step3.desc': 'کلیدها و توکن‌های هاردکدشده، فایل‌های <code>.env</code> و کلید، و الگوهای پرخطر مثل <code>eval</code> با شدت مشخص گزارش می‌شوند.',
      'step4.title': 'گزارش دوزبانه',
      'step4.desc': 'گزارش مارک‌داون به فارسی یا انگلیسی در <code>~/.mendora/reports/latest.md</code> ذخیره و در اپ دسکتاپ نمایش داده می‌شود.',
      'code.copy': 'کپی',
      'code.copied': 'کد کپی شد!',
      'code.note': 'مسیر سرور را با مسیر واقعی پوشه Mendora جایگزین کن. همین سرور داخل نصب‌کننده دسکتاپ هم قرار دارد.',
      'tools.eyebrow': 'سطح MCP',
      'tools.title1': 'ابزارهایی که کلاینت تو',
      'tools.title2': 'می‌بیند',
      'tools.sub': 'هر ابزار ورودی ساده‌ای دارد و خروجی ساخت‌یافته JSON برمی‌گرداند. همه آن‌ها فقط‌خواندنی هستند.',
      'tools.thName': 'ابزار',
      'tools.thDesc': 'کار',
      'tools.thAccess': 'دسترسی',
      'tools.readonly': 'فقط‌خواندنی',
      'tools.writesReport': 'فقط گزارش محلی',
      'tool1.desc': 'اسکن پروژه: زبان‌ها، تعداد فایل و خط، وضعیت گیت، مدیر بسته، اسکریپت‌ها و وابستگی‌ها.',
      'tool2.desc': 'اعتبار package.json، نبود README یا gitignore.، خطاهای نحوی فایل‌های JS و نشانه‌های TODO/FIXME.',
      'tool3.desc': 'کشف اسرار هاردکدشده، فایل‌های env. و کلید و الگوهای پرخطر؛ شواهد پاک‌سازی می‌شوند.',
      'tool4.desc': 'اجرای کامل اسکن + تشخیص + ممیزی و ذخیره گزارش مارک‌داون دوزبانه در ~/.mendora/reports.',
      'dl.eyebrow': 'اپ دسکتاپ',
      'dl.title1': 'روی هر سیستمی که هستی،',
      'dl.title2': 'نصبش کن',
      'dl.sub': 'هر سه نسخه سرور MCP را همراه دارند؛ دانلود مستقیم یا از صفحه GitHub Releases.',
      'dl.yourOs': 'سیستم شما',
      'dl.win.desc': 'نصب‌کننده استاندارد ویندوز با ساخت میان‌بر دسکتاپ و منوی استارت، به‌همراه نسخه پرتابل ZIP.',
      'dl.win.btn': 'دانلود برای ویندوز',
      'dl.win.alt': 'ZIP پرتابل: <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-win-x64.zip.part-00" target="_blank" rel="noopener">بخش ۱</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-win-x64.zip.part-01" target="_blank" rel="noopener">بخش ۲</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/README.md" target="_blank" rel="noopener">راهنمای ترکیب</a>',
      'dl.mac.desc': 'نسخه ZIP برای Apple Silicon (arm64) و Intel (x64). برنامه امضای تجاری ندارد؛ بار اول کلیک راست → Open. DMG هم توسط ورک‌فلو Releases ساخته می‌شود.',
      'dl.mac.btn': 'دانلود برای مک (Apple Silicon)',
      'dl.mac.alt': 'Intel: <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-mac-x64.zip" target="_blank" rel="noopener">ZIP (x64)</a> · <a href="https://github.com/Parsatech0/mendora/releases/latest" target="_blank" rel="noopener">صفحه Releases</a>',
      'dl.linux.desc': 'بسته deb. برای اوبونتو/دبیان، بسته rpm. برای فدورا/ردهت و AppImage برای همه توزیع‌ها.',
      'dl.linux.btn': 'دانلود .deb (اوبونتو/دبیان)',
      'dl.linux.alt': 'AppImage: <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-linux-x86_64.AppImage.part-00" target="_blank" rel="noopener">بخش ۱</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-linux-x86_64.AppImage.part-01" target="_blank" rel="noopener">بخش ۲</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-linux-x86_64.rpm" target="_blank" rel="noopener">.rpm</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/README.md" target="_blank" rel="noopener">راهنمای ترکیب</a>',
      'dl.note': 'نصب‌کننده‌ها امضای تجاری ندارند؛ در ویندوز اگر SmartScreen هشدار داد <b>More info → Run anyway</b> و در مک کلیک راست → <b>Open</b> را بزنید. همه فایل‌ها در صفحه <a href="https://github.com/Parsatech0/mendora/releases" target="_blank" rel="noopener">Releases</a> موجودند.',
      'faq.eyebrow': 'سوالات پرتکرار',
      'faq.title1': 'هر چیزی که',
      'faq.title2': 'باید بدانی',
      'faq1.q': 'آیا مندورا فایل‌های پروژه را تغییر می‌دهد؟',
      'faq1.a': 'خیر. نسخه فعلی کاملاً فقط‌خواندنی است: فقط می‌خواند، تحلیل می‌کند و در پوشه ~/.mendora گزارش ذخیره می‌کند. هیچ فایلی در پروژه شما نوشته، حذف یا بازنویسی نمی‌شود.',
      'faq2.q': 'چطور به کلاینت MCP وصلش کنم؟',
      'faq2.a': 'در تنظیمات MCP کلاینت (مثل opencode.json، Claude Desktop یا Cursor) یک سرور local با دستور node و مسیر server/mendora-mcp.mjs اضافه کنید و متغیر MENDORA_WORKSPACE را روی پوشه پروژه بگذارید. نمونه کامل در بخش «نحوه کار» آمده است.',
      'faq3.q': 'آیا داده‌های پروژه‌ام جایی ارسال می‌شود؟',
      'faq3.a': 'نه. سرور کاملاً محلی است و هیچ درخواست شبکه‌ای نمی‌زند. تنها بخش شبکه‌ای، دریافت تعداد ستاره‌های مخزن از API عمومی گیت‌هاب توسط همین سایت است.',
      'faq4.q': 'روی کدام سیستم‌عامل‌ها کار می‌کند؟',
      'faq4.a': 'اپ دسکتاپ برای ویندوز (x64)، مک (Intel و Apple Silicon) و لینوکس (x64) ساخته می‌شود. خود سرور MCP با هر نسخه Node.js 18 به بالا روی هر سیستم‌عاملی اجرا می‌شود.',
      'faq5.q': 'چرا نصب‌کننده‌ها امضا نشده‌اند؟',
      'faq5.a': 'امضای کد به گواهی تجاری Apple Developer ID و گواهی ویندوز نیاز دارد که در این نسخه متن‌باز وجود ندارد. به همین دلیل ممکن است ویندوز یا مک هشدار امنیتی نشان دهند؛ می‌توانید با «Run anyway» یا کلیک راست → Open اجرا کنید یا خودتان از سورس بیلد بگیرید.',
      'faq6.q': 'تفاوتش با یک چت‌بات چیست؟',
      'faq6.a': 'مندورا یک سرور MCP است که ابزارهای مشخص و خروجی ساخت‌یافته JSON دارد؛ هر عدد و یافته از دل فایل‌های واقعی پروژه استخراج می‌شود و قابل بررسی است. چت‌بات نیست و ادعای بی‌مدرک نمی‌کند.',
      'gh.eyebrow': 'متن‌باز روی گیت‌هاب',
      'gh.title1': 'اگر مندورا به کارت آمد،',
      'gh.title2': 'بهش ستاره بده',
      'gh.sub': 'ستاره و دنبال‌کردن به من کمک می‌کند پروژه را بهتر و سریع‌تر توسعه بدهم. کد کامل سایت، سرور و اپ دسکتاپ در مخزن گیت‌هاب است.',
      'gh.star': 'ستاره دادن به مخزن',
      'gh.follow': 'دنبال‌کردن در گیت‌هاب',
      'footer.tag': 'سرور MCP سبک برای تشخیص، ممیزی امنیتی و گزارش پروژه',
      'footer.docs': 'مستندات',
      'footer.releases': 'نسخه‌ها',
      'footer.issues': 'گزارش مشکل',
      'footer.made': 'ساخته‌شده با <span class="heart">♥</span> توسط Parsatech0',
      'toast.copied': 'کپی شد!',
      'toast.copyFail': 'کپی ناموفق بود.',
    },
    en: {
      'meta.title': 'Mendora — MCP project diagnostics & security audit',
      'meta.desc': 'Mendora — a lightweight, local, bilingual MCP server for project scanning, diagnostics, security audit and markdown reports. Desktop apps for Windows, macOS and Linux.',
      'nav.home': 'Home',
      'nav.features': 'Features',
      'nav.how': 'How It Works',
      'nav.tools': 'Tools',
      'nav.download': 'Download',
      'nav.faq': 'FAQ',
      'nav.star': 'Star on GitHub',
      'theme.toggle': 'Toggle light/dark theme',
      'hero.eyebrow': 'MCP-native • Fully local • Bilingual EN/FA',
      'hero.title1': 'Your project,',
      'hero.sub': 'A lightweight, zero-dependency, fully local MCP server that scans your project, finds real issues, audits for secrets and generates a bilingual markdown report — without changing a single file in your project.',
      'hero.ctaDownload': 'Download Desktop App',
      'hero.ctaStar': 'Star on GitHub',
      'hero.starsLabel': 'stars',
      'hero.chip1': 'MCP tools',
      'hero.chip2': 'dependencies',
      'hero.chip3': 'local & read-only',
      'hero.chip4': 'bilingual output',
      'hero.fc2': 'Security audit',
      'hero.fc3': 'Read-only',
      'stats.tools': 'MCP tools',
      'stats.resources': 'resources & 2 prompts',
      'stats.os': 'OS builds with installers',
      'stats.local': 'local, zero data leaves',
      'features.eyebrow': 'Why Mendora?',
      'features.title1': 'Real tools, real safety —',
      'features.title2': 'not a chatbot',
      'features.sub': 'Mendora does specific jobs: it reads, analyzes and reports. Nothing is ever claimed "fixed" without evidence.',
      'feature1.title': 'MCP Native',
      'feature1.desc': '4 tools, 2 resources and 2 prompts over STDIO. Works with OpenCode, Claude Desktop, Cursor and any other MCP client.',
      'feature2.title': 'Read-only & Safe',
      'feature2.desc': 'The server never modifies project files. Every path is confined to the workspace and secret evidence is redacted before display.',
      'feature3.title': 'Zero Dependencies',
      'feature3.desc': 'A single plain Node.js file — no npm install, no heavy build. Just run node and the server is up.',
      'feature4.title': 'Truly Bilingual EN / FA',
      'feature4.desc': 'Reports, prompts, outputs and the UI are all available in English and Persian with full RTL support.',
      'feature5.title': 'Security Audit',
      'feature5.desc': 'Detects hardcoded keys and tokens, .env and key files, and risky patterns like eval and new Function — with redacted evidence.',
      'feature6.title': '3-OS Desktop App',
      'feature6.desc': 'Installers for Windows (.exe), macOS (.dmg) and Linux (AppImage / deb / rpm) that bundle the server and run in one click.',
      'how.eyebrow': 'How it works',
      'how.title1': 'From your project folder to a',
      'how.title2': 'full report',
      'how.sub': 'Four simple steps — everything runs on your own machine via MCP or the desktop app, never on someone else’s server.',
      'step1.title': 'Pick your project folder',
      'step1.desc': 'Choose the folder in the desktop app, or set <code>MENDORA_WORKSPACE</code> in your MCP client config.',
      'step2.title': 'Scan & diagnose',
      'step2.desc': 'Detect languages, files, lines, git state, scripts, <code>package.json</code> validity, JS syntax errors and TODO markers.',
      'step3.title': 'Security audit',
      'step3.desc': 'Flag hardcoded keys and tokens, <code>.env</code> and key files, and risky patterns such as <code>eval</code> with severities.',
      'step4.title': 'Bilingual report',
      'step4.desc': 'The markdown report is written to <code>~/.mendora/reports/latest.md</code> in English or Persian and shown in the desktop app.',
      'code.copy': 'Copy',
      'code.copied': 'Copied!',
      'code.note': 'Replace the server path with the real path to your Mendora folder. The same server is bundled inside the desktop installer.',
      'tools.eyebrow': 'MCP surface',
      'tools.title1': 'The tools your client',
      'tools.title2': 'will see',
      'tools.sub': 'Each tool takes a simple input and returns structured JSON. All of them are read-only.',
      'tools.thName': 'Tool',
      'tools.thDesc': 'What it does',
      'tools.thAccess': 'Access',
      'tools.readonly': 'Read-only',
      'tools.writesReport': 'Local report only',
      'tool1.desc': 'Scan the project: languages, file and line counts, git state, package manager, scripts and dependencies.',
      'tool2.desc': 'package.json validity, missing README/.gitignore, JS syntax errors and TODO/FIXME markers.',
      'tool3.desc': 'Detect hardcoded secrets, .env/key files and risky patterns; evidence is redacted.',
      'tool4.desc': 'Run scan + diagnostics + audit and save a bilingual markdown report to ~/.mendora/reports.',
      'dl.eyebrow': 'Desktop app',
      'dl.title1': 'Whatever OS you are on,',
      'dl.title2': 'install it',
      'dl.sub': 'All three builds bundle the MCP server — download directly or from GitHub Releases.',
      'dl.yourOs': 'Your OS',
      'dl.win.desc': 'Standard Windows installer with desktop and Start Menu shortcuts, plus a portable ZIP build.',
      'dl.win.btn': 'Download for Windows',
      'dl.win.alt': 'Portable ZIP: <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-win-x64.zip.part-00" target="_blank" rel="noopener">Part 1</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-win-x64.zip.part-01" target="_blank" rel="noopener">Part 2</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/README.md" target="_blank" rel="noopener">join guide</a>',
      'dl.mac.desc': 'ZIP builds for Apple Silicon (arm64) and Intel (x64). The app is unsigned: right-click → Open on first launch. A DMG is also produced by the Releases workflow.',
      'dl.mac.btn': 'Download for macOS (Apple Silicon)',
      'dl.mac.alt': 'Intel: <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-mac-x64.zip" target="_blank" rel="noopener">ZIP (x64)</a> · <a href="https://github.com/Parsatech0/mendora/releases/latest" target="_blank" rel="noopener">Releases page</a>',
      'dl.linux.desc': '.deb for Ubuntu/Debian, .rpm for Fedora/RHEL and AppImage for every distribution.',
      'dl.linux.btn': 'Download .deb (Ubuntu/Debian)',
      'dl.linux.alt': 'AppImage: <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-linux-x86_64.AppImage.part-00" target="_blank" rel="noopener">Part 1</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-linux-x86_64.AppImage.part-01" target="_blank" rel="noopener">Part 2</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/Mendora-0.1.0-linux-x86_64.rpm" target="_blank" rel="noopener">.rpm</a> · <a href="https://github.com/Parsatech0/mendora/raw/downloads/README.md" target="_blank" rel="noopener">join guide</a>',
      'dl.note': 'Installers are not commercially signed; on Windows if SmartScreen warns, choose <b>More info → Run anyway</b>, and on macOS right-click → <b>Open</b>. All files are on the <a href="https://github.com/Parsatech0/mendora/releases" target="_blank" rel="noopener">Releases</a> page.',
      'faq.eyebrow': 'FAQ',
      'faq.title1': 'Everything you',
      'faq.title2': 'need to know',
      'faq1.q': 'Does Mendora modify my project files?',
      'faq1.a': 'No. The current version is strictly read-only: it only reads, analyzes and writes a report under ~/.mendora. Nothing in your project is written, deleted or rewritten.',
      'faq2.q': 'How do I connect it to an MCP client?',
      'faq2.a': 'Add a local server to your client\'s MCP config (opencode.json, Claude Desktop, Cursor…) using the node command and the path to server/mendora-mcp.mjs, and set MENDORA_WORKSPACE to your project folder. A full example is in the How It Works section.',
      'faq3.q': 'Does my project data leave my machine?',
      'faq3.a': 'No. The server is fully local and makes no network requests. The only network call on this site is fetching the repository star count from GitHub’s public API.',
      'faq4.q': 'Which operating systems are supported?',
      'faq4.a': 'Desktop apps are built for Windows (x64), macOS (Intel and Apple Silicon) and Linux (x64). The MCP server itself runs anywhere Node.js 18+ is installed.',
      'faq5.q': 'Why are the installers unsigned?',
      'faq5.a': 'Code signing requires a commercial Apple Developer ID and a Windows certificate, which this open-source release does not have. Windows or macOS may show a warning; use "Run anyway" or right-click → Open, or build from source yourself.',
      'faq6.q': 'How is this different from a chatbot?',
      'faq6.a': 'Mendora is an MCP server with well-defined tools and structured JSON output. Every number and finding is extracted from real files and can be verified. It is not a chatbot and never makes unproven claims.',
      'gh.eyebrow': 'Open source on GitHub',
      'gh.title1': 'If Mendora helped you,',
      'gh.title2': 'give it a star',
      'gh.sub': 'Stars and follows help me improve and ship faster. The full source of the site, server and desktop app lives on GitHub.',
      'gh.star': 'Star the repository',
      'gh.follow': 'Follow @Parsatech0',
      'footer.tag': 'A lightweight MCP server for project diagnostics, security audit and reports',
      'footer.docs': 'Docs',
      'footer.releases': 'Releases',
      'footer.issues': 'Report an issue',
      'footer.made': 'Built with <span class="heart">♥</span> by Parsatech0',
      'toast.copied': 'Copied!',
      'toast.copyFail': 'Copy failed.',
    },
  };

  const TYPED = {
    fa: ['تشخیص بده', 'ممیزی کن', 'گزارش بگیر'],
    en: ['diagnose', 'audit', 'report'],
  };

  const TERM = {
    fa: [
      '<span class="t-prompt">$</span> <span class="t-cmd">node server/mendora-mcp.mjs --report . --lang fa</span>',
      '<span class="t-dim">[mendora] MCP server v0.1.0 ready over STDIO</span>',
      '<span dir="rtl" style="display:inline-block"><span class="t-key">← اسکن پروژه</span> — فایل‌ها: 184 · خطوط: 21,904</span>',
      '<span dir="rtl" style="display:inline-block"><span class="t-key">← تشخیص</span> — مشکلات: 3 <span class="t-warn">(1 بالا)</span> · خطای نحوی: 1</span>',
      '<span dir="rtl" style="display:inline-block"><span class="t-key">← ممیزی امنیتی</span> — یافته‌ها: 2 <span class="t-err">(1 بالا)</span> · اسرار پاک‌سازی شد</span>',
      '<span dir="rtl" style="display:inline-block"><span class="t-ok">✓ گزارش ذخیره شد</span> — ~/.mendora/reports/latest.md</span>',
    ],
    en: [
      '<span class="t-prompt">$</span> <span class="t-cmd">node server/mendora-mcp.mjs --report . --lang en</span>',
      '<span class="t-dim">[mendora] MCP server v0.1.0 ready over STDIO</span>',
      '<span class="t-key">→ scan_project</span>         files: 184 · lines: 21,904',
      '<span class="t-key">→ collect_diagnostics</span>  issues: 3 <span class="t-warn">(1 high)</span> · syntax errors: 1',
      '<span class="t-key">→ security_audit</span>       findings: 2 <span class="t-err">(1 high)</span> · secrets redacted',
      '<span class="t-ok">✓ report saved</span>         ~/.mendora/reports/latest.md',
    ],
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const t = (key) => (hasOwn(I18N[state.lang], key) ? I18N[state.lang][key] : (hasOwn(I18N.en, key) ? I18N.en[key] : key));

  const state = {
    lang: 'fa',
    theme: 'dark',
    typedTimer: null,
    typedGeneration: 0,
    termGeneration: 0,
    countersDone: false,
  };

  // -------------------------------------------------------------------------
  // Toast
  // -------------------------------------------------------------------------
  let toastTimer = null;
  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // -------------------------------------------------------------------------
  // Language
  // -------------------------------------------------------------------------
  function applyLang(lang, initial) {
    state.lang = lang === 'en' ? 'en' : 'fa';
    const isFa = state.lang === 'fa';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = isFa ? 'rtl' : 'ltr';
    $$('#langSwitch button').forEach((b) => b.classList.toggle('active', b.dataset.lang === state.lang));
    document.title = t('meta.title');
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('meta.desc'));

    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = t(key);
    });
    $$('[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    $$('[data-i18n-title]').forEach((el) => {
      const val = t(el.dataset.i18nTitle);
      el.setAttribute('title', val);
      el.setAttribute('aria-label', val);
    });

    restartTyped();
    restartTerminal();
    refreshCounters();
    recalcFaq();
    if (!initial) {
      try { localStorage.setItem('mendora-lang', state.lang); } catch (e) { /* ignore */ }
    }
  }

  // -------------------------------------------------------------------------
  // Typewriter hero
  // -------------------------------------------------------------------------
  function restartTyped() {
    const el = $('#typed');
    if (!el) return;
    const phrases = TYPED[state.lang];
    const gen = ++state.typedGeneration;
    if (state.typedTimer) clearTimeout(state.typedTimer);
    let pi = 0;
    let ci = 0;
    let deleting = false;

    function tick() {
      if (gen !== state.typedGeneration) return;
      const phrase = Array.from(phrases[pi]);
      if (!deleting) {
        ci++;
        el.textContent = phrase.slice(0, ci).join('');
        if (ci >= phrase.length) {
          deleting = true;
          state.typedTimer = setTimeout(tick, 1600);
          return;
        }
        state.typedTimer = setTimeout(tick, 85);
      } else {
        ci--;
        el.textContent = phrase.slice(0, Math.max(0, ci)).join('');
        if (ci <= 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
          state.typedTimer = setTimeout(tick, 280);
          return;
        }
        state.typedTimer = setTimeout(tick, 40);
      }
    }
    el.textContent = '';
    state.typedTimer = setTimeout(tick, 450);
  }

  // -------------------------------------------------------------------------
  // Terminal demo
  // -------------------------------------------------------------------------
  let terminalStarted = false;
  function restartTerminal() {
    const body = $('#termBody');
    if (!body) return;
    const gen = ++state.termGeneration;
    body.innerHTML = '';
    const lines = TERM[state.lang];
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      body.innerHTML = lines.map((l) => `<div class="term-line">${l}</div>`).join('') + '<div class="term-line"><span class="t-prompt">$</span> <span class="term-caret"></span></div>';
      return;
    }
    let i = 0;
    const timings = [300, 420, 520, 480, 460, 520];
    function next() {
      if (gen !== state.termGeneration) return;
      if (i >= lines.length) {
        const caret = document.createElement('div');
        caret.className = 'term-line';
        caret.innerHTML = '<span class="t-prompt">$</span> <span class="term-caret"></span>';
        body.appendChild(caret);
        return;
      }
      const div = document.createElement('div');
      div.className = 'term-line';
      div.innerHTML = lines[i];
      body.appendChild(div);
      i++;
      state.typedTimerTerm = setTimeout(next, timings[i] || 480);
    }
    next();
  }

  // -------------------------------------------------------------------------
  // Theme
  // -------------------------------------------------------------------------
  function applyTheme(theme, persist) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#F2F7F5' : '#050d12');
    if (persist) {
      try { localStorage.setItem('mendora-theme', state.theme); } catch (e) { /* ignore */ }
    }
  }

  // -------------------------------------------------------------------------
  // Counters
  // -------------------------------------------------------------------------
  function formatNumber(n) {
    if (state.lang === 'fa') {
      try { return Number(n).toLocaleString('fa-IR', { useGrouping: false }); } catch (e) { /* fall through */ }
    }
    return String(n);
  }
  function refreshCounters() {
    $$('.stat-num [data-count], .stat-num[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      if (el.dataset.animated === '1') el.textContent = formatNumber(target);
    });
  }
  function animateCounters() {
    if (state.countersDone) return;
    state.countersDone = true;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      el.dataset.animated = '1';
      if (reduce) {
        el.textContent = formatNumber(target);
        return;
      }
      const start = performance.now();
      const dur = 1400;
      function frame(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = formatNumber(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = formatNumber(target);
      }
      requestAnimationFrame(frame);
    });
  }

  // -------------------------------------------------------------------------
  // Nav / header / scroll
  // -------------------------------------------------------------------------
  function initScroll() {
    const header = $('#siteHeader');
    const progress = $('#scrollProgress');
    const toTop = $('#toTop');
    const sections = $$('main section[id], section[id]');
    const navLinks = $$('#nav a');

    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progress) progress.style.width = Math.min(100, (y / max) * 100) + '%';
      if (header) header.classList.toggle('scrolled', y > 24);
      if (toTop) toTop.classList.toggle('show', y > 640);

      let current = '';
      const probe = y + window.innerHeight * 0.32;
      for (const sec of sections) {
        if (sec.offsetTop <= probe) current = sec.id;
      }
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  // -------------------------------------------------------------------------
  // Reveal on scroll
  // -------------------------------------------------------------------------
  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));

    const stats = $('.stats-grid');
    if (stats) {
      const io2 = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            io2.disconnect();
          }
        });
      }, { threshold: 0.35 });
      io2.observe(stats);
    }
  }

  // -------------------------------------------------------------------------
  // Tilt + spotlight cards
  // -------------------------------------------------------------------------
  function initTilt() {
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
    $$('.tilt').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        card.style.setProperty('--ry', ((px - 0.5) * 8).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  // -------------------------------------------------------------------------
  // Magnetic buttons + ripple
  // -------------------------------------------------------------------------
  function initButtons() {
    if (!(window.matchMedia && window.matchMedia('(hover: none)').matches)) {
      $$('.magnetic').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.14;
          const y = (e.clientY - r.top - r.height / 2) * 0.22;
          btn.style.transform = `translate(${x.toFixed(1)}px, ${(y - 2).toFixed(1)}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
      });
    }

    $$('.btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const r = btn.getBoundingClientRect();
        const size = Math.max(r.width, r.height);
        const span = document.createElement('span');
        span.className = 'ripple';
        span.style.width = span.style.height = size + 'px';
        span.style.left = (e.clientX - r.left - size / 2) + 'px';
        span.style.top = (e.clientY - r.top - size / 2) + 'px';
        span.style.position = 'absolute';
        btn.appendChild(span);
        setTimeout(() => span.remove(), 700);
      });
    });
  }

  // -------------------------------------------------------------------------
  // Spark burst on star buttons
  // -------------------------------------------------------------------------
  function initSparkBurst() {
    $$('#ghStarBtn, #heroStarBtn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        for (let i = 0; i < 10; i++) {
          const spark = document.createElement('span');
          spark.className = 'gh-spark';
          const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
          const dist = 46 + Math.random() * 40;
          spark.style.left = (e.clientX) + 'px';
          spark.style.top = (e.clientY) + 'px';
          spark.style.position = 'fixed';
          spark.style.zIndex = '400';
          spark.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
          spark.style.setProperty('--dy', (Math.sin(angle) * dist).toFixed(1) + 'px');
          spark.style.background = i % 2 ? '#F4B740' : '#2DD4BF';
          document.body.appendChild(spark);
          setTimeout(() => spark.remove(), 850);
        }
      });
    });
  }

  // -------------------------------------------------------------------------
  // Cursor glow
  // -------------------------------------------------------------------------
  function initCursor() {
    const glow = $('#cursorGlow');
    if (!glow) return;
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
    let raf = null;
    let mx = 0;
    let my = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      document.body.classList.add('has-cursor');
      if (raf) return;
      raf = requestAnimationFrame(() => {
        glow.style.left = mx + 'px';
        glow.style.top = my + 'px';
        raf = null;
      });
    });
  }

  // -------------------------------------------------------------------------
  // Particles canvas (hero)
  // -------------------------------------------------------------------------
  function initParticles() {
    const canvas = $('#sparkCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let particles = [];
    const colors = ['rgba(45,212,191,', 'rgba(244,183,64,', 'rgba(13,138,114,'];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(22, Math.min(58, Math.round((w * h) / 26000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        a: 0.25 + Math.random() * 0.5,
        c: colors[Math.floor(Math.random() * colors.length)],
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          if (p.y > h + 10) p.y = -10;
        }
        const twinkle = 0.72 + 0.28 * Math.sin((time || 0) / 900 + p.phase);
        ctx.beginPath();
        ctx.fillStyle = p.c + (p.a * twinkle).toFixed(3) + ')';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) requestAnimationFrame(draw);
    }

    resize();
    draw(0);
    window.addEventListener('resize', () => { resize(); if (reduce) draw(0); });
  }

  // -------------------------------------------------------------------------
  // Code tabs + copy
  // -------------------------------------------------------------------------
  function initCode() {
    $$('.code-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('.code-tab').forEach((x) => x.classList.remove('active'));
        $$('.code-pane').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        const pane = document.getElementById(tab.dataset.pane);
        if (pane) pane.classList.add('active');
      });
    });

    const copyBtn = $('#copyCodeBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const pane = $('.code-pane.active');
        if (!pane) return;
        const text = pane.textContent.trim();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
          } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          toast(t('toast.copied'));
        } catch (e) {
          toast(t('toast.copyFail'));
        }
      });
    }
  }

  // -------------------------------------------------------------------------
  // FAQ accordion
  // -------------------------------------------------------------------------
  function setFaqOpen(item, open) {
    const ans = $('.faq-a', item);
    if (!ans) return;
    item.classList.toggle('open', open);
    ans.style.maxHeight = open ? ans.scrollHeight + 'px' : '0px';
  }
  function recalcFaq() {
    $$('.faq-item.open').forEach((item) => {
      const ans = $('.faq-a', item);
      if (ans) {
        ans.style.maxHeight = 'none';
        const h = ans.scrollHeight;
        ans.style.maxHeight = h + 'px';
      }
    });
  }
  function initFaq() {
    $$('.faq-item').forEach((item) => {
      const btn = $('.faq-q', item);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        $$('.faq-item.open').forEach((other) => { if (other !== item) setFaqOpen(other, false); });
        setFaqOpen(item, !isOpen);
      });
    });
    window.addEventListener('resize', recalcFaq);
  }

  // -------------------------------------------------------------------------
  // Download OS detection
  // -------------------------------------------------------------------------
  function initOsDetect() {
    const ua = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '').toLowerCase();
    let os = '';
    if (ua.includes('win')) os = 'win';
    else if (ua.includes('mac') || ua.includes('iphone') || ua.includes('ipad')) os = 'mac';
    else if (ua.includes('linux') || ua.includes('x11')) os = 'linux';
    if (!os) return;
    const card = $(`.os-card[data-os="${os}"]`);
    if (!card) return;
    card.classList.add('detected');
    const badge = $('.os-badge', card);
    if (badge) badge.hidden = false;
  }

  // -------------------------------------------------------------------------
  // Nav mobile
  // -------------------------------------------------------------------------
  function initMenu() {
    const menuBtn = $('#menuBtn');
    const nav = $('#nav');
    if (!menuBtn || !nav) return;
    function close() {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== menuBtn) close();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  // -------------------------------------------------------------------------
  // Marquee duplicate for seamless loop
  // -------------------------------------------------------------------------
  function initMarquee() {
    const marquee = $('#marquee');
    if (!marquee) return;
    const group = $('.marquee-group', marquee);
    if (group) {
      const clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      marquee.appendChild(clone);
    }
  }

  // -------------------------------------------------------------------------
  // GitHub stars
  // -------------------------------------------------------------------------
  function initStars() {
    const count = $('#starCount');
    const count2 = $('#starCount2');
    const badge = $('#starsBadge');
    const badge2 = $('#starsBadge2');
    if (!count) return;
    fetch('https://api.github.com/repos/' + REPO, { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('GitHub API ' + r.status))))
      .then((data) => {
        const n = Number(data.stargazers_count || 0);
        const formatted = n.toLocaleString(state.lang === 'fa' ? 'fa-IR' : 'en-US');
        count.textContent = formatted;
        if (count2) count2.textContent = formatted;
        if (badge) badge.hidden = false;
        if (badge2) badge2.hidden = false;
      })
      .catch(() => { /* offline or rate-limited: hide silently */ });
  }

  // -------------------------------------------------------------------------
  // Preloader
  // -------------------------------------------------------------------------
  function initPreloader() {
    const pl = $('#preloader');
    if (!pl) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hidden = false;
    function hide() {
      if (hidden) return;
      hidden = true;
      pl.classList.add('done');
      setTimeout(() => { pl.style.display = 'none'; }, 700);
    }
    if (reduce) { hide(); return; }
    window.addEventListener('load', () => setTimeout(hide, 520));
    setTimeout(hide, 2400);
    terminalStarted = true;
  }

  // -------------------------------------------------------------------------
  // Init
  // -------------------------------------------------------------------------
  function init() {
    let savedLang = 'fa';
    let savedTheme = 'dark';
    try {
      const l = localStorage.getItem('mendora-lang');
      if (l === 'en' || l === 'fa') savedLang = l;
      const th = localStorage.getItem('mendora-theme');
      if (th === 'light' || th === 'dark') savedTheme = th;
    } catch (e) { /* ignore */ }

    applyTheme(savedTheme, false);

    $('#themeToggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
    });
    $$('#langSwitch button').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.lang !== state.lang) applyLang(btn.dataset.lang, false);
      });
    });

    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    applyLang(savedLang, true);
    initScroll();
    initReveal();
    initTilt();
    initButtons();
    initSparkBurst();
    initCursor();
    initParticles();
    initCode();
    initFaq();
    initOsDetect();
    initMenu();
    initMarquee();
    initStars();
    initPreloader();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
