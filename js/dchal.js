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
import { esc, companionOf, HEAD_FNS } from "./game.js?v=20261202t";
import { azToday, azNow } from "./collect.js?v=20261202t";
import { portalDay, addDays } from "./doors.js?v=20261202t";
import { chestHTML } from "./chest.js?v=20261202t";
import { petsOf, ownedOf, NEB, nebImg, nebHappy, setNebRace, NEB_CROWN } from "./pets.js?v=20261202t";

const CA = "assets/challenge/";
export const CHALLENGES = {
  duck: { name: "Duck Dash", short: "Race our class duck to 120 XP + all 3 rings!", win: 50, fin: 20, beat: "beat the duck", room: "shelf_ddflag", roomName: "Checkered Flag", pill: "dd-duck-run" },
  baby: { name: "Bubble’s Baby Swim", short: "Race your baby axolotl up the reef stream: 120 XP + all 3 rings!", win: 50, fin: 20, beat: "beat their baby axolotl", room: "shelf_bbclam", roomName: "Golden Clam", pill: "bb-bubble" },
  neb: { name: "Nebble Race", short: "Race your own Nebble to the landing pad: 120 XP + all 3 rings!", win: 50, fin: 20, beat: "beat their Nebble", room: "shelf_nrjar", roomName: "Space Snack Jar", pill: "nr-snack" }
};
const GOAL = 120, PEEL = 12;
/* 🏎️ Dec 2 (Ms. Ariana): beat the duck and your companion wears the red Racing Headband all of the NEXT school day
   (only from winning Duck Dash). Saved with the win: dcWear = { d: next school day, k: "duck" }.
   👑 Win the Nebble Race: dcWear = { d, k: "neb", nb: that Nebble } and pets.js puts the Star Racer Crown on it. */
export const WEAR = { duck: { img: CA + "dd-headband.webp", name: "Racing Headband" }, baby: { img: CA + "bb-goggles.webp", name: "Swim Goggles" } };
const nextSchool = (cls, d) => { const off = (cls && cls.offDays) || {}, t = new Date(d + "T12:00:00"); for (let i = 0; i < 14; i++) { t.setDate(t.getDate() + 1); const iso = isoD(t), w = t.getDay(); if (w && w < 6 && !off[iso]) return iso; } return d; };
export const dcWearing = st => { if (!DC_ON()) return null; const w = st && st.dcWear; return w && w.d === azToday() && WEAR[w.k] ? WEAR[w.k] : null; };
HEAD_FNS.unshift(st => { const w = dcWearing(st); return w ? w.img : ""; });
export const dcPlan = (cls, d) => ((cls && cls.dcp) || {})[d || azToday()] || "";
/* 🚧 Dec 2 (Ms. Ariana): not launched until there's at least a week of challenges. Until then it only works in the
   demo pages (Student demo + the console demo), so she can try it; the real class sees nothing. Flip to true to launch. */
export const DC_LAUNCH = false;
const DC_ON = () => DC_LAUNCH || (typeof location !== "undefined" && /demo\.html$/.test(location.pathname));
export const dcToday = cls => DC_ON() && CHALLENGES[dcPlan(cls)] ? dcPlan(cls) : "";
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
  return { d, xp, rings, nR, me, duck, done, duckDone: duck >= 1, peels: rings };
}

