/*
 * The catalogue. One entry per mod. To publish a mod: copy an "available" entry, change the fields,
 * drop the zip in /downloads and fill size and sha256.
 *
 *   status    "available" or "locked" (locked = a slot in the list that is not docked yet)
 *   category  performance | visuals | sound | stats  (picks the emblem and the sonar bearing sector)
 *   bearing   0-359, where the contact shows on the sonar scope (0 = north)
 *   range     0-1, distance from the centre of the scope (small = recent)
 *   crew      portrait file in assets/img/crew/ (without .webp) used in the speech bubble
 *   medal     "silver" (tested on one setup) | "gold" (Windows + Mac + both renderers + online) | "none"
 *   checks    state: "ok" | "partial" | "no" | "required" | "no-test"
 */
window.SD_CATEGORIES = [
  { id: "performance", emblem: "e16", sector: 45 },
  { id: "visuals", emblem: "e14", sector: 215 },
  { id: "sound", emblem: "e31", sector: 300 },
  { id: "stats", emblem: "e05", sector: 140 }
];

window.SD_MODS = [
  {
    id: "60fps",
    status: "available",
    category: "performance",
    bearing: 48,
    range: 0.5,
    version: "1.0.0",
    date: "2026-11-30",
    cover: "assets/img/art/cover-60fps.webp",
    cover600: "assets/img/art/cover-60fps-600.webp",
    crew: "crew-23",
    medal: "silver",
    title: "60 FPS render",
    tagline: "Twice the frames. Same speed.",
    summary: "The 3DS game draws 30 pictures a second. This mod squeezes in an extra one between every game step, with the camera, subs and torpedoes nudged half a step ahead. Movement and camera turns come out smooth at 60 fps, while the game logic, mission timers and network code stay at 30 steps a second.",
    crewSays: "Nothing speeds up, promise. I checked the clock: one second per second.",
    limits: [
      "Radar, levers and the top HUD stay at 30 fps, so the interface doesn't run fast.",
      "Something that suddenly changes direction can overshoot by half a step for one frame.",
      "Your PC needs to hold full speed already: the mod doubles the drawing work."
    ],
    checks: [
      { key: "emulator", value: "Azahar 2127.0.1", state: "ok" },
      { key: "game", value: "Update 5.5.0 installed", state: "required" },
      { key: "windows", value: "Windows", state: "ok" },
      { key: "mac", value: "Files checked, emulator never run on a real Mac", state: "partial" },
      { key: "vulkan", value: "Vulkan", state: "ok" },
      { key: "opengl", value: "OpenGL", state: "no-test" },
      { key: "online", value: "Online play (network code untouched)", state: "no-test" },
      { key: "stereo", value: "3D slider mode: boots, not checked by eye", state: "partial" }
    ],
    files: {
      file: "downloads/SteelDiver_60FPS_A_GLISSER.zip",
      name: "SteelDiver_60FPS_A_GLISSER.zip",
      bytes: 11319,
      sha256: "47664e34d2f35ab4dc47d4cd8509b4aaaad15ad55ef4e79b9aaa0de358171c3d"
    },
    howTo: "Rename emulator/user/load/mods/00040000000D7E00/exefs/code.ips to code.ips.off, or delete the folder 00040000000D7E00. It takes effect next time the game starts."
  },
  {
    id: "locked-stats",
    status: "locked",
    category: "stats",
    bearing: 150,
    range: 0.78,
    title: "Submarine stats",
    tagline: "Not docked yet"
  },
  {
    id: "locked-paint",
    status: "locked",
    category: "visuals",
    bearing: 222,
    range: 0.66,
    title: "Paint and emblems",
    tagline: "Not docked yet"
  },
  {
    id: "locked-music",
    status: "locked",
    category: "sound",
    bearing: 305,
    range: 0.84,
    title: "Music and sounds",
    tagline: "Not docked yet"
  }
];
