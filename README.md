# OLL.FX Best Tweaks

**Performance, under control.**

OLL.FX is a Windows performance companion focused on transparency, user consent and reversible changes.

## Project areas
- `site/` — responsive product website, deployed through GitHub Pages.
- `src/` — Electron desktop application.
- `package.json` — Windows installer build configuration.
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment.
- `.github/workflows/build-windows.yml` — Windows EXE installer build.

## Website
After the Pages workflow completes, the site is available at:

https://lexjaha.github.io/Tweaks/

If Pages is not enabled automatically, open **Repository → Settings → Pages → Build and deployment → GitHub Actions**.

## Run the desktop app
Install Node.js LTS, then run:

```bash
npm install
npm start
```

## Build a Windows installer
On Windows:

```bash
npm install
npm run dist
```

The installer is generated in `release/`.

## Safety principles
- No silent registry modifications.
- No disabling Windows security features or essential services.
- Every future optimization must explain its effect and risk.
- Backups and rollback must be implemented before automated system changes.
- No fixed FPS or zero-latency guarantees.

The project is under active development. The website is a project showcase, not a claim that the installer is already released.
