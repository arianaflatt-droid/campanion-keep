/* ---------- Daily Doors (Haunted Doors / Harvest Doors / Workshop Doors) ----------
   A side quest during an event. Every day the same list of doors (tasks) shows up; the teacher can change
   the list, or set a different list for one day. A student taps "I did it!" -> the teacher approves ->
   a present appears on the student's screen and they open it for a reward.
   - The first DOOR_GATE doors have to be approved before the rest unlock.
   - Only today's doors can be started. Doors reset every day (approved presents can still be opened later).
   - All of today's doors approved = a bonus Golden Present.
   Saved on the student: doors = { "YYYY-MM-DD": { "0": { st: "wait"|"ok"|"no"|"open", at, r }, g: { st: "open", r } } }
   plus lastDoor = "YYYY-MM-DD/<door>" (which door the last save touched; the save rules check it).
   Class: doorsOn (on/off), doorList (default list), doorDays = { "YYYY-MM-DD": [..] } (one-day lists). */
import { azToday } from "./collect.js?v=20261218d";
import { SEASON, eventMode, esc, dayXP, WEEK_DOOR_XP, weekKey, weekGoal, autoWeekGoal, AUTO_GOAL_FROM } from "./game.js?v=20261218d";
import { subFor, SUB_NAMES } from "./teams.js?v=20261218d";

// A door that starts with "!" is always open (not locked behind the first doors). The "!" isn't shown.
export const DOOR_DEFAULT = [
  "!Earn 25 XP Before School Starts",
  "Get 25 Math XP",
  "Get 25 Reading XP",
  "Get 25 Language XP",
  "!Show Ms. Ariana you have your notebook or whiteboard",
  "Earn 50 XP in your Goal Subject",
  "Earn 75 XP in your Goal Subject",
  "Earn 100 XP in your Goal Subject",
  "Earn 125 XP in your Goal Subject",
  "Earn 150 XP today"
];
// Earlier default lists: a class still using one of these gets the new default automatically.
const OLD_DEFAULTS = [
  ["!Earn 25 XP Before School Starts", "Get 25 Math XP", "Get 25 Reading XP", "Get 25 Language XP", "Show Ms. Ariana your math notes!", "Earn 50 XP in your Goal Subject", "Earn 75 XP in your Goal Subject", "Earn 100 XP in your Goal Subject", "Earn 125 XP in your Goal Subject", "Earn 150 XP today"],
  ["!Earn 25 XP Before School Starts", "Get 25 Math XP", "Get 25 Reading XP", "Get 25 Language XP", "Close your Fast Math Ring", "Earn 50 XP in your Goal Subject", "Earn 75 XP in your Goal Subject", "Earn 100 XP in your Goal Subject", "Earn 125 XP in your Goal Subject", "Earn 240 XP today"],
  ["!Earn 25 XP Before School Starts", "Get 25 Math XP", "Get 25 Reading XP", "Get 25 Language XP", "Close your Fast Math Ring", "Earn 60 XP in your Goal Subject", "Earn 75 XP in your Goal Subject", "Earn 100 XP in your Goal Subject", "Earn 125 XP in your Goal Subject", "Earn 240 XP today"],
  ["!Earn 25 XP Before School Starts", "Get 25 Math XP", "Get 25 Reading XP", "Get 25 Language XP", "Close your Fast Math Ring", "Close your Vocab Ring", "Close your Science or Writing Ring", "Earn 240 XP today", "Close all Rings", "Earn 25 extra XP in Math, Language or Reading (close ALL 3 first)"],
  ["Get 25 Math XP", "Get 25 Reading XP", "Get 25 Language XP", "Close your Fast Math Ring", "Close your Vocab Ring", "Close your Science or Writing Ring", "Earn 240 XP today", "Close all Rings", "Earn 25 extra XP in Math, Language or Reading (close ALL 3 first)"]
].map(l => JSON.stringify(l));
// Each student's Goal Subject (set by the teacher). "your Goal Subject" in a door fills in with it.
export const GOAL_SUBJECTS = ["Math", "Reading", "Language", "Science", "Writing", "Vocabulary", "Fast Math"];
export const DOOR_GATE = 3;   // the first 3 doors that aren't always-open ones unlock the rest
// Doors Ms. Ariana checks herself (e.g. "Show Ms. Ariana ..."): the console has a one-tap roster for these.
export const isTeacherCheck = task => /show\s+ms\.?\s+ariana/i.test(String(task || ""));
export const isFree = task => String(task || "").trim().startsWith("!");
export const doorText = (task, st, cls) => {
  let t = String(task || "").trim().replace(/^!\s*/, ""); const g = st && st.goalSubject;
  if (g) t = t.replace(/\byour goal subject\b/gi, g).replace(/\bgoal subject\b/gi, g);
  // a student with their own plan (Ms. Ariana's subject swaps): "Get 25 Math XP" becomes "Get 25 Science XP"
  if (cls && st) t = t.replace(/\b(\d+)\s+(Math|Reading|Language)\s+XP\b/gi, (all, n, w) => { const k = { math: "m", reading: "r", language: "l" }[w.toLowerCase()], to = subFor(cls, st, k); return to !== k ? n + " " + SUB_NAMES[to] + " XP" : all; });
  return t;
};
export const DOOR_NAMES = { haunt: "Haunted Doors", gobble: "Harvest Doors", jingle: "Workshop Doors", frost: "Frozen Doors", heart: "Mailbox Doors", lucky: "Rainbow Doors", spring: "Egg Nest Doors" };
export const DOOR_ICON = { haunt: "\u{1F6AA}", gobble: "\u{1F6AA}", jingle: "\u{1F4C5}", frost: "\u{1F6AA}", heart: "\u{1F4EC}", lucky: "\u{1F308}", spring: "\u{1F95A}" };
export const DOOR_ART = { haunt: "assets/doors/door-haunt.webp", gobble: "assets/doors/door-gobble.webp", jingle: "assets/doors/door-jingle.webp", frost: "assets/doors/door-frost.webp", heart: "assets/doors/door-heart.webp", lucky: "assets/doors/door-lucky.webp", spring: "assets/doors/door-spring.webp" };
export const doorName = () => DOOR_NAMES[SEASON.key] || "Daily Doors";

