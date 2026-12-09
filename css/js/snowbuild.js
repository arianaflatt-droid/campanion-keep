/* ---------- ⛄ Snowman Build (Daily Challenge #6, Dec 3, Ms. Ariana) ----------
   No racer: every student builds their own snowman. XP rolls the snowballs bigger, one at a time:
     bottom ball 0–40 XP · middle ball 40–80 XP (its twig arms and coal buttons pop on when it's done) · head 80–120 XP.
   Each ring lets them pick a piece (in this order, so nothing hides anything):
     ring 1 = a HAT (top hat, earmuffs or a pom-pom beanie in a color) · ring 2 = a SCARF color · ring 3 = the FACE (carrot nose + coal smile).
   The pieces sit on the top ball they have so far, so a ring closed early still shows right away.
   The picks stay on this computer (localStorage) during the day and are saved once, with the finish (dc.sn). Art: assets/snowbuild/. */
const SA = "assets/snowbuild/";
export const SN_HATS = [["tophat", "Top Hat", "h-tophat"], ["earmuffs", "Earmuffs", "h-earmuffs"], ["red", "Red Beanie", "h-beanie-red"], ["blue", "Blue Beanie", "h-beanie-blue"], ["purple", "Purple Beanie", "h-beanie-purple"], ["green", "Green Beanie", "h-beanie-green"]];
export const SN_SCARVES = [["red", "Red"], ["blue", "Blue"], ["green", "Green"], ["purple", "Purple"], ["pink", "Pink"], ["yellow", "Yellow"]];
const nm = (L, k) => (L.find(x => x[0] === k) || [])[1] || "";
export const snHatName = k => nm(SN_HATS, k), snScarfName = k => nm(SN_SCARVES, k);
const key = (sid, d) => "ck-snow:" + sid + ":" + d;
export function snPicks(sid, d) { try { const v = JSON.parse(localStorage.getItem(key(sid, d)) || "null"); if (v && typeof v === "object") return v; } catch (e) {} return {}; }
export function snSave(sid, d, p) { try { localStorage.setItem(key(sid, d), JSON.stringify(p)); } catch (e) {} }
export function snPending(p, rings) {
  if (rings >= 1 && !p.h) return "h";
  if (rings >= 2 && !p.s) return "s";
  if (rings >= 3 && !p.f) return "f";
  return "";
}
export function snFill(p, rings) {
  const o = Object.assign({}, p);
  if (rings >= 1 && !o.h) o.h = "tophat"; if (rings >= 2 && !o.s) o.s = "red"; if (rings >= 3) o.f = 1;
  return o;
}
export function snPicker(pend) {
  if (!pend) return "";
  const btn = (act, img, label) => '<button class="icpick" data-dc="' + act + '"><img src="' + img + '" alt=""><small>' + label + "</small></button>";
  if (pend === "h") return '<div class="icpicker snpicker"><b>\u{1F3A9} Ring closed! Pick a hat:</b><div class="icgrid g3">' + SN_HATS.map(([k, n, f]) => btn("sn:h:" + k, SA + f + ".webp", n)).join("") + "</div></div>";
  if (pend === "s") return '<div class="icpicker snpicker"><b>\u{1F9E3} Ring closed! Pick a scarf:</b><div class="icgrid g3">' + SN_SCARVES.map(([k, n]) => btn("sn:s:" + k, SA + "scarf-" + k + ".webp", n)).join("") + "</div></div>";
  if (pend === "f") return '<div class="icpicker snpicker"><b>\u{1F955} Last ring! Give your snowman a face:</b><div class="icgrid g2 one">' + btn("sn:f:1", SA + "face.webp", "Put on the face!") + "</div></div>";
  return "";
}
// how big each ball is (0–1) for this much XP: 40 XP per ball
export const snBalls = xp => [0, 1, 2].map(i => Math.max(0, Math.min(1, (xp - i * 40) / 40)));

