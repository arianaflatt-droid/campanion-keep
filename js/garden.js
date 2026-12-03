/* ---------- 🌸 Garden Grow (Daily Challenge #7, Dec 3, Ms. Ariana) ----------
   No racer: every student grows their own flower in a pot. XP grows the stem taller and a leaf pops out every 20 XP (6 leaves at 120).
   Each ring blooms a flower in the color THEY pick: ring 1 on a little branch on the left, ring 2 on the right, ring 3 the big
   flower on top. Tap the plant to water it (just for fun). Finish = 120 XP + 3 rings, and a butterfly lands on it.
   The picks stay on this computer (localStorage) during the day and are saved once, with the finish (dc.gg). Art: assets/garden/. */
const GA = "assets/garden/";
export const GG_COLORS = [["pink", "Pink"], ["red", "Red"], ["orange", "Orange"], ["yellow", "Yellow"], ["purple", "Purple"], ["blue", "Blue"], ["white", "White"]];
export const ggColorName = k => (GG_COLORS.find(x => x[0] === k) || [])[1] || "";
const key = (sid, d) => "ck-garden:" + sid + ":" + d;
export function ggPicks(sid, d) { try { const v = JSON.parse(localStorage.getItem(key(sid, d)) || "null"); if (v && Array.isArray(v.c)) return v; } catch (e) {} return { c: [] }; }
export function ggSave(sid, d, p) { try { localStorage.setItem(key(sid, d), JSON.stringify(p)); } catch (e) {} }
export const ggPending = (p, rings) => (p.c || []).length < Math.min(3, rings) ? (p.c || []).length + 1 : 0;   // which flower (1–3) still needs a color
export function ggFill(p, rings) { const c = (p.c || []).slice(0, 3); while (c.length < Math.min(3, rings)) c.push(["pink", "yellow", "purple"][c.length]); return { c }; }
export function ggPicker(n) {
  if (!n) return "";
  return '<div class="icpicker ggpicker"><b>' + (n === 3 ? "\u{1F33A} Last ring! Pick the color of your BIG flower:" : "\u{1F337} Ring closed! Pick a color for flower #" + n + ":") + '</b><div class="icgrid g4">' +
    GG_COLORS.map(([k, nm]) => '<button class="icpick" data-dc="gg:' + k + '"><img src="' + GA + "fl-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>";
}

/* 🌱 the plant, drawn in "units" and scaled to fit its box. o = { fitH, fitW, cls, fly (a butterfly lands), grow (index of the newest flower: it pops) } */
const W = 150, POT_W = 78, POT_H = POT_W * 337 / 360, SOIL = POT_H * 0.80, STEM_W = 9, LEAF_W = 42;
export const ggStemLen = xp => 16 + 184 * Math.max(0, Math.min(1, xp / 120));
export function gardenView(p, xp, o) {
  o = o || {};
  const L = xp > 0 ? ggStemLen(xp) : 0, c = p.c || [], cx = W / 2, base = SOIL, top = base + L;
  const nLeaf = Math.min(6, Math.floor(Math.max(0, xp) / 20));
  const big = 72, side = 50;
  let H = Math.max(POT_H, top + (c[2] ? big * 0.55 : 6), 150) + 4;
  const s = Math.min((o.fitH || 300) / H, (o.fitW || 160) / W, o.max || 9), u = v => (v * s).toFixed(1) + "px";
  const img = (src, x, b, w, cls, z, extra) => '<img class="' + (cls || "") + '" src="' + src + '" alt="" style="left:' + u(x) + ";bottom:" + u(b) + ";width:" + u(w) + ";z-index:" + z + ";" + (extra || "") + '" draggable="false">';
  let h = img(GA + "pot.webp", (W - POT_W) / 2, 0, POT_W, "ggpot", 10);
  if (L) h += '<img class="ggstem" src="' + GA + 'stem.webp" alt="" style="left:' + u(cx - STEM_W / 2) + ";bottom:" + u(base) + ";width:" + u(STEM_W) + ";height:" + u(L) + ';z-index:3" draggable="false">';
  for (let i = 0; i < nLeaf; i++) {   // leaves alternate sides, lower ones first
    const y = base + L * (0.10 + 0.13 * i), right = i % 2 === 0;
    // 🍃 Dec 3 (Ms. Ariana): the leaf's stem end touches the stem (left leaves use a mirrored picture, turned around that end)
    h += img(GA + (right ? "leaf.webp" : "leaf-l.webp"), right ? cx - 2 : cx + 2 - LEAF_W, y, LEAF_W, "ggleaf" + (right ? "" : " l"), 2, "transform:rotate(" + (right ? -22 : 22) + "deg);transform-origin:" + (right ? "0% 71%" : "100% 71%"));
  }
  // 🌷 the 3 flowers: left branch, right branch, the big one on top
  const spot = [[-1, 0.40], [1, 0.62]];
  [0, 1].forEach(i => { if (!c[i] || !L) return; const [dir, f] = spot[i], y = base + L * f, bl = 30;
    h += '<img class="ggbranch" src="' + GA + 'stem.webp" alt="" style="left:' + u(cx - 3) + ";bottom:" + u(y) + ";width:" + u(6) + ";height:" + u(bl) + ";z-index:2;transform:rotate(" + (dir * 48) + 'deg);transform-origin:50% 100%" draggable="false">';
    const fx = cx + dir * bl * 0.74, fy = y + bl * 0.67;
    h += img(GA + "fl-" + c[i] + ".webp", fx - side / 2, fy - side / 2, side, "ggfl" + (o.grow === i ? " pop" : ""), 6); });
  if (c[2]) h += img(GA + "fl-" + c[2] + ".webp", cx - big / 2, (L ? top : base) - big * 0.45, big, "ggfl big" + (o.grow === 2 ? " pop" : ""), 7);
  if (o.fly) h += img(GA + "butterfly.webp", cx + 8, (c[2] ? top + big * 0.30 : top), 34, "ggfly", 9);
  return '<div class="ggview' + (o.cls ? " " + o.cls : "") + '" style="width:' + u(W) + ";height:" + u(H) + '">' + h + "</div>";
}
