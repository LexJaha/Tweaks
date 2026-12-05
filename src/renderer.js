const $ = (id) => document.getElementById(id);
const toast = (message) => {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2300);
};

async function loadInfo() {
  try {
    const s = await window.ollfx.getSystemInfo();
    $("cpu-name").textContent = s.cpu;
    $("cpu-meta").textContent = s.cores + " logical cores";
    $("ram-total").textContent = s.totalRam + " GB";
    $("ram-free").textContent = "Available: " + s.freeRam + " GB";
    $("os-version").textContent = s.release;
    $("os-arch").textContent = s.platform + " · " + s.arch;
    $("uptime").textContent = s.uptime + " h";
  } catch {
    toast("System information could not be read.");
  }
}

function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === name));
  document.querySelectorAll(".nav").forEach(b => b.classList.toggle("active", b.dataset.page === name));
  const titles = { dashboard: "Dashboard", gaming: "Gaming profile", system: "System tools" };
  $("page-title").textContent = titles[name] || "Dashboard";
}

document.querySelectorAll(".nav").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});
document.querySelectorAll("[data-goto]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.goto));
});
document.querySelectorAll("[data-setting]").forEach(button => {
  button.addEventListener("click", async () => {
    try {
      const result = await window.ollfx.openSettings(button.dataset.setting);
      toast(result.ok ? "Opening Windows Settings..." : "This setting is not available.");
    } catch { toast("Could not open Windows Settings."); }
  });
});
document.querySelectorAll("[data-tool]").forEach(button => {
  button.addEventListener("click", async () => {
    try {
      const result = await window.ollfx.openTool(button.dataset.tool);
      toast(result.ok ? "Opening Windows tool..." : "Tool could not be opened.");
    } catch { toast("Could not open Windows tool."); }
  });
});
$("refresh").addEventListener("click", () => { loadInfo(); toast("System snapshot refreshed."); });
loadInfo();
