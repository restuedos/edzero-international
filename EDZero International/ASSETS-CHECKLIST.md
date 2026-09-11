# EDZero International — Assets Checklist

Final brand assets are in this folder (source of truth) and copied into the apps.

## Deployed

- [x] `LOGO FULL - on-light.png` → `apps/frontend/public/logo-full.png` + CMS `logo-auth.png` (charcoal + red — for white header/footer)
- [x] `LOGO ONLY - on-light.png` → `apps/frontend/public/logo-only.png` + CMS `logo-menu.png`
- [x] Original full/only (white/silver + red) → `apps/frontend/public/logo-*-on-dark.png` (hero / dark navbar)
- [x] `favicon_io/` → frontend + CMS favicons
  - `favicon.ico` → `apps/frontend/src/app/favicon.ico`
  - `apple-touch-icon.png` → `apps/frontend/src/app/apple-icon.png` (+ `public/apple-touch-icon.png`)
  - `android-chrome-512x512.png` → `apps/frontend/src/app/icon.png` (+ `public/`)
  - `android-chrome-192x192.png` → `apps/frontend/public/` + `apps/cms/src/admin/extensions/favicon.png`
  - `favicon-16x16.png` / `favicon-32x32.png` → `apps/frontend/public/`
  - `site.webmanifest` → `apps/frontend/public/site.webmanifest` (name: EDZero International)
- [ ] Company profile PDF (optional) — replace legacy COMPRO in `docs/legacy-ijef/`

## Source extras (not copied by default)

- `2X LOGO - EDZero International.png` — higher-res master (1536×1024); keep for print / future use
- `LOGO FULL|ONLY - EDZero International.png` — original on-dark masters
- `LOGO FULL|ONLY - on-light.png` — generated light-UI variants (silver→charcoal)
- `EDZero_LOGO_*_IJEF-palette.png` — experimental dark remaps (too low-contrast; prefer on-light)
- `favicon_io.zip` — original favicon pack archive

## Brand notes

- Display name: **EDZero International**
- Tagline: From Zero to Global Career
- Core message: Developing Indonesian Talent for Japan and Beyond
- Site: https://lpk.edzero.co.id

## Color palette (from logo mark)

Applied in `apps/frontend/src/app/globals.css` and CMS `apps/cms/src/admin/app.tsx`.

| Token | Hex | Use |
|-------|-----|-----|
| Primary | `#e00000` | CTA, links, accents (hinomaru / trail red) |
| Accent / deep | `#c00000` | Hover, dark gradient end |
| Primary soft | `#ff8a8a` | Text on dark surfaces |
| Ink | `#0a0a0a` | Hero / dark sections (`secondary`) |
| Silver | `#e8e8e8` / `#f0f0f0` | Highlights on dark |
| Charcoal | `#404040` | Secondary grey from logo letter bars |
| Surface | `#ffffff` / `#f5f5f5` | Page background / muted |

Neutrals are warm grey (not blue-slate) so they sit with the metallic silver in the logo.

## Re-copy after updating source files

```bash
# From repo root (edzero-international)
SRC="EDZero International"
# Light UI (header solid / footer / CMS)
cp "$SRC/LOGO FULL - on-light.png" apps/frontend/public/logo-full.png
cp "$SRC/LOGO ONLY - on-light.png" apps/frontend/public/logo-only.png
cp "$SRC/LOGO FULL - on-light.png" apps/cms/src/admin/extensions/logo-auth.png
cp "$SRC/LOGO ONLY - on-light.png" apps/cms/src/admin/extensions/logo-menu.png
# Dark UI (hero navbar)
cp "$SRC/LOGO FULL - EDZero International.png" apps/frontend/public/logo-full-on-dark.png
cp "$SRC/LOGO ONLY - EDZero International.png" apps/frontend/public/logo-only-on-dark.png
cp "$SRC/favicon_io/favicon.ico" apps/frontend/src/app/favicon.ico
cp "$SRC/favicon_io/apple-touch-icon.png" apps/frontend/src/app/apple-icon.png
cp "$SRC/favicon_io/android-chrome-512x512.png" apps/frontend/src/app/icon.png
cp "$SRC/favicon_io/android-chrome-192x192.png" apps/cms/src/admin/extensions/favicon.png
cp "$SRC/favicon_io/android-chrome-192x192.png" apps/frontend/public/
cp "$SRC/favicon_io/android-chrome-512x512.png" apps/frontend/public/
cp "$SRC/favicon_io/favicon-16x16.png" apps/frontend/public/
cp "$SRC/favicon_io/favicon-32x32.png" apps/frontend/public/
cp "$SRC/favicon_io/apple-touch-icon.png" apps/frontend/public/
```
