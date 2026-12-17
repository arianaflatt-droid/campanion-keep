/* ---------- 🎄 Grinch-a-Duck Showdown (Jingle Jam, Dec 1–11 2026, Ms. Ariana) ----------
   Replaces the class boss battle with a ONE-ON-ONE fight: each student battles their own Grinch-a-Duck with the same fast
   tap-to-attack arcade fight as Turducken's Revenge (one 20-second round per ⚡ energy; 1 ⚡ per 10 XP on event days).
   One big fight in 3 phases: Toy Workshop → Snowy Rooftops (snow splats) → MEGA (falling presents, faster attacks).
   🎁 Presents: every round rescues presents (1 per 500 damage + each good present caught). They add up for the WHOLE class.
   • A student who beats their Grinch-a-Duck: 100 presents (currency) + a "We Beat the Grinch-a-Duck" sticker, sent to
     Ms. Ariana's prize list (spinLog, like the vault prizes). After that their rounds keep rescuing presents for the class.
   • When the class rescues the goal (cls.gshow.goal, default 8,000), the console marks the Grinch-a-Duck beaten for the
     class (cls.grinchDefeated, so the Reindeer Antlers, Hot Cocoa and Grinch-a-Duck sidekick unlock as before) and puts
     "🦆 holiday outfit for our class Duck" on her prize list.
   Class switch: cls.gshow = { on, id, from, to, goal, goalAt, outfitDone }. Student save: gs = { id, used, hp, beat, pr, pw{}, rounds }.
   Classmates' totals come from their public cards (gs isn't private), so no extra reads. One save per round. */
import { esc, SEASON, companionOf } from "./game.js?v=20261217e";
import { azToday } from "./collect.js?v=20261217e";
import { subFor } from "./teams.js?v=20261217e";
import { adventEarned } from "./advent.js?v=20261217e";
import { portalDay, ringPass, mondayOf, ringDay, SUB_REQ } from "./doors.js?v=20261217e";

export const PER_ENERGY = 30, ROUND_SEC = 20, GS_HP = 75000, PER_PRESENT = 250;   // Dec 1: 75,000 HP so a student with full days (120 XP + 3 rings) beats him by about Dec 8; rounds only come from full days
const A = "assets/heist/", J = "assets/jingle/";
const G = "assets/gshow/";   // 🎬 cutscene + story art (each picture falls back to existing art until it's uploaded)
// Nov 30 (Ms. Ariana): ONE place, one fight (no MEGA, no extra stages). Its own background (falls back to the frozen lake until uploaded).
const BG = G + "bg-courtyard.webp", BG_FB = A + "bg-lake.webp";
const PH = [{ n: 1, name: "The Frozen Courtyard", bg: BG, fb: BG_FB, boss: A + "gd-angry.webp", atk: 3.0, say: "Too much CHEER! I froze your tree and took EVERY present! Come and get them, if you can!" }];
const RESCUE = { n: 2, name: "Present Hunt", bg: BG, fb: BG_FB, boss: A + "gd-base.webp", atk: 3.0, say: "Okay, okay, you beat me! But I hid the rest of the presents. Help your class find them all, and I'll come to the class party!" };
// 🎬 the story: an opening cutscene (the first time a student opens the Showdown) and an ending (when they beat their Grinch-a-Duck)
const OPEN = [
  { img: G + "cs-open-1.webp", fb: A + "bg-workshop.webp", t: "It's the first night of December in Companion Keep. Our class Christmas tree is glowing, and the presents are piled up high…" },
  { img: G + "cs-open-2.webp", fb: A + "gd-angry.webp", t: "Then an icy wind blows in. Riding a snow cloud is… the GRINCH-A-DUCK! “Too much cheer! TOO MUCH CHEER!”" },
  { img: G + "cs-open-3.webp", fb: J + "grinch-sack.webp", t: "With one freezing QUACK, he turns the tree to ice and sucks every single present into his giant sack!" },
  { img: G + "cs-open-4.webp", fb: A + "gd-base.webp", t: "He can't fight all of us at once, so he's coming after each of you, ONE ON ONE. Beat your Grinch-a-Duck, and every present you knock loose goes back under OUR tree!" }
];
const END = [
  { img: G + "cs-end-1.webp", fb: A + "gd-angry.webp", t: "One last SUPER SMACK! The Grinch-a-Duck spins… and spins… and flops into the snow. His sack bursts open!" },
  { img: G + "cs-end-2.webp", fb: A + "gd-peek.webp", t: "He sniffles. “Nobody ever invites me to the Christmas party… so I take everyone's presents instead.”" },
  { img: G + "cs-end-3.webp", fb: A + "present-good.webp", t: "You hand him a present of his very own. His frozen little heart starts to glow… and grows THREE sizes!" },
  { img: G + "cs-end-4.webp", fb: J + "grinchaduck-sidekick.webp", t: "“Help your class find the rest of the presents,” he quacks, “and I'll bring the hot cocoa to the class party!”" }
];
const STICKER = "\u{1F3F7}️ “We Beat the Grinch-a-Duck” sticker";

/* ---------- state ---------- */
export const gsOn = cls => !!(cls && cls.gshow && cls.gshow.on && cls.gshow.id);
const win = cls => { const r = (cls && cls.gshow) || {}; return { from: r.from || "2026-12-01", to: r.to || "2026-12-11" }; };
export const gsGoal = cls => Math.max(1, Number(((cls && cls.gshow) || {}).goal) || 6000);
const shiftDay = (iso, n) => { const [y, m, d] = iso.split("-").map(Number), x = new Date(y, m - 1, d + n); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
function eventDays(cls) { const { from, to } = win(cls), today = azToday(), out = []; for (let d = from; d <= to && d <= today && out.length < 40; d = shiftDay(d, 1)) out.push(d); return out; }
export const gsStarted = cls => gsOn(cls) && azToday() >= win(cls).from;
const gsEnded = cls => azToday() > win(cls).to;
export function gsOf(st, cls) { const r = st && st.gs, id = cls && cls.gshow && cls.gshow.id; return r && r.id === id ? r : { id }; }
const dayXP = (st, d) => { const h = ((st && st.xpHist) || {})[d] || {}; return Math.max(Number(h.d) || 0, Number(h.l) || 0, Number(h.mo) || 0); };
const subOn = (st, cls, d, k) => Number((((((st && st.xpHist) || {})[d]) || {}).sub || {})[subFor(cls, st, k, d)]) || 0;
export function gsStock(st, cls) {
  const r = gsOf(st, cls), pw = r.pw || {}, days = eventDays(cls);
  let en = (Number(st && st.extraAttacks) || 0) + (Number(r.bonus) || 0),   // 🎡 + Free Attacks from the Present Wheel (gs.bonus)
    pie = 0, shield = 0, cry = 0, rage = 0;   // 🛍️ each 'Attack the Grinch-a-Duck' from the Jingle Shop = 1 extra round
  days.forEach(d => { if (fullDay(st, cls, d)) en += Math.floor(dayXP(st, d) / PER_ENERGY); pie += Math.floor(subOn(st, cls, d, "m") / 25); shield += Math.floor(subOn(st, cls, d, "r") / 25); cry += Math.floor(subOn(st, cls, d, "l") / 25); if (dayXP(st, d) >= 120) rage++; });
  return { energy: Math.max(0, en - (Number(r.used) || 0)), pie: Math.max(0, pie - (Number(pw.pie) || 0)), shield: Math.max(0, shield - (Number(pw.shield) || 0)),
    cry: Math.max(0, cry - (Number(pw.cry) || 0)), rage: Math.max(0, rage - (Number(pw.rage) || 0)), coco: Math.max(0, (Number(st && st.brews) || 0) - (Number(pw.coco) || 0)) };
}
// 📅 Dec 1: a round-earning day = 120 XP AND all 3 rings closed (same check as the Advent Calendar)
/* 🩹 Dec 4 (Ms. Ariana): "some can't fight even after 120 + rings". A full day now also counts when the Checklist/Vault check says
   so (their own ring rows), when she skipped their rings that week (💎 Skip rings), or when she marked it a Full day. */
const fullDay = (st, cls, d) => { const h = ((st && st.xpHist) || {})[d]; if (!h) return false; if (h.full || h.h) return true;
  if (adventEarned(st, cls, d)) return true; const P = portalDay(st, cls, d); if (P.ok) return true;
  return P.total >= P.goal && ringPass(st, cls, mondayOf(d)); };
/* 🧝 Dec 8 (Ms. Ariana): "some students can't click fast enough to beat it by the 11th". ELF HELPERS: every round does at least
   enough damage to beat their Grinch-a-Duck by the last day IF they keep having full days. Their floor = HP left ÷ the rounds they
   can still get (⚡ they have now + 4 for each school day left that isn't counted yet). A round below it gets the elves' help at
   the end ("🧝 The Christmas Elves helped! +X"). Fast tappers past the floor get nothing extra. Off with cls.gshow.elf = false. */
const EST_PER_DAY = 4;   // a 120 XP full day = 4 rounds
export const gsElfOn = cls => !(cls && cls.gshow && cls.gshow.elf === false);
/* 🦆 Dec 9 (Ms. Ariana): "the Grinch-a-Duck still isn't being beaten within 17 attacks; some students just click not a lot".
   A hard promise on top of the elves: EVERY student beats theirs by their 17th round, however slowly they tap. Each round does at
   least (HP left ÷ rounds left of the 17); the 17th round always finishes him. This one stays on even if the elves are off. */
export const GS_MAX_ROUNDS = 17;
const roundsDone = r => Math.max(0, Number(r.rounds) || 0);
export function gsElfFloor(st, cls) {
  const r = gsOf(st, cls); if (r.beat) return 0;
  const hp = GS_HP - done0(r); if (hp <= 0) return 0;
  const cap = Math.ceil(hp / Math.max(1, GS_MAX_ROUNDS - roundsDone(r)) / 10) * 10;
  return Math.max(cap, gsElfOld(st, cls, r, hp));
}
function gsElfOld(st, cls, r, hp) {
  if (!gsElfOn(cls)) return 0;
  const today = azToday(), to = win(cls).to; let days = 0;
  for (let d = today; d <= to && days < 40; d = shiftDay(d, 1)) { const w = new Date(d + "T12:00:00").getDay(); if (!w || w === 6 || ((cls.offDays || {})[d])) continue; if (d === today && fullDay(st, cls, d)) continue; days++; }
  const est = Math.max(1, gsStock(st, cls).energy + EST_PER_DAY * days);
  return Math.ceil(hp / est / 10) * 10;
}
// 🔍 why a day did / didn't give rounds (for the console table)
export function gsDayWhy(st, cls, d) {
  const h = ((st && st.xpHist) || {})[d]; if (!h) return { ok: false, t: d === azToday() ? "today: not yet" : "no XP saved" };
  if (fullDay(st, cls, d)) return { ok: true, t: Math.floor(dayXP(st, d) / PER_ENERGY) + " ⚡" };
  const P = portalDay(st, cls, d), short = P.rings.filter(r => r.have < r.need).map(r => r.name + " " + r.have + "/" + r.need);
  return { ok: false, t: (P.total < P.goal ? P.total + " XP" : "") + (P.total < P.goal && short.length ? " · " : "") + short.join(", ") };
}
const ANTLER = 3;   // 🦌 wearing the Reindeer Antlers: +3 damage on every tap
const done0 = r => Math.min(GS_HP, Number(r.hp) || 0);
export const gsBeaten = (st, cls) => !!gsOf(st, cls).beat;
const phaseAt = () => PH[0];
// the class total: everyone's rescued presents (classmates from their public cards, this student from their own save)
export function gsClass(cls, students, me) {
  const id = cls && cls.gshow && cls.gshow.id; let total = 0, beat = 0, n = 0;
  (students || []).forEach(s => { if (!s || s.isTeacher || !s.companionId) return; const x = me && s.id === me.id ? me : s, r = x.gs && x.gs.id === id ? x.gs : null; n++; if (r) { total += Number(r.pr) || 0; if (r.beat) beat++; } });
  if (me && !(students || []).some(s => s && s.id === me.id)) { const r = gsOf(me, cls); total += Number(r.pr) || 0; if (r.beat) beat++; n++; }
  return { total, beat, n, goal: gsGoal(cls), done: total >= gsGoal(cls) || !!(cls && cls.gshow && cls.gshow.goalAt) };
}
const cur = () => SEASON.cur || "presents";
/* 🥪 Dec 2 (Ms. Ariana): Lunch Buddy assist. A student who beat their Grinch-a-Duck can send their Grinch-a-Duck Lunch Buddy
   to help ONE classmate who isn't done yet, once a day. The classmate's next round gets the buddy: it pops in and does a
   "Snack Smack" every 1.5 seconds and every tap hits +5 harder. Saved on the helper (gs.help = { d, to }) and on the
   classmate when they use it (gs.hu = [helper id + day]); classmates see each other's gs on the public cards (no new reads). */
const BUDDY = J + "grinchaduck-sidekick.webp", BUDDY_HIT = 80, BUDDY_EVERY = 1500, BUDDY_TAP = 5;
const first = s => String((s && s.name) || "A classmate").split(" ")[0];
const gsId = cls => cls && cls.gshow && cls.gshow.id;
function buddiesFor(me, cls, students) {
  const id = gsId(cls), used = (gsOf(me, cls).hu || []);
  return (students || []).filter(s => s && s.id !== me.id && s.gs && s.gs.id === id && s.gs.help && s.gs.help.to === me.id && s.gs.help.d)
    .map(s => ({ key: s.id + ":" + s.gs.help.d, name: first(s) })).filter(b => !used.includes(b.key));
}
function helpTargets(me, cls, students) {
  const id = gsId(cls);
  return (students || []).filter(s => s && !s.isTeacher && s.companionId && s.id !== me.id && !(s.gs && s.gs.id === id && s.gs.beat))
    .map(s => ({ s, hp: s.gs && s.gs.id === id ? Math.min(GS_HP, Number(s.gs.hp) || 0) : 0 })).sort((a, b) => b.hp - a.hp || String(a.s.name).localeCompare(String(b.s.name)));
}
const helpedToday = (me, cls) => { const h = gsOf(me, cls).help; return h && h.d === azToday() ? h : null; };
const dayLabel = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); };
const classBar = (cls, students, me) => { const c = gsClass(cls, students, me), pct = Math.min(100, c.total / c.goal * 100);
  return '<div class="gsclass"><b>\u{1F381} Class presents rescued: ' + c.total.toLocaleString() + " / " + c.goal.toLocaleString() + "</b>" + '<span class="gsbar"><i style="width:' + pct.toFixed(1) + '%"></i></span>' +
    "<small>" + (c.done ? "\u{1F389} WE DID IT! The class beat the Grinch-a-Duck! A holiday outfit for our class Duck is on the way!" : "Class presents unlock: 25% Reindeer Antlers · 50% Hot Cocoa · 75% Grinch-a-Duck sidekick · " + c.goal.toLocaleString() + " a holiday outfit for our class Duck!") +
    " · " + c.beat + " of " + c.n + " have beaten their Grinch-a-Duck.</small></div>"; };

