(function () {
  "use strict";
  var H = window.IPE_HERO, stage = document.getElementById("hcyc-stage"), badge = document.getElementById("hcyc-badge");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches, DUR = 4000;

  var slides = H.map(function (h) {
    var d = document.createElement("div"); d.className = "hscene" + (h.w ? " hwipe" : "");
    if (h.w) d.innerHTML = '<canvas aria-hidden="true"></canvas><video muted playsinline loop preload="none" poster="assets/img/' + h.w + '_' + h.only[0] + '_poster.jpg" data-src="assets/video/' + h.w + '_' + h.only[0] + '.mp4"></video>' +
      '<span class="qtag" style="left:1%;top:2%">Input</span><span class="qtag wq" style="right:1%;top:2%">' + ({ density: "Density \u03c1", friction: "Friction \u03bc", stiffness: "Stiffness E" })[h.only[0]] + '</span>';
    else d.innerHTML = '<video muted playsinline loop preload="none" poster="assets/hero/' + h.v + '_poster.jpg" data-src="assets/hero/' + h.v + '.mp4"></video>';
    stage.insertBefore(d, stage.firstChild); return d;
  });
  var cur = -1, timer = null, pending = -1, ready = {};
  function prepare(j) {
    if (ready[j]) return ready[j];
    var v = slides[j].querySelector("video");
    ready[j] = new Promise(function (res) {
      var done = false, ok = function () { if (!done) { done = true; res(); } };
      v.preload = "auto"; if (!v.getAttribute("src")) { v.src = v.dataset.src; v.load(); }
      if (v.readyState >= 4) return ok();
      v.addEventListener("canplaythrough", ok, { once: true });
      setTimeout(function () { if (v.readyState >= 3) ok(); else v.addEventListener("canplay", ok, { once: true }); }, 2500);
    });
    return ready[j];
  }
  function commit(i) {
    var old = cur; cur = i;
    slides[i].classList.add("on"); if (old >= 0 && old !== i) { slides[old].classList.remove("on"); slides[old].querySelector("video").pause(); }
    phase(); bars(i);
    prepare((i + 1) % slides.length);
  }
  function show(i) {
    pending = i;
    prepare(i).then(function () {
      if (pending !== i) return;
      var v = slides[i].querySelector("video");
      var go = function () { requestAnimationFrame(function () { if (pending === i) commit(i); }); };
      try { v.currentTime = 0; } catch (e) {}
      if (!v.paused && v.readyState >= 3) go(); else { v.addEventListener("playing", go, { once: true }); v.play().catch(function () {}); }
    });
  }

  function bars(i) {
    var R = window.IPE_RANGES[H[i].v || H[i].w], F = window.IPE_FMT;
    stage.classList.toggle("wipe-on", !!H[i].w);
    [].forEach.call(document.querySelectorAll(".herobars .hb"), function (hb) {
      hb.hidden = !!(H[i].only && H[i].only.indexOf(hb.dataset.p) < 0);
      if (hb.hidden) return;
      var p = hb.dataset.p, r = R[p];
      hb.querySelector(".lo").textContent = F(p, r[0]); hb.querySelector(".hi").textContent = F(p, r[1]); hb.querySelector("i").style.background = window.IPE_BAR_B[p];
    });
  }
  function phase() {
    var t = H[cur].badge;
    if (badge.textContent !== t) badge.textContent = t;
    badge.classList.add("ipe");
  }

  function wipe(now) {
    if (cur < 0 || !H[cur].w) return;
    var s = slides[cur], cv = s.querySelector("canvas"), v = s.querySelector("video"), W = cv.clientWidth, Hh = cv.clientHeight; if (!W || v.readyState < 2) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(W * dpr), h = Math.round(Hh * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var c = cv.getContext("2d"), k = (v.videoWidth || 1252) / 1252, q = reduced ? 0.5 : 0.5 + 0.36 * Math.sin(6.283185307179586 * now / 6000), x = q * w, sl = 0.08 * w;
    try {
      c.drawImage(v, 628 * k, 0, 624 * k, 360 * k, 0, 0, w, h);
      c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(x + sl, 0); c.lineTo(x - sl, h); c.lineTo(0, h); c.closePath(); c.clip();
      c.drawImage(v, 0, 0, 624 * k, 360 * k, 0, 0, w, h); c.restore();
      c.save(); c.strokeStyle = "#fff"; c.lineWidth = 3 * dpr; c.beginPath(); c.moveTo(x + sl, 0); c.lineTo(x - sl, h); c.stroke(); c.restore();
    } catch (e) {}
  }
  function act() { return window.IPE_IN_VIEW(stage); }
  function tick(now) {
    var v = cur >= 0 ? slides[cur].querySelector("video") : null;
    if (v) { if (act()) { if (v.paused && !reduced) v.play().catch(function () {}); } else if (!v.paused) v.pause(); }
    wipe(now); requestAnimationFrame(tick);
  }
  function schedule() { clearInterval(timer); if (!reduced) timer = setInterval(function () { if (!act()) return; show(((pending >= 0 ? pending : cur) + 1) % slides.length); }, DUR); }
  show(0); requestAnimationFrame(tick); schedule();
})();
