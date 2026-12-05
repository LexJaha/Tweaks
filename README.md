# OLL.FX Best Tweaks — V50

**Your system. Your rules. Your control.**

OLL.FX is a bilingual (Turkish/English) Windows gaming control center. V50 is the target product scope, not a claim that all 50 features are already shipped.

## Project layout
- `index.html`, `style.css`, `script.js` — GitHub Pages root website.
- `site/` — source copy of the product website.
- `src/` — Electron desktop application.
- `.github/workflows/build-windows.yml` — Windows installer workflow.

## Website
https://lexjaha.github.io/Tweaks/

The site is published from the repository root so GitHub Pages can resolve its entry point and assets consistently.

## Desktop app
```bash
npm install
npm start
```

Build a Windows installer:
```bash
npm install
npm run dist
``

The build uses `--publish never`; it does not require a GitHub personal access token. The installer is uploaded as a GitHub Actions artifact.

## V50 scope (50 planned capabilities)
1 Dashboard; 2 Turkish UI; 3 English UI; 4 language switcher; 5 dark theme; 6 light theme; 7 responsive layout; 8 version details; 9 notifications; 10 activity log.
11 CPU detection; 12 GPU detection; 13 RAM monitor; 14 storage overview; 15 Windows version detection; 16 architecture detection; 17 temperature view (hardware-dependent); 18 startup apps; 19 background processes; 20 hardware report.
21 Fortnite profile; 22 universal game profile; 23 Game Mode shortcut; 24 GPU preference shortcut; 25 startup review guide; 26 overlay checklist; 27 network diagnostics; 28 latency measurement guide; 29 FPS session log; 30 profile export.
31 change preview; 32 confirmation screen; 33 backup manager; 34 rollback center; 35 restore history; 36 restore-point guide; 37 risk labels; 38 admin permission checks; 39 safe defaults; 40 safety audit.
41 update checker; 42 release notes; 43 diagnostics export; 44 offline mode; 45 shortcut center; 46 user profile; 47 multiple game profiles; 48 customizable dashboard; 49 performance comparison; 50 V50 release validation.

## Safety
- No silent registry edits.
- No disabling Defender, firewall, or essential Windows services.
- Explain impact and risk before any future system change.
- Backup and rollback must be tested before automated changes are enabled.
- No guaranteed FPS gains or "zero input lag" claims.
- Hardware temperature support depends on available sensors and drivers.

V50 is a roadmap target. Features are marked complete only after implementation and testing.
