/*
 * App updates. This is the only code in Korasa that contacts the internet, and
 * it only runs when the page asks: the "Check for updates" setting decides
 * that. Checking requests the latest release's address from GitHub and sends
 * nothing about the user or their notes.
 *
 * Windows and the Linux AppImage replace themselves (electron-updater verifies
 * the download's checksum first). A .deb needs root and macOS refuses unsigned
 * updates, so those are pointed at the download page instead.
 */
const { app, ipcMain, net } = require("electron");
const fs = require("node:fs");
const path = require("node:path");

const LATEST_RELEASE = "https://github.com/R4M-0/korasa/releases/latest";
const CHECK_TIMEOUT_MS = 10000;

/** The AppImage file this process was started from, if any. */
const appImage = process.platform === "linux" ? process.env.APPIMAGE : undefined;
const canInstall = app.isPackaged && (process.platform === "win32" || (Boolean(appImage) && isReplaceable(appImage)));

let updater = null;
let download = null;

/** The updater removes the old file before moving the new one in, so be sure it can. */
function isReplaceable(file) {
  try {
    fs.accessSync(path.dirname(file), fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

/** GitHub redirects /releases/latest to /releases/tag/vX.Y.Z; drafts are never "latest". */
function latestVersion() {
  return new Promise((resolve, reject) => {
    const request = net.request({ method: "HEAD", url: LATEST_RELEASE, redirect: "manual", credentials: "omit" });
    const settle = (fn, value) => {
      clearTimeout(timer);
      fn(value);
      request.abort();
    };
    const timer = setTimeout(() => settle(reject, new Error("GitHub took too long to answer.")), CHECK_TIMEOUT_MS);
    request.on("redirect", (_status, _method, url) => {
      const version = /\/releases\/tag\/v(\d+\.\d+\.\d+)$/.exec(url)?.[1];
      if (version) settle(resolve, version);
      else settle(reject, new Error("No published release was found."));
    });
    request.on("response", () => settle(reject, new Error("No published release was found.")));
    request.on("error", (err) => settle(reject, err));
    request.end();
  });
}

function isNewer(candidate, current) {
  const a = candidate.split(".").map(Number);
  const b = current.split("-")[0].split(".").map(Number);
  const i = a.findIndex((n, k) => n !== b[k]);
  return i !== -1 && a[i] > b[i];
}

/** Loaded on first use, so an updater problem can never stop the app from opening. */
function loadUpdater() {
  if (updater) return updater;
  updater = require("./electron-updater.cjs").autoUpdater; // bundled by scripts/build-desktop.mjs
  updater.autoDownload = false;
  updater.autoInstallOnAppQuit = true;
  const log = fs.createWriteStream(path.join(app.getPath("userData"), "update.log"), { flags: "w" });
  const write = (level) => (message) => log.write(`${new Date().toISOString()} ${level} ${message}\n`);
  updater.logger = { info: write("info"), warn: write("warn"), error: write("error"), debug: () => {} };
  updater.on("error", () => {}); // failures are reported by the rejected promises below
  return updater;
}

async function downloadUpdate(onProgress) {
  const u = loadUpdater();
  const found = await u.checkForUpdates();
  if (!found?.isUpdateAvailable) throw new Error("The update isn't available yet.");
  const report = (p) => onProgress(Math.floor(p.percent));
  u.on("download-progress", report);
  try {
    await u.downloadUpdate(found.cancellationToken);
  } finally {
    u.off("download-progress", report);
  }
  return found.updateInfo.version;
}

/**
 * @param isTrusted  whether an IPC event comes from Korasa's own page
 * @param prepareToInstall  saves pending edits and stops the local server
 */
function registerUpdates({ isTrusted, prepareToInstall }) {
  const handle = (channel, fn) =>
    ipcMain.handle(channel, async (event) => {
      if (!isTrusted(event)) return { error: "Not allowed" };
      try {
        return await fn(event);
      } catch (err) {
        return { error: err?.message ?? String(err) };
      }
    });

  handle("korasa:update-info", () => ({ current: app.getVersion(), canInstall }));

  handle("korasa:update-check", async () => {
    const latest = await latestVersion();
    return { latest, available: isNewer(latest, app.getVersion()) };
  });

  handle("korasa:update-download", async (event) => {
    if (!canInstall) return { error: "This version is updated from the download page." };
    // A second request joins the download that is already running.
    download ??= downloadUpdate((percent) => {
      if (!event.sender.isDestroyed()) event.sender.send("korasa:update-progress", percent);
    }).catch((err) => {
      download = null;
      throw err;
    });
    return { ready: await download };
  });

  handle("korasa:update-install", async () => {
    if (!download) return { error: "There is no downloaded update." };
    await download;
    await prepareToInstall();
    // The server is gone by now: if the installer can't start, reopen the current
    // version. A non-zero code keeps the updater from retrying during the exit.
    updater.once("error", () => {
      app.relaunch(appImage ? { execPath: appImage } : {});
      app.exit(1);
    });
    // The new version may start before this process has fully exited.
    app.releaseSingleInstanceLock();
    updater.quitAndInstall(true, true);
    return {};
  });
}

module.exports = { registerUpdates };
