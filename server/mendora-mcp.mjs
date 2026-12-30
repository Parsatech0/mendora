#!/usr/bin/env node
/**
 * Mendora MCP server (lightweight, zero dependencies).
 *
 * Speaks newline-delimited JSON-RPC over STDIO (MCP stdio transport).
 * Tools:
 *   - mendora_scan_project       : detect languages, files, scripts, git state
 *   - mendora_collect_diagnostics: package.json, missing files, JS syntax, TODOs
 *   - mendora_security_audit     : secrets, .env files, risky patterns (redacted)
 *   - mendora_generate_report    : bilingual (EN/FA) markdown report saved to MENDORA_HOME
 *
 * Everything is read-only with respect to the workspace. Any path argument is
 * resolved inside MENDORA_WORKSPACE (or the current working directory).
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const VERSION = '0.1.0';
const SERVER_NAME = 'mendora';
const IGNORED_DIRS = new Set([
  'node_modules', '.git', 'dist', 'build', 'out', 'release', '.next', '.nuxt',
  '.turbo', '.cache', 'coverage', '.venv', 'venv', '__pycache__', '.idea', '.vscode',
]);
const MAX_SCAN_FILES = 5000;
const MAX_SYNTAX_FILES = 150;
const LANG_BY_EXT = {
  '.js': 'JavaScript', '.mjs': 'JavaScript', '.cjs': 'JavaScript', '.jsx': 'JavaScript',
  '.ts': 'TypeScript', '.tsx': 'TypeScript', '.mts': 'TypeScript', '.cts': 'TypeScript',
  '.py': 'Python', '.rb': 'Ruby', '.go': 'Go', '.rs': 'Rust', '.java': 'Java',
  '.kt': 'Kotlin', '.swift': 'Swift', '.c': 'C', '.h': 'C', '.cpp': 'C++', '.hpp': 'C++',
  '.cs': 'C#', '.php': 'PHP', '.html': 'HTML', '.htm': 'HTML', '.css': 'CSS',
  '.scss': 'SCSS', '.less': 'Less', '.json': 'JSON', '.md': 'Markdown', '.yml': 'YAML',
  '.yaml': 'YAML', '.toml': 'TOML', '.sh': 'Shell', '.ps1': 'PowerShell', '.sql': 'SQL',
  '.vue': 'Vue', '.svelte': 'Svelte',
};

const SECRET_PATTERNS = [
  { id: 'aws-access-key', severity: 'high', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { id: 'github-token', severity: 'high', re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b|\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { id: 'private-key', severity: 'high', re: /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/ },
  { id: 'slack-token', severity: 'high', re: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { id: 'openai-key', severity: 'high', re: /\bsk-[A-Za-z0-9_-]{20,}\b/ },
  { id: 'google-api-key', severity: 'high', re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { id: 'hardcoded-credential', severity: 'medium', re: /(?:password|passwd|pwd|secret|api[_-]?key|auth[_-]?token|access[_-]?token)\s*[:=]\s*['"`][^'"`\s]{6,}['"`]/i },
];
const RISKY_PATTERNS = [
  { id: 'eval-usage', severity: 'medium', re: /\beval\s*\(/ },
  { id: 'new-function', severity: 'medium', re: /\bnew\s+Function\s*\(/ },
  { id: 'child-process-exec', severity: 'low', re: /\bexec(?:Sync)?\s*\(\s*(?:['"`][^'"`]*['"`]\s*\+|[A-Za-z_$])/ },
  { id: 'document-write', severity: 'low', re: /\bdocument\.write\s*\(/ },
  { id: 'http-url', severity: 'low', re: /http:\/\/(?!localhost|127\.0\.0\.1|0\.0\.0\.0)/ },
];
const TEXT_EXTS = new Set([
  '.js', '.mjs', '.cjs', '.jsx', '.ts', '.tsx', '.py', '.rb', '.go', '.rs', '.java', '.kt',
  '.php', '.html', '.htm', '.css', '.scss', '.json', '.md', '.yml', '.yaml', '.toml', '.sh',
  '.ps1', '.sql', '.vue', '.svelte', '.env', '.txt', '.xml', '.ini', '.conf',
]);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function workspaceRoot() {
  return path.resolve(process.env.MENDORA_WORKSPACE || process.cwd());
}
function homeDir() {
  return path.resolve(process.env.MENDORA_HOME || path.join(os.homedir(), '.mendora'));
}
function locale() {
  return (process.env.MENDORA_LANG || 'en').toLowerCase().startsWith('fa') ? 'fa' : 'en';
}
function resolveTarget(input) {
  const root = workspaceRoot();
  const target = input ? path.resolve(root, input) : root;
  const rel = path.relative(root, target);
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error(`Path "${input}" is outside the workspace (${root}).`);
  }
  return target;
}
function relPath(root, file) {
  return path.relative(root, file).split(path.sep).join('/');
}
function redact(line) {
  return line.replace(/[A-Za-z0-9_\-./+=]{6,}/g, (m) => (m.length > 8 ? m.slice(0, 3) + '…' + m.slice(-2) : '•••'));
}
async function walk(root) {
  const files = [];
  const dirs = [];
  let truncated = false;
  async function visit(dir) {
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (files.length >= MAX_SCAN_FILES) {
        truncated = true;
        return;
      }
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (IGNORED_DIRS.has(entry.name)) continue;
        dirs.push(full);
        await visit(full);
      } else if (entry.isFile()) {
        files.push(full);
      }
    }
  }
  await visit(root);
  return { files, dirs, truncated };
}
async function readText(file, limit = 512 * 1024) {
  try {
    const stat = await fs.stat(file);
    if (stat.size > limit * 4) return null;
    return await fs.readFile(file, 'utf8');
  } catch {
    return null;
  }
}
function tableRows(rows) {
  return rows.map((r) => `| ${r.join(' | ')} |`).join('\n');
}

// ---------------------------------------------------------------------------
// Tools
// ---------------------------------------------------------------------------
async function scanProject({ path: subPath } = {}) {
  const root = resolveTarget(subPath);
  const stat = await fs.stat(root).catch(() => null);
  if (!stat || !stat.isDirectory()) throw new Error(`Directory not found: ${root}`);
  const { files, dirs, truncated } = await walk(root);
  const languages = {};
  let totalBytes = 0;
  let totalLines = 0;
  let textFiles = 0;
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const lang = LANG_BY_EXT[ext];
    if (lang) languages[lang] = (languages[lang] || 0) + 1;
    try {
      const s = await fs.stat(file);
      totalBytes += s.size;
      if (TEXT_EXTS.has(ext) && s.size <= 256 * 1024) {
        const text = await fs.readFile(file, 'utf8');
        totalLines += text.split(/\r?\n/).length;
        textFiles += 1;
      }
    } catch {
      /* ignore unreadable files */
    }
  }
  const topLevel = (await fs.readdir(root, { withFileTypes: true }))
    .filter((e) => !IGNORED_DIRS.has(e.name))
    .map((e) => (e.isDirectory() ? e.name + '/' : e.name))
    .sort();
  const info = {
    root,
    name: path.basename(root),
    isGitRepo: await fs.stat(path.join(root, '.git')).then(() => true).catch(() => false),
    totalFiles: files.length,
    textFiles,
    totalLines,
    totalBytes,
    directories: dirs.length,
    languages: Object.fromEntries(Object.entries(languages).sort((a, b) => b[1] - a[1])),
    topLevel,
    packageManager: null,
    scripts: {},
    dependencies: [],
    devDependencies: [],
    truncated,
  };
  for (const [lock, pm] of [['pnpm-lock.yaml', 'pnpm'], ['yarn.lock', 'yarn'], ['package-lock.json', 'npm'], ['bun.lockb', 'bun']]) {
    if (await fs.stat(path.join(root, lock)).then(() => true).catch(() => false)) {
      info.packageManager = pm;
      break;
    }
  }
  const pkgRaw = await readText(path.join(root, 'package.json'), 256 * 1024).catch(() => null);
  if (pkgRaw) {
    try {
      const pkg = JSON.parse(pkgRaw);
      info.packageName = pkg.name || null;
      info.packageVersion = pkg.version || null;
      info.scripts = pkg.scripts && typeof pkg.scripts === 'object' ? pkg.scripts : {};
      info.dependencies = Object.keys(pkg.dependencies || {});
      info.devDependencies = Object.keys(pkg.devDependencies || {});
    } catch {
      info.packageJsonInvalid = true;
    }
  }
  return info;
}

