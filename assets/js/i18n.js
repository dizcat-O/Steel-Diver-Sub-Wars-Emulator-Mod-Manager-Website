/* Every visible string of the page lives here (or in data/mods.js). English only, casual crew voice. */
(function () {
  var dict = {
    "doc.title": "Mod Dock | Steel Diver: Sub Wars mods for emulator",
    "doc.description": "Mods for Steel Diver: Sub Wars on 3DS emulators. First up: a 60 fps mod that keeps the game at normal speed.",
    "skip": "Skip to the mods",
    "nav.catalogue": "Mods",
    "nav.lab": "Frame lab",
    "nav.install": "Install",
    "nav.about": "About",
    "nav.label": "Main",
    "hero.h1": "Your mod dock for Steel Diver: Sub Wars.",
    "hero.sub": "Little patches for the 3DS game on emulator. Drop one in your pack, launch like always, dive.",
    "hero.cta": "Grab the 60 fps mod",
    "hero.cta2": "How to install",
    "hero.art": "A submarine breaks the surface next to a battleship hull, in the game's painted style.",
    "scope.label": "Sonar scope. Every blip is a mod.",
    "scope.group": "Sonar contacts",
    "scope.contact": "CONTACT",
    "scope.bearing": "BEARING",
    "scope.locked": "UNKNOWN",
    "scope.close": "CLOSE",
    "scope.far": "FAR",
    "cat.title": "What's docked",
    "cat.filter": "Filter the mods",
    "cat.search": "Search the sonar",
    "cat.search.ph": "Type a name",
    "cat.all": "All",
    "cat.performance": "Performance",
    "cat.visuals": "Looks",
    "cat.sound": "Sound",
    "cat.stats": "Stats",
    "cat.count.one": "1 contact",
    "cat.count.many": "{n} contacts",
    "cat.empty": "Nothing on the sonar. Clear the filter and ping again.",
    "cat.reset": "Clear the filter",
    "cat.list": "Mods",
    "row.locked": "Not docked yet",
    "brief.what": "What it does",
    "brief.crew": "Word from the crew",
    "brief.checked": "Tested on",
    "brief.limits": "Heads up",
    "brief.download": "Download",
    "brief.size": "Size",
    "brief.version": "Version",
    "brief.date": "Date",
    "brief.sha": "SHA-256",
    "brief.copy": "Copy",
    "brief.copied": "Copied",
    "brief.install": "See the three steps",
    "brief.off": "Turn it off or ditch it",
    "brief.medal.silver": "Silver medal: tested on one setup",
    "brief.medal.gold": "Gold medal: tested on Windows, Mac, both renderers and online",
    "brief.medal.none": "Not tested yet",
    "brief.medalkey": "Silver means tested on one setup. Gold means tested on Windows, Mac, both renderers and online.",
    "state.ok": "Tested",
    "state.required": "Needed",
    "state.partial": "Partly",
    "state.no": "Broken",
    "state.no-test": "Untested",
    "check.emulator": "Emulator",
    "check.game": "Game",
    "check.windows": "Windows",
    "check.mac": "macOS",
    "check.vulkan": "Renderer",
    "check.opengl": "Renderer",
    "check.online": "Online",
    "check.stereo": "3D",
    "lab.title": "Same speed, twice the frames",
    "lab.body": "Same sub, same speed, two windows. The left one redraws 30 times a second, the right one 60.",
    "lab.left": "Stock 3DS",
    "lab.right": "With the mod",
    "lab.rate": "{n} frames a second",
    "lab.play": "Play",
    "lab.pause": "Pause",
    "lab.slow": "Slow-mo x10",
    "lab.note": "If your screen does 60 Hz or more, the right window looks way smoother. That's all the mod does: it redraws more often. It doesn't make the game run faster.",
    "lab.screen": "Your screen refreshes about {n} times a second.",
    "lab.window.l": "Submarine redrawn 30 times a second",
    "lab.window.r": "Submarine redrawn 60 times a second",
    "inst.title": "Three steps, that's it",
    "inst.1": "Close Azahar.",
    "inst.1d": "The mod loads when the game boots, so the emulator has to be closed first.",
    "inst.2": "Drag the zip's contents into your pack folder.",
    "inst.2d": "That's the folder with LANCER.bat or LANCER.command in it. If it asks to merge folders, say yes. Nothing gets replaced.",
    "inst.3": "Launch the game like always.",
    "inst.3d": "Azahar's status bar should say around 60 FPS.",
    "inst.tip": "Dragged the folder instead of what's inside it? Then the mod just sleeps. Open the folder first, then drag everything out of it.",
    "inst.tree": "Where the files end up",
    "inst.new": "new",
    "inst.tree.root": "your pack folder",
    "inst.d1": "Got Azahar installed instead of the portable pack?",
    "inst.d1b": "Copy the zip's emulator/user/load folder into Azahar's data folder, so you end up with load/mods/00040000000D7E00/exefs/code.ips in there. On Windows that's %APPDATA%\\Azahar. On a Mac it's ~/Library/Application Support/Azahar.",
    "inst.d2": "Which game version do I need?",
    "inst.d2b": "The 5.5.0 update, same as in the pack. On another version or region the patch would hit the wrong code, so don't install it. The original code it expects has SHA-256 0BE9B7D2B192DFDEFC29BF6D032DD8E12A45650215B908656F116B9ACFA59F39.",
    "inst.d3": "My savestate looks unchanged",
    "inst.d3b": "A savestate made without the mod still carries the old code. Make a fresh one with the mod on.",
    "about.title": "About this dock",
    "about.body": "Fan project, nothing to do with Nintendo or Vitei. The mods here are tiny patches with no game files inside, so you need your own copy of the game. Steel Diver: Sub Wars and its art belong to Nintendo and Vitei. The pictures on this site come from the game, shown as a tribute.",
    "about.3ds": "On a real 3DS? Dizcat's Steel Diver Mod Manager is the console version.",
    "about.source": "Source of this site",
    "about.fonts": "Type: Big Shoulders by Patric King, SIL Open Font License 1.1. Mods and site by dizcat-O.",
    "foot.rack": "Emblems from the game's own paint set",
    "a11y.copied": "Copied to the clipboard"
  };

  window.SD_I18N = {
    lang: "en",
    t: function (key, vars) {
      var s = dict[key] || key;
      if (vars) for (var k in vars) s = s.replace("{" + k + "}", vars[k]);
      return s;
    },
    pick: function (v) { return v == null ? "" : v; },
    apply: function () {
      var t = this.t.bind(this);
      document.title = t("doc.title");
      var meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", t("doc.description"));
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var n = el.getAttribute("data-i18n-n");
        el.textContent = n == null ? t(el.getAttribute("data-i18n")) : t(el.getAttribute("data-i18n"), { n: n });
      });
      document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
        el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
          var p = pair.split(":"); if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
        });
      });
    }
  };
})();
