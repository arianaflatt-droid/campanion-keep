/* ---------- 🍦 Ice Cream Stack (Daily Challenge #4, Dec 3, Ms. Ariana) ----------
   No racer: every student builds their own cone. Every 20 XP earns a scoop and THEY pick its flavor (up to 10 scoops; 6 = 120 XP).
   Each ring earns a topping they pick, always added in the same order so nothing hides anything:
     ring 1 = a SAUCE draped over the top scoop · ring 2 = a SCATTERED topping (single pieces, not a pile)
     ring 3 = the crown: whipped cream (or not) + a top piece that NESTLES into the cream.
   Scattered pieces sit ON the cream when there is cream; with no cream they sit on the top scoop, over the sauce.
   The picks stay on this computer (localStorage) during the day and are saved once, with the finish (dc.ice). Art: assets/icecream/. */
const IA = "assets/icecream/";
export const FLAVORS = [["strawberry", "Strawberry"], ["chocolate", "Chocolate"], ["vanilla", "Vanilla"], ["mint", "Mint Chip"], ["blueberry", "Blueberry"], ["cottoncandy", "Cotton Candy"], ["cookies", "Cookies & Cream"], ["lemon", "Lemon"]];
export const SAUCES = [["chocolate", "Chocolate", "t-chocolate", ""], ["caramel", "Caramel", "t-caramel", ""], ["strawberry", "Strawberry", "t-caramel", "hue-rotate(-38deg) saturate(1.35) brightness(1.02)"], ["blueraz", "Blue Raspberry", "t-caramel", "hue-rotate(175deg) saturate(1.5) brightness(1.08)"]];
export const SCATTER = [["sprinkles", "Rainbow Sprinkles", "t-sprinkles"], ["gummy", "Gummy Bears", "t-gummy"], ["marsh", "Mini Marshmallows", "t-marsh"]];
export const TOPS = [["cherry", "Cherry"], ["wafer", "Wafer Cookie"], ["star", "Star Candy"], ["strawberry", "Strawberry"]];
export const ICE_MAX = 10, ICE_NEED = 6, ICE_XP = 20;
const nm = (L, k) => (L.find(x => x[0] === k) || [])[1] || "";
export const flavorName = k => nm(FLAVORS, k);

// 💾 picks for one student on one day (this computer only until the finish)
const key = (sid, d) => "ck-ice:" + sid + ":" + d;
export function icePicks(sid, d) { try { const v = JSON.parse(localStorage.getItem(key(sid, d)) || "null"); if (v && typeof v === "object") return Object.assign({ f: [] }, v); } catch (e) {} return { f: [] }; }
export function iceSave(sid, d, p) { try { localStorage.setItem(key(sid, d), JSON.stringify(p)); } catch (e) {} }
// what the student still has to pick: a flavor for each scoop earned, then the topping for each ring closed
export function icePending(p, scoops, rings) {
  if ((p.f || []).length < scoops) return { k: "f", i: p.f.length };
  if (rings >= 1 && !p.s) return { k: "s" };
  if (rings >= 2 && !p.t) return { k: "t" };
  if (rings >= 3 && p.c == null) return { k: "c" };
  if (rings >= 3 && !p.p) return { k: "p" };
  return null;
}
// fill in anything they never picked (at the finish), in the usual order
export function iceFill(p, scoops, rings) {
  const o = Object.assign({ f: [] }, p, { f: (p.f || []).slice(0, ICE_MAX) });
  while (o.f.length < scoops) o.f.push(FLAVORS[o.f.length % FLAVORS.length][0]);
  if (rings >= 1 && !o.s) o.s = "chocolate"; if (rings >= 2 && !o.t) o.t = "sprinkles"; if (rings >= 3 && o.c == null) o.c = true; if (rings >= 3 && !o.p) o.p = "cherry";
  return o;
}
export function icePicker(pend, p) {
  if (!pend) return "";
  const btn = (act, img, label, style) => '<button class="icpick" data-dc="' + act + '"><img src="' + img + '" alt=""' + (style ? ' style="filter:' + style + '"' : "") + "><small>" + label + "</small></button>";
  if (pend.k === "f") return '<div class="icpicker"><b>\u{1F368} Pick scoop #' + (pend.i + 1) + "!</b><div class=\"icgrid\">" + FLAVORS.map(([k, n]) => btn("ice:f:" + k, IA + "s-" + k + ".webp", n)).join("") + "</div></div>";
  if (pend.k === "s") return '<div class="icpicker"><b>\u{1F36B} Ring closed! Pick a sauce:</b><div class="icgrid g2">' + SAUCES.map(([k, n, f, flt]) => btn("ice:s:" + k, IA + f + ".webp", n, flt)).join("") + "</div></div>";
  if (pend.k === "t") return '<div class="icpicker"><b>✨ Ring closed! Pick a topping to scatter:</b><div class="icgrid g3">' + SCATTER.map(([k, n, f]) => btn("ice:t:" + k, IA + f + ".webp", n)).join("") + "</div></div>";
  if (pend.k === "c") return '<div class="icpicker"><b>\u{1F451} Last ring! Whipped cream on top?</b><div class="icgrid g2">' + btn("ice:c:1", IA + "t-cream.webp", "Yes please!") + btn("ice:c:0", IA + "p-cherry.webp", "No cream") + "</div></div>";
  if (pend.k === "p") return '<div class="icpicker"><b>\u{1F352} Pick the top piece!</b><div class="icgrid g2">' + TOPS.map(([k, n]) => btn("ice:p:" + k, IA + "p-" + k + ".webp", n)).join("") + "</div></div>";
  return "";
}

