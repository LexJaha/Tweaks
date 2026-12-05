const { app, BrowserWindow, ipcMain, shell } = require("electron");
const os = require("node:os");
const { spawn } = require("node:child_process");
const path = require("node:path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 760,
    minWidth: 900,
    minHeight: 620,
    backgroundColor: "#080b12",
    title: "OLL.FX Best Tweaks",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, "index.html"));
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("system:info", () => ({
  platform: os.platform(),
  release: os.release(),
  arch: os.arch(),
  cpu: os.cpus()[0]?.model || "Unknown CPU",
  cores: os.cpus().length,
  totalRam: Math.round(os.totalmem() / 1024 ** 3),
  freeRam: Math.round(os.freemem() / 1024 ** 3),
  uptime: Math.floor(os.uptime() / 3600)
}));

const allowedSettings = new Set([
  "ms-settings:gaming-gamemode",
  "ms-settings:gaming-gamebar",
  "ms-settings:display-advancedgraphics",
  "ms-settings:startupapps",
  "ms-settings:windowsupdate"
]);

ipcMain.handle("system:open-settings", async (_event, uri) => {
  if (!allowedSettings.has(uri)) return { ok: false, message: "Settings page not allowed." };
  await shell.openExternal(uri);
  return { ok: true };
});

ipcMain.handle("system:open-tool", (_event, tool) => {
  const allowed = { taskmgr: "taskmgr.exe", settings: "ms-settings:" };
  if (!allowed[tool]) return { ok: false };
  spawn(allowed[tool], [], { detached: true, stdio: "ignore" }).unref();
  return { ok: true };
});