async function collectDiagnostics({ path: subPath } = {}) {
  const root = resolveTarget(subPath);
  const scan = await scanProject({ path: subPath });
  const issues = [];
  const add = (severity, code, message, file) => issues.push({ severity, code, message, ...(file ? { file } : {}) });

  const pkgPath = path.join(root, 'package.json');
  const pkgRaw = await readText(pkgPath);
  if (pkgRaw) {
    try {
      const pkg = JSON.parse(pkgRaw);
      if (!pkg.name) add('low', 'package-no-name', 'package.json has no "name" field.', 'package.json');
      if (!pkg.version) add('low', 'package-no-version', 'package.json has no "version" field.', 'package.json');
      const scripts = pkg.scripts || {};
      const hasTests = Object.keys(scripts).some((k) => /test|check|lint/i.test(k));
      if (!hasTests) add('medium', 'no-test-script', 'No test/lint/check script found in package.json.', 'package.json');
      if (pkg.dependencies && pkg.dependencies['node-sass']) add('high', 'deprecated-dep', 'Dependency "node-sass" is deprecated.', 'package.json');
    } catch (err) {
      add('high', 'package-json-invalid', `Invalid package.json: ${err.message}`, 'package.json');
    }
  }

  const exists = async (name) => fs.stat(path.join(root, name)).then(() => true).catch(() => false);
  if (!(await exists('README.md')) && !(await exists('readme.md')) && !(await exists('README'))) add('low', 'missing-readme', 'No README file found.');
  if (!(await exists('.gitignore'))) add('low', 'missing-gitignore', 'No .gitignore file found.');
  if (!scan.isGitRepo) add('info', 'no-git', 'Directory is not a git repository (no .git).');

  const { files } = await walk(root);
  const scriptFiles = files.filter((f) => /\.(?:js|mjs|cjs)$/i.test(f)).slice(0, MAX_SYNTAX_FILES);
  for (const file of scriptFiles) {
    try {
      await execFileAsync(process.execPath, ['--check', file], { timeout: 5000, windowsHide: true });
    } catch (err) {
      const msg = String(err.stderr || err.message || '').split(/\r?\n/).filter(Boolean).slice(0, 3).join(' ');
      add('high', 'syntax-error', `JavaScript syntax error: ${msg.slice(0, 240)}`, relPath(root, file));
    }
  }

  let todoCount = 0;
  const todoFiles = [];
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!TEXT_EXTS.has(ext)) continue;
    const text = await readText(file, 128 * 1024);
    if (!text) continue;
    const matches = text.match(/\b(?:TODO|FIXME|HACK)\b/g);
    if (matches) {
      todoCount += matches.length;
      if (todoFiles.length < 25) todoFiles.push({ file: relPath(root, file), count: matches.length });
    }
  }
  if (todoCount > 0) add('info', 'todo-markers', `${todoCount} TODO/FIXME/HACK marker(s) found.`, undefined);

  const summary = {
    total: issues.length,
    high: issues.filter((i) => i.severity === 'high').length,
    medium: issues.filter((i) => i.severity === 'medium').length,
    low: issues.filter((i) => i.severity === 'low').length,
    info: issues.filter((i) => i.severity === 'info').length,
  };
  return { root, summary, issues, todos: { count: todoCount, files: todoFiles }, scannedScripts: scriptFiles.length };
}