/* ---------- Checklist card + Battle tab card + Morning Checklist step ---------- */
export function gshowCard(st, cls, students) {
  if (!gsOn(cls) || !st) return "";
  const k = gsStock(st, cls), r = gsOf(st, cls), left = GS_HP - done0(r);
  if (!gsStarted(cls)) return '<div class="card rvcard gscard"><img class="rvcard-tk" src="' + A + 'gd-angry.webp" alt=""><div class="rvcard-txt"><h3>\u{1F384} Grinch-a-Duck Showdown!</h3><p>The Grinch-a-Duck strikes on <b>' + dayLabel(win(cls).from) + "</b>! Get ready…</p></div></div>";
  // 🎄 Dec 1: the card matches the Showdown art (courtyard, the Grinch-a-Duck, presents, the Checklist's sparkly tube)
  const c = gsClass(cls, students, st), pct = Math.min(100, c.total / c.goal * 100), hpPct = Math.max(0, left / GS_HP * 100);
  const gd = r.beat ? G + "gd-defeated.webp" : left < GS_HP / 2 ? G + "gd-nervous.webp" : A + "gd-angry.webp";
  const stat = (img, n, lab) => '<div class="gscstat"><img src="' + img + '" alt="" onerror="this.remove()"><b>' + n + "</b><small>" + lab + "</small></div>";
  const ms = [25, 50, 75, 100].map(m => '<i class="' + (pct >= m ? "on" : "") + '" style="left:' + m + '%"><img src="' + (m === 100 ? G + "ms-outfit.webp" : G + "p-" + (m / 25) + ".webp") + '" alt="" onerror="this.remove()"></i>').join("");
  return '<div class="card gscard2" style="background-image:linear-gradient(90deg,rgba(6,20,40,.25),rgba(6,16,30,.8) 42%),url(' + BG + "),url(" + BG_FB + ')">' +
    '<div class="gsc-boss"><img src="' + gd + '" alt="" onerror="this.src=\'' + A + 'gd-angry.webp\'">' + (r.beat ? '<span class="gsc-won">\u{1F3C6} BEATEN!</span>' : '<span class="gsc-hp2"><span class="tube gstube"><span class="tfill" style="width:' + Math.max(2, hpPct).toFixed(1) + '%"><i class="tshine"></i></span><span class="tlabel">' + left.toLocaleString() + " HP</span></span></span>") + "</div>" +
    '<div class="gsc-main"><div class="gsc-plaque"><small>JINGLE JAM · DEC 1–11</small><b>Grinch-a-Duck Showdown</b></div>' +
    '<div class="gsc-stats">' + stat("assets/ui/ck/streak-flame.webp", k.energy, k.energy === 1 ? "round ready" : "rounds ready") + stat(G + "p-1.webp", Number(r.pr) || 0, "presents you rescued") + stat(G + "p-3.webp", c.beat + " / " + c.n, "beat theirs") + "</div>" +
    '<div class="gsc-class"><div class="gsc-ct"><b>\u{1F381} Class presents: ' + c.total.toLocaleString() + " / " + c.goal.toLocaleString() + "</b><small>" + (c.done ? "\u{1F389} WE DID IT! Holiday outfit for our class Duck!" : "Goal: a holiday outfit for our class Duck + Antlers, Hot Cocoa & the sidekick") + "</small></div>" +
    '<div class="gsc-bar"><span class="tube gstube"><span class="tfill" style="width:' + Math.max(2, pct).toFixed(1) + '%"><i class="tshine"></i></span></span>' + ms + "</div></div>" +
    (gsEnded(cls) ? '<p class="gsc-tip">The Showdown is over. Thank you for every present you saved!</p>' :
      '<div class="gsc-go"><button class="gshgo' + (k.energy ? "" : " off") + '" data-gs="open"><span>' + (r.beat ? "\u{1F381} RESCUE PRESENTS!" : "⚔️ BATTLE!") + "</span><small>" + (k.energy ? "Tap to play" : "Open it to see your Grinch-a-Duck") + "</small></button>" +
      '<p class="gsc-tip">\u{1F4C5} Full days (120 XP + all 3 rings) give rounds: every 30 XP = 1 ⚡. Rings give power-ups!</p></div>') + "</div></div>";
}
export function gshowTodo(st, cls) {
  if (!gsStarted(cls) || gsEnded(cls)) return null;
  const k = gsStock(st, cls), r = gsOf(st, cls);
  return { text: k.energy ? k.energy + " ⚡ energy ready: " + (r.beat ? "rescue presents for the class!" : "battle your Grinch-a-Duck!") : "Hit 120 XP and close all 3 rings: each 30 XP of a full day = 1 round.", done: !k.energy };
}

/* ---------- the event screen (its own layer, so page redraws never interrupt a fight) ---------- */
let C = null, view = null, root = null;
export const gshowBusy = () => !!view;
function rootEl() { if (!root) { root = document.createElement("div"); root.id = "gsroot"; root.insertAdjacentHTML("beforeend", ""); document.body.appendChild(root); root.addEventListener("pointerdown", onDown); root.addEventListener("click", onClick); } return root; }
// 📺 Morning / Afternoon mode's Battle step: open the student's own Showdown (never interrupts a fight that's already going)
export function gsOpenNow() { if (!C || !gsStarted(C.cls) || view || isPaused()) return false; if (C.st && !seenOpen(C.st, C.cls)) playCut("open"); else { view = "hub"; drawHub(); } return true; }
/* ⏸️ Dec 4 (Ms. Ariana): while Morning or Afternoon mode is on (any step but the Battle step), the Showdown pauses on the student's
   screen: a round in progress freezes (the clock and the Grinch-a-Duck stop) and the Showdown is hidden so they see her screen, and
   the BATTLE buttons wait (a tap says it's paused). When she ends the mode (or reaches the Battle step) the round picks up right where it stopped. */
