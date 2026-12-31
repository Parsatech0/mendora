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
 *   - mendora_project_tree       : full workspace tree for AI agents & the desktop explorer
 *   - mendora_read_file          : read a text file (line range, sensitive files blocked)
 *   - mendora_search_code        : plain / regex search across project text files
 *   - mendora_ai_review_brief    : prioritized issue list + ready-to-paste task brief for AI agents
 *   - mendora_ai_client_config   : ready-to-copy MCP configs for OpenCode, Claude Code, Cursor, ...
 *
 * Everything is read-only with respect to the workspace. Any path argument is
 * resolved inside MENDORA_WORKSPACE (or the current working directory).
 * The separate `--install <client>` CLI flag (and the desktop app's explicit
 * "Install" button) is the only thing that writes client config files.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { listClients, installClientConfig, buildClientConfig, stringifyConfig, CLIENT_ORDER, CLIENTS } from './mendora-clients.mjs';

const execFileAsync = promisify(execFile);
const VERSION = '0.2.0';
const SERVER_NAME = 'mendora';
const SELF_PATH = fileURLToPath(import.meta.url);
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
function isSensitiveBase(base) {
  const b = String(base).toLowerCase();
  return b === '.env' || /^\.env\.(?!example|sample|template)/.test(b) || /\.(pem|key|p12|pfx|jks)$/i.test(b);
}
function isIgnoredPath(root, target) {
  const rel = relPath(root, target);
  if (!rel) return false;
  return rel.split('/').some((seg) => IGNORED_DIRS.has(seg));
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

async function projectTree({ path: subPath, depth = 6, maxEntries = 3000 } = {}) {
  const root = resolveTarget(subPath);
  const stat = await fs.stat(root).catch(() => null);
  if (!stat || !stat.isDirectory()) throw new Error(`Directory not found: ${root}`);
  const maxDepth = Math.max(1, Math.min(16, Number.isFinite(depth) ? Math.floor(depth) : 6));
  const limit = Math.max(50, Math.min(MAX_SCAN_FILES, Number.isFinite(maxEntries) ? Math.floor(maxEntries) : 3000));
  let totalFiles = 0;
  let totalDirectories = 0;
  let totalSize = 0;
  let truncated = false;
  let depthLimited = false;

  async function build(dir, level) {
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return [];
    }
    entries = entries.filter((e) => !(e.isDirectory() && IGNORED_DIRS.has(e.name)) && e.name !== '.DS_Store');
    entries.sort((a, b) => {
      const ad = a.isDirectory() ? 0 : 1;
      const bd = b.isDirectory() ? 0 : 1;
      if (ad !== bd) return ad - bd;
      return a.name.localeCompare(b.name, 'en', { sensitivity: 'base', numeric: true });
    });
    const out = [];
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      const rel = relPath(root, full);
      if (entry.isDirectory()) {
        if (totalFiles + totalDirectories >= limit) {
          truncated = true;
          return out;
        }
        totalDirectories += 1;
        const node = { name: entry.name, path: rel, type: 'dir', children: [] };
        if (level < maxDepth) {
          node.children = await build(full, level + 1);
        } else {
          try {
            const children = await fs.readdir(full, { withFileTypes: true });
            if (children.some((c) => !(c.isDirectory() && IGNORED_DIRS.has(c.name)) && c.name !== '.DS_Store')) depthLimited = true;
          } catch {
            /* ignore */
          }
        }
        out.push(node);
      } else if (entry.isFile()) {
        if (totalFiles + totalDirectories >= limit) {
          truncated = true;
          return out;
        }
        let size = 0;
        try {
          size = (await fs.stat(full)).size;
        } catch {
          /* ignore */
        }
        totalFiles += 1;
        totalSize += size;
        out.push({ name: entry.name, path: rel, type: 'file', size });
      }
    }
    return out;
  }

  const tree = await build(root, 0);
  return {
    root,
    name: path.basename(root),
    depth: maxDepth,
    totalFiles,
    totalDirectories,
    totalSize,
    truncated,
    depthLimited,
    tree,
  };
}

