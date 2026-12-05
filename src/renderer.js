const $ = (id) => document.getElementById(id);
const toast = (message) => {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2300);
};
let currentLang = localStorage.getItem("ollfx-desktop-lang") || "tr";

async function loadInfo() {
  try {
    const s = await window.ollfx.getSystemInfo();
    $("cpu-name").textContent = s.cpu;
    $("cpu-meta").textContent = currentLang === "tr" ? s.cores + " mantıksal çekirdek" : s.cores + " logical cores";
    $("ram-total").textContent = s.totalRam + " GB";
    $("ram-free").textContent = (currentLang === "tr" ? "Kullanılabilir: " : "Available: ") + s.freeRam + " GB";
    $("os-version").textContent = s.release;
    $("os-arch").textContent = s.platform + " · " + s.arch;
    $("uptime").textContent = s.uptime + (currentLang === "tr" ? " sa" : " h");
  } catch {
    toast(currentLang === "tr" ? "Sistem bilgileri okunamadı." : "System information could not be read.");
  }
}

const translations = {
  tr: {
    ".nav-label":"ÇALIŞMA ALANI",
    ".nav[data-page='dashboard'] span":"Genel Bakış",
    ".nav[data-page='gaming'] span":"Oyun Profili",
    ".nav[data-page='system'] span":"Sistem Araçları",
    ".sidebar-bottom":"<span class=\"status-dot\"></span> GÜVENLİ MOD AKTİF <small>v100.0.0 • Windows</small>",
    ".sidebar-bottom small":"v100.0.0 • Windows",
    ".topbar .eyebrow":"PERFORMANS KONTROL MERKEZİ",
    ".pill":"<i></i> SİSTEM HAZIR",
    "#dashboard .hero .eyebrow":"KONTROL MERKEZİNE HOŞ GELDİN",
    "#dashboard .hero h2":"Her kare<br><em>önemli.</em>",
    "#dashboard .hero p":"Güvenli Windows araçları ve oyun ayarları tek panelde.",
    "#dashboard [data-goto]":"Oyun profiline git <b>→</b>",
    "#dashboard .hero-tag":"PERFORMANS İÇİN TASARLANDI <b>01 / 04</b>",
    "#dashboard .section-head:nth-of-type(2) h3":"Sistem özeti",
    "#dashboard #refresh":"↻ Yenile",
    "#dashboard .stat:nth-child(1) span":"İŞLEMCİ",
    "#dashboard .stat:nth-child(1) small":"İşlemci modeli",
    "#dashboard .stat:nth-child(2) span":"TOPLAM BELLEK",
    "#dashboard .stat:nth-child(3) span":"WINDOWS SÜRÜMÜ",
    "#dashboard .stat:nth-child(3) small":"Sistem mimarisi",
    "#dashboard .stat:nth-child(4) span":"ÇALIŞMA SÜRESİ",
    "#dashboard .stat:nth-child(4) small":"Son açılıştan beri",
    "#dashboard .section-head:nth-of-type(4) h3":"Hızlı araçlar",
    "#dashboard .action-card:nth-child(1) b":"Görev Yöneticisi",
    "#dashboard .action-card:nth-child(1) small":"Uygulamaları ve kaynakları görüntüle",
    "#dashboard .action-card:nth-child(2) b":"Oyun Modu",
    "#dashboard .action-card:nth-child(2) small":"Windows oyun ayarlarını aç",
    "#dashboard .action-card:nth-child(3) b":"Başlangıç Uygulamaları",
    "#dashboard .action-card:nth-child(3) small":"Açılışta çalışan uygulamaları incele",
    "#dashboard .action-card:nth-child(4) b":"Grafik Tercihleri",
    "#dashboard .action-card:nth-child(4) small":"Ekran kartı tercihlerini aç",
    "#dashboard .notice":"ⓘ OLL.FX sistem bilgilerini okur ve resmî Windows ayarlarını açar. Kayıt defterini, güvenlik ayarlarını veya sistem dosyalarını gizlice değiştirmez.",
    "#gaming .panel-intro .eyebrow":"OYUN PERFORMANSI",
    "#gaming .panel-intro h2":"Fortnite profili.",
    "#gaming .panel-intro p":"Windows'un yerleşik oyun ve grafik ayarlarını incele. Her değişikliği Windows içinde kendin onaylarsın.",
    "#gaming .check-row:nth-child(1) b":"Windows Oyun Modu",
    "#gaming .check-row:nth-child(1) small":"Oyun sırasında sistem kaynaklarının yönetimini iyileştirebilir.",
    "#gaming .check-row:nth-child(2) b":"Grafik tercihi",
    "#gaming .check-row:nth-child(2) small":"Fortnite için yüksek performanslı GPU tercihini Windows Grafik ayarlarından seç.",
    "#gaming .check-row:nth-child(3) b":"Başlangıç uygulamaları",
    "#gaming .check-row:nth-child(3) small":"Tanımadığın sistem süreçlerini kapatma; kullanmadığın başlangıç uygulamalarını incele.",
    "#gaming .check-row:nth-child(4) b":"Arka plan etkinliği",
    "#gaming .check-row:nth-child(4) small":"Oyun öncesi uygulamaları kapatmadan önce çalışmalarını kaydet.",
    "#gaming .check-row .outline":"Ayarları aç ↗",
    "#gaming .notice":"FPS artışı donanımına, oyunun sürümüne ve grafik ayarlarına bağlıdır. Hiçbir ayar sabit FPS veya sıfır gecikme garantisi vermez.",
    "#system .panel-intro .eyebrow":"WINDOWS ARAÇLARI",
    "#system .panel-intro h2":"Sistemin, kontrol sende.",
    "#system .panel-intro p":"Resmî Windows araçlarına güvenli kısayollar.",
    "#system .action-card:nth-child(1) b":"Görev Yöneticisi",
    "#system .action-card:nth-child(1) small":"Süreç ve performans izleme",
    "#system .action-card:nth-child(2) b":"Windows Update",
    "#system .action-card:nth-child(2) small":"Sistem güncellemelerini kontrol et",
    "#system .action-card:nth-child(3) b":"Başlangıç Uygulamaları",
    "#system .action-card:nth-child(3) small":"Oturum açılışındaki uygulamaları yönet",
    "#system .action-card:nth-child(4) b":"Windows Ayarları",
    "#system .action-card:nth-child(4) small":"Sistem ayarlarını aç",
    "#system .rollback .eyebrow":"DEĞİŞİKLİK GÜVENLİĞİ",
    "#system .rollback h3":"Önce geri alma planı",
    "#system .rollback p":"Bu sürüm sistem ayarlarını otomatik değiştirmez. Otomatik değişiklikler, yedekleme ve geri yükleme testleri tamamlanana kadar devre dışıdır.",
    "footer":"OLL.FX BEST TWEAKS <span>ŞEFFAF KONTROLLER · GERÇEKÇİ PERFORMANS</span>"
  },
  en: {
    ".nav-label":"WORKSPACE",
    ".nav[data-page='dashboard'] span":"Dashboard",
    ".nav[data-page='gaming'] span":"Gaming profile",
    ".nav[data-page='system'] span":"System tools",
    ".sidebar-bottom":"<span class=\"status-dot\"></span> SAFE MODE ACTIVE <small>v100.0.0 • Windows</small>",
    ".sidebar-bottom small":"v100.0.0 • Windows",
    ".topbar .eyebrow":"PERFORMANCE CONTROL CENTER",
    ".pill":"<i></i> SYSTEM READY",
    "#dashboard .hero .eyebrow":"WELCOME TO YOUR CONTROL CENTER",
    "#dashboard .hero h2":"Make every frame<br><em>count.</em>",
    "#dashboard .hero p":"Safe Windows utilities and gaming controls in one place.",
    "#dashboard [data-goto]":"Gaming profile <b>→</b>",
    "#dashboard .hero-tag":"BUILT FOR PERFORMANCE <b>01 / 04</b>",
    "#dashboard .section-head:nth-of-type(2) h3":"System snapshot",
    "#dashboard #refresh":"↻ Refresh",
    "#dashboard .stat:nth-child(1) span":"PROCESSOR",
    "#dashboard .stat:nth-child(1) small":"CPU model",
    "#dashboard .stat:nth-child(2) span":"INSTALLED MEMORY",
    "#dashboard .stat:nth-child(3) span":"WINDOWS VERSION",
    "#dashboard .stat:nth-child(3) small":"System architecture",
    "#dashboard .stat:nth-child(4) span":"UPTIME",
    "#dashboard .stat:nth-child(4) small":"Since last boot",
    "#dashboard .section-head:nth-of-type(4) h3":"Quick actions",
    "#dashboard .action-card:nth-child(1) b":"Task Manager",
    "#dashboard .action-card:nth-child(1) small":"View apps and resource usage",
    "#dashboard .action-card:nth-child(2) b":"Game Mode",
    "#dashboard .action-card:nth-child(2) small":"Open Windows gaming settings",
    "#dashboard .action-card:nth-child(3) b":"Startup Apps",
    "#dashboard .action-card:nth-child(3) small":"Review apps at sign-in",
    "#dashboard .action-card:nth-child(4) b":"Graphics preferences",
    "#dashboard .action-card:nth-child(4) small":"Open GPU preferences",
    "#dashboard .notice":"ⓘ OLL.FX reads system information and opens official Windows settings. It does not silently modify the registry, security settings or system files.",
    "#gaming .panel-intro .eyebrow":"GAMING PERFORMANCE",
    "#gaming .panel-intro h2":"Fortnite profile.",
    "#gaming .panel-intro p":"Review built-in Windows gaming and graphics settings. You approve every change inside Windows.",
    "#gaming .check-row:nth-child(1) b":"Windows Game Mode",
    "#gaming .check-row:nth-child(1) small":"May improve how system resources are managed while gaming.",
    "#gaming .check-row:nth-child(2) b":"Graphics preference",
    "#gaming .check-row:nth-child(2) small":"Choose the high-performance GPU preference for Fortnite in Windows Graphics settings.",
    "#gaming .check-row:nth-child(3) b":"Startup apps",
    "#gaming .check-row:nth-child(3) small":"Do not disable unknown system processes; review apps you do not need at startup.",
    "#gaming .check-row:nth-child(4) b":"Background activity",
    "#gaming .check-row:nth-child(4) small":"Save your work before closing apps before a game.",
    "#gaming .check-row .outline":"Open settings ↗",
    "#gaming .notice":"FPS depends on your hardware, game version and graphics settings. No setting guarantees fixed FPS or zero latency.",
    "#system .panel-intro .eyebrow":"WINDOWS UTILITIES",
    "#system .panel-intro h2":"Your system. Your control.",
    "#system .panel-intro p":"Safe shortcuts to official Windows tools.",
    "#system .action-card:nth-child(1) b":"Task Manager",
    "#system .action-card:nth-child(1) small":"Process and performance monitor",
    "#system .action-card:nth-child(2) b":"Windows Update",
    "#system .action-card:nth-child(2) small":"Check system updates",
    "#system .action-card:nth-child(3) b":"Startup Apps",
    "#system .action-card:nth-child(3) small":"Manage sign-in apps",
    "#system .action-card:nth-child(4) b":"Windows Settings",
    "#system .action-card:nth-child(4) small":"Open system settings",
    "#system .rollback .eyebrow":"CHANGE SAFETY",
    "#system .rollback h3":"Rollback-first design",
    "#system .rollback p":"This version does not automatically change system settings. Automated changes remain disabled until backup and restore tests are complete.",
    "footer":"OLL.FX BEST TWEAKS <span>TRANSPARENT CONTROLS · REALISTIC PERFORMANCE</span>"
  }
};

