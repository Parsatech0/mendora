#!/usr/bin/env node
// Project sanity checks:
// 1. Syntax-check every JavaScript file we ship.
// 2. Validate website i18n keys and local asset references.
// 3. Smoke-test the MCP server over real STDIO (initialize, tools, resources, prompts, report).
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, existsSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = [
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

const site = spawnSync(process.execPath, [path.join(root, 'scripts', 'check-site.mjs')], { encoding: 'utf8' });
process.stdout.write((site.stdout || '').trim() + '\n');
if (site.status !== 0) {
  failed = true;
  console.error(site.stderr);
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
    }, 20000);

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

    (async () => {
      const init = await request('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'check', version: '1.0.0' } });
      child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized', params: {} }) + '\n');
      const tools = await request('tools/list', {});
      const resources = await request('resources/list', {});
      const prompts = await request('prompts/list', {});
      const report = await request('tools/call', { name: 'mendora_generate_report', arguments: { lang: 'fa' } });
      const audit = await request('tools/call', { name: 'mendora_security_audit', arguments: {} });
      const diag = await request('tools/call', { name: 'mendora_collect_diagnostics', arguments: {} });
      const scan = await request('tools/call', { name: 'mendora_scan_project', arguments: {} });

      const toolNames = tools.tools.map((t) => t.name).sort();
      const expectedTools = [
        'mendora_collect_diagnostics',
        'mendora_generate_report',
        'mendora_scan_project',
        'mendora_security_audit',
      ];
      if (init.serverInfo.name !== 'mendora') throw new Error('Unexpected serverInfo');
      if (JSON.stringify(toolNames) !== JSON.stringify(expectedTools)) throw new Error('Unexpected tools: ' + toolNames.join(', '));
      if (resources.resources.length !== 2) throw new Error('Expected 2 resources');
      if (prompts.prompts.length !== 2) throw new Error('Expected 2 prompts');
      for (const [label, res] of [['scan', scan], ['diagnostics', diag], ['audit', audit], ['report', report]]) {
        if (res.isError) throw new Error(`${label} tool returned an error: ${res.content?.[0]?.text}`);
        if (!res.structuredContent) throw new Error(`${label} tool returned no structuredContent`);
      }
      const md = report.structuredContent.markdown;
      if (!md.includes('#') || !existsSync(report.structuredContent.reportPath)) throw new Error('Report was not written correctly');
      if (!md.includes('گزارش')) throw new Error('Persian report missing Persian heading');
      clearTimeout(timeout);
      child.kill();
      rmSync(home, { recursive: true, force: true });
      console.log('✓ MCP STDIO smoke test: 4 tools, 2 resources, 2 prompts, report saved in FA');
      resolve();
    })().catch((err) => {
      clearTimeout(timeout);
      child.kill();
      rmSync(home, { recursive: true, force: true });
      reject(err);
    });
  });
}

try {
  await smoke();
} catch (err) {
  failed = true;
  console.error('✗ MCP smoke test: ' + err.message);
}

if (failed) process.exit(1);
console.log('\nAll checks passed.');