export function doorsLive(cls) { return !!(cls && cls.doorsOn) && eventMode(cls); }
export function doorsFor(cls, date) {
  const d = cls && cls.doorDays && cls.doorDays[date];
  if (Array.isArray(d) && d.length) return d;
  const l = Array.isArray(cls && cls.doorList) && cls.doorList.length ? cls.doorList : null;
  return l && !OLD_DEFAULTS.includes(JSON.stringify(l)) ? l : DOOR_DEFAULT;
}
export function dayDoors(st, date) { return ((st && st.doors) || {})[date] || {}; }
export const doorState = (st, date, i) => (dayDoors(st, date)[String(i)] || {}).st || "";
export const approved = v => v === "ok" || v === "open";
// Which doors are the "unlock the rest" doors (their indexes), e.g. [1, 2, 3] when door 1 is always open.
export function gateDoors(cls, date) {
  const out = [];
  doorsFor(cls, date).forEach((t, i) => { if (!isFree(t) && out.length < DOOR_GATE) out.push(i); });
  return out;
}
export function gateOpen(st, cls, date) { return gateDoors(cls, date).every(i => approved(doorState(st, date, i))); }
export function doorLocked(st, cls, date, i) {
  const list = doorsFor(cls, date);
  return !isFree(list[i]) && !gateDoors(cls, date).includes(i) && !gateOpen(st, cls, date);
}
// "doors 2–4" style label for the unlock doors
export function gateLabel(cls, date) {
  const g = gateDoors(cls, date).map(i => i + 1);
  if (!g.length) return "";
  const run = g.every((n, k) => k === 0 || n === g[k - 1] + 1);
  return g.length === 1 ? "door " + g[0] : run ? "doors " + g[0] + "\u2013" + g[g.length - 1] : "doors " + g.join(", ");
}
export const hasLocked = (cls, date) => doorsFor(cls, date).some((t, i) => !isFree(t) && !gateDoors(cls, date).includes(i));
export function allDone(st, cls, date) { return doorsFor(cls, date).every((_, i) => approved(doorState(st, date, i))); }
export function goldenReady(st, cls, date) { return allDone(st, cls, date) && !dayDoors(st, date).g; }

/* ---------- rewards ---------- */
// A regular present gives one of these. cur = the event's currency (candy / corn / presents).
export const PRESENT_ODDS = [
  { id: "xp25",   p: 0.24, xp: 25 },
  { id: "dust25", p: 0.10 },   // ⭐ +25 Planet JP Stardust (Nov 9)
  { id: "xp50",   p: 0.23, xp: 50 },
  { id: "cur20",  p: 0.20 },
  { id: "brew",   p: 0.12 },
  { id: "attack", p: 0.06 },
  { id: "egg",    p: 0.04 },
  { id: "prize",  p: 0.01 }   // was 3%: prize spins were coming up too often
];
// A Golden Present gives one of three: 500 XP (45%), an egg (45%) or a prize spin (10%; it was 1 in 3).
// The egg is an event egg 1 time in 5, otherwise a regular egg.
export const GOLDEN_ODDS = [
  { id: "xp500", p: 0.45, xp: 500 },
  { id: "gegg",  p: 0.45 },
  { id: "prize", p: 0.10 }
];
export const THEME_EGG_CHANCE = 0.2;
/* Goal Subject doors: a guaranteed "Goal Present" instead of a random one. The tier comes from the XP in the door's text
   ("Earn 50 XP in your Goal Subject" = tier 1 ... 125 = tier 4).
   g1: +75 candy, +20 CP · g2: event snack, +25 candy, +20 CP · g3: extra boss attack, an egg, +20 CP
   g4: a Rare-or-better egg (1% chance it's the season's event Legendary instead), +40 CP */
