#!/usr/bin/env node
// Project sanity checks:
// 1. Syntax-check every JavaScript file we ship.
// 2. Validate website + desktop i18n keys and website local asset references.
// 3. Smoke-test the MCP server over real STDIO (initialize, tools, resources,
//    prompts, reports, tree/read/search/brief/client config, path confinement).
// 4. Exercise the AI client config CLI (--config / --install / --clients).
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  'server/mendora-clients.mjs',
  'server/mendora-mcp.mjs',
  'desktop/main.js',
  'desktop/preload.js',
  'desktop/renderer.js',
  'website/app.js',
];

let failed = false;
for (const rel of files) {
  const res = spawnSync(process.execPath, ['--check', path.join(root, rel)], { encoding: 'utf8' });
  if (res.status !== 0) {
    failed = true;
    console.error(`✗ syntax: ${rel}\n${res.stderr}`);
  } else {
    console.log(`✓ syntax: ${rel}`);
  }
}

for (const script of ['check-site.mjs', 'check-desktop.mjs']) {
  const res = spawnSync(process.execPath, [path.join(root, 'scripts', script)], { encoding: 'utf8' });
  process.stdout.write((res.stdout || '').trim() + '\n');
  if (res.status !== 0) {
    failed = true;
    console.error(res.stderr);
  }
}

function smoke() {
  return new Promise((resolve, reject) => {
    const home = mkdtempSync(path.join(os.tmpdir(), 'mendora-check-'));
    const child = spawn(process.execPath, [path.join(root, 'server', 'mendora-mcp.mjs')], {
      env: { ...process.env, MENDORA_WORKSPACE: root, MENDORA_HOME: home, MENDORA_LANG: 'fa' },
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    });
    let buf = '';
    let stderr = '';
    const pending = new Map();
    let id = 1;
    const timeout = setTimeout(() => {
      child.kill();
      reject(new Error('MCP smoke test timed out. stderr: ' + stderr));
    }, 60000);

    function request(method, params) {
      return new Promise((res, rej) => {
        const rid = id++;
        pending.set(rid, { res, rej });
        child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: rid, method, params }) + '\n');
      });
    }
    child.stderr.on('data', (d) => { stderr += String(d); });
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      buf += chunk;
      let idx;
      while ((idx = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, idx).trim();
        buf = buf.slice(idx + 1);
        if (!line) continue;
        const msg = JSON.parse(line);
        const p = pending.get(msg.id);
        if (!p) continue;
        pending.delete(msg.id);
        if (msg.error) p.rej(new Error(msg.error.message));
        else p.res(msg.result);
      }
    });

    const call = (name, args = {}) => request('tools/call', { name, arguments: args });

    (async () => {
      const init = await request('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'check', version: '1.0.0' } });
      child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized', params: {} }) + '\n');
      const tools = await request('tools/list', {});
      const resources = await request('resources/list', {});
      const prompts = await request('prompts/list', {});

      const report = await call('mendora_generate_report', { lang: 'fa' });
      const audit = await call('mendora_security_audit', {});
      const diag = await call('mendora_collect_diagnostics', {});
      const scan = await call('mendora_scan_project', {});
      const tree = await call('mendora_project_tree', { depth: 2 });
      const readme = await call('mendora_read_file', { file: 'package.json' });
      const search = await call('mendora_search_code', { query: 'mendora_project_tree', maxResults: 5 });
      const brief = await call('mendora_ai_review_brief', { lang: 'fa', focus: 'security' });
      const clients = await call('mendora_ai_client_config', {});
      const escaped = await call('mendora_read_file', { file: '../outside.txt' });
      const ignored = await call('mendora_read_file', { file: 'node_modules/.package-lock.json' });

      const toolNames = tools.tools.map((t) => t.name).sort();
      const expectedTools = [
        'mendora_ai_client_config',
        'mendora_ai_review_brief',
        'mendora_collect_diagnostics',
        'mendora_generate_report',
        'mendora_project_tree',
        'mendora_read_file',
        'mendora_scan_project',
        'mendora_search_code',
        'mendora_security_audit',
      ];
      if (init.serverInfo.name !== 'mendora') throw new Error('Unexpected serverInfo');
      if (init.serverInfo.version !== '0.2.0') throw new Error('Unexpected server version: ' + init.serverInfo.version);
      if (!init.instructions || !init.instructions.includes('mendora_ai_review_brief')) throw new Error('Missing initialize.instructions');
      if (JSON.stringify(toolNames) !== JSON.stringify(expectedTools)) throw new Error('Unexpected tools: ' + toolNames.join(', '));
      if (resources.resources.length !== 5) throw new Error('Expected 5 resources, got ' + resources.resources.length);
      if (prompts.prompts.length !== 4) throw new Error('Expected 4 prompts, got ' + prompts.prompts.length);

      for (const [label, res] of [
        ['scan', scan], ['diagnostics', diag], ['audit', audit], ['report', report],
        ['tree', tree], ['read_file', readme], ['search_code', search],
        ['ai_review_brief', brief], ['ai_client_config', clients],
      ]) {
        if (res.isError) throw new Error(`${label} tool returned an error: ${res.content?.[0]?.text}`);
        if (!res.structuredContent) throw new Error(`${label} tool returned no structuredContent`);
      }
      if (!escaped.isError) throw new Error('read_file must refuse paths outside the workspace');
      if (!ignored.isError) throw new Error('read_file must refuse ignored directories');

      const md = report.structuredContent.markdown;
      if (!md.includes('#') || !existsSync(report.structuredContent.reportPath)) throw new Error('Report was not written correctly');
      if (!md.includes('گزارش')) throw new Error('Persian report missing Persian heading');

      if (tree.structuredContent.totalFiles < 5 || !Array.isArray(tree.structuredContent.tree)) throw new Error('Tree looks wrong');
      if (!readme.structuredContent.content.includes('"name"')) throw new Error('read_file did not return package.json content');
      if (!search.structuredContent.totalMatches) throw new Error('search_code found nothing');
      const briefMd = brief.structuredContent.markdown || '';
      if (!briefMd.includes('خلاصه بازبینی') || !briefMd.includes('mendora_read_file')) throw new Error('AI brief markdown looks wrong');
      if (brief.structuredContent.issues.some((i) => i.source !== 'security')) throw new Error('security-focused brief leaked diagnostics issues');
      const clientList = clients.structuredContent.clients || [];
      if (clientList.length !== 8) throw new Error('Expected 8 AI clients');
      if (!clientList.some((c) => c.id === 'opencode' && c.content.includes('mcp'))) throw new Error('Missing opencode config');
      if (!clientList.some((c) => c.id === 'claude' && c.content.includes('.mcp.json') === false && c.content.includes('mcpServers'))) throw new Error('Missing claude config');

      for (const uri of ['mendora://project/tree', 'mendora://project/issues', 'mendora://agents/config', 'mendora://reports/latest', 'mendora://project/summary']) {
        const res = await request('resources/read', { uri });
        if (!res.contents?.[0]?.text) throw new Error(`Resource ${uri} returned no text`);
      }
      for (const name of ['full_project_diagnosis', 'security_review', 'fix_issues_with_ai', 'explain_project']) {
        const res = await request('prompts/get', { name, arguments: { focus: 'security' } });
        if (!res.messages?.[0]?.content?.text) throw new Error(`Prompt ${name} returned no message`);
      }

      clearTimeout(timeout);
      child.kill();
      rmSync(home, { recursive: true, force: true });
      console.log('✓ MCP STDIO smoke test: 9 tools, 5 resources, 4 prompts, report/brief in FA, path confinement');
      resolve();
    })().catch((err) => {
      clearTimeout(timeout);
      child.kill();
      rmSync(home, { recursive: true, force: true });
      reject(err);
    });
  });
}

