# Emulator packs

Drop the pack zips here, with exactly these names (the Emulator page links to them):

- `SteelDiver_Pack.zip` (Windows)
- `SteelDiver_Pack_Mac.zip` (macOS)
- `SteelDiver_Pack_Android.zip` (Android)

GitHub refuses single files over 100 MB in a normal push, and the packs are bigger than that.
Use a GitHub Release (Releases, "Draft a new release", attach the zips) and point `file` in `data/mods.js` to the release asset URL instead.
