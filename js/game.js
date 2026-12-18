import { PARTY_SPOT } from "./party-spot.js?v=20261214x";
import { CREATURE_EYES, CREATURE_SPOTS } from "./salon-fit.js?v=20261214x";
import { CREATURE_LAYOUT, CREATURE_FIT_ID, CREATURE_NECK_ID } from "./creature-fit.js?v=20261214x";
import { formOf, sparkleImg, azNow, azToday, dayXPs, MAX_LEVEL, BOSS2, BOSS2_LIST } from "./collect.js?v=20261218a";
import { heldWeapon } from "./quest.js?v=20261214x";
import { SNACKS as CAFE_SNACKS, snackKept } from "./cafe-data.js?v=20261214x";
import { orbitImgOf } from "./shop-data.js?v=20261214x";
// Shared rules + drawing for the teacher console and the student page.
// The code version. Bump it with every update (it matches the ?v= tags). The teacher console saves it on the class;
// any page still running older code (a tab left open all day) reloads itself so everyone plays with the same rules.
export const APP_V = "20261119b";
export function checkVersion(cls, isTeacher, save) {
  const live = (cls && cls.appVersion) || "";
  if (isTeacher && APP_V > live && save) save(APP_V);
  if (live > APP_V) {
    let tried = ""; try { tried = sessionStorage.getItem("ck-reload") || ""; } catch (e) {}
    if (tried !== live) { try { sessionStorage.setItem("ck-reload", live); } catch (e) {} location.reload(); return true; }
  }
  return false;
}

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
export const SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri"];
export const MAX_HP = 120, HALF_HP = 60;
export const BANNER_TEXT = 'Keep Your Companion at Full Health Today and Earn <b>80 Comfort Points</b>!' +
  '<span class="rings">\u{1F48E} Get to <b>600 XP</b> This Week and Open the <b>Treasure Vault</b>! \u{1F95A}</span>';
export const BANNER = '<div class="hero"><h2>' + BANNER_TEXT + "</h2></div>";
export const HAUNT_BANNER = '<div class="hero haunt"><p class="haunt-tag">\u{1F383} Haunt-O-Ween Mode \u{1F47B}</p><h2>' + BANNER_TEXT +
  '</h2><p class="haunt-sub">Every XP is a piece of candy! Your companion eats the first 120 each day to power its attack \u2014 the rest fills your pumpkin basket.</p></div>';
export const GOBBLE_BANNER = '<div class="hero haunt gobble"><p class="haunt-tag">\u{1F983} Gobble-Palooza \u{1F33D}</p><h2>' + BANNER_TEXT +
  '</h2><p class="haunt-sub">Every XP is a piece of corn! Your companion eats the first 120 each day to power its attack \u2014 the rest fills your cornucopia.</p></div>';
export const JINGLE_BANNER = '<div class="hero haunt jingle"><p class="haunt-tag">\u{1F384} Jingle Jam \u{1F381}</p><h2>' + BANNER_TEXT +
  '</h2><p class="haunt-sub">Every XP is a present! Your companion eats the first 120 each day to power its attack \u2014 the rest piles up under your tree.</p></div>';
// The Weekly Door goal: 600 XP on a normal week; the teacher can set a different number for this week only (short weeks).
export const WEEK_DOOR_XP = 600;
export const weekKey = cls => (cls && cls.weekStart) || dateOfDay(0);
/* 🗓️ Dec 14 (Ms. Ariana): a day off on the break calendar (cls.offDays) lowers the week's XP goal by 120 by itself: 600 → 480 for one day off.
   Every school day is still 120 XP with 25 in each ring. A goal she types in for the week still wins. Starts with the week of Dec 14 (older weeks keep what they had). */
export const AUTO_GOAL_FROM = "2026-12-14";
export function autoWeekGoal(cls, wk) { if (!wk || wk < AUTO_GOAL_FROM) return WEEK_DOOR_XP; const off = (cls && cls.offDays) || {}, t = new Date(wk + "T12:00:00"); let n = 0;
  for (let i = 0; i < 5; i++) { const d = new Date(t); d.setDate(t.getDate() + i); const iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (off[iso]) n++; }
  return Math.max(120, WEEK_DOOR_XP - 120 * n); }
export function weekGoal(cls) { const o = cls && cls.weekGoal; return o && o.week === weekKey(cls) && Number(o.xp) > 0 ? Number(o.xp) : autoWeekGoal(cls, weekKey(cls)); }
export const FROST_BANNER = '<div class="hero haunt frost"><p class="haunt-tag">\u2744\uFE0F Frostbite Festival \u26C4</p><h2>' + BANNER_TEXT +
  '</h2><p class="haunt-sub">Every 120 XP day packs a snowball for the Snowlotl \u2014 every XP over 120 is a snowflake for your snow globe!</p></div>';
export const HEART_BANNER = '<div class="hero haunt heart"><p class="haunt-tag">\u{1F498} Sweetheart Showdown \u{1F36C}</p><h2>' + BANNER_TEXT +
  '</h2><p class="haunt-sub">Every XP is a candy heart! Your companion eats the first 120 each day to power its attack \u2014 the rest fills your candy jar.</p></div>';
export const SPRING_BANNER = '<div class="hero haunt spring"><p class="haunt-tag">\u{1F95A} Hoppalotl\u2019s Egg Hunt \u{1F430}</p><h2>' + BANNER_TEXT +
  '</h2><p class="haunt-sub">Hoppalotl hid the class\u2019s eggs! Every 120 XP day earns an attack \u2014 every XP over 120 is a painted egg for your Easter basket.</p></div>';
export const LUCKY_BANNER = '<div class="hero haunt lucky"><p class="haunt-tag">\u{1F340} Lucky Leprechaun Hunt \u{1F308}</p><h2>' + BANNER_TEXT +
  '</h2><p class="haunt-sub">Lepre-quack stole the class gold! Every 120 XP day earns an attack \u2014 every XP over 120 is a gold coin for your pot of gold.</p></div>';
// Ms. Ariana's announcement (cls.news = { on, title, text, pic }), shown under the top banner on every student's page.
// The picture lives in its own doc (news/pic) so the class doc stays small.
export function newsHTML(cls, pic) {
  const n = cls && cls.news; if (!n || !n.on || !(n.title || n.text || pic)) return "";
  return '<div class="card newscard">' + (n.pic && pic ? '<img class="newspic" src="' + esc(pic) + '" alt="">' : "") + '<div class="newstxt">' +
    (n.title ? "<h2>" + esc(n.title) + "</h2>" : "") + (n.text ? "<p>" + esc(n.text).replace(/\n/g, "<br>") + "</p>" : "") + "</div></div>";
}
export function bannerFor(cls, goal) {   // goal: a student's own weekly goal (Nov 7), shown on their own page
  const b = isSpring(cls) ? SPRING_BANNER : isLucky(cls) ? LUCKY_BANNER : isHeart(cls) ? HEART_BANNER : isFrost(cls) ? FROST_BANNER : isJingle(cls) ? JINGLE_BANNER : isGobble(cls) ? GOBBLE_BANNER : isHaunt(cls) ? HAUNT_BANNER : BANNER;
  // (The "defeat the boss again" prize line was taken off the banner on Oct 25, at Ms. Ariana's request.)
  return b.replace("<b>600 XP</b> This Week", "<b>" + (goal || weekGoal(cls)).toLocaleString() + " XP</b> This Week");
}

/* ---------- Haunt-O-Ween Mode ----------
   All normal rules still apply. On top of that, every XP a student earns this week is one piece of candy.
   The basket looks full at CANDY_FULL candy. */
export const CANDY_FULL = 120;
export function isHaunt(cls) { return !!(cls && cls.haunt) && !(cls && cls.gobble) && !(cls && cls.jingle) && !(cls && cls.frost) && !(cls && cls.heart) && !(cls && cls.lucky) && !(cls && cls.spring); }
/* ---------- Gobble-Palooza ----------
   Works exactly like Haunt-O-Ween, with corn instead of candy, the Turducken instead of the Ghost-olotl,
   the Pie Wheel and the Gobble-Palooza shop. It uses the same save fields (candyBank, candySpent, spins, ...),
   so only one of the two modes is ever on. Turning it on starts everyone's corn at 0.
   It turns itself on Nov 1 and off after Nov 30 (when the teacher console is opened). */
export const GOBBLE_FROM = "2026-11-01", GOBBLE_TO = "2026-11-30";
export function isGobble(cls) { return !!(cls && cls.gobble) && !(cls && cls.jingle) && !(cls && cls.frost) && !(cls && cls.heart) && !(cls && cls.lucky) && !(cls && cls.spring); }
/* ---------- Jingle Jam ----------
   The same again for December: presents under a mini tree, the Grinch-a-Duck, the Present Wheel and the Jingle Shop.
   It turns itself on Dec 1 and off after Dec 31 (when the teacher console is opened). */
export const JINGLE_FROM = "2026-12-01", JINGLE_TO = "2026-12-31";
export function isJingle(cls) { return !!(cls && cls.jingle) && !(cls && cls.frost) && !(cls && cls.heart) && !(cls && cls.lucky) && !(cls && cls.spring); }
/* ---------- Frostbite Festival ----------
   January, switched on by hand. The same engine again: snowflakes in a snow globe, the Abominable Snowlotl, the Blizzard
   Wheel and the Snow Shop. Each 120 XP day packs a snowball (an attack); 120 snowflakes pack an extra one. Instead of
   Ms. Ariana's bucket, every student who misses 120 adds a 50 HP snow block to the Snowlotl's wall, and the class has
   to break the wall before it can hurt the Snowlotl again. */
export function isFrost(cls) { return !!(cls && cls.frost) && !(cls && cls.heart) && !(cls && cls.lucky) && !(cls && cls.spring); }
/* ---------- Sweetheart Showdown ----------
   February, switched on by hand. Works like Haunt-O-Ween: candy hearts in a candy jar, the Heartbreaker-otl, the Sweetheart
   Spinner and the Sweet Shop. Every student who misses 120 adds 50 hearts to Ms. Ariana's candy jar, and she spends them to
   heal the Heartbreaker-otl. A Chocolate Strawberry doubles the next attack. */
export function isHeart(cls) { return !!(cls && cls.heart) && !(cls && cls.lucky) && !(cls && cls.spring); }
/* ---------- 🍀 Lucky Leprechaun Hunt (Nov 4 build) ----------
   March, switched on by hand. The same engine again: gold coins in a pot of gold, Lepre-quack (a leprechaun duck who
   stole the class gold), the Rainbow Wheel and the Lucky Shop. Every student who misses 120 adds 50 coins to Ms. Ariana's
   Pot of Gold, and she spends them to heal Lepre-quack. A bowl of Lucky Charms doubles the next attack. */
export function isLucky(cls) { return !!(cls && cls.lucky) && !(cls && cls.spring); }
/* ---------- 🥚 Hoppalotl's Egg Hunt (April, Dec 18 build) ----------
   April, switched on by hand. The same engine again: painted eggs in an Easter basket, Hoppalotl (a sneaky axolotl bunny who
   hid the class's eggs), the Egg Hunt Wheel and the Bunny Shop. Every student who misses 120 adds 50 painted eggs to
   Ms. Ariana's Egg Basket, and she spends them EITHER to heal Hoppalotl OR to build an 🥚 Egg Shield (1 egg = 1 shield point,
   max 1,500, one shield at a time). Attacks crack the shield first. A Chocolate Bunny doubles the next attack. */
export function isSpring(cls) { return !!(cls && cls.spring); }
// A candy-style event (Haunt-O-Ween, Gobble-Palooza or Jingle Jam) is on: baskets, shop, wheel, bucket and the Battle Area.
export function eventMode(cls) { return isHaunt(cls) || isGobble(cls) || isJingle(cls) || isFrost(cls) || isHeart(cls) || isLucky(cls) || isSpring(cls); }
export function battleOn(cls) { return eventMode(cls); }
// Candy keeps stacking week after week (candyBank) until the teacher turns Haunt-O-Ween Mode off.
export function candyOf(st) {
  return (Number(st.candyBank) || 0) + weekCandy(st) + (Number(st.candyBonus) || 0) + (Number(st.stolen) || 0);
}
// Each day the companion eats the first EAT_PER_DAY candy to power up its attack. Only the extra reaches the basket.
export const EAT_PER_DAY = 120;
export function dayXP(st, d) {
  const xp = arr5(st.xp, null), lunch = arr5(st.lunchXp, null);
  return Number(xp[d] != null ? xp[d] : lunch[d] != null ? lunch[d] : 0) || 0;
}
export function dayCandy(st, d) { return Math.max(0, Math.round(dayXP(st, d) - EAT_PER_DAY)); }
export function dayEaten(st, d) { return Math.min(EAT_PER_DAY, Math.max(0, Math.round(dayXP(st, d)))); }
export function weekCandy(st) {
  let n = 0;
  for (let d = 0; d < 5; d++) n += dayCandy(st, d);
  // ⚡ Subject Boost: the boosted subjects' extra XP becomes extra candy (Mon–Fri, like the rest of the week's candy)
  if (boostOn(BOOST_CLS)) for (let d = 0; d < 5; d++) n += boostExtra(st, BOOST_CLS, plusDays(weekKey(BOOST_CLS), d));
  return n;
}
// Nov 2: the event candy from THIS week's days before `iso` (they belong to the event before). Used to start a new event at 0.
export function weekCandyBefore(st, iso) {
  const mon = weekKey(BOOST_CLS); let n = 0;
  for (let d = 0; d < 5; d++) { const date = plusDays(mon, d); if (date >= iso) continue; n += dayCandy(st, d); if (boostOn(BOOST_CLS)) n += boostExtra(st, BOOST_CLS, date); }
  return n;
}
// Candy slots inside the basket opening (% of the basket picture), filled bottom row first.
const CANDY_SLOTS = [
  [22, 41], [36, 42], [50, 42], [64, 42], [78, 41],
  [27, 35], [40, 35], [53, 35], [66, 35], [76, 34],
  [33, 28], [46, 28], [59, 28], [70, 29],
  [43, 21], [57, 21]
];
const CANDY_KINDS = ["\u{1F36C}", "\u{1F36D}", "\u{1F36B}", "\u{1F36C}", "\u{1F36D}"];
// Corn slots in the cornucopia's opening (% of the picture), filled from the bottom of the mouth outward.
const CORN_SLOTS = [
  [62, 74], [74, 76], [85, 70], [56, 64], [68, 64], [80, 60], [90, 56], [60, 52],
  [72, 50], [84, 46], [66, 40], [78, 36], [52, 78], [92, 80], [45, 70], [88, 88]
];
export function basketHTML(candy, cls) {
  if (SEASON.key === "gobble") return cornucopiaHTML(candy, cls);
  if (SEASON.key === "jingle") return treeHTML(candy, cls);
  if (SEASON.key === "frost") return globeHTML(candy, cls);
  if (SEASON.key === "heart") return jarHTML(candy, cls);
  if (SEASON.key === "lucky") return potHTML(candy, cls);
  if (SEASON.key === "spring") return eggBasketHTML(candy, cls);
  const f = Math.min(1, candy / CANDY_FULL);
  const shown = candy > 0 ? Math.max(1, Math.round(f * CANDY_SLOTS.length)) : 0;
  let c = "";
  for (let i = 0; i < shown; i++) {
    const [x, y] = CANDY_SLOTS[i];
    c += '<span class="candy" style="left:' + x + "%;top:" + y + "%;transform:translate(-50%,-50%) rotate(" + ((i * 37) % 50 - 25) + 'deg);">' + CANDY_KINDS[i % CANDY_KINDS.length] + "</span>";
  }
  return '<div class="basket' + (cls ? " " + cls : "") + (f >= 1 ? " full" : "") + '" title="' + candy.toLocaleString() + ' pieces of candy">' +
    '<span class="candycount">\u{1F36C} ' + candy.toLocaleString() + "</span>" +
    '<span class="bk"><img src="assets/pumpkin-back.png" alt="">' + c + '<img src="assets/pumpkin-front.png" alt=""></span></div>';
}

// Present spots around the mini tree (% of the tree picture), filled from the pot outward and upward.
const PRESENT_SLOTS = [
  [22, 92], [78, 92], [10, 90], [90, 90], [30, 84], [70, 84], [16, 80], [84, 80],
  [26, 72], [74, 72], [12, 70], [88, 70], [34, 62], [66, 62], [22, 58], [78, 58]
];
const PRESENT_KINDS = ["\u{1F381}", "\u{1F381}", "\u{1F36C}", "\u{1F381}", "\u2B50"];
export function treeHTML(n, cls) {
  const f = Math.min(1, n / CANDY_FULL);
  const shown = n > 0 ? Math.max(1, Math.round(f * PRESENT_SLOTS.length)) : 0;
  let c = "";
  for (let i = 0; i < shown; i++) {
    const [x, y] = PRESENT_SLOTS[i];
    c += '<span class="candy" style="left:' + x + "%;top:" + y + "%;transform:translate(-50%,-50%) rotate(" + ((i * 29) % 30 - 15) + 'deg);">' + PRESENT_KINDS[i % PRESENT_KINDS.length] + "</span>";
  }
  return '<div class="basket tree' + (cls ? " " + cls : "") + (f >= 1 ? " full" : "") + '" title="' + n.toLocaleString() + ' presents">' +
    '<span class="candycount">\u{1F381} ' + n.toLocaleString() + "</span>" +
    '<span class="bk"><img src="assets/jingle/mini-tree.webp" alt="">' + c + "</span></div>";
}

// Snowflakes swirling inside the snow globe (% of the globe picture), filled from the bottom of the glass upward.
const FLAKE_SLOTS = [
  [30, 62], [50, 64], [70, 62], [38, 54], [62, 54], [24, 48], [50, 48], [76, 48],
  [34, 40], [66, 40], [44, 32], [56, 32], [28, 30], [72, 30], [50, 22], [40, 18]
];
export function globeHTML(n, cls) {
  const f = Math.min(1, n / CANDY_FULL);
  const shown = n > 0 ? Math.max(1, Math.round(f * FLAKE_SLOTS.length)) : 0;
  let c = "";
  for (let i = 0; i < shown; i++) {
    const [x, y] = FLAKE_SLOTS[i];
    c += '<span class="candy flake" style="left:' + x + "%;top:" + y + "%;animation-delay:" + (-(i * 0.7)).toFixed(1) + 's;">\u2744\uFE0F</span>';
  }
  return '<div class="basket globe' + (cls ? " " + cls : "") + (f >= 1 ? " full" : "") + '" title="' + n.toLocaleString() + ' snowflakes">' +
    '<span class="candycount">\u2744\uFE0F ' + n.toLocaleString() + "</span>" +
    '<span class="bk"><img src="assets/frost/snow-globe.webp" alt="">' + c + "</span></div>";
}
// Candy hearts inside the candy jar (% of the jar picture), filled from the bottom of the glass upward.
const HEART_SLOTS = [
  [30, 78], [42, 80], [54, 80], [66, 78], [24, 70], [36, 71], [48, 72], [60, 71], [72, 70],
  [30, 62], [42, 63], [54, 63], [66, 62], [36, 54], [50, 55], [62, 54]
];
const HEART_KINDS = ["\u{1F497}", "\u{1F49C}", "\u{1F49B}", "\u{1F49A}", "\u{1F496}", "\u{1F499}"];
export const JAR_IMG = "assets/heart/candy-jar.webp";
export function jarHTML(n, cls) {
  const f = Math.min(1, n / CANDY_FULL);
  const shown = n > 0 ? Math.max(1, Math.round(f * HEART_SLOTS.length)) : 0;
  let c = "";
  for (let i = 0; i < shown; i++) {
    const [x, y] = HEART_SLOTS[i];
    c += '<span class="candy" style="left:' + x + "%;top:" + y + "%;transform:translate(-50%,-50%) rotate(" + ((i * 41) % 50 - 25) + 'deg);">' + HEART_KINDS[i % HEART_KINDS.length] + "</span>";
  }
  return '<div class="basket jar' + (cls ? " " + cls : "") + (f >= 1 ? " full" : "") + '" title="' + n.toLocaleString() + ' candy hearts">' +
    '<span class="candycount">\u{1F36C} ' + n.toLocaleString() + "</span>" +
    '<span class="bk"><img src="' + JAR_IMG + '" alt="">' + c + "</span></div>";
}
// 🍀 Gold coins piled on the pot of gold (% of the pot picture), filled from the rim upward.
const COIN_SLOTS = [
  [26, 26], [38, 24], [50, 23], [62, 24], [74, 26], [32, 19], [44, 17], [56, 17], [68, 19],
  [38, 12], [50, 11], [62, 12], [26, 31], [74, 31], [44, 6], [56, 6]
];
export const POT_IMG = "assets/lucky/pot-of-gold.webp";
export function potHTML(n, cls) {
  const f = Math.min(1, n / CANDY_FULL);
  const shown = n > 0 ? Math.max(1, Math.round(f * COIN_SLOTS.length)) : 0;
  let c = "";
  for (let i = 0; i < shown; i++) {
    const [x, y] = COIN_SLOTS[i];
    c += '<span class="candy" style="left:' + x + "%;top:" + y + "%;transform:translate(-50%,-50%) rotate(" + ((i * 41) % 50 - 25) + 'deg);">' + (i % 5 === 4 ? "\u{1F340}" : "\u{1FA99}") + "</span>";
  }
  return '<div class="basket potgold' + (cls ? " " + cls : "") + (f >= 1 ? " full" : "") + '" title="' + n.toLocaleString() + ' gold coins">' +
    '<span class="candycount">\u{1FA99} ' + n.toLocaleString() + "</span>" +
    '<span class="bk"><img src="' + POT_IMG + '" alt="">' + c + "</span></div>";
}
// 🥚 Painted eggs piled in the Easter basket (% of the basket picture), filled from the bottom of the basket upward.
const PEGG_SLOTS = [
  [36, 56], [50, 57], [64, 56], [30, 50], [43, 50], [57, 50], [70, 50], [37, 44],
  [50, 44], [63, 44], [44, 38], [56, 38], [28, 58], [72, 58], [50, 32], [40, 33]
];
export const EGG_BASKET_IMG = "assets/spring/basket-spring.webp", PEGG_IMG = "assets/spring/paintedegg.webp";
export function eggBasketHTML(n, cls) {
  const f = Math.min(1, n / CANDY_FULL);
  const shown = n > 0 ? Math.max(1, Math.round(f * PEGG_SLOTS.length)) : 0;
  let c = "";
  for (let i = 0; i < shown; i++) {
    const [x, y] = PEGG_SLOTS[i];
    c += '<img class="pegg" src="' + PEGG_IMG + '" alt="" style="left:' + x + "%;top:" + y + "%;transform:translate(-50%,-50%) rotate(" + ((i * 41) % 50 - 25) + 'deg);filter:hue-rotate(' + ((i * 67) % 360) + 'deg);">';
  }
  return '<div class="basket eggbasket' + (cls ? " " + cls : "") + (f >= 1 ? " full" : "") + '" title="' + n.toLocaleString() + ' painted eggs">' +
    '<span class="candycount">\u{1F95A} ' + n.toLocaleString() + "</span>" +
    '<span class="bk"><img src="' + EGG_BASKET_IMG + '" alt="">' + c + "</span></div>";
}
export function cornucopiaHTML(corn, cls) {
  const f = Math.min(1, corn / CANDY_FULL);
  const shown = corn > 0 ? Math.max(1, Math.round(f * CORN_SLOTS.length)) : 0;
  let c = "";
  for (let i = 0; i < shown; i++) {
    const [x, y] = CORN_SLOTS[i];
    c += '<span class="candy" style="left:' + x + "%;top:" + y + "%;transform:translate(-50%,-50%) rotate(" + ((i * 53) % 80 - 40) + 'deg);">' + ["\u{1F33D}", "\u{1F33D}", "\u{1F34E}", "\u{1F33D}", "\u{1F342}"][i % 5] + "</span>";
  }
  return '<div class="basket corn' + (cls ? " " + cls : "") + (f >= 1 ? " full" : "") + '" title="' + corn.toLocaleString() + ' pieces of corn">' +
    '<span class="candycount">\u{1F33D} ' + corn.toLocaleString() + "</span>" +
    '<span class="bk"><img src="assets/gobble/cornucopia.webp" alt="">' + c + "</span></div>";
}