async function readProjectFile({ file, startLine, endLine, maxBytes } = {}) {
  if (!file || typeof file !== 'string') throw new Error('"file" is required (path relative to the workspace).');
  const root = workspaceRoot();
  const target = resolveTarget(file);
  const rel = relPath(root, target);
  if (isIgnoredPath(root, target)) throw new Error(`Refusing to read inside an ignored directory: ${rel}`);
  if (isSensitiveBase(path.basename(target))) {
    throw new Error(`Refusing to read sensitive file "${rel}". Use mendora_security_audit for redacted findings instead.`);
  }
  const stat = await fs.stat(target).catch(() => null);
  if (!stat || !stat.isFile()) throw new Error(`File not found: ${rel}`);
  const limit = Math.max(1024, Math.min(512 * 1024, Number.isFinite(maxBytes) ? Math.floor(maxBytes) : 128 * 1024));
  const readLen = Math.min(stat.size, limit);
  const buf = Buffer.alloc(readLen);
  const fh = await fs.open(target, 'r');
  try {
    if (readLen > 0) await fh.read(buf, 0, readLen, 0);
  } finally {
    await fh.close();
  }
  const binary = buf.subarray(0, Math.min(buf.length, 4096)).includes(0);
  const ext = path.extname(target).toLowerCase();
  const language = LANG_BY_EXT[ext] || (ext ? ext.slice(1) : 'text');
  const truncated = stat.size > limit;
  if (binary) {
    return {
      file: rel,
      size: stat.size,
      binary: true,
      truncated,
      language,
      message: 'Binary file — preview is not available.',
    };
  }
  const lines = buf.toString('utf8').split(/\r?\n/);
  let from = Number.isFinite(startLine) && startLine > 0 ? Math.floor(startLine) : 1;
  let to = Number.isFinite(endLine) && endLine >= from ? Math.floor(endLine) : lines.length;
  from = Math.min(from, lines.length);
  to = Math.min(to, lines.length);
  return {
    file: rel,
    size: stat.size,
    language,
    binary: false,
    totalLines: truncated ? null : lines.length,
    truncated,
    startLine: from,
    endLine: to,
    content: lines.slice(from - 1, to).join('\n'),
  };
}

async function searchCode({ query, path: subPath, regex, caseSensitive, maxResults, context } = {}) {
  if (!query || typeof query !== 'string') throw new Error('"query" is required.');
  const root = resolveTarget(subPath);
  const { files } = await walk(root);
  const limit = Math.max(1, Math.min(200, Number.isFinite(maxResults) ? Math.floor(maxResults) : 50));
  const ctx = Math.max(0, Math.min(3, Number.isFinite(context) ? Math.floor(context) : 0));
  let matcher;
  if (regex) {
    try {
      matcher = new RegExp(query, caseSensitive ? 'g' : 'gi');
    } catch (err) {
      throw new Error(`Invalid regular expression: ${err.message}`);
    }
  } else {
    const needle = caseSensitive ? query : query.toLowerCase();
    matcher = { test: (line) => (caseSensitive ? line : line.toLowerCase()).includes(needle) };
  }
  const results = [];
  let totalMatches = 0;
  let filesScanned = 0;
  let truncated = false;
  outer: for (const file of files) {
    if (isSensitiveBase(path.basename(file))) continue;
    const ext = path.extname(file).toLowerCase();
    if (!TEXT_EXTS.has(ext)) continue;
    const text = await readText(file, 128 * 1024);
    if (!text) continue;
    filesScanned += 1;
    const lines = text.split(/\r?\n/);
    const hits = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.length > 2000) continue;
      let matched;
      if (regex) {
        matcher.lastIndex = 0;
        matched = matcher.test(line);
      } else {
        matched = matcher.test(line);
      }
      if (!matched) continue;
      totalMatches += 1;
      const hit = { line: i + 1, text: line.trim().slice(0, 260) };
      if (ctx) {
        hit.before = lines.slice(Math.max(0, i - ctx), i).map((l) => l.slice(0, 240));
        hit.after = lines.slice(i + 1, i + 1 + ctx).map((l) => l.slice(0, 240));
      }
      hits.push(hit);
      if (totalMatches >= limit) {
        truncated = true;
        if (hits.length) results.push({ file: relPath(root, file), matches: hits });
        break outer;
      }
    }
    if (hits.length) results.push({ file: relPath(root, file), matches: hits });
  }
  return {
    root,
    query,
    regex: !!regex,
    totalMatches,
    filesScanned,
    truncated,
    results,
  };
}