/* ---------- 🧑‍🎓 the student's card (left margin, its own layer) ---------- */
let root = null, sig = "", open = false, C = null, cheer = 0, claimBusy = "", lastRings = -1, slipUntil = 0;   // 🍌/🍪 the rival shows its slip / munch picture for 2.5 s after a new ring
const racerImg = st => { const c = companionOf(st) || {}, m = /src="([^"]+)"/.exec(c.glyph || ""); return m ? m[1] : ""; };
export function dcSync(o) {   // o = { st, cls, patch, preview }
  C = o; const k = o && o.cls && o.st ? dcToday(o.cls) : "";
  // 👑 / 🎁 tell pets.js about the crown (the day after a Nebble Race win) and the must-pick starter (race day, no Nebble)
  try { const st0 = o && o.st, w = st0 && st0.dcWear, cr = DC_ON() && w && w.k === "neb" && w.d === azToday() && w.nb ? w.nb : "";
    setNebRace({ crown: cr, force: k === "neb" && !!st0 && !nebOf(st0) && !(o && o.preview) }); } catch (e) {}
  if (!k) { if (root) { root.remove(); root = null; sig = ""; } finaleSync(null); return; }
  if (!root) { root = document.createElement("div"); root.id = "dcroot"; document.body.appendChild(root); root.addEventListener("click", onClick); }
  const st = o.st, R = raceState(st, o.cls), mine = st.dc && st.dc.d === R.d ? st.dc : null;
  if (R.done && !mine && claimBusy !== R.d && !o.preview) claim(R, k);
  finaleSync(mine && !mine.cel && !o.preview ? mine : null);
  if (lastRings >= 0 && R.rings > lastRings) { slipUntil = Date.now() + 2500; setTimeout(() => { sig = ""; dcSync(C); }, 2600); } lastRings = R.rings;
  const nb = k === "neb" ? nebOf(st) : "";
  const key = [slipUntil > Date.now(), k, nb, R.d, Math.round(R.me * 200), Math.round(R.duck * 200), R.rings, mine ? mine.won + ":" + mine.cel : "", open, cheer].join("|");
  if (key === sig) return; sig = key;
  root.className = "dcwrap dcw-" + k + (open ? " open" : "");
  root.innerHTML = (k === "neb" ? nebCard(st, R, mine, nb) : k === "baby" ? babyCard(st, R, mine) : duckCard(st, R, mine)) + '<button class="dcpill" data-dc="toggle">' + (k === "neb" && nb ? '<img class="dcpillimg" src="' + nebImg(nb) + '" alt="">' : art(CHALLENGES[k].pill, "assets/bracket/host.webp", "dcpillimg")) + "<b>" + esc(CHALLENGES[k].name) + "</b><small>" + (mine ? (mine.won ? "You won!" : "Finished!") : Math.round(R.me * 100) + "%") + "</small></button>";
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
  claimBusy = R.d; const st = C.st, c = CHALLENGES[k], won = !R.duckDone && R.me >= R.duck, fri = isFri(R.d), n = won ? c.win : c.fin, nb = k === "neb" ? nebOf(st) : "";
  const dc = { d: R.d, k, fin: new Date().toISOString(), won, n, cur: fri ? "pearls" : "dust" }, data = { dc };
  if (nb) dc.nb = nb;
  if (won && (k === "duck" || k === "baby")) data.dcWear = { d: nextSchool(C.cls, R.d), k };   // 🏎️ the Racing Headband / 🥽 Swim Goggles tomorrow   // 🏎️ the Racing Headband tomorrow
  if (won && k === "neb" && nb) data.dcWear = { d: nextSchool(C.cls, R.d), k: "neb", nb };   // 👑 the Star Racer Crown tomorrow
  if (won && !(st.roomOwned || []).includes(c.room)) { data.roomOwned = (st.roomOwned || []).concat([c.room]); dc.first = 1; }   // 🏁 first win: a shelf decoration for My Room
  if (fri) { const kd = JSON.parse(JSON.stringify(st.kd || {})); kd.p = (Number(kd.p) || 0) + n; data.kd = kd; }
  else { const pl = JSON.parse(JSON.stringify(st.planet || {})); pl.dust = (Number(pl.dust) || 0) + n; pl.sv = (Number(pl.sv) || 0) + 1; data.planet = pl; }
  Object.assign(st, data); sig = ""; open = true;
  try { if (C.patch) await C.patch(data); } catch (e) {}
  dcSync(C);
}
function onClick(ev) {
  const b = ev.target.closest("[data-dc]"); if (!b || !C) return; const a = b.dataset.dc;
  if (a === "toggle") { open = !open; sig = ""; return dcSync(C); }
  if (a === "pop") { b.classList.add("popped"); setTimeout(() => b.classList.remove("popped"), 700); return; }   // 🫧 just for fun
  if (a.startsWith("cheer:")) { cheer = a === "cheer:me" ? 1 : 2; sig = ""; dcSync(C); setTimeout(() => { cheer = 0; sig = ""; dcSync(C); }, 900); return; }
  if (a === "celebrate") { boom(); const st = C.st; if (st.dc) { st.dc = Object.assign({}, st.dc, { cel: 1 }); if (C.patch && !C.preview) C.patch({ dc: st.dc }); } sig = ""; dcSync(C); }
}
function boom() {
  const st = C.st, k = (st.dc && st.dc.k) || "duck", won = st.dc && st.dc.won, L = document.createElement("div"); L.className = "dcboom" + (k === "neb" ? " stars" : "");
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
  if (stage === "ready") fx.innerHTML = k === "neb" ? nebScene(st, mine, stage) : k === "baby" ? babyScene(st, mine) : duckScene(st, mine, stage);
  // 🎬 Dec 3 (Ms. Ariana): "more like a video": a reel of camera shots with movie bars, quick cuts, slow motion and shakes
  if (stage === "play") { const shots = k === "neb" ? nebShots(st, mine) : k === "baby" ? babyShots(st, mine) : duckShots(st, mine);
    fx.innerHTML = '<div class="dcfx dcfx-' + k + ' s-play"><div class="fxreel"></div><i class="fxbars"></i><i class="fxvig"></i><button class="fxskip" data-dcf="skip">Skip ⏭</button></div>';
    let t = 0; shots.forEach(([html, ms, burst], i) => { fxT.push(setTimeout(() => { const r = fx.querySelector(".fxreel"); if (!r) return;
      r.innerHTML = '<div class="shot sh' + i + '">' + html + "</div>" + (i ? '<i class="fxcut"></i>' : ""); if (burst) fxBurst(k); }, t)); t += ms; });
    fxT.push(setTimeout(() => fxDraw("prize"), t)); }
  if (stage === "prize") { fx.innerHTML = '<div class="dcfx dcfx-' + k + ' s-prize"><div class="fxreel"><div class="shot still">' + (k === "neb" ? nebHero(st, mine) : k === "baby" ? babyHero(st, mine) : duckHero(st, mine)) + "</div></div><i class=\"fxvig\"></i>" + prizeHTML(st, mine, k) + "</div>"; }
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
  const L = document.createElement("div"); L.className = "dcboom" + (k === "neb" ? " stars" : k === "baby" ? " bubbles" : "");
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
  if (mine.won && k === "baby") chips.push(chip(WEAR.baby.img, "Swim Goggles", "Your companion wears them tomorrow!", "wear"));
  if (mine.won && k === "neb") chips.push(chip(NEB_CROWN, "Star Racer Crown", nm + " wears it tomorrow and follows you all day!", "wear"));
  if (mine.won && mine.first) chips.push(chip("assets/room/" + c.room + ".webp", c.roomName, "New for My Room (shelf spot)!", "room"));
  const bn = esc(babyOf(st).name);
  const t = k === "neb" ? (mine.won ? "YOU BEAT " + nm.toUpperCase() + "!" : "YOU LANDED!") : k === "baby" ? (mine.won ? "YOU BEAT " + bn.toUpperCase() + "!" : "YOU MADE IT!") : (mine.won ? "YOU BEAT THE DUCK!" : "YOU FINISHED!");
  const sub = mine.won ? "120 XP and all 3 rings, and you got there first!" : k === "neb" ? nm + " got to the pad first this time. Race again soon!" : k === "baby" ? bn + " got to the clam first this time. Race again soon!" : "The duck got there first this time. Beat him next time!";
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
export function dcScreen(cls) {
  const k = dcToday(cls); if (!k) return ""; const fri = isFri(azToday()), c = CHALLENGES[k], rw = "<li>Win: <b>+" + c.win + (fri ? " Pearls" : " Stardust") + "</b> · Finish: <b>+" + c.fin + (fri ? " Pearls" : " Stardust") + "</b></li>";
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

/* ---------- 📣 next morning's Shoutouts ---------- */
export function dcShoutGroups(kids, cls, d) {
  const k = dcPlan(cls, d); if (!DC_ON() || !CHALLENGES[k]) return [];
  const L = (kids || []).filter(s => s.dc && s.dc.d === d && s.dc.fin), dn = s => s.name;
  const won = L.filter(s => s.dc.won), fin = L.filter(s => !s.dc.won);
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
export function dcCard(cls, students, live) {
  if (!DC_ON()) return "";
  const today = azToday(), k = dcToday(cls), kids = (students || []).filter(s => !s.isTeacher && s.companionId);
  const fin = kids.filter(s => s.dc && s.dc.d === today && s.dc.fin), won = fin.filter(s => s.dc.won);
  const dl = d => d === today ? "Today" : new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  return '<div class="card mxcard dccardc' + (live ? " live" : "") + '" id="dcCard"><div class="card-head"><h2>\u{1F3C1} Daily Challenge</h2><span class="fact">' + (k ? esc(CHALLENGES[k].name) + " today" : "none today") + "</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">Pick a challenge for each day. It shows in Morning mode (after the Warm-up) and on the left side of every student’s page all day.</p>' +
    (k ? '<p style="margin:0 0 8px;"><b>Today so far:</b> ' + won.length + " " + esc(CHALLENGES[k].beat) + " · " + (fin.length - won.length) + " finished · " + (kids.length - fin.length) + " still racing</p>" : "") +
    '<div class="brplan">' + planDays(cls).map(d => { const v = dcPlan(cls, d); return '<div class="brpd' + (v ? " on" : "") + '"><span class="brpdd">' + dl(d) + '</span><select class="mxin" data-dcplan="' + d + '"><option value="">No challenge</option>' +
      Object.entries(CHALLENGES).map(([key, c]) => { const off = key === "baby" && !(cls && cls.axoOn) && v !== key;   // 🫧 needs the Bubble's Baby tab on
        return '<option value="' + key + '"' + (v === key ? " selected" : "") + (off ? " disabled" : "") + ">" + esc(c.name) + (off ? " (turn on Bubble’s Baby first)" : "") + "</option>"; }).join("") + "</select></div>"; }).join("") + "</div></div>";
}
if (typeof document !== "undefined") document.addEventListener("change", ev => {
  const s = ev.target && ev.target.dataset && ev.target.dataset.dcplan; if (!s || !TC) return;
  const v = ev.target.value; TC.save({ ["dcp." + s]: v || null }, v ? "\u{1F3C1} " + CHALLENGES[v].name + " is set for " + (s === azToday() ? "today" : s) + "." : "No challenge that day.");
});
