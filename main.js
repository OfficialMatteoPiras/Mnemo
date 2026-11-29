// Mnemo — versione desktop (Electron) per Windows e Linux.
// L'app è lo stesso file HTML del sito, servito da un protocollo interno "mnemo://app"
// così i dati (IndexedDB) restano sempre allo stesso posto, qualunque sia la cartella di installazione.
const { app, BrowserWindow, Menu, shell, protocol, nativeTheme, net, ipcMain } = require('electron');
const { execFile, execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const APP_DIR = path.join(__dirname, 'app');
const ORIGIN = 'mnemo://app';

protocol.registerSchemesAsPrivileged([
  { scheme: 'mnemo', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } },
]);

// una sola finestra: se riapri Mnemo, torna in primo piano quella già aperta
if (!app.requestSingleInstanceLock()) app.quit();

let win;
const stateFile = () => path.join(app.getPath('userData'), 'window-state.json');
function loadState() {
  try { return JSON.parse(fs.readFileSync(stateFile(), 'utf8')); } catch { return { width: 1320, height: 880 }; }
}
function saveState() {
  if (!win || win.isDestroyed()) return;
  const b = win.getNormalBounds();
  try { fs.writeFileSync(stateFile(), JSON.stringify({ ...b, maximized: win.isMaximized() })); } catch {}
}

/* ---------- Total Focus ---------- */
let focusLock = false;
let gnomeBanners = null; // valore originale delle notifiche GNOME, per ripristinarlo
function linuxDnd(on) {
  if (process.platform !== 'linux') return;
  const key = ['org.gnome.desktop.notifications', 'show-banners'];
  if (on) {
    execFile('gsettings', ['get', ...key], (err, out) => {
      if (err) return;
      gnomeBanners = String(out).trim();
      execFile('gsettings', ['set', ...key, 'false'], () => {});
    });
  } else if (gnomeBanners !== null) {
    execFile('gsettings', ['set', ...key, gnomeBanners], () => {});
    gnomeBanners = null;
  }
}
ipcMain.handle('focus-lock', (_e, on) => {
  focusLock = !!on;
  if (win && !win.isDestroyed()) {
    win.setFullScreen(focusLock);
    win.setAlwaysOnTop(focusLock, 'screen-saver');
  }
  linuxDnd(focusLock);
  return true;
});
app.on('will-quit', () => {
  if (gnomeBanners !== null) { try { execFileSync('gsettings', ['set', 'org.gnome.desktop.notifications', 'show-banners', gnomeBanners]); } catch {} }
});

function createWindow() {
  const st = loadState();
  win = new BrowserWindow({
    x: st.x, y: st.y, width: st.width || 1320, height: st.height || 880,
    minWidth: 760, minHeight: 560,
    title: 'Mnemo',
    icon: path.join(APP_DIR, 'icon.png'),
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#141414' : '#ebebe7',
    autoHideMenuBar: true,
    show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false, plugins: true },
  });
  win.setMenuBarVisibility(false);
  if (st.maximized) win.maximize();
  win.once('ready-to-show', () => win.show());
  win.on('close', (e) => {
    // durante il Total Focus la finestra non si chiude: l'app chiede di rispondere a una domanda
    if (focusLock) { e.preventDefault(); win.webContents.send('close-blocked'); return; }
    saveState();
  });
  win.on('leave-full-screen', () => { if (focusLock) win.setFullScreen(true); });

  // i link esterni (GitHub, siti) si aprono nel browser di sistema, non dentro Mnemo
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:|^mailto:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(ORIGIN)) { e.preventDefault(); if (/^https?:/i.test(url)) shell.openExternal(url); }
  });

  win.loadURL(ORIGIN + '/index.html');
}

// menu nascosto: serve solo per le scorciatoie (zoom, schermo intero, ricarica)
const menu = Menu.buildFromTemplate([
  { label: 'Mnemo', submenu: [{ role: 'reload', label: 'Ricarica' }, { role: 'toggleDevTools', label: 'Strumenti sviluppatore' }, { type: 'separator' }, { role: 'quit', label: 'Esci' }] },
  { label: 'Modifica', submenu: [{ role: 'undo' }, { role: 'redo' }, { type: 'separator' }, { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }] },
  { label: 'Vista', submenu: [{ role: 'zoomIn', accelerator: 'CmdOrCtrl+=' }, { role: 'zoomIn', accelerator: 'CmdOrCtrl+Plus', visible: false }, { role: 'zoomOut' }, { role: 'resetZoom' }, { type: 'separator' }, { role: 'togglefullscreen', accelerator: 'F11' }] },
]);

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

app.whenReady().then(() => {
  app.setAppUserModelId('it.matteopiras.mnemo'); // icona e nome corretti nella barra di Windows
  protocol.handle('mnemo', (req) => {
    const { pathname } = new URL(req.url);
    let file = path.normalize(path.join(APP_DIR, decodeURIComponent(pathname)));
    if (!file.startsWith(APP_DIR)) return new Response('Not found', { status: 404 });
    if (pathname === '/' || !fs.existsSync(file)) file = path.join(APP_DIR, 'index.html');
    return net.fetch(pathToFileURL(file).toString());
  });
  Menu.setApplicationMenu(menu);
  createWindow();
});

app.on('window-all-closed', () => app.quit());