// fit: where gear sits on each companion, in em of the companion's size (Chromebook/Google emoji).
//   hat  = [x, y, size, tilt]  bottom-centre of a hat/cap/crown sits on this point
//   eyes = [x, y, size, tilt]  centre of the sunglasses
//   snack = [x, y]             snack pack beside the pet
export const ROSTER = [
  { id: "otter",   name: "River Otter",      glyph: "\u{1F9A6}", fit: { hat: [0.3, 0.3, 0.3, -20], cap: [0.3, 0.33, 0.32, -20], eyes: [0.36, 0.37, 0.32, -25], snack: [1.08, 0.82] } },
  { id: "raccoon", name: "Raccoon",          glyph: "\u{1F99D}", fit: { hat: [0.8, 0.2, 0.38, 8], cap: [0.8, 0.24, 0.4, 8], eyes: [0.85, 0.35, 0.32, -8], snack: [1.14, 0.88] } },
  { id: "fox",     name: "Red Fox",          glyph: "\u{1F98A}", fit: { hat: [0.84, 0.21, 0.36, 8], cap: [0.84, 0.25, 0.38, 8], eyes: [0.853, 0.393, 0.36, -23], snack: [1.14, 0.88] } },
  { id: "sloth",   name: "Sloth",            glyph: "\u{1F9A5}", fit: { hat: [0.47, 0.31, 0.34, -10], cap: [0.49, 0.33, 0.36, -10], eyes: [0.48, 0.51, 0.34, -30], snack: [0.98, 0.88] } },
  { id: "badger",  name: "Honey Badger",     glyph: "\u{1F9A1}", fit: { hat: [0.84, 0.21, 0.36, 12], cap: [0.84, 0.25, 0.38, 12], eyes: [0.94, 0.37, 0.3, -10], snack: [1.16, 0.88] } },
  { id: "octopus", name: "Octopus",          glyph: "\u{1F419}", fit: { hat: [0.635, 0.1, 0.5, 0], cap: [0.635, 0.16, 0.5, 0], eyes: [0.665, 0.29, 0.36, 0], snack: [1.12, 0.86] } },
  { id: "dragon",  name: "Dragon Hatchling", glyph: "\u{1F409}", fit: { hat: [0.745, 0.19, 0.38, 4], cap: [0.745, 0.23, 0.4, 4], eyes: [0.775, 0.325, 0.3, 6], snack: [1.12, 0.88] } },
  { id: "unicorn", name: "Unicorn Foal",     glyph: "\u{1F984}", fit: { hat: [0.8, 0.2, 0.32, 10], cap: [0.8, 0.23, 0.34, 10], eyes: [0.92, 0.345, 0.26, -4], snack: [1.02, 0.84] } },
  { id: "griffin", name: "Griffin Cub",      glyph: "\u{1F985}", fit: { hat: [0.5, 0.21, 0.36, -6], cap: [0.5, 0.25, 0.38, -6], eyes: [0.44, 0.33, 0.34, -10], snack: [1.12, 0.88] } },
  { id: "sprite",  name: "Pixel Sprite",     glyph: "\u{1F47E}", fit: { hat: [0.625, 0.35, 0.46, 0], cap: [0.625, 0.38, 0.48, 0], eyes: [0.625, 0.52, 0.56, 0], snack: [1.14, 0.86] } },
  { id: "pixie",   name: "Pixie",            glyph: "\u{1F9DA}", fit: { hat: [0.7, 0.19, 0.34, 6], cap: [0.72, 0.22, 0.36, 6], eyes: [0.8, 0.385, 0.3, 0], snack: [1.02, 0.82] } },
  { id: "golem",   name: "Stone Golem",      glyph: "\u{1F5FF}", fit: { hat: [0.64, 0.2, 0.36, 4], cap: [0.64, 0.23, 0.38, 4], eyes: [0.66, 0.37, 0.34, 4], snack: [1.14, 0.88] } }
];

export const ITEMS = [
  { id: "cap",    name: "Ball Cap",    glyph: "\u{1F9E2}", streak: 1 },
  { id: "shades", name: "Cool Shades", glyph: "\u{1F576}️", streak: 2 },
  { id: "snack",  name: "Snack Pack",  glyph: "\u{1F36A}", streak: 3 },
  { id: "hat",    name: "Cozy Hat",    glyph: "\u{1F3A9}", streak: 4 },
  { id: "crown",  name: "Crown",       glyph: "\u{1F451}", streak: 5 },
  // Unlocked for good once the class defeats the Ghost-olotl for the first time.
  { id: "witch",  name: "Witch Hat",   glyph: "\u{1F9D9}", streak: 5, ghost: true, img: "assets/gear/witch-hat.png" },
  // A snack-pack choice (sits where the Snack Pack goes). Also unlocked by defeating the Ghost-olotl.
  // Unlocked for good once the class defeats the Turducken for the first time (or bought in the Gobble-Palooza shop).
  { id: "pilgrim", name: "Pilgrim Hat", glyph: "\u{1F3A9}", streak: 5, turkey: true, img: "assets/gear/pilgrim-hat.webp" },
  // A snack-pack choice unlocked by defeating the Turducken.
  { id: "piesnack", name: "Pumpkin Pie", glyph: "\u{1F967}", streak: 3, turkey: true, slot: "snack", img: "assets/gear/pumpkin-pie.webp" },
  // Unlocked for good once the class defeats the Grinch-a-Duck for the first time (or bought in the Jingle Shop).
  { id: "antlers", name: "Reindeer Antlers", glyph: "\u{1F98C}", streak: 5, jingle: true, img: "assets/gear/reindeer-antlers.webp" },
  // A snack-pack choice unlocked by defeating the Grinch-a-Duck.
  { id: "cocoasnack", name: "Hot Cocoa", glyph: "\u2615", streak: 3, jingle: true, slot: "snack", img: "assets/gear/hot-cocoa.webp" },
  { id: "brewsnack", name: "Witch\u2019s Brew", glyph: "\u{1F9EA}", streak: 3, ghost: true, slot: "snack", img: "assets/gear/witchs-brew.webp" },
  // Only in December and January (Arizona time): a 5-day streak hat.
  { id: "xmashat", name: "Aurora\u2019s Christmas Hat", glyph: "\u{1F385}", streak: 5, months: [12, 1], img: "assets/gear/aurora-christmas-hat.webp" },
  // A 5-day streak hat, any time of year.
  { id: "hat67", name: "67 Wizard Hat", glyph: "\u{1F9D9}", streak: 5, img: "assets/gear/wizard-67-hat.webp" },
  // A 2-day streak hat, wear it any day.
  { id: "tacohat", name: "Taco Tuesday Hat", glyph: "\u{1F32E}", streak: 2, img: "assets/gear/taco-hat.webp" },
  // Unlocked for good once the class defeats the Abominable Snowlotl for the first time (or bought in the Snow Shop).
  { id: "earmuffs", name: "Cozy Earmuffs", glyph: "\u{1F3A7}", streak: 5, frost: true, img: "assets/gear/earmuffs.webp" },
  // A snack-pack choice unlocked by defeating the Abominable Snowlotl.
  { id: "conesnack", name: "Snow Cone", glyph: "\u{1F367}", streak: 3, frost: true, slot: "snack", img: "assets/gear/snow-cone.webp" },
  // Unlocked for good once the class defeats the Heartbreaker-otl for the first time (or bought in the Sweet Shop).
  { id: "cupidcrown", name: "Cupid Crown", glyph: "\u{1F451}", streak: 5, heart: true, img: "assets/gear/cupid-crown.webp" },
  // A snack-pack choice unlocked by defeating the Heartbreaker-otl.
  { id: "strawsnack", name: "Chocolate Strawberry", glyph: "\u{1F353}", streak: 3, heart: true, slot: "snack", img: "assets/gear/choc-strawberry.webp" },
  // Unlocked for good once the class defeats Lepre-quack for the first time (or bought in the Lucky Shop).
  { id: "luckyhat", name: "Leprechaun Hat", glyph: "\u{1F3A9}", streak: 5, lucky: true, img: "assets/lucky/lucky-hat.webp" },
  // A snack-pack choice unlocked by defeating Lepre-quack.
  { id: "charmsnack", name: "Lucky Charms", glyph: "\u{1F963}", streak: 3, lucky: true, slot: "snack", img: "assets/lucky/lucky-charms.webp" },
  // 🥚 Unlocked for good once the class defeats Hoppalotl for the first time (or bought in the Bunny Shop).
  { id: "bunnyears", name: "Bunny Ears", glyph: "\u{1F430}", streak: 5, spring: true, img: "assets/spring/bunny-ears.webp" },
  // A snack-pack choice unlocked by defeating Hoppalotl.
  { id: "chocsnack", name: "Chocolate Bunny", glyph: "\u{1F36B}", streak: 3, spring: true, slot: "snack", img: "assets/spring/choc-bunny.webp" },
  { id: "cape",   name: "Phoenix Feather",   glyph: "\u{1F525}", img: "assets/ui/phoenix-feather.webp", revive: true }
];
// ☕ Space Café snacks (Nov 7): a snack a student has KEPT (cooked at 3 stars 3 times) is a 3-day streak snack-spot choice
CAFE_SNACKS.forEach(s => ITEMS.push({ id: "cf-" + s.k, name: s.name, glyph: "\u{1F369}", streak: 3, slot: "snack", cafe: s.k, img: s.img.replace(".webp", "-360.webp") }));
// To use a picture instead of an emoji, drop a transparent PNG in assets/gear/ and set img, e.g. img: "assets/gear/cap.png"
ITEMS.forEach(it => { if (!("img" in it)) it.img = null; });
export const GEAR = ITEMS.filter(it => it.streak);
// Bonding meter (bond.js): bond.n = how many days the student pet their companion. 5 hearts = 1 friendship level (max 5, one new trick per level).
export const BOND_HEARTS = 5;
export const bondLevel = st => Math.min(5, Math.floor((((st && st.bond) || {}).n || 0) / BOND_HEARTS));
export const bondHearts = st => (((st && st.bond) || {}).n || 0) % BOND_HEARTS;
// Companions and gear are drawn from pictures of the Google (Chromebook) emoji, so hats and shades line up the
// same way on every computer. Each picture has 0.3em of padding around the emoji box (see .emo in style.css).
export const emojiImg = key => '<img class="emo" src="assets/emoji/' + key + '.webp" alt="">';
export function itemArt(it, cls) {
  return it.img ? '<img class="' + (cls || "") + '" src="' + it.img + '" alt="">' : emojiImg("gear-" + it.id);
}
export const SIDEKICKS = { axolotl: "Axolotl", duck: "Duck", ghost: "Ghost-olotl", turkey: "Turducken", grinch: "Grinch-a-Duck", yeti: "Snowlotl", heartotl: "Heartbreaker-otl", ghostsp: "Sparkle Ghost-olotl",
  turkeysp: "Sparkle Turducken", grinchsp: "Sparkle Grinch-a-Duck", yetisp: "Sparkle Snowlotl", heartsp: "Sparkle Heartbreaker-otl", lepre: "Lepre-quack", leprsp: "Sparkle Lepre-quack", hopp: "Hoppalotl", hoppsp: "Sparkle Hoppalotl", nebble: "My Nebble", flame: "My Streak Flame" };
/* 🐾🔥 Dec 18 (Ms. Ariana): the student's own Nebble and streak flame can be the lunch sidekick. Their pictures depend on the student,
   so pets.js and streakpass.js fill these in: SIDE_RESOLVE[kind](st) = { src, style } (or null = fall back to the axolotl). */
export const SIDE_RESOLVE = {};
// The Ghost-olotl reward: set once the class defeats the first Ghost-olotl. Stays after Haunt-O-Ween ends.
export function ghostUnlocked(cls) { return !!(cls && cls.ghostDefeated); }
export function ghost2Unlocked(cls) { return !!(cls && cls.ghost2Done); }   // the 2nd Ghost-olotl was beaten and its rewards given
// 2nd boss wins (collect.js BOSS2): the entry for the event that's on now, and the prize on its banner
export function boss2Of(cls) { const k = isSpring(cls) ? "spring" : isLucky(cls) ? "lucky" : isHeart(cls) ? "heart" : isFrost(cls) ? "frost" : isJingle(cls) ? "jingle" : isGobble(cls) ? "gobble" : isHaunt(cls) ? "haunt" : null; return k ? Object.assign({ key: k }, BOSS2[k]) : null; }
export function boss2Prize(cls, B) { const t = ((cls && cls.prize2) || {})[B.key]; return t && String(t).trim() ? String(t).trim() : B.prize; }
export { BOSS2, BOSS2_LIST };
// The Turducken reward: set once the class defeats the first Turducken. Stays after Gobble-Palooza ends.
export function turkeyUnlocked(cls) { return !!(cls && cls.turkeyDefeated); }
// The Grinch-a-Duck reward: set once the class defeats the first Grinch-a-Duck. Stays after Jingle Jam ends.
// 🎄 Dec 2 (Ms. Ariana): during the Showdown, the Antlers, Hot Cocoa and Grinch-a-Duck sidekick need BOTH the class goal
// (cls.grinchDefeated) AND the student beating their own Grinch-a-Duck. The student page tells us who is signed in.
let GME = null; export const setGrinchMe = st => { GME = st || null; };
export const grinchMineDone = (cls, st) => { st = st || GME; const id = cls && cls.gshow && cls.gshow.id; return !id || !st || !!(st.gs && st.gs.id === id && st.gs.beat); };
// 🎁 Dec 3 (Ms. Ariana): the Present Meter's presents ARE these three: 25% = Reindeer Antlers, 50% = Hot Cocoa, 75% = the Grinch-a-Duck
// sidekick (the console saves when the class reaches each one: cls.gshow.msAt[25|50|75]). Still only for students who beat their OWN.
export const GS_MS_ITEM = { antlers: 25, cocoasnack: 50, grinch: 75 };
export function grinchUnlocked(cls, id) {
  const m = GS_MS_ITEM[id], g = cls && cls.gshow;
  if (m && g && g.on && g.id) return !!(((g.msAt || {})[m]) || cls.grinchDefeated) && grinchMineDone(cls);
  return !!(cls && cls.grinchDefeated) && grinchMineDone(cls);
}
// The Snowlotl reward: set once the class defeats the first Abominable Snowlotl. Stays after Frostbite Festival ends.
export function yetiUnlocked(cls) { return !!(cls && cls.yetiDefeated); }
// The Heartbreaker-otl reward: set once the class defeats the first Heartbreaker-otl. Stays after Sweetheart Showdown ends.
export function heartUnlocked(cls) { return !!(cls && cls.heartDefeated); }
// The Lepre-quack reward: set once the class defeats the first Lepre-quack. Stays after the Lucky Leprechaun Hunt ends.
export function luckyUnlocked(cls) { return !!(cls && cls.luckyDefeated); }
// The Hoppalotl reward: set once the class defeats the first Hoppalotl. Stays after Hoppalotl's Egg Hunt ends.
export function springUnlocked(cls) { return !!(cls && cls.springDefeated); }
// Is this gear's boss unlock done (true for normal gear)?
// Gear with months (Aurora's Christmas Hat) only shows up and unlocks in those months (Arizona time).
const AZ_MONTH = new Intl.DateTimeFormat("en-US", { timeZone: "America/Phoenix", month: "numeric" });
export function azMonth(date) { return Number(AZ_MONTH.format(date || new Date())); }
export function gearInSeason(g, date) { return !g.months || g.months.includes(azMonth(date)); }
export function bossGearOk(g, cls) { return gearInSeason(g) && (!g.ghost || ghostUnlocked(cls)) && (!g.turkey || turkeyUnlocked(cls)) && (!g.jingle || grinchUnlocked(cls, g.id)) && (!g.frost || yetiUnlocked(cls)) && (!g.heart || heartUnlocked(cls)) && (!g.lucky || luckyUnlocked(cls)) && (!g.spring || springUnlocked(cls)); }

export function byId(list, id) { return list.find(x => x.id === id) || null; }
export function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
export function five(v) { return [v, v, v, v, v]; }
export function arr5(a, fill) { const out = []; for (let i = 0; i < 5; i++) out.push(a && a[i] != null ? a[i] : fill); return out; }
export function recordedDays(cls) { return arr5(cls && cls.recorded, false).map(Boolean); }
export function goalXP(cls) { return (cls && Number(cls.goal)) || 120; }

// Did the student reach the goal on day d? An excused day still counts as a hit when they reached the goal anyway
// (so it keeps their streak going); an excused day below the goal is just skipped (no penalty).
export function hitOn(st, d, cls) {
  const v = arr5(st && st.status, "")[d];
  if (v === "c") return true;
  if (v !== "e") return false;
  const g = goalXP(cls), xp = Number(arr5(st.xp, null)[d]) || 0, lx = Number(arr5(st.lunchXp, null)[d]) || 0;
  return xp >= g || lx >= g || !!arr5(st.early, false)[d];
}

/* ---------- survival engine ----------
   Hit 120 = full health. Miss = half health. Two misses in a row = disappears.
   Excused / not-yet-counted days are skipped. A Phoenix Feather brings it back on the next 120 day.
   Gear unlocks from the best run of 120 days this week and stays unlocked. */
