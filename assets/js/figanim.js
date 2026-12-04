(function () {
  "use strict";

  var fig = document.getElementById("figanim");
  var stage = fig.querySelector(".fa-stage"), svg = document.getElementById("figm"), steps = [].slice.call(fig.querySelectorAll(".fa-steps li"));
  var KEY = { 1: ["input"], 2: ["lik", "likout"], 3: ["prior", "priorout"], 4: ["product", "likout", "priorout"], 5: ["maps"] }   , DUR = 3200, ALL = 2600;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var k = reduced ? 6 : 1, t0 = performance.now(), vis = true;
  function show(n) {
    k = n; t0 = performance.now();
    stage.classList.toggle("dimming", n <= 5);
    [].forEach.call(svg.querySelectorAll("g[data-step]"), function (g) { g.classList.toggle("lit", (KEY[n] || []).indexOf(g.getAttribute("data-step")) >= 0); });
    steps.forEach(function (l) { var s = +l.dataset.s; l.classList.toggle("on", s === n); l.classList.toggle("done", s < n); if (s !== n) l.style.setProperty("--bp", s < n ? 1 : 0); });
    fig.dataset.step = n;
  }

  function tick(now) {
    var nv = window.IPE_IN_VIEW(fig);
    if (nv !== vis) { vis = nv; if (vis) show(1); else { stage.classList.remove("dimming"); steps.forEach(function (l) { l.classList.remove("on"); }); } }
    if (!reduced) {
      var d = k <= 5 ? DUR : ALL, p = (now - t0) / d;
      if (k <= 5 && steps[k - 1]) steps[k - 1].style.setProperty("--bp", Math.min(1, p).toFixed(3));
      if (!vis) t0 = now - Math.min(p, 1) * d;
      else if (p >= 1) show(k >= 6 ? 1 : k + 1);
    }
    requestAnimationFrame(tick);
  }

  (function wait() { if (svg.querySelector("g[data-step]")) { show(k); requestAnimationFrame(tick); } else setTimeout(wait, 50); })();
})();
