/*
 * The only bridge between Korasa's pages and the desktop shell. Pages never
 * get Node or Electron access; they can ask the shell to save a PDF and to
 * check for, download and install updates.
 */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("korasaDesktop", {
  /** Render a /print/... route to a vector PDF and save it where the user picks. */
  exportPdf: (printPath, filename) => ipcRenderer.invoke("korasa:export-pdf", { printPath, filename }),
  updates: {
    info: () => ipcRenderer.invoke("korasa:update-info"),
    check: () => ipcRenderer.invoke("korasa:update-check"),
    download: () => ipcRenderer.invoke("korasa:update-download"),
    install: () => ipcRenderer.invoke("korasa:update-install"),
    /** Calls back with 0–100 while downloading; returns an unsubscribe function. */
    onProgress: (callback) => {
      const listener = (_event, percent) => callback(percent);
      ipcRenderer.on("korasa:update-progress", listener);
      return () => ipcRenderer.off("korasa:update-progress", listener);
    },
  },
});