async function securityAudit({ path: subPath } = {}) {
  const root = resolveTarget(subPath);
  const { files } = await walk(root);
  const findings = [];
  for (const file of files) {
    const base = path.basename(file).toLowerCase();
    const rel = relPath(root, file);
    if (base === '.env' || /^\.env\.(?!example|sample|template)/.test(base)) {
      findings.push({ severity: 'high', id: 'env-file-present', file: rel, message: 'Environment file found in project (may contain secrets — ensure it is git-ignored).' });
    }
    if (/\.(pem|key|p12|pfx|jks)$/i.test(base)) {
      findings.push({ severity: 'high', id: 'key-file-present', file: rel, message: 'Private key / certificate file found in project.' });
    }
    const ext = path.extname(file).toLowerCase();
    if (!TEXT_EXTS.has(ext) && base !== '.env') continue;
    const text = await readText(file, 256 * 1024);
    if (!text) continue;
    const lines = text.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.length > 600) continue;
      for (const p of SECRET_PATTERNS) {
        if (p.re.test(line)) findings.push({ severity: p.severity, id: p.id, file: rel, line: i + 1, message: 'Possible hardcoded secret detected.', evidence: redact(line.trim()).slice(0, 120) });
      }
      for (const p of RISKY_PATTERNS) {
        if (p.re.test(line)) findings.push({ severity: p.severity, id: p.id, file: rel, line: i + 1, message: 'Risky code pattern detected.' });
      }
    }
  }
  const dedup = new Map();
  for (const f of findings) dedup.set(`${f.id}:${f.file}:${f.line || 0}`, f);
  const list = [...dedup.values()].sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.severity] - { high: 0, medium: 1, low: 2 }[b.severity]));
  return {
    root,
    summary: {
      total: list.length,
      high: list.filter((f) => f.severity === 'high').length,
      medium: list.filter((f) => f.severity === 'medium').length,
      low: list.filter((f) => f.severity === 'low').length,
    },
    findings: list,
    filesScanned: files.length,
  };
}