const SEVERITY_ORDER = { high: 0, medium: 1, low: 2, info: 3 };

function combineIssues(diag, sec, focus) {
  const items = [];
  if (focus !== 'security') {
    for (const i of diag.issues || []) {
      items.push({
        severity: i.severity || 'info',
        source: 'diagnostics',
        code: i.code || 'issue',
        message: i.message,
        ...(i.file ? { file: i.file } : {}),
      });
    }
  }
  if (focus !== 'diagnostics') {
    for (const f of sec.findings || []) {
      items.push({
        severity: f.severity || 'low',
        source: 'security',
        code: f.id || 'finding',
        message: f.message,
        ...(f.file ? { file: f.file } : {}),
        ...(f.line ? { line: f.line } : {}),
        ...(f.evidence ? { evidence: f.evidence } : {}),
      });
    }
  }
  return items.sort((a, b) => (SEVERITY_ORDER[a.severity] ?? 9) - (SEVERITY_ORDER[b.severity] ?? 9));
}

function buildAiBriefMarkdown(scan, diag, sec, tree, items, lang, focus, timestamp) {
  const fa = lang === 'fa';
  const lines = [];
  const focusLabel = focus === 'security'
    ? (fa ? 'امنیت' : 'security')
    : focus === 'diagnostics'
      ? (fa ? 'تشخیص' : 'diagnostics')
      : (fa ? 'همه موارد' : 'everything');
  lines.push(fa ? '# خلاصه بازبینی هوش مصنوعی مندورا' : '# Mendora AI Review Brief');
  lines.push('');
  lines.push(fa ? `- **تاریخ:** ${timestamp}` : `- **Date:** ${timestamp}`);
  lines.push(fa ? `- **پروژه:** \`${scan.name}\` — \`${scan.root}\`` : `- **Project:** \`${scan.name}\` — \`${scan.root}\``);
  lines.push(fa ? `- **تمرکز:** ${focusLabel}` : `- **Focus:** ${focusLabel}`);
  lines.push('');
  lines.push(fa ? '## ۱. نمای کلی پروژه' : '## 1. Project snapshot');
  lines.push('');
  const langs = Object.entries(scan.languages || {}).slice(0, 6).map(([k, v]) => `${k} (${v})`).join(', ') || '—';
  lines.push(fa ? `- زبان‌ها: ${langs}` : `- Languages: ${langs}`);
  lines.push(fa
    ? `- فایل‌ها: ${scan.totalFiles} — خطوط: ${scan.totalLines} — حجم: ${(scan.totalBytes / 1024).toFixed(1)} KB`
    : `- Files: ${scan.totalFiles} — Lines: ${scan.totalLines} — Size: ${(scan.totalBytes / 1024).toFixed(1)} KB`);
  lines.push(fa
    ? `- گیت: ${scan.isGitRepo ? 'بله' : 'خیر'} — مدیر بسته: ${scan.packageManager || 'نامشخص'}${scan.packageName ? ` — پکیج: ${scan.packageName}@${scan.packageVersion || '0.0.0'}` : ''}`
    : `- Git repo: ${scan.isGitRepo ? 'yes' : 'no'} — Package manager: ${scan.packageManager || 'unknown'}${scan.packageName ? ` — Package: ${scan.packageName}@${scan.packageVersion || '0.0.0'}` : ''}`);
  const scripts = Object.entries(scan.scripts || {}).slice(0, 8);
  if (scripts.length) {
    lines.push(fa
      ? `- اسکریپت‌ها: ${scripts.map(([k, v]) => `\`${k}\` → \`${v}\``).join(' · ')}`
      : `- Scripts: ${scripts.map(([k, v]) => `\`${k}\` → \`${v}\``).join(' · ')}`);
  }
  lines.push('');
  lines.push(fa ? '## ۲. ساختار (خلاصه)' : '## 2. Structure (trimmed)');
  lines.push('');
  const treeLines = [];
  (function flatten(nodes, level) {
    for (const n of nodes || []) {
      if (treeLines.length >= 120) return;
      treeLines.push(`${'  '.repeat(level)}${n.name}${n.type === 'dir' ? '/' : ''}`);
      if (n.type === 'dir' && n.children) flatten(n.children, level + 1);
    }
  })(tree.tree, 0);
  lines.push('```text');
  lines.push(...(treeLines.length ? treeLines : ['(empty)']));
  if (tree.truncated || treeLines.length >= 120) lines.push('…');
  lines.push('```');
  lines.push('');
  lines.push(fa ? `## ۳. مشکلات برای بررسی (${items.length})` : `## 3. Issues to review (${items.length})`);
  lines.push('');
  if (!items.length) {
    lines.push(fa
      ? 'مشکل مشخصی پیدا نشد. با این حال یک بازبینی سریع کد، پیکربندی و تست‌ها توصیه می‌شود.'
      : 'No concrete issues were found. Still do a quick sanity review of the code, configuration and tests.');
  } else {
    const shown = items.slice(0, 80);
    for (const it of shown) {
      const loc = it.file ? ` — \`${it.file}${it.line ? ':' + it.line : ''}\`` : '';
      lines.push(`- **[${it.severity}]** \`${it.source}:${it.code}\` — ${String(it.message).replace(/\s+/g, ' ')}${loc}`);
    }
    if (items.length > shown.length) {
      lines.push(fa
        ? `- … و ${items.length - shown.length} مورد دیگر (فهرست کامل را با \`mendora_collect_diagnostics\` و \`mendora_security_audit\` بگیر).`
        : `- … and ${items.length - shown.length} more (call \`mendora_collect_diagnostics\` and \`mendora_security_audit\` for the full lists).`);
    }
  }
  lines.push('');
  lines.push(fa ? '## ۴. ابزارهای مندورا در اختیار تو' : '## 4. Mendora tools available to you');
  lines.push('');
  lines.push('- `mendora_project_tree` — full project tree (`path`, `depth`, `maxEntries`).');
  lines.push('- `mendora_read_file` — read a text file (`file`, optional `startLine`, `endLine`, `maxBytes`). Sensitive files such as `.env` and private keys are blocked.');
  lines.push('- `mendora_search_code` — plain or regex search across text files (`query`, `regex`, `path`, `caseSensitive`, `context`, `maxResults`).');
  lines.push('- `mendora_collect_diagnostics` / `mendora_security_audit` — fresh issue and finding lists.');
  lines.push('- `mendora_generate_report` — write a fresh bilingual markdown report to MENDORA_HOME/reports.');
  lines.push('');
  lines.push(fa ? '## ۵. وظیفه تو' : '## 5. Your task');
  lines.push('');
  const tasksFa = [
    'برای هر مورد مهم، فایل مربوطه را با `mendora_read_file` یا `mendora_search_code` بررسی کن و فقط بعد از تأیید در کد آن را معتبر بدان.',
    focus === 'security'
      ? 'اولویت را روی یافته‌های امنیتی بگذار: علت، ریسک و راه‌حل امن هر مورد را توضیح بده.'
      : focus === 'diagnostics'
        ? 'اولویت را روی خطاهای نحوی، پیکربندی ناقص و نشانه‌های TODO بگذار.'
        : 'ابتدا موارد با شدت high، سپس medium و بعد low را بررسی کن.',
    'تغییرات را حداقلی و دقیق اعمال کن؛ ساختار پروژه و سبک کد فعلی را حفظ کن.',
    'هرگز مقدار کامل اسرار یا محتوای فایل‌های `.env` را چاپ نکن.',
    'در پایان تست‌ها یا اسکریپت check پروژه را اجرا کن و تغییرات را به‌صورت فهرست فایل‌ها، دلیل تغییر و موارد باقی‌مانده خلاصه کن.',
  ];
  const tasksEn = [
    'Verify each significant issue in the actual source with `mendora_read_file` or `mendora_search_code` before treating it as real.',
    focus === 'security'
      ? 'Prioritize security findings: explain the cause, the risk and a safe fix for each one.'
      : focus === 'diagnostics'
        ? 'Prioritize syntax errors, broken configuration and TODO markers.'
        : 'Start with high severity issues, then medium, then low.',
    'Apply minimal, focused changes and follow the existing project structure and style.',
    'Never print full secret values or the contents of `.env` files.',
    'Run the project tests or check script at the end, then summarize changed files, what changed and why, and anything left unresolved.',
  ];
  (fa ? tasksFa : tasksEn).forEach((line, i) => lines.push(`${i + 1}. ${line}`));
  lines.push('');
  return lines.join('\n');
}

