'use strict';

const I18N = {
  en: {
    'app.tagline': 'MCP Diagnostics',
    'nav.dashboard': 'Dashboard',
    'nav.project': 'Project Explorer',
    'nav.scan': 'Project Scan',
    'nav.diagnostics': 'Diagnostics',
    'nav.security': 'Security Audit',
    'nav.ai': 'AI Agents',
    'nav.report': 'Report',
    'status.starting': 'Starting…',
    'status.ready': 'MCP server ready',
    'status.offline': 'MCP server offline',
    'workspace.label': 'Workspace folder',
    'workspace.browse': 'Browse…',
    'workspace.apply': 'Open',
    'workspace.refresh': 'Re-run current',
    'palette.open': 'Commands',
    'palette.placeholder': 'Type a command…',
    'palette.nav': 'Navigate',
    'palette.run': 'Run',
    'palette.close': 'Close',
    'palette.empty': 'No matching commands',
    'palette.hintView': 'Go to',
    'palette.hintAction': 'Action',
    'palette.browse': 'Open another folder…',
    'palette.lang': 'Switch language (EN / FA)',
    'dash.eyebrow': 'Local • Read-only • Bilingual',
    'dash.heroTitle': 'Your project, diagnosed in seconds.',
    'dash.heroSub': 'Pick a folder, then run any of the MCP tools below. Nothing in your project is modified — Mendora only reads and reports.',
    'card.scan.title': 'Project Scan',
    'card.scan.desc': 'Languages, file and line counts, git state, package manager, scripts and dependencies.',
    'card.diag.title': 'Diagnostics',
    'card.diag.desc': 'package.json validity, missing README/.gitignore, JS syntax errors and TODO markers.',
    'card.security.title': 'Security Audit',
    'card.security.desc': 'Hardcoded secrets, .env/key files and risky code patterns. Evidence is always redacted.',
    'card.report.title': 'Report',
    'card.report.desc': 'Runs everything and saves a bilingual markdown report to ~/.mendora/reports.',
    'card.project.title': 'Project Explorer',
    'card.project.desc': 'Browse the entire project tree and preview any source file inside the app.',
    'card.ai.title': 'Connect AI Agents',
    'card.ai.desc': 'Copy MCP configs for OpenCode, Claude Code, Cursor and more, or hand the issue list to your agent.',
    'action.run': 'Run',
    'action.runScan': 'Run scan',
    'action.runDiag': 'Run diagnostics',
    'action.runAudit': 'Run audit',
    'action.runReport': 'Generate report',
    'action.running': 'Running…',
    'action.openExplorer': 'Open explorer',
    'action.openAi': 'Open AI agents',
    'action.copyAiPrompt': 'Copy AI prompt',
    'action.copyBrief': 'Copy AI review brief',
    'action.aiBrief': 'Generate review brief',
    'action.generating': 'Building brief…',
    'stats.files': 'Files',
    'stats.lines': 'Lines',
    'stats.issues': 'Diagnostic issues',
    'stats.findings': 'Security findings',
    'out.empty': 'No result yet. Run the tool to see output here.',
    'out.copy': 'Copy markdown',
    'out.copied': 'Report copied to clipboard.',
    'toast.workspaceChanged': 'Workspace updated.',
    'toast.done': 'Done.',
    'toast.error': 'Error: ',
    'toast.noReport': 'Generate a report first.',
    'scan.root': 'Root',
    'scan.name': 'Project',
    'scan.git': 'Git repository',
    'scan.pm': 'Package manager',
    'scan.pkg': 'Package',
    'scan.yes': 'Yes',
    'scan.no': 'No',
    'scan.unknown': 'Unknown',
    'scan.languages': 'Languages',
    'scan.scripts': 'Scripts',
    'scan.entry': 'Top-level entries',
    'scan.none': 'None',
    'scan.truncated': 'Scan stopped at the file limit — results may be partial.',
    'diag.issues': 'Issues',
    'diag.high': 'High',
    'diag.medium': 'Medium',
    'diag.low': 'Low',
    'diag.info': 'Info',
    'diag.clean': 'No issues found. Your project looks clean.',
    'diag.todos': 'TODO markers',
    'diag.scanned': 'JS files syntax-checked',
    'sec.findings': 'Findings',
    'sec.high': 'High',
    'sec.medium': 'Medium',
    'sec.low': 'Low',
    'sec.clean': 'No security findings. Nothing suspicious was detected.',
    'sec.scanned': 'Files scanned',
    'sec.line': 'line',
    'report.saved': 'Saved to',
    'report.hint': 'Markdown report. Click "Copy markdown" to copy it.',
    'project.sub': 'The whole project inside the app — browse the tree and preview files. Read-only.',
    'project.reload': 'Reload tree',
    'project.loading': 'Loading project tree…',
    'project.empty': 'This folder has no readable files yet.',
    'project.emptyFolder': 'Empty folder',
    'project.noMatch': 'No files match your filter.',
    'project.filter': 'Filter files…',
    'project.files': 'Files',
    'project.dirs': 'Folders',
    'project.size': 'Size',
    'project.truncated': 'Tree truncated — showing the first entries.',
    'project.depthLimited': 'Folder nesting goes deeper than the tree limit.',
    'project.loadFailed': 'Could not load project tree: ',
    'file.none': 'No file selected',
    'file.empty': 'Select a file from the tree to preview it.',
    'file.loading': 'Loading file…',
    'file.copyPath': 'Copy path',
    'file.reveal': 'Reveal',
    'file.copyContent': 'Copy file',
    'file.copied': 'Copied to clipboard.',
    'file.lines': 'lines',
    'file.truncated': 'Showing the first part of a large file.',
    'file.binary': 'Binary file — preview is not available.',
    'file.blocked': 'This file cannot be previewed.',
    'file.moreLines': 'more lines not shown',
    'ai.sub': 'Mendora is an MCP server. Point OpenCode, Claude Code, Cursor or any MCP client at it and your agent can list issues, inspect files and fix them.',
    'ai.reload': 'Reload configs',
    'ai.loading': 'Loading client configs…',
    'ai.loadFailed': 'Could not load client configs: ',
    'ai.mode.label': 'Command used in configs',
    'ai.mode.app': 'Mendora app (no Node.js needed)',
    'ai.mode.node': 'Node.js',
    'ai.mode.appNote': 'Runs the bundled server with your installed Mendora app using ELECTRON_RUN_AS_NODE=1.',
    'ai.mode.nodeNote': 'Runs ~/.mendora/server/mendora-mcp.mjs with the node command on your PATH.',
    'ai.scope.project': 'Project config',
    'ai.scope.global': 'Global config — copy manually',
    'ai.configured': 'Configured',
    'ai.notConfigured': 'Not configured',
    'ai.pick': 'Select a client to see its config.',
    'ai.copyConfig': 'Copy config',
    'ai.copiedConfig': 'Config copied to clipboard.',
    'ai.installBtn': 'Install into project',
    'ai.updateBtn': 'Update entry',
    'ai.installing': 'Installing…',
    'ai.installed': 'Mendora added to {file}.',
    'ai.updated': 'Mendora entry updated in {file}.',
    'ai.installFailed': 'Install failed: ',
    'ai.docs': 'Open docs',
    'ai.serverPath': 'Server script',
    'ai.projectNote': 'Mendora can merge this entry into {file} inside your workspace. Existing settings are kept.',
    'ai.manualNote': 'This client reads a global config file, so Mendora will not write it. Copy the snippet and paste it into the file shown above.',
    'ai.brief.title': 'Hand the issues to your AI agent',
    'ai.brief.sub': 'Runs diagnostics and the security audit, then builds a prioritized, ready-to-paste review brief in your language.',
    'ai.brief.empty': 'No brief yet. Click "Generate review brief".',
    'ai.brief.generated': 'Review brief ready.',
    'ai.brief.copy': 'Copy brief',
    'ai.brief.copied': 'Review brief copied to clipboard.',
    'ai.prompt.copied': 'AI prompt copied to clipboard.',
  },
  fa: {
    'app.tagline': 'تشخیص با MCP',
    'nav.dashboard': 'داشبورد',
    'nav.project': 'مرورگر پروژه',
    'nav.scan': 'اسکن پروژه',
    'nav.diagnostics': 'تشخیص',
    'nav.security': 'ممیزی امنیتی',
    'nav.ai': 'اتصال به AI',
    'nav.report': 'گزارش',
    'status.starting': 'در حال راه‌اندازی…',
    'status.ready': 'سرور MCP آماده است',
    'status.offline': 'سرور MCP قطع است',
    'workspace.label': 'پوشه پروژه',
    'workspace.browse': 'انتخاب…',
    'workspace.apply': 'باز کن',
    'workspace.refresh': 'اجرای مجدد',
    'palette.open': 'دستورها',
    'palette.placeholder': 'یک دستور تایپ کن…',
    'palette.nav': 'جابه‌جایی',
    'palette.run': 'اجرا',
    'palette.close': 'بستن',
    'palette.empty': 'دستوری پیدا نشد',
    'palette.hintView': 'رفتن به',
    'palette.hintAction': 'عملیات',
    'palette.browse': 'باز کردن پوشه دیگر…',
    'palette.lang': 'تغییر زبان (EN / FA)',
    'dash.eyebrow': 'محلی • فقط‌خواندنی • دوزبانه',
    'dash.heroTitle': 'پروژه‌ات را در چند ثانیه تشخیص بده.',
    'dash.heroSub': 'یک پوشه انتخاب کن و یکی از ابزارهای MCP زیر را اجرا کن. هیچ فایلی تغییر نمی‌کند — مندورا فقط می‌خواند و گزارش می‌دهد.',
    'card.scan.title': 'اسکن پروژه',
    'card.scan.desc': 'زبان‌ها، تعداد فایل و خط، وضعیت گیت، مدیر بسته، اسکریپت‌ها و وابستگی‌ها.',
    'card.diag.title': 'تشخیص',
    'card.diag.desc': 'اعتبار package.json، نبود README و gitignore.، خطاهای نحوی JS و نشانه‌های TODO.',
    'card.security.title': 'ممیزی امنیتی',
    'card.security.desc': 'اسرار هاردکدشده، فایل‌های env. و کلید و الگوهای کدنویسی پرخطر. شواهد همیشه پاک‌سازی می‌شوند.',
    'card.report.title': 'گزارش',
    'card.report.desc': 'همه‌چیز را اجرا و یک گزارش مارک‌داون دوزبانه در ~/.mendora/reports ذخیره می‌کند.',
    'card.project.title': 'مرورگر پروژه',
    'card.project.desc': 'کل درخت پروژه را ببین و هر فایل سورس را داخل اپ پیش‌نمایش بگیر.',
    'card.ai.title': 'اتصال به عامل‌های هوش مصنوعی',
    'card.ai.desc': 'کانفیگ MCP را برای OpenCode، Claude Code، Cursor و بقیه کپی کن یا فهرست مشکلات را به عامل هوش مصنوعی بده.',
    'action.run': 'اجرا',
    'action.runScan': 'اجرای اسکن',
    'action.runDiag': 'اجرای تشخیص',
    'action.runAudit': 'اجرای ممیزی',
    'action.runReport': 'ساخت گزارش',
    'action.running': 'در حال اجرا…',
    'action.openExplorer': 'باز کردن مرورگر',
    'action.openAi': 'باز کردن اتصال AI',
    'action.copyAiPrompt': 'کپی پرامپت AI',
    'action.copyBrief': 'کپی خلاصه بازبینی AI',
    'action.aiBrief': 'ساخت خلاصه بازبینی',
    'action.generating': 'در حال ساخت خلاصه…',
    'stats.files': 'فایل‌ها',
    'stats.lines': 'خطوط',
    'stats.issues': 'مشکلات تشخیصی',
    'stats.findings': 'یافته‌های امنیتی',
    'out.empty': 'هنوز نتیجه‌ای نیست. ابزار را اجرا کن تا خروجی اینجا نمایش داده شود.',
    'out.copy': 'کپی مارک‌داون',
    'out.copied': 'گزارش در کلیپ‌بورد کپی شد.',
    'toast.workspaceChanged': 'پوشه پروژه تغییر کرد.',
    'toast.done': 'انجام شد.',
    'toast.error': 'خطا: ',
    'toast.noReport': 'ابتدا یک گزارش بساز.',
    'scan.root': 'مسیر',
    'scan.name': 'پروژه',
    'scan.git': 'مخزن گیت',
    'scan.pm': 'مدیر بسته',
    'scan.pkg': 'پکیج',
    'scan.yes': 'بله',
    'scan.no': 'خیر',
    'scan.unknown': 'نامشخص',
    'scan.languages': 'زبان‌ها',
    'scan.scripts': 'اسکریپت‌ها',
    'scan.entry': 'موارد سطح بالا',
    'scan.none': 'هیچ',
    'scan.truncated': 'اسکن در سقف تعداد فایل متوقف شد — ممکن است نتایج ناقص باشد.',
    'diag.issues': 'مشکلات',
    'diag.high': 'بالا',
    'diag.medium': 'متوسط',
    'diag.low': 'کم',
    'diag.info': 'اطلاع',
    'diag.clean': 'هیچ مشکلی یافت نشد. پروژه تمیز به نظر می‌رسد.',
    'diag.todos': 'نشانه‌های TODO',
    'diag.scanned': 'فایل‌های JS بررسی نحوی شد',
    'sec.findings': 'یافته‌ها',
    'sec.high': 'بالا',
    'sec.medium': 'متوسط',
    'sec.low': 'کم',
    'sec.clean': 'هیچ یافته امنیتی نیست. چیز مشکوکی شناسایی نشد.',
    'sec.scanned': 'فایل‌های اسکن‌شده',
    'sec.line': 'خط',
    'report.saved': 'ذخیره شد در',
    'report.hint': 'گزارش مارک‌داون. برای کپی روی «کپی مارک‌داون» بزن.',
    'project.sub': 'کل پروژه داخل اپ — درخت را ببین و فایل‌ها را پیش‌نمایش بگیر. فقط‌خواندنی.',
    'project.reload': 'بارگذاری مجدد درخت',
    'project.loading': 'در حال خواندن درخت پروژه…',
    'project.empty': 'این پوشه هنوز فایل قابل‌خواندنی ندارد.',
    'project.emptyFolder': 'پوشه خالی',
    'project.noMatch': 'هیچ فایلی با فیلتر تو مطابقت ندارد.',
    'project.filter': 'فیلتر فایل‌ها…',
    'project.files': 'فایل‌ها',
    'project.dirs': 'پوشه‌ها',
    'project.size': 'حجم',
    'project.truncated': 'درخت بریده شد — فقط موارد اول نمایش داده می‌شوند.',
    'project.depthLimited': 'عمق پوشه‌ها از سقف درخت بیشتر است.',
    'project.loadFailed': 'خواندن درخت پروژه ناموفق بود: ',
    'file.none': 'هیچ فایلی انتخاب نشده',
    'file.empty': 'یک فایل از درخت انتخاب کن تا پیش‌نمایش ببینی.',
    'file.loading': 'در حال خواندن فایل…',
    'file.copyPath': 'کپی مسیر',
    'file.reveal': 'نمایش در پوشه',
    'file.copyContent': 'کپی فایل',
    'file.copied': 'در کلیپ‌بورد کپی شد.',
    'file.lines': 'خط',
    'file.truncated': 'بخشی از یک فایل بزرگ نمایش داده می‌شود.',
    'file.binary': 'فایل باینری است — پیش‌نمایش ندارد.',
    'file.blocked': 'این فایل قابل پیش‌نمایش نیست.',
    'file.moreLines': 'خط دیگر نمایش داده نشد',
    'ai.sub': 'مندورا یک سرور MCP است. OpenCode، Claude Code، Cursor یا هر کلاینت MCP دیگری را به آن وصل کن تا عامل تو فهرست مشکلات را ببیند، فایل‌ها را بخواند و رفعشان کند.',
    'ai.reload': 'بارگذاری مجدد کانفیگ‌ها',
    'ai.loading': 'در حال بارگذاری کانفیگ کلاینت‌ها…',
    'ai.loadFailed': 'بارگذاری کانفیگ‌ها ناموفق بود: ',
    'ai.mode.label': 'دستور استفاده‌شده در کانفیگ‌ها',
    'ai.mode.app': 'اپ مندورا (بدون نیاز به Node.js)',
    'ai.mode.node': 'Node.js',
    'ai.mode.appNote': 'سرور همراه اپ را با خود اپ مندورا و ELECTRON_RUN_AS_NODE=1 اجرا می‌کند.',
    'ai.mode.nodeNote': 'فایل ~/.mendora/server/mendora-mcp.mjs را با دستور node از PATH اجرا می‌کند.',
    'ai.scope.project': 'کانفیگ پروژه',
    'ai.scope.global': 'کانفیگ سراسری — دستی کپی کن',
    'ai.configured': 'پیکربندی‌شده',
    'ai.notConfigured': 'پیکربندی‌نشده',
    'ai.pick': 'یک کلاینت انتخاب کن تا کانفیگش را ببینی.',
    'ai.copyConfig': 'کپی کانفیگ',
    'ai.copiedConfig': 'کانفیگ در کلیپ‌بورد کپی شد.',
    'ai.installBtn': 'نصب در پروژه',
    'ai.updateBtn': 'به‌روزرسانی ورودی',
    'ai.installing': 'در حال نصب…',
    'ai.installed': 'مندورا به {file} اضافه شد.',
    'ai.updated': 'ورودی مندورا در {file} به‌روزرسانی شد.',
    'ai.installFailed': 'نصب ناموفق بود: ',
    'ai.docs': 'باز کردن مستندات',
    'ai.serverPath': 'فایل سرور',
    'ai.projectNote': 'مندورا می‌تواند این ورودی را داخل {file} در پروژه ادغام کند. تنظیمات قبلی حفظ می‌شوند.',
    'ai.manualNote': 'این کلاینت فایل کانفیگ سراسری دارد؛ مندورا آن را تغییر نمی‌دهد. قطعه کد را کپی کن و در فایل بالا بچسبان.',
    'ai.brief.title': 'فهرست مشکلات را به عامل هوش مصنوعی بده',
    'ai.brief.sub': 'تشخیص و ممیزی امنیتی را اجرا می‌کند و یک خلاصه بازبینی اولویت‌دار آمادهٔ کپی به زبان تو می‌سازد.',
    'ai.brief.empty': 'هنوز خلاصه‌ای ساخته نشده. روی «ساخت خلاصه بازبینی» بزن.',
    'ai.brief.generated': 'خلاصه بازبینی آماده است.',
    'ai.brief.copy': 'کپی خلاصه',
    'ai.brief.copied': 'خلاصه بازبینی در کلیپ‌بورد کپی شد.',
    'ai.prompt.copied': 'پرامپت AI در کلیپ‌بورد کپی شد.',
  },
};