function buildReportMarkdown(scan, diag, sec, lang, timestamp) {
  const fa = lang === 'fa';
  const lines = [];
  lines.push(fa ? `# گزارش تشخیص پروژه مندورا` : `# Mendora Project Diagnostic Report`);
  lines.push('');
  lines.push(fa ? `- **تاریخ:** ${timestamp}` : `- **Date:** ${timestamp}`);
  lines.push(fa ? `- **پروژه:** \`${scan.name}\`` : `- **Project:** \`${scan.name}\``);
  lines.push(fa ? `- **مسیر:** \`${scan.root}\`` : `- **Path:** \`${scan.root}\``);
  lines.push('');
  lines.push(fa ? `## ۱. خلاصه پروژه` : `## 1. Project summary`);
  lines.push('');
  const langRows = Object.entries(scan.languages).slice(0, 8).map(([k, v]) => [k, String(v)]);
  lines.push(fa ? `| زبان | تعداد فایل |` : `| Language | Files |`);
  lines.push(`| --- | --- |`);
  if (langRows.length) lines.push(tableRows(langRows));
  else lines.push(fa ? `| — | — |` : `| — | — |`);
  lines.push('');
  lines.push(fa
    ? `- فایل‌ها: ${scan.totalFiles} (متن: ${scan.textFiles}) — خطوط: ${scan.totalLines} — حجم: ${(scan.totalBytes / 1024).toFixed(1)} KB`
    : `- Files: ${scan.totalFiles} (text: ${scan.textFiles}) — Lines: ${scan.totalLines} — Size: ${(scan.totalBytes / 1024).toFixed(1)} KB`);
  lines.push(fa ? `- گیت: ${scan.isGitRepo ? 'بله' : 'خیر'} — مدیر بسته: ${scan.packageManager || 'نامشخص'}` : `- Git repo: ${scan.isGitRepo ? 'yes' : 'no'} — Package manager: ${scan.packageManager || 'unknown'}`);
  if (scan.truncated) lines.push(fa ? `- توجه: اسکن در ${MAX_SCAN_FILES} فایل متوقف شد.` : `- Note: scan stopped at ${MAX_SCAN_FILES} files.`);
  lines.push('');
  lines.push(fa ? `## ۲. تشخیص (${diag.summary.total} مورد)` : `## 2. Diagnostics (${diag.summary.total} issues)`);
  lines.push('');
  lines.push(fa ? `شدت: بالا ${diag.summary.high} · متوسط ${diag.summary.medium} · کم ${diag.summary.low} · اطلاع ${diag.summary.info}` : `Severity: high ${diag.summary.high} · medium ${diag.summary.medium} · low ${diag.summary.low} · info ${diag.summary.info}`);
  lines.push('');
  if (diag.issues.length) {
    lines.push(fa ? `| شدت | کد | پیام | فایل |` : `| Severity | Code | Message | File |`);
    lines.push(`| --- | --- | --- | --- |`);
    lines.push(tableRows(diag.issues.map((i) => [i.severity, i.code, String(i.message).replace(/\|/g, '\\|'), i.file || '—'])));
  } else {
    lines.push(fa ? 'هیچ مشکلی یافت نشد. ✅' : 'No issues found. ✅');
  }
  lines.push('');
  lines.push(fa ? `## ۳. ممیزی امنیتی (${sec.summary.total} مورد)` : `## 3. Security audit (${sec.summary.total} findings)`);
  lines.push('');
  lines.push(fa ? `شدت: بالا ${sec.summary.high} · متوسط ${sec.summary.medium} · کم ${sec.summary.low}` : `Severity: high ${sec.summary.high} · medium ${sec.summary.medium} · low ${sec.summary.low}`);
  lines.push('');
  if (sec.findings.length) {
    lines.push(fa ? `| شدت | شناسه | فایل | خط | توضیح |` : `| Severity | Rule | File | Line | Description |`);
    lines.push(`| --- | --- | --- | --- | --- |`);
    lines.push(tableRows(sec.findings.map((f) => [f.severity, f.id, f.file, f.line ? String(f.line) : '—', String(f.message).replace(/\|/g, '\\|')])));
  } else {
    lines.push(fa ? 'هیچ یافته امنیتی یافت نشد. ✅' : 'No security findings. ✅');
  }
  lines.push('');
  lines.push(fa
    ? `> این گزارش به‌صورت محلی و فقط‌خواندنی تولید شده است. مندورا هیچ فایلی از پروژه را تغییر نداده است.`
    : `> This report was generated locally in read-only mode. Mendora did not modify any project files.`);
  lines.push('');
  return lines.join('\n');
}

