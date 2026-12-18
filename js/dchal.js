/* ---------- 🏁 Daily Challenges (Dec 2, Ms. Ariana) ----------
   One challenge a day, the SAME for the whole class. She plans them by day on the console (cls.dcp = { "YYYY-MM-DD": key }),
   announces it in Morning mode (a "Daily Challenge" step on the projector), and every student sees their own progress in a
   tall card in the LEFT margin of their page all day (a small button they can open on narrow screens).
   Every challenge is about earning XP and closing rings through the day. No time-of-day pressure.
   Student save (one per challenge day, when they cross the finish): dc = { d: day, k: key, fin: time, won: true|false } + the reward.
   Next morning's Shoutouts list who won / finished (dcShoutGroups). No new reads: class doc + the students' own saves.

   🦆 #1 DUCK DASH: race our class duck up the track.
     · You move with your XP (most of the track); the last stretch opens only with all 3 rings. Finish = 120 XP + 3 rings.
     · The duck runs at YOUR usual pace: your own morning / lunch / end-of-day XP from your last 10 school days
       (a steady class pace if there isn't enough yet). He naps at lunch.
     · Every ring you close drops a banana peel: the duck slips back 12 XP.
     · Beat him: 50 Stardust (Friday: 50 Pearls). Finish after him: 20 Stardust (Friday: 20 Pearls).

   🐾 #2 NEBBLE RACE: race your OWN Nebble (your buddy) along the moon path to the landing pad.
     · Same finish (120 XP + 3 rings) and the same fair pace (your usual day; it naps at lunch).
     · Every ring you close tosses a space snack: your Nebble stops to munch and falls back 12 XP.
     · No Nebble yet on race day: the free starter picker opens and stays open until they pick one.
     · Beat it: 50 Stardust (Friday: 50 Pearls) and the NEXT school day your Nebble wears the Star Racer Crown everywhere
       and follows you around your Keep all day. First win: the Space Snack Jar for My Room. Finish after it: 20. */
import { esc, companionOf, HEAD_FNS } from "./game.js?v=20261218k";
import { azToday, azNow, BOSS2_LIST, family, creature } from "./collect.js?v=20261218a";
import { portalDay, addDays } from "./doors.js?v=20261218k";
import { chestHTML } from "./chest.js?v=20261214x";
import { icePicks, iceSave, icePending, iceFill, icePicker, iceTower, flavorName, ICE_MAX, ICE_NEED, ICE_XP } from "./icecream.js?v=20261214x";
import { snPicks, snSave, snPending, snFill, snPicker, snowView, snBalls, snHatName, snScarfName } from "./snowbuild.js?v=20261214x";
import { ggPicks, ggSave, ggPending, ggFill, ggPicker, gardenView, ggColorName } from "./garden.js?v=20261214x";
import { hbPick, hbSave, hbPicker, balloonView, hbColorName } from "./balloon.js?v=20261214x";
import { petsOf, ownedOf, NEB, nebImg, nebHappy, setNebRace, NEB_CROWN } from "./pets.js?v=20261218k";

const CA = "assets/challenge/";
export const CHALLENGES = {
  duck: { name: "Duck Dash", short: "Race our class duck to 120 XP + all 3 rings!", win: 50, fin: 20, beat: "beat the duck", room: "shelf_ddflag", roomName: "Checkered Flag", pill: "dd-duck-run" },
  vol: { name: "Volcano Eruption", short: "Heat up your volcano with XP, set 3 fire gems with your rings, then ERUPT!", win: 40, fin: 40, beat: "made their volcano erupt", room: "shelf_volamp", roomName: "Lava Lamp", build: true, pillImg: "assets/volcano/gem.webp" },
  dragon: { name: "Dragon Egg", short: "Pick your dragon egg, keep it warm with XP and crack it with your rings: 120 XP + all 3 rings = it HATCHES!", win: 40, fin: 40, beat: "hatched a dragon", room: "shelf_dragon", roomName: "Dragon Plush", build: true, pillImg: "assets/dragon/egg-red.webp" },
  claw: { name: "Claw Machine", short: "Every 20 XP earns a token: tap GRAB and try to win a prize capsule! Every ring is a sure win: 120 XP + all 3 rings and the GOLDEN capsule drops!", win: 40, fin: 40, beat: "won the golden capsule", room: "shelf_claw", roomName: "Mini Claw Machine", build: true, pillImg: "assets/claw/token.webp" },
  comeback: { name: "Comeback Day", short: "Beat your XP from your last day! 120 XP + all 3 rings + more XP than last time = COMEBACK!", win: 40, fin: 40, beat: "beat their last day", room: "", build: true, pillImg: "assets/special/hat.webp" },
  balance: { name: "Balance Day", short: "Close all 3 rings with at least 30 XP in EVERY subject (and 120 XP) = BALANCED!", win: 40, fin: 40, beat: "balanced every subject", room: "", build: true, pillImg: "assets/special/hat.webp" },
  lightup: { name: "Class Light-Up", short: "Every ring anyone closes lights part of the class poster! 120 XP + all 3 rings lights up your part.", win: 40, fin: 40, beat: "lit up the class poster", room: "", build: true, pillImg: "assets/special/hat.webp" },
  champion: { name: "Challenge Champion", short: "Beat your best Daily Challenge day so far! 120 XP + all 3 rings + more XP than your best = CHAMPION!", win: 40, fin: 40, beat: "became Challenge Champion", room: "", build: true, pillImg: "assets/special/hat.webp" },
  squishy: { name: "Squishy Blind Box", short: "Pick your box color! Every 30 XP opens a mystery box and every ring opens a GOLDEN box (rare squishies!): 120 XP + all 3 rings = the SECRET golden glitter dumpling!", win: 40, fin: 40, beat: "found the secret squishy", room: "shelf_squishy", roomName: "Squishy Pile", build: true, pillImg: "assets/squishy/dumpling.webp" },
  fish: { name: "Fishing Trip", short: "Pick your bait, cast your line with XP and reel in 3 fish with your rings: 120 XP + all 3 rings and you catch the GOLDEN FISH!", win: 40, fin: 40, beat: "caught the golden fish", room: "shelf_fishbowl", roomName: "Golden Fish Bowl", build: true, pillImg: "assets/fish/fish1.webp" },
  ghost: { name: "Ghost Catcher", short: "Charge your lantern with XP and catch a friendly ghost in a jar with every ring: 120 XP + all 3 rings = GHOST PARTY!", win: 40, fin: 40, beat: "threw a ghost party", room: "shelf_ghostjar", roomName: "Ghost in a Jar", build: true, pillImg: "assets/ghost/ghost.webp" },
  whack: { name: "Whack-a-Boss", short: "Every 30 XP and every ring earns 5 seconds of Whack-a-Boss: bop the bosses we beat! 120 XP + all 3 rings to finish (your best score counts)!", win: 40, fin: 40, beat: "won Whack-a-Boss", room: "shelf_hammer", roomName: "Golden Hammer Trophy", build: true, pillImg: "assets/whack/hammer.webp" },
  puzzle: { name: "Puzzle Picture", short: "Put together today's SECRET picture! Every 20 XP places a piece and each ring places a golden piece: 120 XP + all 3 rings and the picture comes to life!", win: 40, fin: 40, beat: "finished the secret puzzle", room: "shelf_puzzle", roomName: "Framed Puzzle", build: true, pillImg: "assets/chest/puzzle.webp" },
  star: { name: "Star Map", short: "Pick a constellation, light up its stars with your XP and send 3 shooting stars with your rings: 120 XP + all 3 rings and the whole picture glows!", win: 40, fin: 40, beat: "lit up a constellation", room: "shelf_starlamp", roomName: "Star Night-Light", build: true, pillImg: "assets/star/star.webp" },
  sand: { name: "Sandcastle", short: "Build your sandcastle with XP (3 layers, 40 XP each) and decorate it with your rings (moat, flag, crab friend): 120 XP + all 3 rings!", win: 40, fin: 40, beat: "built a sandcastle", room: "shelf_sandjar", roomName: "Sandcastle in a Jar", build: true, pillImg: "assets/sand/bucket.webp" },
  castle: { name: "Castle Build", short: "Pick your banner color, gather stones with XP and build your castle with your rings (walls, towers, roofs): 120 XP + all 3 rings = FIREWORKS!", win: 40, fin: 40, beat: "built a castle", room: "shelf_castle", roomName: "Toy Castle", build: true, pillImg: "assets/castle/tower.webp" },
  cookie: { name: "Cookie Bake", short: "Pick your frosting, heat the oven with XP and build your cookie with your rings (dough, chips, BAKE): 120 XP + all 3 rings!", win: 40, fin: 40, beat: "baked a cookie", room: "shelf_cookie", roomName: "Cookie Jar", build: true, pillImg: "assets/cookie/baked.webp" },
  dig: { name: "Treasure Dig", short: "Dig up the beach with your XP (tap a sand pile for every dig) and dig the 3 X’s with your rings: 120 XP + all 3 rings = TREASURE!", win: 40, fin: 40, beat: "found the buried treasure", room: "shelf_map", roomName: "Map in a Bottle", build: true, pillImg: "assets/dig/x.webp" },
  potion: { name: "Potion Lab", short: "Pick your potion color, heat the cauldron with XP and add 3 magic ingredients with your rings: 120 XP + all 3 rings!", win: 40, fin: 40, beat: "brewed a potion", room: "shelf_potion", roomName: "Potion Bottle", build: true, pillImg: "assets/potion/cauldron-purple.webp" },
  pizza: { name: "Pizza Party", short: "Heat the oven with XP and build your pizza with your rings (sauce, cheese, YOUR topping): 120 XP + all 3 rings!", win: 40, fin: 40, beat: "baked a pizza", room: "shelf_pizza", roomName: "Pizza Box", build: true, pillImg: "assets/pizza/pep.webp" },
  bot: { name: "Build-a-Bot", short: "Pick your robot’s color, charge its battery with XP and build it with your rings: 120 XP + all 3 rings = POWER ON!", win: 40, fin: 40, beat: "powered on their robot", room: "shelf_bot", roomName: "Mini Robot", build: true, pillImg: "assets/bot/head-teal.webp" },
  rocket: { name: "Rocket Launch", short: "Pick your rocket’s color, fill the fuel with XP and build it with your rings: 120 XP + all 3 rings = BLAST OFF!", win: 40, fin: 40, beat: "blasted off", room: "shelf_rocket", roomName: "Toy Rocket", build: true, pillImg: "assets/rocket/nose-red.webp" },
  bean: { name: "Beanstalk", short: "Pick your magic bean, grow a beanstalk with XP and sprout 3 big leaves with your rings: 120 XP + all 3 rings!", win: 40, fin: 40, beat: "reached the cloud castle", room: "shelf_beanjar", roomName: "Magic Bean Jar", build: true, pillImg: "assets/beanstalk/bean-gold.webp" },
  mountain: { name: "Mountain Climb", short: "Climb the mountain with your XP and set up 3 base camps with your rings: 120 XP + all 3 rings!", win: 40, fin: 40, beat: "reached the summit", room: "shelf_summit", roomName: "Summit Trophy", build: true, pillImg: "assets/mountain/flag.webp" },
  balloon: { name: "Hot Air Balloon", short: "Pick your balloon’s colors, fill it with XP and drop 3 sandbags with your rings: 120 XP + all 3 rings!", win: 40, fin: 40, beat: "flew their balloon", room: "shelf_balloon", roomName: "Mini Balloon", build: true, pillImg: "assets/balloon/envc-rainbow.webp" },
  garden: { name: "Garden Grow", short: "Grow your own flower with XP and bloom 3 flowers with your rings: 120 XP + all 3 rings!", win: 40, fin: 40, beat: "grew a full garden", room: "shelf_sunflower", roomName: "Potted Sunflower", build: true, pillImg: "assets/garden/fl-pink.webp" },
  snow: { name: "Snowman Build", short: "Roll 3 snowballs with your XP and dress your snowman with your rings: 120 XP + all 3 rings!", win: 40, fin: 40, beat: "built a snowman", room: "shelf_snowglobe", roomName: "Snow Globe", build: true, pillImg: "assets/snowbuild/h-tophat.webp" },
  ice: { name: "Ice Cream Stack", short: "Build your own ice cream tower: 120 XP (6 scoops) + all 3 rings!", win: 40, fin: 40, beat: "built a full tower", room: "shelf_icsundae", roomName: "Sundae Jar", build: true, pillImg: "assets/icecream/s-strawberry.webp" },
  baby: { name: "Bubble’s Baby Swim", short: "Race your baby axolotl up the reef stream: 120 XP + all 3 rings!", win: 50, fin: 20, beat: "beat their baby axolotl", room: "shelf_bbclam", roomName: "Golden Clam", pill: "bb-bubble" },
  neb: { name: "Nebble Race", short: "Race your own Nebble to the landing pad: 120 XP + all 3 rings!", win: 50, fin: 20, beat: "beat their Nebble", room: "shelf_nrjar", roomName: "Space Snack Jar", pill: "nr-snack" }
};
const GOAL = 120, PEEL = 12;
/* 🏎️ Dec 2 (Ms. Ariana): beat the duck and your companion wears the red Racing Headband all of the NEXT school day
   (only from winning Duck Dash). Saved with the win: dcWear = { d: next school day, k: "duck" }.
   👑 Win the Nebble Race: dcWear = { d, k: "neb", nb: that Nebble } and pets.js puts the Star Racer Crown on it. */
export const WEAR = { duck: { img: CA + "dd-headband.webp", name: "Racing Headband" }, baby: { img: CA + "bb-goggles.webp", name: "Swim Goggles" }, ice: { img: "assets/icecream/hat.webp", name: "Sprinkle Scoop Hat" }, vol: { img: "assets/volcano/hat.webp", name: "Volcano Explorer Hat" }, snow: { img: "assets/snowbuild/hat.webp", name: "Snowflake Beanie" }, garden: { img: "assets/garden/hat.webp", name: "Flower Crown" }, balloon: { img: "assets/balloon/hat.webp", name: "Aviator Cap" }, mountain: { img: "assets/mountain/hat.webp", name: "Explorer Beanie" }, bean: { img: "assets/beanstalk/hat.webp", name: "Leafy Sprout Cap" }, rocket: { img: "assets/rocket/hat.webp", name: "Rocket Cone Hat" }, pizza: { img: "assets/pizza/hat.webp", name: "Chef Hat" }, bot: { img: "assets/bot/hat.webp", name: "Robot Antenna Headband" }, dragon: { img: "assets/dragon/hat.webp", name: "Dragon Horns Headband" }, potion: { img: "assets/potion/hat.webp", name: "Wizard Hat" }, cookie: { img: "assets/cookie/hat.webp", name: "Baker’s Bandana" }, castle: { img: "assets/castle/hat.webp", name: "Little Crown" }, sand: { img: "assets/sand/hat.webp", name: "Sun Visor" }, star: { img: "assets/star/hat.webp", name: "Starry Nightcap" }, puzzle: { img: "assets/puzzle/hat.webp", name: "Puzzle Piece Headband" }, claw: { img: "assets/claw/hat.webp", name: "Arcade Cap" }, squishy: { img: "assets/squishy/hat.webp", name: "Glitter Squishy Ears" }, comeback: { img: "assets/special/hat.webp", name: "Champion Medal Headband" }, balance: { img: "assets/special/hat.webp", name: "Champion Medal Headband" }, lightup: { img: "assets/special/hat.webp", name: "Champion Medal Headband" }, champion: { img: "assets/special/hat.webp", name: "Champion Medal Headband" }, fish: { img: "assets/fish/hat.webp", name: "Bucket Fishing Hat" }, ghost: { img: "assets/ghost/hat.webp", name: "Ghost Hunter Cap" }, whack: { img: "assets/whack/hat.webp", name: "Carnival Champ Cap" }, dig: { img: "assets/dig/hat.webp", name: "Pirate Hat" } };
const nextSchool = (cls, d) => { const off = (cls && cls.offDays) || {}, t = new Date(d + "T12:00:00"); for (let i = 0; i < 60; i++) { t.setDate(t.getDate() + 1); const iso = isoD(t), w = t.getDay(); if (w && w < 6 && !off[iso]) return iso; } return d; };
export const dcWearing = st => { if (!DC_ON()) return null; const w = st && st.dcWear; return w && w.d === azToday() && WEAR[w.k] ? WEAR[w.k] : null; };
HEAD_FNS.unshift(st => { const w = dcWearing(st); return w ? w.img : ""; });
export const dcPlan = (cls, d) => ((cls && cls.dcp) || {})[d || azToday()] || "";
/* 🚧 Dec 2 (Ms. Ariana): not launched until there's at least a week of challenges. Until then it only works in the
   demo pages (Student demo + the console demo), so she can try it; the real class sees nothing. Flip to true to launch. */
export const DC_LAUNCH = true;   // 🚀 Dec 3 (Ms. Ariana): 5 challenges = a week, so it's launched
const DC_ON = () => DC_LAUNCH || (typeof location !== "undefined" && /demo\.html$/.test(location.pathname));
/* 🎯 Dec 18 (Ms. Ariana): students PICK their own challenge every school day (instead of her planning one for the class).
   Any challenge except the ones that need the whole class (Class Light-Up); Bubble's Baby only while its tab is on.
   Until they pick, the Challenges tab opens full screen with the pick list and they can't use the rest of the Keep.
   The pick is locked for the day. Saved on the student: dcPick = { d: "YYYY-MM-DD", k }. Her old day plan still works if she
   switches pick mode off on the console (cls.dcPick === false). */
const CLASS_ONLY = { lightup: 1 };
export const dcPickMode = cls => !(cls && cls.dcPick === false);
const schoolToday = cls => { const d = azToday(), w = new Date(d + "T12:00:00").getDay(); return w > 0 && w < 6 && !((cls && cls.offDays) || {})[d]; };
export const dcPickable = cls => Object.keys(CHALLENGES).filter(k => !CLASS_ONLY[k] && (k !== "baby" || (cls && cls.axoOn)));
export const dcToday = (cls, st) => { if (!DC_ON()) return "";
  if (dcPickMode(cls)) { const p = st && st.dcPick; return p && p.d === azToday() && CHALLENGES[p.k] && !CLASS_ONLY[p.k] ? p.k : ""; }
  return CHALLENGES[dcPlan(cls)] ? dcPlan(cls) : ""; };
export const dcNeedPick = (cls, st) => DC_ON() && dcPickMode(cls) && !!st && !st.isTeacher && !!st.companionId && schoolToday(cls) && !dcToday(cls, st);
export const dcClassOn = cls => DC_ON() && (dcPickMode(cls) ? schoolToday(cls) : !!dcToday(cls));
export const dcClassName = cls => dcPickMode(cls) ? "everyone picks their own" : ((CHALLENGES[dcToday(cls)] || {}).name || "");
const DC_IC = { duck: "\u{1F986}", vol: "\u{1F30B}", dragon: "\u{1F409}", claw: "\u{1F3AE}", comeback: "\u{1F4AA}", balance: "\u2696\uFE0F", champion: "\u{1F3C6}", squishy: "\u{1F381}", fish: "\u{1F3A3}", ghost: "\u{1F47B}",
  whack: "\u{1F528}", puzzle: "\u{1F9E9}", star: "\u2B50", sand: "\u{1F3D6}\uFE0F", castle: "\u{1F3F0}", cookie: "\u{1F36A}", dig: "\u{1F3F4}\u200D\u2620\uFE0F", potion: "\u{1F9EA}", pizza: "\u{1F355}", bot: "\u{1F916}",
  rocket: "\u{1F680}", bean: "\u{1F331}", mountain: "\u26F0\uFE0F", balloon: "\u{1F388}", garden: "\u{1F33B}", snow: "\u26C4", ice: "\u{1F366}", baby: "\u{1FAE7}", neb: "\u{1F43E}", lightup: "\u{1F4A1}" };
let pickSel = "";
function pickHTML(cls) {
  const L = dcPickable(cls), fri = isFri(azToday());
  return '<div class="dccard dcpick"><span class="dctag">BEFORE ANYTHING ELSE</span><span class="dctitle">Pick your Daily Challenge!</span>' +
    '<p class="dcpsub">Choose one challenge for today. Once you lock it in, it\u2019s yours for the whole day!</p><div class="dcpgrid">' +
    L.map(k => { const c = CHALLENGES[k]; return '<button class="dcpopt' + (pickSel === k ? " on" : "") + '" data-dc="pick:' + k + '"><span class="dcpic">' + (DC_IC[k] || "\u{1F3C1}") + "</span><b>" + esc(c.name) + "</b><small>" + esc(c.short) + "</small><em>+" + c.win + (fri ? " Pearls" : " Stardust") + "</em></button>"; }).join("") +
    "</div>" + (pickSel && CHALLENGES[pickSel] ? '<div class="dcpgo"><button class="btn gold big" data-dc="pickgo">\u{1F512} Lock in ' + esc(CHALLENGES[pickSel].name) + "!</button></div>" : '<p class="dcpsub small">Tap a challenge to pick it.</p>') + "</div>";
}
const isFri = d => new Date(d + "T12:00:00").getDay() === 5;
const isoD = t => t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
const mins = () => { const t = azNow(); return t.h * 60 + t.m; };
const hm = s => { const [h, m] = String(s || "12:00").split(":").map(Number); return h * 60 + (m || 0); };
const art = (f, fb, cl) => '<img class="' + (cl || "") + '" src="' + CA + f + '.webp" alt="" onerror="this.onerror=null;this.src=\'' + fb + '\'">';
const cur = (d, n) => n + (isFri(d) ? " Pearls" : " Stardust");
// 🐾 the Nebble you race: your buddy, else the first one you own
export const nebOf = st => { const own = ownedOf(st), b = petsOf(st).buddy; return b && own[b] && NEB[b] ? b : Object.keys(own).find(k => NEB[k]) || ""; };

/* ---------- the rival's pace (same for both races) ---------- */
function usual(st, cls, d) {   // the student's own day: averages of morning (mo), lunch (l) and day (d) XP over their last 10 school days
  const H = (st && st.xpHist) || {}, off = (cls && cls.offDays) || {}, out = [];
  let x = d; for (let i = 0; i < 30 && out.length < 10; i++) { x = addDays(x, -1); const w = new Date(x + "T12:00:00").getDay(); if (!w || w > 5 || off[x]) continue; const h = H[x]; if (h && Number(h.d) > 0 && !h.full) out.push(h); }
  if (out.length < 3) return null;
  const avg = k => out.reduce((n, h) => n + (Number(h[k]) || 0), 0) / out.length, day = avg("d");
  return { mo: Math.min(day, avg("mo")), l: Math.min(day, Math.max(avg("mo"), avg("l") || day * 0.5)), d: day };
}
export function duckXP(st, cls, d, at) {
  const t = at == null ? mins() : at, U = usual(st, cls, d), lunch = hm(cls && cls.lunchCutoff), P = U
    ? [[465, 0], [495, U.mo], [lunch, U.l], [lunch + 45, U.l], [885, U.d]]   // 7:45 start · 8:15 morning · lunch (nap 45 min) · 2:45 end
    : [[465, 0], [lunch, GOAL * 0.5], [lunch + 45, GOAL * 0.5], [885, GOAL]];
  if (t <= P[0][0]) return 0; if (t >= P[P.length - 1][0]) return P[P.length - 1][1];
  for (let i = 1; i < P.length; i++) if (t <= P[i][0]) { const [a, va] = P[i - 1], [b, vb] = P[i]; return b === a ? vb : va + (vb - va) * (t - a) / (b - a); }
  return 0;
}
function raceState(st, cls) {
  const d = azToday(), p = portalDay(st, cls, d), rings = (p.rings || []).filter(r => r.have >= r.need).length, nR = (p.rings || []).length || 3;
  const xp = Math.min(GOAL, p.total), me = Math.min(1, xp / GOAL * 0.85 + rings / nR * 0.15) * (xp >= GOAL && rings >= nR ? 1 : 0.999);
  const dx = Math.max(0, duckXP(st, cls, d) - PEEL * rings), duck = Math.min(1, dx / GOAL), done = xp >= GOAL && rings >= nR;
  return { d, xp, xpAll: Number(p.total) || 0, rings, nR, me, duck, done, duckDone: duck >= 1, peels: rings };
}

/* ---------- 🧑‍🎓 the student's card (left margin, its own layer) ---------- */
/* 🏆 Dec 7 (Ms. Ariana): the same card, BIG, on the student's 🏆 Challenges tab (#dcBig). Same taps (the same click handler). */
let lastH = "";
function bigSync() { const b = typeof document !== "undefined" && document.getElementById("dcBig"); if (!b) return;
  if (!b._on) { b._on = 1; b.addEventListener("click", onClick); }
  const h = lastH || '<div class="dcbignone"><b>\u{1F3C1} No Daily Challenge today</b><small>Check back tomorrow!</small></div>';
  if (b._h !== h) { b._h = h; b.innerHTML = h; b.className = "dcbig " + (root ? root.className : ""); } }
export const dcBigOn = (cls, st) => !!dcToday(cls, st) || dcNeedPick(cls, st);
let root = null, sig = "", open = false, C = null, cheer = 0, claimBusy = "", lastRings = -1, slipUntil = 0;   // 🍌/🍪 the rival shows its slip / munch picture for 2.5 s after a new ring
const racerImg = st => { const c = companionOf(st) || {}, m = /src="([^"]+)"/.exec(c.glyph || ""); return m ? m[1] : ""; };
/* 🔒 Dec 10 (Ms. Ariana): once a student has the XP + rings for today's challenge but still has to do their part (a pick, a choice…),
   the Challenges tab opens full screen and stays open until they finish it (or it's a new day). dcMust() tells student.js. */
let must = false;
export const dcMust = () => must;
const setMust = m => { must = m; if (typeof document !== "undefined") document.body.classList.toggle("dcforce", m); };
export function dcSync(o) {   // o = { st, cls, patch, preview }
  C = o; const k = o && o.cls && o.st ? dcToday(o.cls, o.st) : "";
  // 👑 / 🎁 tell pets.js about the crown (the day after a Nebble Race win) and the must-pick starter (race day, no Nebble)
  try { const st0 = o && o.st, w = st0 && st0.dcWear, cr = DC_ON() && w && w.k === "neb" && w.d === azToday() && w.nb ? w.nb : "";
    setNebRace({ crown: cr, force: k === "neb" && !!st0 && !nebOf(st0) && !(o && o.preview) }); } catch (e) {}
  const needPick = !k && !!(o && o.st) && dcNeedPick(o.cls, o.st); if (typeof document !== "undefined") document.body.classList.toggle("dcpick", needPick);
  if (needPick) { if (root) { root.remove(); root = null; sig = ""; } lastH = pickHTML(o.cls); setMust(true); setTimeout(bigSync, 0); finaleSync(null); return; }   // 🎯 pick first
  if (!k) { setMust(false); if (root) { root.remove(); root = null; sig = ""; } lastH = ""; setTimeout(bigSync, 0); finaleSync(null); return; }
  if (!root) { root = document.createElement("div"); root.id = "dcroot"; document.body.appendChild(root); root.addEventListener("click", onClick); dcMinWatch(); }
  const st = o.st, R = raceState(st, o.cls), mine = st.dc && st.dc.d === R.d ? st.dc : null;
  const pend = !mine ? pickNeed(k, st, R) : null;   // 🍦🌋 Dec 3 (Ms. Ariana): a pick they still have to make holds the finish and prompts them
  setMust(!!(R.done && !mine && pend && pend !== "g" && R.d === azToday()));
  if (must && open) open = false;   // the big full-screen card replaces the little pop-out
  if (pend && pend !== "g" && pendSig !== k + pend && !must) { pendSig = k + pend; if (!open) { open = true; sig = ""; } }
  if (R.done && !mine && !pend && claimBusy !== R.d && !o.preview) claim(R, k);
  finaleSync(mine && !mine.cel && !o.preview ? mine : null);
  if (lastRings >= 0 && R.rings > lastRings) { if (k === "balloon") { hbDrop = R.rings - 1; setTimeout(() => { hbDrop = -1; sig = ""; dcSync(C); }, 1600); } slipUntil = Date.now() + 2500; setTimeout(() => { sig = ""; dcSync(C); }, 2600); } lastRings = R.rings;
  const nb = k === "neb" ? nebOf(st) : "";
  const ip = k === "lightup" ? String(spClass(o.kids, o.cls, R.d).lit) : SPK[k] ? JSON.stringify(spGoal(k, st, o.cls, R).ok) : k === "ice" ? JSON.stringify(icePicks(st.id, R.d)) : k === "vol" ? JSON.stringify(volPick(st.id, R.d)) : k === "snow" ? JSON.stringify(snPicks(st.id, R.d)) : k === "garden" ? JSON.stringify(ggPicks(st.id, R.d)) : k === "balloon" ? JSON.stringify(hbPick(st.id, R.d)) : k === "bean" ? JSON.stringify(bsPick(st.id, R.d)) : k === "rocket" ? JSON.stringify(rkPick(st.id, R.d)) : k === "pizza" ? JSON.stringify(pzPick(st.id, R.d)) : k === "bot" ? JSON.stringify(btPick(st.id, R.d)) : k === "dragon" ? JSON.stringify(dgPick(st.id, R.d)) : k === "potion" ? JSON.stringify(ptPick(st.id, R.d)) : k === "cookie" ? JSON.stringify(cbPick(st.id, R.d)) : k === "castle" ? JSON.stringify(csPick(st.id, R.d)) : k === "star" ? JSON.stringify(smPick(st.id, R.d)) : k === "claw" ? JSON.stringify(clPick(st.id, R.d)) + clAnim : k === "fish" ? JSON.stringify(fiPick(st.id, R.d)) : k === "squishy" ? JSON.stringify(sqPick(st.id, R.d)) + sqPop : k === "whack" ? JSON.stringify(whPick(st.id, R.d)) + whOn : k === "dig" ? JSON.stringify(tdPick(st.id, R.d)) + tdFresh : "";
  const key = [slipUntil > Date.now(), k, nb, ip, R.d, R.xpAll, Math.round(R.me * 200), Math.round(R.duck * 200), R.rings, mine ? mine.won + ":" + mine.cel : "", open, cheer].join("|");
  setTimeout(bigSync, 0); if (key === sig) return; sig = key;
  root.className = "dcwrap dcw-" + k + (open ? " open" : "") + (pend ? " pickme" : "") + (wasMin ? " dcmin" : "");
  lastH = (DX[k] ? dxCard(k, st, R, mine) : k === "neb" ? nebCard(st, R, mine, nb) : k === "baby" ? babyCard(st, R, mine) : k === "ice" ? iceCard(st, R, mine) : k === "vol" ? volCard(st, R, mine) : k === "snow" ? snowCard(st, R, mine) : k === "garden" ? ggCard(st, R, mine) : k === "balloon" ? hbCard(st, R, mine) : k === "mountain" ? mcCard(st, R, mine) : k === "bean" ? bsCard(st, R, mine) : k === "rocket" ? rkCard(st, R, mine) : k === "pizza" ? pzCard(st, R, mine) : k === "bot" ? btCard(st, R, mine) : k === "dragon" ? dgCard(st, R, mine) : k === "potion" ? ptCard(st, R, mine) : k === "cookie" ? cbCard(st, R, mine) : k === "castle" ? csCard(st, R, mine) : k === "sand" ? sdCard(st, R, mine) : k === "star" ? smCard(st, R, mine) : k === "puzzle" ? puCard(st, R, mine) : k === "fish" ? fiCard(st, R, mine) : k === "squishy" ? sqCard(st, R, mine) : SPK[k] ? spCard(k, st, R, mine) : k === "ghost" ? ghCard(st, R, mine) : k === "whack" ? whCard(st, R, mine) : k === "claw" ? clCard(st, R, mine) : k === "dig" ? tdCard(st, R, mine) : duckCard(st, R, mine)) + '<button class="dcpill" data-dc="toggle">' + (k === "neb" && nb ? '<img class="dcpillimg" src="' + nebImg(nb) + '" alt="">' : CHALLENGES[k].pillImg ? '<img class="dcpillimg" src="' + CHALLENGES[k].pillImg + '" alt="">' : art(CHALLENGES[k].pill, "assets/bracket/host.webp", "dcpillimg")) + "<b>" + esc(CHALLENGES[k].name)  + "</b><small>" + (pend ? "\u{1F449} Pick!" : mine ? (mine.won ? "You won!" : "Finished!") : Math.round(R.me * 100) + "%") + "</small></button>"; root.innerHTML = lastH; bigSync();
}
const tubeHTML = R => '<span class="tube s-ss dctube"><span class="tfill" style="width:' + Math.max(3, R.xp / GOAL * 100).toFixed(1) + '%"><i class="tshine"></i></span><span class="tlabel">' + Math.round(R.xp) + "/" + GOAL + " XP · " + R.rings + "/" + R.nR + " rings</span></span>";
const roomLine = (st, k) => st.roomOwned && st.roomOwned.includes(CHALLENGES[k].room) ? " The <b>" + CHALLENGES[k].roomName + "</b> is in My Room (shelf spot)." : "";
function duckCard(st, R, mine) {
  const ri = racerImg(st), pos = f => (8 + f * 82).toFixed(1);   // % from the bottom of the track
  const peels = Array.from({ length: R.peels }, (_, i) => '<span class="dcpeel" style="left:' + (66 + (i % 2) * 14) + "%;bottom:" + (12 + i * 9) + '%">' + art("dd-peel", "assets/battle/st-stun.webp", "dcpeelimg") + "</span>").join("");
  const ahead = R.me >= R.duck, left = Math.max(0, GOAL - R.xp);
  let msg = mine ? (mine.won ? "\u{1F3C6} <b>You beat the duck!</b> +" + cur(R.d, CHALLENGES.duck.win) + '. Tomorrow your companion wears the <b>Racing Headband</b>!' + roomLine(st, "duck") + '<img class="dcwearimg" src="' + WEAR.duck.img + '" alt="" onerror="this.remove()">' : "✅ <b>You finished!</b> +" + cur(R.d, CHALLENGES.duck.fin) + ". The duck got there first this time.")
    : R.xp >= GOAL ? "Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to cross the finish!"
    : (ahead ? "You’re <b>ahead</b>! " : "The duck is ahead! ") + left + " XP" + (R.rings < R.nR ? " + " + (R.nR - R.rings) + " ring" + (R.nR - R.rings === 1 ? "" : "s") : "") + " to go. Every ring drops a banana peel!";
  return '<div class="dccard dc-duck' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle">Duck Dash!</span>' +
    '<div class="dctrack"><div class="dcfinish"></div><i class="dclane l1"></i><i class="dclane l2"></i>' + peels +
    '<button class="dcrun me' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me" style="left:30%;bottom:' + pos(R.me) + '%">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<button class="dcrun duck' + (cheer === 2 ? " quack" : "") + (R.rings && !mine ? " slipped" : "") + '" data-dc="cheer:duck" style="left:72%;bottom:' + pos(R.duck) + '%">' + art(cheer === 2 || slipUntil > Date.now() ? "dd-duck-slip" : "dd-duck-run", "assets/bracket/host.webp") + "<small>DUCK</small></button>" +
    "</div>" +
    tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
/* 🌙 the moon path on nr-track.webp: the middle of the path (x %) at each height (fraction from the bottom) */
const NPATH = [[0, 51.4], [.06, 51.4], [.15, 42.7], [.25, 40.6], [.35, 40.1], [.45, 54.3], [.55, 60.5], [.65, 48.8], [.75, 41.9], [.85, 63.9], [.92, 65.5], [1, 65.5]];
const pathX = y => { for (let i = 1; i < NPATH.length; i++) if (y <= NPATH[i][0]) { const [a, xa] = NPATH[i - 1], [b, xb] = NPATH[i]; return xa + (xb - xa) * (y - a) / (b - a); } return 65.5; };
const nAt = (f, lane) => { const y = 0.08 + f * 0.82; return "left:" + (pathX(y) + lane).toFixed(1) + "%;bottom:" + (y * 100).toFixed(1) + "%"; };
/* 🫧 Dec 3: the reef stream on bb-track.webp (middle of the water at each height), and the student's own baby axolotl (Bubble's Baby tab):
   its color is a filter over the pink pictures, the same as in its tank (axolotl/index.html PALETTES) */
const BPATH = [[0, 47], [.08, 44], [.12, 40], [.16, 52], [.2, 51], [.24, 46], [.28, 41], [.32, 42], [.36, 46], [.4, 56], [.44, 57], [.48, 52], [.52, 42], [.56, 38], [.6, 42], [.64, 51], [.68, 58], [.72, 55], [.76, 45], [.8, 39], [.84, 44], [.9, 50], [1, 50]];
const bPathX = y => { for (let i = 1; i < BPATH.length; i++) if (y <= BPATH[i][0]) { const [a, xa] = BPATH[i - 1], [b, xb] = BPATH[i]; return xa + (xb - xa) * (y - a) / (b - a); } return 50; };
const bAt = (f, lane) => { const y = 0.07 + f * 0.83; return "left:" + (bPathX(y) + lane).toFixed(1) + "%;bottom:" + (y * 100).toFixed(1) + "%"; };
const AXO_FILTER = { black: "brightness(0.28) saturate(2.0) hue-rotate(270deg) contrast(1.5)", blue: "hue-rotate(-120deg) saturate(1.3)", gold: "hue-rotate(55deg) saturate(1.8) brightness(1.15) contrast(1.05)", mint: "hue-rotate(150deg) saturate(1.8) brightness(1.15)", purple: "hue-rotate(-55deg) saturate(1.5) brightness(1.05)" };
const AXO_KEYS = ["default", "black", "blue", "gold", "mint", "purple"];
export const babyOf = st => { const a = (st && st.axo) || {}; return { name: String(a.name || "your baby").slice(0, 14), filter: AXO_FILTER[AXO_KEYS[Number(a.paletteIndex) || 0]] || "none" }; };
const babyImg = (b, happy, cl) => '<img class="' + (cl || "") + '" src="assets/axolotl/frame-' + (happy ? 10 : 1) + '.webp" alt="" style="filter:' + b.filter + '">';
/* 🍦 Ice Cream Stack: the card, the scenes */
let iceDrop = -1, icePickAt = 0, icePickA = "";
const iceScoops = R => Math.min(ICE_MAX, Math.floor(R.xp >= 120 ? R.xpAll / ICE_XP : R.xp / ICE_XP));
function iceCard(st, R, mine) {
  const ri = racerImg(st), sc = iceScoops(R), p = mine && mine.ice ? mine.ice : icePicks(st.id, R.d), pend = mine ? null : icePending(p, sc, R.rings);
  const left = Math.max(0, GOAL - R.xp), next = sc < ICE_MAX ? ICE_XP - (R.xpAll % ICE_XP) : 0;
  const msg = mine ? "\u{1F3C6} <b>Super Scooper!</b> " + (mine.sc || sc) + " scoops! +" + cur(R.d, mine.n || CHALLENGES.ice.win) + ". Tomorrow your companion wears the <b>Sprinkle Scoop Hat</b>!" + roomLine(st, "ice")
    : sc >= ICE_NEED && R.rings < R.nR ? "Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " for your toppings!"
    : (sc ? "<b>" + sc + " scoop" + (sc === 1 ? "" : "s") + "!</b> " : "") + (sc < ICE_NEED ? next + " XP to your next scoop." : "") + (left ? " " + left + " XP to 6 scoops." : "");
  return '<div class="dccard dc-ice' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle ictitle"><img class="nrtitleimg" src="assets/icecream/title.webp" alt="" onerror="this.remove()"><b>Ice Cream Stack!</b></span>' +
    '<div class="dctrack ictrack"><button class="icstack" data-dc="wobble" aria-label="Wobble your tower">' + iceTower(p, sc, { fitH: 250, fitW: 150, drop: iceDrop }) + "</button>" +
    '<button class="dcrun me icme' + (cheer === 1 ? " lick" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + (cheer === 1 ? '<span class="nrgig">yum!</span>' : "") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" +
    icePicker(pend, p) + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function iceScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.ice || {}, sc = mine.sc || ICE_NEED;
  return '<div class="dcfx dcfx-ice s-ready"><div class="fxparlor"></div><div class="act a-icme"><img src="' + ri + '" alt=""></div><div class="ictall">' + iceTower(Object.assign({}, p, { s: "", t: "", c: false, p: "" }), sc, { fitH: innerHeight * 0.62, fitW: innerWidth * 0.3 }) + "</div>" +
    '<div class="fxpanel"><span class="fxsign"><img src="assets/icecream/title.webp" alt=""><b>Ice Cream Stack!</b></span><h1>Your tower is ready!</h1><p>' + sc + ' scoops and all 3 rings. Time for the toppings!</p><button class="fxgo" data-dcf="go"><span>\u{1F366} TOP IT OFF!</span></button></div></div>';
}
function iceShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.ice || {}, sc = mine.sc || ICE_NEED, H = innerHeight, Wd = innerWidth;
  const bare = Object.assign({}, p, { s: "", t: "", c: false, p: "" });
  return [
    // 1. the camera rides up the tower, scoop by scoop
    ['<div class="cam"><div class="fxparlor"></div><div class="ictall pan">' + iceTower(bare, sc, { fitH: H * 1.6, fitW: Wd * 0.55 }) + '</div></div>' + l3("LOOK AT THAT TOWER!", sc + " scoops: " + (p.f || []).slice(0, 3).map(flavorName).join(", ") + (sc > 3 ? "…" : "")), 2400],
    // 2. the toppings drop in, one at a time
    ['<div class="cam push"><div class="fxparlor"></div><div class="ictall top t1">' + iceTower(Object.assign({}, bare, { s: p.s }), sc, { fitH: H * 1.5, fitW: Wd * 0.55 }) + '</div><div class="ictall top t2">' + iceTower(Object.assign({}, bare, { s: p.s, t: p.t }), sc, { fitH: H * 1.5, fitW: Wd * 0.55 }) + '</div><div class="ictall top t3">' + iceTower(p, sc, { fitH: H * 1.5, fitW: Wd * 0.55 }) + '</div><b class="fxsay">SPLAT!</b></div>' + l3("TOPPING TIME!", "Sauce, then the scatter, then the crown"), 2600],
    // 3. the wobble, in slow motion
    ['<div class="cam"><div class="fxparlor"></div><div class="ictall wobbly">' + iceTower(p, sc, { fitH: H * 0.8, fitW: Wd * 0.4 }) + '</div><div class="act a-iccatch"><img src="' + ri + '" alt=""></div><b class="fxsay">WHOA!</b></div>' + l3("STEADY… STEADY…", ""), 2200],
    [iceHero(st, mine), 2700, true]
  ];
}
function iceHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.ice || {}, sc = mine.sc || ICE_NEED;
  return '<div class="cam fxhero shake"><div class="fxparlor"></div>' + rays("pink") + '<div class="ictall ichero2">' + iceTower(p, sc, { fitH: innerHeight * 0.78, fitW: innerWidth * 0.35 }) + '</div><div class="act a-ichero"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxstamp">SUPER<br>SCOOPER!</div></div>';
}
/* 🌋 Volcano Eruption (Dec 3, Ms. Ariana): pick a lava color, XP heats the volcano from the bottom up, each ring sets a fire gem
   in one of the 3 sockets on its base, then press ERUPT. The color pick stays on this computer and is saved with the finish (dc.vo). */
const VA = "assets/volcano/";
const VOL = { orange: ["Classic orange", "none", "#FF7A1A"], blue: ["Ocean blue", "hue-rotate(185deg) saturate(1.2)", "#2FA8FF"], pink: ["Bubblegum pink", "hue-rotate(-48deg) saturate(1.15) brightness(1.05)", "#FF5FB4"],
  purple: ["Galaxy purple", "hue-rotate(240deg) saturate(1.1)", "#9A5BFF"], green: ["Slime green", "hue-rotate(78deg) saturate(1.15)", "#4FD94A"] };
const volKey = (sid, d) => "ck-vol:" + sid + ":" + d;
function volPick(sid, d) { try { return JSON.parse(localStorage.getItem(volKey(sid, d)) || "{}") || {}; } catch (e) { return {}; } }
function volSave(sid, d, p) { try { localStorage.setItem(volKey(sid, d), JSON.stringify(p)); } catch (e) {} }
let pendSig = "";
function pickNeed(k, st, R) {
  if (k === "ice") { const p = icePending(icePicks(st.id, R.d), iceScoops(R), R.rings); return p ? p.k + (p.i == null ? "" : p.i) : ""; }
  if (k === "vol") return volPick(st.id, R.d).c ? "" : "c";
  if (k === "snow") return snPending(snPicks(st.id, R.d), R.rings);
  if (k === "balloon") return hbPick(st.id, R.d).c ? "" : "c";
  if (k === "bean") return bsPick(st.id, R.d).c ? "" : "c";
  if (k === "rocket") return rkPick(st.id, R.d).c ? "" : "c";
  if (k === "pizza") return R.rings >= 3 && !pzPick(st.id, R.d).t ? "t" : "";
  if (k === "bot") return btPick(st.id, R.d).c ? "" : "c";
  if (k === "dragon") return dgPick(st.id, R.d).c ? "" : "c";
  if (k === "potion") return ptPick(st.id, R.d).c ? "" : "c";
  if (k === "cookie") return cbPick(st.id, R.d).c ? "" : "c";
  if (k === "castle") return csPick(st.id, R.d).c ? "" : "c";
  if (k === "star") return smPick(st.id, R.d).c ? "" : "c";
  if (k === "fish") return fiPick(st.id, R.d).c ? "" : "c";
  if (k === "squishy") return sqPick(st.id, R.d).c ? "" : "c";
  if (SPK[k]) return spGoal(k, st, C && C.cls, R).ok ? "" : "g";   // 🏅 the special goal holds the finish (no pop-open)
  if (k === "dig") return R.rings >= 3 && tdState(st.id, R.d, R.xp, R.rings).xd.length < 3 ? "x" : "";
  if (k === "garden") { const n = ggPending(ggPicks(st.id, R.d), R.rings); return n ? "c" + n : ""; }
  return "";
}
// the volcano: heat 0–1 rises from the bottom in the lava color · gems 0–3 · o = { burst, rocks, glow }
function volView(p, heat, gems, o) {
  const L = VOL[p.c] || VOL.orange, h = Math.max(0, Math.min(1, heat));
  const gemH = [0, 1, 2].map(i => '<img class="vogem' + (i < gems ? " on" : "") + '" src="' + VA + 'gem.webp" alt="" style="left:' + [30.2, 50.2, 70.2][i] + "%;" + (o.gd ? "animation-delay:" + o.gd[i] + "s;" : "") + (L[1] !== "none" ? "filter:" + L[1] : "") + '">').join("");
  const rocks = o.rocks ? Array.from({ length: 7 }, (_, i) => '<img class="vorock" src="' + VA + 'rock.webp" alt="" style="--dx:' + ((i - 3) * 22) + "vw;--dy:" + (-30 - (i % 3) * 14) + "vh;animation-delay:" + (0.1 + i * 0.08).toFixed(2) + "s;" + (L[1] !== "none" ? "filter:" + L[1] : "") + '">').join("") : "";
  return '<div class="vovol' + (o.cls ? " " + o.cls : "") + '" style="--lava:' + L[2] + '"><img class="vobase" src="' + VA + 'volcano.webp" alt="">' +
    '<i class="voheat" style="clip-path:inset(' + ((1 - h) * 100).toFixed(1) + '% 0 0 0)"></i>' + gemH +
    (o.burst ? '<img class="voburst" src="' + VA + 'burst.webp" alt=""' + (L[1] !== "none" ? ' style="filter:' + L[1] + '"' : "") + ">" : "") + rocks + "</div>";
}
function volCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.vo ? mine.vo : volPick(st.id, R.d), heat = R.xp / GOAL, left = Math.max(0, GOAL - R.xp);
  const msg = mine ? "\u{1F30B} <b>KA-BOOM!</b> Your volcano erupted! +" + cur(R.d, mine.n || CHALLENGES.vol.win) + ". Tomorrow your companion wears the <b>Volcano Explorer Hat</b>!" + roomLine(st, "vol")
    : !p.c ? "Pick your lava color to start heating it up!"
    : R.xp >= GOAL ? "It’s HOT! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to set the last fire gem" + (R.nR - R.rings === 1 ? "" : "s") + "!"
    : "\u{1F525} " + Math.round(heat * 100) + "% hot · " + left + " XP to go" + (R.rings < R.nR ? " · " + (R.nR - R.rings) + " gem" + (R.nR - R.rings === 1 ? "" : "s") + " left" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker vopicker"><b>\u{1F30B} Pick your lava color!</b><div class="icgrid g3">' + Object.entries(VOL).map(([k, v]) => '<button class="icpick" data-dc="vol:' + k + '"><img src="' + VA + 'burst.webp" alt=""' + (v[1] !== "none" ? ' style="filter:' + v[1] + '"' : "") + "><small>" + v[0] + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-vol' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle votitle"><img class="nrtitleimg" src="' + VA + 'title.webp" alt="" onerror="this.remove()"><b>Volcano!</b></span>' +
    '<div class="dctrack votrack"><button class="vobtn" data-dc="rumble" aria-label="Rumble the volcano">' + volView(p.c ? p : { c: "orange" }, p.c ? heat : 0, R.rings, {}) + "</button>" +
    '<button class="dcrun me vome' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button></div>" +
    picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function volScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.vo || {};
  return '<div class="dcfx dcfx-vol s-ready"><div class="fxisle"></div><div class="vobig">' + volView(p, 1, 3, { cls: "throb" }) + '</div><div class="act a-vome"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + VA + 'title.webp" alt=""><b>Volcano!</b></span><h1>It’s about to blow!</h1><p>120 XP and all 3 fire gems. Press the button!</p>' +
    '<button class="voerupt" data-dcf="go" aria-label="Erupt"><img src="' + VA + 'button.webp" alt=""><b>ERUPT!</b></button></div></div>';
}
function volShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.vo || {}, L = VOL[p.c] || VOL.orange;
  return [
    ['<div class="cam push"><div class="fxisle"></div><div class="vobig close">' + volView(p, 1, 3, { gd: [0.3, 0.8, 1.3], cls: "gemlight" }) + "</div></div>" + l3("THE FIRE GEMS ARE GLOWING!", ""), 2300],
    ['<div class="cam rumblecam"><div class="fxisle"></div><div class="vobig">' + volView(p, 1, 3, { cls: "shaking" }) + '<img class="vopuff p1" src="' + VA + 'smoke.webp" alt=""><img class="vopuff p2" src="' + VA + 'smoke.webp" alt=""><img class="vopuff p3" src="' + VA + 'smoke.webp" alt=""></div><div class="act a-voscare"><img src="' + ri + '" alt=""></div><b class="fxsay">RUMBLE…</b></div>' + l3("SOMETHING’S BREWING…", ""), 2000],
    ['<div class="cam fxhero shake"><div class="fxisle"></div><div class="vobig">' + volView(p, 1, 3, { burst: 1, rocks: 1, cls: "blowing" }) + '</div><i class="fxflash"></i><b class="fxsay">KA-BOOM!</b></div>' + l3(L[0].toUpperCase() + " LAVA!", ""), 2400],
    [volHero(st, mine), 2700, true]
  ];
}
function volHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.vo || {};
  return '<div class="cam fxhero shake"><div class="fxisle"></div>' + rays("lava") + '<div class="vobig">' + volView(p, 1, 3, { burst: 1, cls: "still" }) + '</div><div class="act a-vohero"><img src="' + ri + '" alt=""></div><div class="fxstamp">ERUPTION!</div></div>';
}
/* ⛄ Snowman Build (Dec 3, Ms. Ariana): XP rolls 3 snowballs (40 XP each), rings pick a hat, a scarf, then the face (snowbuild.js) */
const SNB = "assets/snowbuild/";
const snowBg = cl => '<div class="fxsnowyard ' + (cl || "") + '"></div><div class="fxflakes">' + Array.from({ length: 26 }, (_, i) => '<i style="left:' + ((i * 37) % 98 + 1) + "%;animation-delay:-" + ((i * 0.43) % 5).toFixed(2) + "s;--s:" + (5 + (i * 7) % 9) + 'px"></i>').join("") + "</div>";
function snowCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.sn ? mine.sn : snPicks(st.id, R.d), pend = mine ? "" : snPending(p, R.rings), left = Math.max(0, GOAL - R.xp);
  const f = snBalls(R.xp), i = f.findIndex(x => x < 1), part = ["bottom", "middle", "head"][i];
  const msg = pend ? "\u{1F449} Pick your snowman’s <b>" + { h: "hat", s: "scarf", f: "face" }[pend] + "</b> above!" : mine ? "⛄ <b>Snow-tastic!</b> Your snowman is done! +" + cur(R.d, mine.n || CHALLENGES.snow.win) + ". Tomorrow your companion wears the <b>Snowflake Beanie</b>!" + roomLine(st, "snow")
    : R.xp >= GOAL ? "All 3 snowballs rolled! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to dress your snowman!"
    : "Rolling the <b>" + part + "</b> ball: " + Math.round((40 - (R.xp - i * 40))) + " XP to go. " + left + " XP to finish all 3.";
  return '<div class="dccard dc-snow' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle sntitle"><img class="nrtitleimg" src="' + SNB + 'title.webp" alt="" onerror="this.remove()"><b>Snowman Build!</b></span>' +
    '<div class="dctrack sntrack"><button class="snbtn" data-dc="wobble" aria-label="Pat your snowman">' + snowView(p, R.xp, { fitH: 235, fitW: 150, roll: 1 }) + "</button>" +
    '<button class="dcrun me snme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + (cheer === 1 ? '<span class="nrgig">brrr!</span>' : "") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" +
    snPicker(pend) + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function snowScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.sn || {};
  return '<div class="dcfx dcfx-snow s-ready">' + snowBg() + '<div class="sntall">' + snowView(Object.assign({}, p, { f: 0 }), GOAL, { fitH: innerHeight * 0.5, fitW: innerWidth * 0.25 }) + '</div><div class="act a-snme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + SNB + 'title.webp" alt=""><b>Snowman Build!</b></span><h1>Your snowman is almost ready!</h1><p>3 snowballs and all 3 rings. One last thing: the face!</p><button class="fxgo" data-dcf="go"><span>\u{1F955} BRING IT TO LIFE!</span></button></div></div>';
}
function snowShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.sn || {}, H = innerHeight, Wd = innerWidth;
  return [
    // 1. rolling the snowballs: they stack up one by one
    ['<div class="cam push">' + snowBg("pan") + '<div class="sntall stack s1">' + snowView({}, 40, { fitH: H * 0.7, fitW: Wd * 0.4 }) + '</div><div class="sntall stack s2">' + snowView({}, 80, { fitH: H * 0.7, fitW: Wd * 0.4 }) + '</div><div class="sntall stack s3">' + snowView({}, GOAL, { fitH: H * 0.7, fitW: Wd * 0.4 }) + "</div></div>" + l3("ROLL… ROLL… STACK!", "Three snowballs, one big snowman"), 2500],
    // 2. dressing it up: hat drops in, scarf wraps
    ['<div class="cam">' + snowBg("") + '<div class="sntall dress d1">' + snowView({ h: p.h }, GOAL, { fitH: H * 0.78, fitW: Wd * 0.45 }) + '</div><div class="sntall dress d2">' + snowView({ h: p.h, s: p.s }, GOAL, { fitH: H * 0.78, fitW: Wd * 0.45 }) + '</div><b class="fxsay">SO COZY!</b></div>' + l3(String(snHatName(p.h) || "A hat").toUpperCase() + " + " + String(snScarfName(p.s) || "red").toUpperCase() + " SCARF!", ""), 2300],
    // 3. close-up: the face pops on and it comes to life
    ['<div class="cam zoomface">' + snowBg("") + '<div class="sntall face">' + snowView(p, GOAL, { fitH: H * 1.5, fitW: Wd * 0.8 }) + '</div><i class="fxflash"></i><b class="fxsay">HELLO!</b></div>' + l3("IT’S ALIVE!", ""), 2100],
    [snowHero(st, mine), 2700, true]
  ];
}
function snowHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.sn || {};
  return '<div class="cam fxhero shake">' + snowBg("") + rays("ice") + '<div class="sntall snhero">' + snowView(p, GOAL, { fitH: innerHeight * 0.6, fitW: innerWidth * 0.3 }) + '</div><div class="act a-snhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">SNOW-<br>TASTIC!</div></div>';
}
/* 🌸 Garden Grow (Dec 3, Ms. Ariana): XP grows the stem (a leaf every 20 XP), each ring blooms a flower in a color they pick (garden.js) */
const GGA = "assets/garden/";
const ggBg = cl => '<div class="fxgreen ' + (cl || "") + '"></div><i class="fxsunbeam"></i>';
let ggGrow = -1;
function ggCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.gg ? mine.gg : ggPicks(st.id, R.d), n = mine ? 0 : ggPending(p, R.rings), left = Math.max(0, GOAL - R.xp);
  const leaves = Math.min(6, Math.floor(R.xp / 20)), next = leaves < 6 ? 20 - (R.xp % 20) : 0;
  const msg = n ? "\u{1F449} Pick a color for your <b>" + (n === 3 ? "big flower" : "flower #" + n) + "</b> above!" : mine ? "\u{1F33B} <b>What a garden!</b> All 3 flowers bloomed! +" + cur(R.d, mine.n || CHALLENGES.garden.win) + ". Tomorrow your companion wears the <b>Flower Crown</b>!" + roomLine(st, "garden")
    : R.xp >= GOAL ? "Your stem is full grown! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to bloom " + (R.nR - R.rings === 1 ? "the last flower" : "more flowers") + "!"
    : "\u{1F331} " + leaves + (leaves === 1 ? " leaf" : " leaves") + "! " + next + " XP to the next one · " + left + " XP to go.";
  return '<div class="dccard dc-garden' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle ggtitle"><img class="nrtitleimg" src="' + GGA + 'title.webp" alt="" onerror="this.remove()"><b>Garden Grow!</b></span>' +
    '<div class="dctrack ggtrack"><button class="ggbtn" data-dc="water" aria-label="Water your flower">' + gardenView(p, R.xp, { fitH: 245, fitW: 150, grow: ggGrow, fly: !!mine }) + "</button>" +
    '<button class="dcrun me ggme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + (cheer === 1 ? '<span class="nrgig">so pretty!</span>' : "") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" +
    ggPicker(n) + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function ggScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.gg || {};
  return '<div class="dcfx dcfx-garden s-ready">' + ggBg() + '<div class="ggtall">' + gardenView({ c: (p.c || []).slice(0, 2) }, GOAL, { fitH: innerHeight * 0.55, fitW: innerWidth * 0.25 }) + '</div><div class="act a-ggme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + GGA + 'title.webp" alt=""><b>Garden Grow!</b></span><h1>Your big flower is ready to bloom!</h1><p>120 XP and all 3 rings. Give it one last splash!</p><button class="fxgo" data-dcf="go"><span>\u{1F4A7} WATER IT!</span></button></div></div>';
}
function ggShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.gg || {}, c = p.c || [], H = innerHeight, Wd = innerWidth;
  return [
    // 1. time-lapse: the stem shoots up, leaves pop out
    ['<div class="cam push">' + ggBg("") + [30, 70, 120].map((x, i) => '<div class="ggtall lapse g' + i + '">' + gardenView({}, x, { fitH: H * 0.78, fitW: Wd * 0.4 }) + "</div>").join("") + "</div>" + l3("GROW… GROW… GROW!", "120 XP of sunshine"), 2400],
    // 2. the watering can pours
    ['<div class="cam">' + ggBg("") + '<div class="ggtall">' + gardenView({ c: c.slice(0, 2) }, GOAL, { fitH: H * 0.78, fitW: Wd * 0.4 }) + '</div><img class="ggcanbig" src="' + GGA + 'can.webp" alt=""><div class="ggdrops">' + Array.from({ length: 8 }, (_, i) => '<i style="--d:' + (i * 0.14).toFixed(2) + "s;--x:" + ((i % 4) * 10) + 'px"></i>').join("") + '</div><b class="fxsay">SPLISH!</b></div>' + l3("A LITTLE WATER…", ""), 2100],
    // 3. close-up: the big flower blooms
    ['<div class="cam zoombloom">' + ggBg("") + '<div class="ggtall bloom">' + gardenView(p, GOAL, { fitH: H * 1.7, fitW: Wd * 0.9, grow: 2 }) + '</div><i class="fxflash"></i><b class="fxsay">BLOOM!</b></div>' + l3(String(ggColorName(c[2]) || "pink").toUpperCase() + " BLOSSOM!", ""), 2200],
    [ggHero(st, mine), 2700, true]
  ];
}
function ggHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.gg || {};
  return '<div class="cam fxhero shake">' + ggBg("") + rays("green") + '<div class="ggtall gghero">' + gardenView(p, GOAL, { fitH: innerHeight * 0.74, fitW: innerWidth * 0.3, fly: 1 }) + '</div><div class="act a-gghero"><img src="' + ri + '" alt=""></div><div class="fxstamp">IN FULL<br>BLOOM!</div></div>';
}
/* 🎈 Hot Air Balloon (Dec 3, Ms. Ariana): pick colors, XP inflates it, each ring drops a sandbag, then it lifts off (balloon.js) */
const HBA = "assets/balloon/";
const skyBg = cl => '<div class="fxsky2 ' + (cl || "") + '"></div><div class="fxclouds' + (cl === "up" ? " up" : "") + '">' + [[8, 14, 26], [62, 26, 34], [30, 52, 22], [74, 66, 28], [12, 80, 30]].map(([x, y, w], i) => '<img src="' + HBA + 'cloud.webp" alt="" style="left:' + x + "%;top:" + y + "%;width:" + w + "vmin;animation-delay:-" + (i * 1.7).toFixed(1) + 's">').join("") + "</div>";
let hbDrop = -1, hbFlame = 0;
function hbCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.hb ? mine.hb : hbPick(st.id, R.d), left = Math.max(0, GOAL - R.xp), pct = Math.round(R.xp / GOAL * 100);
  const msg = !mine && !p.c ? "\u{1F449} Pick your balloon’s colors above!" : mine ? "\u{1F388} <b>Up, up and away!</b> Your balloon took off! +" + cur(R.d, mine.n || CHALLENGES.balloon.win) + ". Tomorrow your companion wears the <b>Aviator Cap</b>!" + roomLine(st, "balloon")
    : R.xp >= GOAL ? "Your balloon is full! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to drop the last sandbag" + (R.nR - R.rings === 1 ? "" : "s") + "!"
    : "\u{1F525} " + pct + "% full · " + left + " XP to go" + (R.rings < R.nR ? " · " + (R.nR - R.rings) + " sandbag" + (R.nR - R.rings === 1 ? "" : "s") + " left" : "") + ".";
  return '<div class="dccard dc-balloon' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle hbtitle"><img class="nrtitleimg" src="' + HBA + 'title.webp" alt="" onerror="this.remove()"><b>Hot Air Balloon!</b></span>' +
    '<div class="dctrack hbtrack"><img class="hbcl c1" src="' + HBA + 'cloud.webp" alt=""><img class="hbcl c2" src="' + HBA + 'cloud.webp" alt="">' +
    '<button class="hbbtn' + (mine ? " flying" : "") + '" data-dc="burn" aria-label="Blast the burner">' + balloonView(p.c ? p : { c: "redyellow" }, p.c ? R.xp : 0, R.rings, { fitH: 230, fitW: 150, drop: hbDrop, flame: hbFlame > Date.now() }) + "</button>" +
    '<button class="dcrun me hbme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + (cheer === 1 ? '<span class="nrgig">wheee!</span>' : "") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" +
    (!mine && !p.c ? hbPicker() : "") + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function hbScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.hb || {};
  return '<div class="dcfx dcfx-balloon s-ready">' + skyBg() + '<div class="hbtall throb">' + balloonView(p, GOAL, 3, { fitH: innerHeight * 0.55, fitW: innerWidth * 0.3 }) + '</div><div class="act a-hbme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + HBA + 'title.webp" alt=""><b>Hot Air Balloon!</b></span><h1>Your balloon is ready to fly!</h1><p>120 XP and all 3 sandbags dropped. Fire up the burner!</p><button class="fxgo" data-dcf="go"><span>\u{1F525} LIFT OFF!</span></button></div></div>';
}
function hbShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.hb || {}, H = innerHeight, Wd = innerWidth;
  return [
    // 1. close-up on the burner: WHOOSH
    ['<div class="cam push">' + skyBg("") + '<div class="hbtall burner">' + balloonView(p, GOAL, 3, { fitH: H * 1.8, fitW: Wd, flame: 1 }) + '</div><b class="fxsay">WHOOSH!</b></div>' + l3("FIRE UP THE BURNER!", ""), 2000],
    // 2. it leaves the ground, the camera tilts up with it
    ['<div class="cam">' + skyBg("tilt") + '<div class="hbtall rising">' + balloonView(p, GOAL, 3, { fitH: H * 0.7, fitW: Wd * 0.4, flame: 1 }) + '</div><div class="act a-hbwave"><img src="' + ri + '" alt=""></div></div>' + l3("LIFT OFF!", String(hbColorName(p.c) || "").toUpperCase() + " BALLOON"), 2400],
    // 3. floating through the clouds, slow motion
    ['<div class="cam">' + skyBg("up") + '<div class="hbtall drift">' + balloonView(p, GOAL, 3, { fitH: H * 0.75, fitW: Wd * 0.4 }) + '</div><b class="fxsay">WHEEE!</b></div>' + l3("UP, UP AND AWAY!", ""), 2300],
    [hbHero(st, mine), 2700, true]
  ];
}
function hbHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.hb || {};
  return '<div class="cam fxhero shake">' + skyBg("up") + rays("sky") + '<div class="hbtall hbhero">' + balloonView(p, GOAL, 3, { fitH: innerHeight * 0.66, fitW: innerWidth * 0.3, flame: 1 }) + '</div><div class="act a-hbhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">SKY<br>HIGH!</div></div>';
}
/* ⛰️ Mountain Climb (Dec 3, Ms. Ariana): the companion climbs the trail with XP, each ring sets up a base camp tent on one of the
   3 clearings, and at 120 XP + 3 rings they plant their flag on the summit. MPATH = the trail traced from mountain/bg.webp (x %, y % from the bottom). */
const MCA = "assets/mountain/";
const MPATH = [[53.7, 0.9], [45.8, 2.5], [45.8, 6.3], [51.2, 9.6], [51.1, 13.6], [44.5, 16.0], [37.1, 17.9], [29.8, 20.0], [29.4, 24.0], [36.2, 26.5], [43.7, 28.3], [51.3, 30.0], [59.0, 31.7], [63.4, 35.0], [56.6, 37.6], [49.0, 39.2], [41.6, 41.1], [35.5, 44.0], [41.4, 46.6], [49.3, 48.0], [57.3, 49.3], [65.1, 50.7], [69.3, 53.8], [61.8, 55.7], [53.9, 56.9], [45.8, 58.2], [38.2, 59.9], [40.3, 63.2], [47.7, 65.1], [55.5, 66.7], [63.0, 68.7], [60.6, 71.9], [52.9, 73.6], [45.4, 75.5], [38.2, 77.9], [41.6, 81.0], [49.2, 82.8], [56.0, 85.2], [49.4, 87.9], [50.5, 90.7], [55.0, 93.2]];
const MCAMP = [[21.3, 41.5], [78.5, 61], [26.1, 76.5]], MSUMMIT = [55.5, 95];
const mAt = f => { const t = Math.max(0, Math.min(1, f)) * (MPATH.length - 1), i = Math.min(MPATH.length - 2, Math.floor(t)), a = MPATH[i], b = MPATH[i + 1], u = t - i; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };
const mcBg = cl => '<div class="fxmount ' + (cl || "") + '"></div>';
function mcScene3(n, flag, cl) {   // the mountain with n tents (and the summit flag), for the big scenes
  return '<div class="mcmount ' + (cl || "") + '"><img class="mcbgimg" src="' + MCA + 'bg.webp" alt="">' + MCAMP.slice(0, n).map(([x, y], i) => '<img class="mctent t' + i + '" src="' + MCA + 'tent.webp" alt="" style="left:' + x + "%;bottom:" + y + '%">').join("") +
    (flag ? '<img class="mcflag" src="' + MCA + 'flag.webp" alt="" style="left:' + MSUMMIT[0] + "%;bottom:" + (MSUMMIT[1] - 3) + '%">' : "") + "</div>";
}
/* ⛰️ Dec 3 (Ms. Ariana): "cooler and more fun": a glowing trail behind the climber, an ALTITUDE meter (0 → 12,000 ft), clouds drifting
   across the mountain, snow falling at the top, a pulsing beacon on the summit, camps with a campfire glow, and a yodel that echoes. */
const MC_TOP = 12000, mcFt = f => Math.round(f * MC_TOP / 10) * 10;
const mcIdx = f => Math.max(0, Math.min(1, f)) * (MPATH.length - 1);
function mcTrail(f) {   // the part of the trail they've climbed, glowing
  const t = mcIdx(f), n = Math.floor(t), pts = MPATH.slice(0, n + 1).concat([mAt(f)]).map(([x, y]) => x.toFixed(1) + "," + (100 - y).toFixed(1)).join(" ");
  return '<svg class="mctrail" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="' + pts + '" /></svg>';
}
const mcFx = () => '<div class="mcclouds"><i class="k1"></i><i class="k2"></i></div><div class="mcsnow">' + Array.from({ length: 12 }, (_, i) => '<i style="left:' + (30 + (i * 37) % 44) + "%;animation-delay:-" + ((i * 0.53) % 4).toFixed(2) + 's"></i>').join("") + "</div>" +
  '<i class="mcbeacon" style="left:' + MSUMMIT[0] + "%;bottom:" + (MSUMMIT[1] - 1) + '%"></i>';
function mcAlt(f, rings) {
  return '<div class="mcalt"><b>' + mcFt(f).toLocaleString("en-US") + "<small>ft</small></b><span class=\"mcbar\"><i style=\"height:" + (f * 100).toFixed(1) + '%"></i>' +
    [0.38, 0.62, 0.84].map((h, i) => '<em class="' + (rings > i ? "on" : "") + '" style="bottom:' + (h * 100) + '%">⛺</em>').join("") + '<em class="top" style="bottom:100%">\u{1F6A9}</em></span></div>';
}
let mcYodel = 0;
function mcCard(st, R, mine) {
  const ri = racerImg(st), f = mine ? 1 : R.me, [x, y] = mine ? [MSUMMIT[0] - 16, MSUMMIT[1] - 9] : mAt(f), left = Math.max(0, GOAL - R.xp);
  const nx = mAt(Math.min(1, f + 0.02))[0], facing = nx < x - 0.2 ? " left" : "";
  const msg = mine ? "⛰️ <b>You made it to the top!</b> 12,000 ft! +" + cur(R.d, mine.n || CHALLENGES.mountain.win) + ". Tomorrow your companion wears the <b>Explorer Beanie</b>!" + roomLine(st, "mountain")
    : R.xp >= GOAL ? "Almost at the summit! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to set up your last camp" + (R.nR - R.rings === 1 ? "" : "s") + "!"
    : "\u{1F97E} <b>" + mcFt(f).toLocaleString("en-US") + " ft</b> up · " + left + " XP to go" + (R.rings < R.nR ? " · " + (R.nR - R.rings) + " camp" + (R.nR - R.rings === 1 ? "" : "s") + " left" : "") + ".";
  const tents = MCAMP.slice(0, R.rings).map(([tx, ty], i) => '<span class="mccamp' + (slipUntil > Date.now() && i === R.rings - 1 ? " pop" : "") + '" style="left:' + tx + "%;bottom:" + ty + '%"><img class="mctent2" src="' + MCA + 'tent.webp" alt=""><i class="mcfire"></i><small>CAMP ' + (i + 1) + "</small></span>").join("");
  const yod = "";
  return '<div class="dccard dc-mountain' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle mctitle"><img class="nrtitleimg" src="' + MCA + 'title.webp" alt="" onerror="this.remove()"><b>Mountain Climb!</b></span>' +
    '<div class="dctrack mctrack">' + mcFx() + mcTrail(f) + tents + (mine ? '<img class="mcflag" src="' + MCA + 'flag.webp" alt="" style="left:' + MSUMMIT[0] + "%;bottom:" + (MSUMMIT[1] - 3) + '%">' : "") +
    '<button class="dcrun me mcme' + facing + (cheer === 1 ? " hop" : "") + (mine ? " sum" : "") + '" data-dc="yodel" style="left:' + x.toFixed(1) + "%;bottom:" + y.toFixed(1) + '%"><img class="mcpack" src="' + MCA + 'pack.webp" alt="">' + (ri ? '<img class="mcwho" src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + '<i class="mcdust"></i>' + yod + "<small>YOU</small></button>" +
    mcAlt(f, R.rings) + "</div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function mcScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="dcfx dcfx-mountain s-ready">' + mcBg() + '<div class="act a-mcme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + MCA + 'title.webp" alt=""><b>Mountain Climb!</b></span><h1>The summit is right there!</h1><p>120 XP and all 3 base camps. One last climb!</p><button class="fxgo" data-dcf="go"><span>⛰️ CLIMB TO THE TOP!</span></button></div></div>';
}
const mcCount = (a, b, ms) => { const N = 12, nums = Array.from({ length: N }, (_, i) => Math.round((a + (b - a) * i / (N - 1)) / 10) * 10);   // 🔢 the feet roll up like an odometer
  return '<div class="mccount" style="--ms:' + ms + 'ms"><span class="mcroll"><span style="animation-duration:' + ms + 'ms">' + nums.map(n => "<b>" + n.toLocaleString("en-US") + "</b>").join("") + "</span></span><small>FEET UP</small></div>"; };
function mcShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return [
    // 1. follow-cam: the camera rides up the whole trail with them, past the 3 camps, the altitude rolling up
    ['<div class="cam">' + mcScene3(3, false, "tiltup") + '<div class="act a-mcride"><img src="' + ri + '" alt=""></div>' + mcCount(0, 9000, 2400) + '</div>' + l3("UP, UP, UP!", "Past all 3 base camps"), 2600],
    // 2. the last steep stretch: wind, snow, huffing and puffing
    ['<div class="cam push">' + mcBg("peak") + '<div class="mcwind">' + Array.from({ length: 16 }, (_, i) => '<i style="top:' + ((i * 37) % 90 + 4) + "%;animation-delay:-" + ((i * 0.17) % 0.8).toFixed(2) + 's"></i>').join("") + '</div><div class="act a-mcclimb"><img src="' + ri + '" alt=""></div>' + mcCount(9000, 11900, 2000) + '<b class="fxsay">HUFF… PUFF…</b></div>' + l3("THE LAST STEEP STRETCH!", "Hold on tight!"), 2100],
    // 3. planting the flag, slow motion, and the echo
    ['<div class="cam">' + mcBg("peak") + '<img class="mcplant" src="' + MCA + 'flag.webp" alt=""><div class="act a-mcsum"><img src="' + ri + '" alt=""></div><i class="fxflash"></i><div class="mcecho"><b>I DID IT!</b><b>did it…</b><b>did it…</b></div></div>' + l3("12,000 FEET!", "You planted your flag!"), 2400],
    [mcHero(st, mine), 2700, true]
  ];
}
function mcHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam fxhero shake">' + mcBg("peak") + rays("sky") + '<div class="mcfirework">' + Array.from({ length: 3 }, (_, k) => '<span class="w' + k + '">' + Array.from({ length: 12 }, (_, i) => '<i style="--a:' + (i * 30) + 'deg"></i>').join("") + "</span>").join("") + "</div>" +
    '<img class="mcplant still" src="' + MCA + 'flag.webp" alt=""><div class="act a-mchero"><img src="' + ri + '" alt=""></div><div class="fxstamp">TOP OF<br>THE WORLD!</div></div>';
}
/* 🌱 Beanstalk (Dec 3, Ms. Ariana): pick a magic bean, XP grows a giant beanstalk up into the sky (their companion rides the top of it),
   each ring sprouts a big leaf, and at 120 XP + 3 rings it reaches the castle in the clouds. The pick stays on this computer (dc.bs). */
const BSA = "assets/beanstalk/";
const BEANS = { gold: "Golden", green: "Emerald", pink: "Pink", purple: "Purple", blue: "Blue", red: "Ruby" };
const bsKey = (sid, d) => "ck-bean:" + sid + ":" + d;
function bsPick(sid, d) { try { return JSON.parse(localStorage.getItem(bsKey(sid, d)) || "{}") || {}; } catch (e) { return {}; } }
function bsSave(sid, d, p) { try { localStorage.setItem(bsKey(sid, d), JSON.stringify(p)); } catch (e) {} }
// the plant inside any box: f = 0–1 grown, n leaves, o = { me: companion picture, done, grow: CSS-animated growth, cls }
function bsView(p, f, n, o) {
  o = o || {}; const c = p.c || "gold", base = 7, top = 74, h = Math.max(0, Math.min(1, f)) * (top - base);
  const leaves = [0.32, 0.58, 0.84].slice(0, n).map((t, i) => '<img class="bsleaf ' + (i % 2 ? "r" : "l") + (o.pop === i ? " pop" : "") + '" src="' + BSA + 'leaf.webp" alt="" style="bottom:' + (base + h * t).toFixed(1) + '%">').join("");
  const steps = Math.min(6, Math.floor(f * 6 + 1e-6)), sy = i => base + (top - base) * (i + 1) / 6.4, side = i => i % 2 ? -1 : 1;   // a leaf step every 20 XP
  const stepH = Array.from({ length: steps }, (_, i) => '<img class="bsstep ' + (side(i) > 0 ? "r" : "l") + (o.pop2 === i ? " pop" : "") + '" src="' + BSA + 'leaf.webp" alt="" style="bottom:' + sy(i).toFixed(1) + '%">').join("");
  const at = o.done ? null : steps ? steps - 1 : -1, mx = at == null ? 50 : at < 0 ? 66 : 50 + side(at) * 19, my = at == null ? 80 : at < 0 ? base - 3 : sy(at) - 5.5;
  const me = o.me ? '<button class="dcrun me bsme' + (o.done ? " done" : "") + (o.hop ? " hop" : "") + (o.jump ? " jump" : "") + '" data-dc="cheer:me" style="left:' + mx + "%;bottom:" + my.toFixed(1) + '%"><img src="' + esc(o.me) + '" alt="">' + "<small>YOU</small></button>" : "";
  return '<div class="bsview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '"><img class="bscastle" src="' + BSA + 'castle.webp" alt=""><i class="bsglow" style="--c:var(--bs-' + c + ')"></i>' +
    '<div class="bsstalk" style="height:' + h.toFixed(1) + '%"></div>' + leaves + stepH + '<img class="bsbean" src="' + BSA + "bean-" + c + '.webp" alt="">' + me + "</div>";
}
let bsLastStep = -1;
function bsCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.bs ? mine.bs : bsPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, left = Math.max(0, GOAL - R.xp), ft = Math.round(f * 100);
  const msg = !mine && !p.c ? "\u{1F449} Pick your magic bean above!" : mine ? "\u{1F3F0} <b>You reached the cloud castle!</b> +" + cur(R.d, mine.n || CHALLENGES.bean.win) + ". Tomorrow your companion wears the <b>Leafy Sprout Cap</b>!" + roomLine(st, "bean")
    : R.xp >= GOAL ? "So close to the clouds! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to sprout the last leaf" + (R.nR - R.rings === 1 ? "" : "s") + "!"
    : "\u{1F331} " + ft + "% of the way to the clouds · " + left + " XP to go" + (R.rings < R.nR ? " · " + (R.nR - R.rings) + (R.nR - R.rings === 1 ? " leaf" : " leaves") + " left" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker bspicker"><b>\u{1FAD8} Pick your magic bean!</b><div class="icgrid g3">' + Object.entries(BEANS).map(([k, n]) => '<button class="icpick" data-dc="bs:' + k + '"><img src="' + BSA + "bean-" + k + '.webp" alt=""><small>' + n + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-bean' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle bstitle"><img class="nrtitleimg" src="' + BSA + 'title.webp" alt="" onerror="this.remove()"><b>Beanstalk!</b></span>' +
    (() => { const stp = Math.min(6, Math.floor((p.c ? f : 0) * 6 + 1e-6)), jump = bsLastStep >= 0 && stp > bsLastStep; bsLastStep = stp; if (jump) setTimeout(() => { sig = ""; dcSync(C); }, 900);
      return '<div class="dctrack bstrack">' + bsView(p.c ? p : { c: "gold" }, p.c ? f : 0, R.rings, { me: ri || "assets/bracket/host.webp", done: !!mine, hop: cheer === 1, jump, pop2: jump ? stp - 1 : -1, pop: slipUntil > Date.now() ? R.rings - 1 : -1 }); })() +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const bsBg = cl => '<div class="fxbean ' + (cl || "") + '"></div>';
function bsScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.bs || {};
  return '<div class="dcfx dcfx-bean s-ready">' + bsBg() + '<div class="bstall">' + bsView(p, 0.92, 3, {}) + '</div><div class="act a-bsme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + BSA + 'title.webp" alt=""><b>Beanstalk!</b></span><h1>The cloud castle is right above you!</h1><p>120 XP and all 3 leaves. One last climb!</p><button class="fxgo" data-dcf="go"><span>\u{1F3F0} CLIMB TO THE CLOUDS!</span></button></div></div>';
}
function bsShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.bs || {};
  return [
    // 1. time-lapse: the magic bean bursts and the beanstalk shoots up
    ['<div class="cam">' + bsBg("") + '<div class="bstall lapse">' + bsView(p, 1, 3, { cls: "growing" }) + '</div><b class="fxsay">BOING!</b></div>' + l3("THE MAGIC BEAN GROWS…", String(BEANS[p.c] || "Golden").toUpperCase() + " BEAN"), 2400],
    // 2. riding up the beanstalk, the sky rushing past
    ['<div class="cam">' + bsBg("rush") + '<div class="bsrush"></div><div class="act a-bsride"><img src="' + ri + '" alt=""></div>' + speed(16) + "</div>" + l3("UP, UP, UP!", "Into the clouds!"), 2000],
    // 3. the castle doors open
    ['<div class="cam push">' + bsBg("sky") + '<img class="bscastlebig" src="' + BSA + 'castle.webp" alt=""><i class="bsdoor"></i><div class="act a-bsarrive"><img src="' + ri + '" alt=""></div><i class="fxflash"></i></div>' + l3("THE CLOUD CASTLE!", ""), 2300],
    [bsHero(st, mine), 2700, true]
  ];
}
function bsHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam fxhero shake">' + bsBg("sky") + rays("sky") + '<img class="bscastlebig still" src="' + BSA + 'castle.webp" alt=""><div class="act a-bshero"><img src="' + ri + '" alt=""></div><div class="fxstamp">ABOVE THE<br>CLOUDS!</div></div>';
}
/* 🚀 Rocket Launch (Dec 3, Ms. Ariana): pick a color; each ring builds a part from the bottom up (1 = engine + fins, 2 = body
   with the window, 3 = nose cone; parts not built yet show as a see-through blueprint); XP fills the fuel gauge. 120 XP + 3 rings = BLAST OFF. dc.rk = {c} */
const RKA = "assets/rocket/";
const RKC = { red: "Red", blue: "Blue", green: "Green", purple: "Purple", orange: "Orange", pink: "Pink" };
const rkKey = (sid, d) => "ck-rocket:" + sid + ":" + d;
function rkPick(sid, d) { try { return JSON.parse(localStorage.getItem(rkKey(sid, d)) || "{}") || {}; } catch (e) { return {}; } }
function rkSave(sid, d, p) { try { localStorage.setItem(rkKey(sid, d), JSON.stringify(p)); } catch (e) {} }
// the rocket in "units" (body = 60 wide), scaled to fit. o = { fitH, fitW, cls, flame, pop: index of the part that just got built }
function rocketView(p, n, o) {
  o = o || {}; const c = p.c || "red", B = 60, bw = B / 0.65, bh = bw * 187 / 360, yh = B * 278 / 300, nw = B * 0.96, nh = nw * 270 / 300, W = 130;
  const yB = bh * 0.93, nB = yB + yh * 0.97, H = nB + nh + 2, fl = o.flame ? 120 * 0.35 : 0;
  const s = Math.min((o.fitH || 300) / (H + fl), (o.fitW || 160) / W), u = v => (v * s).toFixed(1) + "px";
  const part = (f, w, b, i, z) => '<img class="rkpart' + (i >= n ? " ghost" : "") + (o.pop === i ? " pop" : "") + '" src="' + RKA + f + "-" + c + '.webp" alt="" style="left:' + u((W - w) / 2) + ";bottom:" + u(fl + b) + ";width:" + u(w) + ";z-index:" + z + '">';
  return '<div class="rkview' + (o.cls ? " " + o.cls : "") + '" style="width:' + u(W) + ";height:" + u(H + fl) + '">' +
    (o.flame ? '<img class="rkflame" src="' + RKA + 'flame.webp" alt="" style="left:' + u((W - 44) / 2) + ";bottom:0;width:" + u(44) + '">' : "") +
    part("base", bw, 0, 0, 2) + part("body", B, yB, 1, 4) + part("nose", nw, nB, 2, 3) + "</div>";
}
const rkFuel = f => '<div class="rkfuel"><i style="height:' + (Math.max(0, Math.min(1, f)) * 71).toFixed(1) + '%"></i><img src="' + RKA + 'fuel.webp" alt=""><b>' + Math.round(Math.max(0, Math.min(1, f)) * 100) + "%</b></div>";
let rkRumble = 0;
function rkCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.rk ? mine.rk : rkPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, left = Math.max(0, GOAL - R.xp), n = mine ? 3 : R.rings;
  const part = ["engine", "body", "nose cone"][Math.min(2, n)];
  const msg = !mine && !p.c ? "\u{1F449} Pick your rocket’s color above!" : mine ? "\u{1F680} <b>BLAST OFF!</b> Your rocket made it to space! +" + cur(R.d, mine.n || CHALLENGES.rocket.win) + ". Tomorrow your companion wears the <b>Rocket Cone Hat</b>!" + roomLine(st, "rocket")
    : R.xp >= GOAL ? "Fuel is FULL! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to build the " + part + "!"
    : "⛽ " + Math.round(f * 100) + "% fuel · " + left + " XP to go" + (n < 3 ? " · next ring builds the <b>" + part + "</b>" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker rkpicker"><b>\u{1F680} Pick your rocket’s color!</b><div class="icgrid g3">' + Object.entries(RKC).map(([k, nm]) => '<button class="icpick" data-dc="rk:' + k + '"><img src="' + RKA + "body-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-rocket' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle rktitle"><img class="nrtitleimg" src="' + RKA + 'title.webp" alt="" onerror="this.remove()"><b>Rocket Launch!</b></span>' +
    '<div class="dctrack rktrack">' + rkFuel(f) + '<button class="rkbtn' + (mine ? " flown" : "") + (rkRumble > Date.now() ? " rum" : "") + '" data-dc="rkrum" aria-label="Rev the engine">' + rocketView(p.c ? p : { c: "red" }, n, { fitH: 200, fitW: 110, flame: rkRumble > Date.now() || !!mine, pop: slipUntil > Date.now() ? n - 1 : -1 }) + "</button>" +
    '<button class="dcrun me rkme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "" + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const rkBg = cl => '<div class="fxpad3 ' + (cl || "") + '"></div>';
function rkScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.rk || {};
  return '<div class="dcfx dcfx-rocket s-ready">' + rkBg() + '<div class="rktall">' + rocketView(p, 3, { fitH: innerHeight * 0.55, fitW: innerWidth * 0.2 }) + '</div><div class="act a-rkme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + RKA + 'title.webp" alt=""><b>Rocket Launch!</b></span><h1>All systems GO!</h1><p>Fuel full, all 3 parts built. Ready for launch!</p><button class="fxgo" data-dcf="go"><span>\u{1F680} START THE COUNTDOWN!</span></button></div></div>';
}
function rkShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.rk || {}, H = innerHeight, Wd = innerWidth;
  return [
    // 1. the countdown
    ['<div class="cam push">' + rkBg("") + '<div class="rktall">' + rocketView(p, 3, { fitH: H * 0.62, fitW: Wd * 0.3 }) + '</div><div class="rkcount"><b>3</b><b>2</b><b>1</b></div></div>' + l3("COUNTDOWN!", "All systems go"), 3000],
    // 2. ignition: fire, smoke, everything shakes
    ['<div class="cam shake">' + rkBg("") + '<img class="rksmoke l" src="' + RKA + 'smoke.webp" alt=""><img class="rksmoke r" src="' + RKA + 'smoke.webp" alt=""><div class="rktall shaking">' + rocketView(p, 3, { fitH: H * 0.7, fitW: Wd * 0.3, flame: 1 }) + '</div><div class="act a-rkcover"><img src="' + ri + '" alt=""></div><b class="fxsay">RUMBLE!</b></div>' + l3("IGNITION!", ""), 2000],
    // 3. lift off: up through the sky into the stars
    ['<div class="cam">' + rkBg("climb") + speed(18) + '<div class="rktall liftoff">' + rocketView(p, 3, { fitH: H * 0.55, fitW: Wd * 0.3, flame: 1 }) + '</div><i class="fxflash"></i><b class="fxsay">WHOOOSH!</b></div>' + l3("BLAST OFF!", String(RKC[p.c] || "Red").toUpperCase() + " ROCKET"), 2400],
    [rkHero(st, mine), 2700, true]
  ];
}
function rkHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.rk || {};
  return '<div class="cam fxhero shake"><div class="fxdeep"></div>' + rays("purple") + '<div class="rktall space">' + rocketView(p, 3, { fitH: innerHeight * 0.6, fitW: innerWidth * 0.3, flame: 1 }) + '</div><div class="act a-rkhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">TO THE<br>STARS!</div></div>';
}
/* 🍕 Pizza Party (Dec 3, Ms. Ariana): XP heats the brick oven; ring 1 = sauce, ring 2 = cheese, ring 3 = the topping THEY pick (single
   pieces scattered, no clumps). At 120 XP + 3 rings it bakes and slides out, sliced and steaming. The pick is saved with the finish (dc.pz). */
const PZA = "assets/pizza/";
const rnd = seed => { let s = seed % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const PZT = { pep: "Pepperoni", mush: "Mushrooms", pepper: "Green Peppers", pine: "Pineapple", olive: "Olives" };
const pzKey = (sid, d) => "ck-pizza:" + sid + ":" + d;
function pzPick(sid, d) { try { return JSON.parse(localStorage.getItem(pzKey(sid, d)) || "{}") || {}; } catch (e) { return {}; } }
function pzSave(sid, d, p) { try { localStorage.setItem(pzKey(sid, d), JSON.stringify(p)); } catch (e) {} }
// the pizza on its peel. n = layers (1 sauce, 2 cheese, 3 topping), o = { cls, baked, sliced, pop }
function pizzaView(p, n, o) {
  o = o || {}; const T = p.t || "pep";
  const r = rnd(T.length * 97 + 13), pts = [];
  for (let i = 0; i < 40 && pts.length < 9; i++) { const a = i * 2.39996 + r() * 0.4, d = Math.sqrt((i + 0.5) / 10.5) * 0.92; if (d > 1) continue; const x = 50 + Math.cos(a) * d * 29, y = 44 + Math.sin(a) * d * 27; if (pts.some(q => Math.hypot(q[0] - x, q[1] - y) < 13)) continue; pts.push([x, y]); }
  const tops = n >= 3 && p.t ? pts.map(([x, y], i) => '<img class="pztop' + (o.pop === 2 ? " pop" : "") + '" src="' + PZA + T + '.webp" alt="" style="left:' + x.toFixed(1) + "%;top:" + y.toFixed(1) + "%;transform:translate(-50%,-50%) rotate(" + Math.round(r() * 360) + "deg);animation-delay:" + (i * 0.06).toFixed(2) + 's">').join("") : "";
  return '<div class="pzview' + (o.cls ? " " + o.cls : "") + (o.baked ? " baked" : "") + '"><img class="pzdough" src="' + PZA + 'dough.webp" alt="">' +
    (n >= 1 ? '<img class="pzsauce' + (o.pop === 0 ? " pop" : "") + '" src="' + PZA + 'sauce.webp" alt="">' : "") + (n >= 2 ? '<img class="pzcheese' + (o.pop === 1 ? " pop" : "") + '" src="' + PZA + 'cheese.webp" alt="">' : "") + tops +
    (o.sliced ? '<svg class="pzcuts" viewBox="0 0 100 100"><path d="M50 7 V81 M18 44 H82 M27 18 L73 70 M73 18 L27 70"/></svg>' : "") +
    (o.baked ? '<img class="pzsteam s1" src="' + PZA + 'steam.webp" alt=""><img class="pzsteam s2" src="' + PZA + 'steam.webp" alt="">' : "") + "</div>";
}
const pzOven = f => '<div class="pzoven"><i style="height:' + (Math.max(0, Math.min(1, f)) * 100).toFixed(1) + '%"></i><b>\u{1F525} ' + Math.round(Math.max(0, Math.min(1, f)) * 100) + "%</b></div>";
function pzCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.pz ? mine.pz : pzPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, n = mine ? 3 : R.rings, need = !mine && R.rings >= 3 && !p.t, left = Math.max(0, GOAL - R.xp);
  const nx = ["sauce", "cheese", "topping"][Math.min(2, n)];
  const msg = need ? "\u{1F449} Pick your topping above!" : mine ? "\u{1F355} <b>Pizza’s ready!</b> Hot and bubbly! +" + cur(R.d, mine.n || CHALLENGES.pizza.win) + ". Tomorrow your companion wears the <b>Chef Hat</b>!" + roomLine(st, "pizza")
    : R.xp >= GOAL ? "The oven is HOT! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to add the " + nx + "!"
    : "\u{1F525} Oven " + Math.round(f * 100) + "% hot · " + left + " XP to go" + (n < 3 ? " · next ring adds the <b>" + nx + "</b>" : "") + ".";
  const picker = need ? '<div class="icpicker pzpicker"><b>\u{1F355} Last ring! Pick your topping:</b><div class="icgrid g3">' + Object.entries(PZT).map(([k, nm]) => '<button class="icpick" data-dc="pz:' + k + '"><img src="' + PZA + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-pizza' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle pztitle"><img class="nrtitleimg" src="' + PZA + 'title.webp" alt="" onerror="this.remove()"><b>Pizza Party!</b></span>' +
    '<div class="dctrack pztrack">' + pzOven(f) + '<button class="pzbtn" data-dc="wobble" aria-label="Spin your pizza">' + pizzaView(p, n, { baked: !!mine, sliced: !!mine, pop: slipUntil > Date.now() ? n - 1 : -1 }) + "</button>" +
    '<button class="dcrun me pzme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const pzBg = cl => '<div class="fxpz ' + (cl || "") + '"></div>';
function pzScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.pz || {};
  return '<div class="dcfx dcfx-pizza s-ready">' + pzBg() + '<div class="pztall">' + pizzaView(p, 3, {}) + '</div><div class="act a-pzme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + PZA + 'title.webp" alt=""><b>Pizza Party!</b></span><h1>Into the oven it goes!</h1><p>The oven is hot and your pizza is ready. Bake it!</p><button class="fxgo" data-dcf="go"><span>\u{1F525} BAKE IT!</span></button></div></div>';
}
function pzShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.pz || {};
  return [
    // 1. the toppings land one layer at a time
    ['<div class="cam push">' + pzBg("table") + '<div class="pztall top">' + pizzaView(p, 3, { cls: "build" }) + '</div><b class="fxsay">SPLAT!</b></div>' + l3("SAUCE… CHEESE… " + String(PZT[p.t] || "PEPPERONI").toUpperCase() + "!", ""), 2600],
    // 2. into the glowing oven
    ['<div class="cam">' + pzBg("oven") + '<div class="pzflames"></div><div class="pztall inoven">' + pizzaView(p, 3, {}) + "</div></div>" + l3("BAKING…", "Hot hot hot!"), 2200],
    // 3. it slides out, bubbly, and gets sliced
    ['<div class="cam push">' + pzBg("table") + '<div class="pztall out">' + pizzaView(p, 3, { baked: 1, sliced: 1, cls: "slicing" }) + '</div><div class="act a-pzyum"><img src="' + ri + '" alt=""></div><b class="fxsay">YUM!</b></div>' + l3("HOT AND BUBBLY!", ""), 2400],
    [pzHero(st, mine), 2700, true]
  ];
}
function pzHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.pz || {};
  return '<div class="cam fxhero shake">' + pzBg("table") + rays("lava") + '<div class="pztall pzhero">' + pizzaView(p, 3, { baked: 1, sliced: 1 }) + '</div><div class="act a-pzhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">PIZZA<br>PARTY!</div></div>';
}
/* 🤖 Build-a-Bot (Dec 3, Ms. Ariana): pick a color; ring 1 = legs, ring 2 = body, ring 3 = head (parts not built yet show as a blueprint
   outline); XP charges the battery. At 120 XP + 3 rings it POWERS ON: eyes light up and it dances. dc.bt = {c} */
const BTA = "assets/bot/";
const BTC = { teal: "Teal", red: "Red", blue: "Blue", green: "Green", purple: "Purple", yellow: "Yellow" };
const btKey = (sid, d) => "ck-bot:" + sid + ":" + d;
function btPick(sid, d) { try { return JSON.parse(localStorage.getItem(btKey(sid, d)) || "{}") || {}; } catch (e) { return {}; } }
function btSave(sid, d, p) { try { localStorage.setItem(btKey(sid, d), JSON.stringify(p)); } catch (e) {} }
function botView(p, n, o) {
  o = o || {}; const c = p.c || "teal", W = 130, lw = 64, lh = lw * 317 / 340, bw = 100, bh = bw * 226 / 420, hw = 66, hh = hw * 310 / 340;
  const bB = lh * 0.90, hB = bB + bh * 0.90, H = hB + hh;
  const s = Math.min((o.fitH || 300) / H, (o.fitW || 160) / W), u = v => (v * s).toFixed(1) + "px";
  const part = (f, w, b, i, z) => '<img class="btpart' + (i >= n ? " ghost" : "") + (o.pop === i ? " pop" : "") + '" src="' + BTA + f + "-" + c + '.webp" alt="" style="left:' + u((W - w) / 2) + ";bottom:" + u(b) + ";width:" + u(w) + ";z-index:" + z + '">';
  const face = o.on && n >= 3 ? '<img class="btface" src="' + BTA + 'face.webp" alt="" style="left:' + u((W - hw * 0.56) / 2) + ";bottom:" + u(hB + hh * 0.20) + ";width:" + u(hw * 0.56) + '">' : "";
  return '<div class="btview' + (o.cls ? " " + o.cls : "") + (o.on ? " on" : "") + '" style="width:' + u(W) + ";height:" + u(H) + '"><div class="btbody">' + part("legs", lw, 0, 0, 1) + part("body", bw, bB, 1, 3) + part("head", hw, hB, 2, 2) + face + "</div>" +
    (o.spark ? '<img class="btspark" src="' + BTA + 'spark.webp" alt="">' : "") + "</div>";
}
const btBat = f => '<div class="btbat"><i style="height:' + (Math.max(0, Math.min(1, f)) * 66).toFixed(1) + '%"></i><img src="' + BTA + 'battery.webp" alt=""><b>' + Math.round(Math.max(0, Math.min(1, f)) * 100) + "%</b></div>";
let btZap = 0;
function btCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.bt ? mine.bt : btPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, n = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp);
  const nx = ["legs", "body", "head"][Math.min(2, n)];
  const msg = !mine && !p.c ? "\u{1F449} Pick your robot’s color above!" : mine ? "\u{1F916} <b>BEEP BOOP!</b> Your robot powered on! +" + cur(R.d, mine.n || CHALLENGES.bot.win) + ". Tomorrow your companion wears the <b>Robot Antenna Headband</b>!" + roomLine(st, "bot")
    : R.xp >= GOAL ? "Battery FULL! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to build the " + nx + "!"
    : "⚡ " + Math.round(f * 100) + "% charged · " + left + " XP to go" + (n < 3 ? " · next ring builds the <b>" + nx + "</b>" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker btpicker"><b>\u{1F916} Pick your robot’s color!</b><div class="icgrid g3">' + Object.entries(BTC).map(([k, nm]) => '<button class="icpick" data-dc="bt:' + k + '"><img src="' + BTA + "head-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-bot' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle bttitle"><img class="nrtitleimg" src="' + BTA + 'title.webp" alt="" onerror="this.remove()"><b>Build-a-Bot!</b></span>' +
    '<div class="dctrack bttrack">' + btBat(f) + '<button class="btbtn" data-dc="btzap" aria-label="Zap your robot">' + botView(p.c ? p : { c: "teal" }, n, { fitH: 200, fitW: 120, on: !!mine, spark: btZap > Date.now(), cls: mine ? "dance" : "", pop: slipUntil > Date.now() ? n - 1 : -1 }) + "</button>" +
    '<button class="dcrun me btme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const btBg = cl => '<div class="fxbt ' + (cl || "") + '"></div>';
function btScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.bt || {};
  return '<div class="dcfx dcfx-bot s-ready">' + btBg() + '<div class="bttall">' + botView(p, 3, { fitH: innerHeight * 0.55, fitW: innerWidth * 0.25 }) + '</div><div class="act a-btme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + BTA + 'title.webp" alt=""><b>Build-a-Bot!</b></span><h1>Your robot is built!</h1><p>Battery full, all 3 parts on. Flip the switch!</p><button class="fxgo" data-dcf="go"><span>⚡ POWER ON!</span></button></div></div>';
}
function btShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.bt || {}, H = innerHeight, Wd = innerWidth;
  return [
    // 1. the parts click together, bottom to top
    ['<div class="cam push">' + btBg("") + '<div class="bttall stack">' + botView(p, 3, { fitH: H * 0.66, fitW: Wd * 0.35 }) + '</div><b class="fxsay">CLICK!</b></div>' + l3("LEGS… BODY… HEAD!", String(BTC[p.c] || "Teal").toUpperCase() + " ROBOT"), 2500],
    // 2. the power surge
    ['<div class="cam shake">' + btBg("dark") + '<div class="bttall">' + botView(p, 3, { fitH: H * 0.66, fitW: Wd * 0.35, spark: 1 }) + '</div><i class="fxflash"></i><b class="fxsay">ZAP!</b></div>' + l3("POWERING UP…", ""), 1900],
    // 3. the eyes light up, then it dances
    ['<div class="cam">' + btBg("") + '<div class="bttall">' + botView(p, 3, { fitH: H * 0.7, fitW: Wd * 0.35, on: 1, cls: "dance" }) + '</div><div class="act a-btdance"><img src="' + ri + '" alt=""></div><b class="fxsay">BEEP BOOP!</b></div>' + l3("IT’S ALIVE!", "Dance party!"), 2500],
    [btHero(st, mine), 2700, true]
  ];
}
function btHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.bt || {};
  return '<div class="cam fxhero shake">' + btBg("") + rays("aqua") + '<div class="bttall bthero">' + botView(p, 3, { fitH: innerHeight * 0.62, fitW: innerWidth * 0.3, on: 1, cls: "dance" }) + '</div><div class="act a-bthero"><img src="' + ri + '" alt=""></div><div class="fxstamp">ROBOT<br>BUDDY!</div></div>';
}
/* 🥚 Dragon Egg (Dec 4, Ms. Ariana): pick an egg color; XP keeps it warm in its nest (it glows brighter and wiggles more); each ring
   makes a crack; at 120 XP + 3 rings it HATCHES into a baby dragon in their color. dc.dg = {c} */
const DGA = "assets/dragon/";
const DGC = { red: "Ruby Red", green: "Forest Green", blue: "Sky Blue", purple: "Royal Purple", gold: "Golden", pink: "Pink" };
const DGH = { red: "#FF6A3A", green: "#7CFF6A", blue: "#6AC8FF", purple: "#C08AFF", gold: "#FFD34D", pink: "#FF8AD0" };
const pickKey = (k, sid, d) => "ck-" + k + ":" + sid + ":" + d;
const pickGet = (k, sid, d) => { try { return JSON.parse(localStorage.getItem(pickKey(k, sid, d)) || "{}") || {}; } catch (e) { return {}; } };
const pickSet = (k, sid, d, p) => { try { localStorage.setItem(pickKey(k, sid, d), JSON.stringify(p)); } catch (e) {} };
const dgPick = (sid, d) => pickGet("dragon", sid, d), ptPick = (sid, d) => pickGet("potion", sid, d);
// the nest + egg (or the hatched baby). f = warmth 0–1, n = cracks, o = { hatched, cls, pop }
function dragonView(p, f, n, o) {
  o = o || {}; const c = p.c || "red", w = Math.max(0, Math.min(1, f));
  /* 🥚 Dec 4 (Ms. Ariana): the cracks SPREAD as XP comes in. A first hairline crack starts at 10 XP; every ring adds another crack;
     each crack opens out from its middle as the XP grows (about a quarter long at the start, all the way across at 120 XP). */
  // 🥚 Dec 4 (Ms. Ariana): "spread out more": cracks all over the egg. XP opens one at 10, 45 and 85 XP; each ring adds one more.
  // Every crack keeps growing longer with the XP (full length at 120). They're masked to the egg's shape so they never stick out.
  const xpN = (w * 120 >= 10 ? 1 : 0) + (w * 120 >= 45 ? 1 : 0) + (w * 120 >= 85 ? 1 : 0);
  const C6 = [[50, 50, 8, 1.15], [45, 26, -24, 1.0], [56, 74, 18, 1.0], [30, 40, 62, 0.8], [70, 58, -58, 0.8], [50, 14, 4, 0.75]];
  const grow = i => o.hatched ? 1 : Math.max(0.25, Math.min(1, w * 1.15 - i * 0.05)), open = v => (50 - 50 * v).toFixed(1) + "%";
  const cracks = '<div class="dgcracks" style="-webkit-mask-image:url(' + DGA + "egg-" + c + '.webp);mask-image:url(' + DGA + "egg-" + c + '.webp)">' + C6.slice(0, Math.min(6, xpN + n)).map(([x, y, r, s2], i) => '<img class="dgcrack' + (o.pop === n - 1 && i === xpN + n - 1 ? " pop" : "") + '" src="' + DGA + 'crack2.webp" alt="" style="left:' + x + "%;top:" + y + "%;width:" + (s2 * 100) + "%;transform:translate(-50%,-50%) rotate(" + r + "deg);clip-path:inset(0 " + open(grow(i)) + " 0 " + open(grow(i)) + ')">').join("") + "</div>";
  return '<div class="dgview' + (o.cls ? " " + o.cls : "") + (o.hatched ? " hatched" : "") + '" style="--glow:' + DGH[c] + ";--w:" + w.toFixed(2) + '"><i class="dgglow"></i><img class="dgnest" src="' + DGA + 'nest.webp" alt="">' +
    (o.hatched ? '<img class="dgshell" src="' + DGA + "shell-" + c + '.webp" alt=""><img class="dgbaby" src="' + DGA + "baby-" + c + '.webp" alt="">'
      : '<div class="dgegg' + (w >= 0.34 ? " w1" : "") + (w >= 0.67 ? " w2" : "") + (w >= 1 ? " w3" : "") + '"><img src="' + DGA + "egg-" + c + '.webp" alt="">' + cracks + "</div>") + "</div>";
}
function dgCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.dg ? mine.dg : dgPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, n = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp);
  const msg = !mine && !p.c ? "\u{1F449} Pick your dragon egg above!" : mine ? "\u{1F409} <b>It hatched!</b> Say hi to your baby dragon! +" + cur(R.d, mine.n || CHALLENGES.dragon.win) + ". Tomorrow your companion wears the <b>Dragon Horns Headband</b>!" + roomLine(st, "dragon")
    : R.xp >= GOAL ? "Your egg is toasty warm! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to crack it open!"
    : "\u{1F525} " + Math.round(f * 100) + "% warm · " + left + " XP to go" + (n < 3 ? " · " + (3 - n) + " more ring" + (3 - n === 1 ? "" : "s") + " for a new crack" : "") + " · the cracks spread with every XP" + ".";
  const picker = !mine && !p.c ? '<div class="icpicker dgpicker"><b>\u{1F95A} Pick your dragon egg!</b><div class="icgrid g3">' + Object.entries(DGC).map(([k, nm]) => '<button class="icpick" data-dc="dg:' + k + '"><img src="' + DGA + "egg-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-dragon' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle dgtitle"><img class="nrtitleimg" src="' + DGA + 'title.webp" alt="" onerror="this.remove()"><b>Dragon Egg!</b></span>' +
    '<div class="dctrack dgtrack"><button class="dgbtn" data-dc="wobble" aria-label="Pat your egg">' + dragonView(p.c ? p : { c: "red" }, p.c ? f : 0, n, { hatched: !!mine, pop: slipUntil > Date.now() ? n - 1 : -1 }) + "</button>" +
    '<button class="dcrun me dgme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const dgBg = cl => '<div class="fxdg ' + (cl || "") + '"></div>';
function dgScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.dg || {};
  return '<div class="dcfx dcfx-dragon s-ready">' + dgBg() + '<div class="dgtall">' + dragonView(p, 1, 3, { cls: "shake" }) + '</div><div class="act a-dgme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + DGA + 'title.webp" alt=""><b>Dragon Egg!</b></span><h1>Something is moving inside…</h1><p>Warm and cracked all over. It’s about to hatch!</p><button class="fxgo" data-dcf="go"><span>\u{1F95A} HATCH IT!</span></button></div></div>';
}
function dgShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.dg || {};
  return [
    ['<div class="cam push">' + dgBg("") + '<div class="dgtall close">' + dragonView(p, 1, 3, { cls: "shake" }) + '</div><b class="fxsay">CRACK!</b></div>' + l3("CRACK… CRACK…", String(DGC[p.c] || "Ruby Red").toUpperCase() + " EGG"), 2300],
    ['<div class="cam">' + dgBg("") + '<div class="dgtall">' + dragonView(p, 1, 3, { cls: "burst" }) + '</div><i class="fxflash"></i><b class="fxsay">POP!</b></div>' + l3("HERE IT COMES!", ""), 1800],
    ['<div class="cam">' + dgBg("") + '<div class="dgtall hatch">' + dragonView(p, 1, 3, { hatched: 1 }) + '</div><div class="act a-dgwave"><img src="' + ri + '" alt=""></div><b class="fxsay">RAWR!</b></div>' + l3("A BABY DRAGON!", "Say hello!"), 2500],
    [dgHero(st, mine), 2700, true]
  ];
}
function dgHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.dg || {};
  return '<div class="cam fxhero shake">' + dgBg("") + rays("lava") + '<div class="dgtall dghero">' + dragonView(p, 1, 3, { hatched: 1 }) + '</div><div class="act a-dghero"><img src="' + ri + '" alt=""></div><div class="fxstamp">IT<br>HATCHED!</div></div>';
}
/* 🧪 Potion Lab (Dec 4, Ms. Ariana): pick a potion color; XP heats the cauldron (the fire grows, bubbles rise); ring 1 = a glowing
   mushroom, ring 2 = a crystal, ring 3 = a star flower, each dropping in with a splash; at 120 XP + 3 rings it swirls up. dc.pt = {c} */
const PTA = "assets/potion/";
const PTC = { purple: "Purple", pink: "Pink", green: "Green", blue: "Blue", gold: "Gold", red: "Red" };
const PTI = ["mushroom", "crystal", "flower"];
function potionView(p, f, n, o) {
  o = o || {}; const c = p.c || "purple", w = Math.max(0, Math.min(1, f));
  const ing = PTI.slice(0, n).map((k, i) => '<img class="ptin i' + i + (o.pop === i ? " drop" : "") + '" src="' + PTA + k + '.webp" alt="">').join("");
  const bub = Array.from({ length: Math.round(2 + w * 6) }, (_, i) => '<i style="left:' + (22 + (i * 23) % 56) + "%;animation-delay:-" + ((i * 0.37) % 1.6).toFixed(2) + 's"></i>').join("");
  return '<div class="ptview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '" style="--fw:' + (0.45 + w * 0.6).toFixed(2) + '"><img class="ptfire" src="' + PTA + 'fire.webp" alt=""><img class="ptpot" src="' + PTA + "cauldron-" + c + '.webp" alt=""><div class="ptbub">' + bub + "</div><div class=\"ptins\">" + ing + "</div>" +
    (o.pop >= 0 ? '<img class="ptsplash" src="' + PTA + "splash-" + c + '.webp" alt="">' : "") + (o.done ? '<img class="ptswirl" src="' + PTA + "swirl-" + c + '.webp" alt="">' : "") + "</div>";
}
function ptCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.pt ? mine.pt : ptPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, n = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp);
  const nx = ["glowing mushroom", "crystal", "star flower"][Math.min(2, n)];
  const msg = !mine && !p.c ? "\u{1F449} Pick your potion color above!" : mine ? "\u{1F9EA} <b>Your potion is ready!</b> Pure magic! +" + cur(R.d, mine.n || CHALLENGES.potion.win) + ". Tomorrow your companion wears the <b>Wizard Hat</b>!" + roomLine(st, "potion")
    : R.xp >= GOAL ? "The cauldron is bubbling! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to add the " + nx + "!"
    : "\u{1F525} " + Math.round(f * 100) + "% hot · " + left + " XP to go" + (n < 3 ? " · next ring adds the <b>" + nx + "</b>" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker ptpicker"><b>\u{1F9EA} Pick your potion color!</b><div class="icgrid g3">' + Object.entries(PTC).map(([k, nm]) => '<button class="icpick" data-dc="pt:' + k + '"><img src="' + PTA + "cauldron-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-potion' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle pttitle"><img class="nrtitleimg" src="' + PTA + 'title.webp" alt="" onerror="this.remove()"><b>Potion Lab!</b></span>' +
    '<div class="dctrack pttrack"><button class="ptbtn" data-dc="wobble" aria-label="Stir your potion">' + potionView(p.c ? p : { c: "purple" }, p.c ? f : 0, n, { done: !!mine, pop: slipUntil > Date.now() ? n - 1 : -1 }) + "</button>" +
    '<button class="dcrun me ptme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const ptBg = cl => '<div class="fxpt ' + (cl || "") + '"></div>';
function ptScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.pt || {};
  return '<div class="dcfx dcfx-potion s-ready">' + ptBg() + '<div class="pttall">' + potionView(p, 1, 3, {}) + '</div><div class="act a-ptme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + PTA + 'title.webp" alt=""><b>Potion Lab!</b></span><h1>All 3 ingredients are in!</h1><p>The cauldron is bubbling. Give it one big stir!</p><button class="fxgo" data-dcf="go"><span>\u{1FA84} STIR THE POTION!</span></button></div></div>';
}
function ptShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.pt || {};
  return [
    ['<div class="cam push">' + ptBg("") + '<div class="pttall drops">' + potionView(p, 1, 3, { cls: "dropall" }) + '</div><b class="fxsay">PLOP!</b></div>' + l3("MUSHROOM… CRYSTAL… STAR FLOWER!", ""), 2600],
    ['<div class="cam shake">' + ptBg("") + '<div class="pttall">' + potionView(p, 1, 3, { pop: 2, cls: "boil" }) + '</div><b class="fxsay">BLUB BLUB!</b></div>' + l3("IT’S BUBBLING…", ""), 1900],
    ['<div class="cam">' + ptBg("") + '<div class="pttall">' + potionView(p, 1, 3, { done: 1 }) + '</div><i class="fxflash"></i><div class="act a-ptwow"><img src="' + ri + '" alt=""></div><b class="fxsay">WHOOSH!</b></div>' + l3("MAGIC!", String(PTC[p.c] || "Purple").toUpperCase() + " POTION"), 2400],
    [ptHero(st, mine), 2700, true]
  ];
}
function ptHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.pt || {};
  return '<div class="cam fxhero shake">' + ptBg("") + rays("purple") + '<div class="pttall pthero">' + potionView(p, 1, 0, { done: 1 }) + '</div><div class="act a-pthero"><img src="' + ri + '" alt=""></div><div class="fxstamp">PURE<br>MAGIC!</div></div>';
}
/* 🍪 Cookie Bake (Dec 4, Ms. Ariana): pick a frosting color; XP heats the oven; ring 1 = the dough goes on the tray,
   ring 2 = chocolate chips + candies, ring 3 = it bakes golden. At 120 XP + 3 rings the frosting drizzles on and… CHOMP. dc.cb = {c} */
const CBA = "assets/cookie/";
const CBC = { pink: "Pink", white: "Vanilla", choc: "Chocolate", blue: "Blue", purple: "Purple", yellow: "Lemon", green: "Mint" };
const CBCHIP = [[30, 27], [52, 17], [44, 47], [20, 52], [33, 74], [57, 82], [70, 21], [18, 33]], CBCANDY = [["red", 40, 30], ["blue", 26, 42], ["yellow", 50, 64], ["green", 60, 31], ["purple", 44, 88], ["orange", 15, 68]];
const cbPick = (sid, d) => pickGet("cookie", sid, d);
function cookieView(p, n, o) {
  o = o || {}; const c = p.c || "pink", baked = n >= 3 || o.baked, bite = !!o.bite;
  const base = bite ? "bitten" : baked ? "baked" : "dough", mk = "url(" + CBA + base + ".webp)", ms = bite ? "93.4% 100%" : "100% 100%";
  const mix = n >= 2 ? CBCHIP.map(([x, y], i) => '<img class="cbchip' + (o.pop === 1 ? " pop" : "") + '" src="' + CBA + 'chip.webp" alt="" style="left:' + x + "%;top:" + y + "%;animation-delay:" + (i * 0.07).toFixed(2) + 's">').join("") +
    CBCANDY.map(([k, x, y], i) => '<img class="cbcandy' + (o.pop === 1 ? " pop" : "") + '" src="' + CBA + "cd-" + k + '.webp" alt="" style="left:' + x + "%;top:" + y + "%;animation-delay:" + (0.3 + i * 0.07).toFixed(2) + 's">').join("") : "";
  return '<div class="cbview' + (o.cls ? " " + o.cls : "") + (baked ? " baked" : "") + '"><img class="cbtray" src="' + CBA + 'tray.webp" alt="">' +
    (n >= 1 || o.baked ? '<div class="cbcookie' + (baked ? " big" : "") + (o.pop === 0 ? " plop" : "") + (o.pop === 2 ? " bake" : "") + '"><img class="cbbase' + (bite ? " bite" : "") + '" src="' + CBA + base + '.webp" alt="">' +
      '<div class="cbtop" style="-webkit-mask-image:' + mk + ";mask-image:" + mk + ";-webkit-mask-size:" + ms + ";mask-size:" + ms + '">' + mix + (o.frost ? '<img class="cbfrost" src="' + CBA + "fr-" + c + '.webp" alt="">' : "") + "</div>" +
      (bite ? '<i class="cbcrumbs"></i>' : "") + "</div>" : "") + (baked ? '<div class="cbsteam"><i></i><i></i><i></i></div>' : "") + "</div>";
}
function cbCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.cb ? mine.cb : cbPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, n = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp);
  const nx = ["put the dough on the tray", "add chocolate chips and candies", "bake it golden"][Math.min(2, n)];
  const msg = !mine && !p.c ? "\u{1F449} Pick your frosting color above!" : mine ? "\u{1F36A} <b>Fresh from the oven!</b> CHOMP! +" + cur(R.d, mine.n || CHALLENGES.cookie.win) + ". Tomorrow your companion wears the <b>Baker’s Bandana</b>!" + roomLine(st, "cookie")
    : R.xp >= GOAL ? "The oven is hot! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to " + nx + "!"
    : "\u{1F525} Oven " + Math.round(f * 100) + "% hot · " + left + " XP to go" + (n < 3 ? " · next ring: <b>" + nx + "</b>" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker cbpicker"><b>\u{1F36A} Pick your frosting!</b><div class="icgrid g4">' + Object.entries(CBC).map(([k, nm]) => '<button class="icpick" data-dc="cb:' + k + '"><img src="' + CBA + "fr-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-cookie' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle cbtitle"><img class="nrtitleimg" src="' + CBA + 'title.webp" alt="" onerror="this.remove()"><b>Cookie Bake!</b></span>' +
    '<div class="dctrack cbtrack">' + pzOven(f) + '<button class="cbbtn" data-dc="wobble" aria-label="Wiggle your cookie">' + cookieView(p, n, { frost: !!mine, bite: !!mine, pop: slipUntil > Date.now() ? n - 1 : -1 }) + "</button>" +
    '<button class="dcrun me cbme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const cbBg = cl => '<div class="fxcb ' + (cl || "") + '"></div>';
function cbScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.cb || {};
  return '<div class="dcfx dcfx-cookie s-ready">' + cbBg() + '<div class="cbtall">' + cookieView(p, 3, {}) + '</div><div class="act a-cbme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + CBA + 'title.webp" alt=""><b>Cookie Bake!</b></span><h1>Your cookie is baked!</h1><p>Warm, golden and full of chips. Time for the frosting!</p><button class="fxgo" data-dcf="go"><span>\u{1F36A} FROST IT!</span></button></div></div>';
}
function cbShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.cb || {};
  return [
    ['<div class="cam push">' + cbBg("oven") + '<div class="cbtall">' + cookieView(p, 3, { pop: 2 }) + '</div><b class="fxsay">SIZZLE!</b></div>' + l3("GOLDEN BROWN…", "FRESH FROM THE OVEN"), 2200],
    ['<div class="cam">' + cbBg("") + '<div class="cbtall close">' + cookieView(p, 3, { frost: 1, cls: "drizzle" }) + '</div><b class="fxsay">DRIZZLE!</b></div>' + l3("THE FROSTING!", String(CBC[p.c] || "Pink").toUpperCase()), 2300],
    ['<div class="cam shake">' + cbBg("") + '<div class="cbtall">' + cookieView(p, 3, { frost: 1, bite: 1, cls: "chomp" }) + '</div><i class="fxflash"></i><div class="act a-cbbite"><img src="' + ri + '" alt=""></div><b class="fxsay">CHOMP!</b></div>' + l3("ONE BIG BITE!", ""), 2300],
    [cbHero(st, mine), 2700, true]
  ];
}
function cbHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.cb || {};
  return '<div class="cam fxhero shake">' + cbBg("") + rays("pink") + '<div class="cbtall cbhero">' + cookieView(p, 3, { frost: 1, bite: 1 }) + '</div><div class="act a-cbhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">YUM<br>YUM!</div></div>';
}

/* 🏝️ Treasure Dig (Dec 4, Ms. Ariana): a 4 × 4 beach. 3 of the squares have a red X. Every 9-ish XP earns a dig (13 at 120 XP):
   the student TAPS a sand pile to dig it up (a seashell, a coin, a starfish… or just sand). Each ring lets them dig one X
   (a message in a bottle, a big coin, then the treasure chest!). Finish = 120 XP + all 3 X's dug: the chest bursts open.
   The digs stay on this computer (localStorage) and the finds are saved once, with the finish (dc.td = { f: finds }). */
const TDA = "assets/dig/", TD_N = 13;
const tdHash = (s, i) => { let h = 2166136261; s = s + ":" + i; for (let j = 0; j < s.length; j++) { h ^= s.charCodeAt(j); h = Math.imul(h, 16777619); } return h >>> 0; };
const tdXs = d => { const out = []; let i = 0; while (out.length < 3) { const v = tdHash("x" + d, i++) % 16; if (!out.includes(v)) out.push(v); } return out; };   // same 3 X spots for the whole class that day
const TD_FIND = ["shell", "coin", "star", "coin", "", "shell", "star"];
const tdUnder = (sid, d, i) => TD_FIND[tdHash(sid + d, i) % TD_FIND.length];
const TD_X = [["bottle", "a message in a bottle"], ["coin", "a giant gold coin"], ["chest", "THE TREASURE CHEST"]];
const tdPick = (sid, d) => { const v = pickGet("dig", sid, d); return { g: Array.isArray(v.g) ? v.g : [] }; };
function tdState(sid, d, xp, rings, all) {
  const X = tdXs(d), p = tdPick(sid, d), dug = all ? Array.from({ length: 16 }, (_, i) => i) : p.g.slice();
  const xd = dug.filter(i => X.includes(i)), nd = dug.filter(i => !X.includes(i));
  const earned = Math.min(TD_N, Math.floor(Math.max(0, xp) / GOAL * TD_N)), digs = all ? 0 : Math.max(0, earned - nd.length), xdigs = all ? 0 : Math.max(0, Math.min(3, rings) - xd.length);
  const finds = { shell: 0, coin: 0, star: 0 }; nd.forEach(i => { const u = tdUnder(sid, d, i); if (u) finds[u]++; });
  return { X, dug, xd, nd, digs, xdigs, finds, nf: finds.shell + finds.coin + finds.star, earned };
}
const tdFindsAll = (sid, d) => { const f = { shell: 0, coin: 0, star: 0 }, X = tdXs(d); for (let i = 0; i < 16; i++) if (!X.includes(i)) { const u = tdUnder(sid, d, i); if (u) f[u]++; } return f; };
function tdView(S, sid, d, o) {
  o = o || {}; const xOrder = i => S.X.indexOf(i), xdOrd = i => S.xd.indexOf(i);
  const tiles = Array.from({ length: 16 }, (_, i) => {
    const isX = S.X.includes(i), dug = S.dug.includes(i), can = !o.still && !dug && (isX ? S.xdigs > 0 : S.digs > 0), fresh = o.fresh === i;
    let inner;
    if (!dug) inner = '<img class="tdpile" src="' + TDA + (isX ? "x" : "mound") + '.webp" alt="">';
    else if (isX) { const k = (TD_X[xdOrd(i) >= 0 ? xdOrd(i) : xOrder(i)] || TD_X[2])[0];
      inner = '<i class="tdhole"></i><img class="tdfind x ' + k + (fresh ? " up" : "") + '" src="' + (k === "bottle" ? "assets/room/shelf_map.webp" : k === "chest" ? (o.open ? TDA + "treasure.webp" : "assets/chest/dig.webp") : TDA + "coin.webp") + '" alt="">'; }
    else { const u = tdUnder(sid, d, i); inner = '<i class="tdhole"></i>' + (u ? '<img class="tdfind' + (fresh ? " up" : "") + '" src="' + TDA + u + '.webp" alt="">' : ""); }
    return o.still ? '<span class="tdt' + (dug ? " dug" : "") + (isX ? " isx" : "") + '">' + inner + "</span>"
      : '<button class="tdt' + (dug ? " dug" : "") + (isX ? " isx" : "") + (can ? " can" : "") + '"' + (can ? ' data-dc="td:' + i + '"' : " disabled") + ' aria-label="' + (dug ? "dug" : isX ? "X spot" : "sand pile") + '">' + inner + (fresh ? '<img class="tdshovel" src="' + TDA + 'shovel.webp" alt=""><i class="tdpuff"></i>' : "") + "</button>";
  }).join("");
  return '<div class="tdview' + (o.cls ? " " + o.cls : "") + '"><div class="tdgrid">' + tiles + "</div></div>";
}
let tdFresh = -1;
function tdCard(st, R, mine) {
  const ri = racerImg(st), S = tdState(st.id, R.d, mine ? GOAL : R.xp, mine ? 3 : R.rings, !!mine), left = Math.max(0, GOAL - R.xp);
  const nextAt = Math.ceil((S.earned + 1) * GOAL / TD_N), F = mine ? (mine.td && mine.td.f) || S.finds : S.finds;
  const fl = '<span class="tdfl">\u{1F41A} ' + F.shell + " · \u{1FA99} " + F.coin + " · ⭐ " + F.star + "</span>";
  const msg = mine ? "\u{1F3F4}‍☠️ <b>You found the treasure!</b> +" + cur(R.d, mine.n || CHALLENGES.dig.win) + ". Tomorrow your companion wears the <b>Pirate Hat</b>!" + roomLine(st, "dig")
    : S.xdigs ? "❌ <b>Ring closed!</b> Tap a red <b>X</b> to dig it up!"
    : S.digs ? "\u{1FA8F} <b>" + S.digs + " dig" + (S.digs === 1 ? "" : "s") + " ready!</b> Tap a sand pile to dig."
    : R.xp >= GOAL ? (S.xd.length < 3 ? "All dug up! Close " + (3 - R.rings) + " more ring" + (3 - R.rings === 1 ? "" : "s") + " to dig the next X!" : "")
    : "\u{1FA8F} Next dig at " + nextAt + " XP · " + left + " XP to go" + (R.rings < 3 ? " · each ring digs an X" : "") + ".";
  const out = '<div class="dccard dc-dig' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle tdtitle"><img class="nrtitleimg" src="' + TDA + 'title.webp" alt="" onerror="this.remove()"><b>Treasure Dig!</b></span>' +
    '<div class="dctrack tdtrack">' + tdView(S, st.id, R.d, { fresh: tdFresh, open: !!mine }) +
    '<button class="dcrun me tdme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span>" + fl + "</div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
  return out;
}
const tdBg = cl => '<div class="fxtd ' + (cl || "") + '"></div>';
const tdStill = (st, o) => tdView(tdState(st.id, azToday(), GOAL, 3, true), st.id, azToday(), Object.assign({ still: 1 }, o || {}));
function tdScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="dcfx dcfx-dig s-ready">' + tdBg() + '<div class="tdtall">' + tdStill(st) + '</div><div class="act a-tdme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + TDA + 'title.webp" alt=""><b>Treasure Dig!</b></span><h1>You found the treasure chest!</h1><p>Every square dug and all 3 X’s. What’s inside?</p><button class="fxgo" data-dcf="go"><span>\u{1F5DD}️ OPEN IT!</span></button></div></div>';
}
function tdShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), f = (mine.td && mine.td.f) || tdFindsAll(st.id, azToday());
  return [
    ['<div class="cam push">' + tdBg("") + '<div class="tdtall">' + tdStill(st) + '</div><img class="tdbigshovel" src="' + TDA + 'shovel.webp" alt=""><b class="fxsay">DIG DIG!</b></div>' + l3("X MARKS THE SPOT!", "\u{1F41A} " + f.shell + " · \u{1FA99} " + f.coin + " · ⭐ " + f.star + " FOUND"), 2300],
    ['<div class="cam shake">' + tdBg("") + '<img class="tdrise" src="assets/chest/dig.webp" alt=""><b class="fxsay">CLUNK!</b></div>' + l3("SOMETHING’S DOWN THERE…", ""), 1900],
    ['<div class="cam">' + tdBg("") + rays("lava") + '<img class="tdopen" src="' + TDA + 'treasure.webp" alt=""><i class="fxflash"></i><div class="act a-tdwow"><img src="' + ri + '" alt=""></div><b class="fxsay">TREASURE!</b></div>' + l3("GOLD! GEMS! PEARLS!", ""), 2500],
    [tdHero(st, mine), 2700, true]
  ];
}
function tdHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam fxhero shake">' + tdBg("") + rays("lava") + '<img class="tdopen tdhero" src="' + TDA + 'treasure.webp" alt=""><div class="act a-tdhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">YO HO<br>HO!</div></div>';
}
/* 🔽 Dec 4 (Ms. Ariana): the challenge card tucks itself into its little pill while something fills the screen
   (an egg hatching, Axolotl Kingdom, Planet JP, level ups, rewards, games…) and comes back when it closes.
   Looks twice a second at elements that are already on the page. No saves, no reads. */
const DC_FULL_IDS = ["kqhatch", "kqarena", "kqultra", "kqrelic", "kqcrown", "kqsong", "kqrace", "kqexplore", "kqbake", "kdgame", "kddive", "pjroot", "pjkeep", "lvroot", "rwroot", "shroot", "sdroot", "gsroot", "heroGame", "hsroot", "dmroot", "hgroot", "cafroot", "safroot", "pgroot", "rvroot", "wsroot", "wheelStage", "celebroot", "presroot", "ptake", "partyRoom", "soloscr", "mxroot", "brroot", "fsvroot", "wcroot", "nwroot", "tourroot", "axoHost"];
const DC_FULL_SEL = ".hatchover, .battleover, .prizeover, .bookover, .qbover, .cafover, .rvover, .pjover, .pgover, .hgover, .dmover, .mbroomrover, .bparty, .cintro";   // pop-up screens (egg hatching, prizes, books…)
const DC_FULL_BODY = ["pjmode", "kdmode", "lvon", "rwon", "shon", "sdon", "touring"];
const bigOnScreen = el => { if (!el) return false; const W = innerWidth, H = innerHeight;
  return [el, el.firstElementChild].some(x => { if (!x) return false; const cs = getComputedStyle(x); if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0 || cs.pointerEvents === "none") return false; const r = x.getBoundingClientRect(); return r.width >= W * 0.6 && r.height >= H * 0.6; }); };
export const dcFullOpen = () => typeof document !== "undefined" && (DC_FULL_BODY.some(c => document.body.classList.contains(c)) || DC_FULL_IDS.some(id => bigOnScreen(document.getElementById(id))) || [...document.querySelectorAll(DC_FULL_SEL)].some(bigOnScreen));
let minT = 0, wasMin = false;
function dcMinWatch() {
  if (minT || typeof window === "undefined") return;
  minT = setInterval(() => { if (!root || !root.isConnected) return; const m = dcFullOpen();
    if (m !== wasMin) { wasMin = m; root.classList.toggle("dcmin", m); if (m && open) { open = false; root.classList.remove("open"); } } }, 500);
}
/* 🏰 Castle Build (Dec 7, Ms. Ariana): pick a banner color; XP piles up stones (a stone every 20 XP, 6 at 120);
   ring 1 = the walls and gate, ring 2 = the two towers, ring 3 = the roofs and flags (in their color). Parts not built yet show as
   see-through outlines. At 120 XP + 3 rings the drawbridge comes down and fireworks go off. dc.cs = {c} */
const CSA = "assets/castle/";
const CSC = { red: "Red", blue: "Blue", pink: "Pink", purple: "Purple", green: "Green", gold: "Gold" };
const csPick = (sid, d) => pickGet("castle", sid, d);
function castleView(p, n, f, o) {
  o = o || {}; const c = p.c || "red", part = (k, need, cls, st) => '<img class="cspart ' + cls + (n >= need ? "" : " ghost") + (o.pop === need - 1 ? " pop" : "") + '" src="' + CSA + k + '.webp" alt="" style="' + st + '">';
  const stones = Math.min(6, Math.floor(Math.max(0, f) * 120 / 20));
  return '<div class="csview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '">' +
    part("tower", 2, "tw l", "") + part("tower", 2, "tw r", "") +
    part("roof-" + c, 3, "rf l", "") + part("roof-" + c, 3, "rf r", "") + part("flag-" + c, 3, "fl l", "") + part("flag-" + c, 3, "fl r", "") +
    part("walls", 1, "wl", "") +
    '<div class="csstones">' + Array.from({ length: stones }, (_, i) => '<img src="' + CSA + 'stone.webp" alt="" style="--i:' + i + '">').join("") + "</div>" +
    (o.done ? '<img class="csfw a" src="' + CSA + 'firework.webp" alt=""><img class="csfw b" src="' + CSA + 'firework.webp" alt=""><img class="csfw c" src="' + CSA + 'firework.webp" alt="">' : "") + "</div>";
}
function csCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.cs ? mine.cs : csPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, n = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp);
  const nx = ["the walls and gate", "the two towers", "the roofs and flags"][Math.min(2, n)];
  const msg = !mine && !p.c ? "\u{1F449} Pick your castle’s banner color above!" : mine ? "\u{1F3F0} <b>Your castle is finished!</b> Fireworks! +" + cur(R.d, mine.n || CHALLENGES.castle.win) + ". Tomorrow your companion wears the <b>Little Crown</b>!" + roomLine(st, "castle")
    : R.xp >= GOAL ? "All the stones are here! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to build " + nx + "!"
    : "\u{1FAA8} " + Math.min(6, Math.floor(R.xp / 20)) + " of 6 stones · " + left + " XP to go" + (n < 3 ? " · next ring builds <b>" + nx + "</b>" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker cspicker"><b>\u{1F3F0} Pick your castle’s banner color!</b><div class="icgrid g3">' + Object.entries(CSC).map(([k, nm]) => '<button class="icpick" data-dc="cs:' + k + '"><img src="' + CSA + "flag-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-castle' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle cstitle"><img class="nrtitleimg" src="' + CSA + 'title.webp" alt="" onerror="this.remove()"><b>Castle Build!</b></span>' +
    '<div class="dctrack cstrack"><button class="csbtn" data-dc="wobble" aria-label="Look at your castle">' + castleView(p, n, f, { done: !!mine, pop: slipUntil > Date.now() ? n - 1 : -1 }) + "</button>" +
    '<button class="dcrun me csme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
/* 🏖️ Dec 8 (Ms. Ariana): SANDCASTLE, Daily Challenge #19. XP builds the sandcastle in 3 layers (40 XP each: the big bottom with
   the gate, the middle with windows, the top tower). Rings decorate it: 1 = the moat of sea water, 2 = the flag on top, 3 = a crab
   friend moves in. Pieces not built yet show as see-through outlines (like Castle Build). No picks to save. */
/* ⭐ Dec 8 (Ms. Ariana): STAR MAP, Daily Challenge #20. Pick a constellation (duck, whale, axolotl, dragon). XP lights its stars one by
   one (all of them by 120 XP), each ring sends a shooting star across the sky (3), and at 120 XP + 3 rings the whole picture glows.
   The star spots were measured from her pictures (SMP). dc.sm = {c} */
/* 🧩 Dec 8 (Ms. Ariana): PUZZLE PICTURE, Daily Challenge #21. A 3×3 puzzle of a SECRET picture (her 3 pictures take turns by day:
   Duck Picnic, Axolotl Kingdom, Space Party). Every 20 XP places a piece (6 pieces), each ring places a GOLDEN piece (the 3
   pieces down the middle). Empty spots show the wooden board. 120 XP + 3 rings: the picture is finished and comes to life. */
/* 🕹️ Dec 8 (Ms. Ariana): CLAW MACHINE, Daily Challenge #22. Every 20 XP earns a token (6). Tap GRAB to use one: the claw drops,
   wiggles and wins a capsule about half the time (the same on every computer for that student + grab). Each ring is a SURE WIN
   capsule. At 120 XP + 3 rings the golden capsule drops. Grabs stay on this computer (pick "claw": { u: used, w: [colors won] }). */
const CLA = "assets/claw/", CLCOL = ["pink", "blue", "green", "purple", "orange", "teal"];
const clPick = (sid, d) => pickGet("claw", sid, d);
const clHash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
let clAnim = "", clBusy = 0;
function clawView(p, tokens, r, o) {
  o = o || {}; const W = (p.w || []).slice(-6), rings = Math.min(3, r), left = Math.max(0, tokens - (p.u || 0));
  const tray = W.map((c, i) => '<img class="clcap" src="' + CLA + "cap-" + c + '.webp" alt="" style="--i:' + i + '">').join("") +
    Array.from({ length: rings }, (_, i) => '<img class="clcap sure" src="' + CLA + "cap-" + CLCOL[(i * 2 + 1) % 6] + '.webp" alt="" style="--i:' + (W.length + i) + '">').join("");
  return '<div class="clview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + (o.anim ? " " + o.anim : "") + '"><div class="clglass"><img class="clpile" src="' + CLA + 'pile.webp" alt="">' +
    '<div class="clarm"><i class="clcable"></i><img class="clclaw" src="' + CLA + 'claw.webp" alt="">' + (o.anim === "win" ? '<img class="clgrabbed" src="' + CLA + "cap-" + (W[W.length - 1] || "pink") + '.webp" alt="">' : "") + "</div>" +
    (o.done ? '<img class="clgold" src="' + CLA + 'gold.webp" alt="">' : "") + '</div><img class="clmachine" src="' + CLA + 'machine.webp" alt="">' +
    '<div class="cltray">' + tray + "</div>" + (o.tokens !== false ? '<div class="cltok">' + Array.from({ length: 6 }, (_, i) => '<img src="' + CLA + 'token.webp" alt="" class="' + (i < tokens ? (i < (p.u || 0) ? "used" : "on") : "") + '">').join("") + "</div>" : "") + "</div>";
}
function clCard(st, R, mine) {
  const ri = racerImg(st), p = clPick(st.id, R.d), tok = mine ? 6 : Math.min(6, Math.floor(R.xp / 20)), r = mine ? 3 : R.rings, left = Math.max(0, tok - (p.u || 0)), won = (p.w || []).length, gx = Math.max(0, GOAL - R.xp);
  const msg = mine ? "\u{1F3C6} <b>You won the GOLDEN capsule!</b> +" + cur(R.d, mine.n || CHALLENGES.claw.win) + ". Tomorrow your companion wears the <b>Arcade Cap</b>!" + roomLine(st, "claw")
    : left ? "\u{1FA99} You have <b>" + left + " token" + (left === 1 ? "" : "s") + "</b>! Tap <b>GRAB</b>!" + (won ? " (" + won + " won so far)" : "")
    : R.xp >= GOAL ? "All 6 tokens used! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " for sure wins and the GOLDEN capsule!"
    : "\u{1FA99} " + tok + " of 6 tokens · " + gx + " XP to go" + (r < 3 ? " · every ring is a <b>sure win</b>" : "") + ".";
  const btn = !mine && left ? '<button class="clgo" data-dc="cl:grab"' + (clBusy > Date.now() ? " disabled" : "") + '>\u{1F579}\uFE0F GRAB!</button>' : "";
  return '<div class="dccard dc-claw' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle cltitle"><img class="nrtitleimg" src="' + CLA + 'title.webp" alt="" onerror="this.remove()"><b>Claw Machine!</b></span>' +
    '<div class="dctrack cltrack"><div class="clbtn">' + clawView(p, tok, r, { done: !!mine, anim: clAnim }) + btn + "</div>" +
    '<button class="dcrun me clme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function clGrab(C) {
  if (clBusy > Date.now()) return; const st = C.st, d = azToday(), p = clPick(st.id, d), R = raceState(st, C.cls), tok = Math.min(6, Math.floor(R.xp / 20));
  if ((p.u || 0) >= tok) return;
  const n = (p.u || 0) + 1, win = clHash(st.id + ":" + d + ":" + n) % 100 < 55, col = CLCOL[clHash(st.id + d + n) % 6];
  clBusy = Date.now() + 2600; clAnim = "drop"; sig = ""; dcSync(C);
  setTimeout(() => { pickSet("claw", st.id, d, { u: n, w: (p.w || []).concat(win ? [col] : []) }); clAnim = win ? "win" : "miss"; sig = ""; dcSync(C); }, 1300);
  setTimeout(() => { clAnim = ""; sig = ""; dcSync(C); }, 2700);
}
const clBg = cl => '<div class="fxcl ' + (cl || "") + '"></div>';
function clScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = clPick(st.id, azToday());
  return '<div class="dcfx dcfx-claw s-ready">' + clBg() + '<div class="cltall">' + clawView(p, 6, 3, { tokens: false }) + '</div><div class="act a-clme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + CLA + 'title.webp" alt=""><b>Claw Machine!</b></span><h1>One last grab…</h1><p>All 6 tokens and all 3 sure wins. The GOLDEN capsule is waiting!</p><button class="fxgo" data-dcf="go"><span>\u{1F579}\uFE0F GRAB THE GOLD!</span></button></div></div>';
}
function clShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = clPick(st.id, azToday());
  return [
    ['<div class="cam push">' + clBg("") + '<div class="cltall">' + clawView(p, 6, 3, { tokens: false, anim: "drop" }) + '</div><b class="fxsay">WHIRR…</b></div>' + l3("THE CLAW DROPS…", "STEADY… STEADY…"), 2600],
    ['<div class="cam">' + clBg("") + '<div class="cltall close">' + clawView(p, 6, 3, { tokens: false, done: 1, cls: "lift" }) + '</div><i class="fxflash"></i><b class="fxsay">GOT IT!</b></div>' + l3("THE GOLDEN CAPSULE!", ""), 2400],
    ['<div class="cam shake">' + clBg("") + '<div class="cltall">' + clawView(p, 6, 3, { tokens: false, done: 1 }) + '</div><div class="act a-clwow"><img src="' + ri + '" alt=""></div><b class="fxsay">JACKPOT!</b></div>' + l3("YOU WON!", ""), 2200],
    [clHero(st, mine), 2700, true]
  ];
}
function clHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = clPick(st.id, azToday());
  return '<div class="cam fxhero shake">' + clBg("") + rays("pink") + '<div class="cltall clhero">' + clawView(p, 6, 3, { tokens: false, done: 1 }) + '</div><div class="act a-clhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">JACK-<br>POT!</div></div>';
}
const PUA = "assets/puzzle/", PU_PICS = ["Duck Picnic", "Axolotl Kingdom", "Space Party"];
const PU_XP = [0, 2, 3, 5, 6, 8], PU_RING = [1, 4, 7];   // which spots the XP pieces and the golden pieces fill
const puPic = d => { const n = Math.round(new Date((d || azToday()) + "T12:00:00").getTime() / 864e5); return ((n % 3) + 3) % 3; };
function puzzleView(pic, n, r, o) {
  o = o || {}; const full = o.done ? 9 : 0, on = new Set(o.done ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : PU_XP.slice(0, n).concat(PU_RING.slice(0, r)));
  return '<div class="puview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '"><img class="puframe" src="' + PUA + 'frame.webp" alt=""><div class="pugrid">' +
    Array.from({ length: 9 }, (_, i) => { const g = PU_RING.includes(i), x = i % 3, y = Math.floor(i / 3), ord = g ? 6 + PU_RING.indexOf(i) : PU_XP.indexOf(i);
      return '<i class="pupc' + (on.has(i) ? " on" : "") + (g ? " gold" : "") + '" style="--o:' + ord + ";background-image:url(" + PUA + "pic" + (pic + 1) + ".webp);background-position:" + (x * 50) + "% " + (y * 50) + '%">' + (g && on.has(i) ? '<img src="' + PUA + 'gold.webp" alt="">' : "") + "</i>"; }).join("") +
    "</div>" + (o.done ? '<img class="pusparkle" src="' + PUA + 'gold.webp" alt="">' : "") + "</div>";
}
function puCard(st, R, mine) {
  const ri = racerImg(st), pic = mine && mine.pu ? mine.pu.p : puPic(R.d), n = mine ? 6 : Math.min(6, Math.floor(R.xp / 20)), r = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp);
  const msg = mine ? "\u{1F9E9} <b>You finished the secret puzzle: " + PU_PICS[pic] + "!</b> +" + cur(R.d, mine.n || CHALLENGES.puzzle.win) + ". Tomorrow your companion wears the <b>Puzzle Piece Headband</b>!" + roomLine(st, "puzzle")
    : R.xp >= GOAL ? "All 6 pieces are in! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to place the golden piece" + (R.nR - R.rings === 1 ? "" : "s") + "!"
    : "\u{1F9E9} " + n + " of 6 pieces · " + left + " XP to go" + (r < 3 ? " · next ring places <b>a golden piece</b>" : "") + ". What’s the secret picture?";
  return '<div class="dccard dc-puzzle' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle putitle"><img class="nrtitleimg" src="' + PUA + 'title.webp" alt="" onerror="this.remove()"><b>Puzzle Picture!</b></span>' +
    '<div class="dctrack putrack"><button class="pubtn" data-dc="wobble" aria-label="Look at your puzzle">' + puzzleView(pic, n, r, { done: !!mine }) + "</button>" +
    '<button class="dcrun me pume' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const puBg = cl => '<div class="fxpu ' + (cl || "") + '"></div>';
function puScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), pic = (mine.pu || {}).p || 0;
  return '<div class="dcfx dcfx-puzzle s-ready">' + puBg() + '<div class="putall">' + puzzleView(pic, 6, 2, {}) + '</div><div class="act a-pume"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + PUA + 'title.webp" alt=""><b>Puzzle Picture!</b></span><h1>Just ONE piece left!</h1><p>8 pieces in. Place the last golden piece to see the secret picture!</p><button class="fxgo" data-dcf="go"><span>\u{1F9E9} PLACE THE LAST PIECE!</span></button></div></div>';
}
function puShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), pic = (mine.pu || {}).p || 0;
  return [
    ['<div class="cam push">' + puBg("") + '<div class="putall">' + puzzleView(pic, 6, 3, { cls: "placeall" }) + '</div><b class="fxsay">CLICK!</b></div>' + l3("PIECE… BY PIECE…", "9 PIECES"), 2800],
    ['<div class="cam">' + puBg("") + '<div class="putall close">' + puzzleView(pic, 6, 3, { done: 1 }) + '</div><i class="fxflash"></i><b class="fxsay">TA-DA!</b></div>' + l3("IT’S… " + PU_PICS[pic].toUpperCase() + "!", "THE SECRET PICTURE"), 2400],
    ['<div class="cam shake">' + puBg("") + '<div class="putall">' + puzzleView(pic, 6, 3, { done: 1, cls: "alive" }) + '</div><div class="act a-puwow"><img src="' + ri + '" alt=""></div><b class="fxsay">IT’S ALIVE!</b></div>' + l3("THE PICTURE COMES TO LIFE!", ""), 2400],
    [puHero(st, mine), 2700, true]
  ];
}
function puHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), pic = (mine.pu || {}).p || 0;
  return '<div class="cam fxhero shake">' + puBg("") + rays("gold") + '<div class="putall puhero">' + puzzleView(pic, 6, 3, { done: 1, cls: "alive" }) + '</div><div class="act a-puhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">PUZZLE<br>MASTER!</div></div>';
}
/* 🎣 Dec 8 (Ms. Ariana): FISHING TRIP, Daily Challenge #24. Their companion fishes from a little dock. In the morning they pick
   a bait (it changes which fish bite). XP casts and fills the line meter. Each ring reels in a fish. 120 XP + 3 rings = the
   shiny GOLDEN FISH. The bait stays on this computer (pick "fish": { c }). */
const FIA = "assets/fish/", FIB = { worm: "Wiggly Worm", bread: "Bread Ball", shiny: "Shiny Lure" };
const FIN = { 1: "Bluegill", 2: "Rainbow Trout", 3: "Catfish" }, FIO = { worm: [1, 3, 2], bread: [3, 1, 2], shiny: [2, 1, 3] };
const fiPick = (sid, d) => pickGet("fish", sid, d);
function fishView(p, f, r, o) {
  o = o || {}; const ord = FIO[p.c] || FIO.worm, got = ord.slice(0, Math.min(3, r)), h = Math.max(0, Math.min(1, f));
  return '<div class="fiview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '" style="--f:' + h.toFixed(3) + '"><img class="firod" src="' + FIA + 'rod.webp" alt="">' +
    '<span class="filine"></span><img class="fibait" src="' + FIA + "bait-" + (FIB[p.c] ? p.c : "worm") + '.webp" alt="">' +
    (o.splash ? '<img class="fisplash" src="' + FIA + 'splash.webp" alt="">' : "") +
    (o.done ? '<img class="figold" src="' + FIA + 'gold.webp" alt="">' : "") +
    '<div class="fimeter"><i style="height:' + (h * 100).toFixed(1) + '%"></i></div>' +
    '<div class="fibucket">' + [0, 1, 2].map(i => got[i] ? '<img class="ficaught" src="' + FIA + "fish" + got[i] + '.webp" alt="" style="--i:' + i + '">' : '<span class="fiempty"></span>').join("") + "</div></div>";
}
function fiCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.fi ? mine.fi : fiPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, r = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp), ord = FIO[p.c] || FIO.worm;
  const msg = !mine && !p.c ? "\u{1F449} Pick your bait above!" : mine ? "\u{1F3A3} <b>You caught the GOLDEN FISH!</b> +" + cur(R.d, mine.n || CHALLENGES.fish.win) + ". Tomorrow your companion wears the <b>Bucket Fishing Hat</b>!" + roomLine(st, "fish")
    : R.xp >= GOAL ? "Your line is all the way out! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to reel in the GOLDEN FISH!"
    : "\u{1F3A3} " + r + " of 3 fish caught · " + left + " XP to go" + (r < 3 ? " · next ring reels in a <b>" + FIN[ord[r]] + "</b>" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker fipicker"><b>\u{1FAB1} Pick your bait!</b><div class="icgrid g3">' + Object.entries(FIB).map(([k, nm]) => '<button class="icpick" data-dc="fi:' + k + '"><img src="' + FIA + "bait-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-fish' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle fititle"><img class="nrtitleimg" src="' + FIA + 'title.webp" alt="" onerror="this.remove()"><b>Fishing Trip!</b></span>' +
    '<div class="dctrack fitrack"><button class="fibtn" data-dc="wobble" aria-label="Tug the line">' + fishView(p, f, r, { done: !!mine, splash: slipUntil > Date.now() }) + "</button>" +
    '<button class="dcrun me fime' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const fiBg = cl => '<div class="fxfi ' + (cl || "") + '"></div>';
const fiP = (st, mine) => (mine && mine.fi) || fiPick(st.id, azToday());
function fiScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = fiP(st, mine);
  return '<div class="dcfx dcfx-fish s-ready">' + fiBg() + '<div class="fitall">' + fishView(p, 1, 3, {}) + '</div><div class="act a-fime"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + FIA + 'title.webp" alt=""><b>Fishing Trip!</b></span><h1>Something BIG is biting…</h1><p>3 fish in the bucket and the line is all the way out. Reel it in!</p><button class="fxgo" data-dcf="go"><span>\u{1F3A3} REEL IT IN!</span></button></div></div>';
}
function fiShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = fiP(st, mine);
  return [
    ['<div class="cam push">' + fiBg("") + '<div class="fitall">' + fishView(p, 1, 3, { cls: "tug" }) + '</div><b class="fxsay">TUG! TUG!</b></div>' + l3("REEL… REEL… REEL…", "IT’S A BIG ONE!"), 2600],
    ['<div class="cam">' + fiBg("") + '<div class="fitall close">' + fishView(p, 1, 3, { done: 1, splash: 1 }) + '</div><i class="fxflash"></i><b class="fxsay">SPLASH!</b></div>' + l3("THE GOLDEN FISH!", ""), 2400],
    ['<div class="cam shake">' + fiBg("") + '<div class="fitall">' + fishView(p, 1, 3, { done: 1 }) + '</div><div class="act a-fiwow"><img src="' + ri + '" alt=""></div><b class="fxsay">GOT IT!</b></div>' + l3("WHAT A CATCH!", ""), 2200],
    [fiHero(st, mine), 2700, true]
  ];
}
function fiHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = fiP(st, mine);
  return '<div class="cam fxhero shake">' + fiBg("") + rays("gold") + '<div class="fitall fihero">' + fishView(p, 1, 3, { done: 1 }) + '</div><div class="act a-fihero"><img src="' + ri + '" alt=""></div><div class="fxstamp">WHAT A<br>CATCH!</div></div>';
}

/* 👻 Dec 8 (Ms. Ariana): GHOST CATCHER, Daily Challenge #25. A cute, not-scary haunted house. XP charges their lantern (the
   brighter it shines, the more of the room they see). Each ring catches a friendly ghost in a glowing jar (the game tints the
   ghosts). 120 XP + 3 rings = all the ghosts come out and throw a party. */
const GHA = "assets/ghost/", GHT = [0, 200, 290];   // ghost tints (hue turns)
function ghostView(f, r, o) {
  o = o || {}; const h = Math.max(0, Math.min(1, f)), lit = o.done ? 1 : h;
  const jar = i => '<span class="ghjar' + (i < r ? " on" : "") + '" style="--i:' + i + '"><img class="ghjarimg" src="' + GHA + 'jar.webp" alt="">' + (i < r && !o.done ? '<img class="ghin" src="' + GHA + 'ghost.webp" alt="" style="filter:hue-rotate(' + GHT[i] + 'deg) drop-shadow(0 0 6px #FFF4B0)">' : "") + "</span>";
  return '<div class="ghview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '" style="--lit:' + lit.toFixed(3) + '"><i class="ghdark"></i>' +
    '<img class="ghbeam" src="' + GHA + 'beam.webp" alt=""><img class="ghlantern" src="' + GHA + 'lantern.webp" alt="">' +
    (o.done ? '<img class="ghparty" src="' + GHA + 'party.webp" alt="">' + [0, 1, 2].map(i => '<img class="ghout" src="' + GHA + 'ghost.webp" alt="" style="--i:' + i + ";filter:hue-rotate(" + GHT[i] + 'deg)">').join("") : "") +
    '<div class="ghjars">' + [0, 1, 2].map(jar).join("") + "</div></div>";
}
function ghCard(st, R, mine) {
  const ri = racerImg(st), f = mine ? 1 : R.xp / GOAL, r = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp);
  const msg = mine ? "\u{1F47B} <b>All the ghosts came out to party!</b> +" + cur(R.d, mine.n || CHALLENGES.ghost.win) + ". Tomorrow your companion wears the <b>Ghost Hunter Cap</b>!" + roomLine(st, "ghost")
    : R.xp >= GOAL ? "Your lantern is SHINING! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to catch the last ghost" + (R.nR - R.rings === 1 ? "" : "s") + "!"
    : "\u{1F3EE} Lantern " + Math.round(f * 100) + "% · " + left + " XP to go · " + r + " of 3 ghosts caught" + (r < 3 ? " · next ring catches <b>a friendly ghost</b>" : "") + ".";
  return '<div class="dccard dc-ghost' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle ghtitle"><img class="nrtitleimg" src="' + GHA + 'title.webp" alt="" onerror="this.remove()"><b>Ghost Catcher!</b></span>' +
    '<div class="dctrack ghtrack"><button class="ghbtn" data-dc="wobble" aria-label="Shine your lantern">' + ghostView(f, r, { done: !!mine, cls: slipUntil > Date.now() ? "caught" : "" }) + "</button>" +
    '<button class="dcrun me ghme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const ghBg = cl => '<div class="fxgh ' + (cl || "") + '"></div>';
function ghScene(st) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="dcfx dcfx-ghost s-ready">' + ghBg() + '<div class="ghtall">' + ghostView(1, 3, {}) + '</div><div class="act a-ghme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + GHA + 'title.webp" alt=""><b>Ghost Catcher!</b></span><h1>3 ghosts in 3 jars!</h1><p>Your lantern is shining bright. Open the jars and let the friendly ghosts PARTY!</p><button class="fxgo" data-dcf="go"><span>\u{1F47B} OPEN THE JARS!</span></button></div></div>';
}
function ghShots(st) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return [
    ['<div class="cam push">' + ghBg("") + '<div class="ghtall">' + ghostView(1, 3, { cls: "rattle" }) + '</div><b class="fxsay">RATTLE…</b></div>' + l3("THE JARS ARE WIGGLING…", "WHAT’S HAPPENING?"), 2500],
    ['<div class="cam">' + ghBg("") + '<div class="ghtall close">' + ghostView(1, 3, { done: 1 }) + '</div><i class="fxflash"></i><b class="fxsay">BOO-YAH!</b></div>' + l3("GHOST PARTY!", ""), 2500],
    ['<div class="cam shake">' + ghBg("") + '<div class="ghtall">' + ghostView(1, 3, { done: 1 }) + '</div><div class="act a-ghwow"><img src="' + ri + '" alt=""></div><b class="fxsay">WOOO!</b></div>' + l3("EVERYONE’S DANCING!", ""), 2200],
    [ghHero(st), 2700, true]
  ];
}
function ghHero(st) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam fxhero shake">' + ghBg("") + rays("purple") + '<div class="ghtall ghhero">' + ghostView(1, 3, { done: 1 }) + '</div><div class="act a-ghhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">BOO-<br>YAH!</div></div>';
}

/* 🔨 Dec 8 (Ms. Ariana): WHACK-A-BOSS, Daily Challenge #26. Every 30 XP and every ring earns 5 seconds of play (35 s by the
   finish). Tap PLAY: bosses the class has beaten pop out of the 9 holes and they BOP them with a squeaky hammer. A round uses
   all the seconds they've saved up. Finish = 120 XP + 3 rings, and their best score is saved with the finish.
   Rounds stay on this computer (pick "whack": { u: seconds used, best }). */
const WHA = "assets/whack/", WH_HOLES = [[20.7, 45.5], [50, 45.5], [79.3, 45.5], [18.2, 59], [50, 59], [81.8, 59], [16.8, 73.6], [50, 73.6], [83.2, 73.6]];
const whPick = (sid, d) => pickGet("whack", sid, d);
const whSecs = R => 5 * (Math.min(4, Math.floor(R.xp / 30)) + Math.min(3, R.rings));
function whBosses() {
  const cls = (C && C.cls) || {}, all = BOSS2_LIST.map(b => ({ b, f: family(b.fam) })).filter(x => x.f), beat = all.filter(x => cls[x.b.defeat] || cls[x.b.flag]);
  return (beat.length >= 2 ? beat : all.slice(0, 3)).map(x => creature(x.f.forms[0]).img);
}
function whackView(o) {
  o = o || {}; const B = whBosses();
  return '<div class="whview' + (o.cls ? " " + o.cls : "") + '">' + WH_HOLES.map(([x, y], i) => '<span class="whhole" style="left:' + x + "%;top:" + y + '%"><img class="whboss" src="' + esc(B[i % B.length]) + '" alt="" style="--d:' + ((i * 0.37) % 1.6).toFixed(2) + 's"></span>').join("") +
    '<img class="whhammer" src="' + WHA + 'hammer.webp" alt=""></div>';
}
function whCard(st, R, mine) {
  const ri = racerImg(st), p = whPick(st.id, R.d), secs = whSecs(R), left = Math.max(0, secs - (p.u || 0)), gx = Math.max(0, GOAL - R.xp), best = p.best || (mine && mine.wh ? mine.wh.b : 0) || 0;
  const msg = mine ? "\u{1F528} <b>You beat Whack-a-Boss!</b> Best score: <b>" + best + "</b> bops. +" + cur(R.d, mine.n || CHALLENGES.whack.win) + ". Tomorrow your companion wears the <b>Carnival Champ Cap</b>!" + roomLine(st, "whack")
    : left ? "⏱️ You have <b>" + left + " seconds</b> of play! Tap <b>PLAY</b>!" + (best ? " (best: " + best + ")" : "")
    : R.xp >= GOAL ? "Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " for more play time and the finish!" + (best ? " Best: " + best + "." : "")
    : "\u{1F528} Every 30 XP and every ring = 5 more seconds · " + gx + " XP to go" + (best ? " · best: <b>" + best + "</b>" : "") + ".";
  const btn = left ? '<button class="whgo" data-dc="wh:play">\u{1F528} PLAY! (' + left + "s)</button>" : "";
  return '<div class="dccard dc-whack' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle whtitle"><img class="nrtitleimg" src="' + WHA + 'title.webp" alt="" onerror="this.remove()"><b>Whack-a-Boss!</b></span>' +
    '<div class="dctrack whtrack"><div class="whbtn">' + whackView({ cls: "peek" }) + btn + "</div>" +
    '<button class="dcrun me whme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
// 🔨 the game itself: a big board over the page; bosses pop up and down, tap one to BOP it
let whOn = false;
function whPlay(C) {
  if (whOn) return; const st = C.st, d = azToday(), p = whPick(st.id, d), R = raceState(st, C.cls), secs = Math.max(0, whSecs(R) - (p.u || 0)); if (!secs) return;
  whOn = true; pickSet("whack", st.id, d, Object.assign({}, p, { u: (p.u || 0) + secs }));
  const B = whBosses(), ov = document.createElement("div"); ov.className = "whgame"; let score = 0, t = secs, up = [];
  ov.innerHTML = '<div class="whboard"><div class="whhud"><b class="whsc">\u{1F528} 0</b><b class="whtm">⏱️ ' + t + "</b></div>" +
    WH_HOLES.map(([x, y], i) => '<span class="whhole g" style="left:' + x + "%;top:" + y + '%"><button class="whpop" data-i="' + i + '" aria-label="Bop!"><img src="' + esc(B[i % B.length]) + '" alt=""></button></span>').join("") +
    '<div class="whend" hidden></div></div>';
  document.body.appendChild(ov);
  const holes = [...ov.querySelectorAll(".whpop")], sc = ov.querySelector(".whsc"), tm = ov.querySelector(".whtm");
  const hide = i => { holes[i].classList.remove("up"); up = up.filter(x => x !== i); };
  ov.addEventListener("pointerdown", e => { const h = e.target.closest(".whpop"); if (!h || !h.classList.contains("up")) return; const i = Number(h.dataset.i);
    score++; sc.textContent = "\u{1F528} " + score; hide(i); h.classList.add("bopped"); const bop = document.createElement("img"); bop.className = "whbop"; bop.src = WHA + "bop.webp"; h.parentNode.appendChild(bop);
    setTimeout(() => { bop.remove(); h.classList.remove("bopped"); }, 450); });
  const pop = setInterval(() => { const free = holes.map((_, i) => i).filter(i => !up.includes(i)); if (!free.length || up.length >= 3) return;
    const i = free[Math.floor(Math.random() * free.length)]; up.push(i); holes[i].classList.add("up"); setTimeout(() => hide(i), 650 + Math.random() * 500); }, 420);
  const clock = setInterval(() => { t--; tm.textContent = "⏱️ " + Math.max(0, t); if (t > 0) return;
    clearInterval(clock); clearInterval(pop); holes.forEach((_, i) => hide(i));
    const P = whPick(st.id, d), best = Math.max(P.best || 0, score); pickSet("whack", st.id, d, Object.assign({}, P, { best }));
    const end = ov.querySelector(".whend"); end.hidden = false;
    end.innerHTML = "<b>TIME!</b><p>You bopped <b>" + score + "</b> boss" + (score === 1 ? "" : "es") + "!" + (score >= best && score ? " \u{1F31F} New best!" : " Best: " + best) + '</p><button class="btn big" data-whclose="1">Yay!</button>';
    end.querySelector("[data-whclose]").onclick = () => { ov.remove(); whOn = false; sig = ""; dcSync(C); };
  }, 1000);
}
const whBg = cl => '<div class="fxwh ' + (cl || "") + '"></div>';
function whScene(st) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="dcfx dcfx-whack s-ready">' + whBg() + '<div class="whtall">' + whackView({ cls: "peek" }) + '</div><div class="act a-whme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + WHA + 'title.webp" alt=""><b>Whack-a-Boss!</b></span><h1>One last BOP!</h1><p>120 XP and all 3 rings. Every boss is popping up at once!</p><button class="fxgo" data-dcf="go"><span>\u{1F528} BOP THEM ALL!</span></button></div></div>';
}
function whShots(st) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return [
    ['<div class="cam push">' + whBg("") + '<div class="whtall">' + whackView({ cls: "allup" }) + '</div><b class="fxsay">POP! POP! POP!</b></div>' + l3("HERE THEY COME…", "EVERY BOSS AT ONCE!"), 2500],
    ['<div class="cam">' + whBg("") + '<div class="whtall close">' + whackView({ cls: "allup bopall" }) + '</div><i class="fxflash"></i><b class="fxsay">BOP!</b></div>' + l3("SQUEAK! SQUEAK! SQUEAK!", ""), 2400],
    ['<div class="cam shake">' + whBg("") + '<div class="whtall">' + whackView({}) + '</div><div class="act a-whwow"><img src="' + ri + '" alt=""></div><b class="fxsay">CHAMP!</b></div>' + l3("YOU BOPPED THEM ALL!", ""), 2200],
    [whHero(st), 2700, true]
  ];
}
function whHero(st) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam fxhero shake">' + whBg("") + rays("gold") + '<div class="whtall whhero"><img class="whtrophy" src="assets/room/shelf_hammer.webp" alt=""></div><div class="act a-whhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">CARNIVAL<br>CHAMP!</div></div>';
}
/* 🧸 Dec 9 (Ms. Ariana): SQUISHY BLIND BOX, Daily Challenge #27. In the morning they pick a box color. Every 30 XP earns a
   mystery box (4 by 120 XP) and each ring earns a GOLDEN box (better chance of a rare squishy). Tap a box to open it and a
   squishy pops out onto their display shelf. 120 XP + 3 rings unlocks the SECRET golden glitter dumpling.
   What's inside each box is the same on every computer for that student and day; the color and opened boxes stay on this
   computer (pick "squishy": { c, o: [opened box numbers] }). */
const SQA = "assets/squishy/", SQC = { pink: ["Bubblegum Pink", 290], mint: ["Mint", 105], lilac: ["Lilac", 235], sky: ["Sky Blue", 165], sunny: ["Sunny", 0] };
const SQ_COMMON = [["peach", "Peachy"], ["mint", "Minty"], ["lilac", "Lulu"], ["sky", "Sky"], ["sun", "Sunny"], ["berry", "Berry"], ["cocoa", "Cocoa"]];
const SQ_RARE = [["cloud", "Puff"], ["dino", "Dino"], ["dumpling", "Dumpy"]];
const sqPick = (sid, d) => pickGet("squishy", sid, d);
const sqHash = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const sqGold = i => i >= 4;   // boxes 0–3 come from XP, 4–6 from rings
function sqWhat(sid, d, i) { const h = sqHash(sid + ":" + d + ":sq" + i), rare = (h % 100) < (sqGold(i) ? 60 : 12), L = rare ? SQ_RARE : SQ_COMMON; const x = L[(h >>> 8) % L.length]; return { k: x[0], n: x[1], rare }; }
const sqEarned = (R, mine) => mine ? [0, 1, 2, 3, 4, 5, 6] : Array.from({ length: Math.min(4, Math.floor(R.xp / 30)) }, (_, i) => i).concat(Array.from({ length: Math.min(3, R.rings) }, (_, i) => 4 + i));
const sqBoxTint = c => "filter:sepia(1) saturate(7) hue-rotate(" + (SQC[c] || SQC.pink)[1] + "deg) brightness(.88) contrast(1.1)";
let sqPop = -1;
function squishyView(sid, d, p, earned, o) {
  o = o || {}; const opened = new Set(o.done ? [0, 1, 2, 3, 4, 5, 6] : (p.o || []).filter(i => earned.includes(i)));
  const box = i => { const gold = sqGold(i), has = earned.includes(i), op = opened.has(i), w = sqWhat(sid, d, i);
    if (op) return '<span class="sqslot open' + (w.rare ? " rare" : "") + (sqPop === i ? " pop" : "") + '"><img class="sqsq" src="' + SQA + w.k + '.webp" alt="' + esc(w.n) + '" title="' + esc(w.n) + (w.rare ? " (rare!)" : "") + '"></span>';
    return '<span class="sqslot' + (has ? " ready" : " locked") + (gold ? " gold" : "") + '">' + (has && !o.still ? '<button class="sqbox" data-dc="sq:' + i + '" aria-label="Open this box">' : '<span class="sqbox">') +
      '<img src="' + SQA + (gold ? "box-gold" : "box") + '.webp" alt="" style="' + (gold ? "" : sqBoxTint(p.c)) + '">' + (has ? "" : '<i class="sqlock">\u{1F512}</i>') + (has && !o.still ? "</button>" : "</span>") + "</span>"; };
  return '<div class="sqview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '"><div class="sqshelf"><div class="sqrow">' + [0, 1, 2, 3].map(box).join("") + '</div><div class="sqrow">' + [4, 5, 6].map(box).join("") + '</div><div class="sqrow">' +
    '<span class="sqslot secret' + (o.done ? " open pop" : "") + '">' + (o.done ? '<img class="sqsq" src="' + SQA + 'secret.webp" alt="The secret golden glitter dumpling">' : '<span class="sqbox"><img src="' + SQA + 'box-gold.webp" alt=""><i class="sqq">?</i></span>') + "</span></div></div></div>";
}
function sqCard(st, R, mine) {
  const ri = racerImg(st), p = sqPick(st.id, R.d), earned = sqEarned(R, mine), left = earned.filter(i => !(p.o || []).includes(i)).length, gx = Math.max(0, GOAL - R.xp), got = (p.o || []).filter(i => earned.includes(i)), rares = got.filter(i => sqWhat(st.id, R.d, i).rare).length;
  const msg = !mine && !p.c ? "\u{1F449} Pick your box color above!" : mine ? "\u{1F31F} <b>You found the SECRET golden glitter dumpling!</b> +" + cur(R.d, mine.n || CHALLENGES.squishy.win) + ". Tomorrow your companion wears the <b>Glitter Squishy Ears</b>!" + roomLine(st, "squishy")
    : left ? "\u{1F381} You have <b>" + left + " box" + (left === 1 ? "" : "es") + "</b> to open! Tap one!" + (rares ? " (" + rares + " rare so far!)" : "")
    : R.xp >= GOAL ? "Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " for golden boxes and the SECRET squishy!"
    : "\u{1F381} Every 30 XP = a mystery box · " + gx + " XP to go" + (R.rings < 3 ? " · every ring = a <b>golden box</b>" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker sqpicker"><b>\u{1F381} Pick your box color!</b><div class="icgrid g3">' + Object.entries(SQC).map(([k, v]) => '<button class="icpick" data-dc="sqc:' + k + '"><img src="' + SQA + 'box.webp" alt="" style="' + sqBoxTint(k) + '"><small>' + v[0] + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-squishy' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle sqtitle"><img class="nrtitleimg" src="' + SQA + 'title.webp" alt="" onerror="this.remove()"><b>Squishy Blind Box!</b></span>' +
    '<div class="dctrack sqtrack">' + squishyView(st.id, R.d, p.c ? p : Object.assign({}, p, { c: "pink" }), earned, { done: !!mine, still: !p.c }) +
    '<button class="dcrun me sqme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function sqOpen(C, i) {
  const st = C.st, d = azToday(), p = sqPick(st.id, d), R = raceState(st, C.cls); if (!sqEarned(R, null).includes(i) || (p.o || []).includes(i)) return;
  pickSet("squishy", st.id, d, Object.assign({}, p, { o: (p.o || []).concat([i]) })); sqPop = i; sig = ""; dcSync(C); setTimeout(() => { sqPop = -1; sig = ""; dcSync(C); }, 1300);
}
const sqBg = cl => '<div class="fxsq ' + (cl || "") + '"></div>';
const sqP = (st, mine) => Object.assign({ c: "pink" }, sqPick(st.id, (mine && mine.d) || azToday()));
function sqScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), d = (mine && mine.d) || azToday();
  return '<div class="dcfx dcfx-squishy s-ready">' + sqBg() + '<div class="sqtall">' + squishyView(st.id, d, sqP(st, mine), [0, 1, 2, 3, 4, 5, 6], { still: 1, cls: "allopen" }) + '</div><div class="act a-sqme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + SQA + 'title.webp" alt=""><b>Squishy Blind Box!</b></span><h1>The SECRET box is shaking…</h1><p>120 XP and all 3 rings! One last golden box is waiting for you.</p><button class="fxgo" data-dcf="go"><span>\u{1F381} OPEN THE SECRET BOX!</span></button></div></div>';
}
function sqShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), d = (mine && mine.d) || azToday(), p = sqP(st, mine), all = [0, 1, 2, 3, 4, 5, 6];
  return [
    ['<div class="cam push">' + sqBg("") + '<div class="sqtall"><div class="sqbig shake"><img src="' + SQA + 'box-gold.webp" alt=""></div></div><b class="fxsay">SHAKE… SHAKE…</b></div>' + l3("THE SECRET BOX…", "WHAT’S INSIDE?"), 2400],
    ['<div class="cam">' + sqBg("") + '<div class="sqtall close"><div class="sqbig"><img class="sqburst" src="' + SQA + 'box-open.webp" alt=""><img class="sqsecret" src="' + SQA + 'secret.webp" alt=""></div></div><i class="fxflash"></i><b class="fxsay">SQUISH!</b></div>' + l3("THE GOLDEN GLITTER DUMPLING!", "THE SECRET ONE"), 2600],
    ['<div class="cam shake">' + sqBg("") + '<div class="sqtall">' + squishyView(st.id, d, p, all, { done: 1, still: 1 }) + '</div><div class="act a-sqwow"><img src="' + ri + '" alt=""></div><b class="fxsay">SO RARE!</b></div>' + l3("YOUR WHOLE COLLECTION!", ""), 2300],
    [sqHero(st, mine), 2700, true]
  ];
}
function sqHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam fxhero shake">' + sqBg("") + rays("pink") + '<div class="sqtall sqhero"><img class="sqsecret big" src="' + SQA + 'secret.webp" alt=""></div><div class="act a-sqhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">SUPER<br>SQUISHY!</div></div>';
}
/* 🏅 Dec 9 (Ms. Ariana): SPECIAL DAYS, Daily Challenges #28–#31. Short days with one shared background, chest and prize
   (the Champion Medal Headband). Every one still needs 120 XP + all 3 rings, plus its own goal:
   • Comeback Day: more XP than your last day with XP (at least 120, and never more than 180 to beat).
   • Balance Day: at least 30 XP in EVERY ring subject.
   • Class Light-Up: every ring anyone closes lights part of the class poster (on the projector and on each card).
   • Challenge Champion: more XP than your best Daily Challenge day so far (at least 120, never more than 180 to beat).
   The finish waits until the special goal is met (pickNeed "g"). No new reads: the students' own XP history + the class list. */
const SPA = "assets/special/", SPK = { comeback: 1, balance: 1, lightup: 1, champion: 1 }, SP_BAL = 30, SP_CAP = 180;
const SP_STAMP = { comeback: "COMEBACK!", balance: "BALANCED!", lightup: "LIT UP!", champion: "CHAMPION!" };
const SP_H1 = { comeback: "You came back stronger!", balance: "Every subject is balanced!", lightup: "Your part of the poster is lit!", champion: "A new personal best!" };
const spDay = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "long" });
function spLast(st, cls, d) { for (let i = 1; i <= 14; i++) { const x = addDays(d, -i), t = portalDay(st, cls, x).total; if (t > 0) return { d: x, t }; } return null; }
function spBest(st, cls, d) { const P = (cls && cls.dcp) || {}; let b = null;
  Object.keys(P).forEach(x => { if (x < d && CHALLENGES[P[x]]) { const t = portalDay(st, cls, x).total; if (t > 0 && (!b || t > b.t)) b = { d: x, t, k: P[x] }; } }); return b; }
function spGoal(k, st, cls, R) {
  if (k === "comeback" || k === "champion") { const L = k === "comeback" ? spLast(st, cls, R.d) : spBest(st, cls, R.d), base = L ? L.t : 0, need = Math.max(GOAL, Math.min(SP_CAP, base + 1));
    return { L, base, need, ok: R.done && R.xpAll >= need }; }
  if (k === "balance") { const rows = (portalDay(st, cls, R.d).rings || []).map(r => ({ n: r.name, have: r.have, need: Math.max(SP_BAL, r.need) }));
    return { rows, ok: R.done && rows.length > 0 && rows.every(r => r.have >= r.need) }; }
  return { ok: R.done };
}
function spClass(kids, cls, d) { const L = (kids || []).filter(s => !s.isTeacher && s.companionId); let lit = 0, all = 0;
  L.forEach(s => { const r = portalDay(s, cls, d).rings || []; all += r.length || 3; lit += r.filter(x => x.have >= x.need).length; }); return { lit, all, n: L.length }; }
const SP_ORDER = Array.from({ length: 24 }, (_, i) => (i * 7 + 5) % 24);
function spPoster(lit, all, o) { o = o || {}; const n = all ? Math.round(Math.min(1, lit / all) * 24) : 0, on = new Set(SP_ORDER.slice(0, n));
  return '<div class="sppost' + (o.cls ? " " + o.cls : "") + '"><img src="' + SPA + 'poster.webp" alt=""><div class="spgrid">' + Array.from({ length: 24 }, (_, i) => '<i class="' + (on.has(i) ? "on" : "") + '"></i>').join("") + "</div>" +
    (o.label ? '<b class="spplab">' + o.label + "</b>" : "") + "</div>"; }
const spVs = (lt, a, b, o) => '<div class="spvs' + (o ? " " + o : "") + '"><span><small>' + lt + "</small><b>" + a + '</b></span><i>➜</i><span class="now"><small>TODAY</small><b>' + b + "</b></span></div>";
const spCols = rows => '<div class="spcols">' + rows.map(r => { const f = Math.min(1, r.have / r.need); return '<span class="' + (r.have >= r.need ? "on" : "") + '"><em><i style="height:' + (f * 100).toFixed(0) + '%"></i></em><b>' + Math.round(r.have) + "/" + r.need + "</b><small>" + esc(r.n) + "</small></span>"; }).join("") + "</div>";
function spBody(k, st, cls, R, g, kids) {
  if (k === "comeback" || k === "champion") { const lt = k === "comeback" ? (g.L ? spDay(g.L.d).toUpperCase() : "LAST TIME") : "YOUR BEST", f = Math.min(1, R.xpAll / g.need);
    return '<div class="spbody">' + spVs(lt, g.base || "–", Math.round(R.xpAll), R.xpAll >= g.need ? "beat" : "") + '<div class="spmeter"><i style="width:' + (f * 100).toFixed(1) + '%"></i><b>' + Math.round(R.xpAll) + " / " + g.need + " XP to beat it</b></div>" +
      (k === "champion" && g.L ? '<small class="spnote">Your best: ' + esc((CHALLENGES[g.L.k] || {}).name || "a challenge") + " on " + spDay(g.L.d) + "</small>" : k === "champion" ? '<small class="spnote">Your first Challenge Champion day: 120 XP + all 3 rings is your best!</small>' : "") + "</div>"; }
  if (k === "balance") return '<div class="spbody">' + spCols(g.rows.length ? g.rows : [{ n: "Math", have: 0, need: 30 }, { n: "Reading", have: 0, need: 30 }, { n: "Language", have: 0, need: 30 }]) + "</div>";
  const cl = spClass(kids, cls, R.d);
  return '<div class="spbody">' + spPoster(cl.n ? cl.lit : R.rings, cl.n ? cl.all : R.nR, { label: cl.n ? cl.lit + " of " + cl.all + " class rings lit!" : "Watch the projector!" }) + "</div>";
}
function spTodo(k, R, g) {
  const rl = R.nR - R.rings, rs = rl ? " + " + rl + " ring" + (rl === 1 ? "" : "s") : "";
  if (k === "comeback" || k === "champion") { const left = Math.max(0, g.need - R.xpAll);
    return left ? "\u{1F525} <b>" + left + " more XP</b>" + rs + " to " + (k === "comeback" ? "beat your last day" : "beat your best") + "!" : rl ? "You beat it! Now close " + rl + " more ring" + (rl === 1 ? "" : "s") + "!" : "You did it!"; }
  if (k === "balance") { const low = (g.rows || []).filter(r => r.have < r.need);
    return (low.length ? "⚖️ Get " + low.map(r => "<b>" + esc(r.n) + "</b> to " + r.need + " (" + (r.need - r.have) + " more)").join(", ") : "⚖️ Every subject has 30!") + (R.xp < GOAL ? " · " + (GOAL - R.xp) + " XP to 120" : "") + "."; }
  return R.xp < GOAL ? "\u{1F4A1} " + (GOAL - R.xp) + " XP" + rs + " to go. Every ring you close lights part of the <b>class poster</b>!" : "Close " + rl + " more ring" + (rl === 1 ? "" : "s") + " to light up your part!";
}
function spCard(k, st, R, mine) {
  const cls = C && C.cls, g = spGoal(k, st, cls, R), ri = racerImg(st), c = CHALLENGES[k];
  const msg = mine ? "\u{1F3C5} <b>" + SP_STAMP[k] + "</b> " + SP_H1[k] + " +" + cur(R.d, mine.n || c.win) + ". Tomorrow your companion wears the <b>Champion Medal Headband</b>!" : spTodo(k, R, g);
  return '<div class="dccard dc-special sp-' + k + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle sptitle"><img class="nrtitleimg" src="' + SPA + "t-" + k + '.webp" alt="" onerror="this.remove()"><b>' + esc(c.name) + "!</b></span>" +
    '<div class="dctrack sptrack">' + spBody(k, st, cls, R, g, C && C.kids) +
    '<button class="dcrun me spme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function spStat(k, mine, cl) { const x = (mine && mine.sp) || {};
  if (k === "comeback" || k === "champion") return spVs(k === "comeback" ? "LAST TIME" : "YOUR BEST", x.b || "–", x.x || GOAL, "beat big");
  if (k === "balance") return '<div class="big">' + spCols((x.r || []).map(r => ({ n: r[0], have: r[1], need: Math.max(SP_BAL, r[1]) }))) + "</div>";
  return spPoster(1, 1, { cls: "big" + (cl || "") }); }
const spBg = () => '<div class="fxsp"></div>';
function spScene(st, mine) { const k = mine.k, ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="dcfx dcfx-special s-ready">' + spBg() + '<div class="sptall">' + spStat(k, mine) + '</div><div class="act a-spme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + SPA + "t-" + k + '.webp" alt=""><b>' + esc(CHALLENGES[k].name) + '!</b></span><h1>' + SP_H1[k] + "</h1><p>120 XP, all 3 rings and today’s special goal. You earned a medal!</p>" +
    '<button class="fxgo" data-dcf="go"><span>\u{1F3C5} CLAIM YOUR MEDAL!</span></button></div></div>'; }
function spShots(st, mine) { const k = mine.k, ri = esc(racerImg(st) || "assets/bracket/host.webp"), x = mine.sp || {};
  const stat = k === "comeback" ? (x.x || GOAL) + " XP! YOU BEAT " + (x.b || 0) + "!" : k === "champion" ? (x.x || GOAL) + " XP! A NEW BEST!" : k === "balance" ? "30+ IN EVERY SUBJECT!" : "YOUR RINGS LIT THE POSTER!";
  return [
    ['<div class="cam push">' + spBg() + '<div class="sptall"><img class="sptbig" src="' + SPA + "t-" + k + '.webp" alt=""><b class="sptname">' + esc(CHALLENGES[k].name) + '</b></div><b class="fxsay">YOU DID IT!</b></div>' + l3(CHALLENGES[k].name.toUpperCase(), "TODAY’S CHALLENGE"), 2300],
    ['<div class="cam">' + spBg() + '<div class="sptall close">' + spStat(k, mine, " glow") + '</div><i class="fxflash"></i></div>' + l3(stat, ""), 2600],
    ['<div class="cam shake">' + spBg() + '<div class="sptall"><img class="sphat" src="' + SPA + 'hat.webp" alt=""></div><div class="act a-spwow"><img src="' + ri + '" alt=""></div><b class="fxsay">A MEDAL!</b></div>' + l3("CHAMPION MEDAL HEADBAND", "YOURS TO WEAR TOMORROW"), 2300],
    [spHero(st, mine), 2700, true]
  ]; }
function spHero(st, mine) { const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam fxhero shake">' + spBg() + rays("pink") + '<div class="sptall sphero"><img class="sphat big" src="' + SPA + 'hat.webp" alt=""></div><div class="act a-sphero"><img src="' + ri + '" alt=""></div><div class="fxstamp">' + SP_STAMP[mine.k].replace("!", "") + "!</div></div>"; }
const SP_LIS = {
  comeback: ["Look at your XP from your <b>last day</b>.", "<b>Beat it today!</b> (at least 120, and never more than 180 to beat)", "Close <b>all 3 rings</b> too."],
  balance: ["Close <b>all 3 rings</b>…", "…with at least <b>30 XP in EVERY subject</b>!", "And reach <b>120 XP</b>."],
  lightup: ["Every ring <b>anyone</b> closes lights part of our <b>class poster</b>!", "Can we light up the <b>WHOLE</b> poster today?", "120 XP + all 3 rings lights up your part."],
  champion: ["Your <b>best Daily Challenge day</b> so far is your number to beat.", "<b>Beat it today!</b> (at least 120, never more than 180 to beat)", "Close <b>all 3 rings</b> too."]
};
function spDemo(k, kids, cls) {
  if (k === "comeback") return spVs("LAST TIME", 118, "?");
  if (k === "champion") return spVs("YOUR BEST", 150, "?");
  if (k === "balance") return spCols([{ n: "Math", have: 30, need: 30 }, { n: "Reading", have: 22, need: 30 }, { n: "Language", have: 30, need: 30 }]);
  const cl = spClass(kids, cls, azToday()); return spPoster(cl.n ? cl.lit : 14, cl.n ? cl.all : 24, { label: cl.n ? cl.lit + " of " + cl.all + " class rings lit!" : "" });
}
function spBoard(k, cls, kids, rw) {
  return '<div class="mxscreen dcscreen dc-special sp-' + k + '"><div class="dcsboard"><span class="dcsign"><img class="dcstitle" src="' + SPA + "t-" + k + '.webp" alt=""><b' + (CHALLENGES[k].name.length > 12 ? ' class="long"' : "") + ">" + esc(CHALLENGES[k].name.toUpperCase()) + "</b></span><h1>Today’s Challenge!</h1>" +
    '<div class="dcsrow"><div class="dcssp">' + spDemo(k, kids, cls) + "</div><ul>" + SP_LIS[k].map(x => "<li>" + x + "</li>").join("") + "<li>Do it and tomorrow your companion wears the <b>Champion Medal Headband</b>!</li>" + rw + "</ul></div></div></div>";
}
const spIntro = (k, cap, im) => ['<div class="dcibg" style="background-image:url(' + SPA + 'bg.webp)"></div><div class="dcisp">' + spDemo(k) + "</div>" + cap({ comeback: "COMEBACK TIME!", balance: "BALANCE TIME!", lightup: "LET’S LIGHT IT UP!", champion: "CHAMPION TIME!" }[k], CHALLENGES[k].name),
  '<div class="dcibg" style="background-image:url(' + SPA + 'bg.webp)"></div><div class="dcisp">' + im(SPA + "hat.webp", "sphat") + '</div><b class="dcisay">A MEDAL!</b>' + cap("WIN A MEDAL!", "Wear it tomorrow")];
const SMA = "assets/star/", SMC = { duck: "Duck", whale: "Whale", axolotl: "Axolotl", dragon: "Dragon" };
const SMP = {"whale": [[0.204, 0.449], [0.279, 0.203], [0.405, 0.338], [0.394, 0.094], [0.523, 0.193], [0.686, 0.234], [0.934, 0.255], [0.815, 0.427], [0.629, 0.491], [0.825, 0.853], [0.661, 0.681], [0.437, 0.894], [0.068, 0.847], [0.174, 0.674]], "axolotl": [[0.265, 0.456], [0.07, 0.322], [0.17, 0.127], [0.305, 0.229], [0.505, 0.115], [0.707, 0.229], [0.843, 0.126], [0.927, 0.322], [0.732, 0.456], [0.877, 0.6], [0.609, 0.55], [0.693, 0.733], [0.704, 0.886], [0.496, 0.897], [0.288, 0.887], [0.305, 0.735], [0.386, 0.55]], "dragon": [[0.091, 0.477], [0.284, 0.44], [0.304, 0.265], [0.36, 0.089], [0.654, 0.09], [0.701, 0.265], [0.708, 0.44], [0.911, 0.496], [0.642, 0.607], [0.701, 0.758], [0.719, 0.909], [0.503, 0.9], [0.276, 0.91], [0.291, 0.757], [0.359, 0.606]], "duck": [[0.112, 0.479], [0.368, 0.368], [0.416, 0.193], [0.499, 0.485], [0.596, 0.094], [0.774, 0.194], [0.91, 0.305], [0.717, 0.486], [0.816, 0.654], [0.722, 0.834], [0.477, 0.894], [0.229, 0.84], [0.102, 0.674], [0.304, 0.57]]};
const SMR = { duck: 743 / 700, whale: 540 / 700, axolotl: 613 / 700, dragon: 665 / 700 };
const smPick = (sid, d) => pickGet("star", sid, d);
function starView(p, f, r, o) {
  o = o || {}; const c = SMC[p.c] ? p.c : "duck", P = SMP[c], lit = o.done ? P.length : Math.min(P.length, Math.floor(Math.max(0, f) * P.length + 1e-9));
  return '<div class="smview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '" style="--ar:' + SMR[c] + ';--lit:' + (lit / P.length).toFixed(3) + '"><img class="smpic" src="' + SMA + "c-" + c + '.webp" alt="">' +
    P.map(([x, y], i) => '<img class="smst' + (i < lit ? " on" : "") + (o.pop === i ? " pop" : "") + '" src="' + SMA + (i < lit ? "star" : "dim") + '.webp" alt="" style="left:' + (x * 100).toFixed(1) + "%;top:" + (y * 100).toFixed(1) + "%;--i:" + i + '">').join("") +
    [0, 1, 2].map(i => '<img class="smshoot' + (r > i ? " on" : "") + '" src="' + SMA + 'shoot.webp" alt="" style="--j:' + i + '">').join("") + "</div>";
}
function smCard(st, R, mine) {
  const ri = racerImg(st), p = mine && mine.sm ? mine.sm : smPick(st.id, R.d), f = mine ? 1 : R.xp / GOAL, r = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp), P = SMP[SMC[p.c] ? p.c : "duck"], lit = Math.min(P.length, Math.floor(Math.max(0, f) * P.length + 1e-9));
  const msg = !mine && !p.c ? "\u{1F449} Pick your constellation above!" : mine ? "\u2B50 <b>Your " + SMC[p.c] + " constellation is glowing!</b> +" + cur(R.d, mine.n || CHALLENGES.star.win) + ". Tomorrow your companion wears the <b>Starry Nightcap</b>!" + roomLine(st, "star")
    : R.xp >= GOAL ? "Every star is lit! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to send " + (R.nR - R.rings === 1 ? "the last shooting star" : "more shooting stars") + "!"
    : "\u2728 " + lit + " of " + P.length + " stars lit · " + left + " XP to go" + (r < 3 ? " · next ring sends <b>a shooting star</b>" : "") + ".";
  const picker = !mine && !p.c ? '<div class="icpicker smpicker"><b>\u2B50 Pick your constellation!</b><div class="icgrid g4">' + Object.entries(SMC).map(([k, nm]) => '<button class="icpick" data-dc="sm:' + k + '"><img src="' + SMA + "c-" + k + '.webp" alt=""><small>' + nm + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-star' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle smtitle"><img class="nrtitleimg" src="' + SMA + 'title.webp" alt="" onerror="this.remove()"><b>Star Map!</b></span>' +
    '<div class="dctrack smtrack"><button class="smbtn" data-dc="wobble" aria-label="Look at your constellation">' + starView(p.c ? p : { c: "duck" }, f, r, { done: !!mine, cls: p.c || mine ? "" : "ghostall" }) + "</button>" +
    '<button class="dcrun me smme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + picker + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const smBg = cl => '<div class="fxsm ' + (cl || "") + '"></div>';
function smScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.sm || {};
  return '<div class="dcfx dcfx-star s-ready">' + smBg() + '<div class="smtall">' + starView(p, 1, 3, {}) + '</div><div class="act a-smme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + SMA + 'title.webp" alt=""><b>Star Map!</b></span><h1>Every star is lit!</h1><p>All the stars and 3 shooting stars. Make a wish…</p><button class="fxgo" data-dcf="go"><span>\u2B50 MAKE IT GLOW!</span></button></div></div>';
}
function smShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.sm || {};
  return [
    ['<div class="cam push">' + smBg("") + '<div class="smtall">' + starView(p, 1, 0, { cls: "lightall" }) + '</div><b class="fxsay">TWINKLE!</b></div>' + l3("ONE STAR… BY ONE STAR…", "THE " + String(SMC[p.c] || "Duck").toUpperCase() + " CONSTELLATION"), 2800],
    ['<div class="cam">' + smBg("") + '<div class="smtall close">' + starView(p, 1, 3, { cls: "shootall" }) + '</div><b class="fxsay">WHOOSH!</b></div>' + l3("SHOOTING STARS!", "MAKE A WISH!"), 2200],
    ['<div class="cam shake">' + smBg("") + '<div class="smtall">' + starView(p, 1, 3, { done: 1 }) + '</div><i class="fxflash"></i><div class="act a-smwow"><img src="' + ri + '" alt=""></div><b class="fxsay">GLOW!</b></div>' + l3("IT’S GLOWING!", ""), 2400],
    [smHero(st, mine), 2700, true]
  ];
}
function smHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.sm || {};
  return '<div class="cam fxhero shake">' + smBg("") + rays("gold") + '<div class="smtall smhero">' + starView(p, 1, 3, { done: 1 }) + '</div><div class="act a-smhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">STAR-<br>TASTIC!</div></div>';
}
const SDA = "assets/sand/";
function sandView(n, r, o) {
  o = o || {}; const pc = (k, on, cls, pop) => '<img class="sdpart ' + cls + (on ? "" : " ghost") + (pop ? " pop" : "") + '" src="' + SDA + k + '.webp" alt="">';
  return '<div class="sdview' + (o.cls ? " " + o.cls : "") + (o.done ? " done" : "") + '">' + pc("moat", r >= 1, "mo", o.pop === "r1") + pc("tier1", n >= 1, "t1", o.pop === "n1") +
    pc("tier2", n >= 2, "t2", o.pop === "n2") + pc("tier3", n >= 3, "t3", o.pop === "n3") + pc("flag", r >= 2, "fg", o.pop === "r2") + pc("crab", r >= 3, "cr", o.pop === "r3") + "</div>";
}
function sdCard(st, R, mine) {
  const ri = racerImg(st), n = mine ? 3 : Math.min(3, Math.floor(R.xp / 40)), r = mine ? 3 : R.rings, left = Math.max(0, GOAL - R.xp);
  const nx = ["the moat", "the flag", "a crab friend"][Math.min(2, r)];
  const msg = mine ? "\u{1F3D6}\uFE0F <b>Your sandcastle is finished!</b> +" + cur(R.d, mine.n || CHALLENGES.sand.win) + ". Tomorrow your companion wears the <b>Sun Visor</b>!" + roomLine(st, "sand")
    : R.xp >= GOAL ? "All 3 layers are built! Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to add " + nx + "!"
    : "\u{1FAA3} " + n + " of 3 layers · " + left + " XP to go" + (r < 3 ? " · next ring adds <b>" + nx + "</b>" : "") + ".";
  return '<div class="dccard dc-sand' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle sdtitle"><img class="nrtitleimg" src="' + SDA + 'title.webp" alt="" onerror="this.remove()"><b>Sandcastle!</b></span>' +
    '<div class="dctrack sdtrack"><img class="sdbucket" src="' + SDA + 'bucket.webp" alt=""><button class="sdbtn" data-dc="wobble" aria-label="Pat your sandcastle">' + sandView(n, r, { done: !!mine }) + "</button>" +
    '<button class="dcrun me sdme' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<span class="icrings">' + [0, 1, 2].map(i => '<i class="' + (R.rings > i ? "on" : "") + '"></i>').join("") + "</span></div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const sdBg = cl => '<div class="fxsd ' + (cl || "") + '"></div>';
function sdScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="dcfx dcfx-sand s-ready">' + sdBg() + '<div class="sdtall">' + sandView(3, 2, {}) + '</div><div class="act a-sdme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + SDA + 'title.webp" alt=""><b>Sandcastle!</b></span><h1>Your sandcastle is almost done!</h1><p>3 layers, a moat and a flag. Someone wants to move in…</p><button class="fxgo" data-dcf="go"><span>\u{1F980} INVITE THE CRAB!</span></button></div></div>';
}
function sdShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return [
    ['<div class="cam push">' + sdBg("") + '<div class="sdtall build">' + sandView(3, 0, { cls: "buildall" }) + '</div><b class="fxsay">PAT PAT!</b></div>' + l3("LAYER… BY LAYER… BY LAYER!", "3 LAYERS OF SAND"), 2600],
    ['<div class="cam">' + sdBg("") + '<div class="sdtall close">' + sandView(3, 2, { cls: "splash" }) + '</div><b class="fxsay">SPLASH!</b></div>' + l3("THE MOAT FILLS UP…", "AND UP GOES THE FLAG!"), 2200],
    ['<div class="cam shake">' + sdBg("") + '<div class="sdtall">' + sandView(3, 3, { pop: "r3", done: 1 }) + '</div><i class="fxflash"></i><div class="act a-sdwow"><img src="' + ri + '" alt=""></div><b class="fxsay">CLICK CLACK!</b></div>' + l3("A CRAB FRIEND MOVES IN!", ""), 2400],
    [sdHero(st, mine), 2700, true]
  ];
}
function sdHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam fxhero shake">' + sdBg("") + rays("gold") + '<div class="sdtall sdhero">' + sandView(3, 3, { done: 1 }) + '</div><div class="act a-sdhero"><img src="' + ri + '" alt=""></div><div class="fxstamp">SAND-<br>TASTIC!</div></div>';
}
const csBg = cl => '<div class="fxcs ' + (cl || "") + '"></div>';
function csScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.cs || {};
  return '<div class="dcfx dcfx-castle s-ready">' + csBg() + '<div class="cstall">' + castleView(p, 3, 1, {}) + '</div><div class="act a-csme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign"><img src="' + CSA + 'title.webp" alt=""><b>Castle Build!</b></span><h1>Your castle is built!</h1><p>Walls, towers, roofs and flags. Time to open the gate!</p><button class="fxgo" data-dcf="go"><span>\u{1F3F0} OPEN THE GATE!</span></button></div></div>';
}
function csShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.cs || {};
  return [
    ['<div class="cam push">' + csBg("") + '<div class="cstall build">' + castleView(p, 3, 1, { cls: "buildall" }) + '</div><b class="fxsay">BUILD!</b></div>' + l3("WALLS… TOWERS… ROOFS!", String(CSC[p.c] || "Red").toUpperCase() + " BANNERS"), 2600],
    ['<div class="cam">' + csBg("") + '<div class="cstall close">' + castleView(p, 3, 1, { cls: "gate" }) + '</div><b class="fxsay">CREEEAK!</b></div>' + l3("THE DRAWBRIDGE COMES DOWN…", ""), 2000],
    ['<div class="cam shake">' + csBg("night") + '<div class="cstall">' + castleView(p, 3, 1, { done: 1 }) + '</div><i class="fxflash"></i><div class="act a-cswow"><img src="' + ri + '" alt=""></div><b class="fxsay">BOOM!</b></div>' + l3("FIREWORKS!", ""), 2400],
    [csHero(st, mine), 2700, true]
  ];
}
function csHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), p = mine.cs || {};
  return '<div class="cam fxhero shake">' + csBg("night") + rays("purple") + '<div class="cstall cshero">' + castleView(p, 3, 1, { done: 1 }) + '</div><div class="act a-cshero"><img src="' + ri + '" alt=""></div><div class="fxstamp">LONG LIVE<br>THE CASTLE!</div></div>';
}
function babyCard(st, R, mine) {
  const ri = racerImg(st), b = babyOf(st), nm = esc(b.name), caught = slipUntil > Date.now(), happy = cheer === 2;
  const bubs = Array.from({ length: R.peels }, (_, i) => '<span class="bbmark" style="' + bAt([0.22, 0.5, 0.78][i] || 0.9, 9) + '">' + art("bb-bubble", "assets/battle/st-stun.webp", "bbmarkimg") + "</span>").join("");
  const pops = Array.from({ length: 5 }, (_, i) => '<button class="bbpop" data-dc="pop" style="left:' + (20 + (i * 17) % 62) + "%;animation-delay:-" + (i * 1.7).toFixed(1) + 's">' + art("bb-bubble", "assets/battle/st-stun.webp") + "</button>").join("");
  const ahead = R.me >= R.duck, left = Math.max(0, GOAL - R.xp);
  const msg = mine ? (mine.won ? "\u{1F3C6} <b>You beat " + nm + "!</b> +" + cur(R.d, CHALLENGES.baby.win) + ". Tomorrow your companion wears the <b>Swim Goggles</b>!" + roomLine(st, "baby") + '<img class="dcwearimg" src="' + WEAR.baby.img + '" alt="" onerror="this.remove()">'
      : "✅ <b>You made it!</b> +" + cur(R.d, CHALLENGES.baby.fin) + ". " + nm + " got to the clam first this time.")
    : R.xp >= GOAL ? "Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to reach the clam!"
    : (ahead ? "You’re <b>ahead</b> of " + nm + "! " : nm + " is ahead! ") + left + " XP" + (R.rings < R.nR ? " + " + (R.nR - R.rings) + " ring" + (R.nR - R.rings === 1 ? "" : "s") : "") + " to go. Every ring sends a bubble to float " + nm + " back!";
  return '<div class="dccard dc-baby' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle bbtitle">' + art("bb-title", "assets/keep/wood-sign.webp", "nrtitleimg") + "<b>Baby Swim!</b></span>" +
    '<div class="dctrack bbtrack">' + art(mine ? "bb-clam-open" : "bb-clam", "assets/battle/win-banner.webp", "bbclam") + bubs + pops +
    '<button class="dcrun me' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me" style="' + bAt(R.me, -9) + '">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<button class="dcrun bbbaby' + (happy ? " wiggle" : "") + (caught ? " caught" : "") + '" data-dc="cheer:duck" style="' + bAt(R.duck, 9) + '">' + babyImg(b, happy || caught) + (caught ? art("bb-bubble", "assets/battle/st-stun.webp", "bbcatch") : "") + (happy ? '<span class="nrgig">wiggle wiggle!</span>' : "") + "<small>" + nm + "</small></button>" +
    "</div>" + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
function nebCard(st, R, mine, nb) {
  const ri = racerImg(st), o = nb ? ownedOf(st)[nb] || {} : {}, nm = esc(o.n || (NEB[nb] || {}).name || "your Nebble"), munch = slipUntil > Date.now() || cheer === 2;
  const snacks = Array.from({ length: R.peels }, (_, i) => '<span class="nrsnack" style="' + nAt([0.22, 0.5, 0.78][i] || 0.9, 9) + '">' + art("nr-snack", "assets/battle/st-stun.webp", "nrsnackimg") + "</span>").join("");
  const ahead = R.me >= R.duck, left = Math.max(0, GOAL - R.xp);
  let msg = !nb ? "Pick your Nebble to start the race!" : mine ? (mine.won ? "\u{1F3C6} <b>You beat " + nm + "!</b> +" + cur(R.d, CHALLENGES.neb.win) + ". Tomorrow " + nm + " wears the <b>Star Racer Crown</b> and follows you around your Keep all day!" + roomLine(st, "neb") + '<img class="dcwearimg" src="' + NEB_CROWN + '" alt="" onerror="this.remove()">'
      : "✅ <b>You landed!</b> +" + cur(R.d, CHALLENGES.neb.fin) + ". " + nm + " got to the pad first this time.")
    : R.xp >= GOAL ? "Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to land on the pad!"
    : (ahead ? "You’re <b>ahead</b> of " + nm + "! " : nm + " is ahead! ") + left + " XP" + (R.rings < R.nR ? " + " + (R.nR - R.rings) + " ring" + (R.nR - R.rings === 1 ? "" : "s") : "") + " to go. Every ring tosses a space snack!";
  const rival = nb ? '<button class="dcrun nrneb' + (cheer === 2 ? " giggle" : "") + (munch ? " munch" : "") + '" data-dc="cheer:duck" style="' + nAt(R.duck, 9) + '"><img src="' + (munch ? nebHappy(nb) : nebImg(nb)) + '" alt="">' +
    (munch && cheer !== 2 ? '<span class="nrmunch">' + art("nr-snack", "assets/battle/st-stun.webp", "nrsnackimg") + "</span>" : "") + (cheer === 2 ? '<span class="nrgig">hee hee!</span>' : "") + "<small>" + nm + "</small></button>" : "";
  return '<div class="dccard dc-neb' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle nrtitle">' + art("nr-title", "assets/keep/wood-sign.webp", "nrtitleimg") + "<b>Nebble Race!</b></span>" +
    '<div class="dctrack nrtrack">' + snacks +
    '<button class="dcrun me' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me" style="' + nAt(R.me, -9) + '">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" + rival +
    "</div>" +
    tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
async function claim(R, k) {
  claimBusy = R.d; const st = C.st, c = CHALLENGES[k], won = c.build ? true : !R.duckDone && R.me >= R.duck, fri = isFri(R.d), nb = k === "neb" ? nebOf(st) : "";
  // 🍦 a build challenge: everyone who finishes gets the full reward; Ice Cream Stack adds +5 for each extra scoop (past 6, up to 10)
  const sc = k === "ice" ? iceScoops(R) : 0, extra = Math.max(0, sc - ICE_NEED), n = (won ? c.win : c.fin) + extra * 5;
  const dc = { d: R.d, k, fin: new Date().toISOString(), won, n, cur: fri ? "pearls" : "dust" }, data = { dc };
  if (k === "vol") dc.vo = { c: volPick(st.id, R.d).c || "orange" };
  if (k === "dragon") dc.dg = { c: dgPick(st.id, R.d).c || "red" };
  if (k === "potion") dc.pt = { c: ptPick(st.id, R.d).c || "purple" };
  if (k === "cookie") dc.cb = { c: cbPick(st.id, R.d).c || "pink" };
  if (k === "castle") dc.cs = { c: csPick(st.id, R.d).c || "red" };
  if (k === "puzzle") dc.pu = { p: puPic(R.d) };
  if (k === "fish") dc.fi = { c: fiPick(st.id, R.d).c || "worm" };
  if (SPK[k]) { const g = spGoal(k, st, C.cls, R); dc.sp = k === "balance" ? { r: (g.rows || []).map(r => [r.n, r.have]) } : k === "lightup" ? {} : { b: g.base || 0, x: R.xpAll }; }
  if (k === "squishy") dc.sq = { c: sqPick(st.id, R.d).c || "pink", r: [0, 1, 2, 3, 4, 5, 6].filter(i => sqWhat(st.id, R.d, i).rare).length };
  if (k === "whack") dc.wh = { b: whPick(st.id, R.d).best || 0 };
  if (k === "claw") dc.cl = { n: (clPick(st.id, R.d).w || []).length + 3 };
  if (k === "star") dc.sm = { c: smPick(st.id, R.d).c || "duck" };
  if (k === "dig") dc.td = { f: tdFindsAll(st.id, R.d) };
  if (k === "pizza") dc.pz = { t: pzPick(st.id, R.d).t || "pep" };
  if (k === "bot") dc.bt = { c: btPick(st.id, R.d).c || "teal" };
  if (k === "rocket") dc.rk = { c: rkPick(st.id, R.d).c || "red" };
  if (k === "bean") dc.bs = { c: bsPick(st.id, R.d).c || "gold" };
  if (k === "balloon") dc.hb = { c: hbPick(st.id, R.d).c || "redyellow" };
  if (k === "garden") { const pk = ggFill(ggPicks(st.id, R.d), R.rings); ggSave(st.id, R.d, pk); dc.gg = { c: pk.c }; }
  if (k === "snow") { const pk = snFill(snPicks(st.id, R.d), R.rings); snSave(st.id, R.d, pk); dc.sn = { h: pk.h, s: pk.s, f: 1 }; }
  if (k === "ice") { const pk = iceFill(icePicks(st.id, R.d), sc, R.rings); iceSave(st.id, R.d, pk); dc.ice = { f: pk.f, s: pk.s, t: pk.t, c: !!pk.c, p: pk.p }; dc.sc = sc; }
  if (nb) dc.nb = nb;
  if (DX[k]) dc.x = dxPick(k, st.id, R.d) || "";   // 🆕 the dish / house / hero duck / kart they picked
  if (won && (k === "duck" || k === "baby" || k === "ice" || k === "vol" || k === "snow" || k === "garden" || k === "balloon" || k === "mountain" || k === "bean" || k === "rocket" || k === "pizza" || k === "bot" || k === "dragon" || k === "potion" || k === "cookie" || k === "dig" || k === "castle" || k === "sand" || k === "star" || k === "puzzle" || k === "claw" || k === "squishy" || !!SPK[k] || k === "fish" || k === "ghost" || k === "whack")) data.dcWear = { d: nextSchool(C.cls, R.d), k };   // 🏎️ the Racing Headband / 🥽 Swim Goggles tomorrow   // 🏎️ the Racing Headband tomorrow
  if (won && k === "neb" && nb) data.dcWear = { d: nextSchool(C.cls, R.d), k: "neb", nb };   // 👑 the Star Racer Crown tomorrow
  if (won && c.room && !(st.roomOwned || []).includes(c.room)) { data.roomOwned = (st.roomOwned || []).concat([c.room]); dc.first = 1; }   // 🏁 first win: a shelf decoration for My Room
  if (fri) { const kd = JSON.parse(JSON.stringify(st.kd || {})); kd.p = (Number(kd.p) || 0) + n; data.kd = kd; }
  else { const pl = JSON.parse(JSON.stringify(st.planet || {})); pl.dust = (Number(pl.dust) || 0) + n; pl.sv = (Number(pl.sv) || 0) + 1; data.planet = pl; }
  Object.assign(st, data); sig = ""; open = true;
  try { if (C.patch) await C.patch(data); } catch (e) {}
  dcSync(C);
}
function onClick(ev) {
  const b = ev.target.closest("[data-dc]"); if (!b || !C) return; const a = b.dataset.dc;
  if (a === "toggle") { open = !open; sig = ""; return dcSync(C); }
  if (a.startsWith("dx:")) { const [, kk, v] = a.split(":"); try { localStorage.setItem(dxKey(kk, C.st.id, azToday()), v); } catch (e) {} sig = ""; return dcSync(C); }
  if (a.startsWith("pick:")) { pickSel = a.slice(5); lastH = pickHTML(C.cls); setTimeout(bigSync, 0); return; }
  if (a === "pickgo") { const k = pickSel; if (!k || !CHALLENGES[k] || !C.st || dcToday(C.cls, C.st)) return; pickSel = "";
    const v = { d: azToday(), k }; C.st = Object.assign({}, C.st, { dcPick: v }); sig = ""; dcSync(C);
    Promise.resolve(C.patch && C.patch({ dcPick: v })).then(() => { if (C.rerender) C.rerender(); }).catch(() => {}); return; }
  if (a.startsWith("ice:")) {   // 🍦 a flavor / topping pick (kept on this computer until the finish)
    if (a === icePickA && Date.now() - icePickAt < 600) return; icePickAt = Date.now(); icePickA = a;   // a double tap doesn't pick the same thing twice
    const [, t, v] = a.split(":"), st = C.st, d = azToday(), p = icePicks(st.id, d);
    if (t === "f") { p.f = (p.f || []).concat([v]).slice(0, ICE_MAX); iceDrop = p.f.length - 1; setTimeout(() => { iceDrop = -1; }, 900); }
    else if (t === "c") p.c = v === "1"; else p[t] = v;
    iceSave(st.id, d, p); sig = ""; return dcSync(C);
  }
  if (a.startsWith("dg:")) { pickSet("dragon", C.st.id, azToday(), { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a === "cl:grab") { clGrab(C); return; }
  if (a === "wh:play") { whPlay(C); return; }
  if (a.startsWith("sqc:")) { pickSet("squishy", C.st.id, azToday(), Object.assign({}, sqPick(C.st.id, azToday()), { c: a.slice(4) })); sig = ""; return dcSync(C); }
  if (a.startsWith("sq:")) { sqOpen(C, Number(a.slice(3))); return; }
  if (a.startsWith("fi:")) { pickSet("fish", C.st.id, azToday(), { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a.startsWith("sm:")) { pickSet("star", C.st.id, azToday(), { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a.startsWith("cs:")) { pickSet("castle", C.st.id, azToday(), { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a.startsWith("cb:")) { pickSet("cookie", C.st.id, azToday(), { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a.startsWith("td:")) { const d = azToday(), i = Number(a.slice(3)), P = tdPick(C.st.id, d); if (!P.g.includes(i)) P.g.push(i); pickSet("dig", C.st.id, d, P); tdFresh = i; setTimeout(() => { tdFresh = -1; sig = ""; dcSync(C); }, 1500); sig = ""; return dcSync(C); }
  if (a.startsWith("pt:")) { pickSet("potion", C.st.id, azToday(), { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a.startsWith("pz:")) { const st = C.st, d = azToday(); pzSave(st.id, d, { t: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a.startsWith("bt:")) { const st = C.st, d = azToday(); btSave(st.id, d, { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a === "btzap") { if (btZap > Date.now()) return; btZap = Date.now() + 700; sig = ""; dcSync(C); setTimeout(() => { sig = ""; dcSync(C); }, 750); return; }
  if (a.startsWith("rk:")) { const st = C.st, d = azToday(); rkSave(st.id, d, { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a === "rkrum") { if (rkRumble > Date.now()) return; rkRumble = Date.now() + 1100; sig = ""; dcSync(C); setTimeout(() => { sig = ""; dcSync(C); }, 1150); return; }
  if (a.startsWith("bs:")) { const st = C.st, d = azToday(); bsSave(st.id, d, { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a.startsWith("hb:")) { const st = C.st, d = azToday(); hbSave(st.id, d, { c: a.slice(3) }); sig = ""; return dcSync(C); }
  if (a === "yodel") { cheer = 1; mcYodel = Date.now() + 2200; sig = ""; dcSync(C); setTimeout(() => { cheer = 0; sig = ""; dcSync(C); }, 900); setTimeout(() => { sig = ""; dcSync(C); }, 2300); return; }
  if (a === "burn") { if (hbFlame > Date.now()) return; hbFlame = Date.now() + 1200; b.classList.remove("bob"); void b.offsetWidth; b.classList.add("bob"); sig = ""; dcSync(C); setTimeout(() => { sig = ""; dcSync(C); }, 1250); return; }
  if (a.startsWith("gg:")) {   // 🌷 a flower color (kept on this computer until the finish)
    if (a === icePickA && Date.now() - icePickAt < 600) return; icePickAt = Date.now(); icePickA = a;
    const st = C.st, d = azToday(), p = ggPicks(st.id, d); if (p.c.length >= 3) return; p.c.push(a.slice(3)); ggSave(st.id, d, p); ggGrow = p.c.length - 1; setTimeout(() => { ggGrow = -1; }, 900); sig = ""; return dcSync(C);
  }
  if (a === "water") { if (b.querySelector(".ggcan")) return; const cn = document.createElement("span"); cn.className = "ggcan"; cn.innerHTML = '<img src="assets/garden/can.webp" alt=""><i></i><i></i><i></i>'; b.appendChild(cn); b.classList.remove("wob"); void b.offsetWidth; b.classList.add("wob"); setTimeout(() => cn.remove(), 1700); return; }
  if (a.startsWith("sn:")) {   // ⛄ a hat / scarf / face pick (kept on this computer until the finish)
    if (a === icePickA && Date.now() - icePickAt < 600) return; icePickAt = Date.now(); icePickA = a;
    const [, t, v] = a.split(":"), st = C.st, d = azToday(), p = snPicks(st.id, d); p[t] = t === "f" ? 1 : v; snSave(st.id, d, p); sig = ""; return dcSync(C);
  }
  if (a.startsWith("vol:")) { const st = C.st, d = azToday(); volSave(st.id, d, { c: a.slice(4) }); sig = ""; return dcSync(C); }
  if (a === "rumble") { b.classList.remove("rum"); void b.offsetWidth; b.classList.add("rum"); const sm = document.createElement("img"); sm.className = "vosmoke"; sm.src = "assets/volcano/smoke.webp"; b.appendChild(sm); setTimeout(() => sm.remove(), 1600); return; }
  if (a === "wobble") { b.classList.remove("wob"); void b.offsetWidth; b.classList.add("wob"); return; }
  if (a === "pop") { b.classList.add("popped"); setTimeout(() => b.classList.remove("popped"), 700); return; }   // 🫧 just for fun
  if (a.startsWith("cheer:")) { cheer = a === "cheer:me" ? 1 : 2; sig = ""; dcSync(C); setTimeout(() => { cheer = 0; sig = ""; dcSync(C); }, 900); return; }
  if (a === "celebrate") { boom(); const st = C.st; if (st.dc) { st.dc = Object.assign({}, st.dc, { cel: 1 }); if (C.patch && !C.preview) C.patch({ dc: st.dc }); } sig = ""; dcSync(C); }
}
function boom() {
  const st = C.st, k = (st.dc && st.dc.k) || "duck", won = st.dc && st.dc.won, L = document.createElement("div"); L.className = "dcboom" + (DX[k] ? " stars" : k === "neb" ? " stars" : "");
  const nb = k === "neb" ? st.dc.nb || nebOf(st) : "", nm = nb ? (ownedOf(st)[nb] || {}).n || (NEB[nb] || {}).name : "";
  L.innerHTML = Array.from({ length: 36 }, (_, i) => '<i style="left:' + ((i * 29) % 100) + "%;animation-delay:" + ((i * 53) % 700) + "ms;" + (k === "neb" ? "color:" : "background:") + ["#FFD34D", "#FF7AD9", "#7AE7FF", "#8BF08B", "#C69CFF"][i % 5] + '">' + (k === "neb" ? "★" : "") + "</i>").join("") +
    '<div class="dcboomt">' + (nb ? '<img class="dcboomduck" src="' + nebHappy(nb) + '" alt="">' : art("dd-duck-slip", "assets/bracket/host.webp", "dcboomduck")) + "<b>" +
    (k === "neb" ? (won ? "YOU BEAT " + esc(String(nm || "YOUR NEBBLE").toUpperCase()) + "!" : "YOU LANDED!") : won ? "YOU BEAT THE DUCK!" : "YOU FINISHED!") + "</b></div>";
  document.body.appendChild(L); setTimeout(() => L.remove(), 3200);
}

/* ---------- 🎬 Dec 3 (Ms. Ariana): the big finish ----------
   When they cross the finish, a full-screen themed scene opens FIRST (Planet JP's launch waits until it's closed: dcBusy).
   1. "ready": the scene + one big themed button (Sprint to the finish! / Tap to land!)
   2. "play": a short cutscene (about 5 s; Skip button)
   3. "prize": what they won, then "Collect my prize!" closes it (saves dc.cel so it only plays once). */
let fx = null, fxStage = "", fxT = [], fxFor = "";
export const dcBusy = () => !!fxStage;
const fxClear = () => { fxT.forEach(clearTimeout); fxT = []; };
function finaleSync(mine) {
  if (!mine) { if (fxStage) { fxClear(); fxStage = ""; fxFor = ""; if (fx) fx.innerHTML = ""; } return; }
  const id = mine.d + mine.k + (C.st && C.st.id);
  if (fxFor === id) return;
  fxFor = id; fxDraw("ready");
}
function fxDraw(stage) {
  fxClear(); fxStage = stage;
  if (!fx) { fx = document.createElement("div"); fx.id = "dcfxroot"; document.body.appendChild(fx); fx.addEventListener("click", fxClick); fx.addEventListener("chest-open", () => fxBurst((C && C.st && C.st.dc && C.st.dc.k) || "duck")); }
  const st = C.st, mine = st.dc || {}, k = mine.k || "duck";
  if (stage === "ready") fx.innerHTML = DX[k] ? dxScene(st, mine) : k === "neb" ? nebScene(st, mine, stage) : k === "baby" ? babyScene(st, mine) : k === "ice" ? iceScene(st, mine) : k === "vol" ? volScene(st, mine) : k === "snow" ? snowScene(st, mine) : k === "garden" ? ggScene(st, mine) : k === "balloon" ? hbScene(st, mine) : k === "mountain" ? mcScene(st, mine) : k === "bean" ? bsScene(st, mine) : k === "rocket" ? rkScene(st, mine) : k === "pizza" ? pzScene(st, mine) : k === "dragon" ? dgScene(st, mine) : k === "potion" ? ptScene(st, mine) : k === "cookie" ? cbScene(st, mine) : k === "castle" ? csScene(st, mine) : k === "sand" ? sdScene(st, mine) : k === "star" ? smScene(st, mine) : k === "puzzle" ? puScene(st, mine) : k === "fish" ? fiScene(st, mine) : k === "squishy" ? sqScene(st, mine) : SPK[k] ? spScene(st, mine) : k === "ghost" ? ghScene(st, mine) : k === "whack" ? whScene(st, mine) : k === "claw" ? clScene(st, mine) : k === "dig" ? tdScene(st, mine) : k === "bot" ? btScene(st, mine) : duckScene(st, mine, stage);
  // 🎬 Dec 3 (Ms. Ariana): "more like a video": a reel of camera shots with movie bars, quick cuts, slow motion and shakes
  if (stage === "play") { const shots = DX[k] ? dxShots(st, mine) : k === "neb" ? nebShots(st, mine) : k === "baby" ? babyShots(st, mine) : k === "ice" ? iceShots(st, mine) : k === "vol" ? volShots(st, mine) : k === "snow" ? snowShots(st, mine) : k === "garden" ? ggShots(st, mine) : k === "balloon" ? hbShots(st, mine) : k === "mountain" ? mcShots(st, mine) : k === "bean" ? bsShots(st, mine) : k === "rocket" ? rkShots(st, mine) : k === "pizza" ? pzShots(st, mine) : k === "dragon" ? dgShots(st, mine) : k === "potion" ? ptShots(st, mine) : k === "cookie" ? cbShots(st, mine) : k === "castle" ? csShots(st, mine) : k === "sand" ? sdShots(st, mine) : k === "star" ? smShots(st, mine) : k === "puzzle" ? puShots(st, mine) : k === "fish" ? fiShots(st, mine) : k === "squishy" ? sqShots(st, mine) : SPK[k] ? spShots(st, mine) : k === "ghost" ? ghShots(st, mine) : k === "whack" ? whShots(st, mine) : k === "claw" ? clShots(st, mine) : k === "dig" ? tdShots(st, mine) : k === "bot" ? btShots(st, mine) : duckShots(st, mine);
    fx.innerHTML = '<div class="dcfx dcfx-' + k + ' s-play"><div class="fxreel"></div><i class="fxbars"></i><i class="fxvig"></i><button class="fxskip" data-dcf="skip">Skip ⏭</button></div>';
    let t = 0; shots.forEach(([html, ms, burst], i) => { fxT.push(setTimeout(() => { const r = fx.querySelector(".fxreel"); if (!r) return;
      r.innerHTML = '<div class="shot sh' + i + '">' + html + "</div>" + (i ? '<i class="fxcut"></i>' : ""); if (burst) fxBurst(k); }, t)); t += ms; });
    fxT.push(setTimeout(() => fxDraw("prize"), t)); }
  if (stage === "prize") { fx.innerHTML = '<div class="dcfx dcfx-' + k + ' s-prize"><div class="fxreel"><div class="shot still">' + (DX[k] ? dxHero(st, mine) : k === "neb" ? nebHero(st, mine) : k === "baby" ? babyHero(st, mine) : k === "ice" ? iceHero(st, mine) : k === "vol" ? volHero(st, mine) : k === "snow" ? snowHero(st, mine) : k === "garden" ? ggHero(st, mine) : k === "balloon" ? hbHero(st, mine) : k === "mountain" ? mcHero(st, mine) : k === "bean" ? bsHero(st, mine) : k === "rocket" ? rkHero(st, mine) : k === "pizza" ? pzHero(st, mine) : k === "dragon" ? dgHero(st, mine) : k === "potion" ? ptHero(st, mine) : k === "cookie" ? cbHero(st, mine) : k === "castle" ? csHero(st, mine) : k === "sand" ? sdHero(st, mine) : k === "star" ? smHero(st, mine) : k === "puzzle" ? puHero(st, mine) : k === "fish" ? fiHero(st, mine) : k === "squishy" ? sqHero(st, mine) : SPK[k] ? spHero(st, mine) : k === "ghost" ? ghHero(st, mine) : k === "whack" ? whHero(st, mine) : k === "claw" ? clHero(st, mine) : k === "dig" ? tdHero(st, mine) : k === "bot" ? btHero(st, mine) : duckHero(st, mine)) + "</div></div><i class=\"fxvig\"></i>" + prizeHTML(st, mine, k) + "</div>"; }
}
/* ---------- 🎬 the shots ---------- */
const speed = n => '<div class="fxspeed">' + Array.from({ length: n }, (_, i) => '<i style="top:' + ((i * 37) % 96 + 2) + "%;animation-delay:-" + ((i * 0.13) % 0.6).toFixed(2) + "s;width:" + (12 + (i * 7) % 22) + 'vw"></i>').join("") + "</div>";
const l3 = (t, sub) => '<div class="fxl3"><b>' + t + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + "</div>";
const rays = cl => '<i class="fxrays ' + (cl || "") + '"></i>';
const duckImgs = () => art("dd-duck-run", "assets/bracket/host.webp", "run") + art("dd-duck-slip", "assets/bracket/host.webp", "slip");
function duckTrack(cl) { return '<div class="fxdsky"></div><div class="fxhills ' + (cl || "") + '"></div><div class="fxhills near ' + (cl || "") + '"></div><div class="fxgrass"></div><div class="fxlane2 ' + (cl || "") + '"><i class="fxdash"></i></div>'; }
function duckShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), won = !!mine.won, me = '<img src="' + ri + '" alt="">';
  return [
    // 1. tracking shot: the camera runs alongside them
    ['<div class="cam push">' + duckTrack("pan") + speed(14) + '<div class="act a-me run">' + me + '</div><div class="act a-duck run' + (won ? "" : " ahead") + '">' + duckImgs() + "</div></div>" + l3("FINAL STRETCH", won ? "Neck and neck!" : "The duck is right there!"), 2300],
    // 2. close-up on the duck
    won ? ['<div class="cam zoomduck">' + duckTrack("pan slow") + '<span class="peel2">' + art("dd-peel", "assets/battle/st-stun.webp") + '</span><div class="act a-duck2 slipping">' + duckImgs() + '</div><b class="fxsay">QUACK?!</b></div>' + l3("BANANA PEEL!", "Every ring you closed dropped one"), 1900]
        : ['<div class="cam">' + duckTrack("pan fast") + speed(22) + '<div class="act a-duckfly">' + duckImgs() + '</div><b class="fxsay">ZOOM!</b></div>' + l3("THE DUCK PULLS AHEAD!", ""), 1500],
    // 3. the finish line in slow motion
    ['<div class="cam finishcam">' + duckTrack("") + '<div class="fxtape"><i class="p1"></i><i class="p2"></i><i class="rib l"></i><i class="rib r"></i></div>' + art("dd-finish", "assets/battle/win-banner.webp", "fxbanner2") +
      (won ? "" : '<div class="act a-duckdone">' + duckImgs() + "</div>") + '<div class="act a-mefin">' + me + '</div><i class="fxflash"></i></div>' + l3(won ? "PHOTO FINISH…" : "HERE THEY COME…", ""), 2100],
    // 4. hero shot
    [duckHero(st, mine), 2600, true]
  ];
}
function duckHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), won = !!mine.won;
  return '<div class="cam fxhero shake">' + duckTrack("") + rays() + '<div class="act a-hero"><img src="' + ri + '" alt=""></div>' +
    '<div class="act a-duckend' + (won ? " dizzy" : " wave") + '">' + duckImgs() + (won ? '<span class="fxdizzy">★ ★ ★</span>' : "") + "</div>" +
    '<div class="fxstamp">' + (won ? "YOU BEAT<br>THE DUCK!" : "FINISHED!") + "</div></div>";
}
function nebShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), won = !!mine.won, nb = mine.nb || nebOf(st), nm = esc(String(nbName(st, nb)).toUpperCase());
  const nebI = nb ? '<img class="n0" src="' + nebImg(nb) + '" alt=""><img class="n1" src="' + nebHappy(nb) + '" alt="">' : "";
  const warp = '<div class="fxwarp">' + Array.from({ length: 34 }, (_, i) => '<i style="--a:' + (i * 137.5 % 360).toFixed(1) + "deg;animation-delay:-" + ((i * 0.09) % 0.9).toFixed(2) + 's"></i>').join("") + "</div>";
  return [
    // 1. warp flight toward the moon
    ['<div class="cam push"><div class="fxdeep"></div>' + warp + '<div class="act a-mefly"><i class="trail"></i><img src="' + ri + '" alt=""></div>' + (nb ? '<div class="act a-nebfly"><i class="trail"></i>' + nebI + "</div>" : "") + "</div>" + l3("FINAL APPROACH", "The landing pad is in sight!"), 2300],
    // 2. close-up on the Nebble
    won ? ['<div class="cam"><div class="fxdeep"></div>' + warp + '<div class="act a-nebclose munch">' + nebI + "</div>" + art("nr-snack", "assets/battle/st-stun.webp", "snack2") + '<b class="fxsay">NOM NOM!</b></div>' + l3("SPACE SNACK!", nm + " stopped to munch"), 1900]
        : ['<div class="cam"><div class="fxdeep"></div>' + warp + '<div class="act a-nebzoom">' + nebI + '</div><b class="fxsay">WHOOSH!</b></div>' + l3(nm + " PULLS AHEAD!", ""), 1500],
    // 3. the landing, slow motion
    ['<div class="cam landcam"><div class="fxmoon"></div><div class="fxpad2">' + art("nr-pad", "assets/battle/win-banner.webp") + '<i class="fxbeam2"></i><i class="fxring"></i></div>' +
      (won || !nb ? "" : '<div class="act a-nebpad">' + nebI + "</div>") + '<div class="act a-meland"><img src="' + ri + '" alt=""></div><i class="fxflash"></i></div>' + l3("TOUCHDOWN IN 3… 2… 1…", ""), 2300],
    // 4. hero shot
    [nebHero(st, mine), 2800, true]
  ];
}
/* 🫧 Bubble's Baby Swim: the ready scene, the shots, the hero shot (underwater) */
const reefBg = cl => '<div class="fxreef ' + (cl || "") + '"></div><div class="fxrise">' + Array.from({ length: 16 }, (_, i) => '<i style="left:' + ((i * 37) % 96 + 2) + "%;animation-delay:-" + ((i * 0.41) % 4).toFixed(2) + "s;width:" + (8 + (i * 5) % 18) + "px;height:" + (8 + (i * 5) % 18) + 'px"></i>').join("") + "</div>";
function babyScene(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), b = babyOf(st);
  return '<div class="dcfx dcfx-baby s-ready">' + reefBg() + '<div class="act a-bbclam">' + art("bb-clam", "assets/battle/win-banner.webp") + "</div>" +
    '<div class="act a-bbme"><img src="' + ri + '" alt=""></div><div class="act a-bbbaby">' + babyImg(b) + "</div>" +
    '<div class="fxpanel"><span class="fxsign">' + art("bb-title", "assets/keep/wood-sign.webp") + "<b>Baby Swim!</b></span><h1>The golden clam is in sight!</h1><p>120 XP and all 3 rings. Swim for it!</p>" +
    '<button class="fxgo" data-dcf="go"><span>\u{1FAE7} SWIM TO THE CLAM!</span></button></div></div>';
}
function babyShots(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), won = !!mine.won, b = babyOf(st), nm = esc(b.name.toUpperCase()), me = '<img src="' + ri + '" alt="">';
  return [
    ['<div class="cam push">' + reefBg("pan") + '<div class="act a-bbswim1">' + me + '</div><div class="act a-bbswim2">' + babyImg(b) + "</div></div>" + l3("FINAL STRETCH", "Through the coral reef!"), 2300],
    won ? ['<div class="cam">' + reefBg("pan slow") + '<div class="act a-bbcaught">' + babyImg(b, true) + art("bb-bubble", "assets/battle/st-stun.webp", "bbwrap") + '</div><b class="fxsay">BLUB?!</b></div>' + l3("BUBBLE TROUBLE!", "Every ring you closed sent a bubble"), 1900]
        : ['<div class="cam">' + reefBg("pan fast") + '<div class="act a-bbdart">' + babyImg(b) + '</div><b class="fxsay">SWOOSH!</b></div>' + l3(nm + " SPEEDS AHEAD!", ""), 1500],
    ['<div class="cam finishcam">' + reefBg("") + '<div class="act a-bbclam big">' + art("bb-clam", "assets/battle/win-banner.webp", "c0") + art("bb-clam-open", "assets/battle/win-banner.webp", "c1") + "</div>" +
      (won ? "" : '<div class="act a-bbbabyfin">' + babyImg(b, true) + "</div>") + '<div class="act a-bbtouch">' + me + '</div><i class="fxflash"></i></div>' + l3("REACH FOR THE CLAM…", ""), 2100],
    [babyHero(st, mine), 2700, true]
  ];
}
function babyHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), won = !!mine.won, b = babyOf(st), nm = esc(b.name.toUpperCase());
  return '<div class="cam fxhero shake">' + reefBg("") + rays("aqua") + '<div class="act a-bbclamhero">' + art("bb-clam-open", "assets/battle/win-banner.webp") + "</div>" +
    '<div class="fxpearls">' + Array.from({ length: 10 }, (_, i) => '<i style="--x:' + ((i - 4.5) * 9) + "vw;--d:" + (i * 60) + 'ms"></i>').join("") + "</div>" +
    '<div class="act a-bbhero"><img src="' + ri + '" alt=""></div><div class="act a-bbbabyhero' + (won ? " sad" : "") + '">' + babyImg(b, !won) + "</div>" +
    '<div class="fxstamp">' + (won ? "YOU BEAT<br>" + nm + "!" : "YOU MADE IT!") + "</div></div>";
}
function nebHero(st, mine) {
  const ri = esc(racerImg(st) || "assets/bracket/host.webp"), won = !!mine.won, nb = mine.nb || nebOf(st), nm = esc(String(nbName(st, nb)).toUpperCase());
  return '<div class="cam fxhero shake"><div class="fxmoon"></div>' + rays("purple") + '<div class="fxpad2">' + art("nr-pad", "assets/battle/win-banner.webp") + '<i class="fxbeam2 on"></i></div>' +
    '<div class="act a-herop"><img src="' + ri + '" alt=""></div>' +
    (nb ? '<div class="act a-nebhero' + (won ? " crowned" : "") + '"><img class="n1" src="' + nebHappy(nb) + '" alt="">' + (won ? '<img class="crown2" src="' + NEB_CROWN + '" alt="">' : "") + "</div>" : "") +
    '<div class="fxstamp">' + (won ? "YOU BEAT<br>" + nm + "!" : "TOUCHDOWN!") + "</div></div>";
}
function fxBurst(k) {
  const L = document.createElement("div"); L.className = "dcboom" + (DX[k] ? " stars" : k === "neb" ? " stars" : k === "baby" ? " bubbles" : k === "ice" ? " sprinkly" : k === "vol" ? " embers" : k === "snow" ? " snowy" : k === "garden" ? " petals" : k === "balloon" ? " stars" : k === "mountain" ? " snowy" : k === "bean" ? " petals" : k === "rocket" ? " stars" : k === "pizza" ? " sprinkly" : k === "dragon" ? " embers" : k === "potion" ? " stars" : k === "cookie" ? " sprinkly" : k === "castle" ? " stars" : k === "sand" ? " sprinkly" : k === "star" ? " stars" : k === "puzzle" ? " sprinkly" : k === "fish" ? " bubbles" : k === "squishy" ? " sprinkly" : SPK[k] ? " stars" : k === "ghost" ? " stars" : k === "whack" ? " stars" : k === "claw" ? " stars" : k === "dig" ? " sprinkly" : k === "bot" ? " stars" : "");
  L.innerHTML = Array.from({ length: 44 }, (_, i) => '<i style="left:' + ((i * 29) % 100) + "%;animation-delay:" + ((i * 53) % 700) + "ms;" + (k === "neb" ? "color:" : "background:") + ["#FFD34D", "#FF7AD9", "#7AE7FF", "#8BF08B", "#C69CFF"][i % 5] + '">' + (k === "neb" ? "★" : "") + "</i>").join("");
  document.body.appendChild(L); setTimeout(() => L.remove(), 3200);
}
function fxClick(ev) {
  const b = ev.target.closest("[data-dcf]"); if (!b || !C) return; const a = b.dataset.dcf;
  if (a === "go" && fxStage === "ready") return fxDraw("play");
  if (a === "skip" && fxStage === "play") return fxDraw("prize");
  if (a === "done") {
    const st = C.st; if (st.dc) { st.dc = Object.assign({}, st.dc, { cel: 1 }); if (C.patch && !C.preview) C.patch({ dc: st.dc }); }
    fxClear(); fxStage = ""; fx.innerHTML = ""; sig = ""; dcSync(C); if (C.rerender) C.rerender();   // now Planet JP's launch can open
  }
}
const nbName = (st, nb) => (nb && ((ownedOf(st)[nb] || {}).n || (NEB[nb] || {}).name)) || "your Nebble";
function prizeHTML(st, mine, k) {
  const c = CHALLENGES[k], pearls = mine.cur === "pearls", nb = mine.nb || "", nm = esc(nbName(st, nb));
  const chip = (img, b, sm, cl) => ({ img, b, sm, cl });   // 🎁 Dec 3: the rewards fly out of a themed chest (chest.js)
  const chips = [chip(pearls ? "assets/kingdom/pearl.webp" : "assets/planet/stardust.webp", "+" + (mine.n || (mine.won ? c.win : c.fin)), pearls ? "Pearls" : "Stardust")];
  if (mine.won && k === "duck") chips.push(chip(WEAR.duck.img, "Racing Headband", "Your companion wears it tomorrow!", "wear"));
  if (k === "vol") chips.push(chip(WEAR.vol.img, "Volcano Explorer Hat", "Your companion wears it tomorrow!", "wear"));
  if (k === "dragon") chips.push(chip(WEAR.dragon.img, "Dragon Horns Headband", "Your companion wears it tomorrow!", "wear"));
  if (k === "potion") chips.push(chip(WEAR.potion.img, "Wizard Hat", "Your companion wears it tomorrow!", "wear"));
  if (k === "castle") chips.push(chip(WEAR.castle.img, "Little Crown", "Your companion wears it tomorrow!", "wear"));
  if (k === "claw") chips.push(chip(WEAR.claw.img, "Arcade Cap", "Your companion wears it tomorrow!", "wear"));
  if (k === "puzzle") chips.push(chip(WEAR.puzzle.img, "Puzzle Piece Headband", "Your companion wears it tomorrow!", "wear"));
  if (k === "squishy") chips.push(chip("assets/squishy/secret.webp", "Secret squishy!", "The golden glitter dumpling" + (mine.sq && mine.sq.r ? " · " + mine.sq.r + " rare today" : "")));
  if (SPK[k]) chips.push(chip(WEAR[k].img, "Champion Medal Headband", "Your companion wears it tomorrow!", "wear"));
  if (k === "squishy") chips.push(chip(WEAR.squishy.img, "Glitter Squishy Ears", "Your companion wears it tomorrow!", "wear"));
  if (k === "fish") chips.push(chip(WEAR.fish.img, "Bucket Fishing Hat", "Your companion wears it tomorrow!", "wear"));
  if (k === "ghost") chips.push(chip(WEAR.ghost.img, "Ghost Hunter Cap", "Your companion wears it tomorrow!", "wear"));
  if (k === "whack") { if (mine.wh && mine.wh.b) chips.push(chip("assets/whack/bop.webp", mine.wh.b + " bops", "Your best score today!")); chips.push(chip(WEAR.whack.img, "Carnival Champ Cap", "Your companion wears it tomorrow!", "wear")); }
  if (k === "star") chips.push(chip(WEAR.star.img, "Starry Nightcap", "Your companion wears it tomorrow!", "wear"));
  if (k === "sand") chips.push(chip(WEAR.sand.img, "Sun Visor", "Your companion wears it tomorrow!", "wear"));
  if (k === "cookie") chips.push(chip(WEAR.cookie.img, "Baker’s Bandana", "Your companion wears it tomorrow!", "wear"));
  if (k === "dig") chips.push(chip(WEAR.dig.img, "Pirate Hat", "Your companion wears it tomorrow!", "wear"));
  if (k === "pizza") chips.push(chip(WEAR.pizza.img, "Chef Hat", "Your companion wears it tomorrow!", "wear"));
  if (k === "bot") chips.push(chip(WEAR.bot.img, "Robot Antenna Headband", "Your companion wears it tomorrow!", "wear"));
  if (k === "rocket") chips.push(chip(WEAR.rocket.img, "Rocket Cone Hat", "Your companion wears it tomorrow!", "wear"));
  if (k === "bean") chips.push(chip(WEAR.bean.img, "Leafy Sprout Cap", "Your companion wears it tomorrow!", "wear"));
  if (k === "mountain") chips.push(chip(WEAR.mountain.img, "Explorer Beanie", "Your companion wears it tomorrow!", "wear"));
  if (k === "balloon") chips.push(chip(WEAR.balloon.img, "Aviator Cap", "Your companion wears it tomorrow!", "wear"));
  if (k === "garden") chips.push(chip(WEAR.garden.img, "Flower Crown", "Your companion wears it tomorrow!", "wear"));
  if (k === "snow") chips.push(chip(WEAR.snow.img, "Snowflake Beanie", "Your companion wears it tomorrow!", "wear"));
  if (k === "ice") { if (mine.sc > ICE_NEED) chips.push(chip("assets/icecream/s-cottoncandy.webp", "+" + (mine.sc - ICE_NEED) * 5 + " bonus", (mine.sc - ICE_NEED) + " extra scoop" + (mine.sc - ICE_NEED === 1 ? "" : "s") + "!", "room"));
    chips.push(chip(WEAR.ice.img, "Sprinkle Scoop Hat", "Your companion wears it tomorrow!", "wear")); }
  if (mine.won && k === "baby") chips.push(chip(WEAR.baby.img, "Swim Goggles", "Your companion wears them tomorrow!", "wear"));
  if (mine.won && k === "neb") chips.push(chip(NEB_CROWN, "Star Racer Crown", nm + " wears it tomorrow and follows you all day!", "wear"));
  if (mine.won && mine.first) chips.push(chip("assets/room/" + c.room + ".webp", c.roomName, "New for My Room (shelf spot)!", "room"));
  const bn = esc(babyOf(st).name);
  const t = DX[k] ? DX[k].fin.stamp : SPK[k] ? SP_STAMP[k] : k === "squishy" ? "SUPER SQUISHY!" : k === "fish" ? "WHAT A CATCH!" : k === "ghost" ? "GHOST PARTY!" : k === "whack" ? "CARNIVAL CHAMP!" : k === "claw" ? "JACKPOT!" : k === "puzzle" ? "PUZZLE MASTER!" : k === "star" ? "STAR-TASTIC!" : k === "sand" ? "SAND-TASTIC!" : k === "castle" ? "LONG LIVE THE CASTLE!" : k === "cookie" ? "FRESH COOKIE!" : k === "dig" ? "TREASURE!" : k === "dragon" ? "IT HATCHED!" : k === "potion" ? "PURE MAGIC!" : k === "pizza" ? "PIZZA PARTY!" : k === "bot" ? "BEEP BOOP!" : k === "rocket" ? "TO THE STARS!" : k === "bean" ? "ABOVE THE CLOUDS!" : k === "mountain" ? "TOP OF THE WORLD!" : k === "balloon" ? "SKY HIGH!" : k === "garden" ? "IN FULL BLOOM!" : k === "snow" ? "SNOW-TASTIC!" : k === "vol" ? "KA-BOOM!" : k === "ice" ? "SUPER SCOOPER!" : k === "neb" ? (mine.won ? "YOU BEAT " + nm.toUpperCase() + "!" : "YOU LANDED!") : k === "baby" ? (mine.won ? "YOU BEAT " + bn.toUpperCase() + "!" : "YOU MADE IT!") : (mine.won ? "YOU BEAT THE DUCK!" : "YOU FINISHED!");
  const sub = SPK[k] ? SP_H1[k] + " 120 XP, all 3 rings and today’s special goal!" : k === "squishy" ? "4 mystery boxes, 3 golden boxes and the SECRET golden glitter dumpling. What a collection!" : k === "fish" ? "120 XP of line and 3 fish from your rings. You caught the GOLDEN FISH!" : k === "ghost" ? "120 XP of lantern light and 3 friendly ghosts caught. Now they’re having a party!" : k === "whack" ? "120 XP and all 3 rings of bopping. You beat Whack-a-Boss!" : k === "claw" ? "120 XP of tokens and all 3 sure-win rings. You won the GOLDEN capsule!" : k === "puzzle" ? "6 pieces from your XP and 3 golden pieces from your rings. The secret picture is finished!" : k === "star" ? "120 XP of starlight and all 3 shooting stars. Your constellation is glowing!" : k === "sand" ? "120 XP of sand and all 3 rings. Moat, flag and a crab friend!" : k === "castle" ? "120 XP of stones and all 3 parts built. Your castle is finished!" : k === "cookie" ? "120 XP of oven heat and all 3 steps. One warm, frosted cookie!" : k === "dig" ? "Every square dug and all 3 X’s. You found the buried treasure!" : k === "dragon" ? "120 XP of warmth and all 3 cracks. Meet your baby dragon!" : k === "potion" ? "120 XP of heat and all 3 ingredients. Your potion is ready!" : k === "pizza" ? "120 XP and all 3 rings. Your pizza is hot and ready!" : k === "bot" ? "120 XP of charge and all 3 parts built. Your robot is ALIVE!" : k === "rocket" ? "120 XP of fuel and all 3 parts built. BLAST OFF!" : k === "bean" ? "120 XP and all 3 leaves. You reached the castle in the clouds!" : k === "mountain" ? "120 XP and all 3 base camps. You planted your flag on the summit!" : k === "balloon" ? "120 XP and all 3 sandbags dropped. Your balloon took off!" : k === "garden" ? "120 XP and all 3 rings. All 3 flowers bloomed!" : k === "snow" ? "3 snowballs and all 3 rings. Your snowman is done!" : k === "vol" ? "120 XP and all 3 fire gems. Your volcano ERUPTED!" : k === "ice" ? (mine.sc || ICE_NEED) + " scoops and all 3 toppings. What a tower!" : mine.won ? "120 XP and all 3 rings, and you got there first!" : k === "neb" ? nm + " got to the pad first this time. Race again soon!" : k === "baby" ? bn + " got to the clam first this time. Race again soon!" : "The duck got there first this time. Beat him next time!";
  return '<div class="fxpanel fxprize fxchest">' + chestHTML({ theme: k, tag: c.name.toUpperCase(), title: t, sub, items: chips, button: '<button class="fxgo" data-dcf="done"><span>\u{1F381} Collect my prize!</span></button>' }) + "</div>";
}
function duckScene(st, mine, stage) {
  const ri = racerImg(st), won = !!mine.won;
  return '<div class="dcfx dcfx-duck s-' + stage + (won ? " won" : " lost") + '"><div class="fxsky"><i class="fxcloud c1"></i><i class="fxcloud c2"></i><i class="fxcloud c3"></i></div>' +
    '<div class="fxground"><div class="fxlane"></div><div class="fxline"></div></div>' + art("dd-finish", "assets/battle/win-banner.webp", "fxbanner") +
    (won ? '<span class="fxpeel">' + art("dd-peel", "assets/battle/st-stun.webp") + "</span>" : "") +
    '<div class="fxracer fxme"><img src="' + esc(ri || "assets/bracket/host.webp") + '" alt=""></div>' +
    '<div class="fxracer fxduck">' + art("dd-duck-run", "assets/bracket/host.webp", "run") + art("dd-duck-slip", "assets/bracket/host.webp", "slip") + "</div>" +
    (stage === "play" ? '<div class="fxword">FINISH!</div><button class="fxskip" data-dcf="skip">Skip ⏭</button>' : "") +
    (stage === "ready" ? '<div class="fxpanel"><span class="fxtag">DUCK DASH</span><h1>The finish line is in sight!</h1><p>120 XP and all 3 rings. Time for the final sprint!</p><button class="fxgo" data-dcf="go"><span>\u{1F3C1} SPRINT TO THE FINISH!</span></button></div>' : "") +
    (stage === "prize" ? prizeHTML(st, mine, "duck") : "") + "</div>";
}
function nebScene(st, mine, stage) {
  const ri = racerImg(st), won = !!mine.won, nb = mine.nb || nebOf(st);
  return '<div class="dcfx dcfx-neb s-' + stage + (won ? " won" : " lost") + '"><div class="fxspace"></div><div class="fxstarfield"></div><div class="fxstarfield far"></div>' +
    '<div class="fxpadwrap">' + art("nr-pad", "assets/battle/win-banner.webp", "fxpad") + '<i class="fxbeam"></i></div>' +
    '<div class="fxracer fxme"><img src="' + esc(ri || "assets/bracket/host.webp") + '" alt=""></div>' +
    (nb ? '<div class="fxracer fxneb"><img class="n0" src="' + nebImg(nb) + '" alt=""><img class="n1" src="' + nebHappy(nb) + '" alt="">' + (won ? art("nr-snack", "assets/battle/st-stun.webp", "fxsnack") + '<img class="fxcrown" src="' + NEB_CROWN + '" alt="">' : "") + "</div>" : "") +
    (stage === "play" ? '<div class="fxword">' + (won ? "TOUCHDOWN!" : "LANDED!") + '</div><button class="fxskip" data-dcf="skip">Skip ⏭</button>' : "") +
    (stage === "ready" ? '<div class="fxpanel"><span class="fxsign">' + art("nr-title", "assets/keep/wood-sign.webp") + "<b>Nebble Race!</b></span><h1>The landing pad is in sight!</h1><p>120 XP and all 3 rings. Bring it in for a landing!</p>" +
      '<button class="fxgo" data-dcf="go"><span>\u{1F680} TAP TO LAND!</span></button></div>' : "") +
    (stage === "prize" ? prizeHTML(st, mine, "neb") : "") + "</div>";
}

/* ---------- 📺 the Morning mode step (projector) ---------- */
/* 🎬 Dec 3 (Ms. Ariana): the announcement plays like a short movie first (about 8 seconds: two shots + the title slam), then the
   rules board settles in. All CSS timing, so it plays once each time the step (or "Announce it now") opens on the big screen. */
export function dcScreen(cls, kids) {
  if (DC_ON() && dcPickMode(cls)) return pickScreen(cls, kids);
  let html = dcBoard(cls, kids); if (!html) return ""; if (DX[dcToday(cls)]) return html;
  // 💎 Dec 10 (Ms. Ariana): every board says what they earn (Stardust, or Pearls on Fridays). A few boards were missing that line.
  if (!/(Finish|Win): <b>\+/.test(html)) { const c0 = CHALLENGES[dcToday(cls)], fr = isFri(azToday()); if (c0) html = html.replace("</ul>", "<li>Finish: <b>+" + c0.win + (fr ? " Pearls" : " Stardust") + "</b></li></ul>"); }
  const k = dcToday(cls), i = html.indexOf(">") + 1;
  return html.slice(0, i).replace("dcscreen", "dcscreen dcintro") + dcIntro(k) + html.slice(i);
}
function dcIntro(k) {
  const im = (src, cl, st) => '<img class="' + cl + '" src="' + src + '" alt=""' + (st ? ' style="' + st + '"' : "") + ">";
  const cap = (t, sub) => '<div class="dcicap"><b>' + t + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + "</div>";
  const lines = '<div class="dcispeed">' + Array.from({ length: 12 }, (_, i) => '<i style="top:' + ((i * 37) % 92 + 4) + "%;animation-delay:-" + (i * 0.11).toFixed(2) + 's"></i>').join("") + "</div>";
  const stars = '<div class="dciwarp">' + Array.from({ length: 30 }, (_, i) => '<i style="--a:' + (i * 137.5 % 360).toFixed(1) + "deg;animation-delay:-" + ((i * 0.07) % 0.9).toFixed(2) + 's"></i>').join("") + "</div>";
  const T = { duck: ["dd-title", "DUCK DASH"], neb: ["nr-title", "NEBBLE RACE"], baby: ["bb-title", "BABY SWIM"], ice: ["../icecream/title", "ICE CREAM STACK"], vol: ["../volcano/title", "VOLCANO ERUPTION"], snow: ["../snowbuild/title", "SNOWMAN BUILD"], garden: ["../garden/title", "GARDEN GROW"], balloon: ["../balloon/title", "HOT AIR BALLOON"], mountain: ["../mountain/title", "MOUNTAIN CLIMB"], bean: ["../beanstalk/title", "BEANSTALK"], rocket: ["../rocket/title", "ROCKET LAUNCH"], pizza: ["../pizza/title", "PIZZA PARTY"], dragon: ["../dragon/title", "DRAGON EGG"], potion: ["../potion/title", "POTION LAB"], cookie: ["../cookie/title", "COOKIE BAKE"], castle: ["../castle/title", "CASTLE BUILD"], sand: ["../sand/title", "SANDCASTLE"], star: ["../star/title", "STAR MAP"], puzzle: ["../puzzle/title", "PUZZLE PICTURE"], squishy: ["../squishy/title", "SQUISHY BLIND BOX"], comeback: ["../special/t-comeback", "COMEBACK DAY"], balance: ["../special/t-balance", "BALANCE DAY"], lightup: ["../special/t-lightup", "CLASS LIGHT-UP"], champion: ["../special/t-champion", "CHAMPION"], fish: ["../fish/title", "FISHING TRIP"], ghost: ["../ghost/title", "GHOST CATCHER"], whack: ["../whack/title", "WHACK-A-BOSS"], claw: ["../claw/title", "CLAW MACHINE"], dig: ["../dig/title", "TREASURE DIG"], bot: ["../bot/title", "BUILD-A-BOT"] }[k] || ["dd-title", "CHALLENGE"];
  const S = {
    duck: ['<div class="dcibg" style="background-image:url(' + CA + 'dd-track.webp)"></div>' + lines + im(CA + "dd-duck-run.webp", "dcia run") + cap("A NEW RACER APPEARS…", "Can you beat our duck today?"),
      '<div class="dcibg" style="background-image:url(' + CA + 'dd-track.webp)"></div>' + im(CA + "dd-peel.webp", "dcia peel") + im(CA + "dd-duck-run.webp", "dcia slipr") + im(CA + "dd-duck-slip.webp", "dcia slip") + '<b class="dcisay">WHOA!</b>' + cap("WATCH OUT FOR BANANA PEELS!", "Every ring you close drops one")],
    neb: ['<div class="dcibg space"></div>' + stars + im(PA_NEB("sky"), "dcia flyin") + cap("OUT OF THE STARS…", "Race your very own Nebble!"),
      '<div class="dcibg space"></div>' + stars + im(CA + "nr-snack.webp", "dcia snackin") + im(PA_NEB("sky", 1), "dcia munch") + '<b class="dcisay">NOM NOM!</b>' + cap("SPACE SNACKS!", "Every ring you close makes it stop to munch")],
    baby: ['<div class="dcibg pan" style="background-image:url(' + CA + 'bb-track.webp)"></div>' + im("assets/axolotl/frame-1.webp", "dcia swim") + cap("DOWN IN THE REEF…", "Race your own baby axolotl!"),
      '<div class="dcibg" style="background-image:url(' + CA + 'bb-track.webp)"></div>' + im("assets/axolotl/frame-10.webp", "dcia bubbled") + im(CA + "bb-bubble.webp", "dcia bubble") + '<b class="dcisay">BLUB?!</b>' + cap("BUBBLE TROUBLE!", "Every ring you close floats it back")],
    ice: ['<div class="dcibg" style="background-image:url(assets/icecream/bg.webp)"></div><div class="dcistack">' + im("assets/icecream/cone.webp", "c") + im("assets/icecream/s-strawberry.webp", "s s1") + im("assets/icecream/s-mint.webp", "s s2") + im("assets/icecream/s-chocolate.webp", "s s3") + "</div>" + cap("SCOOP… SCOOP… SCOOP!", "Every 20 XP is a scoop, and YOU pick the flavor"),
      '<div class="dcibg" style="background-image:url(assets/icecream/bg.webp)"></div><div class="dcistack big">' + im("assets/icecream/s-chocolate.webp", "s top") + im("assets/icecream/t-caramel.webp", "sauce") + im("assets/icecream/t-cream.webp", "cream") + im("assets/icecream/p-cherry.webp", "cherry") + '</div><b class="dcisay">SPLAT!</b>' + cap("PICK YOUR TOPPINGS!", "Every ring you close adds one")],
    dragon: ['<div class="dcibg" style="background-image:url(assets/dragon/bg.webp)"></div><div class="dcidg">' + dragonView({ c: "red" }, 0.8, 2, { cls: "shake" }) + "</div>" + cap("A MYSTERY EGG…", "Your XP keeps it warm"),
      '<div class="dcibg" style="background-image:url(assets/dragon/bg.webp)"></div><div class="dcidg">' + dragonView({ c: "green" }, 1, 3, { hatched: 1, cls: "pophatch" }) + '</div><b class="dcisay">RAWR!</b>' + cap("CRACK IT OPEN!", "Every ring makes a crack. Then… IT HATCHES!")],
    potion: ['<div class="dcibg" style="background-image:url(assets/potion/bg.webp)"></div><div class="dcipt">' + potionView({ c: "purple" }, 0.6, 3, { cls: "dropall" }) + "</div>" + cap("ADD THE INGREDIENTS!", "Every ring drops one in"),
      '<div class="dcibg" style="background-image:url(assets/potion/bg.webp)"></div><div class="dcipt">' + potionView({ c: "pink" }, 1, 3, { done: 1 }) + '</div><b class="dcisay">WHOOSH!</b>' + cap("HEAT THE CAULDRON!", "Your XP is the fire. Then… MAGIC!")],
    claw: ['<div class="dcibg" style="background-image:url(assets/claw/bg.webp)"></div><div class="dcicl">' + clawView({ w: ["pink", "blue"] }, 3, 1, { cls: "grab" }) + "</div>" + cap("GRAB… GRAB… GRAB!", "Every 20 XP earns a token"),
      '<div class="dcibg" style="background-image:url(assets/claw/bg.webp)"></div><div class="dcicl">' + clawView({ w: ["pink", "blue", "green"] }, 6, 3, { done: 1 }) + '</div><b class="dcisay">JACKPOT!</b>' + cap("WIN THE GOLDEN CAPSULE!", "Every ring is a sure win")],
    comeback: spIntro("comeback", cap, im), balance: spIntro("balance", cap, im), lightup: spIntro("lightup", cap, im), champion: spIntro("champion", cap, im),
    squishy: ['<div class="dcibg" style="background-image:url(assets/squishy/bg.webp)"></div><div class="dcisq">' + squishyView("demo", "2026-12-09", { c: "pink", o: [0, 1, 4] }, [0, 1, 2, 4], { still: 1 }) + "</div>" + cap("WHAT’S IN THE BOX?", "Every 30 XP = a mystery box"),
      '<div class="dcibg" style="background-image:url(assets/squishy/bg.webp)"></div><div class="dcisq"><div class="sqbig"><img class="sqburst" src="assets/squishy/box-open.webp" alt=""><img class="sqsecret" src="assets/squishy/secret.webp" alt=""></div></div><b class="dcisay">SQUISH!</b>' + cap("THE SECRET SQUISHY!", "Rings = golden boxes")],
    fish: ['<div class="dcibg" style="background-image:url(assets/fish/bg.webp)"></div><div class="dcifi">' + fishView({ c: "worm" }, 0.5, 1, { cls: "tug" }) + "</div>" + cap("CAST YOUR LINE…", "XP casts it out, rings reel in fish"),
      '<div class="dcibg" style="background-image:url(assets/fish/bg.webp)"></div><div class="dcifi">' + fishView({ c: "shiny" }, 1, 3, { done: 1, splash: 1 }) + '</div><b class="dcisay">SPLASH!</b>' + cap("THE GOLDEN FISH!", "120 XP + all 3 rings")],
    ghost: ['<div class="dcibg" style="background-image:url(assets/ghost/bg.webp)"></div><div class="dcigh">' + ghostView(0.45, 1, {}) + "</div>" + cap("WHO’S HIDING IN HERE?", "XP makes your lantern brighter"),
      '<div class="dcibg" style="background-image:url(assets/ghost/bg.webp)"></div><div class="dcigh">' + ghostView(1, 3, { done: 1 }) + '</div><b class="dcisay">BOO-YAH!</b>' + cap("GHOST PARTY!", "Each ring catches a friendly ghost")],
    whack: ['<div class="dcibg" style="background-image:url(assets/whack/bg.webp)"></div><div class="dciwh">' + whackView({ cls: "peek" }) + "</div>" + cap("POP! POP! POP!", "Every 30 XP and every ring = 5 seconds"),
      '<div class="dcibg" style="background-image:url(assets/whack/bg.webp)"></div><div class="dciwh">' + whackView({ cls: "allup bopall" }) + '</div><b class="dcisay">BOP!</b>' + cap("BOP THE BOSSES!", "Beat your best score")],
    puzzle: ['<div class="dcibg" style="background-image:url(assets/puzzle/bg.webp)"></div><div class="dcipu">' + puzzleView(1, 5, 1, { cls: "placeall" }) + "</div>" + cap("PIECE… BY PIECE…", "Every 20 XP places a piece"),
      '<div class="dcibg" style="background-image:url(assets/puzzle/bg.webp)"></div><div class="dcipu">' + puzzleView(0, 6, 3, { done: 1 }) + '</div><b class="dcisay">TA-DA!</b>' + cap("WHAT’S THE SECRET PICTURE?", "Rings place the golden pieces!")],
    star: ['<div class="dcibg" style="background-image:url(assets/star/bg.webp)"></div><div class="dcism">' + starView({ c: "whale" }, 0.6, 1, { cls: "lightall" }) + "</div>" + cap("TWINKLE… TWINKLE…", "Every 10 XP lights a star"),
      '<div class="dcibg" style="background-image:url(assets/star/bg.webp)"></div><div class="dcism">' + starView({ c: "dragon" }, 1, 3, { done: 1 }) + '</div><b class="dcisay">WOW!</b>' + cap("MAP THE STARS!", "Rings send shooting stars. Then the whole picture GLOWS!")],
    sand: ['<div class="dcibg" style="background-image:url(assets/sand/bg.webp)"></div><div class="dcisd">' + sandView(3, 0, { cls: "buildall" }) + "</div>" + cap("PAT… PAT… STACK!", "Every 40 XP builds a layer"),
      '<div class="dcibg" style="background-image:url(assets/sand/bg.webp)"></div><div class="dcisd">' + sandView(3, 3, { done: 1 }) + '</div><b class="dcisay">TA-DA!</b>' + cap("BUILD A SANDCASTLE!", "Rings add a moat, a flag and a crab friend")],
    castle: ['<div class="dcibg" style="background-image:url(assets/castle/bg.webp)"></div><div class="dcics">' + castleView({ c: "purple" }, 2, 0.7, { cls: "buildall" }) + "</div>" + cap("WALLS… TOWERS… ROOFS!", "Every ring builds a part"),
      '<div class="dcibg night" style="background-image:url(assets/castle/bg.webp)"></div><div class="dcics">' + castleView({ c: "pink" }, 3, 1, { done: 1 }) + '</div><b class="dcisay">BOOM!</b>' + cap("GATHER YOUR STONES!", "Your XP brings the stones. Then… FIREWORKS!")],
    cookie: ['<div class="dcibg" style="background-image:url(assets/cookie/bg.webp)"></div><div class="dcicb">' + cookieView({ c: "pink" }, 2, { pop: 1 }) + "</div>" + cap("DOUGH… CHIPS… BAKE!", "Every ring adds a step"),
      '<div class="dcibg" style="background-image:url(assets/cookie/bg.webp)"></div><div class="dcicb">' + cookieView({ c: "blue" }, 3, { frost: 1, bite: 1, cls: "drizzle" }) + '</div><b class="dcisay">CHOMP!</b>' + cap("HEAT UP THE OVEN!", "Your XP is the heat. Then… FROSTING!")],
    dig: ['<div class="dcibg" style="background-image:url(assets/dig/bg.webp)"></div><div class="dcitd">' + tdView({ X: [2, 9, 13], dug: [0, 5, 6, 9, 11], xd: [9], nd: [0, 5, 6, 11], digs: 0, xdigs: 0 }, "intro", "d", { still: 1 }) + "</div>" + cap("DIG UP THE BEACH!", "Your XP earns digs: tap a sand pile"),
      '<div class="dcibg" style="background-image:url(assets/dig/bg.webp)"></div>' + im("assets/dig/treasure.webp", "dcia tdpop") + '<b class="dcisay">TREASURE!</b>' + cap("X MARKS THE SPOT!", "Every ring digs an X. The last one… TREASURE!")],
    pizza: ['<div class="dcibg" style="background-image:url(assets/pizza/bg.webp)"></div><div class="dcipz">' + pizzaView({ t: "pep" }, 3, { cls: "build" }) + "</div>" + cap("SAUCE… CHEESE… TOPPINGS!", "Every ring adds a layer"),
      '<div class="dcibg" style="background-image:url(assets/pizza/bg.webp)"></div><div class="dcipz out">' + pizzaView({ t: "pep" }, 3, { baked: 1, sliced: 1, cls: "slicing" }) + '</div><b class="dcisay">YUM!</b>' + cap("HEAT UP THE OVEN!", "Your XP heats the oven. Then… BAKE!")],
    bot: ['<div class="dcibg" style="background-image:url(assets/bot/bg.webp)"></div><div class="dcibt">' + botView({ c: "teal" }, 3, { fitH: VH(0.6), fitW: 600, cls: "stack" }) + "</div>" + cap("BUILD YOUR ROBOT!", "Every ring builds a part"),
      '<div class="dcibg" style="background-image:url(assets/bot/bg.webp)"></div><div class="dcibt">' + botView({ c: "purple" }, 3, { fitH: VH(0.6), fitW: 600, on: 1, spark: 1, cls: "dance" }) + '</div><b class="dcisay">BEEP BOOP!</b>' + cap("CHARGE ITS BATTERY!", "Your XP is the power. Then… IT’S ALIVE!")],
    rocket: ['<div class="dcibg" style="background-image:url(assets/rocket/bg.webp)"></div><div class="dcirk">' + [1, 2, 3].map(n => rocketView({ c: "blue" }, n, { fitH: VH(0.62), fitW: 600, cls: "b" + n })).join("") + "</div>" + cap("BUILD YOUR ROCKET!", "Every ring builds a part"),
      '<div class="dcibg" style="background-image:url(assets/rocket/bg.webp)"></div><div class="dcirk go">' + rocketView({ c: "red" }, 3, { fitH: VH(0.62), fitW: 600, flame: 1 }) + '</div><b class="dcisay">3… 2… 1…</b>' + cap("FILL IT WITH FUEL!", "Your XP is the fuel. Then… BLAST OFF!")],
    bean: ['<div class="dcibg" style="background-image:url(assets/beanstalk/bg.webp)"></div><div class="dcibs">' + bsView({ c: "gold" }, 1, 0, { cls: "growing" }) + "</div>" + cap("ONE MAGIC BEAN…", "Your XP grows it up into the sky"),
      '<div class="dcibg" style="background-image:url(assets/beanstalk/bg.webp)"></div><div class="dcibs">' + bsView({ c: "purple" }, 1, 3, { cls: "leafy" }) + '</div><b class="dcisay">SPROUT!</b>' + cap("SPROUT 3 BIG LEAVES!", "Every ring sprouts one. Then… THE CLOUD CASTLE!")],
    mountain: ['<div class="dcimc">' + mcScene3(0, false, "tiltup") + '</div>' + cap("A BIG MOUNTAIN…", "Your XP climbs the trail"),
      '<div class="dcimc">' + mcScene3(3, true, "camps") + '</div><b class="dcisay">BASE CAMP!</b>' + cap("SET UP 3 CAMPS!", "Every ring sets up a tent. Then… THE SUMMIT!")],
    balloon: ['<div class="dcibg up" style="background-image:url(assets/balloon/bg.webp)"></div><div class="dcihb">' + [20, 70, 120].map((x, i) => balloonView({ c: "redyellow" }, x, 0, { fitH: VH(0.75), fitW: 700, cls: "g" + i })).join("") + "</div>" + cap("FILL IT UP!", "Your XP fills your balloon with hot air"),
      '<div class="dcibg up" style="background-image:url(assets/balloon/bg.webp)"></div><div class="dcihb close">' + balloonView({ c: "rainbow" }, 120, 2, { fitH: VH(0.62), fitW: 700, drop: 2, flame: 1 }) + '</div><b class="dcisay">BYE BYE, SANDBAG!</b>' + cap("DROP THE SANDBAGS!", "Every ring drops one. Then… LIFT OFF!")],
    garden: ['<div class="dcibg" style="background-image:url(assets/garden/bg.webp)"></div><div class="dcigg">' + [25, 70, 120].map((x, i) => gardenView({}, x, { fitH: VH(0.72), fitW: 600, cls: "g" + i })).join("") + "</div>" + cap("PLANT IT… GROW IT!", "Your XP grows the stem, a leaf every 20 XP"),
      '<div class="dcibg" style="background-image:url(assets/garden/bg.webp)"></div><div class="dcigg close">' + gardenView({ c: ["pink", "yellow"] }, 120, { fitH: VH(0.9), fitW: 900, cls: "f2" }) + gardenView({ c: ["pink", "yellow", "purple"] }, 120, { fitH: VH(0.9), fitW: 900, cls: "f3", fly: 1 }) + '</div><b class="dcisay">BLOOM!</b>' + cap("PICK YOUR COLORS!", "Every ring blooms a flower")],
    snow: ['<div class="dcibg" style="background-image:url(assets/snowbuild/bg.webp)"></div>' + snowFlakes() + '<div class="dcisnow">' + snowView({}, 40, { fitH: VH(0.6), fitW: 600, cls: "b1" }) + snowView({}, 80, { fitH: VH(0.6), fitW: 600, cls: "b2" }) + snowView({}, 120, { fitH: VH(0.6), fitW: 600, cls: "b3" }) + "</div>" + cap("ROLL… ROLL… STACK!", "Your XP rolls 3 snowballs"),
      '<div class="dcibg" style="background-image:url(assets/snowbuild/bg.webp)"></div>' + snowFlakes() + '<div class="dcisnow close">' + snowView({ h: "tophat", s: "red", f: 1 }, 120, { fitH: VH(1.05), fitW: 900 }) + '</div><b class="dcisay">HELLO!</b>' + cap("DRESS IT UP!", "Every ring picks a hat, a scarf, then the face")],
    vol: ['<div class="dcibg" style="background-image:url(assets/volcano/bg.webp)"></div><div class="dcivol rumble">' + im("assets/volcano/volcano.webp", "v") + im("assets/volcano/smoke.webp", "puff p1") + im("assets/volcano/smoke.webp", "puff p2") + "</div>" + '<b class="dcisay">RUMBLE…</b>' + cap("THE ISLAND IS RUMBLING…", "Heat up your volcano with XP"),
      '<div class="dcibg" style="background-image:url(assets/volcano/bg.webp)"></div><div class="dcivol close">' + im("assets/volcano/volcano.webp", "v") + [30.2, 50.2, 70.2].map((x, i) => im("assets/volcano/gem.webp", "gem g" + i, "left:" + x + "%")).join("") + im("assets/volcano/burst.webp", "burst") + "</div>" + cap("SET THE FIRE GEMS!", "Every ring lights one. Then… ERUPT!")]
  }[k] || ["", ""];
  return '<div class="dcishot sh1">' + S[0] + '</div><div class="dcishot sh2">' + S[1] + "</div>" +
    '<div class="dcishot sh3"><i class="dcirays"></i><span class="dcislam"><img src="' + CA + T[0] + '.webp" alt=""><b' + (T[1].length > 11 ? ' class="long"' : "") + ">" + T[1] + '</b></span><em class="dcitoday">TODAY’S CHALLENGE</em><i class="dciflash"></i></div><i class="dcibars"></i>';
}
const VH = f => Math.round((typeof innerHeight !== "undefined" ? innerHeight : 800) * f);
const snowFlakes = () => '<div class="cisnow">' + Array.from({ length: 30 }, (_, i) => '<i style="left:' + ((i * 29.3) % 100).toFixed(1) + "%;animation-delay:-" + ((i * 0.37) % 3).toFixed(2) + "s;--s:" + (6 + (i * 7) % 10) + 'px"></i>').join("") + "</div>";
const PA_NEB = (k, happy) => "assets/pets/" + k + (happy ? "-happy" : "") + ".webp";
function dcBoard(cls, kids) {
  const k = dcToday(cls); if (!k) return ""; if (DX[k]) return dxBoard(k); const fri = isFri(azToday()), c = CHALLENGES[k], rw = c.build ? "<li>Finish: <b>+" + c.win + (fri ? " Pearls" : " Stardust") + "</b></li>" : "<li>Win: <b>+" + c.win + (fri ? " Pearls" : " Stardust") + "</b> · Finish: <b>+" + c.fin + (fri ? " Pearls" : " Stardust") + "</b></li>";
  if (k === "vol") return '<div class="mxscreen dcscreen dc-vol"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/volcano/title.webp" alt=""><b class="long">VOLCANO ERUPTION</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsvol">' + volView({ c: "orange" }, 0.6, 2, {}) + '</div><ul><li><b>Pick your lava color</b>, then heat up your volcano with your XP!</li><li>Every ring you close sets a <b>fire gem</b> in its base.</li>' +
    "<li>120 XP + all 3 gems = press the big <b>ERUPT</b> button!</li><li>Finish and tomorrow your companion wears the <b>Volcano Explorer Hat</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "dragon") return '<div class="mxscreen dcscreen dc-dragon"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/dragon/title.webp" alt=""><b>DRAGON EGG</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsdg">' + dragonView({ c: "red" }, 0.7, 2, {}) + '</div><ul><li><b>Pick your dragon egg</b>, then keep it warm with your XP!</li>' +
    "<li>Every ring you close makes a <b>crack</b>.</li><li>120 XP + all 3 cracks = it <b>HATCHES</b> into a baby dragon!</li><li>Finish and tomorrow your companion wears the <b>Dragon Horns Headband</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "claw") return '<div class="mxscreen dcscreen dc-claw"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/claw/title.webp" alt=""><b>CLAW MACHINE</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcscl">' + clawView({ w: ["pink", "teal"] }, 6, 3, { done: 1 }) + '</div><ul><li><b>Every 20 XP earns a token</b> (6 tokens). Tap <b>GRAB</b> and try to win a prize capsule!</li>' +
    "<li>Every ring you close is a <b>sure win</b>!</li><li>120 XP + all 3 rings and the <b>GOLDEN capsule</b> drops down for you.</li><li>Finish and tomorrow your companion wears the <b>Arcade Cap</b>!</li></ul></div></div></div>";
  if (SPK[k]) return spBoard(k, cls, kids, rw);
  if (k === "squishy") return '<div class="mxscreen dcscreen dc-squishy"><div class="dcsboard"><span class="dcsign"><img class="dcstitle" src="assets/squishy/title.webp" alt=""><b>SQUISHY BLIND BOX</b></span><h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcssq">' + squishyView("demo", "2026-12-09", { c: "lilac", o: [0, 1, 4] }, [0, 1, 4], { still: 1 }) + '</div><ul><li><b>Pick your box color</b> this morning!</li>' +
    "<li>Every <b>30 XP</b> earns a <b>mystery box</b>. Tap it to see which squishy pops out!</li><li>Every ring you close earns a <b>GOLDEN box</b>, with a better chance of a <b>rare</b> one!</li><li>120 XP + all 3 rings unlocks the <b>SECRET golden glitter dumpling</b>.</li></ul></div></div></div>";
  if (k === "fish") return '<div class="mxscreen dcscreen dc-fish"><div class="dcsboard"><span class="dcsign"><img class="dcstitle" src="assets/fish/title.webp" alt=""><b>FISHING TRIP</b></span><h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsfi">' + fishView({ c: "worm" }, 0.6, 2, {}) + '</div><ul><li><b>Pick your bait:</b> a wiggly worm, a bread ball or a shiny lure. It changes which fish bite!</li>' +
    "<li>Your XP casts the line out and fills the line meter.</li><li>Every ring you close <b>reels in a fish</b>!</li><li>120 XP + all 3 rings and you catch the shiny <b>GOLDEN FISH</b>.</li><li>Finish and tomorrow your companion wears the <b>Bucket Fishing Hat</b>!</li></ul></div></div></div>";
  if (k === "ghost") return '<div class="mxscreen dcscreen dc-ghost"><div class="dcsboard"><span class="dcsign"><img class="dcstitle" src="assets/ghost/title.webp" alt=""><b>GHOST CATCHER</b></span><h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsgh">' + ghostView(0.6, 1, {}) + '</div><ul><li>A cozy, friendly haunted house (not scary!).</li>' +
    "<li>Your XP charges your <b>lantern</b>: the brighter it shines, the more of the room you see.</li><li>Every ring you close catches a <b>friendly ghost</b> in a glowing jar!</li><li>120 XP + all 3 rings and the ghosts come out for a <b>GHOST PARTY</b>.</li><li>Finish and tomorrow your companion wears the <b>Ghost Hunter Cap</b>!</li></ul></div></div></div>";
  if (k === "whack") return '<div class="mxscreen dcscreen dc-whack"><div class="dcsboard"><span class="dcsign"><img class="dcstitle" src="assets/whack/title.webp" alt=""><b>WHACK-A-BOSS</b></span><h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcswh">' + whackView({ cls: "peek" }) + '</div><ul><li>The bosses our class has beaten are popping out of the holes!</li>' +
    "<li>Every <b>30 XP</b> and every <b>ring</b> earns <b>5 seconds</b> of play. Tap PLAY and BOP them with your squeaky hammer!</li><li>Your best score is saved.</li><li>120 XP + all 3 rings finishes the challenge.</li><li>Finish and tomorrow your companion wears the <b>Carnival Champ Cap</b>!</li></ul></div></div></div>";
  if (k === "puzzle") return '<div class="mxscreen dcscreen dc-puzzle"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/puzzle/title.webp" alt=""><b>PUZZLE PICTURE</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcspu">' + puzzleView(puPic(azToday()), 3, 1, {}) + '</div><ul><li><b>A SECRET picture</b> is hiding in today’s puzzle!</li>' +
    "<li>Every 20 XP places a piece (6 pieces).</li><li>Every ring you close places a <b>golden piece</b> (3 more)!</li><li>120 XP + all 3 rings finishes the picture and it comes to life.</li><li>Finish and tomorrow your companion wears the <b>Puzzle Piece Headband</b>!</li></ul></div></div></div>";
  if (k === "star") return '<div class="mxscreen dcscreen dc-star"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/star/title.webp" alt=""><b>STAR MAP</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcssm">' + starView({ c: "axolotl" }, 1, 3, { done: 1 }) + '</div><ul><li><b>Pick a constellation:</b> the duck, the whale, the axolotl or the dragon!</li>' +
    "<li>Every 10 XP lights up one of its stars.</li><li>Every ring you close sends a <b>shooting star</b>!</li><li>120 XP + all 3 rings and the whole constellation glows.</li><li>Finish and tomorrow your companion wears the <b>Starry Nightcap</b>!</li></ul></div></div></div>";
  if (k === "sand") return '<div class="mxscreen dcscreen dc-sand"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/sand/title.webp" alt=""><b>SANDCASTLE</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcssd">' + sandView(3, 3, {}) + '</div><ul><li><b>Build a sandcastle!</b> Every 40 XP builds a layer (3 layers).</li>' +
    "<li>Every ring you close adds a piece: a <b>moat</b>, a <b>flag</b>, then a <b>crab friend</b>!</li><li>120 XP + all 3 rings finishes your sandcastle.</li><li>Finish and tomorrow your companion wears the <b>Sun Visor</b>!</li></ul></div></div></div>";
  if (k === "castle") return '<div class="mxscreen dcscreen dc-castle"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/castle/title.webp" alt=""><b>CASTLE BUILD</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcscs">' + castleView({ c: "purple" }, 3, 1, {}) + '</div><ul><li><b>Pick your banner color</b>, then gather stones with your XP!</li>' +
    "<li>Every ring you close builds a part: the <b>walls and gate</b>, the <b>towers</b>, then the <b>roofs and flags</b>.</li><li>120 XP + all 3 = the gate opens and FIREWORKS!</li><li>Finish and tomorrow your companion wears the <b>Little Crown</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "cookie") return '<div class="mxscreen dcscreen dc-cookie"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/cookie/title.webp" alt=""><b>COOKIE BAKE</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcscb">' + cookieView({ c: "pink" }, 3, { frost: 1 }) + '</div><ul><li><b>Pick your frosting</b>, then heat the oven with your XP!</li>' +
    "<li>Every ring you close adds a step: the <b>dough</b>, the <b>chocolate chips</b>, then it <b>bakes</b>.</li><li>120 XP + all 3 = frosting and one BIG bite!</li><li>Finish and tomorrow your companion wears the <b>Baker’s Bandana</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "dig") return '<div class="mxscreen dcscreen dc-dig"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/dig/title.webp" alt=""><b>TREASURE DIG</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcstd">' + tdView({ X: [2, 9, 13], dug: [0, 5, 6, 9, 11], xd: [9], nd: [0, 5, 6, 11], digs: 0, xdigs: 0 }, "screen", "d", { still: 1 }) + '</div><ul><li><b>Dig up the beach!</b> Your XP earns digs: tap a sand pile to see what’s under it.</li>' +
    "<li>Seashells, gold coins and starfish are hiding in the sand.</li><li>Every ring you close lets you dig a red <b>X</b>.</li><li>120 XP + all 3 X’s = the <b>buried treasure</b>! Tomorrow your companion wears the <b>Pirate Hat</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "potion") return '<div class="mxscreen dcscreen dc-potion"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/potion/title.webp" alt=""><b>POTION LAB</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcspt">' + potionView({ c: "purple" }, 0.7, 2, {}) + '</div><ul><li><b>Pick your potion color</b>, then heat the cauldron with your XP!</li>' +
    "<li>Every ring you close adds an ingredient: a <b>glowing mushroom</b>, a <b>crystal</b>, then a <b>star flower</b>.</li><li>120 XP + all 3 = a magic swirl!</li><li>Finish and tomorrow your companion wears the <b>Wizard Hat</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "pizza") return '<div class="mxscreen dcscreen dc-pizza"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/pizza/title.webp" alt=""><b>PIZZA PARTY</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcspz">' + pizzaView({ t: "pep" }, 3, {}) + '</div><ul><li><b>Make your own pizza!</b> Your XP heats up the brick oven.</li>' +
    "<li>Every ring you close adds a layer: <b>sauce</b>, <b>cheese</b>, then the <b>topping YOU pick</b>.</li><li>120 XP + all 3 rings = into the oven it goes!</li><li>Finish and tomorrow your companion wears the <b>Chef Hat</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "bot") return '<div class="mxscreen dcscreen dc-bot"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/bot/title.webp" alt=""><b>BUILD-A-BOT</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsbt">' + botView({ c: "teal" }, 2, { fitH: 260, fitW: 160 }) + '</div><ul><li><b>Pick your robot’s color</b>, then charge its battery with your XP!</li>' +
    "<li>Every ring you close builds a part: the <b>legs</b>, the <b>body</b>, then the <b>head</b>.</li><li>120 XP + all 3 parts = it <b>POWERS ON</b> and dances!</li><li>Finish and tomorrow your companion wears the <b>Robot Antenna Headband</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "rocket") return '<div class="mxscreen dcscreen dc-rocket"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/rocket/title.webp" alt=""><b class="long">ROCKET LAUNCH</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsrk">' + rocketView({ c: "blue" }, 2, { fitH: 280, fitW: 160 }) + '</div><ul><li><b>Pick your rocket’s color</b>, then fill its fuel with your XP!</li>' +
    "<li>Every ring you close builds a part: the <b>engine</b>, the <b>body</b>, then the <b>nose cone</b>.</li><li>120 XP + all 3 parts = 3… 2… 1… <b>BLAST OFF!</b></li><li>Finish and tomorrow your companion wears the <b>Rocket Cone Hat</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "bean") return '<div class="mxscreen dcscreen dc-bean"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/beanstalk/title.webp" alt=""><b>BEANSTALK</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsbs">' + bsView({ c: "gold" }, 0.8, 2, {}) + '</div><ul><li><b>Pick your magic bean</b>, then grow a giant beanstalk with your XP!</li>' +
    "<li>Every ring you close sprouts a <b>big leaf</b>.</li><li>120 XP + all 3 leaves = you reach the <b>castle in the clouds</b>!</li><li>Finish and tomorrow your companion wears the <b>Leafy Sprout Cap</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "mountain") return '<div class="mxscreen dcscreen dc-mountain"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/mountain/title.webp" alt=""><b class="long">MOUNTAIN CLIMB</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsmc">' + mcScene3(2, false, "") + '</div><ul><li><b>Climb the mountain!</b> Your XP moves your companion up the zigzag trail.</li>' +
    "<li>Every ring you close sets up a <b>base camp</b> tent on the way.</li><li>120 XP + all 3 camps = plant your flag on the summit!</li><li>Finish and tomorrow your companion wears the <b>Explorer Beanie</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "balloon") return '<div class="mxscreen dcscreen dc-balloon"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/balloon/title.webp" alt=""><b class="long">HOT AIR BALLOON</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcshb">' + balloonView({ c: "rainbow" }, 90, 1, { fitH: 300, fitW: 220 }) + '</div><ul><li><b>Pick your balloon’s colors</b>, then fill it with hot air: your XP makes it grow!</li>' +
    "<li>Every ring you close drops one of the 3 <b>sandbags</b>.</li><li>120 XP + all 3 sandbags = LIFT OFF into the clouds!</li><li>Finish and tomorrow your companion wears the <b>Aviator Cap</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "garden") return '<div class="mxscreen dcscreen dc-garden"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/garden/title.webp" alt=""><b class="long">GARDEN GROW</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcsgg">' + gardenView({ c: ["pink", "yellow", "purple"] }, 120, { fitH: 300, fitW: 200 }) + '</div><ul><li><b>Grow your own flower!</b> Your XP grows the stem taller, with a new leaf every 20 XP.</li>' +
    "<li>Every ring you close blooms a flower, and YOU pick its color!</li><li>120 XP + all 3 rings = a garden in full bloom.</li><li>Finish and tomorrow your companion wears the <b>Flower Crown</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "snow") return '<div class="mxscreen dcscreen dc-snow"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/snowbuild/title.webp" alt=""><b class="long">SNOWMAN BUILD</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><div class="dcssnow">' + snowView({ h: "red", s: "blue", f: 1 }, 120, { fitH: 300, fitW: 220 }) + '</div><ul><li><b>Build your own snowman!</b> Your XP rolls the snowballs: bottom, middle, then the head (40 XP each).</li>' +
    "<li>Every ring you close lets you pick a piece: a <b>hat</b>, a <b>scarf</b>, then the <b>face</b>!</li><li>120 XP + all 3 rings finishes your snowman.</li><li>Finish and tomorrow your companion wears the <b>Snowflake Beanie</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "ice") return '<div class="mxscreen dcscreen dc-ice"><div class="dcsboard">' + '<span class="dcsign"><img class="dcstitle" src="assets/icecream/title.webp" alt=""><b class="long">ICE CREAM STACK</b></span>' + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow">' + iceTower({ f: ["strawberry", "chocolate", "mint"], s: "chocolate", t: "sprinkles", c: true, p: "cherry" }, 3, { fitH: 300, fitW: 220, cls: "dcsice" }) + '<ul><li><b>Build your own ice cream tower!</b> Every 20 XP is a new scoop, and YOU pick the flavor.</li>' +
    "<li>Every ring you close adds a topping: a sauce, a scattered topping, then whipped cream and the top piece.</li><li>6 scoops (120 XP) + all 3 rings finishes your tower. Extra scoops (up to 10) = +5 each!</li><li>Finish and tomorrow your companion wears the <b>Sprinkle Scoop Hat</b>!</li>" + rw + "</ul></div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "baby") return '<div class="mxscreen dcscreen dc-baby"><div class="dcsboard">' + '<span class="dcsign">' + art("bb-title", "assets/keep/wood-sign.webp", "dcstitle") + "<b>BABY SWIM</b></span>" + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><img class="dcsduck" src="assets/axolotl/frame-1.webp" alt=""><ul><li><b>Race your own baby axolotl</b> up the reef to the golden clam: 120 XP and all 3 rings.</li><li>Your baby swims at <b>your</b> usual pace, so beat your normal day!</li>' +
    "<li>Every ring you close sends a <b>bubble</b> that floats your baby back!</li><li>Win and tomorrow your companion wears the <b>Swim Goggles</b>!</li>" + rw + "</ul>" +
    art("bb-bubble", "assets/battle/st-stun.webp", "dcspeel") + "</div><p>Watch the left side of your page all day!</p></div></div>";
  if (k === "neb") return '<div class="mxscreen dcscreen dc-neb"><div class="dcsboard">' + '<span class="dcsign">' + art("nr-title", "assets/keep/wood-sign.webp", "dcstitle") + "<b>NEBBLE RACE</b></span>" + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow"><img class="dcsduck" src="' + nebImg("sky") + '" alt=""><ul><li><b>Race your own Nebble</b> to the landing pad: 120 XP and all 3 rings.</li><li>Your Nebble runs at <b>your</b> usual pace, so beat your normal day!</li>' +
    "<li>Every ring you close tosses a <b>space snack</b>. Your Nebble stops to munch!</li><li>Win and tomorrow your Nebble wears the <b>Star Racer Crown</b> and follows you all day!</li>" + rw + "<li>No Nebble yet? You’ll pick a free one first!</li></ul>" +
    art("nr-snack", "assets/battle/st-stun.webp", "dcspeel") + "</div><p>Watch the left side of your page all day!</p></div></div>";
  return '<div class="mxscreen dcscreen dc-' + k + '"><div class="dcsboard">' + '<span class="dcsign">' + art("dd-title", "assets/keep/wood-sign.webp", "dcstitle") + "<b>DUCK DASH</b></span>" + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow">' + art("dd-duck-run", "assets/bracket/host.webp", "dcsduck") + '<ul><li><b>Race our duck</b> to 120 XP and all 3 rings.</li><li>The duck runs at <b>your</b> usual pace, so beat your normal day!</li>' +
    "<li>Every ring you close drops a <b>banana peel</b> and he slips back.</li><li>Beat him and your companion wears the <b>Racing Headband</b> tomorrow!</li>" + rw + "</ul>" +
    art("dd-peel", "assets/battle/st-stun.webp", "dcspeel") + "</div><p>Watch the left side of your page all day!</p></div></div>";
}

/* 🎯 the big screen in pick mode: what everyone picked today, who finished, who still has to pick */
function pickScreen(cls, kids) {
  const today = azToday(), K = (kids || []).filter(s => !s.isTeacher && s.companionId), by = {}, none = [];
  K.forEach(s => { const k = dcToday(cls, s); if (k) (by[k] = by[k] || []).push(s); else none.push(s); });
  const keys = Object.keys(by).sort((a, b) => by[b].length - by[a].length);
  return '<div class="mxscreen dcscreen dcpscreen"><div class="dcsboard"><span class="dcsign"><b>DAILY CHALLENGE</b></span><h1>' + (keys.length ? "Today\u2019s picks!" : "Pick your Daily Challenge!") + "</h1>" +
    '<div class="dcpsgrid">' + keys.map(k => '<div class="dcpscard"><span class="dcpic">' + (DC_IC[k] || "\u{1F3C1}") + "</span><b>" + esc(CHALLENGES[k].name) + "</b><small>" +
      by[k].map(s => esc(s.name) + (s.dc && s.dc.d === today && s.dc.fin ? " \u2705" : "")).join(", ") + "</small></div>").join("") + "</div>" +
    (none.length ? '<p class="dcpsnone">Still picking: ' + none.map(s => esc(s.name)).join(", ") + "</p>" : '<p class="dcpsnone">Everyone has picked! \u{1F389}</p>') + "</div></div>";
}

/* ---------- 📣 next morning's Shoutouts ---------- */
export function dcShoutGroups(kids, cls, d) {
  if (!DC_ON()) return [];
  if (dcPickMode(cls)) { const by = {}; (kids || []).forEach(s => { const p = s.dcPick; if (p && p.d === d && CHALLENGES[p.k]) (by[p.k] = by[p.k] || []).push(s); });   // 🎯 grouped by what each one picked
    return Object.keys(by).flatMap(k => shoutK(k, by[k], d).map(g => Object.assign({}, g, { key: g.key + "-" + k }))); }
  const k = dcPlan(cls, d); if (!CHALLENGES[k]) return [];
  return shoutK(k, kids, d);
}
function shoutK(k, kids, d) {
  if (DX[k]) { const F = (kids || []).filter(s => s.dc && s.dc.d === d && s.dc.fin); return F.length ? [{ key: "dcwin", ic: DX[k].ic, t: DX[k].shout, names: F.map(s => ({ id: s.id, n: s.name, w: "" })) }] : []; }
  const L = (kids || []).filter(s => s.dc && s.dc.d === d && s.dc.fin), dn = s => s.name;
  const won = L.filter(s => s.dc.won), fin = L.filter(s => !s.dc.won);
  if (k === "dragon") return L.length ? [{ key: "dcwin", ic: "\u{1F409}", t: "Hatched a baby dragon!", names: L.map(s => ({ id: s.id, n: dn(s), w: (DGC[(s.dc.dg || {}).c] || "Ruby Red").toLowerCase() + " dragon" })) }] : [];
  if (k === "claw") return L.length ? [{ key: "dcwin", ic: "\u{1F3AE}", t: "Won the golden capsule in Claw Machine!", names: L.map(s => ({ id: s.id, n: dn(s), w: ((s.dc.cl || {}).n || 3) + " capsules" })) }] : [];
  if (SPK[k]) return L.length ? [{ key: "dcwin", ic: "\u{1F3C5}", t: { comeback: "Beat their last day on Comeback Day!", balance: "Balanced every subject on Balance Day!", lightup: "Lit up the class poster!", champion: "Became Challenge Champion!" }[k], names: L.map(s => ({ id: s.id, n: dn(s), w: s.dc.sp && s.dc.sp.x ? s.dc.sp.x + " XP" : "" })) }] : [];
  if (k === "squishy") return L.length ? [{ key: "dcwin", ic: "\u{1F381}", t: "Found the secret golden glitter dumpling!", names: L.map(s => ({ id: s.id, n: dn(s), w: (s.dc.sq || {}).r ? s.dc.sq.r + " rare" : "" })) }] : [];
  if (k === "fish") return L.length ? [{ key: "dcwin", ic: "\u{1F3A3}", t: "Caught the Golden Fish!", names: L.map(s => ({ id: s.id, n: dn(s), w: "" })) }] : [];
  if (k === "ghost") return L.length ? [{ key: "dcwin", ic: "\u{1F47B}", t: "Threw a ghost party!", names: L.map(s => ({ id: s.id, n: dn(s), w: "" })) }] : [];
  if (k === "whack") return L.length ? [{ key: "dcwin", ic: "\u{1F528}", t: "Won Whack-a-Boss!", names: L.slice().sort((a, b) => ((b.dc.wh || {}).b || 0) - ((a.dc.wh || {}).b || 0)).map(s => ({ id: s.id, n: dn(s), w: (s.dc.wh || {}).b ? s.dc.wh.b + " bops" : "" })) }] : [];
  if (k === "puzzle") return L.length ? [{ key: "dcwin", ic: "\u{1F9E9}", t: "Finished the secret puzzle!", names: L.map(s => ({ id: s.id, n: dn(s), w: "" })) }] : [];
  if (k === "star") return L.length ? [{ key: "dcwin", ic: "\u2B50", t: "Lit up a constellation in Star Map!", names: L.map(s => ({ id: s.id, n: dn(s), w: "the " + (SMC[(s.dc.sm || {}).c] || "Duck").toLowerCase() })) }] : [];
  if (k === "sand") return L.length ? [{ key: "dcwin", ic: "\u{1F3D6}\uFE0F", t: "Built a sandcastle!", names: L.map(s => ({ id: s.id, n: dn(s), w: "" })) }] : [];
  if (k === "castle") return L.length ? [{ key: "dcwin", ic: "\u{1F3F0}", t: "Built a castle in Castle Build!", names: L.map(s => ({ id: s.id, n: dn(s), w: (CSC[(s.dc.cs || {}).c] || "Red").toLowerCase() + " banners" })) }] : [];
  if (k === "cookie") return L.length ? [{ key: "dcwin", ic: "\u{1F36A}", t: "Baked a cookie in Cookie Bake!", names: L.map(s => ({ id: s.id, n: dn(s), w: (CBC[(s.dc.cb || {}).c] || "Pink").toLowerCase() + " frosting" })) }] : [];
  if (k === "dig") return L.length ? [{ key: "dcwin", ic: "\u{1F3F4}\u200D☠️", t: "Found the buried treasure!", names: L.map(s => { const f = (s.dc.td || {}).f || {}; const n = (f.shell || 0) + (f.coin || 0) + (f.star || 0); return { id: s.id, n: dn(s), w: n + " find" + (n === 1 ? "" : "s") }; }) }] : [];
  if (k === "potion") return L.length ? [{ key: "dcwin", ic: "\u{1F9EA}", t: "Brewed a potion in Potion Lab!", names: L.map(s => ({ id: s.id, n: dn(s), w: (PTC[(s.dc.pt || {}).c] || "Purple").toLowerCase() + " potion" })) }] : [];
  if (k === "pizza") return L.length ? [{ key: "dcwin", ic: "\u{1F355}", t: "Baked a pizza in Pizza Party!", names: L.map(s => ({ id: s.id, n: dn(s), w: (PZT[(s.dc.pz || {}).t] || "Pepperoni").toLowerCase() + " pizza" })) }] : [];
  if (k === "bot") return L.length ? [{ key: "dcwin", ic: "\u{1F916}", t: "Powered on their robot in Build-a-Bot!", names: L.map(s => ({ id: s.id, n: dn(s), w: (BTC[(s.dc.bt || {}).c] || "Teal").toLowerCase() + " robot" })) }] : [];
  if (k === "rocket") return L.length ? [{ key: "dcwin", ic: "\u{1F680}", t: "Blasted off in Rocket Launch!", names: L.map(s => ({ id: s.id, n: dn(s), w: (RKC[(s.dc.rk || {}).c] || "Red").toLowerCase() + " rocket" })) }] : [];
  if (k === "bean") return L.length ? [{ key: "dcwin", ic: "\u{1F331}", t: "Climbed the Beanstalk to the cloud castle!", names: L.map(s => ({ id: s.id, n: dn(s), w: (BEANS[(s.dc.bs || {}).c] || "Golden").toLowerCase() + " bean" })) }] : [];
  if (k === "mountain") return L.length ? [{ key: "dcwin", ic: "\u26F0\uFE0F", t: "Reached the summit in Mountain Climb!", names: L.map(s => ({ id: s.id, n: dn(s), w: "planted their flag!" })) }] : [];
  if (k === "balloon") return L.length ? [{ key: "dcwin", ic: "\u{1F388}", t: "Flew their Hot Air Balloon into the sky!", names: L.map(s => ({ id: s.id, n: dn(s), w: (hbColorName((s.dc.hb || {}).c) || "Red & Yellow").toLowerCase() + " balloon" })) }] : [];
  if (k === "garden") return L.length ? [{ key: "dcwin", ic: "\u{1F33B}", t: "Grew a garden in full bloom!", names: L.map(s => ({ id: s.id, n: dn(s), w: ((s.dc.gg || {}).c || []).map(ggColorName).filter(Boolean).join(", ").toLowerCase() + " flowers" })) }] : [];
  if (k === "snow") return L.length ? [{ key: "dcwin", ic: "\u26C4", t: "Built a snowman in Snowman Build!", names: L.map(s => ({ id: s.id, n: dn(s), w: (snHatName((s.dc.sn || {}).h) || "Top Hat") + " + " + (snScarfName((s.dc.sn || {}).s) || "red").toLowerCase() + " scarf" })) }] : [];
  if (k === "vol") return L.length ? [{ key: "dcwin", ic: "\u{1F30B}", t: "Made their volcano ERUPT!", names: L.map(s => ({ id: s.id, n: dn(s), w: (VOL[(s.dc.vo || {}).c] || VOL.orange)[0] + " lava!" })) }] : [];
  if (k === "ice") { const tall = L.slice().sort((a, b) => (Number(b.dc.sc) || 0) - (Number(a.dc.sc) || 0)).filter(s => (Number(s.dc.sc) || 0) > ICE_NEED).slice(0, 5);
    return [L.length ? { key: "dcwin", ic: "\u{1F366}", t: "Built a full Ice Cream Stack!", names: L.map(s => ({ id: s.id, n: dn(s), w: (Number(s.dc.sc) || ICE_NEED) + " scoops" })) } : null,
      tall.length ? { key: "dcfin", ic: "\u{1F3C6}", t: "Tallest towers", names: tall.map(s => ({ id: s.id, n: dn(s), w: s.dc.sc + " scoops!" })) } : null].filter(Boolean); }
  if (k === "baby") return [won.length ? { key: "dcwin", ic: "\u{1FAE7}", t: "Beat their baby axolotl in Bubble’s Baby Swim!", names: won.map(s => ({ id: s.id, n: dn(s), w: "won the race!" })) } : null,
    fin.length ? { key: "dcfin", ic: "\u{1F41A}", t: "Reached the clam in Bubble’s Baby Swim", names: fin.map(s => ({ id: s.id, n: dn(s), w: "120 XP + all rings!" })) } : null].filter(Boolean);
  if (k === "neb") return [won.length ? { key: "dcwin", ic: "\u{1F451}", t: "Beat their Nebble in the Nebble Race!", names: won.map(s => ({ id: s.id, n: dn(s), w: "won the race!" })) } : null,
    fin.length ? { key: "dcfin", ic: "\u{1F43E}", t: "Landed in the Nebble Race", names: fin.map(s => ({ id: s.id, n: dn(s), w: "120 XP + all rings!" })) } : null].filter(Boolean);
  return [won.length ? { key: "dcwin", ic: "\u{1F3C1}", t: "Beat the duck in Duck Dash!", names: won.map(s => ({ id: s.id, n: dn(s), w: "won the race!" })) } : null,
    fin.length ? { key: "dcfin", ic: "\u{1F986}", t: "Finished Duck Dash", names: fin.map(s => ({ id: s.id, n: dn(s), w: "120 XP + all rings!" })) } : null].filter(Boolean);
}

/* ---------- 🧑‍🏫 the console card: plan by day ---------- */
let TC = null;
export function dcConsole(c) { TC = c; }
function planDays(cls) { const off = (cls && cls.offDays) || {}, out = [], t = new Date(azToday() + "T12:00:00");
  for (let i = 0; i < 21 && out.length < 6; i++) { const iso = isoD(t), w = t.getDay(); if (w && w < 6 && !off[iso]) out.push(iso); t.setDate(t.getDate() + 1); } return out; }
/* 🎲 Dec 3 (Ms. Ariana): a "round" uses every challenge once. A challenge that's been done (or is planned) this round can't be
   picked again until all of them have been used; then the list fills back up. Bubble's Baby only counts while its tab is on. */
const dcPool = cls => Object.keys(CHALLENGES).filter(k => k !== "baby" || (cls && cls.axoOn));
export function dcRound(cls, skip) {
  const pool = dcPool(cls), P = (cls && cls.dcp) || {};
  let U = new Set();
  Object.keys(P).sort().forEach(d => { const k = P[d]; if (d === skip || !pool.includes(k)) return; if (pool.every(x => U.has(x))) U = new Set(); U.add(k); });
  if (pool.every(x => U.has(x))) U = new Set();
  return { pool, used: U, left: pool.filter(k => !U.has(k)) };
}
export function dcRandomize(cls) {
  const P = Object.assign({}, (cls && cls.dcp) || {}), out = {};
  planDays(cls).forEach(d => { if (P[d] && CHALLENGES[P[d]]) return;
    const R = dcRound({ axoOn: cls && cls.axoOn, dcp: P }), all = R.left.length ? R.left : R.pool; if (!all.length) return;
    const prev = P[Object.keys(P).filter(x => x < d && P[x]).sort().pop()], left = all.length > 1 ? all.filter(x => x !== prev) : all;   // no same challenge two days in a row when a new round starts
    const k = left[Math.floor(Math.random() * left.length)]; P[d] = k; out["dcp." + d] = k; });
  return out;
}
export function dcCard(cls, students, live) {
  if (!DC_ON()) return "";
  if (dcPickMode(cls)) return pickCard(cls, students, live);
  const today = azToday(), k = dcToday(cls), kids = (students || []).filter(s => !s.isTeacher && s.companionId);
  const fin = kids.filter(s => s.dc && s.dc.d === today && s.dc.fin), won = fin.filter(s => s.dc.won);
  const dl = d => d === today ? "Today" : new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const showing = dcShowing(cls);
  return '<div class="card mxcard dccardc' + (live ? " live" : "") + '" id="dcCard"><div class="card-head"><h2>\u{1F3C1} Daily Challenge</h2><span class="fact">' + (k ? esc(CHALLENGES[k].name) + " today" : "none today") + "</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">Pick a challenge for each day. It shows in Morning mode (after the Warm-up) and on the left side of every student’s page all day.</p>' +
    (k ? '<p style="margin:0 0 8px;"><button class="btn small ' + (showing ? "ghost" : "gold") + '" data-dcshow="' + (showing ? "0" : "1") + '">' + (showing ? "\u2716 Take it off the big screen" : "\u{1F4FA} Announce it on the big screen now") + '</button> <span class="small muted">for a challenge you start in the middle of the day (Morning mode shows it by itself)</span></p>' : "") +
    (k ? '<p style="margin:0 0 8px;"><b>Today so far:</b> ' + won.length + " " + esc(CHALLENGES[k].beat) + " · " + (fin.length - won.length) + " finished · " + (kids.length - fin.length) + " still racing</p>" : "") +
    '<div class="brplan">' + planDays(cls).map(d => { const v = dcPlan(cls, d); return '<div class="brpd' + (v ? " on" : "") + '"><span class="brpdd">' + dl(d) + '</span><select class="mxin" data-dcplan="' + d + '"><option value="">No challenge</option>' +
      (R => Object.entries(CHALLENGES).map(([key, c]) => { const off = key === "baby" && !(cls && cls.axoOn) && v !== key, done = !off && v !== key && R.used.has(key);   // 🫧 needs the Bubble's Baby tab on · 🎲 done this round
        return '<option value="' + key + '"' + (v === key ? " selected" : "") + (off || done ? " disabled" : "") + ">" + esc(c.name) + (off ? " (turn on Bubble’s Baby first)" : done ? " (done this round)" : "") + "</option>"; }).join(""))(dcRound(cls, d)) + "</select></div>"; }).join("") + "</div>" +
    (R => '<p class="small muted" style="margin:8px 0 0;">\u{1F3B2} <b>This round:</b> ' + (R.used.size ? R.pool.filter(x => R.used.has(x)).map(x => esc(CHALLENGES[x].name)).join(", ") + " done or planned" : Object.keys((cls && cls.dcp) || {}).length ? "every challenge is done or planned, so the next empty day starts a new round" : "nothing used yet") + " · <b>Still to go:</b> " + R.left.map(x => esc(CHALLENGES[x].name)).join(", ") +
      '. Once every challenge has been used, they all come back.</p><p style="margin:6px 0 0;"><button class="btn small" data-dcrand="1">\u{1F3B2} Fill the empty days at random</button> <button class="btn small gold" data-dcpickmode="1">\u{1F3AF} Let students pick their own</button></p>')(dcRound(cls)) + "</div>";
}
// 📺 Dec 3: announce today's challenge on the projector any time (cls.dcShow = today), not only in Morning mode
export const dcShowing = cls => dcClassOn(cls) && (cls && cls.dcShow) === azToday();
/* 🎯 the console card in pick mode: today's picks, who finished, who hasn't picked */
function pickCard(cls, students, live) {
  const today = azToday(), kids = (students || []).filter(s => !s.isTeacher && s.companionId), by = {}, none = [];
  kids.forEach(s => { const k = dcToday(cls, s); if (k) (by[k] = by[k] || []).push(s); else none.push(s); });
  const n = kids.length - none.length, showing = dcShowing(cls), on = schoolToday(cls);
  return '<div class="card mxcard dccardc' + (live ? " live" : "") + '" id="dcCard"><div class="card-head"><h2>\u{1F3C1} Daily Challenge</h2><span class="fact">' + (on ? n + " / " + kids.length + " picked" : "no school today") + "</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">Students pick their own challenge every school day (any challenge except Class Light-Up). Until they pick, their Challenges tab covers the Keep. Their pick is locked for the day.</p>' +
    (on ? '<p style="margin:0 0 8px;"><button class="btn small ' + (showing ? "ghost" : "gold") + '" data-dcshow="' + (showing ? "0" : "1") + '">' + (showing ? "\u2716 Take it off the big screen" : "\u{1F4FA} Show today\u2019s picks on the big screen") + "</button></p>" : "") +
    (Object.keys(by).length ? '<ul class="dcpicks">' + Object.keys(by).sort((a, b) => by[b].length - by[a].length).map(k => "<li>" + (DC_IC[k] || "") + " <b>" + esc(CHALLENGES[k].name) + "</b> (" + by[k].length + "): " +
      by[k].map(s => esc(s.name) + (s.dc && s.dc.d === today && s.dc.fin ? " \u2705" : "")).join(", ") + "</li>").join("") + "</ul>" : "") +
    (on && none.length ? '<p class="small"><b>Still picking:</b> ' + none.map(s => esc(s.name)).join(", ") + "</p>" : "") +
    '<p style="margin:8px 0 0;"><button class="btn small ghost" data-dcpickmode="0">Switch back to me planning one challenge for everyone</button></p></div>';
}
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-dcpickmode]"); if (!b || !TC) return;
  const on = b.dataset.dcpickmode === "1"; TC.save({ dcPick: on }, on ? "\u{1F3AF} Students pick their own Daily Challenge now." : "You plan the Daily Challenge again.");
});
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-dcshow]"); if (!b || !TC) return;
  const on = b.dataset.dcshow === "1"; TC.save({ dcShow: on ? azToday() : null }, on ? "\u{1F4FA} Today\u2019s challenge is on the big screen." : "Off the big screen.");
});
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-dcrand]"); if (!b || !TC || !TC.cls) return;
  const ch = dcRandomize(TC.cls()), n = Object.keys(ch).length;
  if (!n) { b.textContent = "Every day already has a challenge"; return; }
  TC.save(ch, "\u{1F3B2} Picked " + n + " challenge" + (n === 1 ? "" : "s") + " at random.");
});
if (typeof document !== "undefined") document.addEventListener("change", ev => {
  const s = ev.target && ev.target.dataset && ev.target.dataset.dcplan; if (!s || !TC) return;
  const v = ev.target.value; TC.save({ ["dcp." + s]: v || null }, v ? "\u{1F3C1} " + CHALLENGES[v].name + " is set for " + (s === azToday() ? "today" : s) + "." : "No challenge that day.");
});
export const __dragonView = (...a) => dragonView(...a);   // for the demo pictures

/* ================= 🆕 Dec 18 (Ms. Ariana): daily versions of weekly incentives + Monday class games =================
   The weekly / Monday versions stay as they are. These are solo: YOUR XP today fills the steps, each ring you close does a
   big moment, and 120 XP + all 3 rings finishes it (a build challenge: everyone who finishes gets the full reward).
   One shared card / finale for all of them, driven by DX[k] (art from assets/monday + assets/incentive). Picks (dish, house,
   hero duck, kart color) are kept on this computer until the finish, then saved with the win as dc.x. */
const MA = "assets/monday/", IA = "assets/incentive/";
const dHash = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
export const DX = {
  squad: { name: "Super Duck Squad", ic: "\u{1F9B8}", short: "Pick your hero duck! XP powers you up and every ring lands a hero hit on today's villain: 120 XP + all 3 rings saves Duck City!",
    bg: IA + "hero-bg.webp", title: "", tt: "SUPER DUCK SQUAD", pillImg: IA + "hero-icon.webp",
    pick: { ask: "Pick your hero duck", opts: [1, 2, 3, 4, 5, 6].map(i => ["d" + i, "Hero " + i, IA + "hero-duck" + i + ".webp"]) },
    boss: d => IA + "hero-villain" + (dHash(d) % 5 + 1) + ".webp", center: p => p ? IA + "hero-duck" + p.slice(1) + ".webp" : IA + "hero-duck1.webp",
    steps: { n: 4, img: IA + "hero-icon.webp", name: "power-up" }, rings: [["assets/battle/st-stun.webp", "Hero hit"], ["assets/battle/st-stun.webp", "Hero hit"], ["assets/battle/st-stun.webp", "Super hit"]],
    fin: { img: IA + "hero-saved.webp", h1: "Duck City is saved!", say: "You saved Duck City!", stamp: "CITY SAVED!" }, shout: "Saved Duck City in Super Duck Squad!", beat: "saved Duck City" },
  chef: { name: "Chef Cook-Off", ic: "\u{1F468}\u200D\u{1F373}", short: "Pick your dish, heat the stove with XP and win a judge's star with every ring: 120 XP + all 3 rings = 3-star chef!",
    bg: IA + "chef-bg.webp", title: IA + "chef-title.webp", pillImg: IA + "chef-icon.webp",
    pick: { ask: "Pick your signature dish", opts: [["cupcakes", "Cupcakes"], ["pancakes", "Pancakes"], ["pizza", "Pizza"], ["ramen", "Ramen"], ["tacos", "Tacos"]].map(([k, n]) => [k, n, IA + "chef-" + k + ".webp"]) },
    center: p => IA + "chef-" + (p || "cupcakes") + ".webp", steps: { n: 4, img: IA + "chef-stove.webp", name: "stove heat" },
    rings: [[IA + "chef-judge1.webp", "Judge 1's star"], [IA + "chef-judge2.webp", "Judge 2's star"], [IA + "chef-judge3.webp", "Judge 3's star"]], ringOn: IA + "chef-star.webp",
    fin: { img: p => IA + "chef-" + (p || "cupcakes") + ".webp", h1: "Three stars from the judges!", say: "3-star chef!", stamp: "3 STARS!" }, shout: "Earned 3 stars in Chef Cook-Off!", beat: "earned 3 stars" },
  wiz: { name: "Wizard Lessons", ic: "\u{1FA84}", short: "Pick your house! XP lights the candles and every ring teaches you a spell: 120 XP + all 3 rings = spell of the day!",
    bg: IA + "wiz-bg.webp", title: IA + "wiz-title.webp", pillImg: IA + "wiz-icon.webp",
    pick: { ask: "Pick your house", opts: [["1", "Gryffindor"], ["2", "Ravenclaw"], ["3", "Hufflepuff"], ["4", "Slytherin"]].map(([k, n]) => [k, n, IA + "wiz-crest" + k + ".webp"]) },
    center: p => IA + "wiz-crest" + (p || "1") + ".webp", steps: { n: 4, img: IA + "wiz-candle.webp", name: "candle" },
    rings: [[IA + "wiz-wand.webp", "Wand spell"], [IA + "wiz-potion.webp", "Potion spell"], [IA + "wiz-hat.webp", "Hat spell"]],
    fin: { img: p => IA + "wiz-banner" + (p || "1") + ".webp", h1: "You cast the spell of the day!", say: "Spell of the day: cast!", stamp: "SPELL CAST!" }, shout: "Cast the spell of the day in Wizard Lessons!", beat: "cast the spell of the day" },
  hacad: { name: "Hero Academy Test", ic: "\u{1F4AA}", short: "Train with your XP, then pass the strength, speed and flight tests with your rings: 120 XP + all 3 rings = hero badge!",
    bg: MA + "ha-bg.webp", title: MA + "ha-title.webp", pillImg: MA + "ha-badge.webp", center: () => MA + "ha-hero-str.webp",
    steps: { n: 4, img: MA + "ha-badge.webp", name: "training" }, rings: [[MA + "ha-strength.webp", "Strength test"], [MA + "ha-speed.webp", "Speed test"], [MA + "ha-flight.webp", "Flight test"]],
    ringHero: [MA + "ha-hero-str.webp", MA + "ha-hero-spd.webp", MA + "ha-hero-fly.webp"],
    fin: { img: MA + "ha-badge.webp", h1: "You passed the hero exam!", say: "Hero badge earned!", stamp: "HERO!" }, shout: "Passed the Hero Academy Test!", beat: "passed the hero exam" },
  catch: { name: "Creature Catch", ic: "\u{1F7E2}", short: "Every 20 XP charges a catch orb and every ring is a golden orb: 120 XP + all 3 rings catches today's Legendary!",
    bg: MA + "catch-bg.webp", title: MA + "catch-title.webp", pillImg: MA + "catch-orb.webp", center: () => MA + "catch-grass.webp",
    steps: { n: 6, img: MA + "catch-orb.webp", name: "catch orb" }, rings: [[MA + "catch-orb.webp", "Golden orb"], [MA + "catch-orb.webp", "Golden orb"], [MA + "catch-orb.webp", "Golden orb"]], ringOn: MA + "catch-burst.webp",
    fin: { img: MA + "catch-burst.webp", h1: "You caught the Legendary!", say: "Legendary caught!", stamp: "GOTCHA!" }, shout: "Caught the Legendary in Creature Catch!", beat: "caught the Legendary" },
  escape: { name: "Escape Room", ic: "\u{1F510}", short: "Find clues with your XP and open a lock with every ring: 120 XP + all 3 rings and the door swings open!",
    bg: MA + "esc-bg.webp", title: MA + "esc-title.webp", bgCss: "linear-gradient(160deg,#3A2216,#6B3E22 55%,#2A160C)", pillImg: MA + "esc-lock.webp", center: (p, n) => MA + (n >= 3 ? "esc-door-open.webp" : "esc-door.webp"),
    steps: { n: 4, img: MA + "esc-clue.webp", name: "clue" }, rings: [[MA + "esc-lock.webp", "Lock 1"], [MA + "esc-lock.webp", "Lock 2"], [MA + "esc-lock.webp", "Lock 3"]], ringOn: MA + "esc-lock-open.webp",
    fin: { img: MA + "esc-chest.webp", h1: "You escaped!", say: "You escaped the room!", stamp: "ESCAPED!" }, shout: "Escaped the Escape Room!", beat: "escaped the room" },
  spy: { name: "Secret Spy Mission", ic: "\u{1F575}\uFE0F", short: "Sneak in with your XP, then lasers, the safe and the guard dog with your rings: 120 XP + all 3 rings = TOP SECRET file!",
    bg: MA + "spy-bg.webp", title: MA + "spy-title.webp", pillImg: MA + "spy-file.webp", center: () => MA + "spy-duck.webp",
    steps: { n: 4, img: MA + "spy-file.webp", name: "sneak step" }, rings: [[MA + "spy-lasers.webp", "Lasers off"], [MA + "spy-safe.webp", "Safe cracked"], [MA + "spy-dog.webp", "Past the guard dog"]],
    fin: { img: MA + "spy-file.webp", h1: "Mission complete!", say: "You got the TOP SECRET file!", stamp: "MISSION COMPLETE!" }, shout: "Grabbed the TOP SECRET file!", beat: "completed the mission" },
  moon: { name: "Moon Guardians", ic: "\u{1F319}", short: "Every 24 XP charges a moon crystal and every ring transforms a Moon Guardian: 120 XP + all 3 rings clears the sky!",
    bg: MA + "moon-bg.webp", title: MA + "moon-title.webp", pillImg: MA + "moon-crystal.webp", boss: () => MA + "moon-shadow.webp",
    steps: { n: 5, img: MA + "moon-crystal.webp", name: "moon crystal" }, rings: [[MA + "moon-g1.webp", "Guardian 1"], [MA + "moon-g2.webp", "Guardian 2"], [MA + "moon-g3.webp", "Guardian 3"]],
    fin: { img: MA + "moon-g5.webp", h1: "The moon is free!", say: "You cleared the sky!", stamp: "MOON POWER!" }, shout: "Cleared the sky in Moon Guardians!", beat: "cleared the sky" },
  ninja: { name: "Ninja Academy", ic: "\u{1F977}", short: "Fill 5 training scrolls with your XP and pass a ninja skill with every ring: 120 XP + all 3 rings = your headband!",
    bg: MA + "ninja-bg.webp", title: MA + "ninja-title.webp", pillImg: MA + "ninja-headband.webp", center: () => MA + "ninja-duck.webp",
    steps: { n: 5, img: MA + "ninja-scroll.webp", name: "training scroll" }, rings: [[MA + "ninja-skills.webp", "Skill 1"], [MA + "ninja-skills.webp", "Skill 2"], [MA + "ninja-skills.webp", "Skill 3"]],
    fin: { img: MA + "ninja-headband.webp", h1: "You graduated!", say: "Ninja headband earned!", stamp: "NINJA!" }, shout: "Graduated from Ninja Academy!", beat: "graduated" },
  pinata: { name: "Loot Pi\u00f1ata", ic: "\u{1FA85}", short: "Every 20 XP whacks the pi\u00f1ata and every ring is a POWER whack: 120 XP + all 3 rings BURSTS it!",
    bg: MA + "llama-bg.webp", title: MA + "llama-title.webp", pillImg: MA + "llama-pinata.webp", center: () => MA + "llama-pinata.webp", shake: true,
    steps: { n: 6, img: MA + "llama-chest.webp", name: "whack" }, rings: [[MA + "llama-burst.webp", "Power whack"], [MA + "llama-burst.webp", "Power whack"], [MA + "llama-burst.webp", "Power whack"]],
    fin: { img: MA + "llama-burst.webp", h1: "The pi\u00f1ata burst!", say: "You burst the pi\u00f1ata!", stamp: "BURST!" }, shout: "Burst the Loot Pi\u00f1ata!", beat: "burst the pi\u00f1ata" },
  block: { name: "Block Builders", ic: "\u{1F9F1}", short: "Every 20 XP places a block on YOUR castle and every ring adds a big piece: 120 XP + all 3 rings before the slimes come at night!",
    bg: MA + "block-bg.webp", bgLate: MA + "block-bg-night.webp", title: MA + "block-title.webp", pillImg: MA + "block-castle.webp", boss: () => MA + "block-slime.webp", center: () => MA + "block-castle.webp", grow: true,
    steps: { n: 6, img: p => MA + "block-wood.webp", img2: MA + "block-stone.webp", name: "block" }, rings: [[MA + "block-stone.webp", "Wall"], [MA + "block-stone.webp", "Tower"], [MA + "block-stone.webp", "Gate"]],
    fin: { img: MA + "block-castle.webp", h1: "Your castle is finished!", say: "Castle built before night!", stamp: "CASTLE BUILT!" }, shout: "Built their castle in Block Builders!", beat: "built their castle" },
  spirit: { name: "Spirit Forest", ic: "\u{1F332}", short: "Grow your magic tree with XP and light a lantern with every ring: 120 XP + all 3 rings wakes the forest spirit!",
    bg: MA + "spirit-bg.webp", title: MA + "spirit-title.webp", pillImg: MA + "spirit-lantern.webp", center: (p, n, done) => MA + (done ? "spirit-tree-big.webp" : "spirit-tree-small.webp"), grow: true,
    boss: () => MA + "spirit-guardian.webp", bossStay: true,
    steps: { n: 4, img: MA + "spirit-sprite.webp", name: "forest friend" }, rings: [[MA + "spirit-lantern.webp", "Lantern 1"], [MA + "spirit-lantern.webp", "Lantern 2"], [MA + "spirit-lantern.webp", "Lantern 3"]],
    fin: { img: MA + "spirit-guardian-awake.webp", h1: "The forest spirit is awake!", say: "You woke the forest spirit!", stamp: "AWAKE!" }, shout: "Woke the forest spirit!", beat: "woke the forest spirit" },
  storm: { name: "Storm Drop", ic: "\u26C8\uFE0F", short: "Build walls with your XP and a ramp with every ring: 120 XP + all 3 rings and your fort holds back the storm!",
    bg: MA + "storm-bg.webp", title: MA + "storm-title.webp", pillImg: MA + "storm-wall.webp", boss: () => MA + "storm-cloud.webp", bossStay: true, center: () => MA + "storm-balloon.webp",
    steps: { n: 6, img: MA + "storm-wall.webp", name: "wall" }, rings: [[MA + "storm-ramp.webp", "Ramp"], [MA + "storm-ramp.webp", "Ramp"], [MA + "storm-ramp.webp", "Ramp"]],
    fin: { img: MA + "storm-victory.webp", h1: "Your fort held!", say: "You beat the storm!", stamp: "VICTORY!" }, shout: "Held back the storm in Storm Drop!", beat: "beat the storm" },
  defense: { name: "Castle Defense", ic: "\u{1F3F0}", short: "Every 20 XP builds a bonk tower and every ring is a SUPER bonk: 120 XP + all 3 rings bonks the slime king!",
    bg: MA + "defense-bg.webp", title: MA + "defense-title.webp", pillImg: MA + "defense-tower.webp", boss: () => MA + "defense-boss.webp", center: () => MA + "defense-castle.webp",
    steps: { n: 6, img: MA + "defense-tower.webp", name: "bonk tower" }, rings: [[MA + "defense-bonk.webp", "Super bonk"], [MA + "defense-bonk.webp", "Super bonk"], [MA + "defense-bonk.webp", "Super bonk"]],
    fin: { img: MA + "defense-bonk.webp", h1: "You bonked the slime king!", say: "Slime king bonked!", stamp: "BONK!" }, shout: "Bonked the slime king in Castle Defense!", beat: "bonked the slime king" },
  buildb: { name: "Build Battle", ic: "\u{1F916}", short: "Build your fort with XP and upgrade it with every ring: wood, stone, then METAL. 120 XP + all 3 rings stops the giant robot!",
    bg: MA + "build-bg.webp", title: MA + "build-title.webp", pillImg: MA + "build-fort-metal.webp", boss: () => MA + "build-robot.webp", center: (p, n) => MA + "build-fort-" + (n >= 3 ? "metal" : n >= 2 ? "stone" : "wood") + ".webp",
    steps: { n: 4, img: MA + "build-fort-wood.webp", name: "fort piece" }, rings: [[MA + "build-fort-wood.webp", "Wood"], [MA + "build-fort-stone.webp", "Stone"], [MA + "build-fort-metal.webp", "Metal"]],
    fin: { img: MA + "build-boom.webp", h1: "The robot fell over!", say: "Your metal fort stopped the robot!", stamp: "KABOOM!" }, shout: "Stopped the giant robot in Build Battle!", beat: "stopped the giant robot" },
  night: { name: "Night Shift", ic: "\u{1F355}", short: "Keep the Pizza Palace's power on! Every 24 XP is a battery and every ring scares off a robot band member: 120 XP + all 3 rings = 6 AM!",
    bg: MA + "ns-bg.webp", title: MA + "ns-title.webp", pillImg: MA + "ns-battery.webp",
    steps: { n: 5, img: MA + "ns-battery.webp", name: "battery" }, rings: [[MA + "ns-owl.webp", "Owl scared off"], [MA + "ns-raccoon.webp", "Raccoon scared off"], [MA + "ns-cat.webp", "Cat scared off"]],
    fin: { img: MA + "ns-6am.webp", h1: "You made it to 6 AM!", say: "You kept the power on!", stamp: "6 AM!" }, shout: "Made it to 6 AM in Night Shift!", beat: "made it to 6 AM" },
  voyage: { name: "Grand Line Voyage", ic: "\u26F5", short: "Fill your sails with XP and sail past a sea monster with every ring: 120 XP + all 3 rings reaches the treasure island!",
    bg: MA + "voyage-bg.webp", title: MA + "voyage-title.webp", pillImg: MA + "voyage-ship.webp", mover: () => MA + "voyage-ship.webp", goal: MA + "voyage-island.webp",
    steps: { n: 4, img: MA + "voyage-ship.webp", name: "sail" }, rings: [[MA + "voyage-monster.webp", "Sea monster 1"], [MA + "voyage-monster.webp", "Sea monster 2"], [MA + "voyage-monster.webp", "Sea monster 3"]],
    fin: { img: MA + "voyage-treasure.webp", h1: "Treasure island!", say: "You found the treasure!", stamp: "TREASURE!" }, shout: "Reached treasure island in Grand Line Voyage!", beat: "reached treasure island" },
  gp: { name: "Grand Prix", ic: "\u{1F3CE}\uFE0F", short: "Pick your kart! Every XP moves it down the track and every ring is a turbo boost: 120 XP + all 3 rings crosses the finish!",
    bg: MA + "gp-bg.webp", title: MA + "gp-title.webp", pillImg: MA + "gp-kart.webp",
    pick: { ask: "Pick your kart", opts: ["red", "blue", "green", "orange", "pink", "purple"].map(c => [c, c[0].toUpperCase() + c.slice(1), MA + "gp-kart-" + c + ".webp"]) },
    mover: p => MA + "gp-kart-" + (p || "red") + ".webp", goal: MA + "gp-finish.webp",
    steps: { n: 4, img: MA + "gp-kart.webp", name: "lap" }, rings: [[MA + "gp-smoke.webp", "Turbo boost"], [MA + "gp-smoke.webp", "Turbo boost"], [MA + "gp-smoke.webp", "Turbo boost"]],
    fin: { img: MA + "gp-finish.webp", h1: "You crossed the finish!", say: "Checkered flag!", stamp: "FINISH!" }, shout: "Crossed the finish in the Grand Prix!", beat: "crossed the finish" }
};
Object.keys(DX).forEach(k => { const x = DX[k]; CHALLENGES[k] = { name: x.name, short: x.short, win: 40, fin: 40, beat: x.beat, room: "", build: true, pillImg: x.pillImg }; DC_IC[k] = x.ic; });
const dxPl = w => /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ies" : w + "s";
const dxv = (v, ...a) => typeof v === "function" ? v(...a) : v;
const dxKey = (k, sid, d) => "ck-dx-" + k + "-" + sid + "-" + d;
const dxPick = (k, sid, d) => { try { return localStorage.getItem(dxKey(k, sid, d)) || ""; } catch (e) { return ""; } };
const dxImg = (src, cl, st) => '<img class="' + (cl || "") + '" src="' + esc(src) + '" alt=""' + (st ? ' style="' + st + '"' : "") + ' onerror="this.style.visibility=\'hidden\'">';
function dxCard(k, st, R, mine) {
  const x = DX[k], p = mine && mine.x ? mine.x : dxPick(k, st.id, R.d), n = x.steps.n, per = GOAL / n, got = Math.min(n, Math.floor(R.xp / per)), done = !!mine || (R.xp >= GOAL && R.rings >= R.nR);
  const late = x.bgLate && mins() >= hm(C && C.cls && C.cls.lunchCutoff) + 60 && !done;
  const left = Math.max(0, GOAL - R.xp), nextAt = got < n ? Math.ceil((got + 1) * per - R.xp) : 0, rn = R.rings;
  const msg = mine ? "\u{1F3C6} <b>" + x.fin.say + "</b> +" + cur(R.d, mine.n || CHALLENGES[k].win) + "."
    : R.xp >= GOAL ? "Close " + (R.nR - rn) + " more ring" + (R.nR - rn === 1 ? "" : "s") + ": " + esc(x.rings[Math.min(2, rn)][1]) + " is next!"
    : (got ? "<b>" + got + " / " + n + "</b> " + (got === 1 ? x.steps.name : dxPl(x.steps.name)) + "! " : "") + (nextAt ? nextAt + " XP to the next " + x.steps.name + ". " : "") + left + " XP to go" + (rn < R.nR ? " + " + (R.nR - rn) + " ring" + (R.nR - rn === 1 ? "" : "s") : "") + ".";
  const prog = Math.min(1, R.me);
  let stage = '<div class="dxstage' + (done ? " done" : "") + '" style="background-image:url(' + esc(late ? x.bgLate : x.bg) + ')' + (x.bgCss ? ", " + x.bgCss : "") + '">';
  if (x.boss) stage += dxImg(dxv(x.boss, R.d), "dxboss" + (x.bossStay ? " stay" : ""), x.bossStay ? (done ? "opacity:.15;transform:scale(.6)" : "") : "opacity:" + Math.max(0.12, 1 - prog * 0.85).toFixed(2) + ";transform:scale(" + (1 - prog * 0.35).toFixed(2) + ")" + (done ? " rotate(-20deg)" : ""));
  if (x.mover) { const pos = (6 + prog * 70).toFixed(1); stage += dxImg(x.goal, "dxgoal") + dxImg(dxv(x.mover, p), "dxmover", "left:" + pos + "%") + x.rings.map((r, i) => dxImg(r[0], "dxobst" + (rn > i ? " past" : ""), "left:" + (28 + i * 18) + "%")).join(""); }
  else if (x.center) { const src = x.ringHero && rn ? x.ringHero[Math.min(2, rn - 1)] : dxv(x.center, p, rn, done); stage += dxImg(src, "dxcenter" + (x.shake && !done ? " shake" : "") + (cheer === 1 ? " hop" : ""), x.grow ? "transform:translateX(-50%) scale(" + (0.55 + prog * 0.45).toFixed(2) + ")" : ""); }
  if (done) stage += dxImg(dxv(x.fin.img, p), "dxfinimg");
  stage += '<div class="dxrings">' + x.rings.map((r, i) => '<span class="dxring' + (rn > i ? " on" : "") + '">' + dxImg(rn > i && x.ringOn ? x.ringOn : r[0]) + "<small>" + esc(r[1]) + "</small></span>").join("") + "</div></div>";
  const steps = '<div class="dxsteps">' + Array.from({ length: n }, (_, i) => '<span class="dxstep' + (i < got ? " on" : "") + '">' + dxImg(x.steps.img2 && i >= n / 2 ? x.steps.img2 : dxv(x.steps.img, p)) + "</span>").join("") + "</div>";
  const picker = x.pick && !mine ? '<div class="dxpick' + (p ? " picked" : "") + '"><b>' + (p ? "\u2705 " : "\u{1F449} ") + esc(x.pick.ask) + "</b><div>" + x.pick.opts.map(([v, nm, img]) => '<button class="dxopt' + (p === v ? " on" : "") + '" data-dc="dx:' + k + ":" + v + '" title="' + esc(nm) + '">' + dxImg(img) + "<small>" + esc(nm) + "</small></button>").join("") + "</div></div>" : "";
  return '<div class="dccard dc-x dcx-' + k + (mine ? " fin" : "") + '"><span class="dctag">TODAY\u2019S CHALLENGE</span><span class="dctitle' + (x.title ? " nrtitle" : "") + '">' + (x.title ? '<img class="nrtitleimg" src="' + x.title + '" alt="" onerror="this.remove()">' : "") + "<b>" + esc(x.tt || x.name) + "!</b></span>" +
    picker + stage + steps + tubeHTML(R) + '<p class="dcmsg">' + msg + "</p></div>";
}
const dxBg = k => '<div class="dxfxbg" style="background-image:url(' + esc(DX[k].bg) + ')"></div>';
function dxScene(st, mine) { const k = mine.k, x = DX[k], ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="dcfx dcfx-x s-ready">' + dxBg(k) + '<div class="dxfxbig">' + dxImg(dxv(x.fin.img, mine.x)) + '</div><div class="act a-dxme"><img src="' + ri + '" alt=""></div>' +
    '<div class="fxpanel"><span class="fxsign">' + (x.title ? '<img src="' + x.title + '" alt="">' : "") + "<b>" + esc(x.name) + "!</b></span><h1>" + esc(x.fin.h1) + "</h1><p>120 XP and all 3 rings. You did it!</p>" +
    '<button class="fxgo" data-dcf="go"><span>\u{1F389} SEE IT!</span></button></div></div>'; }
function dxShots(st, mine) { const k = mine.k, x = DX[k], ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return [
    ['<div class="cam push">' + dxBg(k) + '<div class="dxfxbig">' + (x.title ? '<img src="' + x.title + '" alt="">' : "<b class=\"dxfxname\">" + esc(x.tt || x.name) + "</b>") + '</div><b class="fxsay">YOU DID IT!</b></div>' + l3(x.name.toUpperCase(), "120 XP + ALL 3 RINGS"), 2400],
    ['<div class="cam">' + dxBg(k) + '<div class="dxfxrow">' + x.rings.map(r => dxImg(x.ringOn || r[0], "glow")).join("") + '</div><i class="fxflash"></i></div>' + l3(x.rings.map(r => r[1]).join(" \u00b7 ").toUpperCase(), ""), 2400],
    ['<div class="cam shake">' + dxBg(k) + '<div class="dxfxbig">' + dxImg(dxv(x.fin.img, mine.x)) + '</div><div class="act a-dxwow"><img src="' + ri + '" alt=""></div><b class="fxsay">' + esc(x.fin.stamp) + "</b></div>" + l3(x.fin.h1.toUpperCase(), ""), 2600],
    [dxHero(st, mine), 2600, true]
  ]; }
function dxHero(st, mine) { const k = mine.k, x = DX[k], ri = esc(racerImg(st) || "assets/bracket/host.webp");
  return '<div class="cam">' + dxBg(k) + '<div class="dxfxbig small">' + dxImg(dxv(x.fin.img, mine.x)) + '</div><div class="act a-dxhero"><img src="' + ri + '" alt=""></div></div>'; }
function dxBoard(k) { const x = DX[k], fri = isFri(azToday());
  return '<div class="mxscreen dcscreen dcx-board"><div class="dcsboard" style="background-image:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(' + esc(x.bg) + ');background-size:cover"><span class="dcsign">' + (x.title ? '<img class="dcstitle" src="' + x.title + '" alt="">' : "") + "<b>" + esc((x.tt || x.name).toUpperCase()) + "</b></span><h1>Today\u2019s Challenge!</h1>" +
    "<ul><li>" + esc(x.short) + "</li><li>Finish: <b>+" + CHALLENGES[k].win + (fri ? " Pearls" : " Stardust") + "</b></li></ul><p>Watch the left side of your page all day!</p></div></div>"; }
