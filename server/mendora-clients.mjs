/**
 * AI client integration definitions for Mendora.
 *
 * Shared by the MCP server CLI (--install / --config) and the Electron desktop
 * app. Everything here only writes config files when explicitly asked to do so
 * (project-local clients) and never edits workspace source files.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';

export const CLIENT_ORDER = [
  'opencode',
  'claude',
  'cursor',
  'vscode',
  'gemini',
  'codex',
  'windsurf',
  'claude-desktop',
];

export const CLIENTS = {
  opencode: {
    id: 'opencode',
    name: 'OpenCode',
    configPath: 'opencode.json',
    scope: 'project',
    format: 'json',
    installable: true,
    docs: 'https://opencode.ai/docs/mcp-servers/',
    note: 'Project-level opencode.json',
  },
  claude: {
    id: 'claude',
    name: 'Claude Code',
    configPath: '.mcp.json',
    scope: 'project',
    format: 'json',
    installable: true,
    docs: 'https://docs.anthropic.com/en/docs/claude-code/mcp',
    note: 'Project-scoped .mcp.json',
  },
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    configPath: '.cursor/mcp.json',
    scope: 'project',
    format: 'json',
    installable: true,
    docs: 'https://docs.cursor.com/context/model-context-protocol',
    note: 'Project-level Cursor MCP config',
  },
  vscode: {
    id: 'vscode',
    name: 'VS Code (Copilot)',
    configPath: '.vscode/mcp.json',
    scope: 'project',
    format: 'json',
    installable: true,
    docs: 'https://code.visualstudio.com/docs/copilot/customization/mcp-servers',
    note: 'Workspace MCP servers (.vscode/mcp.json)',
  },
  gemini: {
    id: 'gemini',
    name: 'Gemini CLI',
    configPath: '.gemini/settings.json',
    scope: 'project',
    format: 'json',
    installable: true,
    docs: 'https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md',
    note: 'Workspace Gemini CLI settings',
  },
  codex: {
    id: 'codex',
    name: 'Codex CLI',
    configPath: '~/.codex/config.toml',
    scope: 'global',
    format: 'toml',
    installable: false,
    docs: 'https://developers.openai.com/codex/mcp/',
    note: 'Global ~/.codex/config.toml — copy this block',
  },
  windsurf: {
    id: 'windsurf',
    name: 'Windsurf',
    configPath: '~/.codeium/windsurf/mcp_config.json',
    scope: 'global',
    format: 'json',
    installable: false,
    docs: 'https://docs.windsurf.com/windsurf/mcp',
    note: 'Global ~/.codeium/windsurf/mcp_config.json — copy the mcpServers entry',
  },
  'claude-desktop': {
    id: 'claude-desktop',
    name: 'Claude Desktop',
    configPath: 'claude_desktop_config.json',
    scope: 'global',
    format: 'json',
    installable: false,
    docs: 'https://modelcontextprotocol.io/quickstart/user',
    note: 'Claude Desktop app config folder — copy the mcpServers entry',
  },
};

function envFor(opts = {}) {
  const env = {};
  if (opts.lang === 'fa' || opts.lang === 'en') env.MENDORA_LANG = opts.lang;
  if (opts.workspace) env.MENDORA_WORKSPACE = opts.workspace;
  return env;
}

/**
 * Build the launch spec for the MCP server.
 * - CLI / dev: `node <server>/mendora-mcp.mjs`
 * - packaged desktop: `<Mendora executable>` with ELECTRON_RUN_AS_NODE=1
 *   (no external Node.js installation required).
 */
export function buildServerCommand(opts = {}) {
  const serverPath = opts.serverPath || 'server/mendora-mcp.mjs';
  const workspace = opts.workspace || '.';
  if (opts.packaged && opts.executable) {
    return {
      command: opts.executable,
      args: [serverPath],
      env: { ELECTRON_RUN_AS_NODE: '1', ...envFor({ ...opts, workspace }) },
      mode: 'packaged-executable',
    };
  }
  return {
    command: opts.nodePath || 'node',
    args: [serverPath],
    env: envFor({ ...opts, workspace }),
    mode: 'node',
  };
}

function jsonMcpEntry(clientId, opts) {
  const spec = buildServerCommand(opts);
  if (clientId === 'opencode') {
    return {
      type: 'local',
      command: [spec.command, ...spec.args],
      enabled: true,
      environment: spec.env,
    };
  }
  if (clientId === 'vscode') {
    return {
      type: 'stdio',
      command: spec.command,
      args: spec.args,
      env: spec.env,
    };
  }
  return {
    command: spec.command,
    args: spec.args,
    env: spec.env,
  };
}

function tomlString(value) {
  return JSON.stringify(String(value));
}
function tomlInlineTable(obj) {
  return '{ ' + Object.entries(obj).map(([k, v]) => `${k} = ${tomlString(v)}`).join(', ') + ' }';
}
function codexToml(opts) {
  const spec = buildServerCommand(opts);
  const args = spec.args.map(tomlString).join(', ');
  return [
    '# Mendora MCP server — add to ~/.codex/config.toml',
    '[mcp_servers.mendora]',
    `command = ${tomlString(spec.command)}`,
    `args = [${args}]`,
    `env = ${tomlInlineTable(spec.env)}`,
    '',
  ].join('\n');
}