async function generateReport({ path: subPath, lang } = {}) {
  const target = subPath || undefined;
  const scan = await scanProject({ path: target });
  const diag = await collectDiagnostics({ path: target });
  const sec = await securityAudit({ path: target });
  const useLang = lang === 'fa' || lang === 'en' ? lang : locale();
  const timestamp = new Date().toISOString();
  const markdown = buildReportMarkdown(scan, diag, sec, useLang, timestamp);
  const dir = path.join(homeDir(), 'reports');
  await fs.mkdir(dir, { recursive: true });
  const stamp = timestamp.replace(/[:.]/g, '-');
  const reportPath = path.join(dir, `report-${stamp}.md`);
  await fs.writeFile(reportPath, markdown, 'utf8');
  await fs.writeFile(path.join(dir, 'latest.md'), markdown, 'utf8');
  return {
    reportPath,
    latestPath: path.join(dir, 'latest.md'),
    lang: useLang,
    generatedAt: timestamp,
    summary: { issues: diag.summary, security: sec.summary },
    markdown,
  };
}

// ---------------------------------------------------------------------------
// MCP surface
// ---------------------------------------------------------------------------
const PROJECT_PATH_SCHEMA = {
  type: 'object',
  properties: {
    path: { type: 'string', description: 'Optional sub-directory inside the workspace. Defaults to the workspace root.' },
  },
  additionalProperties: false,
};
const TOOLS = [
  {
    name: 'mendora_scan_project',
    description: 'Scan a project: languages, file and line counts, git state, package manager, scripts and dependencies. Read-only.',
    inputSchema: PROJECT_PATH_SCHEMA,
  },
  {
    name: 'mendora_collect_diagnostics',
    description: 'Collect static diagnostics: package.json validity, missing README/.gitignore, JS syntax errors, TODO/FIXME markers. Read-only.',
    inputSchema: PROJECT_PATH_SCHEMA,
  },
  {
    name: 'mendora_security_audit',
    description: 'Audit a project for hardcoded secrets, .env/key files and risky code patterns. Evidence is redacted. Read-only.',
    inputSchema: PROJECT_PATH_SCHEMA,
  },
  {
    name: 'mendora_generate_report',
    description: 'Run scan + diagnostics + security audit and save a bilingual (EN/FA) markdown report to MENDORA_HOME/reports.',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Optional sub-directory inside the workspace.' },
        lang: { type: 'string', enum: ['en', 'fa'], description: 'Report language. Defaults to MENDORA_LANG.' },
      },
      additionalProperties: false,
    },
  },
];
const PROMPTS = [
  {
    name: 'full_project_diagnosis',
    description: 'Run scan + diagnostics + security audit and summarize the project health.',
    arguments: [{ name: 'path', description: 'Optional sub-directory inside the workspace.', required: false }],
  },
  {
    name: 'security_review',
    description: 'Run a security audit and produce a bilingual review of the findings.',
    arguments: [{ name: 'path', description: 'Optional sub-directory inside the workspace.', required: false }],
  },
];

