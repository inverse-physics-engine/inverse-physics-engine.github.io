
(function () {
  const BM = "assets/fig_method/bitmaps";
  function build() {
    const F = IPE.init(document.getElementById("figm"));
    const { S, el, text, textWidth, rrect } = F;
    const R = F.px("--r"), RP = F.px("--r-panel");
    const CW = 84, W = 672 + CW + 3, H = 271, PG = 3, PAD = 6, A = 12;
    let g; const G = {}; const grp = k => (g = G[k] || (G[k] = el("g", { "data-step": k }, S))); grp("bg");
    function rpoly(P, r) {
      const n = P.length; let d = "";
      for (let i = 0; i < n; i++) {
        const p = P[i], a = P[(i + n - 1) % n], b = P[(i + 1) % n];
        const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
        const q = Math.min(Array.isArray(r) ? r[i] : r, la / 2, lb / 2);
        const s = [p[0] + (a[0] - p[0]) * q / la, p[1] + (a[1] - p[1]) * q / la], e = [p[0] + (b[0] - p[0]) * q / lb, p[1] + (b[1] - p[1]) * q / lb];
        d += `${i ? " L" : "M"}${s[0].toFixed(2)},${s[1].toFixed(2)} Q${p[0]},${p[1]} ${e[0].toFixed(2)},${e[1].toFixed(2)}`;
      }
      return d + " Z";
    }
    function math(parent, x, cy, runs, cls = "", anchor = "middle") {
      const t = el("text", { x, y: cy + 4, class: "m-math " + cls, "text-anchor": anchor }, parent);
      let shift = 0;
      for (const [s, kind, dx] of runs) {
        const ts = el("tspan", {}, t); ts.textContent = s;
        const want = kind === "sup" || kind === "supsym" ? -4.4 : kind === "sub" || kind === "subrm" ? 2.4 : 0;
        if (kind) ts.setAttribute("class", kind === "cal" ? "m-cal" : kind === "rm" ? "m-rm" : kind === "sym" ? "m-sym" : kind === "supsym" ? "m-sub m-sym" : kind === "subrm" || kind === "sup" ? "m-sub m-rm" : "m-sub");
        if (want !== shift) ts.setAttribute("dy", want - shift);
        if (dx) ts.setAttribute("dx", dx);
        shift = want;
      }
      return t;
    }
    const SUP2 = textWidth("2", "m-math m-sub m-rm");
    const stat = s => [["μ"], ...(s ? [[s, "sub"]] : []), [","], ["σ", undefined, 2.6], ["2", "sup", 0.6], ...(s ? [[s, "sub", -SUP2]] : [])];
    const AR = 6;
    function arrow(...P) {
      let d = "M" + P[0].join(",");
      for (let i = 1; i < P.length - 1; i++) {
        const p = P[i], a = P[i - 1], b = P[i + 1];
        const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), q = Math.min(AR, la / 2, lb / 2);
        d += ` L${(p[0] + (a[0] - p[0]) * q / la).toFixed(2)},${(p[1] + (a[1] - p[1]) * q / la).toFixed(2)} Q${p[0]},${p[1]} ${(p[0] + (b[0] - p[0]) * q / lb).toFixed(2)},${(p[1] + (b[1] - p[1]) * q / lb).toFixed(2)}`;
      }
      return F.arrow(g, d + " L" + P[P.length - 1].join(","));
    }
    const harrow = (x1, x2, y) => arrow([x1 + 1.5, y], [x2 - 1.5, y]);
    function mark(kind, cx, cy) {
      el("circle", { cx, cy, r: 7, class: "m-icon-bg" }, g);
      F.fa(g, kind === "frozen" ? "snowflake" : "fire", cx, cy + 0.2, 10.5, kind === "frozen" ? "ipe-fa-frozen" : "ipe-fa-fire");
    }
    function trap(P, runs, cx, cy) { el("path", { d: rpoly(P, 6), class: "m-mod" }, g); if (runs) math(g, cx, cy, runs, "m-mod-t"); }
    function box(x, cy, w, role, runs) {
      el("path", { d: rrect(x, cy - BH / 2, w, BH, R), class: `m-box m-box-${role}` }, g);
      math(g, x + w / 2, cy, runs, role === "plain" ? "" : `m-t-${role}`);
    }
    function xfmr(x, y, w, h, n, role) {
      el("path", { d: rrect(x, y, w, h, R), class: `m-box m-box-${role}` }, g);
      const ins = 5, gap = (w - 2 * ins) / n, bw = gap * 0.58;
      for (let i = 0; i < n; i++) el("rect", { x: x + ins + i * gap + (gap - bw) / 2, y: y + ins, width: bw, height: h - 2 * ins, rx: Math.min(bw / 2, 1.6), class: `m-bar-${role}` + (i % 2 ? " m-bar-b" : "") }, g);
    }
    function times(cx, cy, r) {
      el("circle", { cx, cy, r, class: "ipe-op" }, g);
      const d = r * 0.4; el("path", { d: `M${cx - d},${cy - d} L${cx + d},${cy + d} M${cx - d},${cy + d} L${cx + d},${cy - d}`, class: "ipe-op-glyph" }, g);
    }
    const OFH = (H - 2 * PAD - 2 * 4) / 3, OFW = (OFH - 11) * 622 / 400, OSW = OFW + 6;
    const DEC_W = 22, OX1 = W - CW - PG, OX0 = OX1 - (2 * PAD + DEC_W + A + OSW);
    const LX1 = OX0 - PG;
    const LH = (H - PG) / 2, Y2 = LH + PG, BAND = LH / 2;
    const cy1 = PAD + 26, cy2 = Y2 + BAND;
    const FH = LH - 2 * PAD, FRH = FH - 11, PH = 68, PRH = PH - 11, MH = 44, BH = 26, TW = 20;
    const LBL = MH / 2 + 9;
    const FDN = 12;
    const inW = FRH * 594 / 420, priW = PRH * 1257 / 440;
    const QX = 8, QW = 36, SC = 96, DG = 22;
    const PX = SC + 19 + DG, pE = PX + priW + 6 + A, pB = pE + TW + A, BW = 52;
    const OPX = pB + BW + 7 + 6.5, OPR = 6.5;
    const vE = PAD + inW + 6 + A, vL = vE + TW + A, LW = 38, vT = vL + LW + A, vB = pB, vTW = vB - A - vT;
    const poB = OPX + OPR + A, POW = 48;
    const LEG = ["Frozen", "Trainable", "Enc. / dec.", "Transformer", "Per-cell product", "Likelihood", "Prior", "Posterior"];
    const LEGW = 18 + Math.max(...LEG.map(s => textWidth(s, "m-leg"))) + PAD, GX0 = LX1 - LEGW, PX1 = GX0 - PG;
    const FPR = 6, fa0 = PAD + inW + 6 + 7, fb0 = OPX - 6, fy0 = cy1 + LBL + 9, fy1 = Y2 + FDN;
    el("path", { d: rpoly([[0, 0], [LX1, 0], [LX1, LH], [fb0 + PG, LH], [fb0 + PG, fy0 - PG], [fa0 - PG, fy0 - PG], [fa0 - PG, LH], [0, LH]],
                          [RP, RP, RP, FPR, FPR + PG, FPR + PG, FPR, RP]), class: "m-lane-evid" }, g);
    el("path", { d: rpoly([[0, Y2], [fa0 - PG, Y2], [fa0 - PG, fy1 + PG], [fb0 + PG, fy1 + PG], [fb0 + PG, Y2], [PX1, Y2], [PX1, Y2 + LH], [0, Y2 + LH]],
                          [RP, FPR, FPR + PG, FPR + PG, FPR, RP, RP, RP]), class: "m-lane-prior" }, g);
    el("path", { d: rrect(fa0, fy0, fb0 - fa0, fy1 - fy0, FPR), class: "m-lane-post" }, g);
    el("path", { d: rrect(OX0, 0, OX1 - OX0, H, RP), class: "m-lane-post" }, g);
    F.shadow(g, GX0, Y2, LEGW, LH, RP, 0.6, 1); el("path", { d: rrect(GX0, Y2, LEGW, LH, RP), class: "ipe-panel" }, g);
    grp("input");
    const fin = F.film(g, PAD, PAD, [`${BM}/in.png`], { h: FH, fw: inW });
    { const [fx, fy, fw, fh] = fin.frames[0]; F.chip(g, fx + fw - 2.5, fy + fh - 2.5 - 9.5, "V", { small: true, anchor: "right", tcls: "m-chip-i" }); }
    grp("lik");
    harrow(fin.x + fin.w, vE, cy1);
    trap([[vE, cy1 - MH / 2], [vE + TW, cy1 - BH / 2], [vE + TW, cy1 + BH / 2], [vE, cy1 + MH / 2]], [["E", "cal"]], vE + TW / 2, cy1);
    mark("frozen", vE + TW - 1, cy1 - MH / 2 + 1);
    harrow(vE + TW, vL, cy1);
    box(vL, cy1, LW, "plain", [["E", "cal"], ["(", "rm"], ["V"], [")", "rm", 0.8]]);
    harrow(vL + LW, vT, cy1);
    xfmr(vT, cy1 - MH / 2, vTW, MH, 10, "evid");
    mark("trainable", vT + vTW - 1, cy1 - MH / 2 + 1);
    text(g, vT + vTW / 2, cy1 + LBL, "Wan 2.1", "ipe-label", "middle");
    text(g, LX1 - PAD, PAD + 5, "Likelihood", "ipe-label m-t-evid", "end").setAttribute("style", "font-size: 12px");
    harrow(vT + vTW, vB, cy1);
    grp("likout"); box(vB, cy1, BW, "evid", stat("V")); grp("lik");
    {
      const py0 = fy0, py1 = LH - PAD, xa = fa0, xb = fb0, xc = OPX + 6, xd = LX1 - PAD;
      grp("lik");
      [[xc, xd]].forEach(([x0, x1]) => { F.shadow(g, x0, py0, x1 - x0, py1 - py0, 5, 0.6, 1); el("path", { d: rrect(x0, py0, x1 - x0, py1 - py0, 5), class: "ipe-panel-white" }, g); });
      function sm(x, y, base, sub, cls, anchor = "start", size = 7, sup = "") {
        const t = el("text", { x, y, class: `m-math ${cls}`, "text-anchor": anchor, "dominant-baseline": "central", style: `font-size: ${size}pt` }, g);
        el("tspan", {}, t).textContent = base;
        const fs = size * 0.68, px = size * 4 / 3;
        if (sup) { const u = el("tspan", { dy: -0.38 * px, dx: 0.2, class: "m-sub m-rm", style: `font-size: ${fs}pt; font-family: FigCMR7` }, t); u.textContent = sup; }
        if (sub) {
          const back = sup ? -(t.lastChild.getComputedTextLength() + 0.2) : -0.4;
          const u = el("tspan", { dy: (sup ? 0.38 : 0) * px + 0.22 * px, dx: back, class: "m-sub", style: `font-size: ${fs}pt; font-family: FigCMMI7` }, t); u.textContent = sub;
        }
        return t;
      }
      const A_ = [0.42, 0.16], V_ = [0.66, 0.05];
      const s2 = 1 / (1 / A_[1] ** 2 + 1 / V_[1] ** 2), P_ = [s2 * (A_[0] / A_[1] ** 2 + V_[0] / V_[1] ** 2), Math.sqrt(s2)];
      const OG = 14, cw = (xb - xa - 10 - 2 * OG) / 3, cx = k => xa + 5 + k * (cw + OG);
      const hy0 = py0 + 4, TH = 13, TWt = TH * 297 / 210, ctop = py0 + 26, cbase = fy1 - 6;
      function curve(x0, x1, base, top, m, sd, role, k = 1) {
        const q = F.gauss(m, sd, 0, 1, x0, x1, base, top, k);
        el("path", { d: q.area, class: `ipe-fill-${role}` }, g); el("path", { d: q.line, class: `ipe-curve-${role}`, style: "stroke-width: 1.3px" }, g);
        el("line", { x1: x0, y1: base, x2: x1, y2: base, style: "stroke: #8C959F; stroke-width: 0.7px" }, g);
        return q;
      }
      function marks(q, m, sd, role, sub) {
        const pk = q.pxv(m);
        el("line", { x1: pk, y1: ctop, x2: pk, y2: cbase, style: "stroke: #57606A; stroke-width: 0.6px; stroke-dasharray: 1.6 1.2" }, g);
        sm(pk, ctop - 4, "μ", sub, `m-t-${role}`, "middle");
        const hy = ctop + (cbase - ctop) * (1 - Math.exp(-0.5)), xl = q.pxv(m - sd), xr = q.pxv(m + sd);
        el("path", { d: `M${xl},${hy - 1.6} V${hy + 1.6} M${xl},${hy} H${xr} M${xr},${hy - 1.6} V${hy + 1.6}`, style: `stroke: var(--c-${role}-text); stroke-width: 0.7px; fill: none` }, g);
        sm(xr + 2, hy, "σ", sub, `m-t-${role}`, "start");
      }
      grp("product");
      F.tile(g, `${BM}/in_f0.png`, cx(0), hy0, TWt, TH, "prior", { r: 2.5 });
      text(g, cx(0) + TWt + 4, hy0 + TH / 2, "plausible range", "ipe-note m-t-prior", "start");
      marks(curve(cx(0), cx(0) + cw, cbase, ctop, A_[0], A_[1], "prior"), A_[0], A_[1], "prior", "A");
      const h2 = cx(1) + 3;
      [0, 1, 2].forEach(i => F.tile(g, `${BM}/in_f${i}.png`, h2 + i * 3.5, hy0 - 2 + i * 2.5, TWt, TH, "evid", { r: 2.5 }));
      text(g, h2 + TWt + 11, hy0 + TH / 2 + 1, "specific value", "ipe-note m-t-evid", "start");
      marks(curve(cx(1), cx(1) + cw, cbase, ctop, V_[0], V_[1], "evid"), V_[0], V_[1], "evid", "V");
      text(g, cx(2) + cw / 2, hy0 + TH / 2, "posterior", "ipe-note m-t-post", "middle");
      const qa = F.gauss(A_[0], A_[1], 0, 1, cx(2), cx(2) + cw, cbase, ctop, P_[1] / A_[1]);
      el("path", { d: qa.area, class: "ipe-fill-prior" }, g);
      const qp = curve(cx(2), cx(2) + cw, cbase, ctop, P_[0], P_[1], "post");
      sm(qp.pxv(P_[0]), ctop - 4, "μ", "", "m-t-post", "middle");
      const oy = (ctop + cbase) / 2;
      F.fa(g, "xmark", cx(0) + cw + OG / 2, oy, 6.5, "m-op-x");
      const t1 = el("text", { x: cx(1) + cw + OG / 2, y: oy, class: "m-math m-sym", "text-anchor": "middle", "dominant-baseline": "central", style: "font-size: 10pt" }, g); t1.textContent = "∝";
      grp("lik");
      const lw = xd - xc - 10, lh = lw * 440 / 1257, gap = (py1 - py0 - 2 * lh) / 3;
      [["lik_split", [["μ"], ["V", "sub"]]], ["lik_var_split", [["σ"], ["2", "sup", 0.4], ["V", "sub", -SUP2]]]].forEach(([n, runs], i) => {
        const y = py0 + gap + i * (lh + gap);
        F.tile(g, `${BM}/${n}.png`, xc + 5, y, lw, lh, "evid", { r: 3 });
        const tx = xc + 5 + lw - 2.5, ty = y + 2.5, cw = 17, ch = 11.5;
        el("path", { d: rrect(tx - cw, ty, cw, ch, 3), class: "ipe-chip-light" }, g);
        if (i === 0) sm(tx - cw / 2, ty + ch / 2 - 0.6, "μ", "V", "m-t-evid", "middle", 7.5);
        else sm(tx - cw / 2, ty + ch / 2 - 0.2, "σ", "V", "m-t-evid", "middle", 7.5, "2");
      });
    }
    grp("product");
    harrow(vB + BW, OPX - OPR, cy1);
    times(OPX, cy1, OPR);
    harrow(OPX + OPR, poB, cy1);
    box(poB, cy1, POW, "post", stat(""));
    grp("maps");
    harrow(poB + POW, OX0 + PAD, cy1);
    grp("prior");
    arrow([QX + 8, fin.y + FH + 1.5], [QX + 8, cy2 - MH / 2 - 1.5]);
    xfmr(QX, cy2 - MH / 2, QW, MH, 5, "prior");
    mark("trainable", QX + QW - 1, cy2 - MH / 2 + 1);
    text(g, QX + QW / 2, cy2 + LBL, "Qwen3-VL", "ipe-label", "middle");
    const eY = Y2 + 4, eH = 17;
    arrow([SC, fin.y + FH + 1.5], [SC, eY - 1.5]);
    trap([[SC - 24, eY], [SC + 24, eY], [SC + 19, eY + eH], [SC - 19, eY + eH]], [["E", "cal"], ["SAM", "subrm", 0.6]], SC, eY + eH / 2 - 0.6);
    mark("frozen", SC + 24, eY + 1);
    arrow([SC, eY + eH + 1.5], [SC, cy2 - (MH + 34) / 4 - 1.5]);
    harrow(QX + QW, SC - 19, cy2);
    text(g, (QX + QW + SC - 19) / 2, cy2 - 6.5, "[SEG]", "m-leg", "middle");
    trap([[SC - 19, cy2 - 17], [SC + 19, cy2 - MH / 2], [SC + 19, cy2 + MH / 2], [SC - 19, cy2 + 17]], [["D", "cal"], ["SAM", "subrm", 0.6]], SC, cy2);
    mark("trainable", SC + 19, cy2 - MH / 2 + 1);
    text(g, SC, cy2 + LBL, "SAM 2.1", "ipe-label", "middle");
    harrow(SC + 19, PX, cy2);
    const pf = F.film(g, PX, cy2 - PH / 2, [`${BM}/prior_split.png`], { h: PH, fw: priW }), [pfx, pfy, pfw, pfh] = pf.frames[0];
    const lo = [0, 1 / 3 - 0.06, 2 / 3 - 0.06];
    ["ρ", "μ", "E"].forEach((s, i) => F.chip(g, pfx + lo[i] * pfw + (i ? 4 : 2.5), pfy + pfh - 2.5 - 9.5, s, { small: true }));
    const pEnd = pf.x + pf.w;
    text(g, PX1 - PAD, H - PAD - 8, "Prior", "ipe-label m-t-prior", "end").setAttribute("style", "font-size: 12px");
    harrow(pEnd, pE, cy2);
    trap([[pE, cy2 - MH / 2], [pE + TW, cy2 - BH / 2], [pE + TW, cy2 + BH / 2], [pE, cy2 + MH / 2]], [["E", "cal"]], pE + TW / 2, cy2);
    mark("frozen", pE + TW - 1, cy2 - MH / 2 + 1);
    harrow(pE + TW, pB, cy2);
    grp("priorout"); box(pB, cy2, BW, "prior", stat("A"));
    arrow([pB + BW + 1.5, cy2], [OPX, cy2], [OPX, cy1 + OPR + 1.5]); grp("prior");
    grp("maps");
    const dX = OX0 + PAD, oX = dX + DEC_W + A;
    trap([[dX, 46], [dX + DEC_W, PAD + 6], [dX + DEC_W, H - PAD - 6], [dX, H - 46]], [["D", "cal"]], dX + DEC_W / 2, H / 2);
    mark("frozen", dX + DEC_W - 1, PAD + 6 + 1);
    [["density", "Density ρ", "density"], ["friction", "Friction μ", "friction"], ["stiffness", "Stiffness E", "stiffness"]].forEach(([p, s, ic], i) => {
      const y = PAD + i * (OFH + 4);
      harrow(dX + DEC_W, oX, y + OFH / 2);
      const f = F.film(g, oX, y, [`${BM}/out_${p}.png`], { h: OFH, fw: OFW }), [fx, fy, , fh] = f.frames[0];
      F.chip(g, fx + 2.5, fy + fh - 2.5 - 13, s, { icon: ic });
    });
    {
      const CX0 = OX1 + PG, TWc = CW - 2 * PAD, gapc = 3, THc = (LH - 2 * PAD - 26 - gapc) / 2, TWi = THc * 416 / 234;
      const fit = (t, w) => { const k = Math.min(1, w / t.getComputedTextLength()); if (k < 1) t.setAttribute("textLength", w), t.setAttribute("lengthAdjust", "spacingAndGlyphs"); return t; };
      [[0, "lane_evid_data", "m-lane-evid", "Motion cues", "from counterfactual simulation", "m-t-evid", ["sim_a", "sim_b"], "evid"],
       [Y2, "lane_prior_data", "m-lane-prior", "General knowledge", "from real images", "m-t-prior", ["real_a", "real_b"], "prior"]].forEach(([y0, k, cls, what, src, tcls, names, role]) => {
        grp(role === "evid" ? "lik" : "prior");
        el("path", { d: rrect(CX0, y0, CW - 0.5, LH, RP), class: cls }, g);
        const blockH = 26 + 2 * THc + gapc, top = y0 + (LH - blockH) / 2;
        fit(text(g, CX0 + CW / 2, top + 6, what, "ipe-label " + tcls, "middle"), TWc);
        fit(text(g, CX0 + CW / 2, top + 17, src, "ipe-note", "middle"), TWc);
        names.forEach((n, j) => F.tile(g, `${BM}/${n}.png`, CX0 + (CW - TWi) / 2, top + 26 + j * (THc + gapc), TWi, THc, role, { r: 4 }));
      });
    }
    grp("legend");
    const pitch = 12.6, ly = k => Y2 + (LH - 7 * pitch) / 2 + k * pitch, ix = GX0 + PAD + 4, tx = GX0 + 18;
    LEG.forEach((s, k) => text(g, tx, ly(k) + 0.3, s, "m-leg"));
    F.fa(g, "snowflake", ix, ly(0) + 0.2, 9, "ipe-fa-frozen");
    F.fa(g, "fire", ix, ly(1) + 0.2, 9, "ipe-fa-fire");
    el("path", { d: rpoly([[ix - 6, ly(2) - 4.2], [ix - 1, ly(2) - 2.6], [ix - 1, ly(2) + 2.6], [ix - 6, ly(2) + 4.2]], 0.8), class: "m-mod" }, g);
    el("path", { d: rpoly([[ix + 1, ly(2) - 2.6], [ix + 6, ly(2) - 4.2], [ix + 6, ly(2) + 4.2], [ix + 1, ly(2) + 2.6]], 0.8), class: "m-mod" }, g);
    ["evid", "prior", "evid"].forEach((r, k) => el("rect", { x: ix - 5.6 + k * 4.2, y: ly(3) - 4.2, width: 2.8, height: 8.4, rx: 1.2, class: `m-bar-${r}` }, g));
    times(ix, ly(4), 4.4);
    ["evid", "prior", "post"].forEach((r, k) => el("path", { d: rrect(ix - 6, ly(5 + k) - 3.8, 12, 7.6, 2.5), class: `m-sw m-sw-${r}` }, g));
  }
  IPE.ready(build);
})();