let pausedAt = 0;
const T_KEYS = ["t0", "end", "cryUntil", "last", "nextAtk", "tele", "budT", "giftT", "stunUntil", "cocoUntil"];
export const gsPaused = () => !!pausedAt;
function setPause(on) {
  if (on && !pausedAt) { pausedAt = now(); cancelAnimationFrame(raf); if (root) root.classList.add("gspaused"); return; }
  if (!on && pausedAt) { const dt = now() - pausedAt + 1200; pausedAt = 0; if (root) root.classList.remove("gspaused");   // + 1.2 s to get ready
    if (F && !F.over) { T_KEYS.forEach(k => { if (Number(F[k]) > 0) F[k] += dt; }); (F.splats || []).forEach(x => { if (x && Number(x.t) > 0) x.t += dt; }); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); } }
}
/* 🐞 Dec 10 (Ms. Ariana): a student was told "paused" after she had ended Morning/Afternoon mode. The paused flag was only refreshed when the
   whole page redrew, and some screens skip that redraw, so it could get stuck. Now it's checked fresh from the class every time (C.isPaused),
   and a 3-second check un-freezes a round as soon as the mode ends. */
const isPaused = () => { if (!C) return false; try { return C.isPaused ? !!C.isPaused() : !!C.pause; } catch (e) { return !!C.pause; } };
if (typeof window !== "undefined") setInterval(() => { if (C && view) setPause(isPaused()); else if (pausedAt && !isPaused()) setPause(false); }, 3000);
export function gshowSync(c) {
  C = c; setPause(isPaused() && !!view);
  if (view && !gsOn(c.cls)) { view = null; F = null; }
  if (view === "hub") drawHub();
  if (!view && root) root.innerHTML = "";
}
if (typeof document !== "undefined") document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest('[data-gs="open"]'); if (b && C && isPaused()) { if (C.flash) C.flash("\u23F8\uFE0F The Showdown is paused while Ms. Ariana has Morning/Afternoon mode on. Look at the big screen!"); return; } if (b && C && gsStarted(C.cls)) { if (C.st && !seenOpen(C.st, C.cls)) playCut("open"); else { view = "hub"; drawHub(); } } });

function stockRow(k) {
  return '<div class="rvstock"><span title="Energy">⚡ <b>' + k.energy + "</b></span><span title=\"Snowball Bombs (25 Math each)\">❄️ <b>" + k.pie + "</b></span>" +
    '<span title="Cocoa Shields (25 Reading each)">☕ <b>' + k.shield + '</b></span><span title="Jingle Blasts (25 Language each)">\u{1F514} <b>' + k.cry + "</b></span>" +
    '<span title="Holiday Spirit (each 120 XP day)">\u{1F384} <b>' + k.rage + "</b></span></div>";
}
function buddyPanel(st, cls) {
  if (gsEnded(cls)) return "";
  const h = helpedToday(st, cls);
  if (h) { const to = (C.students || []).find(s => s.id === h.to), usedIt = to && to.gs && (to.gs.hu || []).includes(st.id + ":" + h.d);
    return '<div class="gsbudsent"><img src="' + BUDDY + '" alt=""><div><b>' + (usedIt ? "\u{1F389} Your Lunch Buddy helped " + esc(first(to)) + "!" : "\u{1F96A} Your Lunch Buddy is on the way to " + esc(first(to)) + "!") + "</b><small>You can send it again tomorrow.</small></div></div>"; }
  if (!helpTargets(st, cls, C.students).length) return "";
  return '<button class="gsbudbtn" data-gs="buddy"><img src="' + BUDDY + '" alt=""><span><b>\u{1F96A} Send your Lunch Buddy!</b><small>Help a classmate who hasn\u2019t beaten theirs yet (once a day)</small></span></button>';
}
function drawBuddyPick() {
  const L = helpTargets(C.st, C.cls, C.students);
  let h = '<div class="rvover gshub gsbudpick" style="background-image:linear-gradient(180deg,rgba(6,20,40,.6),rgba(6,16,30,.94) 70%),url(' + BG + "),url(" + BG_FB + ')"><div class="rvtop"><b>\u{1F96A} Send your Lunch Buddy</b><button class="btn ghost small" data-gs="hub">\u2190 Back</button></div>' +
    '<div class="gsbphead"><img src="' + BUDDY + '" alt=""><p>Who needs help? Your Lunch Buddy will jump into their <b>next round</b> with Snack Smacks, and every tap they make hits harder!</p></div><div class="gsbplist">' +
    L.map(({ s, hp }) => { const pct = Math.max(1, (GS_HP - hp) / GS_HP * 100); return '<button class="gsbpone" data-gs="send:' + esc(s.id) + '"><b>' + esc(s.name) + '</b><span class="gsbphp"><i style="width:' + pct.toFixed(1) + '%"></i></span><small>' + (GS_HP - hp).toLocaleString() + " HP left</small></button>"; }).join("") + "</div></div>";
  rootEl().innerHTML = h;
}
// 🖼️ Dec 2 (Ms. Ariana): pictures instead of emojis on the hub (her new art in assets/gshow/, a stand-in shows until it's uploaded)
const HP = (k, fb, cl) => '<img class="' + (cl || "gshpic") + '" src="' + G + k + '.webp" alt="" onerror="this.onerror=null;this.src=\'' + fb + '\'">';
const PWP = { en: ["pw-rounds", "assets/battle/fx-electric.webp"], pie: ["pw-snowball", "assets/battle/fx-ice.webp"], shield: ["pw-shield", "assets/battle/st-shield.webp"],
  cry: ["pw-bell", "assets/battle/crit-burst.webp"], rage: ["pw-spirit", "assets/jingle/mini-tree.webp"], coco: ["pw-cocoa", "assets/gear/hot-cocoa.webp"] };