// The streak of goal days going into this week (from the XP history, before this Monday).
// Excused days under the goal are skipped; days with no upload are skipped.
// After "Start a new week" (often done on the weekend) the cut-off is the Monday that new week starts,
// so last week's days still count toward the streak.
export function weekCut(cls) { return cls && cls.weekStart && cls.weekStart > dateOfDay(0) ? cls.weekStart : dateOfDay(0); }
export function carryRun(st, cls) {
  // A streak saved when the week was cleared (or set by the teacher) for this week wins if it's longer.
  const mon = weekCut(cls), saved = st && st.streakWeek === mon ? Number(st.streakCarry) || 0 : 0;
  return Math.max(saved, histRun(st, cls, mon));
}
function histRun(st, cls, mon) {
  const goal = goalXP(cls), h = (st && st.xpHist) || {};
  let run = 0;
  Object.keys(h).filter(d => d < mon).sort().forEach(date => {
    const x = h[date] || {}, v = Number(x.d != null ? x.d : x.l) || 0;
    if (x.e && v < goal) return;
    if (x.d == null && x.l == null && !x.lh && !x.h) return;   // nothing uploaded that day
    run = v >= goal || x.lh || x.h ? run + 1 : 0;   // h = the teacher marked the day as hit by hand
  });
  return run;
}
export function simulate(st, cls) {
  const status = arr5(st.status, "");
  // 🆕 Nov 18: a new student's first week counts as excused right away (the console also saves it), so their companion never starts out sick
  if (st && st.joined) { const mon = dateOfDay(0), sun = new Date(mon + "T12:00:00Z"); sun.setUTCDate(sun.getUTCDate() + 6);
    if (st.joined >= mon && st.joined <= sun.toISOString().slice(0, 10)) for (let d = 0; d < 5; d++) if (!status[d] && !hitOn(st, d, cls)) status[d] = "e"; }
  const items = st.items || [];
  const rec = recordedDays(cls);
  const capesOwned = items.filter(it => it.id === "cape").length;
  let capesUsed = 0;
  let health = MAX_HP, alive = true, missRun = 0, capeReady = false, capeSaved = false;
  // Streaks carry over from earlier weeks: start this week from the run of goal days that ended last week.
  const carry = carryRun(st, cls);
  let hitRun = carry, bestRun = carry, ovMet = 0, ovCounted = 0, daysCounted = 0;

  for (let d = 0; d < 5; d++) {
    // A day counts once it's recorded (end-of-day upload). A day that isn't recorded yet still counts if the student
    // already hit the goal (e.g. a Lunch Hero today): a hit can't turn into a miss, so the streak shows it right away.
    if (!rec[d] && !hitOn(st, d, cls)) continue;
    daysCounted++;
    const v = status[d], hit = hitOn(st, d, cls);
    if (v === "e" && !hit) continue;   // excused and below the goal: skipped, no penalty
    ovCounted++;
    if (hit) { ovMet++; hitRun++; bestRun = Math.max(bestRun, hitRun); } else hitRun = 0;

    if (!alive) {
      if (hit) {
        if (capesUsed < capesOwned) { capesUsed++; alive = true; health = MAX_HP; missRun = 0; capeSaved = true; capeReady = false; }
        else capeReady = true;
      }
      continue;
    }
    if (hit) { health = MAX_HP; missRun = 0; }
    else {
      missRun++;
      if (missRun >= 2) { alive = false; health = 0; capeReady = false; }
      else health = HALF_HP;
    }
  }
  const unlocked = GEAR.filter(g => g.cafe ? bestRun >= g.streak && snackKept(st, g.cafe) : (bestRun >= g.streak && bossGearOk(g, cls)) || (g.id === "witch" && st.witchHat) || (g.id === "pilgrim" && st.pilgrimHat) || (g.id === "antlers" && st.antlersHat) || (g.id === "earmuffs" && st.earmuffsHat) || (g.id === "cupidcrown" && st.crownHat) || (g.id === "luckyhat" && st.luckyHat) || (g.id === "bunnyears" && st.bunnyHat)).map(g => g.id);
  return {
    health, max: MAX_HP, alive, capeReady, capeSaved, hitRun, bestRun, carry, unlocked,
    atRisk: alive && daysCounted > 0 && missRun === 1,
    ovMet, ovCounted, daysCounted, started: daysCounted > 0
  };
}

// null/undefined = wear newest unlock automatically, "" = nothing, otherwise the chosen item if unlocked
export function wornItem(st, sim) {
  if (st.equipped === "") return null;
  if (st.equipped && sim.unlocked.includes(st.equipped)) return byId(ITEMS, st.equipped);
  const auto = sim.unlocked.filter(id => !String(id).startsWith("cf-"));   // café snacks are only worn when picked
  return auto.length ? byId(ITEMS, auto[auto.length - 1]) : null;
}

export function tier(sim) {
  if (!sim.started) return { key: "waiting", label: "Week not started" };
  if (!sim.alive) return { key: "lost", label: sim.capeReady ? "Disappeared · Phoenix Feather ready" : "Disappeared" };
  if (sim.atRisk) return { key: "critical", label: "Half health" };
  return { key: "thriving", label: "Full health" };
}

// The day the board is "showing": the latest day with any counted or lunch data.
export function boardDay(cls, students, date) {
  const rec = recordedDays(cls);
  let day = -1;
  for (let d = 0; d < 5; d++) {
    if (rec[d] || students.some(s => arr5(s.early, false)[d])) day = d;
  }
  // Once that day is finalized and a later school day has started, show today (so yesterday's
  // lunch sidekicks and power-ups don't hang around until today's first upload).
  const today = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4 }[azNow(date).day];
  const fin = arr5(cls && cls.finalized, false);
  if (today != null && today > day && (day < 0 || fin[day])) day = today;
  return day;
}

// Sidekick only appears on days the student hit 120 by lunch.
export function sidekickToday(st, day) {
  if (day < 0 || !arr5(st.early, false)[day]) return null;
  return ["duck", "ghost", "turkey", "grinch", "yeti", "heartotl", "ghostsp", "turkeysp", "grinchsp", "yetisp", "heartsp", "lepre", "leprsp", "hopp", "hoppsp", "nebble", "flame"].includes(st.sidekick) ? st.sidekick : "axolotl";
}

/* ---------- art ----------
   Sidekick pictures live in assets/. Swap the PNGs to change the art (keep the file names). */
export const SIDEKICK_ART = { axolotl: "assets/axolotl.png", duck: "assets/duck.png", ghost: "assets/ghost-pet.png", turkey: "assets/gobble/turducken-sidekick.webp", grinch: "assets/jingle/grinchaduck-sidekick.webp", yeti: "assets/frost/snowlotl-sidekick.webp", heartotl: "assets/heart/heartbreaker-sidekick.webp", ghostsp: "assets/ghost-pet-sparkle.png",
  turkeysp: "assets/gobble/turkeysp.webp", grinchsp: "assets/jingle/grinchsp.webp", yetisp: "assets/frost/yetisp.webp", heartsp: "assets/heart/heartsp.webp",
  lepre: "assets/lucky/leprequack-happy.webp", leprsp: "assets/lucky/leprequack-sparkle.webp",
  hopp: "assets/spring/hoppalotl-sidekick.webp", hoppsp: "assets/spring/hoppalotl-sparkle.webp" };
export function sidekickSVG(kind, big, st) {
  if (SIDE_RESOLVE[kind]) { let r = null; try { r = st ? SIDE_RESOLVE[kind](st) : null; } catch (e) {}
    if (r && r.src) return '<img class="side ' + kind + (big ? " big" : "") + '" src="' + r.src + '" alt="' + SIDEKICKS[kind] + ' sidekick"' + (r.style ? ' style="' + r.style + '"' : "") + ">"; }
  const k = SIDEKICK_ART[kind] ? kind : "axolotl";
  return '<img class="side ' + k + (big ? " big" : "") + '" src="' + SIDEKICK_ART[k] + '" alt="' + SIDEKICKS[k] + ' sidekick">';
}

// Hats sit on the head (anchored at their bottom-centre); shades centre on the eyes.
const HAT_SCALE = { phat: 1.1, pcrown: 0.95, cap: 1, hat: 1.05, crown: 0.95, witch: 1.25, pilgrim: 1.2, antlers: 1.35, xmashat: 1.0, hat67: 1.3, earmuffs: 1.25, cupidcrown: 1.2, tacohat: 1.2 };
// How far up each hat is lifted from its anchor point (the cap emoji has empty space under its brim, so it sits lower).
const HAT_LIFT = { phat: 90, pcrown: 86, cap: 72, hat: 88, crown: 88, witch: 88, pilgrim: 88, antlers: 70, xmashat: 78, hat67: 76, earmuffs: 45, cupidcrown: 80, tacohat: 80 };
const GLYPH_W = 1.25;   // emoji box is 1.25em wide x 1em tall
const pos = (x, y) => "left:" + (x / GLYPH_W * 100).toFixed(1) + "%;top:" + (y * 100).toFixed(1) + "%;";
export function gearStyle(c, worn) {
  const f = c.fit || {};
  if (worn.id === "shades") {
    const [x, y, sz, r] = f.eyes || [0.6, 0.45, 0.4, 0];
    return pos(x, y) + "font-size:" + sz + "em;transform:translate(-50%,-50%) rotate(" + r + "deg);";
  }
  if (worn.id === "snack" || worn.slot === "snack") {
    const [x, y] = f.snack || [1.1, 0.86];
    return pos(x, y) + "font-size:" + (worn.img ? "0.4em" : "0.34em") + ";transform:translate(-50%,-50%) rotate(-8deg);";
  }
  const [x, y, sz, r] = f[worn.id] || f.hat || [0.6, 0.2, 0.45, 0];
  return pos(x, y) + "font-size:" + (sz * (HAT_SCALE[worn.id] || 1)).toFixed(3) + "em;transform:translate(-50%,-" + (HAT_LIFT[worn.id] || 88) + "%) rotate(" + r + "deg);transform-origin:50% " + (HAT_LIFT[worn.id] || 88) + "%;";
}
/* ---------- Student names ----------
   Names are shown as the first name only. When two students share a first name, their last initial is added ("Maya J.").
   The roster keeps the full name (s.fullName) for matching spreadsheet uploads. "Last, First" is read as "First Last". */
