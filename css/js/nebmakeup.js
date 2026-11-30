/* ---------- 💄 Nebble makeovers: the look a Nebble wears (Nov 25) ----------
   Saved on the Nebble as planet.pets.o[key].m = {
     t, tf: hair tips color + finish   s, sf: eyeshadow color + finish   b, bf: blush color + finish
     l, lc: lash design + mascara color   f: freckle color   g, gs, gc: gem design + gem shape + gem color }
   Finishes: "m" matte, "s" shimmer, "g" glitter (done with code). Bought in the Nebble Salon (salon.js).
   Every Nebble's eyes sit in almost the same spot (measured from all 50 pictures, open AND closed eyes),
   so each piece is drawn once and placed with code. */
export const MK = "assets/pets/salon/";
const G = (...c) => "linear-gradient(90deg," + c.join(",") + ")";
export const MK_COLORS = [
  { k: "pink", name: "Pink", c: "#FF5FA8" }, { k: "hotpink", name: "Hot Pink", c: "#FF1F8E" }, { k: "red", name: "Red", c: "#F2334A" },
  { k: "coral", name: "Coral", c: "#FF7043" }, { k: "orange", name: "Orange", c: "#FF9A1F" }, { k: "gold", name: "Gold", c: "#FFB300" },
  { k: "yellow", name: "Yellow", c: "#FFE14D" }, { k: "lime", name: "Lime", c: "#A8E61D" }, { k: "green", name: "Green", c: "#3FCB5A" },
  { k: "mint", name: "Mint", c: "#5EE6B5" }, { k: "teal", name: "Teal", c: "#16C2B5" }, { k: "sky", name: "Sky Blue", c: "#59C8FF" },
  { k: "blue", name: "Blue", c: "#3B7BFF" }, { k: "purple", name: "Purple", c: "#9A5BFF" }, { k: "lavender", name: "Lavender", c: "#C9A2FF" },
  { k: "brown", name: "Brown", c: "#8A5A3C" }, { k: "silver", name: "Silver", c: "#A9B4C8" }, { k: "white", name: "White", c: "#FFFFFF" },
  { k: "black", name: "Black", c: "#2A2440" },
  { k: "rainbow", name: "Rainbow", c: G("#FF4F6D", "#FF9F3D", "#FFD93D", "#4CD964", "#3B8CFF", "#9A5BFF"), sp: 1 },
  { k: "sunset", name: "Sunset", c: G("#FF9A1F", "#FF4FA3"), sp: 1 }, { k: "cotton", name: "Cotton Candy", c: G("#FF9AD5", "#7FD4FF"), sp: 1 },
  { k: "mermaid", name: "Mermaid", c: G("#16C2B5", "#9A5BFF"), sp: 1 }, { k: "galaxy", name: "Galaxy", c: G("#2B1B6B", "#7A3CFF", "#3B7BFF", "#2B1B6B"), sp: 1 },
  { k: "chrome", name: "Chrome Gold", c: G("#FFF1B0", "#E0A100", "#FFF6C8", "#B87800"), sp: 1 }];
export const MKC = {}; MK_COLORS.forEach(x => { MKC[x.k] = x; });
export const FINISHES = [{ k: "m", name: "Matte" }, { k: "s", name: "Shimmer" }, { k: "g", name: "Glitter" }];
export const LASHES = [
  { k: "classic", name: "Flutter" }, { k: "long", name: "Long" }, { k: "cateye", name: "Cat-eye" }, { k: "double", name: "Top + bottom" },
  { k: "doll", name: "Doll" }, { k: "curly", name: "Curly" }, { k: "star", name: "Star tips" }, { k: "heart", name: "Heart tips" },
  { k: "feather", name: "Feathery" }, { k: "glitter", name: "Glitter" }];
export const LASH_COLORS = ["black", "brown", "purple", "blue", "pink", "teal", "gold", "rainbow"];
export const GEM_SHAPES = [{ k: "heart", name: "Heart" }, { k: "star", name: "Star" }, { k: "round", name: "Round" }, { k: "drop", name: "Teardrop" },
  { k: "diamond", name: "Diamond" }, { k: "moon", name: "Moon" }, { k: "flower", name: "Flower" }, { k: "pearl", name: "Pearl" }];