/** Full config object (for JSON clients) or raw TOML string (Codex). */
export function buildClientConfig(clientId, opts = {}) {
  const client = CLIENTS[clientId];
  if (!client) throw new Error(`Unknown client: ${clientId}. Known clients: ${CLIENT_ORDER.join(', ')}`);
  if (client.format === 'toml') return codexToml(opts);
  const entry = jsonMcpEntry(clientId, opts);
  if (clientId === 'opencode') {
    return { $schema: 'https://opencode.ai/config.json', mcp: { mendora: entry } };
  }
  if (clientId === 'vscode') {
    return { servers: { mendora: entry } };
  }
  return { mcpServers: { mendora: entry } };
}

export function stringifyConfig(clientId, config) {
  const client = CLIENTS[clientId];
  if (!client) throw new Error(`Unknown client: ${clientId}`);
  if (client.format === 'toml') return String(config).trimEnd() + '\n';
  return JSON.stringify(config, null, 2) + '\n';
}

function resolveWorkspaceFile(workspace, rel) {
  const root = path.resolve(workspace || process.cwd());
  const target = path.resolve(root, rel);
  const r = path.relative(root, target);
  if (r.startsWith('..') || path.isAbsolute(r)) throw new Error('Refusing to write outside the workspace.');
  return target;
}

async function readJsonIfExists(file) {
  try {
    const raw = await fs.readFile(file, 'utf8');
    if (!raw.trim()) return { exists: true, data: {} };
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('existing config is not a JSON object');
    return { exists: true, data };
  } catch (err) {
    if (err && err.code === 'ENOENT') return { exists: false, data: {} };
    throw new Error(`Cannot merge into ${path.basename(file)}: ${err.message}`);
  }
}

/**
 * Write / merge the Mendora MCP entry into a project-local client config.
 * Existing unrelated settings are preserved. Only files inside the workspace
 * are touched.
 */
export async function installClientConfig(clientId, opts = {}) {
  const client = CLIENTS[clientId];
  if (!client) throw new Error(`Unknown client: ${clientId}. Known clients: ${CLIENT_ORDER.join(', ')}`);
  if (!client.installable) {
    throw new Error(`${client.name} uses a global config (${client.configPath}). Copy the snippet manually.`);
  }
  const workspace = path.resolve(opts.workspace || process.cwd());
  const target = resolveWorkspaceFile(workspace, client.configPath);
  const rel = path.relative(workspace, target).split(path.sep).join('/');
  const { exists, data } = await readJsonIfExists(target);
  const built = buildClientConfig(clientId, { ...opts, workspace });

  if (clientId === 'opencode') {
    if (!exists && !data.$schema) data.$schema = built.$schema;
    if (!data.mcp || typeof data.mcp !== 'object' || Array.isArray(data.mcp)) data.mcp = {};
    data.mcp.mendora = built.mcp.mendora;
  } else if (clientId === 'vscode') {
    if (!data.servers || typeof data.servers !== 'object' || Array.isArray(data.servers)) data.servers = {};
    data.servers.mendora = built.servers.mendora;
  } else {
    if (!data.mcpServers || typeof data.mcpServers !== 'object' || Array.isArray(data.mcpServers)) data.mcpServers = {};
    data.mcpServers.mendora = built.mcpServers.mendora;
  }

  await fs.mkdir(path.dirname(target), { recursive: true });
  const content = JSON.stringify(data, null, 2) + '\n';
  await fs.writeFile(target, content, 'utf8');
  return {
    clientId,
    name: client.name,
    file: target,
    relPath: rel,
    created: !exists,
    updated: exists,
    content,
  };
}

function hasMendoraEntry(clientId, data) {
  if (!data || typeof data !== 'object') return false;
  if (clientId === 'opencode') return !!(data.mcp && data.mcp.mendora);
  if (clientId === 'vscode') return !!(data.servers && data.servers.mendora);
  return !!(data.mcpServers && data.mcpServers.mendora);
}

/**
 * Return every supported client with a ready-to-copy config and whether it is
 * already configured in the workspace (project-local clients only).
 */
export async function listClients(opts = {}) {
  const workspace = opts.workspace ? path.resolve(opts.workspace) : '';
  const out = [];
  for (const id of CLIENT_ORDER) {
    const client = CLIENTS[id];
    const built = buildClientConfig(id, { ...opts, workspace: workspace || opts.workspace || '.' });
    const content = stringifyConfig(id, built);
    let configured = false;
    let fileExists = false;
    let file = client.configPath;
    if (client.installable && workspace) {
      const target = resolveWorkspaceFile(workspace, client.configPath);
      try {
        const raw = await fs.readFile(target, 'utf8');
        fileExists = true;
        const data = JSON.parse(raw);
        configured = hasMendoraEntry(id, data);
      } catch (err) {
        if (err && err.code !== 'ENOENT') {
          // Unparseable existing file: still show it as present but not configured.
          try { fileExists = true; } catch { /* ignore */ }
        }
      }
    }
    out.push({
      id,
      name: client.name,
      scope: client.scope,
      format: client.format,
      installable: client.installable,
      configPath: client.configPath,
      displayPath: client.installable ? client.configPath : client.configPath,
      file,
      note: client.note,
      docs: client.docs,
      content,
      configured,
      fileExists,
    });
  }
  return out;
}
