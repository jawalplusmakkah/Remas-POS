const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const fs = require('fs'), path = require('path');
if (process.env.POS_DATA_DIR) app.setPath('userData', process.env.POS_DATA_DIR);
let win;
const dir = () => app.getPath('userData');
const file = () => path.join(dir(), 'pos-data.json');
const backups = () => path.join(process.env.POS_DATA_DIR || app.getPath('documents'), 'Remas POS Backup');
const today = () => new Date().toLocaleDateString('sv-SE');

function read(f) { const s = fs.readFileSync(f, 'utf8'); JSON.parse(s); return s; }
// Main file first, then the previous copy. A damaged file is kept aside, never overwritten.
function load() {
  const f = file(), bak = f + '.bak';
  if (!fs.existsSync(f) && !fs.existsSync(bak)) return { ok: true, data: null };
  try { return { ok: true, data: read(f) }; } catch (e) {
    try {
      const data = read(bak);
      if (fs.existsSync(f)) fs.copyFileSync(f, f + '.damaged-' + Date.now());
      fs.copyFileSync(bak, f);
      return { ok: true, data, recovered: true };
    } catch (e2) { return { ok: false, error: e.message }; }
  }
}
function save(text) {
  try {
    JSON.parse(text);
    const f = file(), tmp = f + '.tmp';
    fs.mkdirSync(dir(), { recursive: true });
    const h = fs.openSync(tmp, 'w');
    try { fs.writeFileSync(h, text); fs.fsyncSync(h); } finally { fs.closeSync(h); }
    if (fs.existsSync(f)) fs.copyFileSync(f, f + '.bak');
    fs.renameSync(tmp, f);
  } catch (e) { return { ok: false, error: e.message }; }
  let backup = true;
  try { // one backup per day, newest 30 kept
    fs.mkdirSync(backups(), { recursive: true });
    fs.writeFileSync(path.join(backups(), `auto-backup-${today()}.json`), text);
    fs.readdirSync(backups()).filter(n => /^auto-backup-.*\.json$/.test(n)).sort().slice(0, -30)
      .forEach(n => fs.unlinkSync(path.join(backups(), n)));
  } catch (e) { backup = false; }
  return { ok: true, backup };
}
ipcMain.on('load', e => { e.returnValue = load(); });
ipcMain.on('save', (e, t) => { e.returnValue = save(t); });
ipcMain.on('where', e => { e.returnValue = { data: file(), backup: backups() }; });
ipcMain.handle('print', () => new Promise(r =>
  win.webContents.print({ pageSize: 'A4', margins: { marginType: 'none' }, printBackground: true }, (ok, why) => r({ ok, why }))));
// Makes the PDF and opens it in the computer's PDF viewer, ready to check and print.
ipcMain.handle('openPdf', async (e, name) => {
  try {
    const d = path.join(app.getPath('temp'), 'remas-pos'), f = path.join(d, path.basename(String(name)));
    fs.mkdirSync(d, { recursive: true });
    const pdf = await win.webContents.printToPDF({ preferCSSPageSize: true, printBackground: true });
    try { fs.writeFileSync(f, pdf); } catch (err) { if (!fs.existsSync(f)) throw err; } // already open in the viewer
    const why = await shell.openPath(f);
    return why ? { ok: false, error: why } : { ok: true };
  } catch (err) { return { ok: false, error: err.message }; }
});
ipcMain.handle('pdf', async (e, name) => {
  try {
    const r = await dialog.showSaveDialog(win, {
      defaultPath: path.join(app.getPath('documents'), path.basename(String(name))), filters: [{ name: 'PDF', extensions: ['pdf'] }] });
    if (r.canceled) return { ok: false, canceled: true };
    fs.writeFileSync(r.filePath, await win.webContents.printToPDF({ preferCSSPageSize: true, printBackground: true }));
    return { ok: true };
  } catch (err) { return { ok: false, error: err.message }; }
});

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    win = new BrowserWindow({ width: 1280, height: 800, minWidth: 900, minHeight: 600, autoHideMenuBar: true, backgroundColor: '#e9eef1',
      webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false } });
    win.removeMenu();
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    win.webContents.on('will-navigate', e => e.preventDefault());
    win.maximize();
    win.loadFile(path.join(__dirname, 'app', 'index.html'));
  });
  app.on('window-all-closed', () => app.quit());
}