async function callTool(name, args = {}) {
  switch (name) {
    case 'mendora_scan_project':
      return scanProject(args);
    case 'mendora_collect_diagnostics':
      return collectDiagnostics(args);
    case 'mendora_security_audit':
      return securityAudit(args);
    case 'mendora_generate_report':
      return generateReport(args);
    default: {
      const err = new Error(`Unknown tool: ${name}`);
      err.code = -32602;
      throw err;
    }
  }
}

async function listResources() {
  const root = workspaceRoot();
  return {
    resources: [
      { uri: 'mendora://project/summary', name: 'Project summary', description: 'Latest scan of the current workspace.', mimeType: 'application/json' },
      { uri: 'mendora://reports/latest', name: 'Latest report', description: 'Latest generated markdown diagnostic report.', mimeType: 'text/markdown' },
    ],
  };
}
async function readResource(uri) {
  if (uri === 'mendora://project/summary') {
    return { contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(await scanProject({}), null, 2) }] };
  }
  if (uri === 'mendora://reports/latest') {
    const file = path.join(homeDir(), 'reports', 'latest.md');
    const text = await readText(file, 1024 * 1024);
    if (!text) {
      return { contents: [{ uri, mimeType: 'text/markdown', text: 'No report has been generated yet. Call mendora_generate_report first.' }] };
    }
    return { contents: [{ uri, mimeType: 'text/markdown', text }] };
  }
  const err = new Error(`Unknown resource: ${uri}`);
  err.code = -32602;
  throw err;
}