// 🩹 Dec 15: drop broken emoji codes from names in any form ("u{1FA91}", "\\u{1FA91}", "U+1FA91", "\\uD83E", stray { } pieces)
export function cleanName(x) {
  return String(x == null ? "" : x).normalize("NFKC")
    .replace(/\\+/g, " ").replace(/(^|[^a-z])u\+?\{[0-9a-f]{2,6}\}?/gi, "$1 ").replace(/(^|[^a-z])u\+[0-9a-f]{4,6}(?![a-z])/gi, "$1 ").replace(/(^|[^a-z])u(?=[0-9a-f]*\d)[0-9a-f]{4,6}(?![a-z0-9])/gi, "$1 ").replace(/\{[0-9a-f]{2,6}\}/gi, " ").replace(/[{}]/g, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
}
export function firstLast(full) {
  // 🩹 Dec 15 (Ms. Ariana): a name that came in with a broken emoji code ("Emma u{1FA91}") drops the code, so it shows and matches as "Emma"
  const t = cleanName(full);
  if (t.includes(",")) { const i = t.indexOf(","); return (t.slice(i + 1).trim() + " " + t.slice(0, i).trim()).trim(); }
  return t;
}
export function displayNames(students) {
  const parts = students.map(s => { const t = firstLast(s.fullName != null ? s.fullName : s.name).split(" ").filter(Boolean); return { id: s.id, first: t[0] || "", last: t.length > 1 ? t[t.length - 1] : "" }; });
  const cnt = {}; parts.forEach(p => { const k = p.first.toLowerCase(); cnt[k] = (cnt[k] || 0) + 1; });
  const out = {};
  parts.forEach(p => { out[p.id] = cnt[p.first.toLowerCase()] > 1 && p.last ? p.first + " " + p.last[0].toUpperCase() + "." : p.first; });
  return out;
}
// Keeps the full roster name in s.fullName and puts the display name in s.name (local copies only; never saved).
export function applyDisplayNames(students) {
  students.forEach(s => { if (s.fullName == null) s.fullName = s.name || ""; s.fullName = cleanName(s.fullName); });   // 🩹 Dec 15: no broken emoji codes in names
  const m = displayNames(students);
  students.forEach(s => { s.name = m[s.id] || s.fullName; });
  return students;
}

/* A level 5+ creature can be picked as the companion instead (st.petCreature = its family id).
   Limited event Legendaries (Duckarune, Hexaduck, Wisholotl, Thanksolotl...) can be picked at any level. */
export const PET_LEVEL = 5;   // any creature at this level (or higher) can be a companion
// Where gear sits on the event Legendaries (their pictures aren't centred like the companions).
const CREATURE_FIT = {
  "L-26": { hat: [0.855, 0.37, 0.24, 6], cap: [0.855, 0.4, 0.26, 6], eyes: [0.88, 0.49, 0.2, 0], snack: [1.08, 0.9] },     // Duckarune
  "L-27": { hat: [0.79, 0.22, 0.26, 8], cap: [0.8, 0.27, 0.28, 8], eyes: [0.84, 0.345, 0.2, 10], snack: [1.08, 0.9] },     // Hexaduck
  "L-28": { hat: [0.83, 0.49, 0.26, 0], cap: [0.83, 0.52, 0.28, 0], eyes: [0.815, 0.69, 0.22, 0], snack: [1.1, 0.95] },    // Wisholotl
  "L-29": { hat: [0.37, 0.39, 0.24, -4], cap: [0.37, 0.42, 0.26, -4], eyes: [0.345, 0.465, 0.2, -6], snack: [1.1, 0.95] }, // Thanksolotl
  "L-30": { hat: [0.86, 0.36, 0.24, 4], cap: [0.86, 0.39, 0.26, 4], eyes: [0.88, 0.53, 0.22, 0], snack: [1.1, 0.95] },   // Jinglotl
  "S-36": { hat: [0.87, 0.35, 0.24, 10], cap: [0.87, 0.38, 0.26, 10], eyes: [0.9, 0.41, 0.2, 8], snack: [1.1, 0.95] },      // Jett
  "L-31": { hat: [0.62, 0.12, 0.3, 0], cap: [0.62, 0.16, 0.32, 0], eyes: [0.66, 0.3, 0.24, 0], snack: [1.1, 0.95] },        // Cluckledill
  "L-38": { hat: [0.68, 0.1, 0.26, 8], cap: [0.68, 0.13, 0.28, 8], eyes: [0.66, 0.34, 0.22, 0], snack: [1.1, 0.95] },      // Snowmorrow
  "L-39": { hat: [0.6, 0.2, 0.24, 8], cap: [0.6, 0.23, 0.26, 8], eyes: [0.62, 0.3, 0.2, 0], snack: [1.1, 0.95] },        // Amorduck
  "L-63": { hat: [0.62, 0.12, 0.3, 4], cap: [0.62, 0.16, 0.32, 4], eyes: [0.64, 0.33, 0.24, 0], snack: [1.1, 0.95] },        // Lepre-quack
  "L-64": { hat: [0.68, 0.16, 0.26, 8], cap: [0.68, 0.19, 0.28, 8], eyes: [0.7, 0.3, 0.22, 0], snack: [1.1, 0.95] },        // Cloverduck
  "L-65": { hat: [0.82, 0.24, 0.26, 6], cap: [0.82, 0.27, 0.28, 6], eyes: [0.84, 0.4, 0.22, 0], snack: [1.1, 0.95] },       // Prismalotl
  "L-40": { hat: [0.64, 0.24, 0.26, 8], cap: [0.64, 0.27, 0.28, 8], eyes: [0.66, 0.35, 0.22, 0], snack: [1.1, 0.95] },      // Candivora
  "L-37": { hat: [0.86, 0.14, 0.24, 8], cap: [0.86, 0.17, 0.26, 8], eyes: [0.86, 0.26, 0.2, 0], snack: [1.1, 0.95] },      // Midniduck
  "L-36": { hat: [0.72, 0.1, 0.28, 10], cap: [0.72, 0.13, 0.3, 10], eyes: [0.7, 0.3, 0.24, 0], snack: [1.1, 0.95] },      // Gingermischief
  "L-35": { hat: [0.86, 0.22, 0.26, 6], cap: [0.86, 0.25, 0.28, 6], eyes: [0.9, 0.38, 0.22, 0], snack: [1.1, 0.95] },      // Cornucopia
  "L-34": { hat: [0.94, 0.24, 0.26, 8], cap: [0.94, 0.27, 0.28, 8], eyes: [1.0, 0.35, 0.22, 0], snack: [1.1, 0.95] },      // Voidwhisker
  "L-33": { hat: [0.71, 0.2, 0.3, 4], cap: [0.71, 0.24, 0.32, 4], eyes: [0.74, 0.41, 0.26, 0], snack: [1.1, 0.95] },      // Brewraith
  "S-37": { hat: [0.83, 0.2, 0.26, 8], cap: [0.83, 0.24, 0.28, 8], eyes: [0.86, 0.35, 0.2, 6], snack: [1.1, 0.95] }       // Cinnamon
};
// The student's starter creature (picked in the Creature Collector). It's their companion until they pick a
// Legendary or a level 5+ creature; the old basic companions (fox, otter...) are only used before a starter is picked.
export function starterFam(st) {
  const coll = (st && st.coll) || {};
  if (st && st.starter && coll[st.starter]) return st.starter;
  const s0 = ["C-01", "C-02", "C-03"].find(f => coll[f]); if (s0) return s0;
  return Object.keys(coll).sort((a, b) => String(coll[a].at || "").localeCompare(String(coll[b].at || "")))[0] || null;
}
export function creatureCompanion(st, fam) {
  const e = ((st && st.coll) || {})[fam];
  if (!e) return null;
  const c = formOf(fam, e.lvl || 1); if (!c) return null;
  if ((Number(e.lvl) || 1) < PET_LEVEL && !c.event && c.rarity !== "Legendary" && c.rarity !== "Ultra" && fam !== starterFam(st)) return null;   // every Legendary and Ultra (and the starter) can be a companion right away
  const img = e.sparkle ? sparkleImg(c) : c.img, L = CREATURE_LAYOUT[c.id];
  // The picture is sized from its outline so the creature fills the box (wide ones spill out to the sides) and stands on the ground
  const glyph = L ? '<span class="crbox"><img class="crpet crfit" src="' + img + '" alt="" style="left:' + L[0] + "em;top:" + L[1] + "em;width:" + L[2] + "em;height:" + L[2] + 'em"></span>'
    : '<img class="crpet" src="' + img + '" alt="">';
  return { id: "cr:" + fam, fam, formId: c.id, name: c.name, creature: true, sparkle: !!e.sparkle, glyph,
    fit: CREATURE_FIT_ID[c.id] || CREATURE_FIT[fam] || { hat: [0.62, 0.1, 0.42, 0], eyes: [0.64, 0.34, 0.3, 0], snack: [1.1, 0.86] } };
}
/* ---------- Companion level bar ----------
   Every day a student hits the goal (and their companion is still around) fills one of 5 spots on their current
   companion's level bar. A full bar = +1 real level: a creature companion goes up a level in the collection (stronger
   in battles, up to level 100); the starter companion has its own level (starterLvl).
   compStart = the first day that counts (the day this started), compThru = the last day already counted,
   compBar = { fam or "starter": spots filled }. */
export const COMP_DAYS = 5;
export function compKey(st) { const c = companionOf(st); return c && c.creature ? c.fam : "starter"; }
export function compLevel(st) { const k = compKey(st); return k === "starter" ? Math.max(1, Number(st.starterLvl) || 1) : Math.max(1, Number((((st.coll || {})[k]) || {}).lvl) || 1); }
// a starter creature also gets any progress from before (when the bar was on the basic companion, key "starter")
const barOf = (st, k) => (Number(((st && st.compBar) || {})[k]) || 0) + (k !== "starter" && k === starterFam(st) ? Number(((st && st.compBar) || {}).starter) || 0 : 0);
export function compFill(st) { return Math.max(0, Math.min(COMP_DAYS - 1, barOf(st, compKey(st)))); }
// The save changes to make (or null): counts any new goal days onto the current companion's bar.
export function creditCompanion(st, cls, sim) {
  const today = azToday();
  if (!st.compStart) return { compStart: today, compThru: "" };
  const goal = goalXP(cls), thru = st.compThru || "";
  const days = dayXPs(st, cls).filter(d => d.date >= st.compStart && d.date > thru && d.date <= today && d.xp >= goal);
  if (!days.length) return null;
  const k = compKey(st), bar = Object.assign({}, st.compBar || {}), data = { compThru: days[days.length - 1].date };
  if (sim && !sim.alive) return data;   // a companion that disappeared doesn't fill its bar
  let n = barOf(st, k) + days.length, ups = 0;
  if (k !== "starter" && k === starterFam(st)) delete bar.starter;
  while (n >= COMP_DAYS) { n -= COMP_DAYS; ups++; }
  if (ups && k === "starter") data.starterLvl = Math.max(1, Number(st.starterLvl) || 1) + ups;
  else if (ups) {
    const coll = Object.assign({}, st.coll || {}), e = Object.assign({}, coll[k] || {}), lvl = Math.max(1, Number(e.lvl) || 1);
    if (lvl >= MAX_LEVEL) n = COMP_DAYS - 1;   // already level 100: the bar just stays full
    else { e.lvl = Math.min(MAX_LEVEL, lvl + ups); coll[k] = e; data.coll = coll; }
  }
  bar[k] = n; data.compBar = bar; data.compUps = ups;
  return data;
}
export function petCreatures(st) { return Object.keys((st && st.coll) || {}).map(f => creatureCompanion(st, f)).filter(Boolean); }
export function companionOf(st) {
  if (st && st.petCreature) { const c = creatureCompanion(st, st.petCreature); if (c) return c; }
  const sf = starterFam(st); if (sf) { const c = creatureCompanion(st, sf); if (c) return c; }   // the starter creature replaces the basic companion
  return byId(ROSTER, st && st.companionId);
}
// The badge a student pinned (top-right corner of their tile on The Keep). Badge art is assets/badges/<id>.webp.
export function pinnedBadgeHTML(st, cls) {
  const id = st && st.pinnedBadge;
  if (!id || !(st.badges || {})[id]) return "";
  return '<img class="pinbadge' + (cls ? " " + cls : "") + '" src="assets/badges/' + esc(id) + '.webp" alt="" title="Pinned badge" onerror="this.remove()">';
}
// Potion Brewing Teams: the companion glows the color of today's potion.
export function potionFx(st) { const t = azToday(), d = ((st && st.potionDays) || {})[t], f = (d && d.fx) || (((st && st.soloBrew) || {}).fx || {})[t]; return f ? " pfx pfx-" + String(f).replace(/[^a-z]/g, "") : ""; }
export function petHTML(c, worn, held) {
  return '<span class="petwrap"><span class="tglyph">' + (c.creature ? c.glyph : emojiImg("pet-" + c.id)) + "</span>" +
    (worn ? '<span class="gear" style="' + gearStyle(c, worn) + '">' + itemArt(worn, "gimg") + "</span>" : "") +
    (held ? '<span class="held held-' + held.n + '"><img src="' + held.img + '" alt="' + esc(held.name) + '"></span>' : "") + "</span>";
}

/* 🎉 Paper party hats + the VIP day look (from the 120 XP VIP Party favor, js/party.js).
   A hat is drawn from one white hat picture, colored and patterned by a number (seed). */
const HAT_COLORS = [["#FF5DA2", "#FFD23F"], ["#3EC1F3", "#FFFFFF"], ["#8E5CF7", "#FFD23F"], ["#2ED47A", "#FFF3B0"], ["#FF8A3D", "#FFFFFF"],
  ["#F44366", "#7FDBFF"], ["#FFD23F", "#FF5DA2"], ["#1E90FF", "#FFD23F"], ["#B07CFF", "#7CF5C8"], ["#FF6B6B", "#FFE66D"], ["#00C2A8", "#FF9EDB"], ["#5B6CFF", "#B9F3FF"]];
const HAT_PATTERNS = [
  (a, b) => a,
  (a, b) => "repeating-linear-gradient(90deg," + a + " 0 12%," + b + " 12% 20%)",
  (a, b) => "repeating-linear-gradient(45deg," + a + " 0 9%," + b + " 9% 15%)",
  (a, b) => "radial-gradient(circle," + b + " 30%,transparent 33%) 0 0/24% 17%," + a,
  (a, b) => "repeating-linear-gradient(0deg," + a + " 0 11%," + b + " 11% 18%)",
  (a, b) => "conic-gradient(" + a + " 25%," + b + " 0 50%," + a + " 0 75%," + b + " 0) 0 0/26% 18%",
  (a, b) => "linear-gradient(135deg," + b + " 25%,transparent 25%) -6% 0/24% 16%,linear-gradient(225deg," + b + " 25%,transparent 25%) -6% 0/24% 16%," + a
];
export function hatHTML(seed, extra, style) {
  const n = Math.abs(Number(seed) || 0), c = HAT_COLORS[n % HAT_COLORS.length], pat = HAT_PATTERNS[Math.floor(n / HAT_COLORS.length) % HAT_PATTERNS.length];
  return '<span class="phat' + (extra ? " " + extra : "") + '"' + (style ? ' style="' + style + '"' : "") + '><img src="assets/party/party-hat.webp" alt=""><i style="background:' + pat(c[0], c[1]) + '"></i></span>';
}
// The paper hat / VIP crown sit on the head spot hand-placed for each companion (the same spot as shop hats)
// PARTY_FIT nudges the spot for one creature form (by picture id): [move right, move down, size ×, tilt] in em
const PARTY_FIT = { 9: [0.18, 0, 1.25, 0], 402: [0.2, 0, 0.75, 0], 412: [0, 0.1, 1, 0], 413: [0, 0.05, 1, 0], 419: [0, 0.04, 1, 0],
  // Legendaries (Oct 28): hats and Halloween costumes were sitting behind the head (on the mane, neck, wing or back)
  386: [0.2, 0, 1, 0], 387: [0.13, 0.06, 1, 0], 388: [0.19, 0.06, 1, 0], 389: [0.15, 0.07, 1, 0], 390: [0.52, -0.04, 1, 0], 391: [0.09, 0.21, 1, 0],
  392: [0.12, 0.04, 1, 0], 393: [0.12, 0.05, 1, 0], 394: [0.31, -0.06, 1, 0], 395: [0.22, 0.05, 1, 0], 397: [0.13, 0.02, 1, 0], 399: [0.25, -0.06, 1, 0],
  400: [0.29, 0.05, 1, 0], 401: [0.17, 0.04, 1, 0], 403: [0.22, 0.04, 1, 0], 404: [0.17, 0.05, 1, 0], 405: [0.12, 0.1, 1, 0], 406: [0.2, 0.02, 1, 0],
  407: [0.1, 0.11, 1, 0], 408: [0.17, 0, 1, 0], 409: [0.24, 0.06, 1, 0], 410: [0.25, 0.1, 1, 0], 421: [0.13, 0.1, 1, 0], 422: [0.05, 0.07, 1, 0], 423: [0.29, 0, 1, 0] };
function partyStyle(c, kind) {
  // Nov 4: creature pictures use a spot worked out from their eyes and the top of their head (js/party-spot.js), so the hat
  // sits ON the head (it was floating above or sitting on the back for a lot of creatures)
  // Nov 17 (Ms. Ariana): the hand-placed head spots (salon) are used for party hats and crowns too
  const Q = c && c.creature && CREATURE_SPOTS[c.formId], LY = c && c.creature && CREATURE_LAYOUT[c.formId];
  const sp = Q && LY ? (hw => [LY[0] + 0.125 + Q[3] * LY[2], LY[1] + (Q[4] + hw * 0.02) * LY[2], hw * LY[2] * 0.55])(Math.min(Q[5], 0.34)) : c && c.creature && PARTY_SPOT[c.formId];
  if (sp) { const fs = kind === "hat" ? sp[2] / 0.72 : sp[2] / 1.0;
    return pos(sp[0], sp[1]) + "font-size:" + fs.toFixed(3) + "em;transform:translate(-50%,-" + (kind === "hat" ? 88 : 90) + "%) rotate(" + (kind === "hat" ? -6 : -4) + "deg);transform-origin:50% 90%;"; }
  const f = (c && c.fit) || {}, [x0, y0, sz0, r0] = f.hat || [0.6, 0.2, 0.45, 0];
  const id = c && c.creature ? (c.formId || "") : "r:" + (c && c.id), adj = PARTY_FIT[id] || [0, 0, 1, 0];
  const size = Math.max(0.34, Math.min(0.62, sz0 * 1.1)) * (kind === "hat" ? 1 : 0.85) * adj[2];   // tiny shop-hat spots get a hat you can see; huge ones don't swallow the face
  return pos(x0 + adj[0], y0 + adj[1]) + "font-size:" + size.toFixed(3) + "em;transform:translate(-50%,-" + (kind === "hat" ? 80 : 96) + "%) rotate(" + (r0 + adj[3] + (kind === "hat" ? -6 : 0)) + "deg);transform-origin:50% 80%;";
}
/* 🎭 Event outfits (mini events): head pieces bought in a mini event's shop are kept forever (outfits = { id: true }, outfitOn = id).
   During a mini event every companion also wears that event's random costume (js/mini.js adds it through HEAD_FNS). */
const OF = (ev, dir, list) => list.map(([k, name]) => ({ id: ev + "-" + k, ev, name, img: "assets/" + dir + "/" + (ev === "tot" ? "costume-" : "outfit-") + k + ".webp", neck: NECK.includes(ev + "-" + k), back: BACK.includes(ev + "-" + k) }));
// 🧣 Neck pieces (Nov 3): these sit at the companion's neck (under the chin) instead of on the head, so a shop hat can stay on too.
// 🧜 Back pieces (Nov 16): fins and a tail sit BEHIND the companion's body
const BACK = ["sea-mermaid-fins", "sea-mermaid-tail"];
const NECK = ["sea-pearl-necklace", "sea-seaweed-scarf", "sea-bubble-wand", "space-cometscarf", "leaf-scarf", "orn-lights", "orn-bell", "aur-scarf", "aur-compass", "val-locket", "val-bowtie", "kite-scarf", "kite-whistle", "sea-necklace", "sea-cape"];
const outfitByImg = img => OUTFITS.find(o => o.img === img) || null;
// The neck spot: worked out from the head spot and the eyes (the chin is about as far below the eyes as the eyes are below the top of the head).
// NECK_FIT nudges one form (by picture id, or "r:" + id for the basic companions): [move right, move down, size ×]
const NECK_FIT = {};
function neckPos(c) {
  const f = (c && c.fit) || {}, [hx, hy, hs] = f.hat || [0.6, 0.2, 0.45], [ex, ey] = f.eyes || [hx, hy + 0.2];
  const id = c && c.creature ? (c.formId || "") : "r:" + (c && c.id), adj = NECK_FIT[id] || [0, 0, 1];
  // most creature pictures have a worked-out head spot but a stand-in eye spot (always 0.205 below the head), so their neck comes from the head size
  const guessEyes = !f.eyes || Math.abs(ey - hy - 0.205) < 0.003, dy = Math.max(0.1, ey - hy);
  const N = c && c.creature && CREATURE_NECK_ID[c.formId];   // worked out from the picture
  const x = (N ? N[0] : guessEyes ? hx : ex + (ex - hx) * 0.3) + adj[0], y = (N ? N[1] : guessEyes ? hy + hs * 1.0 : ey + dy * 1.25) + adj[1];
  return { x, y, size: Math.max(0.36, Math.min(0.66, hs * 1.15)) * adj[2], hx, hy, hs, ex, ey, rot: (f.hat || [])[3] || 0, guessEyes };
}
function neckStyle(c) { const n = neckPos(c); return pos(n.x, n.y) + "font-size:" + n.size.toFixed(3) + "em;transform:translate(-50%,-35%);transform-origin:50% 35%;"; }
/* 💄 Nov 17 (Ms. Ariana): the Mermaid Salon pieces each sit in their own spot on every companion:
   the hair clip at the side of the head (by the ear), the tiara low on the front of the head, the necklace and scarf around the
   neck (sized to the neck), the bubble wand held in front. SALON_FIT nudges one companion: [right, down, size ×, turn°]
   (by "r:" + basic companion id, or the creature picture id). */
export const SALON_KIND = { "dome-helmet": "muffs", "sea-starfish-clip": "clip", "sea-shell-tiara": "tiara", "sea-pearl-necklace": "necklace", "sea-seaweed-scarf": "scarf", "sea-bubble-wand": "wand", "sea-jelly-hat": "jhat", "sea-pearl-sunhat": "shat", "sea-lost-crown": "tiara", "fest-earmuffs": "muffs", "orn-earmuffs": "muffs" };   // 🎧 Nov 18: earmuffs sit around the head (band on top, muffs at the ears)   // the Lost Crown (Sunken City) sits where the tiara does
export const SALON_FIT = {
  shat: {},
  jhat: { "r:octopus": [0, 0.08, 0.9, 0], "r:otter": [0.02, 0.04, 0.9, 0], "r:sloth": [0, 0.03, 0.9, 0] },
  clip: { "r:otter": [0.03, -0.05, 1, 0], "r:sloth": [-0.03, -0.05, 1, 0] },
  tiara: { "r:octopus": [0, 0.07, 1, 0], "r:golem": [0, -0.08, 0.95, 0] },
  necklace: { "r:otter": [0.13, 0.1, 1.3, -60], "r:sloth": [0.08, -0.04, 1.1, 0], "r:raccoon": [0, 0, 1.15, 0], "r:fox": [0, 0, 1.1, 0], "r:unicorn": [-0.03, 0.02, 1, 0], "r:pixie": [-0.06, -0.12, 0.9, 0] },
  scarf: { "r:otter": [0.13, 0.08, 1, -50], "r:sloth": [0.08, -0.13, 1, 0], "r:badger": [0, 0.03, 1, 0], "r:dragon": [0, 0.05, 1, 0], "r:griffin": [0, 0.04, 1, 0], "r:pixie": [-0.06, -0.14, 0.8, 0], "r:raccoon": [0, 0.03, 0.9, 0] },
  wand: { "r:raccoon": [-0.06, 0.05, 1, 0], "r:fox": [-0.05, 0.05, 1, 0] } };
function salonStyle(c, kind) {
  let n = neckPos(c); const id = c && c.creature ? (c.formId || "") : "r:" + (c && c.id), a = (SALON_FIT[kind] || {})[id] || [0, 0, 1, 0];
  const sp = c && c.creature && PARTY_SPOT[c.formId];
  if (sp) {   // creature pictures: the head spot found from each picture (top of the head + its width); the neck is under it
    const [sx, sy, sw] = sp, N = CREATURE_NECK_ID[c.formId];   // the neck spot worked out from each picture, when there is one
    n = { hx: sx, hy: sy + sw * 0.12, hs: sw * 1.05, ex: sx + sw * 0.08, ey: sy + sw * 0.62, x: N ? N[0] : sx - sw * 0.05, y: N ? N[1] + 0.04 : sy + sw * 1.18, size: Math.max(0.36, Math.min(0.66, sw * 1.15)), rot: 0 }; }
  const toEyes = Math.max(0.08, n.ey - n.hy), face = n.ex >= n.hx ? 1 : -1;   // which way the face points
  let x, y, sz, tf, rot = 0;
  if (kind === "bubble") { x = n.hx + (n.ex - n.hx) * 0.3; y = n.ey + toEyes * 1.1; sz = n.hs * 1.95; tf = "translate(-50%,-76%)"; rot = 0; }   // 🧑‍🚀 Nov 29: the see-through Astronaut Helmet goes OVER the whole head
  else if (kind === "muffs") { x = n.hx + (n.ex - n.hx) * 0.1; y = n.hy; sz = n.hs * 0.95; tf = "translate(-50%,-68%)"; rot = n.rot * 0.5; }   // like ear warmers on the ears at the top of the head, so the face stays clear
  else if (kind === "shat") { x = n.hx + (n.ex - n.hx) * 0.2; y = n.hy + toEyes * (sp ? 0.3 : 0.1); sz = n.hs * (sp ? 1.2 : 1.3); tf = "translate(-50%,-90%)"; rot = n.rot * 0.5; }
  else if (kind === "jhat") { x = n.hx + (n.ex - n.hx) * 0.2; y = n.hy + toEyes * (sp ? 0.2 : -0.05); sz = n.hs * (sp ? 1.0 : 1.05); tf = "translate(-50%,-80%)"; rot = n.rot * 0.5; }
  else if (kind === "tiara") { x = n.hx + (n.ex - n.hx) * 0.2; y = n.hy + toEyes * 0.28; sz = n.hs * (sp ? 0.8 : 0.95); tf = "translate(-50%,-78%)"; rot = n.rot * 0.6; }
  else if (kind === "clip") { x = n.hx - face * n.hs * 0.55; y = n.hy + toEyes * 0.15; sz = n.hs * 0.72; tf = "translate(-50%,-55%)"; rot = -face * 28; }
  else if (kind === "necklace") { x = n.x; y = n.y - n.hs * 0.08; sz = n.size * 0.72; tf = "translate(-50%,-22%)"; rot = n.rot * 0.3; }
  else if (kind === "scarf") { x = n.x; y = n.y - n.hs * 0.12; sz = n.size * 0.7; tf = "translate(-50%,-20%)"; rot = n.rot * 0.3; }
  else { x = n.x + face * n.hs * 0.4; y = n.y + n.hs * 0.42; sz = n.hs * 0.62; tf = "translate(-50%,-50%)"; rot = face * 18; }
  // 👀 Nov 17: hand-placed from looking at each creature picture: [neck x, neck y, neck width, head-top x, head-top y, head width] (share of the picture)
  const Q = c && c.creature && CREATURE_SPOTS[c.formId], LY = c && c.creature && CREATURE_LAYOUT[c.formId];
  if (Q && LY) { const [l0, t0, w0] = LY, X = f => l0 + 0.125 + f * w0, Y = f => t0 + f * w0, E2 = CREATURE_EYES[c.formId], fc = E2 ? E2[4] : (Q[3] >= 0.5 ? 1 : -1);
    if (kind === "bubble") { const hw = Math.min(Q[5], 0.45); x = X(Q[3]); y = Y(Q[4] + hw * 1.05); sz = hw * w0 * 1.95; tf = "translate(-50%,-76%)"; rot = 0; }
    else if (kind === "necklace") { x = X(Q[0]); y = Y(Q[1]); sz = Math.min(Q[2], 0.3) * w0 * 0.95; tf = "translate(-50%,-22%)"; rot = 0; }
    else if (kind === "scarf") { x = X(Q[0]); y = Y(Q[1]); sz = Math.min(Q[2], 0.3) * w0 * 1.05; tf = "translate(-50%,-20%)"; rot = 0; }
    else if (kind === "shat") { const hw = Math.min(Q[5], 0.34); x = X(Q[3]); y = Y(Q[4] + hw * 0.22); sz = hw * w0 * 1.5; tf = "translate(-50%,-92%)"; rot = 0; }
    else if (kind === "jhat") { const hw = Math.min(Q[5], 0.34); x = X(Q[3]); y = Y(Q[4] + hw * 0.12); sz = hw * w0 * 1.2; tf = "translate(-50%,-80%)"; rot = 0; }
    else if (kind === "muffs") { const hw = Math.min(Q[5], 0.4); x = X(Q[3]); y = Y(Q[4] + hw * 0.06); sz = hw * w0 * 1.0; tf = "translate(-50%,-68%)"; rot = 0; }
    else if (kind === "tiara") { x = X(Q[3]); y = Y(Q[4] + Math.min(Q[5], 0.32) * 0.18); sz = Math.min(Q[5], 0.32) * w0 * 0.95; tf = "translate(-50%,-78%)"; rot = 0; }
    else if (kind === "clip") { x = X(Q[3] - fc * Q[5] * 0.38); y = Y(Q[4] + Q[5] * 0.12); sz = Q[5] * w0 * 0.5; tf = "translate(-50%,-50%)"; rot = -fc * 22; }
    else { x = X(Q[0] + fc * Q[2] * 0.6); y = Y(Q[1] + Q[2] * 0.5); sz = Q[2] * w0 * 0.9; tf = "translate(-50%,-50%)"; rot = fc * 18; }
    x += a[0]; y += a[1]; sz *= a[2]; rot += a[3];
    return pos(x, y) + "font-size:" + Math.max(0.12, sz).toFixed(3) + "em;transform:" + tf + " rotate(" + rot.toFixed(1) + "deg);transform-origin:50% 50%;"; }
  const E = c && c.creature && CREATURE_EYES[c.formId];   // creature pictures: placed from their eyes (found from each picture)
  if (E) { const [ex, ey, dd, eh, fc] = E;
    if (kind === "bubble") { x = ex; y = ey + eh * 2.6; sz = dd * 3.2; tf = "translate(-50%,-76%)"; rot = 0; }
    else if (kind === "necklace") { x = ex; y = ey + eh * 1.9; sz = dd * 1.4; tf = "translate(-50%,-12%)"; rot = 0; }
    else if (kind === "scarf") { x = ex; y = ey + eh * 1.8; sz = dd * 1.45; tf = "translate(-50%,-8%)"; rot = 0; }
    else if (kind === "shat") { x = ex; y = ey - eh * 1.2; sz = dd * 2.5; tf = "translate(-50%,-75%)"; rot = 0; }
    else if (kind === "jhat") { x = ex; y = ey - eh * 1.4; sz = dd * 2.0; tf = "translate(-50%,-80%)"; rot = 0; }
    else if (kind === "tiara") { x = ex; y = ey - eh * 1.3; sz = dd * 1.7; tf = "translate(-50%,-85%)"; rot = 0; }
    else if (kind === "muffs") { x = ex; y = ey - eh * 1.7; sz = dd * 1.8; tf = "translate(-50%,-68%)"; rot = 0; }
    else if (kind === "clip") { x = ex - fc * dd * 1.05; y = ey - eh * 1.4; sz = dd * 0.85; tf = "translate(-50%,-50%)"; rot = -fc * 22; }
    else { x = ex + fc * dd * 1.1; y = ey + eh * 3.2; sz = dd * 1.2; tf = "translate(-50%,-50%)"; rot = fc * 18; } }
  x += a[0]; y += a[1]; sz *= a[2]; rot += a[3];
  return pos(x, y) + "font-size:" + Math.max(0.12, sz).toFixed(3) + "em;transform:" + tf + " rotate(" + rot.toFixed(1) + "deg);transform-origin:50% 50%;";
}
export const OUTFITS = [].concat(
  OF("space", "planet/shop", [["spacehelmet", "Astronaut Bubble Helmet"], ["captainhat", "Star Captain Hat"], ["antennae", "Alien Antennae"], ["cometscarf", "Comet Scarf"]]),   // 🛒 Planet JP Space Shop (Nov 8)
  OF("tot", "tot", [["pumpkin", "Pumpkin Hat"], ["cat", "Black Cat Ears"], ["bat", "Bat Headband"], ["wizard", "Wizard Hat"], ["mummy", "Mummy Wrap"], ["candycorn", "Candy Corn Hat"], ["spider", "Spider Headband"], ["horns", "Little Devil Horns"]]),
  OF("fest", "fest", [["beanie", "Knit Beanie"], ["scarecrow", "Scarecrow Hat"], ["acorn", "Acorn Cap"], ["leafcrown", "Autumn Leaf Crown"], ["sunflower", "Sunflower Headband"], ["turkey", "Turkey Feathers"], ["apple", "Apple Hat"], ["earmuffs", "Plaid Earmuffs"]]),
  OF("xmas", "xmas", [["elfhat", "Elf Hat"], ["candycane", "Candy Cane Headband"], ["gingerbread", "Gingerbread Hat"], ["ornament", "Ornament Headband"], ["holly", "Holly Crown"], ["bow", "Present Bow"], ["star", "Star Topper"], ["nutcracker", "Nutcracker Hat"]]),
  OF("rv", "revenge", [["piehat", "Pie Hat"]]),
  OF("hs", "heist", [["heisthat", "Heist Hat"]]),   // 🎄 Great Present Heist chapter 3 reward
  OF("leaf", "leaf", [["leafcrown", "Autumn Leaf Crown"], ["acorn", "Acorn Cap"], ["beanie", "Cozy Knit Beanie"], ["squirrel", "Squirrel Ears"], ["pinecone", "Pinecone Hat"], ["mapleclip", "Sparkly Maple Clip"], ["scarf", "Plaid Scarf"], ["mushroom", "Mushroom Cap"]]),   // 🍂 Leaf Pile Jump   // 🦃 Turducken's Revenge chapter 3 reward
  OF("orn", "orn", [["antlers", "Reindeer Antlers"], ["santa", "Santa Hat"], ["tiara", "Snowflake Tiara"], ["earmuffs", "Fluffy Earmuffs"], ["lights", "Twinkle Light Necklace"], ["bell", "Golden Jingle Bell Collar"], ["penguin", "Penguin Hood"], ["snowman", "Snowman Top Hat"]]),   // 🎄 Ornament Hunt (Nov 3)
  OF("aur", "aur", [["aurora", "Aurora Headband"], ["beanie", "Snowflake Beanie"], ["headlamp", "Explorer Headlamp"], ["nightcap", "Starry Nightcap"], ["trapper", "Plaid Trapper Hat"], ["moon", "Moon Crown"], ["scarf", "Aurora Scarf"], ["compass", "Explorer Compass"]]),   // 🌌 Northern Lights Camp (Nov 3)
  OF("val", "val", [["mailcap", "Mail Carrier Cap"], ["heartband", "Bouncy Heart Headband"], ["cupid", "Cupid Halo & Wings"], ["rosecrown", "Rose Crown"], ["bow", "Polka-Dot Bow"], ["beret", "Cherry Heart Beret"], ["locket", "Heart Locket"], ["bowtie", "Heart Bow Tie"]]),   // 💌 Valentine Mailroom (Nov 3)
  OF("kite", "kite", [["propeller", "Propeller Beanie"], ["aviator", "Aviator Cap"], ["pinwheel", "Pinwheel Headband"], ["daisy", "Daisy Crown"], ["sunhat", "Breezy Sun Hat"], ["cloud", "Rainbow Cloud Hat"], ["scarf", "Spring Stripe Scarf"], ["whistle", "Kite Captain Whistle"]]),
  OF("sea", "kingdom", [["crown", "Coral Pearl Crown"], ["necklace", "Shell Pearl Necklace"], ["cape", "Sea-Blue Fin Cape"], ["goggles", "Diving Goggles"], ["knight-helmet", "Knight Shell Helmet"],
    ["shell-tiara", "Shell Tiara"], ["starfish-clip", "Starfish Hair Clip"], ["pearl-necklace", "Big Pink Pearl Necklace"], ["seaweed-scarf", "Seaweed Scarf"], ["bubble-wand", "Bubble Wand"], ["jelly-hat", "Jellyfish Hat"], ["pearl-sunhat", "Pearl Sun Hat"], ["lost-crown", "The Lost Crown"]]),   // + Mermaid Salon + Baron prize (Nov 16)   // + the Knight rank prize (Nov 16)   // 🌊 Axolotl Kingdom Pearl Shop (Nov 11)
  OF("dome", "planet/dome", [["antennae", "Alien Antennae"], ["chefhat", "Chef Hat"], ["safari", "Safari Hat"], ["goggles", "Mechanic Goggles"], ["hardhat", "Engineer Hard Hat"], ["bow", "Sparkle Bow"], ["helmet", "Astronaut Star Headband"], ["headset", "Commander Headset"]]),   // ⚔️ Planet JP Battle Dome trainer rewards (Nov 29)
  OF("sfest", "fest", [["bunnyears", "Bunny Ears Headband"], ["flowercrown", "Spring Flower Crown"], ["chickhat", "Baby Chick Hat"], ["carrot", "Carrot Hat"], ["lambhat", "Fluffy Lamb Hat"], ["bonnet", "Easter Bonnet"], ["eggshell", "Eggshell Hat"], ["daisyshades", "Daisy Sunglasses"]]),   // 🐣 Spring Festival (April)
  OF("pud", "puddle", [["rainhat", "Yellow Rain Hat"]]),   // ☔ Puddle Jump: finding the lost duckling
  OF("lib", "lib", [["candles", "Candle Crown"], ["nightcap", "Starry Nightcap"], ["wizard", "Wizard Reading Cap"], ["bookhat", "Book Hat"], ["bun", "Ghost Librarian Bun"], ["scholar", "Moonlight Scholar Cap"], ["owl", "Owl Ear Headband"], ["bookworm", "Bookworm Antennae"]]));
export const outfitOf = id => OUTFITS.find(o => o.id === id) || null;
export const headImg = (c, img) => { const o = outfitByImg(img);
  if (/(dd-headband|bb-goggles)\.webp$/.test(img)) return '<span class="phat cos sal sal-tiara dchead" style="' + (c ? salonStyle(c, "tiara") : "") + '"><img src="' + img + '" alt=""></span>';   // 🏎️ Dec 2: Duck Dash headband sits on the forehead like a tiara
  if (o && SALON_KIND[o.id]) { const k = SALON_KIND[o.id], nk = k === "necklace" || k === "scarf" || k === "wand";
    const im2 = k === "scarf" ? img.replace("outfit-seaweed-scarf.webp", "outfit-seaweed-scarf-front.webp") : img;   // Nov 17: the back of the scarf goes behind the neck
    return '<span class="phat cos sal sal-' + k + (nk ? " neck" : "") + '" style="' + (c ? salonStyle(c, k) : "") + '"><img src="' + im2 + '" alt=""></span>'; }
  if (o && o.back) return '<span class="phat cos back b-' + o.id + '"><img src="' + img + '" alt=""></span>';
  return o && o.neck ? '<span class="phat cos neck" style="' + (c ? neckStyle(c) : "") + '"><img src="' + img + '" alt=""></span>'
    : '<span class="phat cos' + (o ? " o-" + o.id : "") + '" style="' + (c ? partyStyle(c, "hat") : "") + '"><img src="' + img + '" alt=""></span>'; };
export const HEAD_FNS = [st => (st && st.planet && st.planet.mb && st.planet.mb.cr === azToday() ? "assets/planet/moon/palace-crown.webp" : ""), st => { const o = st && st.outfitOn && ((st.outfits || {})[st.outfitOn]) ? outfitOf(st.outfitOn) : null; return o ? o.img : ""; }];
// Something extra on the head (a bought outfit, then an event costume). The shop hat comes off while it's on.
export function headExtra(st, c) { if (vipHat(st)) return ""; for (const f of HEAD_FNS) { const img = f(st, c); if (img) return headImg(c, img); } return ""; }
/* 🎨 Paint (js/paint.js sells it): paint = color id (until changed), paints = { id: true } owned, sparkleDay = date (glow for that day).
   Only the creature picture is recolored (CSS filter on .tglyph), never the gear. */
export const PAINTS = [
  ["pink", "Bubblegum Pink", "#FF6FB5"], ["gold", "Royal Gold", "#E9B531"], ["ice", "Ice Blue", "#7FD3F7"], ["mint", "Mint Green", "#5FD9A3"],
  ["lava", "Lava Red", "#E8452F"], ["ocean", "Deep Ocean", "#2F6FD6"], ["lavender", "Lavender", "#B79BF0"], ["shadow", "Shadow Purple", "#5A2E8A"],
  ["ghost", "Ghostly White", "#E9EEF5"], ["rainbow", "Rainbow", "linear-gradient(90deg,#f55,#fb3,#5d5,#5bf,#a6f)"]];
export const paintClass = st => {
  if (!st) return "";
  const p = st.paint && (st.paints || {})[st.paint] ? " pt-" + st.paint : "", sp = st.sparkleDay === azToday() ? " pt-sparkle" : "";
  const cf = st.planet && st.planet.cf && st.planet.cf.d === azToday() ? " pt-snack" : "";   // ☕ cooked a café snack today: the snack glow
  const mb = st.planet && st.planet.mb, gy = mb && mb.gy === azToday() ? " pt-strong" : "";   // 🏋️ Moon Base gym: Strong glow for the day
  return p + sp + cf + gy;
};
export const painted = (st, html) => { const k = paintClass(st); if (k) html = html.replace('class="petwrap', 'class="petwrap' + k);
  const ob = orbitImgOf(st); return ob ? onPet(html, '<span class="orbitb"><img src="' + ob + '" alt=""></span>') : html; };   // 🌙 Space Shop orbit buddy
export const petWithHead = (st, c, worn, held) => { const x = headExtra(st, c), nk = x.includes("phat cos neck") || x.includes("phat cos back"); return painted(st, withVipHat(st, onPet(petHTML(c, x && !nk ? headFree(worn) : vipWorn(st, worn), held), x), c)); };   // a neck piece keeps the shop hat on
export const partyHat = (c, seed) => hatHTML(seed, "", c ? partyStyle(c, "hat") : "");
export const partyCrown = c => '<span class="pcrown"' + (c ? ' style="' + partyStyle(c, "crown") + '"' : "") + ">\u{1F451}</span>";
// While a party hat or crown is on, a shop hat comes off (shades and snacks stay)
export const headFree = worn => (worn && (worn.id === "shades" || worn.id === "snack" || worn.slot === "snack") ? worn : null);
export const randomHat = () => Math.floor(Math.random() * HAT_COLORS.length * HAT_PATTERNS.length);
// Today's VIP look (vipDay = { d: date, bg: 1-6, hat: seed }), or null
export const vipToday = st => (st && st.vipDay && st.vipDay.d === azToday() ? st.vipDay : null);
// The VIP paper hat, unless the student took it off (vipDay.off): picking a hat, outfit or costume takes it off (Oct 28)
export const vipHat = st => { const v = vipToday(st); return v && !v.off ? v : null; };
export const vipStage = st => { const v = vipToday(st); return v ? ' vipstage" style="background-image:url(assets/party/vipbg-' + (Number(v.bg) || 1) + '.webp)' : ""; };
// Puts something (a hat, a crown) on the companion: inside the petwrap so it moves with every trick
export const onPet = (pet, extra) => (extra ? pet.slice(0, -7) + extra + "</span>" : pet);
export const withVipHat = (st, pet, c) => { const v = vipHat(st); return v ? onPet(pet, partyHat(c || companionOf(st), v.hat)) : pet; };
export const vipWorn = (st, worn) => (vipHat(st) ? headFree(worn) : worn);

// One tile on The Keep (class board): the companion's name with the student's display name under it.
export function tileHTML(st, sim, rank, day, popped, haunt) {
  const c = companionOf(st);
  const t = tier(sim);
  const worn = wornItem(st, sim);
  const side = sidekickToday(st, day);
  const cape = (st.items || []).some(it => it.id === "cape") ? '<img class="phxic" src="assets/ui/phoenix-feather.webp" alt="" title="Phoenix Feather" onerror="this.replaceWith(\'\\u{1F525}\')">' : "";
  return '<div class="tile t-' + t.key + (side ? " early" : "") + (popped ? " pop" : "") + (sim.atRisk ? " risk" : "") + (haunt ? " haunted" : "") + '">' +
    '<span class="rank">' + rank + "</span>" + pinnedBadgeHTML(st) +
    (haunt ? basketHTML(candyLeft(st), "corner") : "") +
    (side ? '<span class="lunch">LUNCH HERO</span>' : "") +
    '<div class="stage' + potionFx(st) + vipStage(st) + '" aria-hidden="true">' + petWithHead(st, c, worn, heldWeapon(st)) + (side ? sidekickSVG(side, false, st) : "") + "</div>" +
    '<div class="tname2">' + esc(st.petName || c.name) + "</div>" +
    '<div class="towner">' + esc(st.name || "") + "</div>" + (st.passTitle ? '<div class="ttitle">' + esc(st.passTitle) + "</div>" : "") +
    '<div class="tspec">' + esc(c.name) + "</div>" +
    '<span class="tbar"><span style="width:' + Math.max(0, Math.min(100, sim.health / sim.max * 100)) + '%"></span></span>' +
    '<div class="tstat"><span>' + (sim.alive ? sim.health + " hp" : "disappeared") + "</span><span>" + sim.ovMet + " / " + sim.ovCounted + " days</span></div>" +
    (sim.atRisk ? '<div class="riskline">Half health · hit 120 tomorrow!</div>' : "") +
    (sim.capeReady ? '<div class="saveline">Phoenix Feather unlocked!</div>' : "") +
    '<div class="twear">' + cape + "</div></div>";
}

export function statTile(pct, color, big, label, sub) {
  const r = 26, circ = 2 * Math.PI * r, dash = Math.max(0, Math.min(100, pct)) / 100 * circ;
  return '<div class="s4"><svg class="dn" viewBox="0 0 64 64" aria-hidden="true">' +
    '<circle cx="32" cy="32" r="' + r + '" fill="none" stroke="var(--line-2)" stroke-width="9"></circle>' +
    '<circle cx="32" cy="32" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="' +
    dash.toFixed(1) + " " + circ.toFixed(1) + '" transform="rotate(-90 32 32)"></circle></svg>' +
    '<div class="s4b"><div class="s4v">' + big + '</div><div class="s4k">' + esc(label) + '</div><div class="s4s">' + esc(sub) + "</div></div></div>";
}

// The Keep: banner + four stats + tiles. Used by the teacher's class view.
export function keepHTML(cls, students, popIds, shout) {
  const day = boardDay(cls, students);
  const rec = recordedDays(cls);
  const live = students.filter(s => s.companionId && byId(ROSTER, s.companionId))
    .map(s => ({ s, sim: simulate(s, cls) }))
    .sort((a, b) => (a.sim.alive !== b.sim.alive ? (a.sim.alive ? -1 : 1) : b.sim.health - a.sim.health || b.sim.ovMet - a.sim.ovMet));
  const alive = live.filter(r => r.sim.alive).length;
  const half = live.filter(r => r.sim.atRisk).length;
  const lunch = live.filter(r => sidekickToday(r.s, day)).length;
  let lastRec = -1; for (let d = 0; d < 5; d++) if (rec[d]) lastRec = d;
  let dayHit = 0, dayReq = 0;
  if (lastRec >= 0) live.forEach(r => { const v = arr5(r.s.status, "")[lastRec], h = hitOn(r.s, lastRec, cls); if (v === "e" && !h) return; dayReq++; if (h) dayHit++; });
  const band = p => (p >= 80 ? "var(--good)" : p >= 50 ? "var(--warn)" : "var(--bad)");
  const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);

  const haunt = eventMode(cls);
  const candyTotal = haunt ? live.reduce((n, r) => n + candyOf(r.s), 0) : 0;
  const fullBaskets = haunt ? live.filter(r => candyOf(r.s) >= CANDY_FULL).length : 0;
  let h = bannerFor(cls) + '<div class="tally4">' +
    (haunt ? statTile(pct(fullBaskets, live.length), "#E8740C", candyTotal.toLocaleString(), SEASON.coin + " " + SEASON.Cur + " collected",
      fullBaskets + " full basket" + (fullBaskets === 1 ? "" : "s") + " (" + CANDY_FULL.toLocaleString() + "+)") : "") +
    statTile(pct(alive, live.length), band(pct(alive, live.length)), alive + " / " + live.length, "Companions alive", "still here this week") +
    statTile(pct(dayHit, dayReq), dayReq ? band(pct(dayHit, dayReq)) : "var(--ink-3)", dayReq ? pct(dayHit, dayReq) + "%" : "—",
      "Hit " + goalXP(cls) + " XP", lastRec >= 0 ? dayHit + " of " + dayReq + " on " + DAYS[lastRec] : "no day counting yet") +
    statTile(pct(lunch, live.length), "var(--warn)", String(lunch), "Lunch heroes", day >= 0 ? "hit " + goalXP(cls) + " by lunch " + DAYS[day] : "none yet") +
    statTile(pct(half, live.length), half ? "var(--warn)" : "var(--good)", String(half), "At half health", half ? "need " + goalXP(cls) + " XP next day" : "nobody in danger") +
    "</div>" + (shout || "");
  if (!live.length) return h + '<div class="card"><p class="lede">No companions chosen yet.</p></div>';
  h += '<div class="board">';
  live.forEach((r, i) => { h += tileHTML(r.s, r.sim, i + 1, day, popIds && popIds[r.s.id] && Date.now() - popIds[r.s.id] < 6000, haunt); });
  return h + "</div>";
}