export const GEM_COLORS = ["clear", "pink", "red", "orange", "gold", "green", "mint", "teal", "sky", "blue", "purple", "black"];
export const GEM_DESIGNS = [{ k: "trio", name: "Cheek trio" }, { k: "under", name: "Under-eye line" }, { k: "corner", name: "Eye corners" },
  { k: "tuft", name: "Tuft jewel" }, { k: "freck", name: "Gem freckles" }, { k: "brow", name: "Brow line" }];
const has = (list, v) => list.some(x => (x.k || x) === v);
// how each mascara design lines up with the first (Flutter) lashes: [width, left shift, top shift] in Flutter-widths (measured from the art)
const LGEO = {"classic":{"l":[1.0,0.0,0.0],"r":[1.0,0.0,0.0]},"long":{"l":[1.123,-0.126,-0.076],"r":[0.995,-0.015,-0.035]},"cateye":{"l":[0.997,0.007,0.181],"r":[0.984,-0.008,0.178]},"double":{"l":[0.995,-0.008,-0.071],"r":[0.932,0.008,-0.053]},"doll":{"l":[1.026,0.01,-0.006],"r":[0.942,-0.048,0.014]},"curly":{"l":[0.992,0.043,-0.028],"r":[0.892,-0.044,-0.003]},"star":{"l":[1.026,-0.005,-0.126],"r":[0.903,-0.033,-0.082]},"heart":{"l":[0.992,0.019,-0.081],"r":[0.892,-0.025,-0.047]},"feather":{"l":[1.052,-0.058,-0.079],"r":[0.971,-0.013,-0.054]},"glitter":{"l":[1.034,-0.031,-0.072],"r":[0.94,-0.018,-0.045]}};
// [left eye x, left eye y, right eye x, right eye y, eye width, eye height] as parts of the picture (most Nebbles use the default)
const EYE0 = [0.326, 0.487, 0.673, 0.487, 0.18, 0.194];
const EYES = { astro: [0.311, 0.508, 0.691, 0.508, 0.196, 0.204], egg: [0.321, 0.482, 0.661, 0.482, 0.177, 0.188], phoenix: [0.332, 0.504, 0.667, 0.504, 0.173, 0.183],
  radiant: [0.335, 0.491, 0.665, 0.491, 0.173, 0.184], pie: [0.326, 0.495, 0.673, 0.495, 0.185, 0.197], pumpkin: [0.325, 0.501, 0.67, 0.501, 0.184, 0.195],
  clover: [0.328, 0.498, 0.67, 0.498, 0.184, 0.194], candycane: [0.326, 0.492, 0.672, 0.493, 0.182, 0.195], unicorn: [0.325, 0.49, 0.671, 0.491, 0.18, 0.177] };
// the "happy" pictures have closed eyes (curved ^ ^ lines). Measured separately: [left x, top of the left curve, right x, top of the right curve, width, curve height]
const SHUT0 = [0.325, 0.431, 0.672, 0.431, 0.185, 0.081];
const SHUT = { opal: [0.329, 0.455, 0.668, 0.455, 0.17, 0.069], pie: [0.312, 0.453, 0.683, 0.452, 0.209, 0.062], prism: [0.316, 0.447, 0.684, 0.447, 0.206, 0.067],
  radiant: [0.33, 0.459, 0.667, 0.459, 0.185, 0.066], gummy: [0.33, 0.433, 0.665, 0.433, 0.168, 0.086] };
const pc = v => (v * 100).toFixed(2) + "%";
const okC = c => (c && MKC[c] ? c : "");
export const cheekOK = c => !!(MKC[c] && !MKC[c].sp && c !== "black");   // blush + freckles: the plain colors (not black)
const okF = f => (f === "s" || f === "g" ? f : "");
export function cleanLook(m) {
  if (!m || typeof m !== "object") return null;
  const o = {};
  ["t", "s", "b"].forEach(p => { if (okC(m[p]) && !(p === "b" && !cheekOK(m[p]))) { o[p] = m[p]; if (okF(m[p + "f"])) o[p + "f"] = m[p + "f"]; } });
  if (m.l) { o.l = has(LASHES, m.l) ? m.l : "classic"; if (m.lc && m.lc !== "black" && LASH_COLORS.includes(m.lc)) o.lc = m.lc; }
  if (okC(m.f) && cheekOK(m.f)) o.f = m.f;
  if (has(GEM_DESIGNS, m.g)) { o.g = m.g; o.gs = has(GEM_SHAPES, m.gs) ? m.gs : "heart"; o.gc = GEM_COLORS.includes(m.gc) ? m.gc : "clear"; }
  return Object.keys(o).length ? o : null;
}
export const sameLook = (a, b) => JSON.stringify(cleanLook(a)) === JSON.stringify(cleanLook(b));
// the fields that belong to each part (the Salon paints one part at a time)
export const PART_KEYS = { t: ["t", "tf"], s: ["s", "sf"], l: ["l", "lc"], b: ["b", "bf"], f: ["f"], g: ["g", "gs", "gc"] };
/* where each piece goes. Open eyes: the shadow sits on the lid above the eye, lashes on the top rim.
   Closed eyes: the shadow hugs the top of the closed curve and the lashes sit right on the curve (they flick out the same way). */