async function handleRequest(req) {
  const { method, params = {} } = req;
  switch (method) {
    case 'initialize':
      return {
        protocolVersion: params.protocolVersion || '2024-11-05',
        capabilities: { tools: {}, resources: {}, prompts: {} },
        serverInfo: { name: SERVER_NAME, version: VERSION },
      };
    case 'ping':
      return {};
    case 'tools/list':
      return { tools: TOOLS };
    case 'tools/call': {
      try {
        const result = await callTool(params.name, params.arguments || {});
        return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }], structuredContent: result };
      } catch (err) {
        return { content: [{ type: 'text', text: `Error: ${err.message}` }], isError: true };
      }
    }
    case 'resources/list':
      return listResources();
    case 'resources/read':
      return readResource(params.uri);
    case 'prompts/list':
      return { prompts: PROMPTS };
    case 'prompts/get':
      if (params.name === 'full_project_diagnosis') {
        const p = params.arguments?.path;
        return {
          description: 'Full diagnostic pass',
          messages: [{
            role: 'user',
            content: {
              type: 'text',
              text: `Run mendora_collect_diagnostics${p ? ` with path "${p}"` : ''}, then mendora_security_audit, then mendora_generate_report. Summarize prioritized issues and next actions. Do not claim anything is fixed; this server is read-only.`,
            },
          }],
        };
      }
      if (params.name === 'security_review') {
        return {
          description: 'Security review',
          messages: [{
            role: 'user',
            content: {
              type: 'text',
              text: `Run mendora_security_audit${params.arguments?.path ? ` with path "${params.arguments.path}"` : ''} and review every finding. Group by severity and recommend remediation. Never print full secret values.`,
            },
          }],
        };
      }
      throw Object.assign(new Error(`Unknown prompt: ${params.name}`), { code: -32602 });
    default: {
      const err = new Error(`Method not found: ${method}`);
      err.code = -32601;
      throw err;
    }
  }
}

// ---------------------------------------------------------------------------
// STDIO transport
// ---------------------------------------------------------------------------
function send(message) {
  process.stdout.write(JSON.stringify(message) + '\n');
}
function sendResult(id, result) {
  send({ jsonrpc: '2.0', id, result });
}
function sendError(id, code, message) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}

function startStdioServer() {
  let buffer = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    buffer += chunk;
    let idx;
    while ((idx = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, idx).trim();
      buffer = buffer.slice(idx + 1);
      if (!line) continue;
      let req;
      try {
        req = JSON.parse(line);
      } catch {
        sendError(null, -32700, 'Parse error');
        continue;
      }
      if (req.id === undefined || req.id === null) continue; // notification
      handleRequest(req)
        .then((result) => sendResult(req.id, result))
        .catch((err) => sendError(req.id, err.code && Number.isInteger(err.code) && err.code < 0 ? err.code : -32603, err.message || 'Internal error'));
    }
  });
  process.stdin.on('end', () => process.exit(0));
  process.stderr.write(`[mendora] MCP server v${VERSION} ready over STDIO (workspace: ${workspaceRoot()})\n`);
}

// CLI helper: node server/mendora-mcp.mjs --scan <dir> | --report <dir> [--lang fa]
const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) {
  process.stdout.write('Mendora MCP server. Run without arguments to speak MCP over STDIO.\nUsage: node mendora-mcp.mjs [--scan <dir>] [--diagnose <dir>] [--audit <dir>] [--report <dir>] [--lang en|fa]\n');
} else if (argv.length > 0) {
  const flag = argv[0];
  const dir = argv[1] && !argv[1].startsWith('--') ? path.resolve(argv[1]) : undefined;
  const langIdx = argv.indexOf('--lang');
  const lang = langIdx >= 0 ? argv[langIdx + 1] : undefined;
  const run = async () => {
    process.env.MENDORA_WORKSPACE = dir || process.cwd();
    let out;
    if (flag === '--scan') out = await scanProject({});
    else if (flag === '--diagnose') out = await collectDiagnostics({});
    else if (flag === '--audit') out = await securityAudit({});
    else if (flag === '--report') out = await generateReport({ lang });
    else throw new Error(`Unknown flag: ${flag}`);
    process.stdout.write(JSON.stringify(out, null, 2) + '\n');
  };
  run().catch((err) => {
    process.stderr.write(`Error: ${err.message}\n`);
    process.exit(1);
  });
} else {
  startStdioServer();
}
