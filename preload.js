const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('posBridge', {
  load: () => ipcRenderer.sendSync('load'),
  save: t => ipcRenderer.sendSync('save', t),
  where: () => ipcRenderer.sendSync('where'),
  print: () => ipcRenderer.invoke('print'),
  openPdf: n => ipcRenderer.invoke('openPdf', n),
  pdf: n => ipcRenderer.invoke('pdf', n)
});
