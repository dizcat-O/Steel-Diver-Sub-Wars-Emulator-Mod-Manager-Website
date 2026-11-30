# Mod Dock

A mod browser for **Steel Diver: Sub Wars** on 3DS emulators (Azahar and friends).
Static site, no build step, no tracking, no cookies. Plain HTML, CSS and a bit of JavaScript.

The mods listed here are small patches that you drop into an emulator pack.
For the console version, see [Dizcat's Steel Diver Mod Manager](https://github.com/dizcat-O/Dizcat-s-Steel-Diver-Sub-Wars-Mod-Manager).

## What's on it

- **60 FPS render**: draws an extra frame between every game step (30 to 60 fps) without speeding the game up.
  Zip in `downloads/`, with size and SHA-256 shown on its page so you can check what you grabbed.
- Three "not docked yet" slots (sub stats, paint and emblems, music and sounds) that keep a place for what comes next.
- A frame lab: the same submarine crossing two windows, one redrawn at 30 fps and one at 60 fps.
- Install steps, with what to do if the emulator isn't the portable pack.

## Preview it

Any static server works. From this folder:

```
python -m http.server 8765
```

Then open <http://127.0.0.1:8765/>. Opening `index.html` straight from disk works too.

## Add a mod

Everything about a mod lives in [`data/mods.js`](data/mods.js).

1. Put the zip in `downloads/`.
2. Get its size and hash (PowerShell): `(Get-Item downloads\MyMod.zip).Length` and `(Get-FileHash downloads\MyMod.zip -Algorithm SHA256).Hash.ToLower()`.
3. Copy the `60fps` entry in `SD_MODS`, change the fields, fill `files.bytes` and `files.sha256`.
4. Pick a `category` (`performance`, `visuals`, `sound`, `stats`) and a `bearing` / `range` so the mod's blip lands somewhere free on the sonar scope.
5. Optional: a cover in `assets/img/art/` and a crew portrait in `assets/img/crew/` (the speech bubble).

A mod with `status: "locked"` shows as a greyed "not docked yet" slot. Page texts (nav, headings, install steps) are in [`assets/js/i18n.js`](assets/js/i18n.js).

## Publish on GitHub Pages

Settings, Pages, "Deploy from a branch", branch `main`, folder `/ (root)`.
The `.nojekyll` file is already here. The site then lives at `https://<user>.github.io/<repo>/`.

## Layout

```
index.html            the page
assets/css/site.css   all styles (OKLCH colours, no framework)
assets/js/app.js      catalogue, sonar scope, briefing panel
assets/js/lab.js      the 30 vs 60 fps frame lab
assets/js/i18n.js     page texts
data/mods.js          the catalogue
downloads/            mod zips
assets/img/           art, portraits, emblems and UI pieces taken from the game
assets/fonts/         Big Shoulders (self-hosted)
```

## Legal bits

- Fan project, not affiliated with Nintendo or Vitei. Steel Diver: Sub Wars and its artwork belong to Nintendo and Vitei.
  The pictures on this site come from the game and are shown as a tribute. If you are a rights holder and want something removed, open an issue.
- The mods contain no game files. You need your own copy of the game.
- Fonts: Big Shoulders Display and Big Shoulders Stencil Display by Patric King, SIL Open Font License 1.1 (see `assets/fonts/`).
