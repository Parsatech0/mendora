'use strict';

const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const APP_NAME = 'Mendora';
const REPO_URL = 'https://github.com/Parsatech0/mendora';

let mainWindow = null;

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------
function bundledServerDir() {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, 'server');
  }
  return path.resolve(__dirname, '..', 'server');
}

function serverScriptPath() {
  return path.join(bundledServerDir(), 'mendora-mcp.mjs');
}

function mendoraHome() {
  return path.join(os.homedir(), '.mendora');
}

function stableServerDir() {
  return path.join(mendoraHome(), 'server');
}

/**
 * Copy the bundled server to ~/.mendora/server so generated AI client configs
 * point at a stable path (important for AppImage / temporary mounts) and keep
 * working after the app is updated or closed.
 */
function ensureServerCopy() {
  const src = bundledServerDir();
  const dest = stableServerDir();
  try {
    fs.mkdirSync(dest, { recursive: true });
    for (const name of ['mendora-mcp.mjs', 'mendora-clients.mjs']) {
      const from = path.join(src, name);
      if (fs.existsSync(from)) fs.copyFileSync(from, path.join(dest, name));
    }
  } catch {
    /* non-fatal: config export still works with the bundled path */
  }
  return dest;
}

function appExecutable() {
  if (process.platform === 'linux' && process.env.APPIMAGE) return process.env.APPIMAGE;
  return process.execPath;
}

let clientsModulePromise = null;
function clientsModule() {
  if (!clientsModulePromise) {
    const file = path.join(bundledServerDir(), 'mendora-clients.mjs');
    clientsModulePromise = import(pathToFileURL(file).href);
  }
  return clientsModulePromise;
}

function clientOptions(mode, lang) {
  const resolvedServer = path.join(stableServerDir(), 'mendora-mcp.mjs');
  const serverPath = fs.existsSync(resolvedServer) ? resolvedServer : serverScriptPath();
  return {
    workspace: mcp.workspace,
    serverPath,
    nodePath: 'node',
    lang: lang === 'fa' ? 'fa' : 'en',
    packaged: mode !== 'node',
    executable: appExecutable(),
  };
}

function ensureDefaultWorkspace() {
  const dir = path.join(app.getPath('documents'), 'MendoraWorkspace');
  try {
    fs.mkdirSync(dir, { recursive: true });
    return dir;
  } catch {
    return os.homedir();
  }
}

// ---------------------------------------------------------------------------
// MCP client over STDIO (newline-delimited JSON-RPC 2.0)
// ---------------------------------------------------------------------------
class McpClient {
  constructor() {
    this.child = null;
    this.nextId = 1;
    this.pending = new Map();
    this.buffer = '';
    this.workspace = ensureDefaultWorkspace();
    this.lang = 'en';
    this.ready = false;
    this.initialized = false;
    this.stderr = [];
  }

  buildEnv() {
    return {
      ...process.env,
      ELECTRON_RUN_AS_NODE: '1',
      MENDORA_WORKSPACE: this.workspace,
      MENDORA_HOME: mendoraHome(),
      MENDORA_LANG: this.lang,
    };
  }