/* 🍨 the tower, drawn in "units" (a scoop is 100 wide) and scaled to fit its box (fitH px tall, fitW px wide).
   Bottom to top: cone · scoops · sauce · (top piece behind the cream · cream · scattered pieces) or (scattered pieces · top piece). */
const SC_H = 87, STEP = 55.7, CONE_W = 72, CONE_H = 118, FIRST = 100;
const rnd = seed => { let s = seed % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const TOP_W = { cherry: 31, wafer: 24, star: 30, strawberry: 28 }, TOP_AR = { cherry: 290 / 200, wafer: 430 / 200, star: 191 / 200, strawberry: 257 / 200 };
export function iceTower(p, scoops, opt) {
  opt = opt || {};
  const n = Math.max(0, Math.min(ICE_MAX, scoops)), f = p.f || [];
  const topTop = n ? FIRST + (n - 1) * STEP + SC_H : CONE_H;
  const creamW = 66, creamH = 55.6, creamB = topTop - 0.30 * SC_H;
  const tw = TOP_W[p.p] || 30, th = tw * (TOP_AR[p.p] || 1);
  let H = topTop + 4; if (p.c && n) H = Math.max(H, creamB + creamH + (p.p ? th * 0.7 : 0)); else if (p.p && n) H = Math.max(H, topTop + th * 0.7);
  const W = 120, s = Math.min((opt.fitH || 300) / H, (opt.fitW || 160) / W, opt.max || 9);
  const u = v => (v * s).toFixed(1) + "px";
  const img = (src, x, b, w, cls, extra) => '<img class="' + (cls || "") + '" src="' + src + '" alt="" style="left:' + u(x) + ";bottom:" + u(b) + ";width:" + u(w) + ";" + (extra || "") + '" draggable="false">';
  let h = img(IA + "cone.webp", (W - CONE_W) / 2, 0, CONE_W, "iccone");
  for (let i = 0; i < n; i++) {
    const fl = f[i];
    h += fl ? img(IA + "s-" + fl + ".webp", (W - 100) / 2, FIRST + i * STEP, 100, "icscoop" + (opt.drop === i ? " drop" : ""), "z-index:" + (2 + i))
      : img(IA + "s-vanilla.webp", (W - 100) / 2, FIRST + i * STEP, 100, "icscoop ghost", "z-index:" + (2 + i)) + '<span class="icq" style="left:' + u(W / 2) + ";bottom:" + u(FIRST + i * STEP + 34) + ';z-index:' + (3 + i) + '">?</span>';
  }
  const z = 20;
  if (n && p.s) { const S = SAUCES.find(x => x[0] === p.s) || SAUCES[0]; h += img(IA + S[2] + ".webp", (W - 98) / 2, topTop - 50, 98, "icsauce", "z-index:" + z + (S[3] ? ";filter:" + S[3] : "")); }
  // ✨ Dec 3 (Ms. Ariana): spread the pieces out evenly (no clumps): a sunflower pattern over the dome, nudged a little, with a minimum gap
  const scat = (cx, cy, rx, ry, cnt, seed) => { if (!p.t) return ""; const r = rnd(seed), out = [], pts = [];
    const sz = p.t === "sprinkles" ? 8 : p.t === "gummy" ? 8.5 : 8, gap = p.t === "sprinkles" ? 7 : 10.5;
    for (let i = 0; i < cnt * 3 && pts.length < cnt; i++) {
      const a = i * 2.39996 + r() * 0.5, d = Math.sqrt((i + 0.5) / (cnt * 1.15)) * (0.92 + r() * 0.08);
      const x = cx + Math.cos(a) * d * rx, y = cy + Math.sin(a) * d * ry;
      if (d > 1 || pts.some(q => Math.hypot(q[0] - x, (q[1] - y) * 1.4) < gap)) continue; pts.push([x, y]); }
    pts.sort((a, b) => b[1] - a[1]).forEach(([x, y]) => { const rot = Math.round(r() * 360), hue = Math.round(r() * 360);
      if (p.t === "sprinkles") out.push(img(IA + "sp-" + (1 + Math.floor(r() * 6)) + ".webp", x - sz / 2, y - 2, sz, "icbit", "z-index:" + (z + 4) + ";transform:rotate(" + rot + "deg)"));
      else if (p.t === "gummy") out.push(img(IA + "t-gummy1.webp", x - sz / 2, y - sz * 0.6, sz, "icbit", "z-index:" + (z + 4) + ";transform:rotate(" + (rot % 40 - 20) + "deg);filter:hue-rotate(" + [0, 22, 45, 95][Math.floor(r() * 4)] + "deg) saturate(1.2) brightness(1.12) drop-shadow(0 1px 1px rgba(0,0,0,.25))"));
      else out.push(img(IA + "t-marsh1.webp", x - sz / 2, y - sz / 2, sz, "icbit", "z-index:" + (z + 4) + ";transform:rotate(" + (rot % 50 - 25) + "deg);filter:" + ["none", "sepia(.4) hue-rotate(290deg) saturate(2.4)", "sepia(.4) hue-rotate(160deg) saturate(2.2)", "sepia(.5) hue-rotate(10deg) saturate(2.6) brightness(1.05)"][Math.floor(r() * 4)] + " drop-shadow(0 1px 1px rgba(0,0,0,.2))"));
    }); return out.join(""); };
  if (n && p.c) {
    if (p.p) h += img(IA + "p-" + p.p + ".webp", (W - tw) / 2 + (p.p === "wafer" ? 3 : -1), creamB + creamH * 0.70, tw, "ictop", "z-index:" + (z + 1) + (p.p === "wafer" ? ";transform:rotate(14deg);transform-origin:50% 100%" : ""));
    h += img(IA + "t-cream.webp", (W - creamW) / 2, creamB, creamW, "iccream", "z-index:" + (z + 2));
    h += scat(W / 2, creamB + creamH * 0.36, 30, creamH * 0.30, p.t === "sprinkles" ? 14 : 7, 7);
  } else if (n) {
    h += scat(W / 2, topTop - 20, 40, 16, p.t === "sprinkles" ? 18 : 9, 11);
    if (p.p) h += img(IA + "p-" + p.p + ".webp", (W - tw) / 2 - 1, topTop - th * 0.30, tw, "ictop", "z-index:" + (z + 5) + (p.p === "wafer" ? ";transform:rotate(14deg);transform-origin:50% 100%" : ""));
  }
  return '<div class="ictower' + (opt.cls ? " " + opt.cls : "") + '" style="width:' + u(W) + ";height:" + u(H) + '">' + h + "</div>";
}