const pwPic = k => HP(PWP[k][0], PWP[k][1], "gshpwimg");
function drawHub() {
  if (!C || !C.st) return;
  const st = C.st, cls = C.cls, r = gsOf(st, cls), k = gsStock(st, cls), d = done0(r), p = r.beat ? RESCUE : phaseAt(d), left = GS_HP - d;
  const c = gsClass(cls, C.students, st), pct = Math.min(100, c.total / c.goal * 100), hpPct = left / GS_HP * 100;
  const pic = (src, fb, cl) => '<img class="' + (cl || "") + '" src="' + src + '" alt="" onerror="this.onerror=null;this.src=\'' + fb + '\'">';
  const boss = r.beat ? pic(G + "gd-defeated.webp", A + "gd-base.webp", "gshgd") : left < GS_HP / 2 ? pic(G + "gd-nervous.webp", A + "gd-peek.webp", "gshgd") : pic(A + "gd-angry.webp", A + "gd-base.webp", "gshgd");
  const tile = (ic, n, name, how, cl) => '<div class="gshpw' + (n ? "" : " zero") + (cl ? " " + cl : "") + '"><span class="gshic">' + ic + "</span><b>" + n + "</b><em>" + name + "</em><small>" + how + "</small></div>";
  const ms = [25, 50, 75, 100].map(m => '<i class="' + (pct >= m ? "on" : "") + '" style="left:' + m + '%">' + (m === 100 ? pic(G + "ms-outfit.webp", "assets/xmas/outfit-holly.webp") : pct >= m ? pic(MS_ITEMS[m][1], "assets/xmas/ic-present.webp") : pic(G + "p-" + (m / 25) + ".webp", "assets/xmas/ic-present.webp")) +
    (m < 100 && gsMsPrize(cls, m) ? '<small class="gshmsl">' + (pct >= m ? esc(gsMsPrize(cls, m)) : "?") + "</small>" : "") + "</i>").join("");   // 🎁 Dec 3: the milestone's prize shows once it's reached
  let h = '<div class="rvover gshub" style="background-image:linear-gradient(180deg,rgba(6,20,40,.55),rgba(6,16,30,.92) 70%),url(' + BG + "),url(" + BG_FB + ')"><div class="rvtop"><b>\u{1F384} Grinch-a-Duck Showdown</b><button class="btn ghost small" data-gs="close">✕</button></div><div class="gshwrap">';
  { const ef = gsElfFloor(st, cls); if (ef && !gsEnded(cls)) h += '<div class="gsbudnote gself"><span class="gselfic">\u{1F9DD}</span><div><b>The Christmas Elves are helping you!</b><small>Every round does at least <b>' + ef.toLocaleString() + " damage</b>, even if you can\u2019t tap super fast. You\u2019ll beat him by your <b>" + GS_MAX_ROUNDS + "th round</b> at the latest (" + Math.max(1, GS_MAX_ROUNDS - roundsDone(gsOf(st, cls))) + " to go)!</small></div></div>"; }
  { const B = r.beat ? [] : buddiesFor(st, cls, C.students); if (B.length) h += '<div class="gsbudnote"><img src="' + BUDDY + '" alt=""><div><b>\u{1F96A} ' + esc(B[0].name) + " sent their Lunch Buddy to help you!</b><small>Your next round, the Lunch Buddy jumps in with Snack Smacks and every tap hits harder." + (B.length > 1 ? " (" + B.length + " buddies waiting: one per round)" : "") + "</small></div></div>"; }
  h += '<div class="gshhero"><div class="gshboss"><div class="gshbubble">“' + esc(p.say) + "”</div>" + boss + "</div>";
  h += '<div class="gshpanel">' + (r.beat
    ? '<div class="gshwon">' + HP("ic-trophy", A + "trophy-golden.webp", "gshwonimg") + '<div><b>You beat your Grinch-a-Duck!</b><small>Your sticker is on its way from Ms. Ariana.</small></div></div>' +
      '<div class="gshmine"><img src="assets/xmas/ic-present.webp" alt=""><div><b>' + (Number(r.pr) || 0) + '</b><small>presents YOU rescued</small></div></div><p class="gshtip">Keep going! Every round still rescues presents for the class.</p>' + buddyPanel(st, cls)
    : '<small class="gshlab">YOUR GRINCH-A-DUCK</small><div class="gshhp"><i style="width:' + Math.max(hpPct, 1).toFixed(1) + '%"></i><b>' + left.toLocaleString() + " HP</b></div>" +
      '<div class="gshmine"><img src="assets/xmas/ic-present.webp" alt=""><div><b>' + (Number(r.pr) || 0) + '</b><small>presents you rescued</small></div></div><p class="gshtip">Your hits are saved after every round. Beat him for 100 ' + esc(cur()) + " + a real sticker!</p>") +
    (gsEnded(cls) ? '<p class="gshtip">The Showdown is over.</p>' : '<button class="gshgo' + (k.energy ? "" : " off") + '" data-gs="fight"' + (k.energy ? "" : " disabled") + ">" + HP("btn-fight", "assets/quest/gear/5-sword.webp", "gshgoimg") + "<span>" + (r.beat ? "RESCUE PRESENTS!" : "FIGHT!") + "</span><small>" + (k.energy ? k.energy + " round" + (k.energy === 1 ? "" : "s") + " ready" : "Hit 120 XP + all 3 rings for more rounds") + "</small></button>") +
    '<div class="gshstory"><button data-gs="story:open">' + HP("ic-film", G + "cs-open-1.webp", "gshsimg") + ' Watch the story</button>' + (r.beat ? '<button data-gs="story:end">' + HP("ic-film", G + "cs-end-1.webp", "gshsimg") + ' Watch the ending</button>' : "") + "</div></div></div>";
  h += '<div class="gshsec"><h3><span class="gshh">' + HP("ic-presents", "assets/xmas/ic-present.webp", "gshhimg") + 'Class presents rescued</span> <b>' + c.total.toLocaleString() + " / " + c.goal.toLocaleString() + '</b></h3><div class="gshbar"><span class="tube gstube"><span class="tfill" style="width:' + Math.max(2, pct).toFixed(1) + '%"><i class="tshine"></i></span></span>' + ms + "</div>" +
    "<p>" + (c.done ? "\u{1F389} WE DID IT! The class beat the Grinch-a-Duck! A holiday outfit for our class Duck is on the way!" : "25%: Reindeer Antlers · 50%: Hot Cocoa · 75%: the Grinch-a-Duck sidekick (for everyone who beat their own Grinch-a-Duck) · " + c.goal.toLocaleString() + ": a holiday outfit for our class Duck!") + " · " + c.beat + " of " + c.n + " have beaten theirs.</p></div>";
  h += '<div class="gshsec"><h3><span class="gshh">' + HP("ic-bag", J + "grinch-sack.webp", "gshhimg") + 'Your power-ups</span></h3><div class="gshpws">' +
    tile(pwPic("en"), k.energy, "Rounds", "full day: 1 per 30 XP", "en") + tile(pwPic("pie"), k.pie, "Snowball Bomb", "each 25 Math") + tile(pwPic("shield"), k.shield, "Cocoa Shield", "each 25 Reading") +
    tile(pwPic("cry"), k.cry, "Jingle Blast", "each 25 Language") + tile(pwPic("rage"), k.rage, "Holiday Spirit", "each 120 XP day") + tile(pwPic("coco"), k.coco, "Hot Cocoa", "from the Jingle Shop") + "</div>" +
    '<p class="gshrule"><b>Rounds come from FULL days:</b> 120 XP <b>and</b> all 3 rings closed. Then every 30 XP that day = 1 round (120 XP = 4 rounds).' + (C.st.antlersHat ? " Your Reindeer Antlers add +" + ANTLER + " to every tap!" : " Jingle Shop: Reindeer Antlers = +" + ANTLER + " every tap, Hot Cocoa = hot taps for 10 seconds, Attack = 1 extra round.") + "</p></div>";
  h += '<div class="gshsec"><h3><span class="gshh">' + HP("ic-howto", "assets/ui/ck/btn-paw.webp", "gshhimg") + 'How to play</span></h3><div class="gshhow"><div>' + HP("how-tap", A + "gd-angry.webp", "gshhowimg") + '<b>Tap him!</b><small>Every tap is a hit.</small></div><div>' + HP("how-combo", "assets/battle/crit-burst.webp", "gshhowimg") + '<b>Fill the combo</b><small>Keep tapping for a SUPER SMACK.</small></div>' +
    '<div>' + HP("how-dodge", "assets/battle/miss.webp", "gshhowimg") + '<b>DODGE!</b><small>When you see <b>!</b> tap DODGE for +50.</small></div><div>' + HP("how-presents", "assets/xmas/ic-present.webp", "gshhowimg") + '<b>Rescue presents</b><small>1 present for every ' + PER_PRESENT + " damage.</small></div></div></div>";
  rootEl().innerHTML = h + "</div></div>";
}
const confetti = () => Array.from({ length: 24 }, (_, i) => '<i style="left:' + (i * 4.2) + "%;animation-delay:" + (i % 6) * 0.15 + "s;background:" + ["#FFC94A", "#E63946", "#7CD66B", "#4AA3FF", "#FFFFFF", "#2E9E5A"][i % 6] + '"></i>').join("");

/* ---------- 🎬 cutscenes ---------- */
const LS = "ck-gs-open-";
const seenOpen = (st, cls) => { if (gsOf(st, cls).op) return true; try { return localStorage.getItem(LS + (cls.gshow && cls.gshow.id)) === "1"; } catch (e) { return false; } };
function playCut(which, then) { view = { cut: which, i: 0, then }; drawCut(); sfx(which === "end" ? "win" : "start"); }
function drawCut() {
  const V = view, L = V.cut === "end" ? END : OPEN, P = L[V.i];
  rootEl().innerHTML = '<div class="rvover gscut"><div class="gscutpic" style="background-image:url(' + P.fb + ')"><img src="' + P.img + '" alt="" onerror="this.remove()"></div>' +
    '<div class="gscutbox"><small>' + (V.cut === "end" ? "\u{1F3C6} THE END… OR IS IT?" : "\u{1F384} THE NIGHT THE GRINCH-A-DUCK FROZE CHRISTMAS") + " · " + (V.i + 1) + " / " + L.length + "</small><p>" + esc(P.t) + "</p>" +
    '<div class="row" style="gap:8px;justify-content:flex-end;"><button class="btn ghost small" data-gs="cutskip">Skip</button><button class="btn gold" data-gs="cutnext">' + (V.i < L.length - 1 ? "Next ▶" : V.cut === "end" ? "See my rewards!" : "⚔️ Let's go!") + "</button></div></div></div>";
}
function cutDone() { const t = view && view.then; if (view && view.cut === "open") { try { localStorage.setItem(LS + (C.cls.gshow && C.cls.gshow.id), "1"); } catch (e) {} } view = "hub"; if (t) t(); else drawHub(); }