/* ---------- Battle Area: the Ghost-olotl ----------
   Each day a student hits 120 XP earns one attack (use it any time that week).
   The Ghost-olotl's health and damage per attack are set by the teacher. */
export const GHOST_IMG = "assets/ghostolotl.png";
// Damage is tracked per student (dmgTotal). bossBase / bossBaseHits mark where the current Ghost-olotl started.
export const HAT_BONUS = 5, BREW_BONUS = 10;
export function baseDamage(cls) { return Math.max(1, Number(cls && cls.bossDmg) || 50); }
export function dmgOf(st, cls) { return st.dmgTotal != null ? Number(st.dmgTotal) || 0 : (Number(st.attackTotal) || 0) * baseDamage(cls); }
export function bossState(cls, students) {
  const max = Math.max(1, Number(cls && cls.bossHP) || BOSS_START_HP);
  const dmg = baseDamage(cls);
  const total = students.reduce((n, s) => n + dmgOf(s, cls), 0);
  const totalHits = students.reduce((n, s) => n + (Number(s.attackTotal) || 0), 0);
  const dealt = Math.max(0, total - (Number(cls && cls.bossBase) || 0));
  const hits = Math.max(0, totalHits - (Number(cls && cls.bossBaseHits) || 0));
  const healed = Math.max(0, Number(cls && cls.bossHealed) || 0);
  // Frostbite Festival: the snow wall soaks up damage first (see wallState).
  const w = isFrost(cls) ? wallState(cls, dealt) : null, sh = isSpring(cls) ? shieldState(cls, dealt) : null;
  const hurt = w ? Math.max(0, dealt - w.absorbed) : sh ? Math.max(0, dealt - sh.absorbed) : dealt;
  const left = Math.max(0, Math.min(max, max - hurt + healed));
  return { max, dmg, hits, dealt, healed, left, pct: left / max * 100, defeated: left <= 0, total, totalHits, wall: w, shield: sh };
}
/* The Snowlotl's snow wall. bucketEarned = all the wall ever built (50 per miss). Whenever the wall grows or shrinks the
   console saves a mark: wallMark = damage dealt at that moment, wallAt = wall built at that moment, wallAbs = wall already
   knocked down before the mark. Damage dealt after the mark knocks down what's left of the wall first. */
export const WALL_BLOCK = 50;
export const BOSS_START_HP = 12000;   // every event boss starts with this much health
export function wallState(cls, dealt) {
  const built = Math.max(0, Number(cls && cls.bucketEarned) || 0);
  const at = cls && cls.wallAt != null ? Math.max(0, Number(cls.wallAt) || 0) : built, abs0 = Math.max(0, Number(cls && cls.wallAbs) || 0);
  const mark = cls && cls.wallMark != null ? Number(cls.wallMark) || 0 : dealt;
  const since = Math.max(0, dealt - mark), standing = Math.max(0, at - abs0), hit = Math.min(standing, since);
  const left = standing - hit;
  return { built, left, absorbed: abs0 + hit, blocks: Math.ceil(left / WALL_BLOCK) };
}
// The new wall marks to save when the wall built total changes to newBuilt (finalizing / un-finalizing a day).
export function wallMarks(cls, students, newBuilt) {
  const b = bossState(cls, students), w = b.wall || wallState(cls, b.dealt);
  return { wallMark: b.dealt, wallAt: Math.max(0, newBuilt), wallAbs: Math.min(w.absorbed, Math.max(0, newBuilt)) };
}
/* 🥚 Hoppalotl's Egg Shield (Ms. Ariana's idea). She spends painted eggs from her basket to build it (shieldBuilt = all shield ever
   built). Like the snow wall, the console saves a mark whenever a shield goes up: shieldMark = damage dealt at that moment,
   shieldAt = shield built at that moment, shieldAbs = shield already cracked before. One shield at a time, max SHIELD_MAX. */