function cliChecks() {
  const server = path.join(root, 'server', 'mendora-mcp.mjs');
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'mendora-cli-'));
  try {
    const cfg = spawnSync(process.execPath, [server, '--config', 'opencode', root, '--lang', 'fa'], { encoding: 'utf8' });
    if (cfg.status !== 0) throw new Error('--config failed: ' + cfg.stderr);
    const parsed = JSON.parse(cfg.stdout);
    if (parsed.mcp?.mendora?.type !== 'local' || parsed.mcp.mendora.environment.MENDORA_LANG !== 'fa') throw new Error('opencode config looks wrong');
    if (!Array.isArray(parsed.mcp.mendora.command) || parsed.mcp.mendora.command[0] !== 'node') throw new Error('opencode command looks wrong');

    const codex = spawnSync(process.execPath, [server, '--config', 'codex', root], { encoding: 'utf8' });
    if (codex.status !== 0 || !codex.stdout.includes('[mcp_servers.mendora]')) throw new Error('codex config looks wrong');

    writeFileSync(path.join(tmp, '.mcp.json'), JSON.stringify({ mcpServers: { other: { command: 'x' } }, keep: 1 }, null, 2));
    const inst = spawnSync(process.execPath, [server, '--install', 'claude', tmp, '--lang', 'en'], { encoding: 'utf8' });
    if (inst.status !== 0) throw new Error('--install failed: ' + inst.stderr);
    const installed = JSON.parse(readFileSync(path.join(tmp, '.mcp.json'), 'utf8'));
    if (!installed.mcpServers?.mendora || !installed.mcpServers?.other || installed.keep !== 1) throw new Error('--install did not merge correctly');

    const list = spawnSync(process.execPath, [server, '--clients', tmp], { encoding: 'utf8' });
    if (list.status !== 0) throw new Error('--clients failed: ' + list.stderr);
    const listJson = JSON.parse(list.stdout);
    if (listJson.clients.length !== 8) throw new Error('--clients returned unexpected count');
    if (!listJson.clients.find((c) => c.id === 'claude')?.configured) throw new Error('--clients did not detect installed config');

    const bad = spawnSync(process.execPath, [server, '--install', 'unknown-client', tmp], { encoding: 'utf8' });
    if (bad.status === 0) throw new Error('--install accepted an unknown client');

    console.log('✓ AI client CLI: --config, --install (merge), --clients, unknown client rejection');
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

try {
  await smoke();
  cliChecks();
} catch (err) {
  failed = true;
  console.error('✗ ' + err.message);
}

if (failed) process.exit(1);
console.log('\nAll checks passed.');
