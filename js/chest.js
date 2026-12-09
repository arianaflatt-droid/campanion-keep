/* ---------- 🎁 Themed reward chest (Dec 3, Ms. Ariana) ----------
   A cute chest-opening moment for rewards: a big themed chest bounces in ("Tap to open!"), shakes, pops open with light
   and sparkles, and each reward flies out of it onto the board one at a time. Made to be reused by every Daily Challenge
   and by any event after this one: build it with chestHTML({...}); the click on the chest is handled here.
   Themes (art in assets/chest/<theme>.webp and <theme>-open.webp; until the art is in, a Keep chest stands in):
     duck (racing), neb (space), baby (ocean), plus any new key with its own fallback pictures. */
export const CHEST_ART = {
  duck: ["assets/morning/mq-chest.webp", "assets/morning/mq-chest-open.webp"],
  neb: ["assets/planet/dome/dome-chest.webp", "assets/planet/dome/dome-chest-open.webp"],
  baby: ["assets/kingdom/quest-chest-closed.webp", "assets/kingdom/quest-chest-open.webp"],
  ice: ["assets/morning/mq-chest.webp", "assets/morning/mq-chest-open.webp"],
  vol: ["assets/chest/volcano.webp", "assets/chest/volcano-open.webp"],
  snow: ["assets/chest/snow.webp", "assets/chest/snow-open.webp"],
  garden: ["assets/chest/garden.webp", "assets/chest/garden-open.webp"],
  balloon: ["assets/chest/balloon.webp", "assets/chest/balloon-open.webp"],
  mountain: ["assets/chest/mountain.webp", "assets/chest/mountain-open.webp"],
  bean: ["assets/chest/beanstalk.webp", "assets/chest/beanstalk-open.webp"],
  rocket: ["assets/chest/rocket.webp", "assets/chest/rocket-open.webp"],
  pizza: ["assets/chest/pizza.webp", "assets/chest/pizza-open.webp"],
  bot: ["assets/chest/bot.webp", "assets/chest/bot-open.webp"],
  dragon: ["assets/chest/dragon.webp", "assets/chest/dragon-open.webp"],
  potion: ["assets/chest/potion.webp", "assets/chest/potion-open.webp"],
  cookie: ["assets/chest/cookie.webp", "assets/chest/cookie-open.webp"],
  castle: ["assets/chest/castle.webp", "assets/chest/castle-open.webp"],
  sand: ["assets/chest/sand.webp", "assets/chest/sand-open.webp"],
  star: ["assets/chest/star.webp", "assets/chest/star-open.webp"],
  puzzle: ["assets/chest/puzzle.webp", "assets/chest/puzzle-open.webp"],
  claw: ["assets/chest/claw.webp", "assets/chest/claw-open.webp"],
  comeback: ["assets/chest/special.webp", "assets/chest/special-open.webp"], balance: ["assets/chest/special.webp", "assets/chest/special-open.webp"],
  lightup: ["assets/chest/special.webp", "assets/chest/special-open.webp"], champion: ["assets/chest/special.webp", "assets/chest/special-open.webp"],
  squishy: ["assets/chest/squishy.webp", "assets/chest/squishy-open.webp"],
  fish: ["assets/chest/fish.webp", "assets/chest/fish-open.webp"],
  ghost: ["assets/chest/ghost.webp", "assets/chest/ghost-open.webp"],
  whack: ["assets/chest/whack.webp", "assets/chest/whack-open.webp"],
  dig: ["assets/chest/dig.webp", "assets/chest/dig-open.webp"]
};
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const pic = (src, fb, cl) => '<img class="' + cl + '" src="' + src + '" alt="" onerror="this.onerror=null;this.src=\'' + fb + '\'">';
/* o = { theme, tag, title, sub, items: [{ img, b, sm, cl }], button: html for the button under the rewards } */
export function chestHTML(o) {
  const th = o.theme || "duck", fb = CHEST_ART[th] || CHEST_ART.duck, A = "assets/chest/" + th;
  const items = (o.items || []).map((it, i) => '<div class="chitem' + (it.cl ? " " + it.cl : "") + '" style="--i:' + i + ";--n:" + (o.items.length) + '"><img src="' + it.img + '" alt="" onerror="this.style.visibility=\'hidden\'"><b>' + it.b + "</b><small>" + (it.sm || "") + "</small></div>").join("");
  return '<div class="chestwrap ch-' + esc(th) + '">' +
    '<div class="chtop"><span class="fxtag">' + esc(o.tag || "") + '</span><h1>' + (o.title || "") + "</h1><p>" + (o.sub || "") + "</p></div>" +
    '<button class="chbox" data-chest="open" aria-label="Open the chest"><i class="chglow"></i><i class="chrays"></i>' +
      pic(A + ".webp", fb[0], "chc") + pic(A + "-open.webp", fb[1], "cho") +
      '<span class="chspark">' + Array.from({ length: 12 }, (_, i) => '<i style="--a:' + (i * 30) + 'deg"></i>').join("") + "</span></button>" +
    '<p class="chhint">\u{1F449} Tap the chest to open it!</p>' +
    '<div class="chitems">' + items + "</div>" + '<div class="chbtn" style="--n:' + (o.items || []).length + '">' + (o.button || "") + "</div></div>";
}
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest('[data-chest="open"]'); if (!b) return;
  const w = b.closest(".chestwrap"); if (!w || w.classList.contains("shaking") || w.classList.contains("opened")) return;
  w.classList.add("shaking");
  setTimeout(() => { w.classList.remove("shaking"); w.classList.add("opened"); w.dispatchEvent(new CustomEvent("chest-open", { bubbles: true })); }, 900);
});