export function goalTier(task) {
  const m = /(\d+)\s*XP\s+in\s+your\s+goal\s+subject/i.exec(String(task || ""));
  if (!m) return 0;
  const n = Number(m[1]);
  return n >= 125 ? 4 : n >= 100 ? 3 : n >= 75 ? 2 : 1;
}
export const GOAL_CP = { g1: 20, g2: 20, g3: 20, g4: 40, g2i: 20, g3i: 20 };   // g2i/g3i = g2/g3 in potion mode (a free ingredient instead of the brew/attack)
export const GOAL_CANDY = { g1: 75, g2: 25, g2i: 25 };
export const GOAL_LEG_CHANCE = 0.01;
export const SEASON_LEGENDARY = { haunt: "L-27", gobble: "L-29", jingle: "L-30", frost: "L-37", heart: "L-39", lucky: "L-64", spring: "L-85" };
// Comfort Points from opened Goal Presents (added to Comfort Points by the teacher console).
export function goalCP(st) {
  let n = 0;
  Object.values((st && st.doors) || {}).forEach(day => Object.values(day || {}).forEach(e => { if (e && e.st === "open" && e.r && GOAL_CP[e.r.id]) n += GOAL_CP[e.r.id]; }));
  return n;
}
function roll(list) { let r = Math.random(); for (const x of list) { if (r < x.p) return x; r -= x.p; } return list[list.length - 1]; }
export function rollPresent(golden, tier) {
  if (!golden && tier) return tier === 4 ? { id: "g4", leg: Math.random() < GOAL_LEG_CHANCE } : { id: "g" + tier };
  const x = roll(golden ? GOLDEN_ODDS : PRESENT_ODDS);
  if (x.id === "gegg") return { id: Math.random() < THEME_EGG_CHANCE ? "tegg" : "egg" };
  return { id: x.id };
}
export const REWARD_XP = { xp25: 25, xp50: 50, xp500: 500 };
export const DOOR_DUST = 25, WEEK_DOOR_DUST = 100, WHEEL_DUST = 50, DOOR_OPEN_DUST = 10, SECRET_DUST = 25, CHECK_DUST = 10;   // ⭐ Stardust from doors and event wheels (Nov 9)
export function rewardText(r, S) {
  S = S || SEASON;
  switch (r && r.id) {
    case "xp25": case "xp50": case "xp500": return { icon: "⭐", big: "+" + REWARD_XP[r.id] + " Sparks", sub: "Sparks level up your creatures in the Creature Collector!" };
    case "dust25": return { icon: "\u2B50", big: "+" + DOOR_DUST + " Stardust", sub: "Added to your Planet JP Stardust. Spend it on Nebbles and in the Space Shop!" };
    case "cur20": return { icon: S.coin, big: "+20 " + S.Cur, sub: "Added to your " + S.basket + "." };
    case "brew": return { icon: S.brewIcon, big: S.brewName, sub: "Your next attack does +10 damage." };
    case "attack": return { icon: "⚔️", big: "Extra attack", sub: "One more attack on the " + S.boss + "!" };
    case "egg": return { icon: "\u{1F95A}", big: "A creature egg!", sub: "Hatch it in the Creature Collector." };
    case "tegg": return { icon: "✨", big: "An event egg!", sub: "Hatch it in the Creature Collector — it’s a special " + S.name + " creature!" };
    case "prize": return { icon: "\u{1F3C6}", big: "A Prize Wheel spin!", sub: "Spinning the Prize Wheel…" };
    case "g1": return { icon: S.coin, big: "+75 " + S.Cur + " & +20 Comfort Points", sub: "Candy is in your " + S.basket + ". Comfort Points are for your room!" };
    case "g2": return { icon: S.brewIcon, big: S.brewName + ", +25 " + S.Cur + " & +20 Comfort Points", sub: "Your next attack does +10 damage. Comfort Points are for your room!" };
    case "g3": return { icon: "⚔️", big: "Extra attack, an egg & +20 Comfort Points", sub: "One more attack on the " + S.boss + " and an egg to hatch in the Creature Collector!" };
    case "ing": return { icon: r.ing.icon, big: "Free ingredient: " + r.ing.name, sub: "+1 " + r.ing.name + " for your " + r.ing.where + "!" };
    case "g2i": return { icon: r.ing.icon, big: "Free " + r.ing.name + ", +25 " + S.Cur + " & +20 Comfort Points", sub: "+1 " + r.ing.name + " for your " + r.ing.where + ". Comfort Points are for your room!" };
    case "g3i": return { icon: r.ing.icon, big: "Free " + r.ing.name + ", an egg & +20 Comfort Points", sub: "+1 " + r.ing.name + " for your " + r.ing.where + " and an egg to hatch in the Creature Collector!" };
    case "g4": return r.leg
      ? { icon: "\u{1F31F}", big: "A LEGENDARY egg!!", sub: "WOW \u2014 1 in 100! It hatches the " + S.name + " Legendary early. +40 Comfort Points too!" }
      : { icon: "\u{1F3AF}", big: "A Rare-or-better egg & +40 Comfort Points", sub: "Hatch your Goal egg in the Creature Collector \u2014 it\u2019s at least Rare!" };
    default: return { icon: "\u{1F381}", big: "A present", sub: "" };
  }
}
// Every present a student has opened (for badges).
export function presentsOpened(st) {
  let n = 0, g = 0;
  Object.values((st && st.doors) || {}).forEach(day => Object.keys(day || {}).forEach(k => { if ((day[k] || {}).st === "open") { if (k === "g") g++; else n++; } }));
  return { doors: n, golden: g };
}
// Doors waiting for the teacher to check (any day).
export function waitingDoors(students, cls) {
  const out = [];
  students.forEach(s => Object.keys((s && s.doors) || {}).forEach(date => {
    const day = s.doors[date] || {};
    Object.keys(day).forEach(k => { if (k !== "g" && (day[k] || {}).st === "wait") out.push({ s, date, i: Number(k), task: doorText(doorsFor(cls, date)[Number(k)] || "Door " + (Number(k) + 1), s, cls), at: day[k].at }); });
  }));
  return out.sort((a, b) => String(a.at).localeCompare(String(b.at)));
}
// XP from presents (shown in the teacher's prize list).
export function doorXPRows(students) {
  const out = [];
  students.forEach(s => Object.keys((s && s.doors) || {}).forEach(date => {
    const day = s.doors[date] || {};
    Object.keys(day).forEach(k => { const e = day[k] || {}; if (e.st === "open" && e.r && REWARD_XP[e.r.id]) out.push({ s, date, k, e }); });
  }));
  return out;
}
export const doorToday = date => date || azToday();

