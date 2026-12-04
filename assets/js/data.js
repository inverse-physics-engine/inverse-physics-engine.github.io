window.IPE_PROPS = {
  density:   { name: "Density",   unit: "density ρ (kg/m³)" },
  friction:  { name: "Friction",  unit: "friction coefficient μ" },
  stiffness: { name: "Stiffness", unit: "stiffness E (Pa)" }
};
window.IPE_HERO = [
  { badge: "A car at a roundabout", v: "web_davis_b" },
  { badge: "A hand crushes a can", v: "sc_web_pex5538287" },
  { badge: "A soapbox car on a ramp", w: "web_davis_c", only: ["stiffness"] },
  { badge: "A rhino", w: "web_wild_rhino", only: ["stiffness"] }
];

window.IPE_RANGES = {"web_wild_rhino": {"stiffness": [5.5177, 9.9504]}, "sc_web_pex5538287": {"density": [2.7657, 3.3896], "friction": [0.3581, 0.7497], "stiffness": [4.3376, 11.1657]}, "web_davis_b": {"density": [2.8503, 3.3736], "friction": [0.3631, 0.7044], "stiffness": [6.6676, 10.1404]}, "web_davis_c": {"density": [2.553, 3.386], "friction": [0.2892, 0.7062], "stiffness": [4.2023, 9.928]}};
window.IPE_BAR_B = { density: "var(--cmB-density)", friction: "var(--cmB-friction)", stiffness: "var(--cmB-stiffness)" };

window.IPE_FMT = function (p, v) {
  v = +v; if (p === "friction") return v.toFixed(v >= 0.995 || v === 0 ? 1 : 2).replace(/\.0$/, ".0");
  var n = Math.pow(10, v), s2 = function (x) { return Number(x.toPrecision(3)); };
  if (p === "density") return s2(n).toLocaleString("en-US");
  var P = [[1e9, "GPa"], [1e6, "MPa"], [1e3, "kPa"], [1, "Pa"]];
  for (var i = 0; i < P.length; i++) if (n >= P[i][0] * 0.9995) return s2(n / P[i][0]) + " " + P[i][1];
  return s2(n) + " Pa";
};

