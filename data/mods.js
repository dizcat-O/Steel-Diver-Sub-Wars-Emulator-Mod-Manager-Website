/*
 * The mod list. One entry per mod. To add a mod: copy the "60fps" entry, change the fields,
 * drop the zip in /downloads and fill bytes and sha256.
 *
 *   medal   "silver" (tested on one setup) | "gold" (Windows + Mac + both renderers + online) | "none"
 *   crew    portrait file in assets/img/crew/ (without .webp), shown in the speech bubble
 *   checks  state: "ok" | "partial" | "no" | "required" | "no-test"
 */
/* Mac: "Replace" on a folder in Finder erases the folder already there, so Mac players copy with Terminal's ditto,
 * which only adds and updates files. */
var MAC_STEP = " On a Mac, don't drag them in: Finder's Replace erases your own folder. Open \"Installing on a Mac\" below.";
var MAC_DATA = " On a Mac, don't use Finder for this either: in Terminal type ditto and a space, drag in the zip's emulator/user folder, then type ~/Library/Application\\ Support/Azahar after it (keep a space between the two) and press Return.";
var MAC_FAQ = {
  q: "Installing on a Mac",
  a: "Don't drag the folders in with Finder. If it offers to Replace a folder and you accept, yours is erased, game and saves with it. Copy with Terminal instead, it only adds and updates files.\n1. Close Azahar.\n2. Unzip the download with a double click (Safari may have done it already).\n3. Open Terminal, type ditto and a space.\n4. Drag the unzipped folder into the Terminal window.\n5. Drag your pack folder in after it, the one with Launch.command (LANCER.command in older packs). Keep a space between the two.\n6. Press Return."
};

