/* ---------- 🎊 Art confetti (Nov 29) ----------
   The Keep's own confetti pictures (ribbons, gems, stars, coins, twinkles) instead of plain colored squares.
   burst: pieces fly out from the middle first, then the rest keep drifting down, spinning and swaying. Page-only. */
const A = "assets/ui/ck/";
const PICS = ["conf-1", "conf-2", "conf-3", "conf-4", "conf-5", "conf-6", "twinkle", "lv-star", "conf-1", "conf-2", "conf-5", "conf-6"];
const r = (a, b) => a + Math.random() * (b - a);
export function artConfetti(n, burst) {
  let h = "";
  for (let i = 0; i < n; i++) {
    const p = PICS[i % PICS.length], small = p === "lv-star" ? 0.7 : p === "twinkle" ? 0.8 : 1, w = (r(22, 40) * small).toFixed(0);
    if (burst && i < n * 0.35) {   // the pop: out from the middle
      const ang = r(0, Math.PI * 2), d = r(28, 55);
      h += '<img class="acf burst" src="' + A + p + '.webp" alt="" style="width:' + w + "px;--bx:" + (Math.cos(ang) * d).toFixed(1) + "vw;--by:" + (Math.sin(ang) * d * 0.8 - 10).toFixed(1) + "vh;--rot:" + r(-540, 540).toFixed(0) + "deg;animation-delay:" + r(0, 0.15).toFixed(2) + 's">';
    } else {
      h += '<img class="acf fall" src="' + A + p + '.webp" alt="" style="left:' + r(0, 100).toFixed(1) + "%;width:" + w + "px;--sw:" + r(-60, 60).toFixed(0) + "px;--rot:" + r(-720, 720).toFixed(0) + "deg;animation-duration:" + r(4.5, 8).toFixed(2) + "s;animation-delay:-" + r(0, 8).toFixed(2) + 's">';
    }
  }
  return h;
}
