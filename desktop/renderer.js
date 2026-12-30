'use strict';

const I18N = {
  en: {
    'app.tagline': 'MCP Diagnostics',
    'nav.dashboard': 'Dashboard',
    'nav.scan': 'Project Scan',
    'nav.diagnostics': 'Diagnostics',
    'nav.security': 'Security Audit',
    'nav.report': 'Report',
    'status.starting': 'Starting…',
    'status.ready': 'MCP server ready',
    'status.offline': 'MCP server offline',
    'workspace.label': 'Workspace folder',
    'workspace.browse': 'Browse…',
    'workspace.apply': 'Open',
    'workspace.refresh': 'Re-run current',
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
    'action.run': 'Run',
    'action.runScan': 'Run scan',
    'action.runDiag': 'Run diagnostics',
    'action.runAudit': 'Run audit',
    'action.runReport': 'Generate report',
    'action.running': 'Running…',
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
  },
  fa: {
    'app.tagline': 'تشخیص با MCP',
    'nav.dashboard': 'داشبورد',
    'nav.scan': 'اسکن پروژه',
    'nav.diagnostics': 'تشخیص',
    'nav.security': 'ممیزی امنیتی',
    'nav.report': 'گزارش',
    'status.starting': 'در حال راه‌اندازی…',
    'status.ready': 'سرور MCP آماده است',
    'status.offline': 'سرور MCP قطع است',
    'workspace.label': 'پوشه پروژه',
    'workspace.browse': 'انتخاب…',
    'workspace.apply': 'باز کن',
    'workspace.refresh': 'اجرای مجدد',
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
    'action.run': 'اجرا',
    'action.runScan': 'اجرای اسکن',
    'action.runDiag': 'اجرای تشخیص',
    'action.runAudit': 'اجرای ممیزی',
    'action.runReport': 'ساخت گزارش',
    'action.running': 'در حال اجرا…',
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
  scan: 'nav.scan',
  diagnostics: 'nav.diagnostics',
  security: 'nav.security',
  report: 'nav.report',
};

const state = {
  lang: 'en',
  view: 'dashboard',
  workspace: '',
  results: {},
  running: new Set(),
  ready: false,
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

let toastTimer = null;
function toast(message, isError = false) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.toggle('error', isError);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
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
  renderStatus();
  renderCurrentView();
  updateStats();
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
  renderCurrentView();
}

function renderCurrentView() {
  if (state.view === 'dashboard') return;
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
    flushList();
    out.push(`<p>${inline(line)}</p>`);
  }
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
    if (tool === 'mendora_generate_report') {
      // A report also gives us fresh diagnostics/security data to show.
      // (Kept intentionally light: only the report view is populated here.)
    }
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
  } else if (view === 'report') {
    const existing = state.results.report;
    if (existing && existing.reportPath) {
      try {
        await window.mendora.call('mendora_generate_report', { lang: state.lang }, state.lang).then((r) => {
          state.results.report = r;
          renderCurrentView();
        });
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
// Wiring
// ---------------------------------------------------------------------------
function wire() {
  $$('.nav-item').forEach((btn) => btn.addEventListener('click', () => showView(btn.dataset.view)));
  $$('.run-btn').forEach((btn) => btn.addEventListener('click', () => runTool(btn.dataset.tool)));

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
    try {
      await navigator.clipboard.writeText(md);
      toast(t('out.copied'));
    } catch (err) {
      toast(t('toast.error') + err.message, true);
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
  state.ready = true;
  state.statusKnown = true;
  renderStatus();
  updateStats();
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