/* ---------- auto-approve from subject XP ----------
   sub = { m, f, r, w, l, v, sc, ss } (Math, FastMath, Reading, Writing, Language, Vocabulary, Science, Social Studies), total = day XP.
   Returns true / false if the door can be checked from the data, or null if it can't (e.g. "before school"). */
export const SUBJECT_KEYS = { "math": "m", "fast math": "f", "fastmath": "f", "reading": "r", "writing": "w", "language": "l", "vocabulary": "v", "vocab": "v", "science": "sc", "social studies": "ss" };
export const FAST_RING = 109;
export function doorMet(task, st, sub, total, cls) {
  const t = doorText(task, st, cls).toLowerCase();
  if (!sub || /before school/.test(t)) return null;
  let m = /(\d+)\s*xp\s+in\s+your\s+goal\s+subject/.exec(String(task || "").toLowerCase());
  if (m) { const k = SUBJECT_KEYS[String((st && st.goalSubject) || "").toLowerCase()]; return k ? (Number(sub[k]) || 0) >= Number(m[1]) : null; }
  m = /(\d+)\s+(math|fast ?math|reading|writing|language|vocabulary|vocab|science|social studies)\s+xp/.exec(t) || /(\d+)\s*xp\s+in\s+(math|fast ?math|reading|writing|language|vocabulary|vocab|science|social studies)\b/.exec(t);
  if (m) return (Number(sub[SUBJECT_KEYS[m[2].replace("fast math", "fastmath")] || SUBJECT_KEYS[m[2]]]) || 0) >= Number(m[1]);
  if (/fast ?math ring/.test(t)) return (Number(sub.f) || 0) >= (Number(cls && cls.fastRing) || FAST_RING);
  m = /earn\s+(\d+)\s*xp\s+today/.exec(t);
  if (m) return (Number(total) || 0) >= Number(m[1]);
  return null;
}
// The doors map for one student and day after auto-approving everything the data shows as done.
// Doors already approved/opened or marked "Not yet" by the teacher are left alone. Locked doors only open once the first ones are approved.
// ☀️ Nov 17 (Ms. Ariana): "Earn 25 XP Before School Starts" opens by itself from the morning XP
// (xpHist[date].mo: saved by live XP until 8:15, or by "Use as morning data"). She can still approve it by hand.
export function beforeSchoolMet(task, st, date) {
  const m = /(\d+)\s*xp\s+before\s+school/.exec(String(task || "").toLowerCase()); if (!m) return null;
  const mo = Number((((st && st.xpHist) || {})[date] || {}).mo);
  return mo >= Number(m[1]) ? true : null;
}
export function autoDoors(st, cls, date, sub, total) {
  const list = doorsFor(cls, date), doors = JSON.parse(JSON.stringify((st && st.doors) || {})), day = Object.assign({}, doors[date] || {});
  let n = 0;
  const tryDoor = i => { const cur = (day[String(i)] || {}).st || ""; if (approved(cur) || cur === "no") return;
    if (beforeSchoolMet(list[i], st, date) === true || doorMet(list[i], st, sub, total, cls) === true) { day[String(i)] = { st: "ok", at: (day[String(i)] || {}).at || new Date().toISOString(), auto: true, checked: new Date().toISOString() }; n++; } };
  const gate = gateDoors(cls, date);
  list.forEach((t, i) => { if (isFree(t) || gate.includes(i)) tryDoor(i); });
  const sim = Object.assign({}, st, { doors: Object.assign({}, doors, { [date]: day }) });
  if (gateOpen(sim, cls, date)) list.forEach((t, i) => { if (!isFree(t) && !gate.includes(i)) tryDoor(i); });
  if (!n) return null;
  doors[date] = day; return { doors, n };
}
/* ---------- Weekly Door ----------
   One extra door each week, separate from the daily doors: reach WEEK_DOOR_XP XP this week (Mon–Fri) and it unlocks.
   When the teacher pastes XP that puts a student at the goal, the console marks it ready (weekDoor[week] = "ready");
   the student opens it for a Legendary egg (weekDoor[week] = "open", legendaryPulls + 1). week = the Monday the week's XP belongs to. */