window.SD_MODS = [
  {
    id: "dlcfix",
    badge: "New",
    version: "1.0.0",
    date: "2026-12-07",
    cover: "assets/img/art/cover-dlcfix.webp",
    cover600: "assets/img/art/cover-dlcfix-600.webp",
    crew: "crew-23",
    medal: "none",
    title: "DLC submarine fix",
    tagline: "Your DLC subs stop crashing at launch.",
    summary: "With 14 of the 15 DLC submarines (Giant Z-Class, Type XXI, Victor III and the others) the game crashes the moment a mission or a match starts. The DLC in the packs was put together with its contents in alphabetical order (0, 1, 10, 11 ... 2, 20) instead of number order, so the game asks for your submarine's bow and gets another file. This fix puts the DLC's index back in order. It replaces one 7 KB file: no game code, model or texture changes, and your save is not touched.",
    crewSays: "It was never the propellers. Somebody filed number 2 after number 19.",
    steps: [
      { title: "Close Azahar.", text: "The emulator has to be closed while the file is replaced." },
      { title: "Put the zip's contents in your pack folder.", text: "On Windows, drag them into the folder with Launch.bat in it (LANCER.bat in older packs). If it asks to merge folders and replace a file, say yes. Open the zip first and drag what's inside, not the zip's folder. On a Mac or Android, don't drag folders in: replace just the one file, see the questions below." },
      { title: "Launch the game like always.", text: "Pick a DLC submarine and start a mission." }
    ],
    limits: [
      "Only for a DLC that crashes. If you installed your own DLC and its submarines work, don't install this: it would break them.",
      "Launched in solo mission 1 with six DLC submarines: Giant Z-Class, Blue-Marine, Soryu, Type XXI, Nautilus and S-Class. The other nine point at the right file according to an automatic check, but were not launched.",
      "Not tested in a multiplayer match, on a real Mac or on Android.",
      "Don't resume a savestate made around the crash. Start from the title screen.",
      "The zip contains the DLC's index file (title metadata, 7 KB), fixed and original. No models, textures or sounds. You need your own copy of the game."
    ],
    checks: [
      { key: "Emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "DLC", value: "The DLC from the Windows, Mac and Android packs on this site", state: "required" },
      { key: "Windows", value: "Windows", state: "ok" },
      { key: "macOS", value: "Not run on a real Mac", state: "no-test" },
      { key: "Android", value: "Not run on a phone", state: "no-test" },
      { key: "Submarines", value: "6 of 15 launched, all 15 checked in the files", state: "partial" },
      { key: "Online", value: "Not tested in a real match", state: "no-test" }
    ],
    files: {
      file: "downloads/SteelDiver_DLC_Fix_A_GLISSER.zip",
      name: "SteelDiver_DLC_Fix_A_GLISSER.zip",
      bytes: 10922,
      sha256: "585ba30e3c991a3c0da8eab1dc3d26b49e7b2610c898ea09ac21924c693467e3"
    },
    faq: [
      { q: "How do I know this is my problem?", a: "The game crashes just as a mission or match starts when you use a DLC submarine, while the Type VII U-boat and the normal submarines work." },
      { q: "On a Mac", a: "Don't drag the emulator folder onto your pack: Finder's Replace would wipe your folder. Open your pack's emulator/user/sdmc/Nintendo 3DS folder, go down through the two folders of zeros to title/0004008c/000d7e00/content, and replace only 00000000.tmd with the one from the zip." },
      { q: "On Android", a: "In the data folder you picked in the Azahar app, open sdmc/Nintendo 3DS, go down through the two folders of zeros to title/0004008c/000d7e00/content, and replace 00000000.tmd with the one from the zip. Not tested on a phone." },
      { q: "Got Azahar installed instead of the portable pack?", a: "Only if your DLC is the one from these packs. Back up your own 00000000.tmd first, then replace it in %APPDATA%\\Azahar\\sdmc\\Nintendo 3DS (two folders of zeros) title\\0004008c\\000d7e00\\content. On a Mac the data folder is ~/Library/Application Support/Azahar." },
      { q: "Does it work with the other mods?", a: "Yes. It shares no file with them, so install them in any order." },
      { q: "How do I turn it off?", a: "Close Azahar and copy tools/dlcfix/original/00000000.tmd from your pack folder back over emulator/user/sdmc/Nintendo 3DS/(zeros)/(zeros)/title/0004008c/000d7e00/content/00000000.tmd. The crash comes back with it." }
    ]
  },
  {
    id: "remaster",
    badge: "New",
    version: "1.0.0",
    date: "2026-12-05",
    cover: "assets/img/art/cover-remaster.webp",
    cover600: "assets/img/art/cover-remaster-600.webp",
    crew: "crew-23",
    medal: "none",
    title: "Remaster",
    tagline: "New skies, new light, any time of day.",
    summary: "A graphics overhaul: new skies with cumulus, sunset, starry night, storm and overcast moods and a sharper moon, lighting reworked for each of them, finer water, fog that melts the far mountains into the horizon, and rock, ground, vegetation and water textures redone with real surface scans. It also adds a time of day changer: press SELECT in a mission, pick Day, Sunset, Night, Storm or Overcast, and the scene changes at once. The 60 FPS and free camera mods are included.",
    crewSays: "Midnight at lunchtime. I only had to press one button.",
    steps: [
      { title: "Close Azahar.", text: "The mod loads when the game boots, so the emulator has to be closed first." },
      { title: "Put the zip's contents in your pack folder.", text: "On Windows, drag them into the folder with Launch.bat in it (LANCER.bat in older packs). If it asks to merge folders or replace files, say yes. Open the zip first and drag what's inside, not the zip's folder." + MAC_STEP },
      { title: "Launch the game and press SELECT in a mission.", text: "A Time of day panel opens on the bottom screen. D-pad left and right change the time, SELECT closes it. START still pauses. If SELECT pauses the game instead, the mod is not loaded." }
    ],
    limits: [
      "The scenery change is mostly above the water. Below the surface, a mission at its own time looks close to the original.",
      "It includes the 60 FPS and free camera patch, because the game can only load one code patch. If you install the 60 FPS or free camera zip afterwards, it replaces that file and the time changer is gone.",
      "60 FPS asks more of your PC than the original 30. The new scenery alone cost 4 to 9 % of top speed on an RX 7600 at 6x resolution; not measured on a weak PC.",
      "The chosen time stays from one mission to the next until you close the game. It is visual only: timer, physics and save are unchanged and nothing is sent to other players.",
      "Seen once in testing: right after switching to Sunset the sub showed below the surface. It did not happen again in later runs. Tell me if you see it.",
      "For this game and the 3DS HOME Menu it turns custom textures on and the texture filter (xBRZ and others) off: under Vulkan a filter turns custom textures into garbage. Your own per-game settings for those two are replaced.",
      "Don't resume an old savestate: it keeps the old fog, light and code.",
      "Not with the Christmas mod: remove it first, both change the same skies, textures and fog.",
      "3D mode is not supported: keep Azahar's 3D on Off.",
      "Only missions 1 and 2 have been looked at. Missions 3 and up and multiplayer maps have not been seen.",
      "The zip contains modified copies of the game's models and scene files. You need your own copy of the game."
    ],
    checks: [
      { key: "Emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "Game", value: "European version with update 5.5.0", state: "required" },
      { key: "Windows", value: "Windows", state: "ok" },
      { key: "macOS", value: "Not run on a real Mac", state: "no-test" },
      { key: "Renderer", value: "Vulkan", state: "ok" },
      { key: "Renderer", value: "OpenGL", state: "no-test" },
      { key: "Launch", value: "From the European 3DS HOME Menu and directly", state: "ok" },
      { key: "Missions", value: "Missions 1 and 2", state: "partial" },
      { key: "Buttons", value: "SELECT tested with simulated presses, not yet with a real controller", state: "partial" },
      { key: "Online", value: "Not tested in a real match", state: "no-test" },
      { key: "3D", value: "3D mode: not supported, keep Azahar 3D Off", state: "no" }
    ],
    files: {
      file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/mods-v1/SteelDiver_Remaster_A_GLISSER.zip",
      name: "SteelDiver_Remaster_A_GLISSER.zip",
      bytes: 75289588,
      sha256: "39cff0075e3cc170835885e85db77715e26c1c773fb6f591ff31d7f083d7c9dc"
    },
    faq: [
      MAC_FAQ,
      { q: "How do I turn it off?", a: "Close Azahar and double-click REMASTER_OFF.bat (REMASTER_OFF.command on a Mac) in your pack folder. It removes what this mod added and puts the 60 FPS and free camera patch back. If you had neither before, then delete emulator/user/load/mods/00040000000D7E00/exefs/code.ips. If you use the HD textures, install their zip again afterwards." },
      { q: "SELECT pauses the game instead of opening the panel", a: "The mod is not loaded. Close Azahar, put the zip's contents in the folder of the pack you actually launch, as in step 2 (on a Mac, see \"Installing on a Mac\"), and start from the title screen, not from a savestate." },
      { q: "Does it work with the other mods?", a: "Lancia Marica sits side by side. With the HD textures, install those first and this one after: it replaces a few of their pictures. 60 FPS and free camera are already inside, so don't install their zips on top. Not with the Christmas mod." },
      { q: "Got Azahar installed instead of the portable pack?", a: "Copy the config and load folders from the zip's emulator/user folder into Azahar's data folder. On Windows that's %APPDATA%\\Azahar. On a Mac it's ~/Library/Application Support/Azahar. The REMASTER_OFF scripts only work in the portable pack." + MAC_DATA },
      { q: "Which game version do I need?", a: "The European game with the 5.5.0 update, same as in the pack. The mod patches the game's code, so on another version or region it would hit the wrong code: don't install it. The original code it expects has SHA-256 0BE9B7D2B192DFDEFC29BF6D032DD8E12A45650215B908656F116B9ACFA59F39." }
    ]
  },
  {
    id: "christmas",
    badge: "New",
    version: "1.1.0",
    date: "2026-12-03",
    cover: "assets/img/art/cover-christmas.webp",
    cover600: "assets/img/art/cover-christmas-600.webp",
    crew: "crew-23",
    medal: "none",
    title: "Christmas",
    tagline: "Snow on the cliffs, carols on the bridge.",
    summary: "The whole game dressed up for December. Red and green menus and instruments, a gold and red control room on the main menu, a Santa hat on the logo, snowy mountains under a pink winter dusk, icy teal water with snow falling underneath, a Christmas paint box in the garage, and the music replaced by real recordings of Christmas music played by United States Air Force bands. It changes pictures, fog, light and music, not the game code or your save.",
    crewSays: "I hung lights over the periscope. The captain says they are tactical.",
    steps: [
      { title: "Close Azahar.", text: "The mod loads when the game boots, so the emulator has to be closed first." },
      { title: "Put the zip's contents in your pack folder.", text: "On Windows, drag them into the folder with Launch.bat in it (LANCER.bat in older packs). If it asks to merge folders or replace files, say yes. Open the zip first and drag what's inside, not the zip's folder." + MAC_STEP },
      { title: "Launch the game like always.", text: "Nothing to tick: the zip switches custom textures on. If the title logo is red and wears a Santa hat, it worked." }
    ],
    limits: [
      "Install it after the HD textures mod: it replaces about a hundred of the HD pictures. If you install the HD textures again later, install this zip again after them.",
      "Don't resume an old savestate: it keeps the old fog and light. Make a new one with the mod on.",
      "The zip brings two small per-game config files, for the 3DS HOME Menu and for the game, to switch custom textures on. If you had set your own per-game settings for those two, they are replaced.",
      "Only the menus, the garage and missions 1 and 2 have been looked at. Some pictures in missions 3 and up and on multiplayer maps may still be the originals.",
      "The music cuts and loops were set by measurement, not by ear. If a track sounds wrong, tell me.",
      "Not tested in an online match, on OpenGL, on a real Mac or on a real console.",
      "The zip contains modified copies of the game's pictures and scene files. You need your own copy of the game."
    ],
    checks: [
      { key: "Emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "Game", value: "Update 5.5.0 installed", state: "required" },
      { key: "Windows", value: "Windows", state: "ok" },
      { key: "macOS", value: "Not run on a real Mac", state: "no-test" },
      { key: "Renderer", value: "Vulkan", state: "ok" },
      { key: "Renderer", value: "OpenGL", state: "no-test" },
      { key: "Launch", value: "From the European 3DS HOME Menu and from Azahar's game list", state: "ok" },
      { key: "Missions", value: "Menus, garage, missions 1 and 2", state: "partial" },
      { key: "Music", value: "Title and mission 1 confirmed playing; never judged by ear", state: "partial" },
      { key: "Online", value: "Not tested in a real match", state: "no-test" }
    ],
    files: {
      file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/mods-v1/SteelDiver_Christmas_A_GLISSER.zip",
      name: "SteelDiver_Christmas_A_GLISSER.zip",
      bytes: 121513630,
      sha256: "9b0357c688fb83cafafe355380ad8179f9fdc04d4a4b4b53456acfcb56760e5f"
    },
    faq: [
      MAC_FAQ,
      { q: "How do I turn it off?", a: "Close Azahar and double-click NOEL_OFF.bat (NOEL_OFF.command on a Mac) in your pack folder. It deletes only what this mod added. If you use the HD textures, install their zip again afterwards." },
      { q: "Where does the music come from?", a: "Recordings by United States Air Force bands, published as US government works in the public domain and taken from Wikimedia Commons. CREDITS_MUSIQUE.txt in the zip lists each one with a link. The US armed forces do not endorse this mod." },
      { q: "Does it work with the other mods?", a: "It shares no files with the 60 FPS, free camera or Lancia Marica mods, so they sit side by side. With the HD textures, install those first and this one after." },
      { q: "Music is festive but the pictures are not", a: "Check that you said yes to merging and replacing (on a Mac, that you used Terminal as in \"Installing on a Mac\"), so both folders under emulator/user/load/textures arrived, and start the game from the title screen, not from a savestate. The pictures load from the European HOME Menu (the one in the pack) or when you start the game from Azahar's list." },
      { q: "Got Azahar installed instead of the portable pack?", a: "Copy the config and load folders from the zip's emulator/user folder into Azahar's data folder. On Windows that's %APPDATA%\\Azahar. On a Mac it's ~/Library/Application Support/Azahar." + MAC_DATA },
      { q: "Which game version do I need?", a: "The 5.5.0 update, same as in the pack. The files are made from that version's files, so another version or region may not match." }
    ]
  },
  {
    id: "60fps",
    version: "1.0.3",
    date: "2026-12-01",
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
      { title: "Put the zip's contents in your pack folder.", text: "On Windows, drag them into the folder with Launch.bat in it (LANCER.bat in older packs). If it asks to merge folders, say yes. Nothing gets replaced. Open the zip first and drag what's inside, not the zip's folder." + MAC_STEP },
      { title: "Launch the game like always.", text: "Azahar's status bar should say around 60 FPS." }
    ],
    limits: [
      "Radar, levers and the top HUD stay at 30 fps, so the interface doesn't run fast.",
      "Something that suddenly changes direction can overshoot by half a step for one frame.",
      "Your PC needs to hold full speed already: the mod draws twice as many frames. If it drops below 100%, lower the internal resolution in Azahar.",
      "Keep Azahar's 3D on Off (it is in the pack). 1.0.2 skips the game's right-eye picture, which only 3D mode uses, to save a good chunk of the drawing work.",
      "Online play: one multiplayer match tested at a steady 60 fps. Tell me if it looks off on your setup."
    ],
    checks: [
      { key: "Emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "Game", value: "Update 5.5.0 installed", state: "required" },
      { key: "Windows", value: "Windows", state: "ok" },
      { key: "macOS", value: "Files checked, emulator never run on a real Mac", state: "partial" },
      { key: "Renderer", value: "Vulkan", state: "ok" },
      { key: "Renderer", value: "OpenGL", state: "no-test" },
      { key: "Online", value: "Online match: one tested at 60 fps", state: "ok" },
      { key: "3D", value: "3D mode: not supported, keep Azahar 3D Off", state: "no" }
    ],
    both: { label: "Download with the free camera", file: "downloads/SteelDiver_60FPS_FreeCamera_A_GLISSER.zip", name: "SteelDiver_60FPS_FreeCamera_A_GLISSER.zip", bytes: 20832, sha256: "6319ed919f42665f3254d76a9a85aed68329042313d56213170fe87987cbf6f4" },
    files: {
      file: "downloads/SteelDiver_60FPS_A_GLISSER.zip",
      name: "SteelDiver_60FPS_A_GLISSER.zip",
      bytes: 18195,
      sha256: "2f2587525eced71e4c45b81bed865c11645517faf75de771b251c9504497ba7a"
    },
    faq: [
      MAC_FAQ,
      { q: "Got Azahar installed instead of the portable pack?", a: "Copy the zip's emulator/user/load folder into Azahar's data folder, so you end up with load/mods/00040000000D7E00/exefs/code.ips in there. On Windows that's %APPDATA%\\Azahar. On a Mac it's ~/Library/Application Support/Azahar." + MAC_DATA },
      { q: "Which game version do I need?", a: "The 5.5.0 update, same as in the pack. On another version or region the patch would hit the wrong code, so don't install it. The original code it expects has SHA-256 0BE9B7D2B192DFDEFC29BF6D032DD8E12A45650215B908656F116B9ACFA59F39." },
      { q: "My savestate looks unchanged", a: "A savestate made without the mod still carries the old code. Make a fresh one with the mod on." },
      { q: "How do I turn it off?", a: "Rename emulator/user/load/mods/00040000000D7E00/exefs/code.ips to code.ips.off, or delete the folder 00040000000D7E00. It takes effect next time the game starts." }
    ]
  },
  {
    id: "freecam",
    version: "1.2.0",
    date: "2026-12-04",
    cover: "assets/img/art/cover-freecam.webp",
    cover600: "assets/img/art/cover-freecam-600.webp",
    crew: "crew-23",
    medal: "none",
    title: "Free camera",
    tagline: "Fly around, anywhere. Hold L+R, let go.",
    summary: "Hold L and R together, then let go of either one, to take the camera and fly anywhere: in a mission, an online match, while you spectate, even a menu with a 3D scene. Do the same again to hand it back. A small panel on the bottom screen lists the controls, and you see the surface or the underwater world depending on where the camera is, not where the sub is. It does not change the frame rate: for 60 fps take the 60 FPS mod, or both in one zip.",
    crewSays: "Dead is not the end. Now I get the best seat in the house -- or I just take it whenever I want.",
    steps: [
      { title: "Close Azahar.", text: "The mod loads when the game boots, so the emulator has to be closed first." },
      { title: "Put the zip's contents in your pack folder.", text: "On Windows, drag them into the folder with Launch.bat in it (LANCER.bat in older packs). If it asks to merge folders, say yes. Nothing gets replaced. Open the zip first and drag what's inside, not the zip's folder." + MAC_STEP },
      { title: "Launch the game like always.", text: "Hold L and R together, then let go of either one, to take the camera. Works in a mission, an online match, or while spectating -- not gated to any one mode anymore." }
    ],
    limits: [
      "1.2.0 fixes players, ships and scenery vanishing at some camera angles: the game was still choosing what to draw from the direction of its own camera. Checked in solo missions 1 and 2, not yet in a real multiplayer match. If you have an older version, install the new zip over it.",
      "1.1.0 drops the spectate-only gate entirely: the camera now works wherever a world is loaded, not just while you're spectating. The toggle itself also moved: it fires when you release the L+R hold, not when you press it, so it never doubles as some other combo the game reads.",
      "Version 1.0.0 never switched on in a real spectated match (it was waiting for the wrong signal); 1.0.1 fixed that but kept the spectate-only restriction, which 1.1.0 removes.",
      "The game draws nothing past its own view distance. With the camera above water, a submarine deep under the surface is not drawn (the game's rule): take the camera under water. The sea follows the sub rather than the free camera.",
      "It does not change the frame rate. Install only one of the three zips (60 FPS, free camera, both): they share one patch file."
    ],
    checks: [
      { key: "Emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "Game", value: "Update 5.5.0 installed", state: "required" },
      { key: "Windows", value: "Windows", state: "ok" },
      { key: "macOS", value: "Not run on a real Mac", state: "no-test" },
      { key: "Renderer", value: "Vulkan", state: "ok" },
      { key: "Renderer", value: "OpenGL", state: "no-test" },
      { key: "Scope", value: "Works anywhere a world is loaded; not yet tried live in an online match", state: "partial" }
    ],
    both: { label: "Download with 60 FPS", file: "downloads/SteelDiver_60FPS_FreeCamera_A_GLISSER.zip", name: "SteelDiver_60FPS_FreeCamera_A_GLISSER.zip", bytes: 20832, sha256: "6319ed919f42665f3254d76a9a85aed68329042313d56213170fe87987cbf6f4" },
    files: {
      file: "downloads/SteelDiver_FreeCamera_A_GLISSER.zip",
      name: "SteelDiver_FreeCamera_A_GLISSER.zip",
      bytes: 19850,
      sha256: "3556f795737cc49b9c4624347d4d38561308389e6814e8b937fa568f29d276d9"
    },
    faq: [
      MAC_FAQ,
      { q: "How do I use it?", a: "Hold L and R together, then let go of either one, to take the camera; do the same again to give it back. Circle pad moves (forward, back, sideways), D-pad turns and looks up or down, A and B go up and down, hold X to go 4x faster and Y to go slower. The game ignores your buttons while it is on, and a panel on the bottom screen reminds you of the controls." },
      { q: "Can I use it with the 60 FPS mod?", a: "Yes, but not by installing both zips: they use the same patch file and the second would replace the first. Use the Download with 60 FPS button instead, it has both in one zip." },
      { q: "Got Azahar installed instead of the portable pack?", a: "Copy the zip's emulator/user/load folder into Azahar's data folder, so you end up with load/mods/00040000000D7E00/exefs/code.ips in there. On Windows that's %APPDATA%\\Azahar. On a Mac it's ~/Library/Application Support/Azahar." + MAC_DATA },
      { q: "Which game version do I need?", a: "The 5.5.0 update, same as in the pack. On another version or region the patch would hit the wrong code, so don't install it. The original code it expects has SHA-256 0BE9B7D2B192DFDEFC29BF6D032DD8E12A45650215B908656F116B9ACFA59F39." },
      { q: "How do I turn it off?", a: "Rename emulator/user/load/mods/00040000000D7E00/exefs/code.ips to code.ips.off, or delete the folder 00040000000D7E00. It takes effect next time the game starts." }
    ]
  },
  {
    id: "marica",
    badge: "New",
    version: "1.2.0",
    date: "2026-12-01",
    cover: "assets/img/art/cover-marica.webp",
    cover600: "assets/img/art/cover-marica-600.webp",
    crew: "crew-23",
    medal: "none",
    title: "Lancia Marica",
    tagline: "A 1969 Italian coupe, in the first sub slot.",
    summary: "The first submarine now is a Lancia Flaminia Marica, the 1969 Ghia coupe: its own low-poly model, hand-painted textures (1024x512 on Azahar), its own stats and name in the menus. It takes the Garfish's slot in your submarine menu. Online, the game only sends the name of each sub's model and everyone loads it from his own files. The car is stored in two unused test models of the game, so a player without the mod who picks the Garfish stays a normal Garfish on your screen, and you only see the car on players who have the mod.",
    crewSays: "Parking is easy. Diving is the hard part.",
    steps: [
      { title: "Close Azahar.", text: "The mod loads when the game boots, so the emulator has to be closed first." },
      { title: "Put the zip's contents in your pack folder.", text: "On Windows, drag them into the folder with Launch.bat in it (LANCER.bat in older packs). If it asks to merge folders, say yes. Nothing gets replaced. Open the zip first and drag what's inside, not the zip's folder." + MAC_STEP },
      { title: "Launch the game and press Y on the main menu.", text: "The first submarine is now the Lancia Marica, in silver by default." }
    ],
    limits: [
      "It takes over the first submarine slot, so you cannot pick the real Garfish while the mod is installed. Its stats: 5 torpedoes, reload 6 s, strength B, turn 5, surface 7, submerged 9, durability 4, dive 7. The hit area is a little longer and wider.",
      "A player without the mod sees your sub as the game's plain grey training submarine, not as a Garfish: the game offers no way to show a Garfish to them without also showing the car in the wrong places on your side.",
      "Not tested in a real online match, on OpenGL, on a real Mac or on a real console yet.",
      "Coming from 1.1.0? Delete romfs/models/n2ply_s001.bcmdl and n2ply_s001_prow.bcmdl from the mod folder, otherwise the real Garfish keeps looking like a car for you.",
      "The menu name is changed in English and French only. Other languages keep the name Garfish but still show the car.",
      "In first person you see a flat bonnet, not the cabin: the camera sits right above the car.",
      "The zip contains modified copies of a few game files (two unused test models, the paint mask, small data files, menu scene files, four text files) and one new HD texture. You need your own copy of the game."
    ],
    checks: [
      { key: "Emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "Game", value: "Update 5.5.0 installed", state: "required" },
      { key: "Windows", value: "Windows", state: "ok" },
      { key: "macOS", value: "Not run on a real Mac", state: "no-test" },
      { key: "Renderer", value: "Vulkan", state: "ok" },
      { key: "Renderer", value: "OpenGL", state: "no-test" },
      { key: "Online", value: "Not tested in a real match", state: "no-test" }
    ],
    files: {
      file: "downloads/SteelDiver_LanciaMarica_A_GLISSER.zip",
      name: "SteelDiver_LanciaMarica_A_GLISSER.zip",
      bytes: 559531,
      sha256: "786b5a5d8f654f1e5ece55d41204794c5292cfa23faa3b0fde894137b1ffbbdb"
    },
    faq: [
      MAC_FAQ,
      { q: "Do other players see the car?", a: "Only players who have the mod see it. The game sends just the name of each sub's model and every player loads it from his own files. The car lives in two unused test models, so a player without the mod who picks the Garfish is still a normal Garfish on your screen. They see your sub as the game's plain grey training submarine. Not tested in a real match yet." },
      { q: "Can I use it with the 60 FPS and free camera mods?", a: "Yes. Those mods use the exefs folder, this one uses romfs, so they sit side by side and you can install them in any order." },
      { q: "Got Azahar installed instead of the portable pack?", a: "Copy the zip's emulator/user/load folder into Azahar's data folder, so you end up with load/mods/00040000000D7E00/romfs in there. On Windows that's %APPDATA%\\Azahar. On a Mac it's ~/Library/Application Support/Azahar." + MAC_DATA },
      { q: "I installed version 1.1.0, what do I do?", a: "Delete emulator/user/load/mods/00040000000D7E00/romfs/models/n2ply_s001.bcmdl and n2ply_s001_prow.bcmdl, then install the new zip. 1.1.0 had put the car in the Garfish's own files, 1.2.0 does not." },
      { q: "Does it work with the HD textures pack?", a: "Yes. The zip adds one 1024x512 texture to the same load/textures folder and a pack.json with the same options, nothing of the HD pack is replaced. Without custom textures turned on in Azahar you get the 256x128 version stored in the game file." },
      { q: "Which game version do I need?", a: "The 5.5.0 update, same as in the pack. The files are copies of that version's files, so another version or region may not match." },
      { q: "How do I change the car's colour?", a: "The car comes in silver and the Pattern tab of the submarine menu is where colours are picked, but I have not checked how every pattern and colour looks on the car yet. Tell me if something looks wrong." },
      { q: "How do I turn it off?", a: "Rename emulator/user/load/mods/00040000000D7E00/romfs to romfs.off. Don't delete the 00040000000D7E00 folder, the 60 FPS and free camera mods live in it. It takes effect next time the game starts." }
    ]
  },
  {
    id: "hdtextures",
    version: "1.0.1",
    date: "2026-12-01",
    cover: "assets/img/art/cover-hdtex.webp",
    cover600: "assets/img/art/cover-hdtex-600.webp",
    crew: "crew-23",
    medal: "silver",
    title: "HD textures",
    tagline: "Sharper menus, radar and subs.",
    summary: "534 of the game's textures (menus, buttons, medals, HUD, radar, compass, sub hulls, seabed and effects from missions 1 and 2) enlarged 4x. Each one gets whichever method matches the original best when tested on a shrunken copy: a careful sharpening filter or one of three AI upscalers, always with the original colours kept. Azahar swaps them in as the game loads. Best with a 3x or 4x internal resolution.",
    crewSays: "Same picture, just less fuzz. The radar finally has edges.",
    steps: [
      { title: "Close Azahar.", text: "The textures load when the game boots, so the emulator has to be closed first." },
      { title: "Put the zip's contents in your pack folder.", text: "On Windows, drag them into the folder with Launch.bat in it (LANCER.bat in older packs). If it asks to merge folders, say yes. Nothing gets replaced. Open the zip first and drag what's inside, not the zip's folder." + MAC_STEP },
      { title: "Turn on custom textures.", text: "In Azahar go to Emulation, Configure, Graphics, Utility and tick \"Use custom textures\". Tick \"Preload custom textures\" too, so nothing pops in late. Azahar ships with both off, so the pack does nothing until you do this." },
      { title: "Launch the game like always.", text: "Set the internal resolution to 3x or 4x (Graphics) to see the difference. At 1x there is not much to see." }
    ],
    limits: [
      "Only the 534 textures captured in the menus, the submarine screens and missions 1 and 2 are covered. Text the game draws itself, Mii pictures, and anything only seen in missions 3 and up or in multiplayer maps stay as they were.",
      "A few fine patterns (like the diagonal stripes of a selected list row) come out smoother than the original.",
      "It needs about 0.7 GB of extra graphics memory. It works together with the 60 FPS mod.",
      "AI enlargement adds plausible detail, it does not bring back the artists' originals."
    ],
    checks: [
      { key: "Emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "Game", value: "Update 5.5.0 installed", state: "required" },
      { key: "Windows", value: "Windows", state: "ok" },
      { key: "macOS", value: "Not run on a real Mac", state: "no-test" },
      { key: "Renderer", value: "Vulkan", state: "ok" },
      { key: "Renderer", value: "OpenGL", state: "no-test" },
      { key: "Setting", value: "Use custom textures must be ticked", state: "required" }
    ],
    files: {
      file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/mods-v1/SteelDiver_HD_Textures_A_GLISSER.zip",
      name: "SteelDiver_HD_Textures_A_GLISSER.zip",
      bytes: 81681112,
      sha256: "7da236c999b870b5a4bb428118246de5ad15d77851abed105bffcdc7b51211a3"
    },
    faq: [
      MAC_FAQ,
      { q: "I see no difference", a: "Check that \"Use custom textures\" is ticked in Azahar (Graphics, Utility), then restart the game. Also raise the internal resolution to 3x or 4x: at 1x the screen is too small to show it." },
      { q: "Which game version do I need?", a: "The 5.5.0 update, same as in the pack. The files are named after Azahar's hash of each original texture, so another version or region may not match." },
      { q: "How do I turn it off?", a: "Untick \"Use custom textures\" in Azahar, or delete emulator/user/load/textures/00040000000D7E00." }
    ]
  }
];

/* Emulator packs on the Emulator page. file = path in the repo (or a full URL, e.g. a GitHub Release asset). */
window.SD_PACKS = [
  { id: "windows", name: "Windows", file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/packs-v1/SteelDiverPC_Pack_Release.rar", name_file: "SteelDiverPC_Pack_Release.rar", size: "273 MB",
    note: "Portable Azahar, ready to go. Extract it anywhere (it is a .rar, use 7-Zip or WinRAR), then run Launch.bat." },
  { id: "macos", name: "macOS", file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/packs-v1/SteelDiver_Pack_Mac.zip", name_file: "SteelDiver_Pack_Mac.zip", size: "393 MB",
    note: "Unzip it, then run Launch.command.\nCan't launch the .command? Do this:\n1. Open Terminal.\n2. Type chmod +x and a space.\n3. Drag the .command file into the Terminal window.\n4. Press Enter." },
  { id: "android", name: "Android", file: "https://github.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/releases/download/packs-v1/SteelDiver_Pack_Android.zip", name_file: "SteelDiver_Pack_Android.zip", size: "446 MB",
    note: "Azahar APK plus the data folder. Install the APK, then pick the folder in the app. Not tested on a phone yet." }
];
