
(function () {
  var NS = "http://www.w3.org/2000/svg";
  const FA = { fire: "", snowflake: "", xmark: "" };
  function init(S) {
    let uid = 0;
    const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const px = n => parseFloat(css(n));
    function el(tag, attrs = {}, parent = S) {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) e.setAttribute(k, v);
      parent.appendChild(e); return e;
    }
    function text(parent, x, y, s, cls, anchor = "start", base = "central") {
      const t = el("text", { x, y, class: cls, "text-anchor": anchor, "dominant-baseline": base }, parent); t.textContent = s; return t;
    }
    function textWidth(s, cls) { const t = text(S, -999, -999, s, cls); const w = t.getComputedTextLength(); t.remove(); return w; }
    function rrect(x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      return `M${x + r},${y} H${x + w - r} A${r},${r} 0 0 1 ${x + w},${y + r} V${y + h - r} A${r},${r} 0 0 1 ${x + w - r},${y + h} H${x + r} A${r},${r} 0 0 1 ${x},${y + h - r} V${y + r} A${r},${r} 0 0 1 ${x + r},${y} Z`;
    }
    const defs = el("defs");
    function clip(points) {
      const id = S.id + "c" + (uid++); const c = el("clipPath", { id }, defs);
      if (typeof points === "string") el("path", { d: points }, c); else el("polygon", { points: points.map(p => p.join(",")).join(" ") }, c);
      return `url(#${id})`;
    }
    function img(parent, href, x, y, w, h, cp) {
      return el("image", { href, x, y, width: w, height: h, preserveAspectRatio: "xMidYMid slice", "clip-path": cp }, parent);
    }
    const fb = el("filter", { id: S.id + "-blur", x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs); el("feGaussianBlur", { stdDeviation: 1.6 }, fb);
    function shadow(parent, x, y, w, h, r, dx, dy) {
      return el("path", { d: rrect(x + dx, y + dy, w, h, r), class: "ipe-shadow", filter: "url(#" + S.id + "-blur)" }, parent);
    }
    function arrowHead(id, cls) {
      const mk = el("marker", { id, viewBox: "0 0 6 6", refX: 5.4, refY: 3, markerWidth: 4.2, markerHeight: 4.2, orient: "auto", markerUnits: "userSpaceOnUse" }, defs);
      el("path", { d: "M0,0.5 L6,3 L0,5.5 Z", class: cls }, mk); return `url(#${id})`;
    }
    const AH = arrowHead(S.id + "-ah", "ipe-arrow-head");
    function arrow(parent, d) { return el("path", { d, class: "ipe-arrow", "marker-end": AH }, parent); }
    function film(parent, x, y, frames, o) {
      const h = o.h, edge = px("--film-edge"), g3 = px("--film-gap"), fw = o.fw;
      const fh = h - 2 * edge;
      const w = g3 + frames.reduce((s, f) => s + fw + g3, 0);
      shadow(parent, x, y, w, h, 1.5, 1.4, 1.8);
      el("rect", { x, y, width: w, height: h, rx: 1.5, class: "ipe-film" }, parent);
      const hw = px("--film-hole-w"), hh = px("--film-hole-h"), pitch = px("--film-hole-pitch");
      const n = Math.floor((w - 3.5 - 2 - 3.4) / pitch) + 1, used = (n - 1) * pitch + hw, x0 = x + (w - used) / 2;
      for (let k = 0; k < n; k++)
        for (const hy of [y + edge / 2 - hh / 2, y + h - edge / 2 - hh / 2]) el("rect", { x: x0 + k * pitch, y: hy, width: hw, height: hh, rx: 0.5, class: "ipe-film-hole" }, parent);
      let fx = x + g3; const out = [];
      frames.forEach(f => {
        img(parent, f, fx, y + edge, fw, fh); out.push([fx, y + edge, fw, fh]); fx += fw + g3;
      });
      return { x, y, w, h, frames: out };
    }
    function tile(parent, href, x, y, w, h, role, o) {
      const r = o.r;
      shadow(parent, x, y, w, h, r, 0.8, 1.2);
      img(parent, href, x, y, w, h, clip(rrect(x, y, w, h, r)));
      el("path", { d: rrect(x, y, w, h, r), class: `ipe-tile-edge ipe-edge-${role}` }, parent);
    }
    function chip(parent, x, y, label, o) {
      const small = !!o.small, ih = small ? 9.5 : 13, pad = small ? 2.6 : 3.5, iw = o.icon ? 10 : 0;
      const tcls = o.tcls || "ipe-chip-t", tw = textWidth(label, tcls);
      const w = pad + iw + (o.icon ? 3 : 0) + tw + pad, x0 = o.anchor === "right" ? x - w : x;
      const r = Math.min(px("--r"), ih / 2);
      el("path", { d: rrect(x0, y, w, ih, r), class: "ipe-chip" }, parent);
      if (o.icon) propIcon(parent, o.icon, x0 + pad + iw / 2, y + ih / 2, 0.98, "#FFFFFF");
      text(parent, x0 + pad + iw + (o.icon ? 3 : 0), y + ih / 2 + 0.3, label, tcls);
    }
    function propIcon(parent, kind, cx, cy, s, color) {
      const g = el("g", { transform: `translate(${cx},${cy}) scale(${s})`, style: `color:${color}` }, parent);
      if (kind === "density") {
        el("path", { d: "M-4.2,4.3 L4.2,4.3 L3.1,-1.4 L-3.1,-1.4 Z", class: "ipe-icon" }, g); el("circle", { cx: 0, cy: -3.2, r: 1.7, class: "ipe-icon" }, g);
      } else if (kind === "friction") {
        el("rect", { x: -3.2, y: -3.6, width: 6.4, height: 4.6, class: "ipe-icon" }, g);
        el("path", { d: "M-5,1.9 L5,1.9 M-4,4.4 L-2.6,1.9 M-1,4.4 L0.4,1.9 M2,4.4 L3.4,1.9", class: "ipe-icon" }, g);
      } else if (kind === "stiffness") {
        el("path", { d: "M-3.8,-4.4 L3.8,-4.4 M-3.8,4.4 L3.8,4.4 M0,-4.4 L0,-3.2 L2.6,-2.1 L-2.6,-0.6 L2.6,0.9 L-2.6,2.3 L0,3.2 L0,4.4", class: "ipe-icon" }, g);
      }
      return g;
    }
    function fa(parent, name, cx, cy, size, cls = "") {
      const t = el("text", { x: cx, y: cy, class: `ipe-fa ${cls}`, "text-anchor": "middle", "dominant-baseline": "central", "font-size": size }, parent);
      t.textContent = FA[name]; return t;
    }
    function gauss(m, s, X0, X1, ax0, ax1, base, top, k = 1, n = 140) {
      const pxv = v => ax0 + (v - X0) / (X1 - X0) * (ax1 - ax0);
      let p = ""; for (let i = 0; i <= n; i++) { const v = X0 + (X1 - X0) * i / n; p += (i ? " L" : "M") + pxv(v).toFixed(2) + "," + (base - (base - top) * k * Math.exp(-0.5 * ((v - m) / s) ** 2)).toFixed(2); }
      return { line: p, area: p + ` L${ax1},${base} L${ax0},${base} Z`, pxv };
    }
    return { S, el, text, textWidth, rrect, shadow, arrow, film, tile, chip, fa, gauss, px };
  }
  function ready(build) {
    const go = build;
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('900 12px "Font Awesome 6 Free"'), document.fonts.ready]).then(go, go); else go();
  }
  window.IPE = { init, ready };
})();