export const SHIELD_MAX = 1500, SHIELD_CRACK_EGGS = 25;
export function shieldState(cls, dealt) {
  const built = Math.max(0, Number(cls && cls.shieldBuilt) || 0);
  const at = cls && cls.shieldAt != null ? Math.max(0, Number(cls.shieldAt) || 0) : built, abs0 = Math.max(0, Number(cls && cls.shieldAbs) || 0);
  const mark = cls && cls.shieldMark != null ? Number(cls.shieldMark) || 0 : dealt;
  const since = Math.max(0, dealt - mark), standing = Math.max(0, at - abs0), hit = Math.min(standing, since);
  const left = standing - hit, size = Math.max(0, at - abs0);
  return { built, left, absorbed: abs0 + hit, size, id: at, cracked: size > 0 && left <= 0 };
}
// The marks to save when Ms. Ariana builds a new shield of `amount` points (only when no shield is standing).
export function shieldMarks(cls, students, amount) {
  const b = bossState(cls, students), sh = b.shield || shieldState(cls, b.dealt), built = sh.built + amount;
  return { shieldBuilt: built, shieldMark: b.dealt, shieldAt: built, shieldAbs: sh.absorbed };
}
export function shieldHTML(sh, big) {
  if (!sh || sh.left <= 0) return "";
  const pct = Math.max(0, Math.min(100, sh.left / Math.max(1, sh.size) * 100));
  return '<div class="eggshield' + (big ? " big" : "") + '" title="Egg Shield: ' + sh.left + ' points"><img class="esimg" src="assets/spring/shield-egg.webp" alt="">' +
    '<span class="eslabel">\u{1F95A} Egg Shield: <b>' + sh.left.toLocaleString() + '</b><i class="esbar"><i style="width:' + pct.toFixed(1) + '%"></i></i></span></div>';
}
// 🥚 On the projector: once the class cracks a shield, a CRACK! banner names who did it (until Ms. Ariana builds the next one)
export function crackBanner(b, students) {
  const sh = b && b.shield; if (!sh || !sh.cracked) return "";
  const who = (students || []).find(s => (s.eggCrackIds || []).includes(sh.id));
  return '<div class="crackfx big"><img src="assets/spring/shield-crack.webp" alt=""><b>CRACK!</b><small>' + (who ? esc(who.name || "") + " cracked the Egg Shield!" : "The Egg Shield is cracked!") + "</small></div>";
}
export function wallHTML(w, big) {
  if (!w || w.left <= 0) return "";
  const n = Math.min(big ? 24 : 12, w.blocks), per = big ? 8 : 6;
  let rows = "";
  for (let r = 0; r * per < n; r++) {
    const k = Math.min(per, n - r * per);
    rows += '<div class="wrow" style="margin-left:' + (r % 2 ? 26 : 0) + 'px">' + '<img src="assets/frost/snow-block.webp" alt="">'.repeat(k) + "</div>";
  }
  return '<div class="snowwall' + (big ? " big" : "") + '" title="Snow wall: ' + w.left + ' HP"><div class="wstack">' + rows + '</div><span class="wlabel2">\u{1F9CA} Snow wall: <b>' + w.left.toLocaleString() + "</b> HP</span></div>";
}
// What this student's next attack does, and what it uses up.
export function nextAttack(st, cls) {
  const days = attacksReady(st, cls), extra = Math.max(0, Number(st.extraAttacks) || 0), brews = Math.max(0, Number(st.brews) || 0);
  const hat = !!st[seasonOf(cls).hatFlag], brew = brews > 0;
  return { count: days.length + extra, day: days.length ? days[0] : null, useExtra: !days.length && extra > 0,
    hat, brew, damage: baseDamage(cls) + (hat ? HAT_BONUS : 0) + (brew ? (isFrost(cls) || isHeart(cls) || isLucky(cls) || isSpring(cls) ? baseDamage(cls) : BREW_BONUS) : 0) };
}
export function attacksReady(st, cls) {
  const used = arr5(st.attacks, false);
  const out = [];
  for (let d = 0; d < 5; d++) if (hitOn(st, d, cls) && !used[d]) out.push(d);
  return out;
}
export function bossBarHTML(b) {
  return '<div class="bossbar"><div class="bosslabel"><b>' + SEASON.boss + '</b><span>' + b.left.toLocaleString() + " / " + b.max.toLocaleString() + "</span></div>" +
    '<span class="bosstrack"><span style="width:' + b.pct.toFixed(1) + '%"></span></span></div>';
}
// Every companion in the Keep, lined up to fight the Ghost-olotl together.
export function teamHTML(cls, students, charging) {
  const team = students.filter(s => s.companionId && byId(ROSTER, s.companionId));
  if (!team.length) return "";
  return '<div class="team' + (charging ? " charge" : "") + '" aria-label="The Keep\u2019s companions">' +
    team.map((s, i) => {
      const c = companionOf(s), sim = simulate(s, cls);
      return '<span class="mate' + (sim.alive ? "" : " gone") + '" style="animation-delay:' + (i % 8) * 60 + 'ms" title="' + esc(s.petName || c.name) + '">' +
        petHTML(c, wornItem(s, sim)) + "</span>";
    }).join("") + '</div><p class="team-cap">The whole Keep attacks together!</p>';
}

// Teacher's projected Battle Area.
export function battleHTML(cls, students, fx) {
  const b = bossState(cls, students);
  const fighters = students.filter(s => s.companionId && byId(ROSTER, s.companionId));
  const attackedToday = fighters.filter(s => arr5(s.attacks, false).some(Boolean));
  const ready = fighters.filter(s => nextAttack(s, cls).count);
  const S = SEASON;
  let h = bannerFor(cls) + '<div class="arena fight ' + S.key + (b.defeated ? " won" : "") + (fx && fx.heal ? " healing" : "") + '">' +
    '<p class="arena-title">\u2694\uFE0F Battle Area</p>' + bossBarHTML(b) +
    '<div class="ghostwrap' + (fx && fx.hit ? " hit" : "") + '"><img class="ghostimg" src="' + S.bossImg + '" alt="The ' + S.boss + '">' +
    (fx && fx.hit ? '<span class="dmg">-' + (fx.amount || b.dmg) + "</span>" : "") +
    (fx && fx.heal ? '<span class="dmg heal">+' + fx.heal + "</span>" : "") + (b.wall ? wallHTML(b.wall, true) : "") + (b.shield ? shieldHTML(b.shield, true) : "") + crackBanner(b, students) + "</div>" +
    teamHTML(cls, students, fx && fx.hit) + (b.wall ? "" : bucketHTML(cls, students)) +
    (b.defeated ? '<p class="arena-win">\u{1F389} The ' + S.boss + ' has been defeated! \u{1F389}</p>' : "") + win1HTML(S, b.defeated) +
    '<div class="arena-row"><span class="arena-k">Attacked this week</span><div class="arena-pets">' +
    (attackedToday.length ? attackedToday.map(s => { const c = companionOf(s); return '<span class="ap" title="' + esc(s.name) + "\u2019s " + esc(s.petName || c.name) + '">' + c.glyph + "<small>" + esc(s.name) + "</small></span>"; }).join("") : '<span class="arena-none">No attacks yet this week</span>') +
    "</div></div>" +
    '<div class="arena-row"><span class="arena-k">Ready to attack</span><div class="arena-pets">' +
    (ready.length ? ready.map(s => { const c = companionOf(s); return '<span class="ap ready" title="' + esc(s.name) + "\u2019s " + esc(s.petName || c.name) + '">' + c.glyph + "<small>" + esc(s.name) + "</small></span>"; }).join("") : '<span class="arena-none">Hit 120 XP to earn an attack</span>') +
    "</div></div>" +
    '<p class="arena-foot">' + b.hits.toLocaleString() + " attack" + (b.hits === 1 ? "" : "s") + " landed \u00b7 " + b.dealt.toLocaleString() + " damage dealt" + (b.wall && b.wall.absorbed ? " \u00b7 " + b.wall.absorbed.toLocaleString() + " soaked up by the snow wall" : "") + (b.shield && b.shield.absorbed ? " \u00b7 " + b.shield.absorbed.toLocaleString() + " cracked off Egg Shields" : "") + (b.healed ? " \u00b7 " + b.healed.toLocaleString() + " healed by Ms. Ariana" : "") + "</p></div>";
  return h;
}


/* ---------- Candy Shop ----------
   Students spend candy on these. Replace the placeholders with the real items:
   id (short, no spaces), name, cost (candy), what it does (desc), and a picture
   (img: "assets/store/<file>.png") or an emoji (glyph). */
export const STORE = [
  { id: "spin",     name: "Trick or Treat Wheel", glyph: "\u{1F3A1}", cost: 60,  desc: "One spin on the Trick or Treat Wheel. Spins are saved until you use them!" },
  { id: "witchhat", name: "Witch\u2019s Hat",       img: "assets/gear/witch-hat.png",   cost: 600, once: true, desc: "Your companion wears it and every attack does +5 damage." },
  { id: "brew",     name: "Witch\u2019s Brew",      img: "assets/store/witchs-brew.png", cost: 60,  desc: "Your next attack does +10 damage. Used up after one attack." },
  { id: "attack",   name: "Attack the Ghost-olotl", glyph: "\u2694\uFE0F", cost: 120, desc: "One extra attack on the Ghost-olotl, any day." }
];
// Gobble-Palooza shop. Keep prices in step with price() in firestore.rules.
export const GOBBLE_STORE = [
  { id: "spin",       name: "Pie Wheel",           glyph: "\u{1F967}", cost: 60,  desc: "One spin on the Pie Wheel. Spins are saved until you use them!" },
  { id: "pilgrimhat", name: "Pilgrim Hat",         img: "assets/gear/pilgrim-hat.webp", cost: 600, once: true, desc: "Your companion wears it and every attack does +5 damage." },
  { id: "pie",        name: "Pumpkin Pie",         img: "assets/gear/pumpkin-pie.webp", cost: 60,  desc: "Your next attack does +10 damage. Used up after one attack." },
  { id: "attack",     name: "Attack the Turducken", glyph: "\u2694\uFE0F", cost: 120, desc: "One extra attack on the Turducken, any day." }
];
// Jingle Jam shop. Keep prices in step with price() in firestore.rules.
export const JINGLE_STORE = [
  { id: "spin",    name: "Present Wheel",             glyph: "\u{1F381}", cost: 60,  desc: "One spin on the Present Wheel. Spins are saved until you use them!" },
  { id: "antlers", name: "Reindeer Antlers",          img: "assets/gear/reindeer-antlers.webp", cost: 600, once: true, desc: "Your companion wears them and every attack does +5 damage." },
  { id: "cocoa",   name: "Hot Cocoa",                 img: "assets/gear/hot-cocoa.webp", cost: 60,  desc: "Your next attack does +10 damage. Used up after one attack." },
  { id: "attack",  name: "Attack the Grinch-a-Duck",  glyph: "\u2694\uFE0F", cost: 120, desc: "One extra attack on the Grinch-a-Duck, any day." }
];
// Frostbite Festival Snow Shop. Keep prices in step with price() in firestore.rules.
export const FROST_STORE = [
  { id: "spin",     name: "Blizzard Wheel",  glyph: "\u{1F3A1}", cost: 60,  desc: "One spin on the Blizzard Wheel. Spins are saved until you use them!" },
  { id: "earmuffs", name: "Cozy Earmuffs",   img: "assets/gear/earmuffs.webp", cost: 600, once: true, desc: "Your companion wears them and every snowball does +5 damage." },
  { id: "cocoa",    name: "Hot Cocoa",       img: "assets/gear/hot-cocoa.webp", cost: 60,  desc: "Your next snowball does DOUBLE damage. Used up after one throw." },
  { id: "snowball", name: "Pack a Snowball", glyph: "\u26C4", cost: 120, desc: "One extra snowball to throw at the Abominable Snowlotl, any day." }
];
// Sweetheart Showdown Sweet Shop. Keep prices in step with price() in firestore.rules.
export const HEART_STORE = [
  { id: "spin",       name: "Sweetheart Spinner",   glyph: "\u{1F3A1}", cost: 60,  desc: "One spin on the Sweetheart Spinner. Spins are saved until you use them!" },
  { id: "cupidcrown", name: "Cupid Crown",          img: "assets/gear/cupid-crown.webp", cost: 600, once: true, desc: "Your companion wears it and every attack does +5 damage." },
  { id: "strawberry", name: "Chocolate Strawberry", img: "assets/gear/choc-strawberry.webp", cost: 60,  desc: "Your next attack does DOUBLE damage. Used up after one attack." },
  { id: "attack",     name: "Attack the Heartbreaker-otl", glyph: "\u2694\uFE0F", cost: 120, desc: "One extra attack on the Heartbreaker-otl, any day." }
];
// 🍀 Lucky Leprechaun Hunt Lucky Shop.
export const LUCKY_STORE = [
  { id: "spin",     name: "Rainbow Wheel",   glyph: "\u{1F308}", cost: 60,  desc: "One spin on the Rainbow Wheel. Spins are saved until you use them!" },
  { id: "luckyhat", name: "Leprechaun Hat",  img: "assets/lucky/lucky-hat.webp", cost: 600, once: true, desc: "Your companion wears it and every attack does +5 damage." },
  { id: "charms",   name: "Lucky Charms",    img: "assets/lucky/lucky-charms.webp", cost: 60,  desc: "Your next attack does DOUBLE damage. Used up after one attack." },
  { id: "attack",   name: "Attack Lepre-quack", glyph: "\u2694\uFE0F", cost: 120, desc: "One extra attack on Lepre-quack, any day." }
];
// 🥚 Hoppalotl's Egg Hunt Bunny Shop.
export const SPRING_STORE = [
  { id: "spin",      name: "Egg Hunt Wheel",   glyph: "\u{1F95A}", cost: 60,  desc: "One spin on the Egg Hunt Wheel. Spins are saved until you use them!" },
  { id: "bunnyears", name: "Bunny Ears",       img: "assets/spring/bunny-ears.webp", cost: 600, once: true, desc: "Your companion wears them and every attack does +5 damage." },
  { id: "chocbunny", name: "Chocolate Bunny",  img: "assets/spring/choc-bunny.webp", cost: 60,  desc: "Your next attack does DOUBLE damage. Used up after one attack." },
  { id: "attack",    name: "Attack Hoppalotl", glyph: "\u2694\uFE0F", cost: 120, desc: "One extra attack on Hoppalotl, any day." }
];
export function candySpent(st) { return Math.max(0, Number(st.candySpent) || 0); }
export function candyLeft(st) { return Math.max(0, candyOf(st) - candySpent(st)); }
export function ownsItem(st, id) { return id === "witchhat" ? !!st.witchHat : id === "pilgrimhat" ? !!st.pilgrimHat : id === "antlers" ? !!st.antlersHat : id === "earmuffs" ? !!st.earmuffsHat : id === "cupidcrown" ? !!st.crownHat : id === "luckyhat" ? !!st.luckyHat : id === "bunnyears" ? !!st.bunnyHat : ownedCount(st, id) > 0; }
export function ownedCount(st, id) { return (st.purchases || []).filter(p => p.id === id).length; }
export function storeArt(it, cls) { return it.img ? '<img class="' + (cls || "") + '" src="' + it.img + '" alt="">' : it.glyph; }

/* ---------- Trick or Treat Wheel ----------
   The frame, stand, pointer and centre swirl come from assets/wheel/wheel-frame.png.
   The slices are drawn here and spin underneath it. Edit WHEEL to change the prizes. */
// Orange = treats, purple = tricks (they alternate around the wheel). Rare slices land 5% of the time;
// the other six share the rest equally (15% each).
export const PRIZE_SLICE_CHANCE = 0.02;   // the "Prize!" slice on every event wheel (other rare slices stay at RARE_CHANCE)
export const WHEEL = [
  { id: "candy75", label: "75 Candy",       icon: "\u{1F36C}", kind: "treat" },
  { id: "steal",   label: "Steal Candy",    icon: "\u{1F9B9}", kind: "trick", note: "Steal 25\u201350 of Ms. Ariana\u2019s candy!" },
  { id: "reroll",  label: "Reroll",         icon: "\u{1F504}", kind: "treat", note: "Spin again for free!" },
  { id: "nothing", label: "Nothing",        icon: "\u{1F47B}", kind: "trick", note: "Nothing happens\u2026 boo!" },
  { id: "candy75", label: "75 Candy",       icon: "\u{1F36D}", kind: "treat" },
  { id: "nothing", label: "Nothing",        icon: "\u{1F987}", kind: "trick", note: "Nothing happens\u2026 boo!" },
  { id: "prize",   label: "Prize!",         icon: "\u{1F381}", kind: "treat", rare: true, chance: PRIZE_SLICE_CHANCE, note: "You won a prize! Ms. Ariana has been told." },
  { id: "attack",  label: "Free Attack",    icon: "\u2694\uFE0F", kind: "trick", rare: true, note: "A free attack on the Ghost-olotl!" }
];
export const RARE_CHANCE = 0.05;
// Pie Wheel: pumpkin slices are treats, apple slices are tricks. Same slice ids as the Trick or Treat Wheel
// (the save rules check the ids), so "candy75" here means 75 corn.
export const PIE_WHEEL = [
  { id: "candy75", label: "75 Corn",     icon: "\u{1F33D}", kind: "treat" },
  { id: "steal",   label: "Steal Corn",  icon: "\u{1F9B9}", kind: "trick", note: "Steal 25\u201350 of Ms. Ariana\u2019s corn!" },
  { id: "reroll",  label: "Reroll",      icon: "\u{1F504}", kind: "treat", note: "Spin again for free!" },
  { id: "nothing", label: "Nothing",     icon: "\u{1F342}", kind: "trick", note: "Nothing happens\u2026 gobble gobble!" },
  { id: "candy75", label: "75 Corn",     icon: "\u{1F33D}", kind: "treat" },
  { id: "nothing", label: "Nothing",     icon: "\u{1F34E}", kind: "trick", note: "Nothing happens\u2026 gobble gobble!" },
  { id: "prize",   label: "Prize!",      icon: "\u{1F381}", kind: "treat", rare: true, chance: PRIZE_SLICE_CHANCE, note: "You won a prize! Ms. Ariana has been told." },
  { id: "attack",  label: "Free Attack", icon: "\u2694\uFE0F", kind: "trick", rare: true, note: "A free attack on the Turducken!" }
];
// Present Wheel: green slices are treats, red slices are tricks. Same slice ids as the other wheels.
export const PRESENT_WHEEL = [
  { id: "candy75", label: "75 Presents", icon: "\u{1F381}", kind: "treat" },
  { id: "steal",   label: "Steal Back",  icon: "\u{1F9B9}", kind: "trick", note: "Steal back 25\u201350 presents from the Grinch\u2019s Sack!" },
  { id: "reroll",  label: "Reroll",      icon: "\u{1F504}", kind: "treat", note: "Spin again for free!" },
  { id: "nothing", label: "Coal",        icon: "\u{1FAA8}", kind: "trick", note: "A lump of coal\u2026 nothing happens!" },
  { id: "candy75", label: "75 Presents", icon: "\u{1F381}", kind: "treat" },
  { id: "nothing", label: "Coal",        icon: "\u{1FAA8}", kind: "trick", note: "A lump of coal\u2026 nothing happens!" },
  { id: "prize",   label: "Prize!",      icon: "\u{1F31F}", kind: "treat", rare: true, chance: PRIZE_SLICE_CHANCE, note: "You won a prize! Ms. Ariana has been told." },
  { id: "attack",  label: "Free Attack", icon: "\u2694\uFE0F", kind: "trick", rare: true, note: "A free attack on the Grinch-a-Duck!" }
];

// Blizzard Wheel: ice-blue slices are treats, purple slices are tricks. Same slice ids as the other wheels.
export const BLIZZARD_WHEEL = [
  { id: "candy75", label: "75 Snowflakes", icon: "\u2744\uFE0F", kind: "treat" },
  { id: "steal",   label: "Snow Grab",     icon: "\u{1F9E4}", kind: "trick", note: "Scoop up 25\u201350 snowflakes!" },
  { id: "reroll",  label: "Reroll",        icon: "\u{1F504}", kind: "treat", note: "Spin again for free!" },
  { id: "nothing", label: "Brrr!",         icon: "\u{1F976}", kind: "trick", note: "Brrr! Too cold \u2014 nothing happens!" },
  { id: "candy75", label: "75 Snowflakes", icon: "\u2744\uFE0F", kind: "treat" },
  { id: "nothing", label: "Brrr!",         icon: "\u{1F32C}\uFE0F", kind: "trick", note: "A blast of wind\u2026 nothing happens!" },
  { id: "prize",   label: "Prize!",        icon: "\u{1F31F}", kind: "treat", rare: true, chance: PRIZE_SLICE_CHANCE, note: "You won a prize! Ms. Ariana has been told." },
  { id: "attack",  label: "Free Snowball", icon: "\u26C4", kind: "trick", rare: true, note: "A free snowball at the Snowlotl!" }
];

// Sweetheart Spinner: pink slices are treats, red slices are tricks. Same slice ids as the other wheels.
export const SWEET_WHEEL = [
  { id: "candy75", label: "75 Hearts",    icon: "\u{1F36C}", kind: "treat" },
  { id: "steal",   label: "Steal Hearts", icon: "\u{1F498}", kind: "trick", note: "Sneak 25\u201350 hearts out of Ms. Ariana\u2019s candy jar!" },
  { id: "reroll",  label: "Reroll",       icon: "\u{1F504}", kind: "treat", note: "Spin again for free!" },
  { id: "nothing", label: "Heartbreak",   icon: "\u{1F494}", kind: "trick", note: "Heartbreak\u2026 nothing happens!" },
  { id: "candy75", label: "75 Hearts",    icon: "\u{1F497}", kind: "treat" },
  { id: "nothing", label: "Heartbreak",   icon: "\u{1F494}", kind: "trick", note: "Heartbreak\u2026 nothing happens!" },
  { id: "prize",   label: "Prize!",       icon: "\u{1F31F}", kind: "treat", rare: true, chance: PRIZE_SLICE_CHANCE, note: "You won a prize! Ms. Ariana has been told." },
  { id: "attack",  label: "Free Attack",  icon: "\u2694\uFE0F", kind: "trick", rare: true, note: "A free attack on the Heartbreaker-otl!" }
];

// 🌈 Rainbow Wheel (Lucky Leprechaun Hunt): green slices are treats, gold slices are tricks. Same slice ids as the other wheels.
export const RAINBOW_WHEEL = [
  { id: "candy75", label: "75 Coins",     icon: "\u{1FA99}", kind: "treat" },
  { id: "steal",   label: "Steal Gold",   icon: "\u{1F340}", kind: "trick", note: "Sneak 25\u201350 coins out of Ms. Ariana\u2019s Pot of Gold!" },
  { id: "reroll",  label: "Reroll",       icon: "\u{1F504}", kind: "treat", note: "Spin again for free!" },
  { id: "nothing", label: "Fool\u2019s Gold", icon: "\u{1FAA8}", kind: "trick", note: "Fool\u2019s gold\u2026 nothing happens!" },
  { id: "candy75", label: "75 Coins",     icon: "\u{1F308}", kind: "treat" },
  { id: "nothing", label: "Fool\u2019s Gold", icon: "\u{1F344}", kind: "trick", note: "Lepre-quack tricked you\u2026 nothing happens!" },
  { id: "prize",   label: "Prize!",       icon: "\u{1F31F}", kind: "treat", rare: true, chance: PRIZE_SLICE_CHANCE, note: "You won a prize! Ms. Ariana has been told." },
  { id: "attack",  label: "Free Attack",  icon: "\u2694\uFE0F", kind: "trick", rare: true, note: "A free attack on Lepre-quack!" }
];

