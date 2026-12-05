# OLL.FX Best Tweaks — V100

**Play smarter. Stay sharp. Take control.**

OLL.FX is a Windows gaming control-center project with a Turkish/English interface. V100 is the product roadmap target and application version label; it does **not** mean all 100 roadmap capabilities are already implemented.

## Project links
- Website: https://lexjaha.github.io/Tweaks/
- Source: https://github.com/LexJaha/Tweaks
- Windows installer builds: https://github.com/LexJaha/Tweaks/actions

## Project layout
- `index.html`, `style.css`, `script.js`: root copy of the animated landing page.
- `site/`: GitHub Pages website source (deployed from this folder).
- `src/`: Electron desktop app.
- `.github/workflows/pages.yml`: GitHub Pages deployment.
- `.github/workflows/build-windows.yml`: Windows NSIS installer build.

## Run the desktop app
```bash
npm install
npm start
```

## Build a Windows installer
```bash
npm install
npm run dist
```

The GitHub Actions workflow builds on Windows and uploads the installer as an artifact. The build uses `--publish never`; it does not need a GitHub personal access token.

## V100 roadmap
The 100 planned items are grouped into ten areas:
1. Core experience (01–10)
2. System intelligence (11–20)
3. Gaming lab (21–30)
4. Restore and safety (31–40)
5. Personal workspace (41–50)
6. Advanced monitoring (51–60)
7. Game experience (61–70)
8. Automation control (71–80)
9. Quality and accessibility (81–90)
10. V100 release validation (91–100)

The website lists the individual roadmap items in Turkish and English. Roadmap entries are planned capabilities, not a statement that they are already shipped.

## Current desktop capabilities
- Reads CPU model, logical core count, RAM totals/available memory, Windows release, architecture and uptime.
- Opens selected official Windows settings pages.
- Opens Task Manager.
- Provides dashboard, gaming profile and Windows utilities pages.
- Turkish/English desktop interface.

## Safety commitments
- No silent registry edits.
- No disabling Microsoft Defender, firewall, or essential Windows services.
- No unverified optimization commands.
- Any future system-changing action must show its effect, request approval, and provide a tested rollback path.
- No guaranteed FPS or "zero input lag" claims.
- Sensor and temperature readings depend on hardware and driver support.

OLL.FX is an independent project and is not affiliated with Epic Games or Microsoft.
