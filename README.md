# OLL.FX Best Tweaks

A Windows desktop performance companion built with Electron.

## Current version: 1.0.0

### Included
- Dark, responsive dashboard
- Read-only system snapshot (CPU model, logical cores, RAM, Windows release, uptime)
- Quick links to official Windows Game Mode, Graphics, Startup Apps and Windows Update settings
- Task Manager shortcut
- Safe-by-default: no silent registry edits, security changes, service disabling, or file deletion

## Run locally
1. Install Node.js LTS.
2. In this repository folder run `npm install`.
3. Run `npm start`.

## Build Windows installer
On a Windows computer, run:

```bash
npm install
npm run dist
```

The installer will be written to `release/`.

## Roadmap
- Add measured, opt-in optimizations with a preview of each change.
- Add a restore point / per-setting backup workflow before applying changes.
- Add a Fortnite profile with clear explanations and no guaranteed-FPS claims.

This application does not promise a fixed FPS increase. Results depend on hardware, drivers, game version and settings.