function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === name));
  document.querySelectorAll(".nav").forEach(b => b.classList.toggle("active", b.dataset.page === name));
  const titles = currentLang === "tr"
    ? { dashboard:"Genel Bakış", gaming:"Oyun Profili", system:"Sistem Araçları" }
    : { dashboard:"Dashboard", gaming:"Gaming profile", system:"System tools" };
  $("page-title").textContent = titles[name] || titles.dashboard;
}
function applyLanguage() {
  document.documentElement.lang = currentLang;
  for (const [selector, value] of Object.entries(translations[currentLang])) {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = value;
  }
  $("language-toggle").textContent = currentLang === "tr" ? "EN" : "TR";
  const active = document.querySelector(".nav.active");
  if (active) showPage(active.dataset.page);
}
document.querySelectorAll(".nav").forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.goto)));
document.querySelectorAll("[data-setting]").forEach(button => button.addEventListener("click", async () => {
  try {
    const result = await window.ollfx.openSettings(button.dataset.setting);
    toast(result.ok ? (currentLang === "tr" ? "Windows Ayarları açılıyor..." : "Opening Windows Settings...") : (currentLang === "tr" ? "Bu ayar kullanılamıyor." : "This setting is not available."));
  } catch { toast(currentLang === "tr" ? "Windows Ayarları açılamadı." : "Could not open Windows Settings."); }
}));
document.querySelectorAll("[data-tool]").forEach(button => button.addEventListener("click", async () => {
  try {
    const result = await window.ollfx.openTool(button.dataset.tool);
    toast(result.ok ? (currentLang === "tr" ? "Windows aracı açılıyor..." : "Opening Windows tool...") : (currentLang === "tr" ? "Araç açılamadı." : "Tool could not be opened."));
  } catch { toast(currentLang === "tr" ? "Windows aracı açılamadı." : "Could not open Windows tool."); }
}));
$("refresh").addEventListener("click", () => { loadInfo(); toast(currentLang === "tr" ? "Sistem bilgileri yenileniyor." : "Refreshing system snapshot."); });
$("language-toggle").addEventListener("click", () => {
  currentLang = currentLang === "tr" ? "en" : "tr";
  localStorage.setItem("ollfx-desktop-lang", currentLang);
  applyLanguage();
  loadInfo();
});
applyLanguage();
loadInfo();
