(function () {
  "use strict";
  var W = window.IPE_WILD, ROWS = window.IPE_WILD_ROWS;
  var sec = document.getElementById("results"), host = document.getElementById("wildrows");
  sec.hidden = false;
  var P = window.IPE_PROPS, PR = ["density", "friction", "stiffness"], BY = {};
  W.forEach(function (e) { BY[e.id] = e; });
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tiles = [];
  function poster(e, pr) { return (e.pdir || "assets/wild/") + e.id + "_" + pr + "_poster.jpg"; }
  function makeTile(e, start, grid) {
    var L = e.props, d = document.createElement("article"); d.className = "wtile";
    d.innerHTML = '<div class="wt-vid"><canvas aria-hidden="true"></canvas><video class="lazy" muted playsinline preload="none"></video>' +
      '<span class="vtag in l">Input</span><span class="vtag wt-r"></span></div>' +
      '<div class="wt-foot"><div class="props">' + L.map(function (p) { return '<button type="button" class="pchip" data-p="' + p + '"><i style="background:' + window.IPE_BAR_B[p] + '"></i>' + P[p].name + '</button>'; }).join("") + '</div>' +
      '<div class="cbar"></div><p class="wt-cap"></p></div>';
    grid.appendChild(d);
    var t = { e: e, d: d, v: d.querySelector("video"), cv: d.querySelector("canvas"), p: PR.indexOf(start), vis: false, poster: new Image() };
    function set(p, restart) {
      t.p = p; var pr = PR[p], r = e.ranges[pr];
      t.poster = new Image(); t.poster.src = poster(e, pr); t.v.poster = t.poster.src;
      t.v.dataset.src = (e.dir || "assets/wild/") + e.id + "_" + pr + ".mp4";
      if (t.v.getAttribute("src") || restart) { t.v.src = t.v.dataset.src; t.v.load(); if (t.vis || restart) t.v.play().catch(function () {}); }
      d.querySelector(".wt-r").textContent = "IPE · " + P[pr].name;
      d.querySelector(".wt-cap").textContent = e.scene + " " + (e.caps[pr] || "");
      [].forEach.call(d.querySelectorAll(".pchip"), function (b) { var on = b.dataset.p === pr; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      d.querySelector(".cbar").innerHTML = '<span>' + window.IPE_FMT(pr, r[0]) + '</span><span class="bar" style="background:' + window.IPE_BAR_B[pr] + '"></span><span>' + window.IPE_FMT(pr, r[1]) + '</span><span class="unit">' + P[pr].unit + '</span>';
    }
    [].forEach.call(d.querySelectorAll(".pchip"), function (b) { b.addEventListener("click", function () { set(PR.indexOf(b.dataset.p), true); }); });
    t.v.addEventListener("ended", function () { try { t.v.currentTime = 0; } catch (x) {} if (t.vis) t.v.play().catch(function () {}); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (x) {
      t.vis = x[0].isIntersecting;
      if (t.vis) { if (!t.v.getAttribute("src")) { t.v.src = t.v.dataset.src; } if (!reduced) t.v.play().catch(function () {}); } else t.v.pause();
    }, { rootMargin: "100px 0px" }).observe(d);

    t.ux = null;
    function px(ev) { var r = t.cv.getBoundingClientRect(); return Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)); }
    t.cv.style.cursor = "ew-resize"; t.cv.style.touchAction = "pan-x pan-y";
    t.cv.addEventListener("pointerdown", function (ev) { t.drag = true; t.ux = px(ev); if (ev.pointerType !== "touch") { ev.preventDefault(); try { t.cv.setPointerCapture(ev.pointerId); } catch (x) {} } });
    t.cv.addEventListener("pointermove", function (ev) { if (t.drag) t.ux = px(ev); });
    ["pointerup", "pointercancel"].forEach(function (k) { t.cv.addEventListener(k, function () { t.drag = false; }); });
    set(t.p, false);
    tiles.push(t);
  }
  function carousel(grid, wrap) {
    var hs = document.createElement("div"); hs.className = "hs"; wrap.appendChild(hs);
    var CH = function (d) { return '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + (d < 0 ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5") + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
    var prevB = document.createElement("button"), nextB = document.createElement("button");
    prevB.type = nextB.type = "button"; prevB.className = "hs-b prev"; nextB.className = "hs-b next";
    prevB.setAttribute("aria-label", "Previous clips"); nextB.setAttribute("aria-label", "Next clips"); prevB.innerHTML = CH(-1); nextB.innerHTML = CH(1);
    hs.appendChild(prevB); hs.appendChild(grid); hs.appendChild(nextB);

    var step = function () {
      var c = grid.firstElementChild; if (!c) return grid.clientWidth;
      var g = parseFloat(getComputedStyle(grid).columnGap) || 0, w = c.getBoundingClientRect().width + g;
      return Math.max(1, Math.floor((grid.clientWidth + g) / w)) * w;
    };
    var ends = function () { prevB.disabled = grid.scrollLeft < 4; nextB.disabled = grid.scrollLeft + grid.clientWidth > grid.scrollWidth - 4; };
    prevB.addEventListener("click", function () { grid.scrollBy({ left: -step(), behavior: reduced ? "auto" : "smooth" }); });
    nextB.addEventListener("click", function () { grid.scrollBy({ left: step(), behavior: reduced ? "auto" : "smooth" }); });
    grid.addEventListener("scroll", ends, { passive: true }); window.addEventListener("resize", ends);
    if ("ResizeObserver" in window) new ResizeObserver(ends).observe(grid); ends(); setTimeout(ends, 300);
  }
  ROWS.forEach(function (r, i) {
    var ids = r.ids;
    var row = document.createElement("div"); row.className = "wrow";
    var h = document.createElement("h3"); h.className = "wrow-h"; h.id = "wild-all";
    h.innerHTML = '<span class="wrow-t"></span>';
    h.querySelector(".wrow-t").textContent = r.title;
    row.appendChild(h);
    var grid = document.createElement("div"); grid.className = "wildgrid2 wrow-g";
    ids.forEach(function (id) { var e = BY[id]; makeTile(e, e.props[0], grid); });
    carousel(grid, row);
    host.appendChild(row);
  });
  function draw(t, now) {
    var e = t.e, cv = t.cv, Wd = cv.clientWidth, Hd = cv.clientHeight; if (!Wd) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(Wd * dpr), h = Math.round(Hd * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var v = t.v, src = null, k = 1, full = 2 * e.hw + e.gap;
    if (v.readyState >= 2) { src = v; k = (v.videoWidth || full) / full; } else if (t.poster.complete && t.poster.naturalWidth) { src = t.poster; k = t.poster.naturalWidth / full; }
    if (!src) return;
    var c = cv.getContext("2d"), q = t.ux !== null ? t.ux : 0.5, x, s = 0.08 * w;
    x = q * w;
    try {
      c.drawImage(src, (e.hw + e.gap) * k, 0, e.hw * k, e.hh * k, 0, 0, w, h);
      c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(x + s, 0); c.lineTo(x - s, h); c.lineTo(0, h); c.closePath(); c.clip();
      c.drawImage(src, 0, 0, e.hw * k, e.hh * k, 0, 0, w, h); c.restore();
    } catch (z) { return; }
    c.save(); c.strokeStyle = "#fff"; c.lineWidth = 3 * dpr; c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 6 * dpr; c.beginPath(); c.moveTo(x + s, 0); c.lineTo(x - s, h); c.stroke(); c.restore();
  }
  (function tick(now) { tiles.forEach(function (t) { if (t.vis) draw(t, now); }); requestAnimationFrame(tick); })(performance.now());
})();