async function aiReviewBrief({ path: subPath, lang, focus } = {}) {
  const target = subPath || undefined;
  const useLang = lang === 'fa' || lang === 'en' ? lang : locale();
  const useFocus = focus === 'security' || focus === 'diagnostics' ? focus : 'all';
  const [scan, diag, sec, tree] = await Promise.all([
    scanProject({ path: target }),
    collectDiagnostics({ path: target }),
    securityAudit({ path: target }),
    projectTree({ path: target, depth: 3, maxEntries: 1200 }),
  ]);
  const timestamp = new Date().toISOString();
  const items = combineIssues(diag, sec, useFocus);
  const markdown = buildAiBriefMarkdown(scan, diag, sec, tree, items, useLang, useFocus, timestamp);
  return {
    generatedAt: timestamp,
    lang: useLang,
    focus: useFocus,
    summary: {
      issues: items.length,
      high: items.filter((i) => i.severity === 'high').length,
      medium: items.filter((i) => i.severity === 'medium').length,
      low: items.filter((i) => i.severity === 'low').length,
      info: items.filter((i) => i.severity === 'info').length,
    },
    issues: items.slice(0, 200),
    markdown,
  };
}

async function aiClientConfig() {
  const root = workspaceRoot();
  const serverPath = process.env.MENDORA_SERVER_PATH || SELF_PATH;
  const clients = await listClients({
    workspace: root,
    serverPath,
    nodePath: 'node',
    lang: locale(),
  });
  return {
    workspace: root,
    serverPath,
    clients: clients.map((c) => ({
      id: c.id,
      name: c.name,
      scope: c.scope,
      format: c.format,
      installable: c.installable,
      configPath: c.configPath,
      note: c.note,
      docs: c.docs,
      configured: c.configured,
      fileExists: c.fileExists,
      content: c.content,
    })),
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
  {
    name: 'mendora_project_tree',
    description: 'Return the full project tree (directories and files with sizes) for navigating or explaining the codebase. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Optional sub-directory inside the workspace.' },
        depth: { type: 'number', description: 'Maximum directory depth (1-16). Defaults to 6.' },
        maxEntries: { type: 'number', description: 'Maximum number of tree entries (50-5000). Defaults to 3000.' },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'mendora_read_file',
    description: 'Read a text file from the workspace (optionally a line range). Binary files, .env files, private keys and ignored directories are refused. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        file: { type: 'string', description: 'File path relative to the workspace root.' },
        startLine: { type: 'number', description: 'Optional first line to return (1-based).' },
        endLine: { type: 'number', description: 'Optional last line to return (inclusive).' },
        maxBytes: { type: 'number', description: 'Maximum bytes to read (1 KB - 512 KB). Defaults to 128 KB.' },
      },
      required: ['file'],
      additionalProperties: false,
    },
  },
  {
    name: 'mendora_search_code',
    description: 'Search project text files for a plain string or regular expression and return matching lines with optional surrounding context. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Text or regular expression to search for.' },
        path: { type: 'string', description: 'Optional sub-directory inside the workspace.' },
        regex: { type: 'boolean', description: 'Treat query as a regular expression. Defaults to false.' },
        caseSensitive: { type: 'boolean', description: 'Case-sensitive matching. Defaults to false.' },
        context: { type: 'number', description: 'Number of surrounding context lines per match (0-3). Defaults to 0.' },
        maxResults: { type: 'number', description: 'Maximum number of matching lines (1-200). Defaults to 50.' },
      },
      required: ['query'],
      additionalProperties: false,
    },
  },
  {
    name: 'mendora_ai_review_brief',
    description: 'Build an AI-ready review brief: prioritized diagnostics + security issues, a trimmed project tree, and concrete instructions for an AI coding agent. Pass the returned markdown to opencode, Claude Code, Cursor, Codex, etc. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Optional sub-directory inside the workspace.' },
        lang: { type: 'string', enum: ['en', 'fa'], description: 'Brief language. Defaults to MENDORA_LANG.' },
        focus: { type: 'string', enum: ['all', 'security', 'diagnostics'], description: 'Which issues to include. Defaults to all.' },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'mendora_ai_client_config',
    description: 'Return ready-to-copy MCP client configs (OpenCode, Claude Code, Cursor, VS Code, Gemini CLI, Codex, Windsurf, Claude Desktop) pointing at this server. Read-only.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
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
  {
    name: 'fix_issues_with_ai',
    description: 'Hand the project issues to the AI agent: review, verify in source and fix them one by one.',
    arguments: [
      { name: 'path', description: 'Optional sub-directory inside the workspace.', required: false },
      { name: 'focus', description: 'all, security or diagnostics (default: all).', required: false },
    ],
  },
  {
    name: 'explain_project',
    description: 'Explain the project architecture, entry points and scripts using the tree and source files.',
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
    case 'mendora_project_tree':
      return projectTree(args);
    case 'mendora_read_file':
      return readProjectFile(args);
    case 'mendora_search_code':
      return searchCode(args);
    case 'mendora_ai_review_brief':
      return aiReviewBrief(args);
    case 'mendora_ai_client_config':
      return aiClientConfig(args);
    default: {
      const err = new Error(`Unknown tool: ${name}`);
      err.code = -32602;
      throw err;
    }
  }
}

