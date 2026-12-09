/* ---------- 🎈 Hot Air Balloon (Daily Challenge #8, Dec 3, Ms. Ariana) ----------
   No racer: every student fills their own balloon. First they PICK its colors (6 stripe sets; the finish waits for the pick).
   XP fills it with hot air: it grows from flat to round (120 XP = full). Each ring drops one of the 3 sandbags.
   Tap the balloon to blast the burner (just for fun). At 120 XP + 3 rings it lifts off into the clouds.
   The pick stays on this computer (localStorage) during the day and is saved once, with the finish (dc.hb). Art: assets/balloon/. */
const BA = "assets/balloon/";
export const HB_COLORS = [["redyellow", "Red & Yellow"], ["bluewhite", "Blue & White"], ["pinkpurple", "Pink & Purple"], ["greenyellow", "Green & Yellow"], ["orangeteal", "Orange & Teal"], ["rainbow", "Rainbow"]];
export const hbColorName = k => (HB_COLORS.find(x => x[0] === k) || [])[1] || "";
const key = (sid, d) => "ck-balloon:" + sid + ":" + d;
export function hbPick(sid, d) { try { return JSON.parse(localStorage.getItem(key(sid, d)) || "{}") || {}; } catch (e) { return {}; } }
export function hbSave(sid, d, p) { try { localStorage.setItem(key(sid, d), JSON.stringify(p)); } catch (e) {} }
export function hbPicker() {
  return '<div class="icpicker hbpicker"><b>\u{1F388} Pick your balloon’s colors!</b><div class="icgrid g3">' +
    HB_COLORS.map(([k, n]) => '<button class="icpick" data-dc="hb:' + k + '"><img src="' + BA + "envc-" + k + '.webp" alt=""><small>' + n + "</small></button>").join("") + "</div></div>";
}
/* 🎈 the balloon, drawn in "units" and scaled to fit its box.
   o = { fitH, fitW, cls, drop: index of the sandbag that's falling right now, lift: 0–1 how high it has floated, flame: burner blast } */
const W = 160, BW = 56, BH = BW * 371 / 300, EW = 119, EH = EW * 379 / 420, GAP = -1.5, BAG_W = 14, BAG_H = BAG_W * 263 / 120;
export function balloonView(p, xp, rings, o) {
  o = o || {};
  const f = Math.max(0, Math.min(1, xp / 120)), sx = 1, sy = 0.30 + 0.70 * f, lift = Math.max(0, Math.min(1, o.lift || 0));
  const H = 18 + BH + GAP + EH + 4 + (o.room || 0);
  const s = Math.min((o.fitH || 300) / H, (o.fitW || 160) / W, o.max || 9), u = v => (v * s).toFixed(1) + "px";
  const img = (src, x, b, w, cls, z, extra) => '<img class="' + (cls || "") + '" src="' + src + '" alt="" style="left:' + u(x) + ";bottom:" + u(b) + ";width:" + u(w) + ";z-index:" + z + ";" + (extra || "") + '" draggable="false">';
  const cx = W / 2, by = 18;
  let h = "";
  // 🪢 Dec 3 (Ms. Ariana): the basket's own ropes go straight up into the balloon's gold ring (the ring sits right on top of them)
  const ringY = by + BH + GAP;
  h += img(BA + "envc-" + (p.c || "redyellow") + ".webp", cx - EW / 2, ringY, EW, "hbenv" + (f >= 1 ? " full" : ""), 6, "transform:scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ");transform-origin:50% 100%");
  h += img(BA + "flame.webp", cx - 10, by + BH * 0.86, 20, "hbflame" + (o.flame ? " on" : ""), 7);
  h += img(BA + "basket.webp", cx - BW / 2, by, BW, "hbbasket", 4);
  [[-BW / 2 - 4, BH * 0.30], [BW / 2 - BAG_W + 4, BH * 0.30], [-BAG_W / 2, -BAG_H * 0.55]].forEach(([dx, dy], i) => {
    if (i < rings && o.drop !== i) return;   // dropped
    h += img(BA + "sandbag.webp", cx + dx, by + dy, BAG_W, "hbbag" + (o.drop === i ? " falling" : ""), i === 2 ? 3 : 5);
  });
  return '<div class="hbview' + (o.cls ? " " + o.cls : "") + '" style="width:' + u(W) + ";height:" + u(H) + ";--lift:" + (lift * (o.liftPx || 0)).toFixed(1) + 'px">' + h + "</div>";
}
