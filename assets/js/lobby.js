/* Lobby view: reads the list a GitHub job publishes every few minutes on the
   "status" branch, with data/lobby.json as the fallback.
   Only players who asked to appear have a name; everyone else is a number. */
(function () {
  "use strict";
  var LIVE = "https://raw.githubusercontent.com/dizcat-O/Steel-Diver-Sub-Wars-Emulator-Mod-Manager-Website/status/lobby.json";
  var STALE_MINUTES = 20;
  var REFRESH_MS = 60000;
  var $ = function (s) { return document.querySelector(s); };
  var timer = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function count(n, one, many) { return n + " " + (n === 1 ? one : many || one + "s"); }
  function ago(min) {
    if (min < 1) return "just now";
    if (min < 60) return count(min, "minute") + " ago";
    if (min < 1440) return count(Math.floor(min / 60), "hour") + " ago";
    return count(Math.floor(min / 1440), "day") + " ago";
  }

  /* the SDSW join kit on the player's PC answers sdsw:// links. Every room shows the
     button; when it cannot work it is greyed out and says why. */
  function join(r, stale) {
    var known = Number.isInteger(r.id) && r.id > 0;
    var why = !r.open ? "Locked by the game" : r.players >= r.max ? "Full" : stale || !known ? "Old list, waiting for a fresh ping" : null;
    var box = el("div", "room__join");
    var a = el("a", "btn btn--small " + (why ? "btn--steel" : "btn--brass"), "Join");
    if (why) a.setAttribute("aria-disabled", "true");
    else a.href = "sdsw://join/" + r.id;
    box.appendChild(a);
    if (why) box.appendChild(el("p", "room__note", why));
    return box;
  }

  function room(r, i, stale) {
    var li = el("li", "room plate rivets");
    var head = el("div", "room__head");
    head.appendChild(el("h3", null, "Room " + (i + 1)));
    head.appendChild(el("span", "room__state room__state--" + (r.open ? "open" : "closed"), r.open ? "Open" : "Closed"));
    li.appendChild(head);
    if (r.kind) li.appendChild(el("p", "room__kind", r.kind));

    var total = el("p", "room__count", String(r.players));
    total.appendChild(el("small", null, " / " + r.max + " players"));
    li.appendChild(total);

    var slots = el("ul", "slots");
    slots.setAttribute("aria-hidden", "true");
    for (var s = 0; s < r.max; s++) slots.appendChild(el("li", s < r.players ? "on" : null));
    li.appendChild(slots);

    var names = r.names || [];
    if (names.length) {
      var who = el("ul", "room__names");
      names.forEach(function (name) { who.appendChild(el("li", null, name)); });
      if (r.players > names.length) who.appendChild(el("li", "room__rest", "+ " + (r.players - names.length) + " unnamed"));
      li.appendChild(who);
    }
    li.appendChild(join(r, stale));
    return li;
  }

  function draw(data) {
    var minutes = Math.max(0, Math.floor((Date.now() - Date.parse(data.checked_at)) / 60000));
    var stale = !(minutes < STALE_MINUTES);
    var rooms = data.lobbies || [];
    var sum = count(data.players, "player") + " in " + count(rooms.length, "room");

    $("#lobby-status").textContent = stale
      ? "Last ping " + ago(minutes) + ": " + sum + ". Radio's been quiet since, so this is old news."
      : sum + ". Checked " + ago(minutes) + ".";

    var list = $("#rooms");
    list.textContent = "";
    list.classList.toggle("rooms--stale", stale);
    rooms.forEach(function (r, i) { list.appendChild(room(r, i, stale)); });
    $("#rooms-empty").hidden = rooms.length > 0;

    var crew = data.crew || [];
    var ul = $("#crew");
    ul.textContent = "";
    crew.forEach(function (member) {
      var li = el("li", member.in_lobby ? "crew__in" : null);
      li.appendChild(el("span", "crew__name", member.name));
      var where = !member.in_lobby ? "Not in a room"
        : member.lobby == null ? "In a private room" : "In room " + (member.lobby + 1);
      li.appendChild(el("span", "crew__where", (stale ? "Last ping: " : "") + where));
      ul.appendChild(li);
    });
    $("#crew-box").hidden = crew.length === 0;
  }

  function get(url) {
    return fetch(url + "?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }

  function load() {
    get(LIVE)
      .catch(function () { return get("data/lobby.json"); })
      .then(draw)
      .catch(function () {
        $("#lobby-status").textContent = "Can't reach the radio room. Try again in a minute.";
      });
  }

  window.SD_LOBBY = {
    start: function () { if (timer) return; load(); timer = setInterval(load, REFRESH_MS); },
    stop: function () { clearInterval(timer); timer = null; }
  };
})();
