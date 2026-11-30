/* Frame lab: the same submarine crossing two windows, redrawn 30 times a second on the left and 60 on the right. */
(function () {
  "use strict";
  var root = document.getElementById("lab");
  if (!root) return;
  var I = window.SD_I18N;
  var t = I.t.bind(I);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var laneL = root.querySelector("#lane-l");
  var laneR = root.querySelector("#lane-r");
  var subL = root.querySelector("#sub-l");
  var subR = root.querySelector("#sub-r");
  var playBtn = root.querySelector("#lab-play");
  var slowBtn = root.querySelector("#lab-slow");
  var screenEl = root.querySelector("#lab-screen");

  var CROSS = 2.6;              // seconds for one crossing, in simulated time
  var playing = !reduce.matches;
  var slow = false;
  var sim = 0;                  // simulated seconds
  var last = 0;
  var shownL = -1, shownR = -1;
  var visible = false, raf = 0;

  function xAt(time, lane, sub) {
    var w = lane.clientWidth, sw = sub.offsetWidth;
    var p = (time / CROSS) % 1;
    return Math.round(p * (w + sw) - sw);
  }

  function draw(force) {
    var stepL = Math.floor(sim * 30) / 30;
    var stepR = Math.floor(sim * 60) / 60;
    if (force || stepL !== shownL) { shownL = stepL; subL.style.transform = "translate3d(" + xAt(stepL, laneL, subL) + "px,0,0)"; }
    if (force || stepR !== shownR) { shownR = stepR; subR.style.transform = "translate3d(" + xAt(stepR, laneR, subR) + "px,0,0)"; }
  }

  function tick(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    var dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    if (playing) sim += dt * (slow ? 0.1 : 1);
    draw(false);
    if (playing) raf = requestAnimationFrame(tick);
  }

  function kick() { last = 0; if (!raf && visible && playing) raf = requestAnimationFrame(tick); }

  function label() {
    playBtn.textContent = playing ? t("lab.pause") : t("lab.play");
    playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    slowBtn.setAttribute("aria-pressed", slow ? "true" : "false");
  }

  playBtn.addEventListener("click", function () { playing = !playing; label(); if (playing) kick(); });
  slowBtn.addEventListener("click", function () { slow = !slow; label(); });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) { draw(true); kick(); }
    }, { threshold: 0.15 }).observe(root);
  } else { visible = true; kick(); }
  window.addEventListener("resize", function () { draw(true); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) kick(); });

  /* display refresh estimate (informational) */
  var hz = 0;
  function measure(again) {
    if (again && hz) { screenEl.textContent = t("lab.screen", { n: hz }); return; }
    var times = [];
    function f(now) {
      times.push(now);
      if (times.length < 40) { requestAnimationFrame(f); return; }
      var d = []; for (var i = 1; i < times.length; i++) d.push(times[i] - times[i - 1]);
      d.sort(function (a, b) { return a - b; });
      var med = d[Math.floor(d.length / 2)];
      var raw = 1000 / med;
      var steps = [30, 48, 60, 75, 90, 100, 120, 144, 165, 180, 240];
      hz = steps.reduce(function (a, b) { return Math.abs(b - raw) < Math.abs(a - raw) ? b : a; });
      screenEl.textContent = t("lab.screen", { n: hz });
    }
    requestAnimationFrame(f);
  }

  label();
  draw(true);
  measure(false);
})();