/* ---------- the arcade fight ---------- */
let F = null, raf = 0;
const now = () => performance.now();
function startFight() {
  const st = C.st, cls = C.cls, r = gsOf(st, cls), k = gsStock(st, cls);
  if (!k.energy || gsEnded(cls)) return;
  const rescue = !!r.beat;
  F = { rescue, t0: now() + 1400, end: 0, dmg: 0, combo: 0, cryUntil: 0, rage: false, shield: false, last: 0, nextAtk: 0, tele: 0, dodged: false,
    d0: rescue ? 0 : done0(r), elf: rescue ? 0 : gsElfFloor(st, cls), elfAdd: 0, buddy: rescue ? null : (buddiesFor(st, cls, C.students)[0] || null), budT: 0, gifts: 0, splats: [], giftT: 0, stunUntil: 0, used: { pie: 0, shield: 0, cry: 0, rage: 0, coco: 0 }, cocoUntil: 0, k, over: false, ph: null };
  F.end = F.t0 + ROUND_SEC * 1000; F.ph = cph(); F.nextAtk = F.t0 + F.ph.atk * 1000;
  view = { fight: true }; drawFight(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); sfx("start");
}
const cph = () => (F.rescue ? RESCUE : phaseAt(F.d0 + F.dmg));
const left = () => (F.rescue ? Infinity : Math.max(0, GS_HP - F.d0 - F.dmg));
const mult = () => (F.rage ? 2 : 1) * (F.cryUntil > now() ? 2 : 1);
function drawFight() {
  const p = F.ph, k = F.k;
  let h = '<div class="rvover"><div class="rvtop"><b id="gsName">\u{1F384} ' + esc(p.name) + '</b><span class="gspr" id="gsPr">\u{1F381} 0</span><span class="rvtimer" id="gsT">' + ROUND_SEC + "</span></div>" +
    '<div class="rvstage g-gs" id="gsStage" style="background-image:url(' + p.bg + '), url(' + p.fb + ')">' +
    (F.rescue ? "" : '<div class="rvbar"><i id="gsHP"></i><span id="gsHPt"></span></div>') +
    '<div class="rvcombo"><i id="gsCombo"></i><span>\u{1F525} COMBO</span></div>' +
    '<button class="rvboss" id="gsBoss" data-gs="hit" aria-label="Hit the Grinch-a-Duck"><img id="gsBossImg" src="' + p.boss + '" alt="" draggable="false"></button>' +
    '<div class="rvwarn" id="gsWarn">!</div><div id="gsFx"></div>' +
    (F.buddy ? '<div class="gsbuddy" id="gsBuddy"><img src="' + BUDDY + '" alt=""><span>' + esc(F.buddy.name) + "\u2019s Lunch Buddy</span></div>" : "") +
    '<div class="rvcount" id="gsCount">' + esc(F.rescue ? "Find the hidden presents! Hit him and catch the good ones!" : p.say) + "</div></div>" +
    '<div class="rvbtns"><button class="rvdodge" data-gs="dodge">\u{1F4A8} DODGE</button>' +
    pwBtn("pie", "❄️", "Snowball Bomb", k.pie) + pwBtn("shield", "☕", "Cocoa Shield", k.shield) + pwBtn("cry", "\u{1F514}", "Jingle Blast", k.cry) + pwBtn("rage", "\u{1F384}", "Holiday Spirit", k.rage) + (k.coco ? pwBtn("coco", "\u2615", "Hot Cocoa", k.coco) : "") + "</div></div>";
  rootEl().innerHTML = h; paint();
}
function pwBtn(key, icon, name, n) { return '<button class="rvpw" data-gs="pw" data-k="' + key + '" id="gsPw-' + key + '"' + (n ? "" : " disabled") + ">" + icon + " " + name + ' <b id="gsPwN-' + key + '">' + n + "</b></button>"; }
const roundPresents = () => Math.floor(F.dmg / PER_PRESENT) + F.gifts;
function paint() {
  if (!F) return; const $ = id => document.getElementById(id);
  const t = $("gsT"), cb = $("gsCombo");
  if (!F.rescue) { const l = left(), hp = $("gsHP"); if (hp) hp.style.width = (l / GS_HP * 100).toFixed(1) + "%"; if ($("gsHPt")) $("gsHPt").textContent = l.toLocaleString() + " HP"; }
  if (cb) cb.style.width = Math.min(100, F.combo / 20 * 100) + "%";
  if ($("gsPr")) $("gsPr").textContent = "\u{1F381} " + roundPresents();
  const tl = Math.max(0, Math.ceil((F.end - Math.max(now(), F.t0)) / 1000)); if (t) t.textContent = now() < F.t0 ? ROUND_SEC : tl;
  ["pie", "shield", "cry", "rage"].forEach(k => { const n = F.k[k] - F.used[k], b = $("gsPw-" + k), e = $("gsPwN-" + k); if (e) e.textContent = n; if (b) b.disabled = n <= 0 || (k === "rage" && F.rage) || (k === "shield" && F.shield); });
  const stg = $("gsStage"); if (stg) { stg.classList.toggle("cry", F.cryUntil > now()); stg.classList.toggle("rage", F.rage); stg.classList.toggle("shield", F.shield); stg.classList.toggle("stun", F.stunUntil > now()); }
}
function newPhase() {   // crossed into the next phase mid-round: new place, new look, a big pop
  const p = cph(); if (p === F.ph) return; F.ph = p; const $ = id => document.getElementById(id);
  const s = $("gsStage"); if (s) s.style.backgroundImage = "url(" + p.bg + ")"; const bi = $("gsBossImg"); if (bi) bi.src = p.boss; const nm = $("gsName"); if (nm) nm.textContent = "\u{1F384} " + p.name;
  pop(p.n === 2 ? "❄️ TO THE ROOFTOPS!" : "\u{1F386} MEGA GRINCH-A-DUCK!", "big"); sfx("win");
}
function tick() {
  if (pausedAt) return;
  if (!F || F.over) return;
  const t = now(), $ = id => document.getElementById(id), b = $("gsBoss");
  if (t >= F.t0 && $("gsCount") && !F.go) { F.go = true; $("gsCount").textContent = "GO!"; setTimeout(() => { const c = $("gsCount"); if (c) c.style.display = "none"; }, 600); }
  if (t >= F.t0) {
    const sp = F.ph.atk;
    if (!F.tele && t >= F.nextAtk) { F.tele = t; F.dodged = false; const w = $("gsWarn"); if (w) w.classList.add("on"); if (b) b.classList.add("wind"); sfx("warn"); }
    if (F.tele && t - F.tele > 950) {
      const w = $("gsWarn"); if (w) w.classList.remove("on"); if (b) b.classList.remove("wind");
      if (F.dodged) { pop("DODGED! +50", "good"); addDmg(50, true); }
      else if (F.shield) { F.shield = false; pop("☕ BLOCKED!", "good"); sfx("block"); }
      else { F.combo = 0; pop("OUCH!", "bad"); sfx("ouch"); const s = $("gsStage"); if (s) { s.classList.add("hurt"); setTimeout(() => s.classList.remove("hurt"), 300); } }
      F.tele = 0; F.nextAtk = t + sp * 1000 * (0.8 + Math.random() * 0.4);
    }
    if (F.buddy && t - F.budT >= BUDDY_EVERY) { F.budT = t; addDmg(BUDDY_HIT, true); const fx = $("gsFx"), bd = $("gsBuddy");
      if (bd) { bd.classList.remove("smack"); void bd.offsetWidth; bd.classList.add("smack"); }
      if (fx) { const e = document.createElement("span"); e.className = "gsbudhit"; e.innerHTML = "\u{1F96A} SNACK SMACK! -" + BUDDY_HIT; fx.appendChild(e); setTimeout(() => e.remove(), 900); }
      if (b) { b.classList.remove("ow"); void b.offsetWidth; b.classList.add("ow"); } }
    if (t >= F.end || left() <= 0) return finish();
  }
  paint(); raf = requestAnimationFrame(tick);
}
function addSplat() {
  const fx = document.getElementById("gsStage"); if (!fx || F.splats.length >= 3) return;
  const id = "gsp" + Math.random().toString(36).slice(2, 7), el = document.createElement("button"); el.className = "rvsplat"; el.dataset.gs = "splat"; el.id = id;
  el.style.left = (15 + Math.random() * 60) + "%"; el.style.top = (18 + Math.random() * 50) + "%"; el.dataset.hp = "2";
  el.innerHTML = '<img src="' + A + 'fx-snow-splat.webp" alt="" draggable="false">'; fx.appendChild(el); F.splats.push(id);
}
function addGift() {
  const fx = document.getElementById("gsStage"); if (!fx) return;
  const bad = Math.random() < 0.33, el = document.createElement("button");
  el.className = "hsgift" + (bad ? " bad" : ""); el.dataset.gs = "gift"; el.dataset.bad = bad ? "1" : ""; el.style.left = (8 + Math.random() * 84) + "%";
  el.innerHTML = '<img src="' + A + (bad ? "present-tick.webp" : "present-good.webp") + '" alt="" draggable="false">';
  fx.appendChild(el); setTimeout(() => el.remove(), 2700);
}
function addDmg(n, quiet) { F.dmg = F.rescue ? F.dmg + n : Math.min(GS_HP - F.d0, F.dmg + n); if (!quiet) floatNum(n); if (!F.rescue) newPhase(); }
function floatNum(n) {
  const fx = document.getElementById("gsFx"); if (!fx) return;
  const e = document.createElement("span"); e.className = "rvdmg" + (n >= 100 ? " big" : ""); e.textContent = "-" + n; e.style.left = (38 + Math.random() * 24) + "%"; e.style.top = (30 + Math.random() * 20) + "%";
  fx.appendChild(e); setTimeout(() => e.remove(), 700);
}
function pop(text, kind) { const fx = document.getElementById("gsFx"); if (!fx) return; const e = document.createElement("div"); e.className = "rvpop " + (kind || ""); e.textContent = text; fx.appendChild(e); setTimeout(() => e.remove(), 1000); }
function hitBoss() {
  const t = now(); if (!F || F.over || t < F.t0 || t - F.last < 55) return; F.last = t;
  if (F.stunUntil > t) { pop("\u{1F4AB} Stunned!", "bad"); return; }
  const m = mult(), base = 10 + (C.st && C.st.antlersHat ? ANTLER : 0) + (F.cocoUntil > t ? 10 : 0) + (F.buddy ? BUDDY_TAP : 0); addDmg(base * m); F.combo++; sfx("tap");
  if (Math.random() < 0.16) burstGift();   // 🎁 presents fly out of his sack
  const b = document.getElementById("gsBoss"); if (b) { b.classList.remove("ow"); void b.offsetWidth; b.classList.add("ow"); }
  if (F.combo >= 20) { F.combo = 0; addDmg(400 * m, true); superBurst(400 * m); sfx("super"); for (let i = 0; i < 3; i++) setTimeout(burstGift, i * 120); }
}
// 💥 Dec 1: the SUPER SMACK takes over the screen for a moment
function superBurst(n) {
  const st = document.getElementById("gsStage"); if (!st) return;
  const e = document.createElement("div"); e.className = "gssuper"; e.innerHTML = "<i></i><b>SUPER<br>SMACK!</b><em>-" + n.toLocaleString() + "</em>"; st.appendChild(e);
  st.classList.remove("gsshake"); void st.offsetWidth; st.classList.add("gsshake"); setTimeout(() => e.remove(), 1300);
}
// 🎁 a present pops out of the sack and lands nearby; tap it before it disappears for +1 present
function burstGift() {
  const st = document.getElementById("gsStage"); if (!F || F.over || !st || st.querySelectorAll(".gsgift").length >= 5) return;
  const b = document.createElement("button"), n = 1 + Math.floor(Math.random() * 3), x = 12 + Math.random() * 76, y = 20 + Math.random() * 55;
  b.className = "gsgift"; b.dataset.gs = "gift"; b.setAttribute("aria-label", "Grab the present");
  b.style.setProperty("--x", x + "%"); b.style.setProperty("--y", y + "%");
  b.innerHTML = '<img src="' + G + "p-" + n + '.webp" alt="" draggable="false" onerror="this.onerror=null;this.src=\'assets/xmas/ic-present.webp\'">';
  st.appendChild(b); setTimeout(() => b.remove(), 2400);
}
function tapGift(el) {
  if (!F || now() < F.t0) return;
  if (el.dataset.bad) { F.combo = 0; F.stunUntil = now() + 1500; pop("\u{1F4A5} TRAP! Stunned!", "bad"); sfx("ouch"); }
  else { F.gifts++; addDmg(150 * (F.rage ? 2 : 1), true); pop("\u{1F381} +1 present!", "good"); sfx("pop"); }
  el.remove();
  el.remove();
}
function usePw(k) {
  if (!F || now() < F.t0 || F.k[k] - F.used[k] <= 0) return;
  if (k === "rage" && F.rage) return; if (k === "shield" && F.shield) return;
  F.used[k]++;
  if (k === "pie") { addDmg(1500 * (F.rage ? 2 : 1), true); pop("❄️ SNOWBALL BOMB! -" + 1500 * (F.rage ? 2 : 1), "big"); sfx("super"); }
  if (k === "shield") { F.shield = true; pop("☕ Cocoa Shield up!", "good"); }
  if (k === "cry") { F.cryUntil = now() + 10000; pop("\u{1F514} JINGLE BLAST! Double damage!", "big"); sfx("super"); }
  if (k === "coco") { F.cocoUntil = now() + 10000; pop("\u2615 HOT COCOA! +10 every tap!", "big"); sfx("super"); }
  if (k === "rage") { F.rage = true; pop("\u{1F384} HOLIDAY SPIRIT! Double damage all round!", "big"); sfx("super"); }
  paint();
}
async function finish() {
  F.over = true; cancelAnimationFrame(raf);
  const st = C.st, cls = C.cls, r = JSON.parse(JSON.stringify(gsOf(st, cls))), today = azToday(), got = roundPresents();
  // 🧝 the elves top a short round up to the floor (presents come from their own hits only, counted above)
  if (!F.rescue && F.elf && F.dmg < F.elf) { const add = Math.min(F.elf - F.dmg, GS_HP - F.d0 - F.dmg); if (add > 0) { F.elfAdd = add; F.dmg += add; } }
  r.id = cls.gshow.id; r.op = 1; r.used = (Number(r.used) || 0) + 1; r.rounds = (Number(r.rounds) || 0) + 1; r.last = new Date().toISOString();   // 🕒 Dec 4: when they last played a round (shown on the console)
  r.pr = (Number(r.pr) || 0) + got;   // 🩹 Dec 4: this line had been swallowed by the comment above in dec04c–g, so presents weren't saved
  if (F.buddy) r.hu = (r.hu || []).concat([F.buddy.key]).slice(-40);   // 🥪 this buddy has helped
  r.pw = Object.assign({ pie: 0, shield: 0, cry: 0, rage: 0, coco: 0 }, r.pw || {}); Object.keys(F.used).forEach(k => { r.pw[k] = (Number(r.pw[k]) || 0) + F.used[k]; });
  const data = {}, won = [];
  let victory = false;
  if (!F.rescue) {
    r.hp = Math.min(GS_HP, F.d0 + F.dmg);
    if (r.hp >= GS_HP && !r.beat) {
      victory = true; r.beat = today;
      data.candyBonus = (Number(st.candyBonus) || 0) + 100; won.push("100 " + cur());
      // the real sticker goes on Ms. Ariana's prize list (the console's prize card), like a vault prize
      data.spinLog = (st.spinLog || []).concat([{ id: "prize", src: "grinch", prizeName: STICKER, at: new Date().toISOString() }]); won.push(STICKER + " (Ms. Ariana will give it to you!)");
    }
  }
  if (got) won.unshift("\u{1F381} " + got + " present" + (got === 1 ? "" : "s") + " rescued for the class");
  if (F.elfAdd) won.unshift("\u{1F9DD} The Christmas Elves helped! +" + F.elfAdd.toLocaleString() + " damage");
  data.gs = r;
  view = { result: { victory, won, dmg: F.dmg, rescue: F.rescue, left: GS_HP - (Number(r.hp) || 0), ph: F.ph } };
  drawResult(true);
  try { await C.patch(data); Object.assign(C.st, data); } catch (e) { view.result.err = (e && (e.code || e.message)) || "error"; }
  F = null;
  if (victory) { const R = view.result; playCut("end", () => { view = { result: R }; drawResult(false); sfx("win"); }); } else drawResult(false);
}
function drawResult(saving) {
  const R = view && view.result; if (!R) return;
  let h = '<div class="rvover"><div class="rvresult' + (R.victory ? " win" : "") + '" style="background-image:linear-gradient(180deg,rgba(0,15,8,.55),rgba(0,15,8,.85)),url(' + R.ph.bg + '), url(' + R.ph.fb + ')">';
  if (R.victory) h += '<div class="rvconf">' + confetti() + "</div>" + '<img class="rvwinimg" src="' + A + 'trophy-golden.webp" alt=""><h2>YOU BEAT THE GRINCH-A-DUCK!!</h2><p>Now keep rescuing presents so the whole class wins!</p>';
  else if (R.rescue) h += "<h2>\u{1F381} Presents rescued!</h2><p>You did <b>" + R.dmg.toLocaleString() + "</b> damage. Every present helps the class!</p>";
  else h += "<h2>Round over!</h2><p>You did <b>" + R.dmg.toLocaleString() + "</b> damage. Your Grinch-a-Duck has <b>" + R.left.toLocaleString() + "</b> HP left, and your hits are saved!</p>";
  if (R.won.length) h += '<div class="rvwon">' + R.won.map(w => "<span>" + esc(w) + "</span>").join("") + "</div>";
  h += saving ? '<p class="small">Saving…</p>' : R.err ? '<p class="small">⚠️ That didn’t save (' + esc(R.err) + "). Ask Ms. Ariana.</p>" : "";
  const k = C && C.st ? gsStock(C.st, C.cls) : { energy: 0 };
  if (!saving) h += '<div class="row" style="justify-content:center;gap:10px;margin-top:10px;">' +
    (k.energy && !gsEnded(C.cls) ? '<button class="btn big gold" data-gs="fight">' + (R.victory || R.rescue ? "\u{1F381} Rescue more" : "Again!") + " · " + k.energy + " ⚡ left</button>" : "") +
    '<button class="btn big" data-gs="hub">Back</button></div>';
  rootEl().innerHTML = h + "</div></div>";
}

