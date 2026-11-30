/* Mod Dock: catalogue, sonar scope, briefing panel, language switch. Plain scripts, no build step. */
(function () {
  "use strict";
  var I = window.SD_I18N;
  var t = I.t.bind(I);
  var pick = I.pick.bind(I);
  var MODS = window.SD_MODS || [];
  var CATS = window.SD_CATEGORIES || [];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  var state = { cat: "all", q: "", id: "60fps" };

  var listEl = $("#mod-list");
  var chipsEl = $("#chips");
  var qEl = $("#q");
  var countEl = $("#cat-count");
  var briefEl = $("#briefing");
  var blipsEl = $("#blips");
  var lcdEl = $("#lcd");
  var liveEl = $("#live");

  function mod(id) { for (var i = 0; i < MODS.length; i++) if (MODS[i].id === id) return MODS[i]; return null; }
  function catOf(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }
  function emblem(m) { var c = catOf(m.category); return "assets/img/emblems/" + (c ? c.emblem : "e01") + ".png"; }
  function kb(bytes) { return (bytes / 1024).toFixed(1) + " KB"; }
  function pad3(n) { n = Math.round(n) % 360; return ("00" + n).slice(-3); }

  function visible() {
    var q = state.q.trim().toLowerCase();
    return MODS.filter(function (m) {
      if (state.cat !== "all" && m.category !== state.cat) return false;
      if (!q) return true;
      var hay = (pick(m.title) + " " + pick(m.tagline) + " " + (m.summary ? pick(m.summary) : "")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  /* ---------- chips ---------- */
  function renderChips() {
    chipsEl.textContent = "";
    var all = [{ id: "all", emblem: "e01" }].concat(CATS);
    all.forEach(function (c) {
      var b = el("button", "chip");
      b.type = "button";
      b.setAttribute("aria-pressed", state.cat === c.id ? "true" : "false");
      b.dataset.cat = c.id;
      var img = el("img"); img.src = "assets/img/emblems/" + c.emblem + ".png"; img.alt = ""; img.width = 20; img.height = 20;
      b.appendChild(img);
      b.appendChild(el("span", null, t(c.id === "all" ? "cat.all" : "cat." + c.id)));
      chipsEl.appendChild(b);
    });
  }

  /* ---------- list ---------- */
  function renderList() {
    var items = visible();
    listEl.textContent = "";
    countEl.textContent = items.length === 1 ? t("cat.count.one") : t("cat.count.many", { n: items.length });
    if (!items.length) {
      var li = el("li", "empty");
      li.appendChild(el("p", null, t("cat.empty")));
      var b = el("button", "btn btn--steel", t("cat.reset")); b.type = "button"; b.dataset.reset = "1";
      li.appendChild(b);
      listEl.appendChild(li);
      return;
    }
    if (!items.some(function (m) { return m.id === state.id; })) {
      var first = items.filter(function (m) { return m.status === "available"; })[0] || items[0];
      state.id = first.id;
    }
    items.forEach(function (m) {
      var li = el("li");
      var b = el("button", "row" + (m.status === "locked" ? " row--locked" : ""));
      b.type = "button";
      b.dataset.id = m.id;
      b.setAttribute("aria-pressed", m.id === state.id ? "true" : "false");
      var img = el("img", "row__emblem"); img.src = emblem(m); img.alt = ""; img.width = 44; img.height = 44;
      b.appendChild(img);
      var tx = el("span", "row__text");
      tx.appendChild(el("span", "row__title", pick(m.title)));
      tx.appendChild(el("span", "row__tag", m.status === "locked" ? t("row.locked") : pick(m.tagline)));
      b.appendChild(tx);
      if (m.status === "available" && m.medal && m.medal !== "none") {
        var med = el("img", "row__medal"); med.src = "assets/img/ui/medal-" + m.medal + ".png"; med.alt = t("brief.medal." + m.medal); med.width = 24; med.height = 40;
        b.appendChild(med);
      }
      li.appendChild(b);
      listEl.appendChild(li);
    });
  }

  /* ---------- briefing ---------- */
  function stateLabel(s) { return t("state." + s); }

  function renderBrief() {
    var m = mod(state.id);
    briefEl.textContent = "";
    briefEl.classList.remove("is-swapping");
    void briefEl.offsetWidth;
    if (!reduce.matches) briefEl.classList.add("is-swapping");
    if (!m) return;

    if (m.status === "locked") {
      var a = el("div", "brief brief--locked");
      var h = el("h3", "brief__title", pick(m.title)); h.id = "brief-title"; h.tabIndex = -1;
      a.appendChild(h);
      a.appendChild(el("p", "brief__tag", t("row.locked")));
      briefEl.appendChild(a);
      return;
    }

    var art = el("div", "brief");

    var head = el("header", "brief__head");
    var hgroup = el("div");
    var h3 = el("h3", "brief__title", pick(m.title)); h3.id = "brief-title"; h3.tabIndex = -1;
    hgroup.appendChild(h3);
    hgroup.appendChild(el("p", "brief__tag", pick(m.tagline)));
    head.appendChild(hgroup);
    if (m.medal && m.medal !== "none") {
      var mw = el("div", "brief__medal");
      var mi = el("img"); mi.src = "assets/img/ui/medal-" + m.medal + ".png"; mi.alt = ""; mi.width = 24; mi.height = 40;
      mw.appendChild(mi);
      mw.appendChild(el("span", null, t("brief.medal." + m.medal)));
      head.appendChild(mw);
    }
    art.appendChild(head);

    var cover = el("figure", "brief__cover");
    var im = el("img"); im.src = m.cover; im.alt = "";
    if (m.cover600) { im.srcset = m.cover600 + " 600w, " + m.cover + " 1200w"; im.sizes = "(min-width: 1000px) 640px, 92vw"; }
    im.width = 1200; im.height = 720; im.decoding = "async";
    cover.appendChild(im);
    art.appendChild(cover);

    var colA = el("div", "brief__col");
    var colB = el("div", "brief__col");
    art.appendChild(colA);
    art.appendChild(colB);

    var what = el("section", "brief__sec brief__sec--what");
    what.appendChild(el("h4", null, t("brief.what")));
    what.appendChild(el("p", null, pick(m.summary)));
    colA.appendChild(what);

    var say = el("section", "speech");
    var pimg = el("img", "speech__face"); pimg.src = "assets/img/crew/" + m.crew + ".webp"; pimg.alt = ""; pimg.width = 72; pimg.height = 72;
    say.appendChild(pimg);
    var sb = el("div", "speech__box");
    sb.appendChild(el("span", "speech__who", t("brief.crew")));
    sb.appendChild(el("p", null, pick(m.crewSays)));
    say.appendChild(sb);
    colA.appendChild(say);

    var chk = el("section", "brief__sec brief__sec--check");
    chk.appendChild(el("h4", null, t("brief.checked")));
    var dl = el("dl", "checks");
    m.checks.forEach(function (c) {
      var row = el("div", "check check--" + c.state);
      row.appendChild(el("dt", null, t("check." + c.key)));
      var dd = el("dd");
      dd.appendChild(el("span", "check__val", pick(c.value)));
      dd.appendChild(el("span", "check__state", stateLabel(c.state)));
      row.appendChild(dd);
      dl.appendChild(row);
    });
    chk.appendChild(dl);
    chk.appendChild(el("p", "fine", t("brief.medalkey")));

    var lim = el("section", "brief__sec brief__sec--limits");
    lim.appendChild(el("h4", null, t("brief.limits")));
    var ul = el("ul", "limits");
    m.limits.forEach(function (x) { ul.appendChild(el("li", null, x)); });
    lim.appendChild(ul);
    colA.appendChild(lim);

    var dlw = el("section", "brief__dl");
    var btn = el("a", "btn btn--brass", t("brief.download"));
    btn.href = m.files.file; btn.setAttribute("download", m.files.name);
    var sm = el("span", "btn__sub", kb(m.files.bytes));
    btn.appendChild(sm);
    dlw.appendChild(btn);
    var facts = el("dl", "facts");
    [["brief.version", m.version], ["brief.date", m.date], ["brief.size", kb(m.files.bytes)]].forEach(function (f) {
      var d = el("div"); d.appendChild(el("dt", null, t(f[0]))); d.appendChild(el("dd", null, f[1])); facts.appendChild(d);
    });
    dlw.appendChild(facts);
    var sha = el("div", "sha");
    sha.appendChild(el("span", "sha__k", t("brief.sha")));
    var code = el("code", null, m.files.sha256); sha.appendChild(code);
    var cp = el("button", "btn btn--steel btn--small", t("brief.copy")); cp.type = "button"; cp.dataset.copy = m.files.sha256;
    sha.appendChild(cp);
    dlw.appendChild(sha);
    colB.appendChild(dlw);
    colB.appendChild(chk);

    var more = el("div", "brief__more");
    var a2 = el("a", "link", t("brief.install")); a2.href = "#install";
    more.appendChild(a2);
    var det = el("details", "drawer");
    det.appendChild(el("summary", null, t("brief.off")));
    det.appendChild(el("p", null, pick(m.howTo)));
    more.appendChild(det);
    colA.appendChild(more);

    briefEl.appendChild(art);
  }

  /* ---------- sonar scope ---------- */
  function renderScope() {
    blipsEl.textContent = "";
    MODS.forEach(function (m) {
      var li = el("li", "blip" + (m.status === "locked" ? " blip--ghost" : ""));
      li.style.setProperty("--bearing", m.bearing);
      li.style.setProperty("--range", m.range);
      var b = el("button", "blip__btn");
      b.type = "button"; b.dataset.id = m.id;
      b.setAttribute("aria-label", pick(m.title) + (m.status === "locked" ? ", " + t("row.locked") : ""));
      li.appendChild(b);
      blipsEl.appendChild(li);
    });
    setLcd(mod("60fps"));
  }

  function setLcd(m) {
    if (!m) return;
    var rng = m.range < 0.6 ? t("scope.close") : t("scope.far");
    var name = m.status === "locked" ? t("scope.locked") : pick(m.title).toUpperCase();
    lcdEl.textContent = t("scope.contact") + " " + name + "  " + t("scope.bearing") + " " + pad3(m.bearing) + "  " + rng;
  }

  /* ---------- events ---------- */
  function select(id, opts) {
    var m = mod(id); if (!m) return;
    state.id = id;
    if (m.status === "available" && state.cat !== "all" && m.category !== state.cat) state.cat = "all";
    renderChips(); renderList(); renderBrief(); setLcd(m);
    if (opts && opts.focus) { var h = $("#brief-title"); if (h) h.focus({ preventScroll: true }); }
    if (!opts || !opts.keepHash) history.replaceState(null, "", "#/mod/" + id);
  }

  chipsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    state.cat = b.dataset.cat; renderChips(); renderList(); renderBrief();
  });
  qEl.addEventListener("input", function () { state.q = qEl.value; renderList(); renderBrief(); });
  listEl.addEventListener("click", function (e) {
    var r = e.target.closest("[data-reset]");
    if (r) { state.cat = "all"; state.q = ""; qEl.value = ""; renderChips(); renderList(); renderBrief(); return; }
    var b = e.target.closest(".row"); if (b) select(b.dataset.id);
  });
  listEl.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    var rows = Array.prototype.slice.call(listEl.querySelectorAll(".row"));
    var i = rows.indexOf(document.activeElement); if (i < 0) return;
    var n = rows[i + (e.key === "ArrowDown" ? 1 : -1)];
    if (n) { e.preventDefault(); n.focus(); }
  });
  blipsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".blip__btn"); if (!b) return;
    select(b.dataset.id, { focus: true });
    var sec = $("#catalogue");
    if (sec) sec.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
  });
  function hoverLcd(e) { var b = e.target.closest && e.target.closest(".blip__btn"); if (b) setLcd(mod(b.dataset.id)); }
  blipsEl.addEventListener("pointerover", hoverLcd);
  blipsEl.addEventListener("focusin", hoverLcd);

  briefEl.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]"); if (!c) return;
    var txt = c.dataset.copy;
    var done = function () {
      var old = c.textContent; c.textContent = t("brief.copied");
      if (liveEl) liveEl.textContent = t("a11y.copied");
      setTimeout(function () { c.textContent = old; if (liveEl) liveEl.textContent = ""; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
    else { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (x) {} document.body.removeChild(ta); done(); }
  });

  document.addEventListener("click", function (e) {
    var g = e.target.closest("[data-go]"); if (!g) return;
    e.preventDefault();
    select(g.getAttribute("data-go"), { focus: true });
    var sec = $("#catalogue");
    if (sec) sec.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
  });

  function fromHash() {
    var m = /^#\/mod\/([\w-]+)/.exec(location.hash);
    if (m && mod(m[1])) state.id = m[1];
  }
  window.addEventListener("hashchange", function () { fromHash(); renderList(); renderBrief(); setLcd(mod(state.id)); });

  I.apply();
  fromHash();
  renderChips(); renderList(); renderBrief(); renderScope();
  setLcd(mod(state.id));
})();