// 🥚 Egg Hunt Wheel (Hoppalotl's Egg Hunt): pink slices are treats, mint slices are tricks. Same slice ids as the other wheels.
export const EGG_WHEEL = [
  { id: "candy75", label: "75 Eggs",      icon: "\u{1F95A}", kind: "treat" },
  { id: "steal",   label: "Sneak Eggs",   icon: "\u{1F407}", kind: "trick", note: "Sneak 25\u201350 painted eggs out of Ms. Ariana\u2019s Egg Basket!" },
  { id: "reroll",  label: "Reroll",       icon: "\u{1F504}", kind: "treat", note: "Spin again for free!" },
  { id: "nothing", label: "Empty Egg",    icon: "\u{1FAB9}", kind: "trick", note: "You cracked it open\u2026 it\u2019s empty!" },
  { id: "candy75", label: "75 Eggs",      icon: "\u{1F337}", kind: "treat" },
  { id: "nothing", label: "Bunny Trick",  icon: "\u{1F430}", kind: "trick", note: "Hoppalotl tricked you\u2026 nothing happens!" },
  { id: "prize",   label: "Prize!",       icon: "\u{1F31F}", kind: "treat", rare: true, chance: PRIZE_SLICE_CHANCE, note: "You won a prize! Ms. Ariana has been told." },
  { id: "attack",  label: "Free Attack",  icon: "\u2694\uFE0F", kind: "trick", rare: true, note: "A free attack on Hoppalotl!" }
];

