/*
 * The mod list. One entry per mod. To add a mod: copy the "60fps" entry, change the fields,
 * drop the zip in /downloads and fill bytes and sha256.
 *
 *   medal   "silver" (tested on one setup) | "gold" (Windows + Mac + both renderers + online) | "none"
 *   crew    portrait file in assets/img/crew/ (without .webp), shown in the speech bubble
 *   checks  state: "ok" | "partial" | "no" | "required" | "no-test"
 */
window.SD_MODS = [
  {
    id: "60fps",
    version: "1.0.1",
    date: "2026-11-30",
    cover: "assets/img/art/cover-60fps.webp",
    cover600: "assets/img/art/cover-60fps-600.webp",
    crew: "crew-23",
    medal: "silver",
    title: "60 FPS render",
    tagline: "Twice the frames. Same speed.",
    summary: "The 3DS game draws 30 pictures a second. This mod squeezes in an extra one between every game step, with the camera, subs and torpedoes nudged half a step ahead. Movement and camera turns come out smooth at 60 fps, while the game logic, mission timers and network code stay at 30 steps a second.",
    crewSays: "Nothing speeds up, promise. I checked the clock: one second per second.",
    steps: [
      { title: "Close Azahar.", text: "The mod loads when the game boots, so the emulator has to be closed first." },
      { title: "Drag the zip's contents into your pack folder.", text: "That's the folder with LANCER.bat or LANCER.command in it. If it asks to merge folders, say yes. Nothing gets replaced. Open the zip first and drag what's inside, not the zip's folder." },
      { title: "Launch the game like always.", text: "Azahar's status bar should say around 60 FPS." }
    ],
    limits: [
      "Radar, levers and the top HUD stay at 30 fps, so the interface doesn't run fast.",
      "Something that suddenly changes direction can overshoot by half a step for one frame.",
      "Your PC needs to hold full speed already: the mod doubles the drawing work.",
      "Online matches: 1.0.1 stops the mod from clashing with the network thread, but it was only tested solo. Tell me if it still looks off."
    ],
    checks: [
      { key: "Emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "Game", value: "Update 5.5.0 installed", state: "required" },
      { key: "Windows", value: "Windows", state: "ok" },
      { key: "macOS", value: "Files checked, emulator never run on a real Mac", state: "partial" },
      { key: "Renderer", value: "Vulkan", state: "ok" },
      { key: "Renderer", value: "OpenGL", state: "no-test" },
      { key: "Online", value: "Online play (network code untouched)", state: "no-test" },
      { key: "3D", value: "3D slider mode: boots, not checked by eye", state: "partial" }
    ],
    files: {
      file: "downloads/SteelDiver_60FPS_A_GLISSER.zip",
      name: "SteelDiver_60FPS_A_GLISSER.zip",
      bytes: 11927,
      sha256: "940121861efe1faeb0cbc8f169366b6feb7dbac85d69c5517eec9ba2a5942d6b"
    },
    faq: [
      { q: "Got Azahar installed instead of the portable pack?", a: "Copy the zip's emulator/user/load folder into Azahar's data folder, so you end up with load/mods/00040000000D7E00/exefs/code.ips in there. On Windows that's %APPDATA%\\Azahar. On a Mac it's ~/Library/Application Support/Azahar." },
      { q: "Which game version do I need?", a: "The 5.5.0 update, same as in the pack. On another version or region the patch would hit the wrong code, so don't install it. The original code it expects has SHA-256 0BE9B7D2B192DFDEFC29BF6D032DD8E12A45650215B908656F116B9ACFA59F39." },
      { q: "My savestate looks unchanged", a: "A savestate made without the mod still carries the old code. Make a fresh one with the mod on." },
      { q: "How do I turn it off?", a: "Rename emulator/user/load/mods/00040000000D7E00/exefs/code.ips to code.ips.off, or delete the folder 00040000000D7E00. It takes effect next time the game starts." }
    ]
  }
];

/* Emulator packs on the Emulator page. file = path in the repo (or a full URL, e.g. a GitHub Release asset). */
window.SD_PACKS = [
  { id: "windows", name: "Windows", file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/packs-v1/SteelDiverPC_Pack_Release.rar", name_file: "SteelDiverPC_Pack_Release.rar", size: "273 MB",
    note: "Portable Azahar, ready to go. Extract it anywhere (it is a .rar, use 7-Zip or WinRAR), then run LANCER.bat." },
  { id: "macos", name: "macOS", file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/packs-v1/SteelDiver_Pack_Mac.zip", name_file: "SteelDiver_Pack_Mac.zip", size: "393 MB",
    note: "Unzip it, then run LANCER.command.\nCan't launch the .command? Do this:\n1. Open Terminal.\n2. Type chmod +x and a space.\n3. Drag the .command file into the Terminal window.\n4. Press Enter." },
  { id: "android", name: "Android", file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/packs-v1/SteelDiver_Pack_Android.zip", name_file: "SteelDiver_Pack_Android.zip", size: "446 MB",
    note: "Azahar APK plus the data folder. Install the APK, then pick the folder in the app. Not tested on a phone yet." }
];