function face(k, happy) {
  if (happy) { const [lx, ly, rx, ry, ew] = SHUT[k] || SHUT0; return { L: [lx, ly + 0.035], R: [rx, ry + 0.035], ew, eh: 0.1, raw: [lx, ly, rx, ry, ew] }; }
  const [lx, ly, rx, ry, ew, eh] = EYES[k] || EYE0; return { L: [lx, ly], R: [rx, ry], ew, eh, raw: [lx, ly, rx, ry, ew, eh] };
}
export function spots(k, happy) {
  const F = face(k, happy);
  if (happy) {
    const [lx, ly, rx, ry, ew] = F.raw, W = ew * 1.32, LW = ew * 1.3;
    return { F, s: [["l", lx - ew * 0.05, ly - W * 0.634 * 0.52, W], ["r", rx + ew * 0.05, ry - W * 0.634 * 0.52, W]],
      l: [["l", lx - ew * 0.18, ly - LW * 0.543 * 0.12, LW], ["r", rx + ew * 0.18, ry - LW * 0.543 * 0.12, LW]],
      b: [["l", lx - ew * 0.42, ly + 0.165, ew * 1.05], ["r", rx + ew * 0.42, ry + 0.165, ew * 1.05]] };
  }
  const [lx, ly, rx, ry, ew, eh] = F.raw, W = ew * 1.42;
  return { F, s: [["l", lx - ew * 0.06, ly - eh * 0.76, W], ["r", rx + ew * 0.06, ry - eh * 0.76, W]],
    l: [["l", lx - ew * 0.2, ly - eh * 0.72, ew * 1.42], ["r", rx + ew * 0.2, ry - eh * 0.72, ew * 1.42]],
    b: [["l", lx - ew * 0.42, ly + eh * 0.62, ew * 1.05], ["r", rx + ew * 0.42, ry + eh * 0.62, ew * 1.05]] };
}
// gem designs: [x, y, size] for every gem (parts of the picture)
export function gemSpots(k, happy, d) {
  const sp = spots(k, happy), F = sp.F, ew = F.ew, eh = F.eh, out = [];
  [[-1, F.L, sp.b[0]], [1, F.R, sp.b[1]]].forEach(([sd, E, B]) => {
    const cx = B[1], cy = B[2];
    if (d === "trio") [[-0.055, -0.014], [0, 0.016], [0.055, -0.014]].forEach(([dx, dy]) => out.push([cx + dx * 1.2, cy + dy * 1.2, 0.064]));
    if (d === "under") [-0.3, -0.1, 0.1, 0.3].forEach(u => out.push([E[0] + u * ew, E[1] + (F.raw.length === 5 ? 0.075 : eh * 0.6) - Math.abs(u) * 0.05, 0.04]));
    if (d === "corner") out.push([E[0] + sd * ew * 0.66, E[1] + 0.01, 0.07]);
    if (d === "freck") [[-0.05, -0.02], [0.0, -0.03], [0.05, -0.015], [-0.025, 0.015], [0.03, 0.02]].forEach(([dx, dy]) => out.push([cx + dx * -sd * 1.2, cy + dy * 1.2, 0.032]));
    if (d === "brow") [-0.36, -0.18, 0, 0.18, 0.36].forEach(u => out.push([E[0] + u * ew, E[1] - (F.raw.length === 5 ? 0.12 : eh * 0.98) - (0.36 - Math.abs(u)) * 0.06, 0.034]));
  });
  if (d === "tuft") out.push([0.5, 0.13, 0.11]);
  return out;
}
// the areas a student brushes (or taps, for gems) in the Salon: [zone id, center x, center y, radius]
export function paintZones(k, part, spec) {
  const [lx, ly, rx, ry, ew, eh] = EYES[k] || EYE0;
  if (part === "t") return [["t", 0.5, 0.2, 0.24]];
  if (part === "s") return [["sl", lx, ly - eh * 0.5, ew * 0.62], ["sr", rx, ry - eh * 0.5, ew * 0.62]];
  if (part === "l") return [["ll", lx, ly - eh * 0.4, ew * 0.62], ["lr", rx, ry - eh * 0.4, ew * 0.62]];
  if (part === "g") return gemSpots(k, false, (spec && spec.g) || "trio").map(([x, y, s], i) => ["g" + i, x, y, Math.max(s * 0.9, 0.04)]);
  const b = spots(k, false).b;
  return [[part + "l", b[0][1], b[0][2], ew * 0.55], [part + "r", b[1][1], b[1][2], ew * 0.55]];
}
const fx = (f, extra) => '<i class="mkfx fx-' + f + (extra ? " " + extra : "") + '"';
// the overlay pieces that go inside a .neb box, over its picture (src = the Nebble picture: its outline masks the hair tint)
export function lookHTML(k, m, src) {
  m = cleanLook(m); if (!m) return "";
  const happy = /-happy\./.test(src || ""), sp = spots(k, happy);
  let h = "";
  // hair: only the TOP of the head (the tuft and the fluff above the eyes), fading out before the eyes
  if (m.t) {
    const mk = "url(" + src + "), linear-gradient(to bottom, #000 0 22%, rgba(0,0,0,.55) 29%, transparent 36%)", c = MKC[m.t].c;
    const ms = ";-webkit-mask-image:" + mk + ";mask-image:" + mk;
    const bm = m.t === "white" ? " wh" : m.t === "black" ? " bk" : "";
    ["", " mx"].forEach(x => { h += '<i class="mkhair' + x + bm + '" data-z="t" style="--mkc:' + c + ms + '"></i>'; });
    if (m.tf) h += fx(m.tf, "fxhair") + ' data-z="t" style="inset:0' + ms + '"></i>';
  }
  if (m.b) sp.b.forEach(([s, x, y, w]) => { const st = "left:" + pc(x) + ";top:" + pc(y) + ";width:" + pc(w);
    h += '<i class="mkblush" data-z="b' + s + '" style="' + st + ";--mkc:" + MKC[m.b].c + '"></i>' + (m.bf ? fx(m.bf, "fxblush") + ' data-z="b' + s + '" style="' + st + '"></i>' : ""); });
  if (m.f) sp.b.forEach(([s, x, y, w]) => { h += '<i class="mkfreck' + (s === "r" ? " r" : "") + '" data-z="f' + s + '" style="left:' + pc(x) + ";top:" + pc(y) + ";width:" + pc(w * 0.82) + ";--mkc:" + MKC[m.f].c + '"></i>'; });
  if (m.s) sp.s.forEach(([s, x, y, w]) => { const st = "left:" + pc(x) + ";top:" + pc(y) + ";width:" + pc(w);
    h += '<img class="mkshadow" data-z="s' + s + '" src="' + MK + "sh-" + m.s + "-" + s + '.webp" alt="" style="' + st + '">' + (m.sf ? fx(m.sf, "fxsh fxsh-" + s) + ' data-z="s' + s + '" style="' + st + '"></i>' : ""); });
  if (m.l) sp.l.forEach(([s, x, y, w]) => { const g = (LGEO[m.l] || LGEO.classic)[s], left = x - w / 2 + g[1] * w, top = y + g[2] * w;
    h += '<img class="mklash" data-z="l' + s + '" src="' + MK + "lash-" + m.l + "-" + (m.lc || "black") + "-" + s + '.webp" alt="" style="left:' + pc(left) + ";top:" + pc(top) + ";width:" + pc(w * g[0]) + ';transform:none">'; });
  if (m.g) gemSpots(k, happy, m.g).forEach(([x, y, s], i) => { h += '<img class="mkgem" data-z="g' + i + '" src="' + MK + "gem-" + m.gs + "-" + m.gc + '.webp" alt="" style="left:' + pc(x) + ";top:" + pc(y) + ";width:" + pc(s) + '">'; });
  return h;
}
