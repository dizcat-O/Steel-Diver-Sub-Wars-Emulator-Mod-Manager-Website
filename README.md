# Dizcat's SDSW PC Mods

A small mod browser for **Steel Diver: Sub Wars** on PC emulators (Azahar and friends).
Static site, no build step, no tracking, no cookies. Plain HTML, CSS and a bit of JavaScript.

Four views, one page:

- **Home**: one button, "Explore mods".
- **Mods**: a tile for each mod (just the 60 FPS render for now).
- **Emulator**: download the emulator pack zip for Windows, macOS or Android (hosted as assets of the `packs-v1` GitHub Release, linked from `SD_PACKS` in `data/mods.js`).
- **A mod** (click its tile): download, short description, the install steps, and the details tucked in drawers (heads up, tested on, hash check, FAQ).

For the 3DS console version, see [Dizcat's Steel Diver Mod Manager](https://github.com/dizcat-O/Dizcat-s-Steel-Diver-Sub-Wars-Mod-Manager).

## Lobby radio

The Lobby view shows the open Steel Diver lobbies on Pretendo. `.github/workflows/lobby.yml`
runs `tools/lobby/list_lobbies.py` about every 5 minutes (GitHub often runs it later) and
force-pushes `lobby.json` to the `status` branch, which the page reads. It needs the
`SDSW_ACCOUNT` repository secret. To stop it, disable the workflow or delete the secret.
Unofficial client: not run by Pretendo or Nintendo.

## Preview it

```
python -m http.server 8765
```

Then open <http://127.0.0.1:8765/>. Opening `index.html` straight from disk works too.

## Add a mod

Everything about a mod lives in [`data/mods.js`](data/mods.js).

1. Put the zip in `downloads/`.
2. Get its size and hash (PowerShell): `(Get-Item downloads\MyMod.zip).Length` and `(Get-FileHash downloads\MyMod.zip -Algorithm SHA256).Hash.ToLower()`.
3. Copy the `60fps` entry in `SD_MODS`, change the fields, fill `files.bytes` and `files.sha256`.
4. Add a cover in `assets/img/art/` (5:2 ratio) and a crew portrait in `assets/img/crew/` for the speech bubble.

The tile and the mod page are built from that entry, steps and FAQ included.

## Publish on GitHub Pages

Settings, Pages, "Deploy from a branch", branch `main`, folder `/ (root)`. The `.nojekyll` file is already here.

## Layout

```
index.html            the page (home, mods and mod views)
assets/css/site.css   all styles (OKLCH colours, no framework)
assets/js/app.js      tiles, mod page, hash routing (#/, #/mods, #/mod/<id>)
data/mods.js          the mod list
downloads/            mod zips
assets/img/           art, portrait and UI pieces taken from the game
```

## Legal bits

- Fan project, not affiliated with Nintendo or Vitei. Steel Diver: Sub Wars and its artwork belong to Nintendo and Vitei.
  The pictures on this site come from the game and are shown as a tribute. If you are a rights holder and want something removed, open an issue.
- The mods contain no game files. You need your own copy of the game.
- Type: system Arial/Helvetica, the closest common match to the 3DS UI text. No font files are shipped.
