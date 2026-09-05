# Codeforces + Polygon Facelift

A tiny Chrome extension (Manifest V3) that restyles [Codeforces](https://codeforces.com) and [Polygon](https://polygon.codeforces.com): system font, card layout with soft shadows, cleaner tables, pill-style limits on problem pages, and a tidier Polygon header/menu/grids. Rating and verdict colors are left untouched.

## Install (load unpacked)

1. Clone or download this repo.
2. Open `chrome://extensions`, turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the repo folder.
4. Reload any open Codeforces / Polygon tabs.

Click the toolbar icon to toggle the styles on/off (the tab reloads; the setting syncs across your Chrome profile).

Works in any Chromium browser (Edge, Brave, Arc, ...). For Firefox, use `styles/*.css` with [Stylus](https://addons.mozilla.org/firefox/addon/styl-us/) instead.

## Layout

```
manifest.json        MV3 manifest
background.js        registers the CSS content scripts and handles the on/off toggle
styles/codeforces.css
styles/polygon.css
icons/
```

## Customising

Colors and fonts are CSS variables at the top of each stylesheet (`--cf-*` / `--pg-*`). Edit them, then hit the reload button for the extension on `chrome://extensions`.

## Packaging a zip

```sh
zip -r cf-facelift.zip manifest.json background.js styles icons
```