/* ⛄ the snowman, drawn in "units" and scaled to fit its box (fitH px tall, fitW px wide).
   o = { fitH, fitW, cls, roll: index of the ball that's still rolling (it wiggles) } */
const D = [100, 76, 58], AR = 587 / 600, W = 140;
export function snowView(p, xp, o) {
  o = o || {};
  const f = snBalls(xp), balls = [];
  let y = 0;
  for (let i = 0; i < 3; i++) { if (f[i] <= 0) break; const d = D[i] * (0.32 + 0.68 * f[i]), h = d * AR; balls.push({ i, d, h, b: y, f: f[i] }); y += h * 0.80; }
  const top = balls[balls.length - 1], mid = balls[1], full = k => balls[k] && balls[k].f >= 1;
  // the hat sets the height
  let H = top ? top.b + top.h : 20;
  const hat = p.h && top ? (p.h === "tophat" ? { f: "h-tophat", w: 0.80, ar: 476 / 600, b: 0.80 } : p.h === "earmuffs" ? { f: "h-earmuffs", w: 1.10, ar: 403 / 600, b: 0.30 } : { f: "h-beanie-" + p.h, w: 0.90, ar: 593 / 600, b: 0.56 }) : null;
  if (hat) H = Math.max(H, top.b + top.h * hat.b + top.d * hat.w * hat.ar);
  H += 4;
  const s = Math.min((o.fitH || 300) / H, (o.fitW || 160) / W, o.max || 9), u = v => (v * s).toFixed(1) + "px";
  const img = (src, x, b, w, cls, z, extra) => '<img class="' + (cls || "") + '" src="' + src + '" alt="" style="left:' + u(x) + ";bottom:" + u(b) + ";width:" + u(w) + ";z-index:" + z + ";" + (extra || "") + '" draggable="false">';
  let h = "";
  if (full(1)) h += img(SA + "arms.webp", (W - mid.d * 2.05) / 2, mid.b + mid.h * 0.30, mid.d * 2.05, "snarms", 2);   // twigs go behind the middle ball
  balls.forEach(B => { h += img(SA + "ball.webp", (W - B.d) / 2, B.b, B.d, "snball" + (o.roll && B.f < 1 ? " rolling" : "") + (B.f >= 1 ? " done" : ""), 3 + 2 * B.i); });
  if (full(1)) { const bh = mid.h * 0.62, bw = bh * 387 / 1361; h += img(SA + "buttons.webp", (W - bw) / 2, mid.b + mid.h * 0.14, bw, "snbtns", 8); }
  if (p.s && balls.length >= 2) { const below = balls[balls.length - 2], sw = Math.max(top.d * 0.88, below.d * 0.58), sh = sw * 620 / 600; const sx = (W - sw) / 2, sb = top.b + top.h * 0.10 - sh * 0.80;
    // 🧣 Dec 3 (Ms. Ariana): the back of the scarf ring goes BEHIND the head, only the front of it (and the tail) in front
    h += img(SA + "scarf-" + p.s + ".webp", sx, sb, sw, "snscarf back", 2 * balls.length) + img(SA + "scarf-" + p.s + "-front.webp", sx, sb, sw, "snscarf", 10); }   // the knot sits right at the neck
  if (p.f && top) { const fw = top.d * 0.62; h += img(SA + "face.webp", (W - fw) / 2 + top.d * 0.03, top.b + top.h * 0.24, fw, "snface", 11); }
  if (hat) h += img(SA + hat.f + ".webp", (W - top.d * hat.w) / 2, top.b + top.h * hat.b, top.d * hat.w, "snhat", 12);
  if (!balls.length) h += '<span class="snstart" style="left:' + u(W / 2) + ";bottom:" + u(2) + '">⛄</span>';
  return '<div class="snview' + (o.cls ? " " + o.cls : "") + '" style="width:' + u(W) + ";height:" + u(H) + '">' + h + "</div>";
}