async function listResources() {
  return {
    resources: [
      { uri: 'mendora://project/summary', name: 'Project summary', description: 'Latest scan of the current workspace.', mimeType: 'application/json' },
      { uri: 'mendora://project/tree', name: 'Project tree', description: 'Project tree of the current workspace (ignored folders excluded).', mimeType: 'application/json' },
      { uri: 'mendora://project/issues', name: 'Project issues', description: 'Combined diagnostics and security findings for the current workspace.', mimeType: 'application/json' },
      { uri: 'mendora://agents/config', name: 'AI agent configs', description: 'Ready-to-copy MCP client configurations for AI coding tools.', mimeType: 'application/json' },
      { uri: 'mendora://reports/latest', name: 'Latest report', description: 'Latest generated markdown diagnostic report.', mimeType: 'text/markdown' },
    ],
  };
}
async function readResource(uri) {
  if (uri === 'mendora://project/summary') {
    return { contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(await scanProject({}), null, 2) }] };
  }
  if (uri === 'mendora://project/tree') {
    return { contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(await projectTree({ depth: 6 }), null, 2) }] };
  }
  if (uri === 'mendora://project/issues') {
    const [diagnostics, security] = await Promise.all([collectDiagnostics({}), securityAudit({})]);
    return { contents: [{ uri, mimeType: 'application/json', text: JSON.stringify({ diagnostics, security }, null, 2) }] };
  }
  if (uri === 'mendora://agents/config') {
    return { contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(await aiClientConfig(), null, 2) }] };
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
        instructions: [
          'Mendora is a local, read-only project diagnostics server.',
          'Start with mendora_ai_review_brief to get a prioritized issue list and a task brief, then use mendora_project_tree, mendora_read_file and mendora_search_code to inspect source files.',
          'Never print secrets. .env files, private keys and ignored directories are blocked from reading.',
        ].join(' '),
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
      if (params.name === 'fix_issues_with_ai') {
        const p = params.arguments?.path;
        const focus = ['all', 'security', 'diagnostics'].includes(params.arguments?.focus) ? params.arguments.focus : 'all';
        return {
          description: 'Fix project issues with the help of this AI agent',
          messages: [{
            role: 'user',
            content: {
              type: 'text',
              text: [
                `Call mendora_ai_review_brief with focus "${focus}"${p ? ` and path "${p}"` : ''} and follow its task list.`,
                'For each significant issue, verify it in the real source with mendora_project_tree / mendora_read_file / mendora_search_code before editing.',
                'Then apply minimal fixes, run the project tests or check script, and summarize changed files, why each changed, and anything left unresolved.',
                'Never print full secret values or the contents of .env files.',
              ].join(' '),
            },
          }],
        };
      }
      if (params.name === 'explain_project') {
        return {
          description: 'Explain project architecture and entry points',
          messages: [{
            role: 'user',
            content: {
              type: 'text',
              text: `Run mendora_scan_project${params.arguments?.path ? ` with path "${params.arguments.path}"` : ''}, fetch mendora_project_tree, and read the key entry files (package.json or equivalent) with mendora_read_file. Explain the project architecture, entry points, scripts, dependencies and anything that looks risky. Answer in the language the user writes in.`,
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

// CLI helper:
//   node mendora-mcp.mjs --scan|--diagnose|--audit|--report|--tree|--brief [<dir>] [--lang en|fa]
//   node mendora-mcp.mjs --search <dir> <query> [--regex]
//   node mendora-mcp.mjs --clients [<dir>]
//   node mendora-mcp.mjs --config <client> [<dir>] [--lang en|fa]
//   node mendora-mcp.mjs --install <client> [<dir>] [--lang en|fa]
const HELP = `Mendora MCP server v${VERSION}. Run without arguments to speak MCP over STDIO.

Usage:
  node mendora-mcp.mjs                                       start MCP server (STDIO)
  node mendora-mcp.mjs --scan <dir>                          project scan
  node mendora-mcp.mjs --diagnose <dir>                      diagnostics
  node mendora-mcp.mjs --audit <dir>                         security audit
  node mendora-mcp.mjs --report <dir> [--lang en|fa]         markdown report
  node mendora-mcp.mjs --tree <dir> [--depth N]              project tree JSON
  node mendora-mcp.mjs --search <dir> <query> [--regex]      search text files
  node mendora-mcp.mjs --brief <dir> [--lang en|fa] [--focus all|security|diagnostics]
                                                             AI review brief
  node mendora-mcp.mjs --clients [<dir>]                     supported AI clients + status
  node mendora-mcp.mjs --config <client> [<dir>] [--lang en|fa]
                                                             print ready-to-copy config
  node mendora-mcp.mjs --install <client> [<dir>] [--lang en|fa]
                                                             merge Mendora into a project-local
                                                             client config (opencode, claude,
                                                             cursor, vscode, gemini)
  clients: ${CLIENT_ORDER.join(', ')}
`;
const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) {
  process.stdout.write(HELP);
} else if (argv.length > 0) {
  const flag = argv[0];
  const valueOf = (name) => {
    const idx = argv.indexOf(name);
    return idx >= 0 && argv[idx + 1] && !argv[idx + 1].startsWith('--') ? argv[idx + 1] : undefined;
  };
  const lang = valueOf('--lang');
  const positional = (start) => argv.slice(start).filter((a, i, arr) => !a.startsWith('--') && !(i > 0 && arr[i - 1] === '--lang'));
  const dirFrom = (index) => {
    const candidate = positional(index)[0];
    return candidate ? path.resolve(candidate) : undefined;
  };
  const clientOpts = (workspace) => ({
    workspace: workspace || process.cwd(),
    serverPath: SELF_PATH,
    nodePath: 'node',
    lang,
  });
  const run = async () => {
    if (flag === '--clients') {
      const workspace = dirFrom(1);
      const list = await listClients(clientOpts(workspace));
      const out = list.map((c) => ({
        id: c.id,
        name: c.name,
        scope: c.scope,
        format: c.format,
        installable: c.installable,
        configPath: c.configPath,
        configured: c.configured,
        fileExists: c.fileExists,
        note: c.note,
        docs: c.docs,
        content: c.content,
      }));
      process.stdout.write(JSON.stringify({ workspace: workspace || process.cwd(), clients: out }, null, 2) + '\n');
      return;
    }
    if (flag === '--config' || flag === '--install') {
      const clientId = positional(1)[0];
      if (!clientId) throw new Error(`${flag} needs a client id. Known clients: ${CLIENT_ORDER.join(', ')}`);
      if (!CLIENTS[clientId]) throw new Error(`Unknown client: ${clientId}. Known clients: ${CLIENT_ORDER.join(', ')}`);
      const workspace = dirFrom(2) || process.cwd();
      if (flag === '--config') {
        const built = buildClientConfig(clientId, clientOpts(workspace));
        process.stdout.write(stringifyConfig(clientId, built));
      } else {
        const result = await installClientConfig(clientId, clientOpts(workspace));
        process.stdout.write(`${result.created ? 'Created' : 'Updated'} ${result.relPath} (${result.name})\n\n${result.content}`);
      }
      return;
    }
    const dir = dirFrom(1);
    process.env.MENDORA_WORKSPACE = dir || process.cwd();
    let out;
    if (flag === '--scan') out = await scanProject({});
    else if (flag === '--diagnose') out = await collectDiagnostics({});
    else if (flag === '--audit') out = await securityAudit({});
    else if (flag === '--report') out = await generateReport({ lang });
    else if (flag === '--tree') {
      const depth = Number(valueOf('--depth'));
      out = await projectTree({ depth: Number.isFinite(depth) ? depth : 8 });
    } else if (flag === '--search') {
      const query = positional(2)[0];
      if (!query) throw new Error('--search needs a query: --search <dir> <query>');
      out = await searchCode({ query, regex: argv.includes('--regex') });
    } else if (flag === '--brief') {
      out = await aiReviewBrief({ lang, focus: valueOf('--focus') });
    } else if (flag === '--ai-config') {
      out = await aiClientConfig();
    } else {
      throw new Error(`Unknown flag: ${flag}\n\n${HELP}`);
    }
    process.stdout.write((typeof out === 'string' ? out : JSON.stringify(out, null, 2)) + '\n');
  };
  run().catch((err) => {
    process.stderr.write(`Error: ${err.message}\n`);
    process.exit(1);
  });
} else {
  startStdioServer();
}
