const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("ollfx", {
  getSystemInfo: () => ipcRenderer.invoke("system:info"),
  openSettings: (uri) => ipcRenderer.invoke("system:open-settings", uri),
  openTool: (tool) => ipcRenderer.invoke("system:open-tool", tool)
});