  async start() {
    this.stop();
    const script = serverScriptPath();
    if (!fs.existsSync(script)) {
      throw new Error(`MCP server script not found: ${script}`);
    }
    const child = spawn(process.execPath, [script], {
      env: this.buildEnv(),
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    });
    this.child = child;
    this.buffer = '';
    this.initialized = false;

    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk) => this.onData(chunk));
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (chunk) => {
      this.stderr.push(String(chunk).trim());
      if (this.stderr.length > 50) this.stderr.shift();
    });
    child.on('exit', (code) => {
      if (this.child === child) {
        this.ready = false;
        this.child = null;
        for (const [, p] of this.pending) p.reject(new Error(`MCP server exited (code ${code}).`));
        this.pending.clear();
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send('mcp:status', { ready: false, workspace: this.workspace });
        }
      }
    });
    child.on('error', (err) => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('mcp:log', { level: 'error', message: err.message });
      }
    });

    try {
      await this.request('initialize', {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'mendora-desktop', version: app.getVersion() },
      }, 15000);
      this.notify('notifications/initialized', {});
      this.initialized = true;
      this.ready = true;
      return true;
    } catch (err) {
      this.stop();
      throw err;
    }
  }

  stop() {
    if (this.child) {
      try { this.child.kill(); } catch { /* ignore */ }
    }
    this.child = null;
    this.ready = false;
    this.initialized = false;
    for (const [, p] of this.pending) p.reject(new Error('MCP server stopped.'));
    this.pending.clear();
  }

  onData(chunk) {
    this.buffer += chunk;
    let idx;
    while ((idx = this.buffer.indexOf('\n')) >= 0) {
      const line = this.buffer.slice(0, idx).trim();
      this.buffer = this.buffer.slice(idx + 1);
      if (!line) continue;
      let msg;
      try { msg = JSON.parse(line); } catch { continue; }
      if (msg.id !== undefined && this.pending.has(msg.id)) {
        const { resolve, reject, timer } = this.pending.get(msg.id);
        clearTimeout(timer);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || 'MCP error'));
        else resolve(msg.result);
      }
    }
  }

  notify(method, params) {
    if (!this.child) return;
    this.child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n');
  }

  request(method, params, timeoutMs = 60000) {
    return new Promise((resolve, reject) => {
      if (!this.child) {
        reject(new Error('MCP server is not running.'));
        return;
      }
      const id = this.nextId++;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timed out calling ${method}.`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    });
  }

  async setWorkspace(workspace) {
    const resolved = path.resolve(workspace);
    const stat = fs.statSync(resolved, { throwIfNoEntry: false });
    if (!stat || !stat.isDirectory()) throw new Error(`Workspace directory not found: ${resolved}`);
    this.workspace = resolved;
    await this.start();
    return this.workspace;
  }

  async callTool(name, args = {}, lang = 'en') {
    if (!this.ready) await this.start();
    this.lang = lang === 'fa' ? 'fa' : 'en';
    const result = await this.request('tools/call', { name, arguments: args }, 120000);
    const text = result?.content?.[0]?.text ?? '';
    if (result?.isError) throw new Error(text || 'Tool failed');
    if (result?.structuredContent) return result.structuredContent;
    try { return JSON.parse(text); } catch { return { text }; }
  }
}

const mcp = new McpClient();

// ---------------------------------------------------------------------------
// Window
// ---------------------------------------------------------------------------
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1240,
    height: 820,
    minWidth: 980,
    minHeight: 640,
    backgroundColor: '#071018',
    title: APP_NAME,
    show: false,
    autoHideMenuBar: true,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  mainWindow.on('closed', () => { mainWindow = null; });
}

function buildMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac ? [{ role: 'appMenu' }] : []),
    {
      label: 'File',
      submenu: [
        {
          label: 'Open Workspace Folder…',
          accelerator: 'CmdOrCtrl+O',
          click: async () => {
            if (!mainWindow) return;
            const res = await dialog.showOpenDialog(mainWindow, { properties: ['openDirectory'] });
            if (!res.canceled && res.filePaths[0]) {
              mainWindow.webContents.send('workspace:selected', res.filePaths[0]);
            }
          },
        },
        { type: 'separator' },
        isMac ? { role: 'close' } : { role: 'quit' },
      ],
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Help',
      submenu: [
        { label: 'GitHub Repository', click: () => shell.openExternal(REPO_URL) },
        { label: 'Report an Issue', click: () => shell.openExternal(`${REPO_URL}/issues`) },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

// ---------------------------------------------------------------------------
// IPC
// ---------------------------------------------------------------------------
ipcMain.handle('app:info', () => ({
  platform: process.platform,
  version: app.getVersion(),
  home: mendoraHome(),
  workspace: mcp.workspace,
  serverScript: serverScriptPath(),
  stableServer: path.join(stableServerDir(), 'mendora-mcp.mjs'),
  ready: mcp.ready,
  repoUrl: REPO_URL,
}));

ipcMain.handle('mcp:status', () => ({
  ready: mcp.ready,
  workspace: mcp.workspace,
  lang: mcp.lang,
  stderr: mcp.stderr.slice(-5),
}));

ipcMain.handle('mcp:setWorkspace', async (_event, workspace) => {
  return mcp.setWorkspace(workspace);
});

ipcMain.handle('mcp:call', async (_event, payload) => {
  const { tool, args = {}, lang = 'en' } = payload || {};
  if (!tool || typeof tool !== 'string') throw new Error('Missing tool name.');
  return mcp.callTool(tool, args, lang);
});

ipcMain.handle('dialog:chooseWorkspace', async () => {
  if (!mainWindow) return null;
  const res = await dialog.showOpenDialog(mainWindow, {
    title: 'Select project folder',
    properties: ['openDirectory'],
  });
  if (res.canceled || !res.filePaths[0]) return null;
  return res.filePaths[0];
});

ipcMain.handle('shell:openExternal', async (_event, url) => {
  if (typeof url === 'string' && /^https:\/\//i.test(url)) {
    await shell.openExternal(url);
    return true;
  }
  throw new Error('Only https links are allowed.');
});

ipcMain.handle('shell:revealFile', async (_event, rel) => {
  if (!rel || typeof rel !== 'string') throw new Error('Missing file path.');
  const root = path.resolve(mcp.workspace);
  const target = path.resolve(root, rel);
  const relative = path.relative(root, target);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Path is outside the workspace.');
  if (!fs.existsSync(target)) throw new Error('File no longer exists.');
  shell.showItemInFolder(target);
  return true;
});

ipcMain.handle('ai:clients', async (_event, payload) => {
  const { mode = 'app', lang = 'en' } = payload || {};
  const lib = await clientsModule();
  return lib.listClients(clientOptions(mode, lang));
});

ipcMain.handle('ai:install', async (_event, payload) => {
  const { clientId, mode = 'app', lang = 'en' } = payload || {};
  if (!clientId || typeof clientId !== 'string') throw new Error('Missing client id.');
  const lib = await clientsModule();
  return lib.installClientConfig(clientId, clientOptions(mode, lang));
});

// ---------------------------------------------------------------------------
// App lifecycle
// ---------------------------------------------------------------------------
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    app.setAppUserModelId('io.mendora.desktop');
    ensureServerCopy();
    buildMenu();
    createWindow();
    try {
      await mcp.start();
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('mcp:status', { ready: true, workspace: mcp.workspace });
      }
    } catch (err) {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('mcp:status', { ready: false, workspace: mcp.workspace, error: err.message });
      }
    }
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    mcp.stop();
    if (process.platform !== 'darwin') app.quit();
  });
  app.on('before-quit', () => mcp.stop());
}