export { WEEK_DOOR_XP, weekKey, weekGoal, autoWeekGoal };
// Weekend work (pasted on Monday as "Last Sat" / "Last Sun") counts toward the week just finished: it lives only in
// xpHist, on the Saturday and Sunday after that week's Monday.
export function addDays(iso, n) { const [y, m, d] = String(iso).split("-").map(Number), x = new Date(y, m - 1, d + n);
  return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
export function mondayOf(iso) { const [y, m, d] = String(iso).split("-").map(Number), wd = new Date(y, m - 1, d).getDay(); return addDays(iso, wd === 0 ? -6 : 1 - wd); }
const histXP = (st, date) => { const h = ((st && st.xpHist) || {})[date] || {}; return Number(h.d != null ? h.d : h.l != null ? h.l : 0) || 0; };
// This week (cls.weekStart): Mon-Fri from the week's boxes + the weekend from the history
export function weekTotal(st, cls) { let n = 0; for (let d = 0; d < 5; d++) n += dayXP(st, d);
  if (cls) { const mon = weekKey(cls); n += histXP(st, addDays(mon, 5)) + histXP(st, addDays(mon, 6)); } return Math.round(n); }
// Any week, Mon-Sun, from the history only (used for a week that's already over)
export function histWeekTotal(st, mon) { let n = 0; for (let i = 0; i < 7; i++) n += histXP(st, addDays(mon, i)); return Math.round(n); }
/* ---------- 25 Math / 25 Reading / 25 Language a day (Oct 23) ----------
   The Weekly Door and the Treasure Vault also need the core subjects: 25 XP in each per school day, added up for the week
   (5 days = 125 each), so weekend work can make up a missed day. Excused days still have to be made up (Ms. Ariana, Oct 25);
   only a day off for everyone (cls.offDays[date]) lowers it. Students with their own plan use Ms. Ariana's subject swaps (cls.subSwap, same as their doors).
   cls.subRule === false turns the rule off. */
export const SUB_DAY = 25, SUB_REQ = ["m", "r", "l"];
// 🎯 A student's own weekly goal (Nov 7): Ms. Ariana can lower it for one student (st.wkGoal, teacher-only, stays until she changes it).
// Their subject rings shrink by the same share: 480 of 600 = 20 a day (100 a week) in each subject.
export const wkGoalOf = (st, cls) => Number(st && st.wkGoal) > 0 ? Number(st.wkGoal) : weekGoal(cls);
export const wkShare = (st, cls) => Number(st && st.wkGoal) > 0 ? Math.min(1, Number(st.wkGoal) / (weekGoal(cls) || WEEK_DOOR_XP)) : 1;
// 🗓️ Dec 9 (Ms. Ariana): a lower weekly goal does NOT mean less work each day. The daily rings stay 25 in every subject;
// only the week's subject total shrinks with the share (480 of 600 = 100 a week each), so they can skip a short day's rings.
export const ringDay = (st, cls) => SUB_DAY;
export const SUB_SINCE = "2026-10-19";   // weeks before this one had no subject numbers, so they skip the rule
export const subRuleOn = cls => !(cls && cls.subRule === false);
export function subReq(st, cls, wk) {
  wk = wk || weekKey(cls);
  const hist = (st && st.xpHist) || {}, off = (cls && cls.offDays) || {};
  let days = 0;
  for (let i = 0; i < 5; i++) if (!off[addDays(wk, i)]) days++;
  // 🗓️ Nov 16 (Ms. Ariana): a short week set only by lowering the week's XP goal (480 of 600) with no day-off box checked
  // shrinks the rings the same way: 125 → 100 in each subject. A week with day-off boxes already counts fewer days.
  // Dec 14 (Ms. Ariana): rings stay 25 a school day no matter the weekly goal (the old "lower goal = smaller rings" share is off from this week on)
  const wg = weekGoalAt(cls, wk), share = wk < AUTO_GOAL_FROM && days === 5 && wg > 0 && wg < WEEK_DOOR_XP ? wg / WEEK_DOOR_XP : 1;
  // Any swap that sends two or three core subjects to the same subject adds them up (Oct 26): all three → Math = one Math row of 375 a week, not 125 three times
  // 🗓️ Dec 17: each school day uses the swaps it had that day (subFor with the date), so a swap changed mid-week only counts from that day on
  const rows = [], by = {}, rd = ringDay(st, cls), per = rd * share * wkShare(st, cls);
  const row = src => by[src] || (rows.push(by[src] = { k: null, ks: [], src, name: SUB_NAMES[src] || src, have: 0, need: 0, perDay: [0, 0, 0, 0, 0, 0, 0] }), by[src]);
  for (let i = 0; i < 5; i++) { const date = addDays(wk, i); if (off[date]) continue;
    SUB_REQ.forEach(k => { const r = row(subFor(cls, st, k, date)); r.need += per; r.perDay[i] += rd; if (!r.ks.includes(k)) r.ks.push(k); if (!r.k) r.k = k; }); }
  SUB_REQ.forEach(k => { const r = row(subFor(cls, st, k)); if (!r.ks.includes(k)) r.ks.push(k); if (!r.k) r.k = k; });   // today's plan always has its rows
  rows.forEach(r => { let have = 0; for (let i = 0; i < 7; i++) have += Number((((hist[addDays(wk, i)] || {}).sub) || {})[r.src]) || 0; r.have = Math.round(have); r.need = Math.round(r.need); });
  const cells = SUB_REQ.map(k => Object.assign({}, by[subFor(cls, st, k)], { k }));   // one per Math / Reading / Language (the console table)
  const on = subRuleOn(cls) && wk >= SUB_SINCE;
  return { on, rows, cells, days, ok: !on || rows.every(r => r.have >= r.need), short: rows.filter(r => r.have < r.need) };
}
// Little bars for the student cards
/* ---------- 📚 Today's work (Oct 26): what each core subject needs TODAY, with any catch-up from earlier this week ----------
   On pace = 25 a school day so far (Mon..today, not cls.offDays). Today's target = what's left to be on pace once today ends,
   never less than the normal 25. Weekends: whatever is still missing for the week. Uses the merged rows (swaps add up). */
export function todayPlan(st, cls, today) {
  const q = subReq(st, cls); if (!q.on) return null;
  const wk = weekKey(cls), hist = (st && st.xpHist) || {}, off = (cls && cls.offDays) || {};
  const idx = Math.round((new Date(today + "T12:00:00") - new Date(wk + "T12:00:00")) / 864e5);
  if (idx < 0 || idx > 6) return null;
  const weekend = idx >= 5, schoolToday = !weekend && !off[today];
  let soFar = 0; for (let i = 0; i <= Math.min(idx, 4); i++) if (!off[addDays(wk, i)]) soFar++;
  const rows = q.rows.map(r => {
    const pd = r.perDay || [], per = schoolToday ? pd[idx] || 0 : SUB_REQ.filter(k => subFor(cls, st, k) === r.src).length * ringDay(st, cls), tdy = Math.round(Number((((hist[today] || {}).sub) || {})[r.src]) || 0), before = r.have - tdy;
    let pace = 0; for (let i = 0; i <= Math.min(idx, 4); i++) pace += pd[i] || 0;   // what this subject needed on the school days so far (swaps by day)
    const left = Math.max(0, r.need - before);   // never ask for more than the week still needs (a lower weekly goal)
    const target = weekend ? left : Math.max(schoolToday ? per : 0, Math.min(left, pace - before));   // a school day is always at least 25
    return { name: r.name, src: r.src, per, today: tdy, target, extra: Math.max(0, target - (schoolToday ? per : 0)), week: r.have, need: r.need };
  });
  return { rows, weekend, schoolToday };
}
/* 📤 Nov 13 (Ms. Ariana): students on their own plan (any subject swap) need their XP sent to the school portal by hand
   on days they hit the daily goal AND closed their required rings. One day's check: { total, goal, rings: [{ name, have, need }], ok } */
export const hasSwap = (st, cls) => { const o = ((cls && cls.subSwap) || {})[st && st.id] || {}; return SUB_REQ.some(k => o[k] && o[k] !== k); };
export function portalDay(st, cls, date) {
  const h = (((st && st.xpHist) || {})[date]) || {}, total = Math.round(Math.max(Number(h.d) || 0, Number(h.l) || 0));
  const goal = (cls && Number(cls.goal)) || 120, rd = ringDay(st, cls), by = {};
  SUB_REQ.forEach(k => { const src = subFor(cls, st, k, date); (by[src] = by[src] || { name: SUB_NAMES[src] || src, have: Math.round(Number((h.sub || {})[src]) || 0), need: 0 }).need += rd; });   // that day's swaps
  const rings = Object.values(by);
  return { total, goal, rings, ok: total >= goal && rings.every(r => r.have >= r.need) };
}
/* ⭐ Nov 19 (Ms. Ariana): "Full day" — when a ring or the XP didn't record (a tech problem), she marks the student's day as a
   full 120 XP day from the console. The day then counts everywhere as at least the goal XP AND at least 25 in each core
   subject (the student's own swaps), so health, eggs, Comfort Points, the level bar, the rings and the Vault all treat it as done.
   Saved in the XP history: xpHist[date].full = true, with the real numbers kept in .real { d, sub } so later uploads keep
   updating them and the mark can be taken back exactly. */
export function fullFloor(day, st, cls, goal) {
  const sub = Object.assign({}, day.sub || {}), rd = ringDay(st, cls);
  SUB_REQ.forEach(k => { const src = subFor(cls, st, k); sub[src] = Math.max(Number(sub[src]) || 0, rd); });
  day.sub = sub; day.d = Math.max(Number(day.d) || 0, goal); day.h = true; return day;
}
// the real numbers of a "full day" (what the uploads said), or the day itself
export function realDay(day) { if (!day || !day.full) return day; const r = day.real || {}, o = Object.assign({}, day); delete o.real; delete o.full; delete o.h;
  if (r.d != null) o.d = r.d; else delete o.d; if (r.sub) o.sub = Object.assign({}, r.sub); else delete o.sub; return o; }
export function subReqHTML(st, cls, wk) {
  const q = subReq(st, cls, wk); if (!q.on || !q.days) return "";
  if (ringPass(st, cls, wk)) return '<div class="subreq"><span class="srq ok">\u2705 Ms. Ariana changed your rings this week, so you can skip them. Just reach your XP goal!</span></div>';
  return '<div class="subreq">' + q.rows.map(r => '<span class="srq' + (r.have >= r.need ? " ok" : "") + '"><b>' + esc(r.name) + "</b> " + Math.min(r.have, r.need) + " / " + r.need + (r.have >= r.need ? " \u2705" : "") + "</span>").join("") + "</div>";
}
// "open" | "ready" | "locked"
export function weekDoorState(st, cls) {
  const v = ((st && st.weekDoor) || {})[weekKey(cls)];
  if (v === "open") return "open";
  if (v === "ready" && subReq(st, cls).ok) return "ready";   // a saved "ready" still needs the core subjects
  return weekTotal(st, cls) >= wkGoalOf(st, cls) && subReq(st, cls).ok ? "ready" : "locked";   // opens on its own once the week adds up (XP + the 25/25/25 subjects)
}
// Doors from an earlier week that weekend work unlocked late ("ready" under an older week)
export function oldReady(st, cls, field) { const wk = weekKey(cls), o = (st && st[field]) || {}; return Object.keys(o).filter(k => k !== wk && o[k] === "ready").sort(); }

/* ---------- Treasure Vault ----------
   Reach the week's Vault goal (the student's own Weekly Reward goal, or VAULT_XP XP; weekend included) and that week's Treasure Vault unlocks: vault = { "<Monday>": "ready" | "open" }.
   Inside (Nov 3): an Ultra Legendary egg (first vault always, then 25%; ultra.js vaultUltra), a Sparkle Legendary egg (vaultLegEggs / vaultLegUsed),
   a Golden Present, a Vault Breaker lesson and the Weekly Reward. (VAULT_BONUS_XP / VAULT_EGGS are no longer given.)
   and one more Vault Breaker lesson (vaultMoves = families that know it; one per Vault opened). */
export const VAULT_XP = 600,   // no goal subject set = a plain 600 XP week (Ms. Ariana, Oct 27; was 1,000)
  VAULT_BONUS_XP = 500, VAULT_EGGS = 3;
// Every vault also needs VAULT_MIN XP in total that week (weekend included), whatever the student's own goal is (Oct 20)
export const VAULT_MIN = 600;
// a student with their own lower weekly goal: the 600 minimum shrinks the same way
export const vaultMinOf = (st, cls) => Math.round(VAULT_MIN * wkShare(st, cls));
// The Vault's goal for a week: the student's own Weekly Reward goal (Rewards tab: a subject + an XP amount) when
// Ms. Ariana set one for that week, otherwise a plain 600 XP total (VAULT_XP). Returns { xp, n, sub, reward }.
// A student's Vault reward for a week. It counts for the week it was saved on, and also for this calendar week
// (so a reward saved before or after the console's "New week" button still shows up this week).
export function rewardFor(st, cls, wk) {
  wk = wk || weekKey(cls);
  const g = st && st.reward;
  if (!g || !(Number(g.xp) > 0) || !g.sub) return null;
  const cur = wk === weekKey(cls);
  return g.week === wk || (cur && g.week === mondayOf(azToday())) ? g : null;
}
/* 🩹 Dec 3 (Ms. Ariana): the PRIZE inside a week's vault (for the Prize winners list), even when the vault is opened late.
   Each new week the console moves a student's prize on to the new week (carry / their new pick), so a vault from an earlier
   week that was opened after that found no prize and never reached her list. Now: that week's prize (reward.hist[week], saved
   when the prize moved on), else the prize they have now. (reward.hist is inside the private reward field.) Only used for the prize; the vault's GOAL still uses rewardFor. */
export function vaultPrizeFor(st, cls, wk) {
  wk = wk || weekKey(cls);
  const g = rewardFor(st, cls, wk); if (g) return g;
  const h = st && st.reward && st.reward.hist && st.reward.hist[wk]; if (h && (h.name || h.link || Number(h.xp) > 0)) return h;
  const r = st && st.reward; return wk < weekKey(cls) && r && r.week > wk && (r.name || r.link) ? r : null;
}
// The class XP goal a week had: saved per week (weekGoals) when Ms. Ariana changes it, otherwise 600
export function weekGoalAt(cls, wk) { const g = Number(((cls && cls.weekGoals) || {})[wk]); if (g > 0) return g; return wk === weekKey(cls) ? weekGoal(cls) : wk >= AUTO_GOAL_FROM ? autoWeekGoal(cls, wk) : VAULT_XP; }
// 🔓 Nov 16: Ms. Ariana can let a student open a week's vault by hand (saved on the CLASS: cls.vaultGift[week][studentId] = true)
export const vaultGift = (st, cls, wk) => !!(st && cls && ((cls.vaultGift || {})[wk || weekKey(cls)] || {})[st.id]);
export function vaultGoal(st, cls, wk) {
  wk = wk || weekKey(cls);
  const g = rewardFor(st, cls, wk);
  if (g) {
    let n = 0;
    if (g.sub === "all") n = wk === weekKey(cls) ? weekTotal(st, cls) : histWeekTotal(st, wk);   // a total-XP goal (like 600)
    else for (let i = 0; i < 7; i++) { const h = ((st.xpHist || {})[addDays(wk, i)]) || {}; n += Number((h.sub || {})[g.sub]) || 0; }
    const tot = g.sub === "all" ? Math.round(n) : wk === weekKey(cls) ? weekTotal(st, cls) : histWeekTotal(st, wk);
    // Nov 12 (Ms. Ariana): when she sets the week's Vault prize goal, that goal is ALL they need (no 600 XP minimum), e.g. 480 on a short week
    return { xp: Number(g.xp), n: Math.round(n), sub: g.sub, reward: g, tot, min: 0 };
  }
  const tot = wk === weekKey(cls) ? weekTotal(st, cls) : histWeekTotal(st, wk);
  // Nov 16 fix: no prize set → the goal is THAT week's goal (a short week's 480), not always 600, for this week and past weeks
  const base = weekGoalAt(cls, wk), own = Number(st && st.wkGoal) > 0 ? Math.round(base * wkShare(st, cls)) : base;
  return { xp: own, n: tot, sub: null, reward: null, tot, min: Math.min(vaultMinOf(st, cls), own) };
}
// Goal reached AND at least VAULT_MIN XP in total that week
// 🔁 Nov 13 (Ms. Ariana): a student whose rings were changed mid-week can be let off that week's rings from the console.
// Saved on the CLASS (cls.ringPass[week][studentId] = true), so students can't set it themselves. They still need the XP goal.
export const ringPass = (st, cls, wk) => !!(st && cls && cls.ringPass && (cls.ringPass[wk || weekKey(cls)] || {})[st.id]);
const ringsOk = (st, cls, wk) => ringPass(st, cls, wk) || subReq(st, cls, wk).ok;
// 🏖️ Nov 23 (Ms. Ariana): a FULL break week (Mon–Fri all marked off on the school calendar) has no Treasure Vault.
// Ms. Ariana can still open one by hand (Vaults card → Open it).
export const fullBreakWeek = (cls, wk) => { const off = (cls && cls.offDays) || {}, mon = wk || weekKey(cls); for (let i = 0; i < 5; i++) if (!off[addDays(mon, i)]) return false; return true; };
export const vaultMet = (st, cls, wk) => { if (vaultGift(st, cls, wk)) return true; if (fullBreakWeek(cls, wk) && ((st && st.vault) || {})[wk || weekKey(cls)] !== "open") return false; const v = vaultGoal(st, cls, wk); return v.n >= v.xp && v.tot >= v.min && ringsOk(st, cls, wk); };
// The 600-XP rule needs its own line when the goal itself doesn't already cover it (a subject goal, or a total under 600)
// A week that's over: its saved "ready" stands (its goal may have changed since), but it still needs VAULT_MIN XP total
export const vaultMinOk = (st, cls, wk) => vaultGift(st, cls, wk) || (rewardFor(st, cls, wk) || (wk === weekKey(cls) ? weekTotal(st, cls) : histWeekTotal(st, wk)) >= vaultMinOf(st, cls)) && ringsOk(st, cls, wk);
export const vaultNeedsMin = v => v.min > 0 && ((v.sub && v.sub !== "all") || v.xp < v.min);
export function vaultState(st, cls) {
  const v = ((st && st.vault) || {})[weekKey(cls)];
  if (v === "open") return v;
  if (v === "taken") return "locked";   // 💎 Nov 19: Ms. Ariana took it back / stopped it
  if (fullBreakWeek(cls) && !vaultGift(st, cls)) return "off";   // 🏖️ no vault on a full break week
  return vaultMet(st, cls) ? "ready" : "locked";   // a saved "ready" still has to meet today's rule (600 XP total)
}
export function vaultsOpened(st) { return Object.values((st && st.vault) || {}).filter(v => v === "open").length; }
export function vaultLessonsLeft(st) { return Math.max(0, vaultsOpened(st) - ((st && st.vaultMoves) || []).length); }
export { esc };
