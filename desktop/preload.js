'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('mendora', {
  info: () => ipcRenderer.invoke('app:info'),
  status: () => ipcRenderer.invoke('mcp:status'),
  setWorkspace: (workspace) => ipcRenderer.invoke('mcp:setWorkspace', workspace),
  call: (tool, args, lang) => ipcRenderer.invoke('mcp:call', { tool, args, lang }),
  chooseWorkspace: () => ipcRenderer.invoke('dialog:chooseWorkspace'),
  openExternal: (url) => ipcRenderer.invoke('shell:openExternal', url),
  revealFile: (rel) => ipcRenderer.invoke('shell:revealFile', rel),
  aiClients: (mode, lang) => ipcRenderer.invoke('ai:clients', { mode, lang }),
  installClient: (clientId, mode, lang) => ipcRenderer.invoke('ai:install', { clientId, mode, lang }),
  onStatus: (cb) => {
    const handler = (_event, payload) => cb(payload);
    ipcRenderer.on('mcp:status', handler);
    return () => ipcRenderer.removeListener('mcp:status', handler);
  },
  onWorkspaceSelected: (cb) => {
    const handler = (_event, workspace) => cb(workspace);
    ipcRenderer.on('workspace:selected', handler);
    return () => ipcRenderer.removeListener('workspace:selected', handler);
  },
});
