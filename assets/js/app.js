/* Three views in one page: home, mods (tiles), one mod (details + install steps). Hash routing. */
(function () {
  "use strict";
  var MODS = window.SD_MODS || [];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (s) { return document.querySelector(s); };
  var STATES = { ok: "Tested", required: "Needed", partial: "Partly", no: "Broken", "no-test": "Untested" };
  var MEDALS = {
    silver: "Silver medal: tested on one setup",
    gold: "Gold medal: tested on Windows, Mac, both renderers and online"
  };
  var TITLES = { home: "Dizcat's SDSW PC Mods", mods: "Mods | Dizcat's SDSW PC Mods", emulator: "Emulator | Dizcat's SDSW PC Mods", lobby: "Lobby | Dizcat's SDSW PC Mods" };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function kb(b) { return b >= 1048576 ? (b / 1048576).toFixed(1) + " MB" : (b / 1024).toFixed(1) + " KB"; }
  function mod(id) { return MODS.filter(function (m) { return m.id === id; })[0]; }

  /* ---------- mods page: tiles ---------- */
  function renderTiles() {
    var ul = $("#tiles");
    ul.textContent = "";
    MODS.forEach(function (m) {
      var li = el("li");
      var a = el("a", "tile plate rivets");
      a.href = "#/mod/" + m.id;
      var fig = el("div", "tile__cover");
      var im = el("img"); im.src = m.cover; im.alt = ""; im.width = 1200; im.height = 480; im.loading = "lazy";
      if (m.cover600) { im.srcset = m.cover600 + " 600w, " + m.cover + " 1200w"; im.sizes = "(min-width: 700px) 24rem, 90vw"; }
      fig.appendChild(im);
      if (m.badge) fig.appendChild(el("span", "tile__badge", m.badge));
      if (m.medal && MEDALS[m.medal]) {
        var mi = el("img", "tile__medal"); mi.src = "assets/img/ui/medal-" + m.medal + ".png"; mi.alt = MEDALS[m.medal]; mi.title = MEDALS[m.medal]; mi.width = 24; mi.height = 40;
        fig.appendChild(mi);
      }
      a.appendChild(fig);
      var body = el("div", "tile__body");
      body.appendChild(el("h3", null, m.title));
      body.appendChild(el("p", null, m.tagline));
      a.appendChild(body);
      var meta = el("div", "tile__meta");
      meta.appendChild(el("span", "tile__chip", "v" + m.version));
      meta.appendChild(el("span", "tile__size", kb(m.files.bytes)));
      meta.appendChild(el("span", "tile__go", "Details"));
      a.appendChild(meta);
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  /* ---------- emulator page: packs ---------- */
  function renderPacks() {
    var ul = $("#packs");
    ul.textContent = "";
    (window.SD_PACKS || []).forEach(function (p) {
      var li = el("li", "pack plate rivets");
      li.appendChild(el("h3", null, p.name));
      li.appendChild(el("p", null, p.note));
      var a = el("a", "btn btn--brass", "Download");
      a.href = p.file; a.setAttribute("download", p.name_file || "");
      if (p.size) a.appendChild(el("span", "btn__sub", p.size));
      li.appendChild(a);
      ul.appendChild(li);
      if (/^https?:/.test(p.file) || location.protocol === "file:" || !window.fetch) return;
      fetch(p.file, { method: "HEAD" }).then(function (r) {
        if (r.ok) {
          var n = Number(r.headers.get("content-length"));
          if (n) a.appendChild(el("span", "btn__sub", (n / 1048576).toFixed(0) + " MB"));
        } else { soon(a); }
      }, function () { soon(a); });
    });
  }
  function soon(a) {
    a.textContent = "Coming soon";
    a.className = "btn btn--steel";
    a.setAttribute("aria-disabled", "true");
    a.removeAttribute("href"); a.removeAttribute("download");
  }

  /* ---------- one mod ---------- */
  function drawer(summary, node) {
    var d = el("details", "drawer");
    d.appendChild(el("summary", null, summary));
    d.appendChild(node);
    return d;
  }

  function renderMod(m) {
    var root = $("#mod");
    root.textContent = "";

    var back = el("a", "back", "All mods"); back.href = "#/mods";
    root.appendChild(back);

    var head = el("header", "mod__head");
    var hg = el("div");
    var h = el("h2", "h2", m.title); h.id = "mod-h"; h.tabIndex = -1;
    hg.appendChild(h);
    hg.appendChild(el("p", "mod__tag", m.tagline));
    head.appendChild(hg);
    if (m.medal && MEDALS[m.medal]) {
      var mw = el("div", "mod__medal");
      var mi = el("img"); mi.src = "assets/img/ui/medal-" + m.medal + ".png"; mi.alt = ""; mi.width = 24; mi.height = 40;
      mw.appendChild(mi); mw.appendChild(el("span", null, MEDALS[m.medal]));
      head.appendChild(mw);
    }
    root.appendChild(head);

    var top = el("div", "mod__top");

    var left = el("div", "mod__left");
    var cover = el("figure", "mod__cover");
    var im = el("img"); im.src = m.cover; im.alt = ""; im.width = 1200; im.height = 480;
    if (m.cover600) { im.srcset = m.cover600 + " 600w, " + m.cover + " 1200w"; im.sizes = "(min-width: 1000px) 640px, 92vw"; }
    cover.appendChild(im);
    left.appendChild(cover);
    left.appendChild(el("p", "mod__sum", m.summary));
    var say = el("div", "speech");
    var face = el("img", "speech__face"); face.src = "assets/img/crew/" + m.crew + ".webp"; face.alt = ""; face.width = 72; face.height = 72;
    say.appendChild(face);
    var sb = el("div", "speech__box");
    sb.appendChild(el("span", "speech__who", "Word from the crew"));
    sb.appendChild(el("p", null, m.crewSays));
    say.appendChild(sb);
    left.appendChild(say);
    top.appendChild(left);

    var card = el("aside", "dl plate rivets");
    var btn = el("a", "btn btn--brass", "Download");
    btn.href = m.files.file; btn.setAttribute("download", m.files.name);
    btn.appendChild(el("span", "btn__sub", kb(m.files.bytes)));
    card.appendChild(btn);
    var facts = el("dl", "facts");
    [["Version", m.version], ["Date", m.date], ["Size", kb(m.files.bytes)]].forEach(function (f) {
      var d = el("div"); d.appendChild(el("dt", null, f[0])); d.appendChild(el("dd", null, f[1])); facts.appendChild(d);
    });
    card.appendChild(facts);
    if (m.both) {   /* second download: this mod and its partner in one zip */
      var both = el("a", "btn btn--steel btn--small", m.both.label || "Both mods in one zip");
      both.href = m.both.file; both.setAttribute("download", m.both.name);
      both.appendChild(el("span", "btn__sub", kb(m.both.bytes)));
      card.appendChild(both);
      card.appendChild(el("p", "dl__note", "Install only one of the zips: they all use the same patch file, so a second one replaces the first."));
    }
    top.appendChild(card);
    root.appendChild(top);

    /* install steps */
    var inst = el("section", "inst");
    inst.appendChild(el("h3", "h3", "Install in three steps"));
    var ol = el("ol", "steps");
    m.steps.forEach(function (s, i) {
      var li = el("li", "step plate rivets");
      var n = el("img", "step__n"); n.src = "assets/img/ui/tab-level" + i + "-on.png"; n.alt = String(i + 1); n.width = 60; n.height = 80;
      li.appendChild(n);
      var d = el("div"); d.appendChild(el("h4", null, s.title)); d.appendChild(el("p", null, s.text));
      li.appendChild(d);
      ol.appendChild(li);
    });
    inst.appendChild(ol);
    root.appendChild(inst);

    /* the rest, tucked away */
    var drawers = el("div", "drawers");

    var ul = el("ul", "limits");
    m.limits.forEach(function (x) { ul.appendChild(el("li", null, x)); });
    drawers.appendChild(drawer("Heads up", ul));

    var dl = el("dl", "checks");
    m.checks.forEach(function (c) {
      var row = el("div", "check check--" + c.state);
      row.appendChild(el("dt", null, c.key));
      var dd = el("dd");
      dd.appendChild(el("span", "check__val", c.value));
      dd.appendChild(el("span", "check__state", STATES[c.state]));
      row.appendChild(dd);
      dl.appendChild(row);
    });
    drawers.appendChild(drawer("Tested on", dl));

    function shaRow(label, hash) {
      var row = el("div", "sha");
      row.appendChild(el("span", "sha__k", label));
      row.appendChild(el("code", null, hash));
      var cp = el("button", "btn btn--steel btn--small", "Copy"); cp.type = "button"; cp.dataset.copy = hash;
      row.appendChild(cp);
      return row;
    }
    var sha = el("div");
    sha.appendChild(shaRow(m.both ? "This zip" : "SHA-256", m.files.sha256));
    if (m.both) sha.appendChild(shaRow("Both in one zip", m.both.sha256));
    drawers.appendChild(drawer("Check your download", sha));

    m.faq.forEach(function (f) { drawers.appendChild(drawer(f.q, el("p", null, f.a))); });
    root.appendChild(drawers);
  }

  /* ---------- routing ---------- */
  var views = { home: $("#view-home"), mods: $("#view-mods"), emulator: $("#view-emulator"), lobby: $("#view-lobby"), mod: $("#view-mod") };

  function route() {
    var h = location.hash, m = /^#\/mod\/([\w-]+)/.exec(h), name = "home", found = null;
    if (m && (found = mod(m[1]))) name = "mod";
    else if (/^#\/mods/.test(h)) name = "mods";
    else if (/^#\/emulator/.test(h)) name = "emulator";
    else if (/^#\/lobby/.test(h)) name = "lobby";

    Object.keys(views).forEach(function (k) { views[k].hidden = k !== name; });
    document.body.setAttribute("data-view", name);
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === (name === "home" ? "home" : name === "mod" ? "mods" : name);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });

    var focusEl;
    if (name === "mod") { renderMod(found); document.title = found.title + " | Dizcat's SDSW PC Mods"; focusEl = $("#mod-h"); }
    else if (name === "mods") { document.title = TITLES.mods; focusEl = $("#mods-h"); }
    else if (name === "emulator") { document.title = TITLES.emulator; focusEl = $("#emu-h"); }
    else if (name === "lobby") { document.title = TITLES.lobby; focusEl = $("#lobby-h"); }
    else { document.title = TITLES.home; focusEl = $("#h1"); }

    if (window.SD_LOBBY) window.SD_LOBBY[name === "lobby" ? "start" : "stop"]();

    window.scrollTo(0, 0);
    if (focusEl) focusEl.focus({ preventScroll: true });
  }

  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]"); if (!c) return;
    var done = function () {
      var old = c.textContent; c.textContent = "Copied";
      var live = $("#live"); if (live) live.textContent = "Copied to the clipboard";
      setTimeout(function () { c.textContent = old; if (live) live.textContent = ""; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c.dataset.copy).then(done, done);
    else { var ta = document.createElement("textarea"); ta.value = c.dataset.copy; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (x) {} document.body.removeChild(ta); done(); }
  });

  function bubbles() {
    var box = $("#bubbles"); if (!box) return;
    for (var i = 0; i < 26; i++) {
      var b = document.createElement("span");
      var s = 6 + Math.random() * 22;
      b.style.cssText = "--x:" + (Math.random() * 100).toFixed(1) + "%;--s:" + s.toFixed(0) + "px;--t:" + (11 + Math.random() * 14).toFixed(1) + "s;--d:-" + (Math.random() * 20).toFixed(1) + "s;--w:" + ((Math.random() - 0.5) * 90).toFixed(0) + "px";
      box.appendChild(b);
    }
  }

  window.addEventListener("hashchange", route);
  bubbles();
  renderTiles();
  renderPacks();
  route();
})();