/* ---------- input ---------- */
function onDown(ev) {
  ev.stopPropagation();
  const el = ev.target.closest("[data-gs]"); if (!el || !F) return;
  const a = el.dataset.gs;
  if (a === "hit") { ev.preventDefault(); hitBoss(); }
  else if (a === "gift") { ev.preventDefault(); tapGift(el); }
  else if (a === "splat") { ev.preventDefault(); const n = Number(el.dataset.hp) - 1; if (n <= 0) { F.splats = F.splats.filter(x => x !== el.id); el.remove(); sfx("pop"); } else { el.dataset.hp = n; el.style.opacity = 0.55; } }
  else if (a === "dodge") { ev.preventDefault(); if (F.tele && !F.dodged) { F.dodged = true; sfx("dodge"); } }
  else if (a === "pw") { ev.preventDefault(); usePw(el.dataset.k); }
}
function onClick(ev) {
  const el = ev.target.closest("[data-gs]"); if (!el) return;
  const a = el.dataset.gs;
  if (a === "close") { view = null; F = null; cancelAnimationFrame(raf); rootEl().innerHTML = ""; return; }
  if (a === "hub") { view = "hub"; drawHub(); return; }
  if (a === "buddy") { if (C && C.preview) { C.flash("This is a teacher preview \u2014 nothing is saved."); return; } view = "buddy"; drawBuddyPick(); return; }
  if (a.startsWith("send:")) { const to = a.slice(5), st = C.st, cls = C.cls; if (helpedToday(st, cls) || !helpTargets(st, cls, C.students).some(x => x.s.id === to)) return;
    const r = JSON.parse(JSON.stringify(gsOf(st, cls))); r.id = cls.gshow.id; r.help = { d: azToday(), to }; st.gs = r; if (C.patch) C.patch({ gs: r }); sfx("win");
    const nm = first((C.students || []).find(s => s.id === to)); view = "hub"; drawHub(); if (C.flash) C.flash("\u{1F96A} Your Lunch Buddy is on the way to " + nm + "!"); return; }
  if (a === "cutnext") { const L = view && view.cut === "end" ? END : OPEN; if (view && view.cut && view.i < L.length - 1) { view.i++; drawCut(); sfx("pop"); } else cutDone(); return; }
  if (a === "cutskip") { cutDone(); return; }
  if (a === "story:open" || a === "story:end") { playCut(a.slice(6)); return; }
  if (a === "fight") { if (C && C.preview) { C.flash("This is a teacher preview — nothing is saved."); return; } if (!F) startFight(); }
}

/* ---------- sound (Web Audio, no files) ---------- */
let AC = null;
function sfx(k) {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) { return; }
  const t = AC.currentTime, tone = (f, d, type, v, at, to) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = type || "square"; o.frequency.setValueAtTime(f, t + (at || 0)); if (to) o.frequency.exponentialRampToValueAtTime(to, t + (at || 0) + d);
    g.gain.setValueAtTime(v || 0.08, t + (at || 0)); g.gain.exponentialRampToValueAtTime(0.001, t + (at || 0) + d); o.connect(g); g.connect(AC.destination); o.start(t + (at || 0)); o.stop(t + (at || 0) + d + 0.02); };
  if (k === "tap") tone(1200 + Math.random() * 300, 0.06, "triangle", 0.05);
  if (k === "super") { tone(523, 0.12, "triangle", 0.08); tone(784, 0.2, "triangle", 0.07, 0.08); tone(1568, 0.25, "sine", 0.06, 0.16); }
  if (k === "warn") tone(880, 0.12, "triangle", 0.09, 0, 660);
  if (k === "ouch") tone(200, 0.25, "sawtooth", 0.1, 0, 90);
  if (k === "dodge") tone(500, 0.15, "sine", 0.1, 0, 1200);
  if (k === "block") { tone(300, 0.1, "square", 0.08); tone(450, 0.15, "square", 0.08, 0.08); }
  if (k === "pop") { tone(1568, 0.08, "sine", 0.08); tone(2093, 0.1, "sine", 0.06, 0.05); }
  if (k === "start") [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.15, "triangle", 0.06, i * 0.1));
  if (k === "win") [784, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.22, "triangle", 0.07, i * 0.12));
}