// The Prize Wheel opens when a student lands on "Prize!". 8 slices. A prize marked rare: true lands 5% of the time
// (or its own `chance`, e.g. 0.02 = 2%); the others share the rest equally. empty: true = open slot, never won.
// Replace each placeholder with the real prize: name, img ("assets/prizes/<file>.png") and link (where to order it).
// Gobble-Palooza Prize Wheel (used once Gobble-Palooza is built). Chances (Dec 17, Ms. Ariana): 2 prizes at 5% (stickers / straw toppers), 2 at 3%, 2 rares at 1%, two 100 Sparks slices at 41%.
// Nov 5: the gp-*.png prize pictures were never uploaded, so the wheel showed broken pictures. Until they're in
// assets/prizes/, these slices use their emoji (put the file names back in GP_ART when the pictures arrive).
const GP_ART = true;   // pictures added Nov 5
export const GOBBLE_PRIZES = [
  { name: "Turkey Stickers", icon: "\u{1F983}", img: GP_ART && "assets/prizes/gp-stickers.png", link: "https://www.amazon.com/dp/B0C941SMGB", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Thanksgiving Pens", icon: "\u{1F58A}\uFE0F", img: GP_ART && "assets/prizes/gp-pens.png", link: "https://www.amazon.com/dp/B0F1N177CX", kind: "treat", chance: 0.03 },
  { name: "Fall Cup", icon: "\u{1F964}", img: GP_ART && "assets/prizes/gp-cup.png", link: "https://www.amazon.com/dp/B0H53XGJVJ", kind: "trick", rare: true, chance: 0.01 },
  { name: "Fall Keychain", icon: "\u{1F341}", img: GP_ART && "assets/prizes/gp-keychain.png", link: "https://www.amazon.com/dp/B0FJ7KPDH5", kind: "treat", chance: 0.03 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Turkey Straw Toppers", icon: "\u{1F983}", img: GP_ART && "assets/prizes/gp-straw.png", link: "https://www.amazon.com/dp/B0DH1YQL58", kind: "treat", chance: 0.05 },
  { name: "Turkey Duck", icon: "\u{1F986}", img: GP_ART && "assets/prizes/gp-duck.png", link: "https://www.amazon.com/dp/B07LC7R5GW", kind: "trick", rare: true, chance: 0.01 }
];
// Jingle Jam Prize Wheel. Chances (Dec 17, Ms. Ariana): 2 prizes at 5% (stickers / straw toppers), 2 at 3%, 2 rares at 1%, two 100 Sparks slices at 41%.
export const JINGLE_PRIZES = [
  { name: "Candy Cane Straw Topper", short: "Straw Topper", icon: "\u{1F36C}", img: "assets/prizes/jj-straw.png", link: "https://a.co/d/06f2hiiR", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Winter Stickers", short: "Stickers", icon: "\u2744\uFE0F", img: "assets/prizes/jj-stickers.png", link: "https://a.co/d/0ixeNB5h", kind: "treat", chance: 0.05 },
  { name: "Grinch Duck", icon: "\u{1F986}", img: "assets/prizes/jj-duck.png", link: "https://a.co/d/0j44SZTs", kind: "trick", rare: true, chance: 0.01 },
  { name: "Snowflake Stress Cube", short: "Stress Cube", icon: "\u{1F9CA}", img: "assets/prizes/jj-cube.png", link: "https://a.co/d/0cHjOtHu", kind: "treat", chance: 0.03 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Holiday Cat Pins", short: "Cat Pins", icon: "\u{1F408}\u200D\u2B1B", img: "assets/prizes/jj-catpins.png", link: "https://a.co/d/0bPDTc4T", kind: "treat", chance: 0.03 },
  { name: "Holiday Mug", icon: "\u2615", img: "assets/prizes/jj-mug.png", link: "https://a.co/d/0dpP4y1t", kind: "trick", rare: true, chance: 0.01 }
];
// Frostbite Festival Prize Wheel. Chances (Dec 17, Ms. Ariana): 2 prizes at 5% (stickers / straw toppers), 2 at 3%, 2 rares at 1%, two 100 Sparks slices at 41%.
export const FROST_PRIZES = [
  { name: "Snowflake Straw Toppers", short: "Straw Toppers", icon: "\u2744\uFE0F", img: "assets/prizes/ff-straw.png", link: "https://a.co/d/09H1ndrI", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Snowman Squishies", short: "Squishies", icon: "\u26C4", img: "assets/prizes/ff-squishy.png", link: "https://a.co/d/087yuQNo", kind: "treat", chance: 0.03 },
  { name: "Gingerbread Duck", short: "Ginger Duck", icon: "\u{1F986}", img: "assets/prizes/ff-duck.png", link: "https://a.co/d/06R1AcEf", kind: "trick", rare: true, chance: 0.01 },
  { name: "Snowman Face Stickers", short: "Stickers", icon: "\u26C4", img: "assets/prizes/ff-stickers.png", link: "https://a.co/d/0eU4hx0s", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Silly Fuzzy Socks", short: "Fuzzy Socks", icon: "\u{1F9E6}", img: "assets/prizes/ff-socks.png", link: "https://a.co/d/01KhCCBe", kind: "treat", chance: 0.03 },
  { name: "Aurora Lamp", icon: "\u{1F4A1}", img: "assets/prizes/ff-lamp.png", link: "https://a.co/d/00xiGeeE", kind: "trick", rare: true, chance: 0.01 }
];
// Sweetheart Showdown Prize Wheel. Chances (Dec 17, Ms. Ariana): 2 prizes at 5% (stickers / straw toppers), 2 at 3%, 2 rares at 1%, two 100 Sparks slices at 41%.
export const HEART_PRIZES = [
  { name: "Avocado Sticker", short: "Avocado", icon: "\u{1F951}", img: "assets/prizes/ss-stickers.png", link: "https://a.co/d/01CtVuP0", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Chocolate Squishy", short: "Squishy", icon: "\u{1F36B}", img: "assets/prizes/ss-squishy.png", link: "https://a.co/d/03aV1XvY", kind: "treat", chance: 0.03 },
  { name: "Valentine Duck", short: "Heart Duck", icon: "\u{1F986}", img: "assets/prizes/ss-duck.png", link: "https://a.co/d/0goRp4kD", kind: "trick", rare: true, chance: 0.01 },
  { name: "Valentine Straw Toppers", short: "Straw Toppers", icon: "\u{1F498}", img: "assets/prizes/ss-straw.png", link: "https://a.co/d/0gFYcTir", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Rainbow Heart Glasses", short: "Heart Glasses", icon: "\u{1F576}\uFE0F", img: "assets/prizes/ss-glasses.png", link: "https://a.co/d/07OuLYJK", kind: "treat", chance: 0.03 },
  { name: "Light-Up Heart Cup", short: "Heart Cup", icon: "\u{1F964}", img: "assets/prizes/ss-cup.png", link: "https://a.co/d/09PUeJjI", kind: "trick", rare: true, chance: 0.01 }
];
// Lucky Leprechaun Hunt Rainbow Wheel (March). Chances (Dec 17, Ms. Ariana): 2 prizes at 5% (stickers / straw toppers), 2 at 3%, 2 rares at 1%, two 100 Sparks slices at 41%.
export const LUCKY_PRIZES = [
  { name: "Lucky Charms Stickers", short: "Stickers", icon: "\u2728", img: "assets/prizes/lh-stickers.png", link: "https://a.co/d/0a5FVTBR", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Shamrock Fidget Spinner", short: "Fidget Spinner", icon: "\u{1F340}", img: "assets/prizes/lh-spinner.png", link: "https://a.co/d/07SkMJpY", kind: "treat", chance: 0.03 },
  { name: "Leprechaun Duck", short: "Lucky Duck", icon: "\u{1F986}", img: "assets/prizes/lh-duck.png", link: "https://a.co/d/0cMF7EM7", kind: "trick", rare: true, chance: 0.01 },
  { name: "Mushroom Straw Toppers", short: "Straw Toppers", icon: "\u{1F344}", img: "assets/prizes/lh-straw.png", link: "https://a.co/d/00IulxA2", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Shamrock Glasses", short: "Shamrock Glasses", icon: "\u{1F576}\uFE0F", img: "assets/prizes/lh-glasses.png", link: "https://a.co/d/0fskExmK", kind: "treat", chance: 0.03 },
  { name: "Shamrock Cup", short: "Shamrock Cup", icon: "\u{1F964}", img: "assets/prizes/lh-cup.png", link: "https://a.co/d/02wZ4yE4", kind: "trick", rare: true, chance: 0.01 }
];
// 🥚 Hoppalotl's Egg Hunt Prize Wheel (April, Ms. Ariana's picks Dec 17): 2 prizes at 5%, 2 at 3%, 2 rares at 1%, two 100 Sparks slices at 41%.
export const SPRING_PRIZES = [
  { name: "Bunny Stickers", short: "Stickers", icon: "\u2728", img: "assets/prizes/sp-stickers.png", link: "https://www.amazon.com/dp/B0GDQVKZGV", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Bunny Squishy", short: "Squishy", icon: "\u{1F430}", img: "assets/prizes/sp-squishy.png", link: "https://www.amazon.com/dp/B0GX19TGK7", kind: "treat", chance: 0.03 },
  { name: "Egg Duck", short: "Egg Duck", icon: "\u{1F986}", img: "assets/prizes/sp-duck.png", link: "https://www.amazon.com/dp/B09VQ1BWF3", kind: "trick", rare: true, chance: 0.01 },
  { name: "Egg Straw Topper", short: "Straw Topper", icon: "\u{1F95A}", img: "assets/prizes/sp-straw.png", link: "https://www.amazon.com/dp/B0HJQND5F2", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Easter Popits", short: "Popits", icon: "\u{1F430}", img: "assets/prizes/sp-popit.png", link: "https://www.amazon.com/dp/B0CRPZFCZF", kind: "treat", chance: 0.03 },
  { name: "Peeps Cup", short: "Peeps Cup", icon: "\u{1F964}", img: "assets/prizes/sp-cup.png", link: "https://www.amazon.com/dp/B0GF8HTWRZ", kind: "trick", rare: true, chance: 0.01 }
];
export const PRIZES = [
  { name: "Ghost Sticker", short: "Ghost Sticker", icon: "\u{1F47B}", img: "assets/prizes/prize-1.png", link: "https://a.co/d/0bfdSD1g", kind: "treat", chance: 0.05 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Ghost Straw Toppers", short: "Straw Ghosts", icon: "\u{1F47B}", img: "assets/prizes/prize-2.png", link: "https://a.co/d/01HySKGX", kind: "treat", chance: 0.05 },
  { name: "Ghost Glass Cup", short: "Ghost Cup", icon: "\u{1F964}", img: "assets/prizes/prize-ghostcup.png", link: "https://a.co/d/08GLsFV6", kind: "trick", rare: true, chance: 0.01 },
  { name: "Holographic Halloween Sticker Pack", short: "Stickers", icon: "\u2728", img: "assets/prizes/prize-3.png", link: "https://a.co/d/08s3F0Kq", kind: "treat", chance: 0.03 },
  { name: "100 Sparks", icon: "\u2728", img: "", link: "", kind: "trick", xp: 100, chance: 0.41 },
  { name: "Ghost Pins", icon: "\u{1F47B}", img: "assets/prizes/prize-4.png", link: "https://a.co/d/015lDXCy", kind: "treat", chance: 0.03 },
  { name: "Pumpkin Duck", icon: "\u{1F986}", img: "assets/prizes/prize-duck.png", link: "https://a.co/d/08xZHuni", kind: "trick", rare: true, chance: 0.01 }
];
/* ---------- Seasons ----------
   Everything that changes between Haunt-O-Ween and Gobble-Palooza. setSeason(cls) is called whenever the class loads. */
export const SEASONS = {
  haunt: { key: "haunt", name: "Haunt-O-Ween", icon: "\u{1F383}", cur: "candy", Cur: "Candy", coin: "\u{1F36C}", basket: "basket",
    boss: "Ghost-olotl", bossImg: "assets/ghostolotl.png", bossIcon: "\u{1F47B}", defeatFlag: "ghostDefeated",
    wheel: "Trick or Treat Wheel", wheelIcon: "\u{1F3A1}", frame: "assets/wheel/wheel-frame.png", treat: "\u{1F7E0} Orange = treats", trick: "\u{1F7E3} purple = tricks",
    colors: { treat: ["#FF9A33", "#E8650E"], trick: ["#6A2BD1", "#4B17A3"] },
    shop: "Candy Shop", bucket: "Ms. Ariana\u2019s Candy Bucket", hatItem: "witchhat", hatFlag: "witchHat", hatGear: "witch", hatName: "Witch\u2019s Hat", hatIcon: "\u{1F9D9}",
    brewItem: "brew", brewName: "Witch\u2019s Brew", brewNames: "Witch\u2019s Brews", brewIcon: "\u{1F9EA}", store: STORE, slices: WHEEL, prizes: PRIZES },
  gobble: { key: "gobble", name: "Gobble-Palooza", icon: "\u{1F983}", cur: "corn", Cur: "Corn", coin: "\u{1F33D}", basket: "cornucopia",
    boss: "Turducken", bossImg: "assets/gobble/turducken.webp", bossIcon: "\u{1F983}", defeatFlag: "turkeyDefeated",
    wheel: "Pie Wheel", wheelIcon: "\u{1F967}", frame: "assets/gobble/pie-wheel-frame.webp", treat: "\u{1F7E0} Pumpkin = treats", trick: "\u{1F534} apple = tricks",
    colors: { treat: ["#F4A640", "#D9731A"], trick: ["#E0443E", "#A61E24"] },
    shop: "Gobble Shop", bucket: "Ms. Ariana\u2019s Cornucopia", hatItem: "pilgrimhat", hatFlag: "pilgrimHat", hatGear: "pilgrim", hatName: "Pilgrim Hat", hatIcon: "\u{1F3A9}",
    brewItem: "pie", brewName: "Pumpkin Pie", brewNames: "Pumpkin Pies", brewIcon: "\u{1F967}", store: GOBBLE_STORE, slices: PIE_WHEEL, prizes: GOBBLE_PRIZES,
    win1: ["\u{1F3F7}\uFE0F an <b>\u201cI Beat the Turducken\u201d sticker</b> for everyone", "\u{1F986} a <b>Thanksgiving outfit</b> for our class Duck"] },
  jingle: { key: "jingle", name: "Jingle Jam", icon: "\u{1F384}", cur: "presents", Cur: "Presents", coin: "\u{1F381}", basket: "tree",
    boss: "Grinch-a-Duck", bossImg: "assets/jingle/grinchaduck.webp", bossIcon: "\u{1F986}", defeatFlag: "grinchDefeated",
    wheel: "Present Wheel", wheelIcon: "\u{1F381}", frame: "assets/jingle/present-wheel-frame.webp", face: { cx: 0.4984, cy: 0.488, r: 0.3094 },
    treat: "\u{1F7E2} Green = treats", trick: "\u{1F534} red = tricks",
    colors: { treat: ["#3FB35F", "#1E7A3A"], trick: ["#E0443E", "#A61E24"] },
    shop: "Jingle Shop", bucket: "The Grinch\u2019s Sack", hatItem: "antlers", hatFlag: "antlersHat", hatGear: "antlers", hatName: "Reindeer Antlers", hatIcon: "\u{1F98C}",
    brewItem: "cocoa", brewName: "Hot Cocoa", brewNames: "Hot Cocoas", brewIcon: "\u2615", store: JINGLE_STORE, slices: PRESENT_WHEEL, prizes: JINGLE_PRIZES,
    win1: ["\u{1F3F7}\uFE0F a <b>\u201cWe Beat the Grinch-a-Duck\u201d sticker</b> for everyone", "\u{1F986} a <b>holiday outfit</b> for our class Duck"] },
  frost: { key: "frost", name: "Frostbite Festival", icon: "\u2744\uFE0F", cur: "snowflakes", Cur: "Snowflakes", coin: "\u2744\uFE0F", basket: "snow globe",
    boss: "Abominable Snowlotl", bossImg: "assets/frost/snowlotl.webp", bossIcon: "\u26C4", defeatFlag: "yetiDefeated",
    wheel: "Blizzard Wheel", wheelIcon: "\u{1F3A1}", frame: "assets/frost/blizzard-wheel-frame.webp", face: { cx: 0.5, cy: 0.485, r: 0.394 },
    treat: "\u{1F535} Ice blue = treats", trick: "\u{1F7E3} purple = tricks",
    colors: { treat: ["#8FD3FF", "#3B8FD9"], trick: ["#9B7BFF", "#5A3DC4"] },
    shop: "Snow Shop", bucket: "The Snowlotl\u2019s Snow Wall", hatItem: "earmuffs", hatFlag: "earmuffsHat", hatGear: "earmuffs", hatName: "Cozy Earmuffs", hatIcon: "\u{1F3A7}",
    brewItem: "cocoa", brewName: "Hot Cocoa", brewNames: "Hot Cocoas", brewIcon: "\u2615", store: FROST_STORE, slices: BLIZZARD_WHEEL, prizes: FROST_PRIZES,
    attackWord: "Throw a snowball", hitWord: "snowball", wall: true, arena: "assets/frost/frost-arena.webp", doubleBrew: true },
  heart: { key: "heart", name: "Sweetheart Showdown", icon: "\u{1F498}", cur: "hearts", Cur: "Hearts", coin: "\u{1F36C}", basket: "candy jar",
    boss: "Heartbreaker-otl", bossImg: "assets/heart/heartbreaker.webp", bossIcon: "\u{1F494}", defeatFlag: "heartDefeated",
    wheel: "Sweetheart Spinner", wheelIcon: "\u{1F3A1}", frame: "assets/heart/sweetheart-wheel-frame.webp", face: { cx: 0.5, cy: 0.487, r: 0.343 },
    treat: "\u{1FA77} Pink = treats", trick: "\u2764\uFE0F red = tricks",
    colors: { treat: ["#FFB3CF", "#F06A9B"], trick: ["#E0344E", "#9E1230"] },
    shop: "Sweet Shop", bucket: "Ms. Ariana\u2019s Candy Jar", hatItem: "cupidcrown", hatFlag: "crownHat", hatGear: "cupidcrown", hatName: "Cupid Crown", hatIcon: "\u{1F451}",
    brewItem: "strawberry", brewName: "Chocolate Strawberry", brewNames: "Chocolate Strawberries", brewIcon: "\u{1F353}", store: HEART_STORE, slices: SWEET_WHEEL, prizes: HEART_PRIZES,
    arena: "assets/heart/heart-arena.webp", doubleBrew: true },
  lucky: { key: "lucky", name: "Lucky Leprechaun Hunt", icon: "\u{1F340}", cur: "coins", Cur: "Coins", coin: "\u{1FA99}", basket: "pot of gold",
    boss: "Lepre-quack", bossImg: "assets/lucky/leprequack.webp", bossIcon: "\u{1F986}", defeatFlag: "luckyDefeated",
    wheel: "Rainbow Wheel", wheelIcon: "\u{1F308}", frame: "assets/lucky/wheel-lucky.webp", face: { cx: 0.5, cy: 0.5, r: 0.37 },
    treat: "\u{1F7E2} Green = treats", trick: "\u{1F7E1} gold = tricks",
    colors: { treat: ["#4FC36B", "#1F8A3C"], trick: ["#F5C842", "#C9901A"] },
    shop: "Lucky Shop", bucket: "Ms. Ariana\u2019s Pot of Gold", hatItem: "luckyhat", hatFlag: "luckyHat", hatGear: "luckyhat", hatName: "Leprechaun Hat", hatIcon: "\u{1F3A9}",
    brewItem: "charms", brewName: "Lucky Charms", brewNames: "bowls of Lucky Charms", brewIcon: "\u{1F963}", store: LUCKY_STORE, slices: RAINBOW_WHEEL, prizes: LUCKY_PRIZES,
    arena: "assets/lucky/arena-lucky.webp", doubleBrew: true },
  spring: { key: "spring", name: "Hoppalotl\u2019s Egg Hunt", icon: "\u{1F95A}", cur: "painted eggs", Cur: "Painted eggs", coin: "\u{1F95A}", basket: "Easter basket",
    boss: "Hoppalotl", bossImg: "assets/spring/hoppalotl.webp", bossIcon: "\u{1F430}", defeatFlag: "springDefeated",
    wheel: "Egg Hunt Wheel", wheelIcon: "\u{1F95A}", frame: "assets/spring/wheel-spring.webp", face: { cx: 0.503, cy: 0.489, r: 0.356 },
    treat: "\u{1FA77} Pink = treats", trick: "\u{1F7E2} mint = tricks",
    colors: { treat: ["#FFB3D1", "#F06AA0"], trick: ["#A8EBD2", "#3FB38A"] },
    shop: "Bunny Shop", bucket: "Ms. Ariana\u2019s Egg Basket", hatItem: "bunnyears", hatFlag: "bunnyHat", hatGear: "bunnyears", hatName: "Bunny Ears", hatIcon: "\u{1F430}",
    brewItem: "chocbunny", brewName: "Chocolate Bunny", brewNames: "Chocolate Bunnies", brewIcon: "\u{1F36B}", store: SPRING_STORE, slices: EGG_WHEEL, prizes: SPRING_PRIZES,
    arena: "assets/spring/arena-spring.webp", doubleBrew: true, shield: true }
};
// Real-life prizes for beating the season's boss the first time (Oct 29: the Turducken). Shown on the student battle card, the Battle Area and the console.
export function win1HTML(S, done) {
  if (!S || !S.win1 || !S.win1.length) return "";
  return '<p class="arena-foot" style="margin-top:6px;">' + (done ? "\u{1F381} <b>Real prizes coming:</b> " : "\u{1F381} <b>Beat the " + S.boss + " the first time for real prizes:</b> ") + S.win1.join(" and ") + "!</p>";
}
export function seasonOf(cls) { return isSpring(cls) ? SEASONS.spring : isLucky(cls) ? SEASONS.lucky : isHeart(cls) ? SEASONS.heart : isFrost(cls) ? SEASONS.frost : isJingle(cls) ? SEASONS.jingle : isGobble(cls) ? SEASONS.gobble : SEASONS.haunt; }
export let SEASON = SEASONS.haunt;
export function setSeason(cls) { SEASON = seasonOf(cls); BOOST_CLS = cls; return SEASON; }
/* ---------- ⚡ Subject Boost (Oct 25) ----------
   Ms. Ariana picks subjects to be worth ×2 or ×3 for one week: cls.boost = { week: "<Monday>", subs: { r: 2, m: 3 } }.
   It turns itself off when a new week starts. The boost ONLY adds bonus to: candy / event currency, mini event tickets
   and event progress (potion ingredients, Reading Map). The real XP (daily goal, Weekly Door, Vault, core subjects,
   Season Pass, Hero Quest, records, badges, console numbers) is never boosted. */
let BOOST_CLS = null;
const plusDays = (iso, n) => { const [y, m, d] = String(iso).split("-").map(Number), x = new Date(y, m - 1, d + n);
  return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
export const boostOn = cls => { const b = cls && cls.boost; return !!(b && b.week === weekKey(cls) && b.subs && Object.values(b.subs).some(v => Number(v) > 1)); };
// How much one subject counts on a date (1 when no boost covers it)
export function boostMult(cls, sub, date) {
  cls = cls || BOOST_CLS; if (!boostOn(cls)) return 1;
  const wk = cls.boost.week; if (date && (date < wk || date > plusDays(wk, 6))) return 1;
  return Math.max(1, Math.min(3, Number(cls.boost.subs[sub]) || 1));
}
// The extra (bonus) XP a day's subjects earn from the boost
export function boostExtra(st, cls, date) {
  cls = cls || BOOST_CLS; if (!boostOn(cls)) return 0;
  const sub = ((((st && st.xpHist) || {})[date] || {}).sub) || {};
  return Math.round(Object.keys(cls.boost.subs).reduce((n, k) => n + (boostMult(cls, k, date) - 1) * (Number(sub[k]) || 0), 0));
}
/* ---------- ⏳ Countdown (Oct 25): cls.countdown = { on, title, at: ISO time } ----------
   Shows "starts in 2 days, 5 hours" on every student's page until the time comes, then hides itself. */
export function countdownLeft(at) {
  const ms = new Date(at).getTime() - Date.now(); if (!(ms > 0)) return "";
  const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
  const p = (n, w) => n + " " + w + (n === 1 ? "" : "s");
  return d ? p(d, "day") + ", " + p(h, "hour") : h ? p(h, "hour") + ", " + p(mm, "minute") : p(Math.max(1, mm), "minute");
}
export function countdownHTML(cls) {
  const c = cls && cls.countdown; if (!c || !c.on || !c.at) return "";
  const left = countdownLeft(c.at); if (!left) return "";
  return '<div class="countdown"><span class="cdic">\u23F3</span><div><b>' + esc(c.title || "Something fun") + '</b> starts in<span class="cdleft" data-cdat="' + esc(c.at) + '">' + left + "</span></div></div>";
}
export function boostHTML(cls) {
  if (!boostOn(cls)) return "";
  const N = { m: "Math", f: "Fast Math", r: "Reading", w: "Writing", l: "Language", v: "Vocabulary", sc: "Science", ss: "Social Studies" };
  const list = Object.entries(cls.boost.subs).filter(([, v]) => Number(v) > 1).map(([k, v]) => "<b>" + (N[k] || k) + " \u00d7" + v + "</b>");
  return '<div class="boostbar">\u26A1 <b>Subject Boost this week:</b> ' + list.join(", ") + " \u2014 worth extra " + (SEASON.cur || "candy") + ", event tickets and event progress!</div>";
}
export function prizeSlices() { return SEASON.prizes.map(p => Object.assign({}, p, { label: p.short || p.name })); }
// A slice's chance: its own `chance` if set, 5% if rare, otherwise an equal share of what's left.
export function sliceChances(slices) {
  // empty = a prize slot not filled in yet: it can never be won.
  const fixed = slices.map(s => (s.empty ? 0 : s.chance != null ? s.chance : s.rare ? RARE_CHANCE : null));
  const used = fixed.reduce((n, c) => n + (c || 0), 0), open = fixed.filter(c => c == null).length;
  return fixed.map(c => (c != null ? c : Math.max(0, 1 - used) / open));
}
export function pickSlice(slices) {
  const w = sliceChances(slices);
  let r = Math.random(), i = 0;
  for (; i < w.length - 1; i++) { if (r < w[i]) break; r -= w[i]; }
  return i;
}
// Where the wheel face sits inside the frame picture (fractions of the picture's width/height).
const WHEEL_FACE = { cx: 0.4960, cy: 0.4577, r: 0.3732 };
export function wheelSVG(slices) {
  const n = slices.length, step = 360 / n;
  const pt = (deg, r) => { const t = (deg - 90) * Math.PI / 180; return [(r * Math.cos(t)).toFixed(2), (r * Math.sin(t)).toFixed(2)]; };
  let g = "";
  slices.forEach((s, i) => {
    const a0 = i * step - step / 2, a1 = a0 + step, [x0, y0] = pt(a0, 101), [x1, y1] = pt(a1, 101);
    g += '<path d="M0 0 L' + x0 + " " + y0 + " A101 101 0 0 1 " + x1 + " " + y1 + ' Z" fill="url(#' + (s.kind === "trick" ? "wp" : "wo") + ')" stroke="#1d1024" stroke-width="1.1"/>';
    if (s.rare) {
      const [a, b] = pt(a0 + 1.5, 97), [c, d] = pt(a1 - 1.5, 97), [e, f] = pt(a1 - 1.5, 24), [gx, gy] = pt(a0 + 1.5, 24);
      g += '<path d="M' + gx + " " + gy + " L" + a + " " + b + " A97 97 0 0 1 " + c + " " + d + " L" + e + " " + f + ' Z" fill="none" stroke="#FFD34D" stroke-width="2.2" stroke-linejoin="round" opacity=".95"/>';
    }
    // icon near the rim, name running along the slice from the centre outwards
    const long = s.label.length > (s.img ? 7 : 9), ly = s.img ? -42 : -50, lw = s.img ? 38 : 50;
    const pic = s.img ? '<image href="' + esc(s.img) + '" x="-17" y="-99" width="34" height="34" preserveAspectRatio="xMidYMid meet"/>'
      : '<text x="0" y="-84" text-anchor="middle" dominant-baseline="middle" font-size="14">' + s.icon + "</text>";
    g += '<g transform="rotate(' + (i * step) + ')">' + pic +
      (s.rare ? '<text x="0" y="-26" text-anchor="middle" dominant-baseline="middle" font-size="8">\u2728</text>' : "") +
      '<text transform="translate(0 ' + ly + ') rotate(-90)" x="0" y="0" text-anchor="middle" dominant-baseline="middle" class="wlabel" font-size="9"' +
      (long ? ' textLength="' + lw + '" lengthAdjust="spacingAndGlyphs"' : "") + ">" + esc(s.label) + "</text></g>";
  });
  return '<svg class="wheeldisk" viewBox="-102 -102 204 204" aria-hidden="true"><defs>' +
    '<radialGradient id="wo" cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse"><stop offset="0.2" stop-color="' + SEASON.colors.treat[0] + '"/><stop offset="1" stop-color="' + SEASON.colors.treat[1] + '"/></radialGradient>' +
    '<radialGradient id="wp" cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse"><stop offset="0.2" stop-color="' + SEASON.colors.trick[0] + '"/><stop offset="1" stop-color="' + SEASON.colors.trick[1] + '"/></radialGradient>' +
    '<filter id="wgrain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
    "</defs>" + g + '<circle r="101" fill="#000" filter="url(#wgrain)" opacity=".9" style="mix-blend-mode:multiply"/></svg>';
}
export function wheelHTML(slices, rotation, extra) {
  const f = SEASON.face || WHEEL_FACE;   // each event's frame can set its own face spot
  return '<div class="wheel' + (extra ? " " + extra : "") + '"><div class="wheelspin" style="left:' + (f.cx * 100) + "%;top:" + (f.cy * 100) + "%;width:" + (f.r * 200) + "%;height:" + (f.r * 200) +
    "%;transform:translate(-50%,-50%) rotate(" + (rotation || 0) + 'deg);">' + wheelSVG(slices) + "</div>" +
    '<img class="wheelframe" src="' + SEASON.frame + '" alt="' + SEASON.wheel + '"></div>';
}
// Rotation (degrees) that lands slice i under the pointer, after several full turns from `from`.
export function spinTo(i, n, from) {
  const step = 360 / n, jitter = (Math.random() - 0.5) * step * 0.7;
  const target = (360 - i * step + jitter) % 360;
  const base = Math.ceil(((from || 0) + 1) / 360) * 360;
  return base + 5 * 360 + target;
}


/* ---------- Ms. Ariana's Candy Bucket ----------
   Finalizing a day in Haunt-O-Ween Mode adds 50 candy for every student who missed 120 XP.
   Students can steal from it on the wheel; the teacher spends it to heal the Ghost-olotl. */
export const BUCKET_PER_MISS = 50;
export function bucketState(cls, students) {
  const earned = Math.max(0, Number(cls && cls.bucketEarned) || 0);
  const spent = Math.max(0, Number(cls && cls.bucketSpent) || 0);
  const stolen = students.reduce((n, s) => n + (Number(s.stolen) || 0), 0);
  return { earned, spent, stolen, left: Math.max(0, earned - spent - stolen), rate: Math.max(1, Number(cls && cls.healRate) || 1) };
}
// The Grinch's Sack (Jingle Jam's bucket). assets/jingle/grinch-sack.webp is used if it's there; otherwise a drawn sack.
export const SACK_IMG = "assets/jingle/grinch-sack.webp";
export function sackHTML(n) {
  const peek = Math.min(5, n > 0 ? Math.max(1, Math.round(n / 150)) : 0);
  const gifts = ["\u{1F381}", "\u{1F381}", "\u2B50", "\u{1F381}", "\u{1F36C}"].slice(0, peek)
    .map((g, i) => '<span class="sgift" style="left:' + [50, 36, 64, 43, 57][i] + "%;top:" + [24, 26, 24, 17, 18][i] + '%">' + g + "</span>").join("");
  return '<div class="basket sack giant" title="' + n.toLocaleString() + ' presents"><span class="candycount">\u{1F381} ' + n.toLocaleString() + "</span>" +
    '<span class="sackbox">' + gifts +
    '<img src="' + SACK_IMG + '" alt="" onerror="this.remove()">' +
    '<svg class="sackdraw" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="sk" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#7CCB5A"/><stop offset="1" stop-color="#2F6B2A"/></radialGradient></defs>' +
    '<path d="M38 34 C20 50 14 78 22 98 C30 114 90 114 98 98 C106 78 100 50 82 34 Z" fill="url(#sk)" stroke="#1C3F1A" stroke-width="3"/>' +
    '<path d="M36 34 Q60 44 84 34 L80 26 Q60 34 40 26 Z" fill="#C8202C" stroke="#7A0F16" stroke-width="2.5"/>' +
    '<path d="M44 60 q6 -4 12 0 M64 60 q6 -4 12 0" stroke="#1C3F1A" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M50 78 q10 -6 20 0" stroke="#1C3F1A" stroke-width="3" fill="none" stroke-linecap="round"/></svg></span></div>';
}
export function bucketHTML(cls, students) {
  if (isFrost(cls)) {   // Frostbite Festival: the Snowlotl's snow wall instead of a bucket
    const w = bossState(cls, students).wall;
    return '<div class="bigbucket"><p class="bb-title">' + SEASON.bucket + "</p>" + (w && w.left > 0 ? wallHTML(w, true) : '<p class="bb-sub" style="font-size:15px;">\u2705 No wall right now \u2014 every snowball hits the Snowlotl!</p>') +
      '<p class="bb-sub">+' + WALL_BLOCK + " HP of wall for every student who misses " + goalXP(cls) + " XP \u00b7 break it to hurt the Snowlotl</p></div>";
  }
  const b = bucketState(cls, students);
  return '<div class="bigbucket"><p class="bb-title">' + SEASON.bucket + "</p>" + (SEASON.key === "jingle" ? sackHTML(b.left) : SEASON.key === "heart" ? jarHTML(b.left, "giant") : SEASON.key === "lucky" ? potHTML(b.left, "giant") : SEASON.key === "spring" ? eggBasketHTML(b.left, "giant") : basketHTML(b.left, "giant")) +
    '<p class="bb-sub">+' + BUCKET_PER_MISS + " for every student who misses " + goalXP(cls) + " XP</p></div>";
}

/* ---------- Finalizing a day ----------
   Returns what finalizing day d would do: who missed, who disappears because of it. */
export function finalizePreview(cls, students, d) {
  const rec = recordedDays(cls), withDay = Object.assign({}, cls, { recorded: rec.map((v, i) => v || i === d) });
  const before = Object.assign({}, cls, { recorded: rec.map((v, i) => v && i !== d) });
  const team = students.filter(s => s.companionId);
  const missed = team.filter(s => { const v = arr5(s.status, "")[d]; return v !== "c" && v !== "e"; });
  const died = team.filter(s => simulate(s, before).alive && !simulate(s, withDay).alive);
  // still at full health once this day counts (these are the students to reward)
  const full = team.filter(s => { const x = simulate(s, withDay); return x.alive && x.health >= MAX_HP; });
  return { missed, died, full, candy: eventMode(cls) ? missed.length * BUCKET_PER_MISS : 0 };
}
// Calendar date (YYYY-MM-DD) of weekday d in the current school week.
export function dateOfDay(d) {
  const now = new Date(), wd = now.getDay(), toMon = wd === 0 ? -6 : wd === 6 ? -5 : 1 - wd;   // weekends belong to the week just finished
  const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + toMon);
  const x = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + d);
  return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
}

/* ---------- Save check ----------
   Firebase's save rules (firestore.rules) are strict about what a student's save looks like. These copy the
   rules' checks so we can say WHY a save was refused, and find (and repair) student data the rules can't read. */
const NUM_FIELDS = ["attackTotal", "dmgTotal", "extraAttacks", "brews", "spins", "candySpent", "candyBank", "candyBonus", "stolen", "doorXP", "doorEggs",
  "pullsUsed", "legendaryUsed", "legendaryPulls", "xpSpent", "xpReleased", "turkeyAtk", "grinchAtk", "yetiAtk", "heartAtk", "luckyAtk", "springAtk", "xpPrize", "cpSpent", "cpEarned"];
const LIST5 = { attacks: v => v === true || v === false, status: v => typeof v === "string", xp: v => v === null || typeof v === "number",
  lunchXp: v => v === null || typeof v === "number", early: v => v === true || v === false };
// Problems in one student's saved data, and the fixed values (only what needs changing).
export function saveProblems(s, cls) {
  const out = [], fix = {};
  NUM_FIELDS.forEach(k => { if (k in s && typeof s[k] !== "number") { out.push(k + " is " + JSON.stringify(s[k]) + " (should be a number)"); fix[k] = s[k] != null && !isNaN(Number(s[k])) ? Math.max(0, Math.round(Number(s[k]))) : k === "dmgTotal" ? (Number(s.attackTotal) || 0) * baseDamage(cls) : 0; } });
  Object.entries(LIST5).forEach(([k, ok]) => {
    if (!(k in s)) return;
    const v = s[k], fill = k === "status" ? "" : k === "xp" || k === "lunchXp" ? null : false;
    if (!Array.isArray(v) || v.length !== 5 || !v.every(ok)) {
      out.push(k + " is " + JSON.stringify(v));
      fix[k] = [0, 1, 2, 3, 4].map(i => { const x = Array.isArray(v) ? v[i] : undefined; return ok(x) ? x : k === "xp" || k === "lunchXp" ? (x == null || isNaN(Number(x)) ? null : Number(x)) : k === "status" ? (x ? String(x) : "") : !!x; });
      fix[k] = fix[k].map(x => (x === undefined ? fill : x));
    }
  });
  ["purchases", "spinLog", "themeEggs", "goalEggs", "ideas", "roomBuys"].forEach(k => { if (k in s && !Array.isArray(s[k])) { out.push(k + " is not a list"); fix[k] = []; } });
  return { problems: out, fix };
}
// Why Firebase would refuse this attack save (empty = it should be allowed). Mirrors studentAttack() in firestore.rules.
export function attackRefusal(s, data, cls) {
  const was = (k, d) => (k in s ? s[k] : d), now = (k, d) => (k in data ? data[k] : was(k, d)), eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const why = [], sn = seasonOf(cls).key, F5 = [false, false, false, false, false], dmg = Number(cls && cls.bossDmg) || 50;
  if (!eventMode(cls)) why.push("no event mode is on");
  const allowed = ["attacks", "attackTotal", "dmgTotal", "extraAttacks", "brews", "turkeyAtk", "grinchAtk", "yetiAtk", "heartAtk", "luckyAtk", "springAtk"];
  Object.keys(data).forEach(k => { if (!allowed.includes(k) && !eq(data[k], s[k])) why.push("the save changes " + k); });
  [["gobble", "turkeyAtk"], ["jingle", "grinchAtk"], ["frost", "yetiAtk"], ["heart", "heartAtk"], ["lucky", "luckyAtk"], ["spring", "springAtk"]].forEach(([k, f]) => {
    if (sn === k ? now(f, 0) !== was(f, 0) + 1 : !eq(now(f, 0), was(f, 0))) why.push(f + " count is off"); });
  const usedBrew = now("brews", 0) === was("brews", 0) - 1 && was("brews", 0) > 0;
  if (!usedBrew && !eq(now("brews", 0), was("brews", 0))) why.push("brews don't match");
  const oldA = i => (Array.isArray(s.attacks) && s.attacks[i] === true), newA = i => (Array.isArray(now("attacks", [])) && now("attacks", [])[i] === true);
  const extraOk = eq(now("attacks", F5), was("attacks", F5)) && now("extraAttacks", 0) === was("extraAttacks", 0) - 1 && was("extraAttacks", 0) > 0;
  let flips = 0, slots = true;
  for (let i = 0; i < 5; i++) { if (newA(i) !== oldA(i)) { flips++; if (!(newA(i) && !oldA(i) && hitOn(s, i, cls))) slots = false; } }
  const dayOk = eq(now("extraAttacks", 0), was("extraAttacks", 0)) && Array.isArray(now("attacks", [])) && now("attacks", []).length === 5 && slots && flips === 1;
  if (!extraOk && !dayOk) why.push("no unused 120 day or extra attack matches (attacks " + JSON.stringify(s.attacks) + ", status " + JSON.stringify(s.status) + ", extra " + JSON.stringify(s.extraAttacks) + ")");
  if (now("attackTotal", 0) !== was("attackTotal", 0) + 1) why.push("attackTotal is off");
  const hatK = { spring: "bunnyHat", lucky: "luckyHat", heart: "crownHat", frost: "earmuffsHat", jingle: "antlersHat", gobble: "pilgrimHat" }[sn] || "witchHat";
  const want = was("dmgTotal", was("attackTotal", 0) * dmg) + dmg + (was(hatK, false) === true ? 5 : 0) + (usedBrew ? (sn === "frost" || sn === "heart" || sn === "lucky" || sn === "spring" ? dmg : 10) : 0);
  if (now("dmgTotal", 0) !== want) why.push("damage " + now("dmgTotal", 0) + " should be " + want);
  return why;
}
