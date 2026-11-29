// Ponte minimo tra l'app (pagina) e la parte desktop. Espone solo il blocco del Total Focus.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('mnemoDesktop', {
  focusLock: (on) => ipcRenderer.invoke('focus-lock', !!on),
  onCloseBlocked: (cb) => ipcRenderer.on('close-blocked', () => cb()),
});