/* ---------- console ---------- */
// the class Grinch-a-Duck counts as beaten when the class reaches the goal (the console's boss code uses this instead of the class boss HP)
export function gsBossState(cls, students) { const c = gsClass(cls, students, null); return { left: Math.max(0, c.goal - c.total), defeated: c.done }; }
export function gshowAdmin(students, cls) {
  const t0 = azToday(), w = win(cls), on = gsOn(cls);
  if (!on && !(t0 >= "2026-11-25" && t0 <= "2026-12-31")) return "";
  const kids = students.filter(s => s.companionId && !s.isTeacher).slice().sort((a, b) => String(a.name).localeCompare(String(b.name))), c = gsClass(cls, students, null);
  let h = '<div class="card"><div class="card-head"><h2>\u{1F384} Grinch-a-Duck Showdown</h2><span class="fact">' + (on ? (gsStarted(cls) ? (gsEnded(cls) ? "ended" : "running") : "starts " + w.from) : "off") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Instead of the class boss battle, each student fights their OWN Grinch-a-Duck (' + GS_HP.toLocaleString() + " HP, one long fight that lasts about the whole event) with the fast tap fight from Turducken’s Revenge. Rounds only come from FULL days (120 XP + all 3 rings): then every 30 XP that day = 1 ⚡ round (4 on a 120 XP day). Jingle Shop: Reindeer Antlers = +3 every tap, Hot Cocoa = a 10-second hot-tap power-up, Attack the Grinch-a-Duck = 1 extra round. " +
    "Beating him gives 100 " + esc(cur()) + " and puts a <b>" + STICKER + "</b> on your prize list. Every round rescues presents for the class; at the class goal the Grinch-a-Duck counts as beaten for the class (Reindeer Antlers, Hot Cocoa and the sidekick unlock) and a <b>\u{1F986} holiday outfit for our class Duck</b> goes on your prize list.</p>" +
    '<div class="row" style="gap:10px;align-items:flex-end;flex-wrap:wrap;margin:6px 0;"><div class="field"><label for="gsFrom">First day</label><input id="gsFrom" type="date" value="' + esc(w.from) + '"></div>' +
    '<div class="field"><label for="gsTo">Last day</label><input id="gsTo" type="date" value="' + esc(w.to) + '"></div>' +
    '<div class="field"><label for="gsGoalIn">Class goal (presents)</label><input id="gsGoalIn" type="number" min="1" step="50" value="' + gsGoal(cls) + '" style="width:110px"></div>' +
    '<button class="btn' + (on ? " ghost" : "") + '" data-act="gsToggle">' + (on ? "Turn off" : "\u{1F384} Turn on") + "</button>" + (on ? '<button class="btn ghost small" data-act="gsDates">Save dates + goal</button><button class="btn ghost small" data-act="gsLook">Present Meter look: ' + ((cls.gshow && cls.gshow.look) === "pile" ? "\u{1F381} Pile of presents" : "\u{1F36C} Candy cane") + " (tap to switch)</button>" : "") + "</div>";
  if (on) {
    h += '<p class="small" style="margin:4px 0;">\u{1F9DD} <b>Elf Helpers ' + (gsElfOn(cls) ? "are ON" : "are off") + "</b>: every round does at least enough damage that a student who keeps having full days (120 XP + 3 rings) beats their Grinch-a-Duck by the last day, however fast they tap. And EVERY student beats theirs by their 17th round, even with the elves off. The \u{1F9DD} column shows each student\u2019s floor right now. " +
      '<button class="btn small ' + (gsElfOn(cls) ? "ghost" : "gold") + '" data-act="gsElf">' + (gsElfOn(cls) ? "Turn Elf Helpers off" : "\u{1F9DD} Turn Elf Helpers on") + "</button></p>";
    h += '<p><b>\u{1F381} Class: ' + c.total.toLocaleString() + " / " + c.goal.toLocaleString() + " presents</b> · " + c.beat + " of " + c.n + " beat their Grinch-a-Duck" + (c.done ? " · \u{1F389} <b>Goal reached!</b>" : "") + "</p>";
    h += '<div style="overflow-x:auto;"><table class="mini"><thead><tr><th>Student</th><th>⚡ left</th><th>HP left</th><th>Beaten</th><th>\u{1F381} rescued</th><th>Rounds</th><th>Days (✅ = rounds earned)</th><th title="Each round does at least this much (the elves help)">\u{1F9DD} Elf floor</th><th></th></tr></thead><tbody>' +
      kids.map(s => { const r = gsOf(s, cls), k = gsStock(s, cls);
        return "<tr><td><b>" + esc(s.name) + "</b></td><td>" + k.energy + "</td><td>" + (r.beat ? "—" : (GS_HP - done0(r)).toLocaleString()) + "</td><td>" + (r.beat ? "\u{1F3C6} " + esc(r.beat.slice(5)) : "") + "</td><td>" + (Number(r.pr) || 0) + "</td><td>" + (Number(r.rounds) || 0) + "</td>" +
          '<td class="gsdays">' + eventDays(cls).filter(d => { const w = new Date(d + "T12:00:00").getDay(); return w && w < 6 && !((cls.offDays || {})[d]); }).map(d => { const y = gsDayWhy(s, cls, d); return '<span class="gsday' + (y.ok ? " ok" : "") + '" title="' + esc(d + ": " + y.t) + '"><b>' + esc(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date(d + "T12:00:00").getDay()] + " " + Number(d.slice(5, 7)) + "/" + Number(d.slice(8))) + "</b> " + (y.ok ? "✅ " : "✖ ") + esc(y.t) + "</span>"; }).join("") + "</td>" +
          '<td>' + (gsElfFloor(s, cls) ? gsElfFloor(s, cls).toLocaleString() : "") + "</td>" +
          '<td style="white-space:nowrap;">' + (r.last ? esc(new Date(r.last).toLocaleString("en-US", { timeZone: "America/Phoenix", weekday: "short", month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" })) : Number(r.rounds) ? '<small class="muted">before Dec 4</small>' : '<small class="muted">not yet</small>') + "</td>" +
          '<td style="white-space:nowrap;">' + (gsEnded(cls) ? "" : '<button class="btn small gold" data-act="gsGift" data-id="' + esc(s.id) + '" data-n="1" title="Give 1 free round (20 seconds)">+1 ⚡</button> <button class="btn small gold" data-act="gsGift" data-id="' + esc(s.id) + '" data-n="4" title="Give a full day of rounds">+4 ⚡</button>') + (Number(r.bonus) ? ' <small class="muted">(' + Number(r.bonus) + " given)</small>" : "") + (gsEnded(cls) ? "" : ' <button class="btn small ghost" data-act="gsGift" data-id="' + esc(s.id) + '" data-pr="1" title="Add presents to what they rescued (they count for the class)">+ \u{1F381}</button>') + "</td>" +
          '<td><button class="btn ghost small" data-act="gsReset" data-id="' + esc(s.id) + '">Reset</button></td></tr>'; }).join("") + "</tbody></table></div>";
  }
  return h + "</div>";
}
/* 🎁 Dec 3 (Ms. Ariana): what each milestone present on the Present Meter unlocks (she types them on the console):
   cls.gshow.ms = { 25: "Pajama Day", 50: "...", 75: "..." }. A present shows "?" until the class reaches it, then it opens and shows its prize. */
export const gsMsReached = (cls, students) => { if (!gsOn(cls)) return []; const c = gsClass(cls, students, null), pct = Math.min(100, c.total / c.goal * 100), at = (cls.gshow && cls.gshow.msAt) || {}; return [25, 50, 75].filter(m => pct >= m && !at[m]); };
export const gsMsMissing = (cls, students) => { return []; const c = gsClass(cls, students, null), pct = Math.min(100, c.total / c.goal * 100); return [25, 50, 75].filter(m => pct >= m && !gsMsPrize(cls, m)); };
export const MS_ITEMS = { 25: ["Reindeer Antlers", "assets/gear/reindeer-antlers.webp"], 50: ["Hot Cocoa", "assets/gear/hot-cocoa.webp"], 75: ["Grinch-a-Duck sidekick", "assets/jingle/grinchaduck-sidekick.webp"] };
export const gsMsPrize = (cls, m) => (MS_ITEMS[m] || [""])[0];   // 🎁 Dec 3: each present is one of the three
export function gshowAction(act, el, cls) {
  const from = (document.getElementById("gsFrom") || {}).value || win(cls).from, to = (document.getElementById("gsTo") || {}).value || win(cls).to, goal = Math.max(1, Number((document.getElementById("gsGoalIn") || {}).value) || gsGoal(cls));
  if (act === "gsToggle") return { cls: gsOn(cls) ? { "gshow.on": false } : { gshow: Object.assign({}, cls.gshow || {}, { on: true, id: (cls.gshow && cls.gshow.id) || "gs-" + Date.now(), from, to, goal }) } };
  if (act === "gsElf") return { cls: { "gshow.elf": !gsElfOn(cls) } };
  if (act === "gsLook") return { cls: { "gshow.look": (cls.gshow && cls.gshow.look) === "pile" ? "cane" : "pile" } };
  if (act === "gsDates") return { cls: { "gshow.from": from, "gshow.to": to, "gshow.goal": goal } };
  // 🎁 Dec 4 (Ms. Ariana): give a student free rounds (gs.bonus adds to their ⚡; Free Attacks from the Present Wheel use it too)
  if (act === "gsGift") { const st = (el._students || []).find(x => x.id === el.dataset.id), id = cls.gshow && cls.gshow.id, n = Math.max(1, Number(el.dataset.n) || 1);
    const r = st && st.gs && st.gs.id === id ? st.gs : { id };
    if (el.dataset.pr) { const v = Math.round(Number(prompt("How many presents should " + ((st && st.name) || "this student") + " get back? (They count for the class total.)", "25")) || 0); if (v <= 0) return null;
      return { student: [el.dataset.id, { gs: Object.assign({}, r, { pr: (Number(r.pr) || 0) + v, prGiven: (Number(r.prGiven) || 0) + v }) }], n: v, pres: true }; } return { student: [el.dataset.id, { gs: Object.assign({}, r, { bonus: (Number(r.bonus) || 0) + n }) }], n }; }
  if (act === "gsReset") return { student: [el.dataset.id, { gs: { id: cls.gshow && cls.gshow.id } }] };
  return null;
}
/* ---------- 📺 the Present Meter (projector: console Battle Area / Morning mode Battle step) ---------- */
export function gsScreen(cls, students) {
  const c = gsClass(cls, students, null), pct = Math.min(100, c.total / c.goal * 100), id = cls && cls.gshow && cls.gshow.id;
  const kids = (students || []).filter(s => s.companionId && !s.isTeacher).map(s => ({ s, r: s.gs && s.gs.id === id ? s.gs : {} }));
  const top = kids.filter(x => Number(x.r.pr) > 0).sort((a, b) => (Number(b.r.pr) || 0) - (Number(a.r.pr) || 0)).slice(0, 5);
  const beat = kids.filter(x => x.r.beat).map(x => x.s);
  // 🖼️ every picture has a stand-in until her art is added (assets/gshow/…)
  const pic = (src, fb, cl) => '<img class="' + cl + '" src="' + src + '" alt="" onerror="this.onerror=null;this.src=\'' + fb + '\'">';
  const stage = c.done ? 4 : pct >= 75 ? 3 : pct >= 50 ? 2 : pct >= 25 ? 1 : 0;
  const gd = c.done ? pic(G + "gd-defeated.webp", A + "gd-base.webp", "gsmgdimg") : pct >= 50 ? pic(G + "gd-nervous.webp", A + "gd-peek.webp", "gsmgdimg") : pic(A + "gd-angry.webp", A + "gd-base.webp", "gsmgdimg");
  const say = c.done ? "Okay, okay! You found them ALL! …Can I still come to the party?" : pct >= 75 ? "NO NO NO! You're finding them too fast!" : pct >= 50 ? "Hey! Those were MY presents!" : pct >= 25 ? "You'll never find them all! …Will you?" : "Ha! Every present in Companion Keep is MINE now!";
  const marks = [25, 50, 75, 100].map(m => '<i class="gsmk' + (pct >= m ? " on" : "") + '"' + (pct >= m && m < 100 ? ' data-gsms="' + m + '" title="Tap to open this present again"' : "") + ' style="bottom:' + m + '%">' +
    '<span class="gsmgift">' + (m === 100 ? pic(G + "ms-outfit.webp", "assets/xmas/outfit-holly.webp", "") : pct >= m ? '<img src="' + MS_ITEMS[m][1] + '" alt="">' : '<img src="' + G + "p-" + (m / 25) + '.webp" alt="" onerror="this.onerror=null;this.src=\'assets/xmas/ic-present.webp\';this.classList.add(\'fb\',\'gsmp' + (m / 25 + 1) + '\')">') + "</span>" +
    "<small>" + Math.round(c.goal * m / 100).toLocaleString() + (pct >= m ? "<u>" + (m === 100 ? "Outfit!" : gsMsPrize(cls, m) ? esc(gsMsPrize(cls, m)) + "!" : "Unlocked!") + "</u>" : m < 100 && gsMsPrize(cls, m) ? '<u class="q">? ? ?</u>' : "") + "</small></i>").join("");
  const reveal = msReveal(cls, pct);   // 🎁 Dec 3: a present opens on the big screen the first time the class reaches it
  const look = (cls && cls.gshow && cls.gshow.look) === "pile" ? "pile" : "cane";   // 🍬 candy-cane tube (default) or 🎁 pile of presents
  // 🎁 the tube fills with a pile of presents (4 kinds, assets/gshow/p-1..4.webp; stand-in: the present icon in 4 colors)
  const stack = Array.from({ length: 30 }, (_, i) => '<img class="gsmp gsmp' + (i % 4 + 1) + '" src="' + G + "p-" + (i % 4 + 1) + '.webp" alt="" onerror="this.onerror=null;this.src=\'assets/xmas/ic-present.webp\';this.classList.add(\'fb\')" style="--r:' + ((i * 37) % 24 - 12) + 'deg">').join("");
  // 🍬 Dec 1: her candy-cane tube picture (meter-frame.webp); the fill sits inside its glass window, the milestones line up with the window
  const bar = '<div class="gsmbar art"><span><b class="gsmwin"><i style="height:' + Math.max(pct, 3).toFixed(1) + '%">' + (look === "pile" ? '<b class="gsmstack">' + stack + "</b>" : "") + "</i></b>" +
    '<b class="gsmmks">' + marks + '</b><b class="gsmpct">' + Math.floor(pct) + "%</b></span></div>";
  const medal = i => i < 3 ? '<img class="gsmmed" src="assets/wcup/wc-medal-' + (i + 1) + '.webp" alt="" onerror="this.replaceWith(\'' + ["\u{1F947}", "\u{1F948}", "\u{1F949}"][i] + '\')">' : '<b class="gsmrk">' + (i + 1) + "</b>";
  const face = s => { const k = companionOf(s) || {}; return k.img ? '<img class="gsmpet" src="' + esc(k.img) + '" alt="" onerror="this.remove()">' : '<span class="gsmpet">' + (k.glyph || "") + "</span>"; };
  const most = top.length ? Number(top[0].r.pr) || 1 : 1;
  return '<div class="gsmeter ' + look + '" style="background-image:linear-gradient(180deg,rgba(8,30,52,.15),rgba(8,24,40,.78)),url(' + BG + "),url(" + BG_FB + ')"><div class="gsmsnow"></div>' +
    '<div class="gsmgrid"><div class="gsmside">' + bar + '<div class="gsmtree">' + pic(G + "meter-tree-" + stage + ".webp", "", "gsmtreeimg") + '<span class="gsmtreefb" style="--thaw:' + (pct / 100).toFixed(2) + '">\u{1F384}</span></div></div>' +
    '<div class="gsmmain"><div class="gsmhero"><div class="gsmmid"><div class="gsmplaque"><small>GRINCH-A-DUCK SHOWDOWN</small><h1>Present Meter</h1></div>' +
    '<div class="gsmnum"><div class="gsmtag"><img src="' + G + 'p-1.webp" alt="" onerror="this.remove()"><b>' + c.total.toLocaleString() + "</b></div><span>of <b>" + c.goal.toLocaleString() + "</b> presents rescued</span>" +
    '<em class="gsmtogo">' + (c.done ? "\u{1F389} GOAL REACHED!" : "\u{1F381} " + Math.max(0, c.goal - c.total).toLocaleString() + " more to go!") + "</em></div></div>" +
    '<div class="gsmgd"><div class="gsmbubble">“' + esc(say) + "”</div>" + gd + "</div></div>" +
    '<div class="gsmgoal2"><b>' + (c.done ? "\u{1F389} WE DID IT! The class unlocked:" : "\u{1F3AF} Class presents unlock:") + "</b>" +
    [[MS_ITEMS[25][1], "Reindeer Antlers", 25], [MS_ITEMS[50][1], "Hot Cocoa", 50], [MS_ITEMS[75][1], "Grinch-a-Duck sidekick", 75], [G + "ms-outfit.webp", "Holiday outfit for our Duck", 100]]
      .map(([src, n, m]) => '<span' + (pct >= m ? ' class="on"' : "") + '><img src="' + src + '" alt="" onerror="this.remove()"><small>' + n + " <b>" + (pct >= m ? "\u2705" : m + "%") + "</b></small></span>").join("") + '<em class="gsmfine">\u2B50 Antlers, Cocoa + sidekick: for everyone who beats their OWN Grinch-a-Duck</em></div>' +
    '<div class="gsmcols"><div class="gsmbox"><h3>Top present finders</h3>' + '<ol class="gsmlist">' + top.map((x, i) => "<li>" + medal(i) + face(x.s) + "<b>" + esc(x.s.name) + '</b><span class="tube gstube"><span class="tfill" style="width:' + Math.max(4, (Number(x.r.pr) || 0) / most * 100).toFixed(0) + '%"><i class="tshine"></i></span></span><em>' + (Number(x.r.pr) || 0) + "</em></li>").join("") +
      Array.from({ length: Math.max(0, 5 - top.length) }, (_, j) => '<li class="open">' + medal(top.length + j) + '<span class="gsmpet">\u{1F381}</span><b>Could be YOU!</b><span class="gsmmini"></span><em>\u2014</em></li>').join("") + "</ol>" + "</div>" +
    '<div class="gsmbox"><h3>Beat their Grinch-a-Duck <small>' + beat.length + " of " + kids.length + "</small></h3>" + ('<p class="gsmwallnote">' + (beat.length ? "\u2B50 " + beat.length + " beaten \u00b7 " + Math.max(0, kids.length - beat.length) + " frozen presents still waiting!" : "\u2744\uFE0F Every frozen present is a classmate still battling. Who will be first?") + "</p>" + '<div class="gsmwall">' + beat.map(s => '<span class="w on">' + face(s) + "<b>" + esc(s.name) + "</b></span>").join("") +
      Array.from({ length: Math.max(0, kids.length - beat.length) }, (_, j) => '<span class="w"><img src="' + G + "p-" + (j % 3 + 1) + '.webp" alt="" onerror="this.remove()"></span>').join("") + "</div>") + "</div></div>" +
    '<p class="gsmfoot">\u26A1 Full days (120 XP + 3 rings): 1 round per 30 XP \u00b7 \u{1F381} 1 present for every 250 damage</p></div></div>' + reveal + "</div>";
}
// 🎁 the big-screen reveal: once per milestone per projector (localStorage), shown for 7 seconds
let msShow = null;
// 🎁 Dec 3: tap a present the class already reached to open it again on the big screen
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-gsms]"); if (!b || !msCls) return;
  const m = Number(b.dataset.gsms), old = document.getElementById("gsmsReveal"); if (old) old.remove();
  msShow = { m, until: Date.now() + 7000 }; const wrap = document.createElement("div"); wrap.innerHTML = msHTML(msCls, m); const el = wrap.firstChild; document.body.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.remove(); }, 7100);
});
let msCls = null;
function msReveal(cls, pct) {
  msCls = cls;
  if (typeof document === "undefined") return "";
  const id = (cls && cls.gshow && cls.gshow.id) || "gs", key = "ck-gsms-" + id;
  if (msShow && msShow.until > Date.now()) return msHTML(cls, msShow.m);
  let seen = {}; try { seen = JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch (e) {}
  const m = [75, 50, 25].find(x => pct >= x && !seen[x]); if (!m) return "";   // the highest new one
  [25, 50, 75].forEach(x => { if (pct >= x) seen[x] = 1; }); try { localStorage.setItem(key, JSON.stringify(seen)); } catch (e) {}
  msShow = { m, until: Date.now() + 7000 }; setTimeout(() => { const el = document.getElementById("gsmsReveal"); if (el) el.remove(); }, 7100);
  return msHTML(cls, m);
}
function msHTML(cls, m) {
  const p = gsMsPrize(cls, m);
  return '<div class="gsmsrev" id="gsmsReveal"><div class="gsmsbox"><i class="gsmsrays"></i><span class="gsmsopen"><img class="gsmsgift" src="' + G + "p-" + (m / 25) + '.webp" alt="" onerror="this.onerror=null;this.src=\'assets/xmas/ic-present.webp\'"><img class="gsmsitem" src="' + (MS_ITEMS[m] || ["", ""])[1] + '" alt=""></span>' +
    "<small>" + m + "% OF THE PRESENTS RESCUED!</small><b>" + "\u{1F381} " + esc(p) + " unlocked!" + "</b><em class=\"gsmsfine\">For everyone who beat their OWN Grinch-a-Duck</em></div></div>";
}
export const GS_OUTFIT = "\u{1F986} Holiday outfit for our class Duck";