const TOOL_VIEWS = {
  mendora_scan_project: 'scan',
  mendora_collect_diagnostics: 'diagnostics',
  mendora_security_audit: 'security',
  mendora_generate_report: 'report',
};
const VIEW_TITLES = {
  dashboard: 'nav.dashboard',
  project: 'nav.project',
  scan: 'nav.scan',
  diagnostics: 'nav.diagnostics',
  security: 'nav.security',
  ai: 'nav.ai',
  report: 'nav.report',
};
const CLIENT_GLYPHS = {
  opencode: '◆',
  claude: '✱',
  cursor: '▲',
  vscode: '⬡',
  gemini: '✦',
  codex: '❯',
  windsurf: '≋',
  'claude-desktop': '✳',
};

const state = {
  lang: 'en',
  view: 'dashboard',
  workspace: '',
  results: {},
  running: new Set(),
  ready: false,
  stableServer: '',
  tree: null,
  treeLoading: false,
  treeError: null,
  treeQuery: '',
  selectedFile: null,
  file: null,
  briefs: {},
  ai: {
    clients: [],
    selected: null,
    mode: 'app',
    loading: false,
    error: null,
    installing: null,
  },
  palette: { open: false, index: 0, filtered: [] },
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function fmt(n) {
  return typeof n === 'number' ? n.toLocaleString(state.lang === 'fa' ? 'fa-IR' : 'en-US') : '—';
}
function fmtBytes(n) {
  if (typeof n !== 'number') return '—';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

let toastTimer = null;
function toast(message, isError = false) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.toggle('error', isError);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

async function copyText(text, okMessage) {
  try {
    await navigator.clipboard.writeText(String(text ?? ''));
    toast(okMessage || t('file.copied'));
    return true;
  } catch (err) {
    toast(t('toast.error') + (err && err.message ? err.message : String(err)), true);
    return false;
  }
}

// ---------------------------------------------------------------------------
// Language
// ---------------------------------------------------------------------------
function applyLang(lang) {
  state.lang = lang === 'fa' ? 'fa' : 'en';
  const fa = state.lang === 'fa';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = fa ? 'rtl' : 'ltr';
  document.body.classList.toggle('fa', fa);
  $$('#langSwitch button').forEach((b) => b.classList.toggle('active', b.dataset.lang === state.lang));
  $$('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  const treeSearch = $('#treeSearch');
  if (treeSearch) treeSearch.placeholder = t('project.filter');
  const paletteInput = $('#paletteInput');
  if (paletteInput) paletteInput.placeholder = t('palette.placeholder');
  renderStatus();
  renderAiModeButtons();
  renderCurrentView();
  updateStats();
  if (state.view === 'ai') loadAiClients();
  if (state.view === 'project' && state.tree) renderFilePanel();
  try { localStorage.setItem('mendora-desktop-lang', state.lang); } catch { /* ignore */ }
}

// ---------------------------------------------------------------------------
// Status / workspace
// ---------------------------------------------------------------------------
function renderStatus() {
  const pill = $('#statusPill');
  const text = $('#statusText');
  pill.classList.toggle('ready', state.ready);
  pill.classList.toggle('offline', !state.ready && state.statusKnown === true);
  text.textContent = state.ready ? t('status.ready') : state.statusKnown ? t('status.offline') : t('status.starting');
}

function setWorkspace(path) {
  state.workspace = path || '';
  $('#workspaceInput').value = state.workspace;
}

// ---------------------------------------------------------------------------
// Views
// ---------------------------------------------------------------------------
function showView(view) {
  if (!VIEW_TITLES[view]) view = 'dashboard';
  state.view = view;
  $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  $$('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-' + view));
  if (view === 'project' && !state.tree && !state.treeLoading) loadTree();
  if (view === 'ai') loadAiClients();
  renderCurrentView();
}

function renderCurrentView() {
  if (state.view === 'dashboard') return;
  if (state.view === 'project') { renderProjectView(); return; }
  if (state.view === 'ai') { renderAiView(); return; }
  const key = state.view;
  const panel = document.getElementById('res-' + key);
  if (!panel) return;
  const data = state.results[key];
  if (!data) {
    panel.innerHTML = `<div class="empty">${esc(t('out.empty'))}</div>`;
    return;
  }
  if (key === 'scan') panel.innerHTML = renderScan(data);
  else if (key === 'diagnostics') panel.innerHTML = renderDiagnostics(data);
  else if (key === 'security') panel.innerHTML = renderSecurity(data);
  else if (key === 'report') panel.innerHTML = renderReport(data);
}

function renderScan(d) {
  const langs = Object.entries(d.languages || {});
  const max = Math.max(1, ...langs.map(([, n]) => n));
  const kv = [
    [t('scan.name'), d.name],
    [t('scan.root'), d.root],
    [t('scan.git'), d.isGitRepo ? t('scan.yes') : t('scan.no')],
    [t('scan.pm'), d.packageManager || t('scan.unknown')],
    [t('scan.pkg'), d.packageName ? `${d.packageName}${d.packageVersion ? ' @ ' + d.packageVersion : ''}` : t('scan.none')],
    [t('stats.files'), `${fmt(d.totalFiles)} (${fmt(d.textFiles)})`],
    [t('stats.lines'), fmt(d.totalLines)],
  ];
  const scripts = Object.entries(d.scripts || {});
  const top = d.topLevel || [];
  return `
    ${d.truncated ? `<div class="meta-row"><span class="pill medium">${esc(t('scan.truncated'))}</span></div>` : ''}
    <div class="kv-grid">
      ${kv.map(([k, v]) => `<div class="kv"><div class="kv-k">${esc(k)}</div><div class="kv-v" dir="auto">${esc(v)}</div></div>`).join('')}
    </div>
    <h3 class="sec">${esc(t('scan.languages'))}</h3>
    ${langs.length ? langs.slice(0, 12).map(([name, count]) => `
      <div class="bar-row">
        <div class="bar-name">${esc(name)}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.max(4, Math.round((count / max) * 100))}%"></div></div>
        <div class="bar-count">${esc(fmt(count))}</div>
      </div>`).join('') : `<div class="empty">${esc(t('scan.none'))}</div>`}
    <h3 class="sec">${esc(t('scan.scripts'))}</h3>
    ${scripts.length
      ? `<div class="issue-list">${scripts.map(([k, v]) => `<div class="issue"><div class="issue-body"><div class="issue-msg"><strong>${esc(k)}</strong></div><div class="issue-meta">${esc(v)}</div></div></div>`).join('')}</div>`
      : `<div class="empty">${esc(t('scan.none'))}</div>`}
    <h3 class="sec">${esc(t('scan.entry'))}</h3>
    <div class="chips">${top.slice(0, 80).map((x) => `<span class="chip">${esc(x)}</span>`).join('') || `<span class="chip">${esc(t('scan.none'))}</span>`}</div>
  `;
}

function renderIssues(list, emptyText) {
  if (!list.length) {
    return `<div class="meta-row"><span class="pill ok">✓ ${esc(emptyText)}</span></div>`;
  }
  return `<div class="issue-list">${list.map((i) => `
    <div class="issue">
      <span class="pill ${esc(i.severity)} sev">${esc(i.severity)}</span>
      <div class="issue-body">
        <div class="issue-msg">${esc(i.message)}</div>
        <div class="issue-meta">${esc(i.code || i.id || '')}${i.file ? ' · ' + esc(i.file) : ''}${i.line ? ':' + esc(i.line) : ''}</div>
      </div>
    </div>`).join('')}</div>`;
}

function renderDiagnostics(d) {
  const s = d.summary || {};
  return `
    <div class="meta-row">
      <span class="pill">${esc(t('diag.issues'))}: ${esc(fmt(s.total || 0))}</span>
      <span class="pill high">${esc(t('diag.high'))}: ${esc(fmt(s.high || 0))}</span>
      <span class="pill medium">${esc(t('diag.medium'))}: ${esc(fmt(s.medium || 0))}</span>
      <span class="pill low">${esc(t('diag.low'))}: ${esc(fmt(s.low || 0))}</span>
      <span class="pill info">${esc(t('diag.info'))}: ${esc(fmt(s.info || 0))}</span>
      <span class="pill">${esc(t('diag.todos'))}: ${esc(fmt(d.todos?.count || 0))}</span>
      <span class="pill">${esc(t('diag.scanned'))}: ${esc(fmt(d.scannedScripts || 0))}</span>
    </div>
    ${renderIssues(d.issues || [], t('diag.clean'))}
  `;
}

function renderSecurity(d) {
  const s = d.summary || {};
  return `
    <div class="meta-row">
      <span class="pill">${esc(t('sec.findings'))}: ${esc(fmt(s.total || 0))}</span>
      <span class="pill high">${esc(t('sec.high'))}: ${esc(fmt(s.high || 0))}</span>
      <span class="pill medium">${esc(t('sec.medium'))}: ${esc(fmt(s.medium || 0))}</span>
      <span class="pill low">${esc(t('sec.low'))}: ${esc(fmt(s.low || 0))}</span>
      <span class="pill">${esc(t('sec.scanned'))}: ${esc(fmt(d.filesScanned || 0))}</span>
    </div>
    ${renderIssues(d.findings || [], t('sec.clean'))}
  `;
}

function renderMarkdown(md) {
  const lines = String(md || '').split(/\r?\n/);
  const out = [];
  let inList = false;
  let table = null;
  let inCode = false;
  const codeLines = [];
  const inline = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
  const flushList = () => { if (inList) { out.push('</ul>'); inList = false; } };
  const flushTable = () => {
    if (!table) return;
    const rows = table.filter((r) => !/^\|?\s*-{2,}/.test(r));
    const cells = rows.map((r) => r.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()));
    const [head, ...body] = cells;
    out.push('<table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>'
      + body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>');
    table = null;
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.trim().startsWith('```')) {
      if (inCode) {
        out.push(`<pre class="md-code">${esc(codeLines.join('\n'))}</pre>`);
        codeLines.length = 0;
        inCode = false;
      } else {
        flushList();
        flushTable();
        inCode = true;
      }
      continue;
    }
    if (inCode) { codeLines.push(raw); continue; }
    if (line.startsWith('|')) { flushList(); table = table || []; table.push(line.trim()); continue; }
    flushTable();
    if (!line.trim()) { flushList(); continue; }
    if (/^###\s+/.test(line)) { flushList(); out.push(`<h3>${inline(line.replace(/^###\s+/, ''))}</h3>`); continue; }
    if (/^##\s+/.test(line)) { flushList(); out.push(`<h2>${inline(line.replace(/^##\s+/, ''))}</h2>`); continue; }
    if (/^#\s+/.test(line)) { flushList(); out.push(`<h1>${inline(line.replace(/^#\s+/, ''))}</h1>`); continue; }
    if (/^>\s?/.test(line)) { flushList(); out.push(`<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`); continue; }
    if (/^[-*]\s+/.test(line)) {
      if (!inList) { out.push('<ul>'); inList = true; }
      out.push(`<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      if (!inList) { out.push('<ul class="md-ol">'); inList = true; }
      out.push(`<li>${inline(line.replace(/^\d+\.\s+/, ''))}</li>`);
      continue;
    }
    flushList();
    out.push(`<p>${inline(line)}</p>`);
  }
  if (inCode) out.push(`<pre class="md-code">${esc(codeLines.join('\n'))}</pre>`);
  flushList();
  flushTable();
  return out.join('\n');
}

function renderReport(d) {
  return `
    <div class="report-path">${esc(t('report.saved'))}: ${esc(d.reportPath || '')}</div>
    <div class="report-md">${renderMarkdown(d.markdown || '')}</div>
  `;
}

function updateStats() {
  const scan = state.results.scan;
  const diag = state.results.diagnostics;
  const sec = state.results.security;
  $('#statFiles').textContent = scan ? fmt(scan.totalFiles) : '—';
  $('#statLines').textContent = scan ? fmt(scan.totalLines) : '—';
  $('#statIssues').textContent = diag ? fmt(diag.summary?.total ?? 0) : '—';
  $('#statFindings').textContent = sec ? fmt(sec.summary?.total ?? 0) : '—';
}

// ---------------------------------------------------------------------------
// Project Explorer
// ---------------------------------------------------------------------------
let treeRequestId = 0;
let fileRequestId = 0;

async function loadTree() {
  const reqId = ++treeRequestId;
  state.treeLoading = true;
  state.treeError = null;
  if (state.view === 'project') renderProjectView();
  try {
    const tree = await window.mendora.call('mendora_project_tree', { depth: 12, maxEntries: 5000 }, state.lang);
    if (reqId !== treeRequestId) return;
    state.tree = tree;
  } catch (err) {
    if (reqId !== treeRequestId) return;
    state.treeError = err && err.message ? err.message : String(err);
  } finally {
    if (reqId === treeRequestId) {
      state.treeLoading = false;
      if (state.view === 'project') renderProjectView();
    }
  }
}

function collectFiles(nodes, cb) {
  for (const n of nodes || []) {
    if (n.type === 'file') cb(n);
    else if (n.children) collectFiles(n.children, cb);
  }
}

function countFiles(node) {
  if (!node.children) return 0;
  let total = 0;
  for (const c of node.children) total += c.type === 'file' ? 1 : countFiles(c);
  return total;
}

function extGroup(name) {
  const ext = (name.includes('.') ? name.split('.').pop() : '').toLowerCase();
  if (['js', 'mjs', 'cjs', 'jsx'].includes(ext)) return 'js';
  if (['ts', 'tsx', 'mts', 'cts'].includes(ext)) return 'ts';
  if (['json', 'jsonc', 'lock'].includes(ext)) return 'json';
  if (['md', 'mdx', 'txt'].includes(ext)) return 'md';
  if (['html', 'htm', 'vue', 'svelte', 'xml', 'svg'].includes(ext)) return 'html';
  if (['css', 'scss', 'less'].includes(ext)) return 'css';
  if (['py', 'rb', 'go', 'rs', 'java', 'kt', 'php', 'c', 'h', 'cpp', 'cs', 'swift', 'sh', 'ps1', 'yml', 'yaml', 'toml'].includes(ext)) return 'code';
  return 'other';
}

function renderTreeNodes(nodes, depth) {
  return nodes.map((n) => {
    if (n.type === 'dir') {
      const count = countFiles(n);
      return `<details class="tree-dir" ${depth === 0 ? 'open' : ''}>
        <summary><span class="tree-caret">▸</span><span class="tree-name" dir="auto">${esc(n.name)}</span><span class="tree-count">${esc(fmt(count))}</span></summary>
        <div class="tree-children">${n.children && n.children.length ? renderTreeNodes(n.children, depth + 1) : `<div class="tree-note">${esc(t('project.emptyFolder'))}</div>`}</div>
      </details>`;
    }
    return treeFileHtml(n, n.path, false);
  }).join('');
}

function treeFileHtml(f, displayPath, flat) {
  const active = state.selectedFile === f.path ? ' active' : '';
  const label = flat ? f.path : f.name;
  return `<button class="tree-file${active}" data-file="${esc(f.path)}" title="${esc(f.path)}">
    <span class="tree-dot" data-ext="${esc(extGroup(f.name))}"></span>
    <span class="tree-name" dir="auto">${esc(label)}</span>
    ${!flat && f.size != null ? `<span class="tree-size">${esc(fmtBytes(f.size))}</span>` : ''}
  </button>`;
}

function wireTreeClicks() {
  $$('#treeList .tree-file').forEach((b) => b.addEventListener('click', () => openFile(b.dataset.file)));
}

function renderProjectStats() {
  const el = $('#treeStats');
  const tree = state.tree;
  if (!tree) { el.innerHTML = ''; return; }
  el.innerHTML = `
    <div class="kv"><div class="kv-k">${esc(t('project.files'))}</div><div class="kv-v">${esc(fmt(tree.totalFiles))}</div></div>
    <div class="kv"><div class="kv-k">${esc(t('project.dirs'))}</div><div class="kv-v">${esc(fmt(tree.totalDirectories))}</div></div>
    <div class="kv"><div class="kv-k">${esc(t('project.size'))}</div><div class="kv-v">${esc(fmtBytes(tree.totalSize))}</div></div>
    ${tree.truncated ? `<span class="pill medium">${esc(t('project.truncated'))}</span>` : ''}
    ${tree.depthLimited ? `<span class="pill low">${esc(t('project.depthLimited'))}</span>` : ''}
  `;
}

function renderProjectTree() {
  const listEl = $('#treeList');
  if (state.treeLoading) {
    listEl.innerHTML = `<div class="empty">${esc(t('project.loading'))}</div>`;
    return;
  }
  if (state.treeError) {
    listEl.innerHTML = `<div class="empty error-text">${esc(t('project.loadFailed') + state.treeError)}</div>`;
    return;
  }
  const tree = state.tree;
  if (!tree) {
    listEl.innerHTML = `<div class="empty">${esc(t('project.empty'))}</div>`;
    return;
  }
  const q = state.treeQuery.trim().toLowerCase();
  if (q) {
    const matches = [];
    collectFiles(tree.tree, (f) => {
      if (f.path.toLowerCase().includes(q)) matches.push(f);
    });
    listEl.innerHTML = matches.length
      ? `<div class="tree-flat">${matches.slice(0, 400).map((f) => treeFileHtml(f, f.path, true)).join('')}</div>`
        + (matches.length > 400 ? `<div class="tree-note">…</div>` : '')
      : `<div class="empty">${esc(t('project.noMatch'))}</div>`;
  } else {
    listEl.innerHTML = tree.tree.length
      ? `<div class="tree-root">${renderTreeNodes(tree.tree, 0)}</div>`
      : `<div class="empty">${esc(t('project.empty'))}</div>`;
  }
  wireTreeClicks();
}

function renderProjectView() {
  renderProjectStats();
  renderProjectTree();
  renderFilePanel();
}

async function openFile(filePath) {
  state.selectedFile = filePath;
  $$('#treeList .tree-file').forEach((b) => b.classList.toggle('active', b.dataset.file === filePath));
  const reqId = ++fileRequestId;
  state.file = { path: filePath, loading: true };
  renderFilePanel();
  try {
    const data = await window.mendora.call('mendora_read_file', { file: filePath, maxBytes: 256 * 1024 }, state.lang);
    if (reqId !== fileRequestId) return;
    state.file = { path: filePath, loading: false, data };
  } catch (err) {
    if (reqId !== fileRequestId) return;
    state.file = { path: filePath, loading: false, error: err && err.message ? err.message : String(err) };
  }
  renderFilePanel();
}

function renderFilePanel() {
  const pathEl = $('#filePath');
  const metaEl = $('#fileMeta');
  const bodyEl = $('#fileBody');
  const copyPathBtn = $('#fileCopyPathBtn');
  const copyBtn = $('#fileCopyBtn');
  const revealBtn = $('#fileRevealBtn');
  const f = state.file;
  if (!f) {
    pathEl.textContent = t('file.none');
    pathEl.removeAttribute('dir');
    metaEl.textContent = '';
    copyPathBtn.disabled = true;
    copyBtn.disabled = true;
    revealBtn.disabled = true;
    bodyEl.innerHTML = `<div class="empty">${esc(t('file.empty'))}</div>`;
    return;
  }
  pathEl.textContent = f.path;
  pathEl.setAttribute('dir', 'ltr');
  copyPathBtn.disabled = false;
  revealBtn.disabled = false;
  if (f.loading) {
    metaEl.textContent = '';
    copyBtn.disabled = true;
    bodyEl.innerHTML = `<div class="empty">${esc(t('file.loading'))}</div>`;
    return;
  }
  if (f.error) {
    metaEl.textContent = '';
    copyBtn.disabled = true;
    bodyEl.innerHTML = `<div class="empty error-text">${esc(t('file.blocked'))}<div class="file-error-detail" dir="auto">${esc(f.error)}</div></div>`;
    return;
  }
  const d = f.data;
  copyBtn.disabled = !!d.binary;
  const meta = [];
  if (d.language) meta.push(d.language);
  if (d.totalLines != null) meta.push(`${fmt(d.totalLines)} ${t('file.lines')}`);
  meta.push(fmtBytes(d.size));
  if (d.truncated) meta.push(`⏳ ${t('file.truncated')}`);
  metaEl.textContent = meta.join(' · ');
  if (d.binary) {
    bodyEl.innerHTML = `<div class="empty">${esc(t('file.binary'))}</div>`;
    return;
  }
  bodyEl.innerHTML = renderCode(d);
}

const HL_KEYWORDS = /\b(?:const|let|var|function|return|if|else|for|while|do|class|extends|new|import|export|from|default|async|await|try|catch|finally|throw|switch|case|break|continue|typeof|instanceof|in|of|this|super|null|undefined|true|false|def|elif|lambda|pass|with|as|yield|None|True|False|public|private|protected|static|void|int|float|string|bool|interface|type|enum|package|struct|fn|func|use|mod|match|where|select|insert|update|delete)\b/g;
const HL_NUMBERS = /\b(0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/g;

function highlightCodePart(seg) {
  return esc(seg)
    .replace(HL_KEYWORDS, '<span class="tk-kw">$&</span>')
    .replace(HL_NUMBERS, '<span class="tk-num">$1</span>');
}

function highlightLine(line, hashComments) {
  if (!line) return '';
  const re = hashComments
    ? /(\/\/.*$|#.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)/
    : /(\/\/.*$|\/\*.*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)/;
  const parts = line.split(re);
  let html = '';
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    if (i % 2 === 1) {
      const isComment = part.startsWith('//') || part.startsWith('/*') || (hashComments && part.startsWith('#'));
      html += `<span class="${isComment ? 'tk-com' : 'tk-str'}">${esc(part)}</span>`;
    } else {
      html += highlightCodePart(part);
    }
  }
  return html;
}

function renderCode(d) {
  const lines = String(d.content || '').split('\n');
  const start = d.startLine || 1;
  const max = 4000;
  const shown = lines.slice(0, max);
  const lang = String(d.language || '').toLowerCase();
  const hashComments = ['python', 'shell', 'yaml', 'toml', 'ruby', 'powershell', 'sql', 'ini', 'conf'].includes(lang)
    || /\.(?:env|sh|ps1|ya?ml|toml|ini|conf)$/i.test(d.file || '');
  const rows = shown.map((line, i) => {
    const num = start + i;
    return `<div class="code-line"><span class="ln">${num}</span><span class="lc">${highlightLine(line, hashComments) || ' '}</span></div>`;
  }).join('');
  const more = lines.length > max ? `<div class="code-more">… ${esc(fmt(lines.length - max))} ${esc(t('file.moreLines'))}</div>` : '';
  return `<div class="code-view" dir="ltr">${rows}${more}</div>`;
}

// ---------------------------------------------------------------------------
// AI Agents
// ---------------------------------------------------------------------------
function renderAiModeButtons() {
  $$('#aiModeSwitch button').forEach((b) => b.classList.toggle('active', b.dataset.mode === state.ai.mode));
}

async function loadAiClients() {
  if (state.ai.loading) return;
  state.ai.loading = true;
  state.ai.error = null;
  renderAiView();
  try {
    const clients = await window.mendora.aiClients(state.ai.mode, state.lang);
    state.ai.clients = Array.isArray(clients) ? clients : [];
    if (!state.ai.clients.some((c) => c.id === state.ai.selected)) {
      state.ai.selected = state.ai.clients.length ? state.ai.clients[0].id : null;
    }
  } catch (err) {
    state.ai.error = err && err.message ? err.message : String(err);
  } finally {
    state.ai.loading = false;
    renderAiView();
  }
}

function renderAiView() {
  renderAiModeButtons();
  renderAiClientsList();
  renderAiDetail();
  renderAiBrief();
}

function renderAiClientsList() {
  const el = $('#aiClients');
  if (state.ai.error) {
    el.innerHTML = `<div class="empty error-text">${esc(t('ai.loadFailed') + state.ai.error)}</div>`;
    return;
  }
  if (state.ai.loading && !state.ai.clients.length) {
    el.innerHTML = `<div class="empty">${esc(t('ai.loading'))}</div>`;
    return;
  }
  if (!state.ai.clients.length) {
    el.innerHTML = `<div class="empty">${esc(t('ai.loading'))}</div>`;
    return;
  }
  el.innerHTML = state.ai.clients.map((c) => {
    const active = c.id === state.ai.selected ? ' active' : '';
    const configured = c.configured
      ? `<span class="pill ok">✓</span>`
      : (c.installable ? `<span class="pill">${esc(t('ai.notConfigured'))}</span>` : `<span class="pill">↗</span>`);
    return `<button class="ai-client${active}" data-client="${esc(c.id)}" title="${esc(c.name)}">
      <span class="ai-client-ico">${esc(CLIENT_GLYPHS[c.id] || '◆')}</span>
      <span class="ai-client-body">
        <span class="ai-client-name">${esc(c.name)}</span>
        <span class="ai-client-meta" dir="ltr">${esc(c.configPath)}</span>
      </span>
      ${configured}
    </button>`;
  }).join('');
  $$('#aiClients .ai-client').forEach((b) => b.addEventListener('click', () => {
    state.ai.selected = b.dataset.client;
    renderAiClientsList();
    renderAiDetail();
  }));
}

function renderAiDetail() {
  const el = $('#aiDetail');
  const c = state.ai.clients.find((x) => x.id === state.ai.selected);
  if (!c) {
    el.innerHTML = `<div class="empty">${esc(state.ai.loading ? t('ai.loading') : t('ai.pick'))}</div>`;
    return;
  }
  const installable = !!c.installable;
  const modeNote = state.ai.mode === 'node' ? t('ai.mode.nodeNote') : t('ai.mode.appNote');
  const statusPill = c.configured
    ? `<span class="pill ok">✓ ${esc(t('ai.configured'))}</span>`
    : `<span class="pill">${esc(installable ? t('ai.notConfigured') : t('ai.scope.global'))}</span>`;
  const installLabel = state.ai.installing === c.id
    ? t('ai.installing')
    : (c.configured || c.fileExists ? t('ai.updateBtn') : t('ai.installBtn'));
  el.innerHTML = `
    <div class="ai-detail-head">
      <div class="ai-detail-title">
        <span class="ai-client-ico big">${esc(CLIENT_GLYPHS[c.id] || '◆')}</span>
        <div>
          <h3>${esc(c.name)}</h3>
          <div class="ai-detail-sub">${esc(installable ? t('ai.scope.project') : t('ai.scope.global'))} · <span class="mono" dir="ltr">${esc(c.configPath)}</span></div>
        </div>
      </div>
      ${statusPill}
    </div>
    <div class="ai-detail-actions">
      <button class="btn btn-primary btn-sm" data-ai-action="copy">${esc(t('ai.copyConfig'))}</button>
      ${installable ? `<button class="btn btn-ghost btn-sm" data-ai-action="install" ${state.ai.installing ? 'disabled' : ''}>${esc(installLabel)}</button>` : ''}
      <button class="btn btn-ghost btn-sm" data-ai-action="docs">${esc(t('ai.docs'))} ↗</button>
    </div>
    <div class="ai-note">${esc(modeNote)}</div>
    <pre class="ai-config" dir="ltr"><code>${esc(c.content)}</code></pre>
    <div class="ai-note">${esc(installable ? t('ai.projectNote').replace('{file}', c.configPath) : t('ai.manualNote'))}</div>
    <div class="ai-detail-foot"><span>${esc(t('ai.serverPath'))}:</span> <span class="mono" dir="ltr">${esc(state.stableServer || '')}</span></div>
  `;
  $$('#aiDetail [data-ai-action]').forEach((b) => b.addEventListener('click', () => {
    const action = b.dataset.aiAction;
    if (action === 'copy') copyText(c.content, t('ai.copiedConfig'));
    else if (action === 'docs') window.mendora.openExternal(c.docs).catch((err) => toast(t('toast.error') + err.message, true));
    else if (action === 'install') installAiClient(c.id);
  }));
}

async function installAiClient(clientId) {
  if (state.ai.installing) return;
  state.ai.installing = clientId;
  renderAiDetail();
  try {
    const res = await window.mendora.installClient(clientId, state.ai.mode, state.lang);
    const file = res.relPath || res.file || clientId;
    toast((res.created ? t('ai.installed') : t('ai.updated')).replace('{file}', file));
    state.ai.installing = null;
    await loadAiClients();
  } catch (err) {
    state.ai.installing = null;
    renderAiDetail();
    toast(t('ai.installFailed') + (err && err.message ? err.message : String(err)), true);
  }
}

function renderAiBrief() {
  const panel = $('#res-aiBrief');
  const copyBtn = $('#copyBriefBtn');
  if (!panel || !copyBtn) return;
  const brief = state.briefs['all:' + state.lang];
  if (!brief) {
    panel.innerHTML = `<div class="empty">${esc(t('ai.brief.empty'))}</div>`;
    copyBtn.disabled = true;
    return;
  }
  copyBtn.disabled = false;
  panel.innerHTML = `<div class="report-md">${renderMarkdown(brief.markdown || '')}</div>`;
}

let briefRunning = false;
async function generateBrief(focus = 'all', opts = {}) {
  const key = `${focus}:${state.lang}`;
  if (briefRunning) return state.briefs[key];
  briefRunning = true;
  const btns = $$('.brief-btn');
  btns.forEach((b) => {
    b.disabled = true;
    if (!b.dataset.label) b.dataset.label = b.textContent;
    b.textContent = t('action.generating');
  });
  try {
    const result = await window.mendora.call('mendora_ai_review_brief', { lang: state.lang, focus }, state.lang);
    state.briefs[key] = result;
    if (opts.copy) {
      const ok = await navigator.clipboard.writeText(result.markdown || '').then(() => true).catch(() => false);
      toast(ok ? t('ai.prompt.copied') : t('ai.brief.generated'));
    } else {
      toast(t('ai.brief.generated'));
    }
    if (state.view === 'ai') renderAiBrief();
    return result;
  } catch (err) {
    toast(t('toast.error') + (err && err.message ? err.message : String(err)), true);
  } finally {
    briefRunning = false;
    $$('.brief-btn').forEach((b) => {
      b.disabled = false;
      b.textContent = b.dataset.i18n ? t(b.dataset.i18n) : (b.dataset.label || t('action.aiBrief'));
    });
  }
}

// ---------------------------------------------------------------------------
// Running tools
// ---------------------------------------------------------------------------
async function runTool(tool) {
  if (state.running.has(tool)) return;
  const view = TOOL_VIEWS[tool];
  state.running.add(tool);
  $$(`.run-btn[data-tool="${tool}"]`).forEach((b) => {
    b.disabled = true;
    b.dataset.label = b.dataset.label || b.textContent;
    b.textContent = t('action.running');
  });
  try {
    const args = tool === 'mendora_generate_report' ? { lang: state.lang } : {};
    const result = await window.mendora.call(tool, args, state.lang);
    state.results[view] = result;
    if (view !== state.view) showView(view);
    else renderCurrentView();
    updateStats();
    toast(t('toast.done'));
  } catch (err) {
    toast(t('toast.error') + (err && err.message ? err.message : String(err)), true);
  } finally {
    state.running.delete(tool);
    $$(`.run-btn[data-tool="${tool}"]`).forEach((b) => {
      b.disabled = false;
      b.textContent = b.dataset.i18n ? t(b.dataset.i18n) : (b.dataset.label || t('action.run'));
    });
  }
}

async function refreshCurrent() {
  const view = state.view;
  if (view === 'dashboard') {
    await runTool('mendora_scan_project');
  } else if (view === 'project') {
    await loadTree();
  } else if (view === 'ai') {
    await loadAiClients();
    renderAiBrief();
  } else if (view === 'report') {
    const existing = state.results.report;
    if (existing && existing.reportPath) {
      try {
        const r = await window.mendora.call('mendora_generate_report', { lang: state.lang }, state.lang);
        state.results.report = r;
        renderCurrentView();
      } catch (err) {
        toast(t('toast.error') + err.message, true);
      }
    } else {
      await runTool('mendora_generate_report');
    }
  } else {
    const tool = Object.keys(TOOL_VIEWS).find((k) => TOOL_VIEWS[k] === view);
    if (tool) await runTool(tool);
  }
}

// ---------------------------------------------------------------------------
// Command palette
// ---------------------------------------------------------------------------
function paletteCommands() {
  const view = (id, key) => ({ id: 'go-' + id, label: t(key), hint: t('palette.hintView'), run: () => showView(id) });
  const action = (id, key, run) => ({ id, label: t(key), hint: t('palette.hintAction'), run });
  return [
    view('dashboard', 'nav.dashboard'),
    view('project', 'nav.project'),
    view('scan', 'nav.scan'),
    view('diagnostics', 'nav.diagnostics'),
    view('security', 'nav.security'),
    view('ai', 'nav.ai'),
    view('report', 'nav.report'),
    action('run-scan', 'action.runScan', () => runTool('mendora_scan_project')),
    action('run-diag', 'action.runDiag', () => runTool('mendora_collect_diagnostics')),
    action('run-audit', 'action.runAudit', () => runTool('mendora_security_audit')),
    action('run-report', 'action.runReport', () => runTool('mendora_generate_report')),
    action('ai-brief', 'action.copyBrief', () => generateBrief('all', { copy: true })),
    action('refresh', 'workspace.refresh', () => refreshCurrent()),
    action('browse', 'palette.browse', async () => {
      const dir = await window.mendora.chooseWorkspace();
      if (dir) await changeWorkspace(dir);
    }),
    action('lang', 'palette.lang', () => applyLang(state.lang === 'fa' ? 'en' : 'fa')),
  ];
}

function renderPalette() {
  const input = $('#paletteInput');
  const q = (input.value || '').trim().toLowerCase();
  const all = paletteCommands();
  const filtered = q ? all.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(q)) : all;
  state.palette.filtered = filtered;
  if (state.palette.index >= filtered.length) state.palette.index = 0;
  const list = $('#paletteList');
  list.innerHTML = filtered.length
    ? filtered.map((c, i) => `<button class="palette-item${i === state.palette.index ? ' active' : ''}" data-index="${i}">
        <span class="palette-label">${esc(c.label)}</span><span class="palette-hint">${esc(c.hint)}</span>
      </button>`).join('')
    : `<div class="empty">${esc(t('palette.empty'))}</div>`;
  $$('#paletteList .palette-item').forEach((b) => b.addEventListener('click', () => runPalette(Number(b.dataset.index))));
  const active = list.querySelector('.palette-item.active');
  if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
}

function openPalette() {
  if (state.palette.open) return;
  state.palette.open = true;
  state.palette.index = 0;
  $('#paletteOverlay').hidden = false;
  const input = $('#paletteInput');
  input.value = '';
  input.placeholder = t('palette.placeholder');
  renderPalette();
  setTimeout(() => input.focus(), 0);
}

function closePalette() {
  state.palette.open = false;
  $('#paletteOverlay').hidden = true;
}

function movePalette(delta) {
  const n = state.palette.filtered.length;
  if (!n) return;
  state.palette.index = (state.palette.index + delta + n) % n;
  renderPalette();
  const input = $('#paletteInput');
  input.focus();
}

function runPalette(index) {
  const item = state.palette.filtered[index];
  if (!item) return;
  closePalette();
  Promise.resolve()
    .then(() => item.run())
    .catch((err) => toast(t('toast.error') + (err && err.message ? err.message : String(err)), true));
}

// ---------------------------------------------------------------------------
// Wiring
// ---------------------------------------------------------------------------
function wire() {
  $$('.nav-item').forEach((btn) => btn.addEventListener('click', () => showView(btn.dataset.view)));
  $$('.run-btn').forEach((btn) => btn.addEventListener('click', () => runTool(btn.dataset.tool)));
  $$('.goto-btn').forEach((btn) => btn.addEventListener('click', () => showView(btn.dataset.goto)));
  $$('.brief-btn').forEach((btn) => btn.addEventListener('click', () => generateBrief(btn.dataset.focus || 'all', { copy: btn.dataset.copy === 'true' })));

  $('#browseBtn').addEventListener('click', async () => {
    try {
      const dir = await window.mendora.chooseWorkspace();
      if (dir) await changeWorkspace(dir);
    } catch (err) {
      toast(t('toast.error') + err.message, true);
    }
  });

  $('#applyBtn').addEventListener('click', async () => {
    const dir = $('#workspaceInput').value.trim();
    if (!dir) return;
    await changeWorkspace(dir);
  });
  $('#workspaceInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('#applyBtn').click();
  });

  $('#refreshBtn').addEventListener('click', refreshCurrent);

  $('#copyReportBtn').addEventListener('click', async () => {
    const md = state.results.report?.markdown;
    if (!md) { toast(t('toast.noReport')); return; }
    copyText(md, t('out.copied'));
  });

  // Project explorer
  $('#treeRefreshBtn').addEventListener('click', () => loadTree());
  $('#treeSearch').addEventListener('input', (e) => {
    state.treeQuery = e.target.value || '';
    renderProjectTree();
  });
  $('#fileCopyPathBtn').addEventListener('click', () => {
    if (state.file?.path) copyText(state.file.path, t('file.copied'));
  });
  $('#fileCopyBtn').addEventListener('click', () => {
    const content = state.file?.data?.content;
    if (typeof content === 'string') copyText(content, t('file.copied'));
  });
  $('#fileRevealBtn').addEventListener('click', () => {
    if (state.file?.path) window.mendora.revealFile(state.file.path).catch((err) => toast(t('toast.error') + err.message, true));
  });

  // AI agents
  $$('#aiModeSwitch button').forEach((b) => b.addEventListener('click', () => {
    if (state.ai.mode === b.dataset.mode) return;
    state.ai.mode = b.dataset.mode;
    renderAiModeButtons();
    loadAiClients();
  }));
  $('#aiReloadBtn').addEventListener('click', () => loadAiClients());
  $('#copyBriefBtn').addEventListener('click', () => {
    const brief = state.briefs['all:' + state.lang];
    if (brief?.markdown) copyText(brief.markdown, t('ai.brief.copied'));
  });

  // Command palette
  $('#paletteBtn').addEventListener('click', openPalette);
  $('#paletteOverlay').addEventListener('click', (e) => {
    if (e.target === $('#paletteOverlay')) closePalette();
  });
  $('#paletteInput').addEventListener('input', () => {
    state.palette.index = 0;
    renderPalette();
  });
  $('#paletteInput').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); movePalette(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); movePalette(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); runPalette(state.palette.index); }
    else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.palette.open) closePalette();
      else openPalette();
    } else if (e.key === 'Escape' && state.palette.open) {
      closePalette();
    }
  });

  $('#githubBtn').addEventListener('click', () => {
    window.mendora.openExternal('https://github.com/Parsatech0/mendora').catch(() => {});
  });

  $$('#langSwitch button').forEach((btn) => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));

  window.mendora.onStatus((payload) => {
    state.ready = !!payload.ready;
    state.statusKnown = true;
    if (payload.workspace && !state.workspace) setWorkspace(payload.workspace);
    if (payload.error) toast(t('toast.error') + payload.error, true);
    renderStatus();
  });
  window.mendora.onWorkspaceSelected((dir) => changeWorkspace(dir).catch((err) => toast(t('toast.error') + err.message, true)));
}

async function changeWorkspace(dir) {
  const resolved = await window.mendora.setWorkspace(dir);
  setWorkspace(resolved);
  state.results = {};
  state.briefs = {};
  state.tree = null;
  state.treeError = null;
  state.treeLoading = false;
  state.treeQuery = '';
  state.selectedFile = null;
  state.file = null;
  state.ai.clients = [];
  state.ai.selected = null;
  const search = $('#treeSearch');
  if (search) search.value = '';
  state.ready = true;
  state.statusKnown = true;
  renderStatus();
  updateStats();
  if (state.view === 'project') loadTree();
  if (state.view === 'ai') loadAiClients();
  renderCurrentView();
  toast(t('toast.workspaceChanged'));
}

async function init() {
  wire();
  let saved = 'en';
  try { saved = localStorage.getItem('mendora-desktop-lang') || 'en'; } catch { /* ignore */ }
  applyLang(saved);
  try {
    const info = await window.mendora.info();
    setWorkspace(info.workspace);
    state.stableServer = info.stableServer || info.serverScript || '';
    state.ready = !!info.ready;
    state.statusKnown = true;
    renderStatus();
    const status = await window.mendora.status();
    state.ready = !!status.ready;
    if (status.workspace) setWorkspace(status.workspace);
    renderStatus();
  } catch (err) {
    state.statusKnown = true;
    renderStatus();
    toast(t('toast.error') + err.message, true);
  }
}

init();
