/* ---------- 🏆 Weekly Incentive (Dec 7, Ms. Ariana) ----------
   One whole-class challenge a week (Mon–Sun) with TWO winners, pulled the next Monday. She picks which one runs (or turns it off) on the console:
     🏝️ Survivor            · everyone starts on the island Monday. A school day without 120 XP + rings = voted off
                               (once the day is over). One comeback: a 120 XP day with ALL rings closed brings you back (weekends too), but then you need 600 XP for the week to be in the spin. Friday's
                               survivors go to a wheel spin on the big screen.
     📈 Personal Best        · beat your OWN usual week: this week's XP ÷ your average of the 3 weeks before. Biggest % wins.
     🗺️ Bounty Board         · 3 missions every school day (the Keep checks them by itself). Most bounty points by Friday wins.
     👑 Dethrone the King    · the crown goes to whoever has the most XP that day (with 120 + rings). Friday's crown wins.
   Fair play: last week's winner sits out (still plays, can't win) unless she turns that off; ties go to a wheel spin.
   She reveals the winner on the big screen (every screen) from the console. The winner picks their prize on their own page:
   2,000 XP (Ms. Ariana sends it, it is NOT added to the Keep), a gift card, or another prize up to $20 (a link). The pick
   goes on her Prize winners list (spinLog, like a vault prize).
   Saved on the class: inc = { k, sitout, plan: { week: k } }, incBm = { date: [mission keys] }, incWin = { id, wk, k, sid, name,
   pool: [names], at, open }, incHist = { week: { k, sid, name } }. Student: incPick = { id, kind, name, link, at }. No new reads. */
import { esc, weekKey } from "./game.js?v=20261208v";
import { azToday, azNow } from "./collect.js?v=20261208v";
import { addDays, vaultGift, wkGoalOf } from "./doors.js?v=20261208v";
import { dailyPool } from "./wheel.js?v=20261208v";

export const INC = {
  survivor: { ic: "\u{1F3DD}️", name: "Survivor", short: "Hit 120 XP + close ALL your rings every day to stay on the island. Miss a day and you’re voted off (one comeback: a 120 XP day with all your rings, and then 600 XP for the week). Catch up on the weekend to come back! Weekend days are bonus days: extra spots on the wheel, or your comeback. Next Monday the survivors (with 600 XP for the week) spin for 2 winners!" },
  pb: { ic: "\u{1F4C8}", name: "Personal Best Champion", short: "Beat YOUR OWN usual week! Your XP this week (weekend included) compared to your average week. The 2 biggest jumps win, pulled next Monday. You need 600 XP for the week to win, and weekend work counts!" },
  bounty: { ic: "\u{1F5FA}️", name: "Bounty Board", short: "3 new missions every day, weekends too. Each one you finish earns bounty points. The 2 top bounty hunters win, pulled next Monday! You need 600 XP for the week to win, and weekend work counts." },
  king: { ic: "\u{1F451}", name: "Dethrone the King", short: "The crown goes to whoever earns the most XP each day (with 120 XP + ALL rings). Next Monday: the King at the end of the week + the runner-up win! You need 600 XP for the week to win, and weekend work counts." }
};
// 🗺️ Every mission the Bounty Board can use. Ms. Ariana ticks which ones are allowed (cls.inc.bm = [keys]; none ticked = the ★ starters).
// The Keep checks every one of them by itself from what it already saves (XP, rings, the Daily Challenge, Planet JP, Morning Quests, the vault).
export const BOUNTY = [
  { k: "full", g: "XP", t: "Hit 120 XP and close all your rings", p: 2, star: 1 },
  { k: "x150", g: "XP", t: "Earn 150 XP today", p: 2, star: 1 },
  { k: "x180", g: "XP", t: "Earn 180 XP today", p: 3 },
  { k: "x200", g: "XP", t: "Earn 200 XP today", p: 4 },
  { k: "mo40", g: "Before lunch", t: "Earn 40 XP before lunch", p: 1 },
  { k: "mo60", g: "Before lunch", t: "Earn 60 XP before lunch", p: 1, star: 1 },
  { k: "mo90", g: "Before lunch", t: "Earn 90 XP before lunch", p: 2 },
  { k: "lu120", g: "Before lunch", t: "Hit 120 XP before lunch (Lunch Hero)", p: 3 },
  { k: "m40", g: "Subjects", t: "Earn 40 XP in Math", p: 1, star: 1 },
  { k: "r40", g: "Subjects", t: "Earn 40 XP in Reading", p: 1, star: 1 },
  { k: "l40", g: "Subjects", t: "Earn 40 XP in Language", p: 1, star: 1 },
  { k: "m60", g: "Subjects", t: "Earn 60 XP in Math", p: 2 },
  { k: "r60", g: "Subjects", t: "Earn 60 XP in Reading", p: 2 },
  { k: "l60", g: "Subjects", t: "Earn 60 XP in Language", p: 2 },
  { k: "bal30", g: "Subjects", t: "Earn 30+ XP in ALL 3: Math, Reading and Language", p: 2 },
  { k: "beat", g: "Beat yourself", t: "Beat your own XP from yesterday", p: 2 },
  { k: "dc", g: "Games", t: "Finish today’s Daily Challenge", p: 2, star: 1, need: cls => !!(cls && cls.dcp) },
  { k: "pj", g: "Games", t: "Launch to Planet JP", p: 1, star: 1, need: cls => !!(cls && cls.planetOn) },
  { k: "mq3", g: "Games", t: "Finish 3 Morning Quests", p: 1 },
  { k: "mq12", g: "Games", t: "Finish the WHOLE Morning Quest board", p: 3 },
  { k: "vault", g: "Games", t: "Open your Treasure Vault this week", p: 3 }
];

export const incOn = cls => { const k = incKey(cls); return !!INC[k]; };
export function incKey(cls, wk) { const I = (cls && cls.inc) || {}; wk = wk || weekKey(cls); const p = (I.plan || {})[wk]; return p != null ? p : I.k || ""; }
const goalOf = cls => (cls && Number(cls.goal)) || 120;
const isSchool = (cls, d) => { const wd = new Date(d + "T12:00:00").getDay(); return wd !== 0 && wd !== 6 && !((cls && cls.offDays) || {})[d]; };
const dayTot = (st, d) => { const h = ((st.xpHist || {})[d]) || {}; return Math.round(Math.max(Number(h.d) || 0, Number(h.l) || 0)); };
const kids = students => (students || []).filter(s => s && !s.isTeacher && s.companionId);
const weekDays = (cls, wk) => [0, 1, 2, 3, 4].map(i => addDays(wk, i)).filter(d => isSchool(cls, d));
const fullSet = (students, cls, d) => new Set(dailyPool(students, cls, d).map(r => r.x.id));
/* 🏡 Dec 7 (Ms. Ariana): weekend work counts. An incentive week = the Saturday and Sunday BEFORE it + Monday to Friday
   (so it's all in before the Friday reveal). Days off count like a weekend: never a must-do day, always a bonus. */
// 🗓️ Dec 7 (Ms. Ariana): the prize is pulled the FOLLOWING Monday, so an incentive week = Monday to Sunday (its weekend included)
const incDays = (cls, wk) => [0, 1, 2, 3, 4, 5, 6].map(i => addDays(wk, i));
export const N_WIN = 2;   // 🏆🏆 two winners every week
// the week the reveal is for: last week (on/after the next Monday) if it had an incentive and hasn't been revealed, else this week
export const incRevealWk = cls => { const wk = weekKey(cls), lw = addDays(wk, -7); const P = (((cls && cls.inc) || {}).plan) || {}; return P[lw] && !((cls && cls.incHist) || {})[lw] ? lw : wk; };
const winIds = W => W ? (Array.isArray(W.winners) ? W.winners.map(x => x.sid) : [W.sid]).filter(Boolean) : [];
export const incIsWinner = (W, sid) => winIds(W).includes(sid);
const weekXP = (st, wk) => incDays(null, wk).reduce((t, d) => t + dayTot(st, d), 0);
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
// last week's winner sits out (still plays, can't win) unless she turned that off
export const sitsOut = (st, cls, wk) => { const I = (cls && cls.inc) || {}; if (I.sitout === false) return false; const h = ((cls && cls.incHist) || {})[addDays(wk || weekKey(cls), -7)]; return !!(h && (Array.isArray(h.sids) ? h.sids.includes(st.id) : h.sid === st.id)); };

/* ----- 🏝️ Survivor ----- */
/* 🔓 Dec 8 (Ms. Ariana): opening your Treasure Vault (the weekly goal, weekend work counts) helps in EVERY incentive:
   Survivor = forgives one missed school day (voted off? you're back on the island), Personal Best = +10%, Bounty Board = +5 bounty
   points, Dethrone the King = +1 crown day. */
export const vaultOpen = (s, cls, wk) => ((s && s.vault) || {})[wk] === "open" || vaultGift(s, cls, wk);
export const VAULT_BONUS = { survivor: "forgives one missed day", pb: "+10%", bounty: "+5 bounty points", king: "+1 crown day" };
function survivor(students, cls, wk, final) {
  // 🏡 Dec 9 (Ms. Ariana): voted off? ONE 120 XP day with ALL rings (a school day or the weekend) brings you back, and then you need the
  // week's goal (600, or their own lower goal) to be in the spin. Weekend catch-up counts. still on the island? every full day = an extra spot on the wheel
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), K = kids(students), goal = goalOf(cls);
  const full = {}; days.forEach(d => { full[d] = fullSet(students, cls, d); });
  return K.map(s => {
    let alive = true, back = false, outOn = "", spots = 1, vSaved = false; const log = {}, V = vaultOpen(s, cls, wk);
    days.forEach(d => {
      const ok = full[d].has(s.id), school = isSchool(cls, d), over = d < today || (final && d === today);
      if (!school) { if (alive && ok) { spots++; log[d] = "bonus"; } else if (!alive && !back && ok) { alive = true; back = true; outOn = ""; log[d] = "back"; } else log[d] = ok ? "ok" : "rest"; return; }
      if (alive) { if (ok) log[d] = "ok"; else if (over) { if (V && !vSaved) { vSaved = true; log[d] = "vault"; } else { alive = false; outOn = d; log[d] = "out"; } } else log[d] = "now"; }
      else if (!back && ok) { alive = true; back = true; outOn = ""; log[d] = "back"; } else log[d] = d === today && !over ? "now" : "off";
    });
    const lasted = days.filter(d => full[d].has(s.id)).length;
    // a comeback needs the week's goal too: until they reach it they're "back, but not in the spin yet"; at the final count they're out without it
    const wkNeed = wkGoalOf(s, cls), wkHave = Math.round(weekXP(s, wk)), short = back && alive && wkHave < wkNeed;
    const missed = short && final; if (missed) { alive = false; outOn = outOn || days[days.length - 1]; }
    return { s, alive, back, outOn, vSaved, vault: V, wkNeed, wkHave, short, spots: alive && !short ? spots : 0, log, score: (alive ? (short ? 50 : 100) : 0) + lasted, line: alive ? (vSaved ? "saved by the vault! \u{1F513}" : back ? (short ? "back on the island! needs " + wkHave + "/" + wkNeed + " XP this week to spin" : "back on the island! (comeback used, " + wkNeed + " XP done)") : "still on the island") + (spots > 1 ? " · \u{1F3A1} " + spots + " wheel spots" : "") : missed ? "came back, but needed " + wkNeed + " XP for the week (had " + wkHave + ")" : "voted off " + new Date(outOn + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" }) };
  }).sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 📈 Personal Best ----- */
function personal(students, cls, wk) {
  const K = kids(students), base = s => { const w = [1, 2, 3].map(i => weekXP(s, addDays(wk, -7 * i))).filter(v => v > 0); return w.length ? w.reduce((a, b) => a + b, 0) / w.length : 0; };
  const med = (() => { const v = K.map(base).filter(x => x > 0).sort((a, b) => a - b); return v.length ? v[Math.floor(v.length / 2)] : 600; })();
  return K.map(s => { const b0 = base(s), b = Math.max(100, b0 || med), now = weekXP(s, wk), V = vaultOpen(s, cls, wk), pct = Math.round(now / b * 100) + (V ? 10 : 0);
    return { s, score: pct, now, vault: V, base: Math.round(b), line: pct + "% of their usual week" + (V ? " (\u{1F513} +10%)" : ""), lineT: now + " XP · " + pct + "% of your usual " + Math.round(b) + (b0 ? "" : " (class usual)") + (V ? " · \u{1F513} vault +10%" : "") }; })
    .sort((a, b) => b.score - a.score || b.now - a.now);
}
/* ----- 🗺️ Bounty Board ----- */
export const bountyAllowed = cls => { const A = ((cls && cls.inc) || {}).bm; const L = BOUNTY.filter(b => !b.need || b.need(cls)); return Array.isArray(A) && A.length ? L.filter(b => A.includes(b.k)) : L.filter(b => b.star); };
export function bountyFor(cls, d) {
  const set = ((cls && cls.incBm) || {})[d]; let L = bountyAllowed(cls);
  if (!isSchool(cls, d)) { const W = L.filter(b => !["dc", "pj", "mq3", "mq12", "mo40", "mo60", "mo90", "lu120"].includes(b.k)); L = W.length >= 3 ? W : BOUNTY.filter(b => ["full", "x150", "m40", "r40", "l40", "bal30"].includes(b.k)); }   // 🏡 weekend missions
  if (Array.isArray(set) && set.length) return set.map(k => L.find(b => b.k === k) || BOUNTY.find(b => b.k === k)).filter(Boolean);
  const out = [], pool = L.slice(); let i = 0;
  while (out.length < 3 && pool.length) { const j = hash(d + ":" + i++) % pool.length; out.push(pool.splice(j, 1)[0]); }
  return out;
}
function bountyDone(b, s, cls, d, full) {
  const h = ((s.xpHist || {})[d]) || {}, sub = h.sub || {};
  if (b.k === "full") return full.has(s.id);
  const xp = dayTot(s, d), mo = Number(h.mo) || 0, M = Number(sub.m) || 0, Rd = Number(sub.r) || 0, Lg = Number(sub.l) || 0;
  if (/^x\d+$/.test(b.k)) return xp >= Number(b.k.slice(1));
  if (/^mo\d+$/.test(b.k)) return mo >= Number(b.k.slice(2));
  if (b.k === "lu120") return mo >= goalOf(cls) || !!h.lh;
  if (/^[mrl]\d+$/.test(b.k)) return ({ m: M, r: Rd, l: Lg })[b.k[0]] >= Number(b.k.slice(1));
  if (b.k === "bal30") return M >= 30 && Rd >= 30 && Lg >= 30;
  if (b.k === "beat") { let y = addDays(d, -1); for (let n = 0; n < 7 && !isSchool(cls, y); n++) y = addDays(y, -1); return xp > dayTot(s, y) && xp > 0; }
  if (b.k === "mq3" || b.k === "mq12") return (Number((s.mqDays || {})[d]) || 0) >= Number(b.k.slice(2));
  if (b.k === "vault") return ((s.vault || {})[weekKey(cls)]) === "open";
  if (b.k === "dc") return !!(s.dc && s.dc.d === d && s.dc.fin);
  if (b.k === "pj") return !!(s.planet && s.planet.last === d);
  return false;
}
function bounty(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), K = kids(students);
  const full = {}; days.forEach(d => { full[d] = fullSet(students, cls, d); });
  return K.map(s => { let pts = 0, todayDone = [];
    days.forEach(d => bountyFor(cls, d).forEach(b => { const ok = bountyDone(b, s, cls, d, full[d]); if (ok) pts += b.p; if (d === today) todayDone.push(ok); }));
    const V = vaultOpen(s, cls, wk); if (V) pts += 5;
    return { s, score: pts, today: todayDone, vault: V, line: pts + " bounty point" + (pts === 1 ? "" : "s") + (V ? " (\u{1F513} +5)" : "") }; }).sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 👑 Dethrone the King ----- */
function kingOf(students, cls, d) {
  const L = dailyPool(students, cls, d).map(r => ({ s: r.x, xp: r.xp })).sort((a, b) => b.xp - a.xp);
  if (!L.length) return null; const top = L.filter(r => r.xp === L[0].xp); return { list: top, xp: L[0].xp };
}
function king(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), K = kids(students), crowns = {};
  let holder = null;
  days.forEach(d => { const k = kingOf(students, cls, d); if (k) { k.list.forEach(r => { crowns[r.s.id] = (crowns[r.s.id] || 0) + 1; }); holder = k; } });
  K.forEach(s => { if (vaultOpen(s, cls, wk)) crowns[s.id] = (crowns[s.id] || 0) + 1; });   // 🔓 the vault = +1 crown day
  const lastDay = days[days.length - 1], tk = lastDay ? kingOf(students, cls, lastDay) : null, crownIds = new Set(((tk || holder) || { list: [] }).list.map(r => r.s.id));
  return K.map(s => ({ s, crown: crownIds.has(s.id), score: (crownIds.has(s.id) ? 1000 : 0) + (crowns[s.id] || 0) * 10 + Math.min(9, Math.floor(dayTot(s, lastDay || today) / 100)), crowns: crowns[s.id] || 0,
    xp: dayTot(s, lastDay || today),
    // 🔒 Dec 7 (Ms. Ariana): students never see each other's XP here, only the King's (the number to beat)
    line: (crownIds.has(s.id) ? "\u{1F451} has the crown! " + dayTot(s, lastDay || today) + " XP to beat · " : "") + (crowns[s.id] ? crowns[s.id] + " crown day" + (crowns[s.id] === 1 ? "" : "s") : "no crown yet"),
    lineT: (crownIds.has(s.id) ? "\u{1F451} has the crown! " : "") + (crowns[s.id] ? crowns[s.id] + " crown day" + (crowns[s.id] === 1 ? "" : "s") : "no crown yet") + " · " + dayTot(s, lastDay || today) + " XP " + (lastDay === today ? "today" : "") }))
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
export function incBoard(students, cls, wk, final) {
  wk = wk || weekKey(cls); const k = incKey(cls, wk);
  const L = k === "survivor" ? survivor(students, cls, wk, final) : k === "pb" ? personal(students, cls, wk) : k === "bounty" ? bounty(students, cls, wk) : k === "king" ? king(students, cls, wk) : [];
  // 📅 Dec 9 (Ms. Ariana): EVERY incentive needs the week's goal (600 XP, or their own lower goal) to be in Monday's pull.
  // During the week it's shown as a goal to reach; at the final count, anyone short can't win (they still played).
  L.forEach(r => { r.out = sitsOut(r.s, cls, wk); r.wkNeed = wkGoalOf(r.s, cls); r.wkHave = Math.round(weekXP(r.s, wk)); r.wkShort = r.wkHave < r.wkNeed; r.noWk = !!final && r.wkShort; }); return L;
}
// who can win right now: the top score among those not sitting out (Survivor: every survivor; a tie = all of them → a wheel spin)
export function incFinalists(students, cls, wk, final) {
  const k = incKey(cls, wk), L = incBoard(students, cls, wk, final).filter(r => !r.out && !r.noWk); if (!L.length) return [];
  if (k === "survivor") { const alive = L.filter(r => r.alive); if (alive.length) return alive; }
  if (k === "king") { const c = L.filter(r => r.crown); if (c.length) return c; }
  const top = L[0].score; return L.filter(r => r.score === top);
}

/* ---------- 📺 the big screen (the projector's event frame + the reveal) ---------- */
/* 📜 Dec 7 (Ms. Ariana): the RULES, announced in Morning mode (and in the afternoon of a week whose morning didn't show them yet:
   cls.inc.ann = the week the rules were shown, saved by the console once per week) */
const RULES = {
  survivor: ["Everyone starts ON the island Monday morning.", "Every school day: hit <b>120 XP</b> and close <b>ALL your rings</b> to stay on the island.", "Miss a school day and you’re <b>voted off</b> when the day is over.",
    "\u{1F3E1} <b>Weekend work counts!</b> Still on the island? Every weekend day with 120 XP + ALL rings = <b>one more spot on the wheel</b>.", "\u{1F513} <b>Open your Treasure Vault</b> (weekend work counts!) and it forgives <b>one missed day</b>: voted off? You're back on the island!", "\u{1F504} <b>One comeback:</b> voted off? A <b>120 XP</b> day with <b>ALL your rings closed</b> brings you back. <b>Catch up on the weekend</b> to come back, too!", "\u{1F4C5} Everyone needs <b>600 XP for the week</b> (your weekly goal) to be in Monday's spin, and that goes for a comeback too!", "\u{1F3A1} <b>Next Monday</b> we spin the survivors for <b>2 winners!</b>"],
  pb: ["You’re racing <b>yourself</b>, not your classmates!", "We compare your XP <b>this week</b> to <b>your usual week</b> (your average of the last 3 weeks).", "The biggest jump wins. 120% of your usual beats 105%, even with less XP!", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal). Weekend work counts!",
    "\u{1F3E1} <b>Weekend work counts!</b> The week runs Monday to Sunday.", "\u{1F513} <b>Open your Treasure Vault</b> this week = <b>+10%</b>!", "\u{1F3C6} <b>Next Monday</b> we pull the <b>2 winners</b>: the 2 biggest jumps!"],
  bounty: ["Every day there are <b>3 new missions</b> on the Bounty Board, <b>weekends too!</b>", "Each mission you finish earns <b>bounty points</b> (+1 to +4). The Keep checks them for you!", "Open your \u{1F3C6} Challenges tab to see today’s missions and your points.", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal). Weekend work counts!",
    "\u{1F3E1} Weekend missions count! The week runs Monday to Sunday.", "\u{1F513} <b>Open your Treasure Vault</b> this week = <b>+5 bounty points</b>!", "\u{1F3C6} <b>Next Monday</b> we pull the <b>2 winners</b>: the 2 most bounty points. Ties go to the wheel!"],
  king: ["Every day, the student with the <b>most XP</b> (who also hit <b>120 XP + ALL rings</b>) takes the \u{1F451} crown.", "The crown can change hands EVERY day. Knock the King off the throne!", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal). Weekend work counts!", "\u{1F3E1} <b>Weekend work counts!</b> Weekend crown days count too (the week runs Monday to Sunday).",
    "\u{1F513} <b>Open your Treasure Vault</b> this week = <b>+1 crown day</b>!", "\u{1F3C6} <b>Next Monday</b> we pull the <b>2 winners</b>: the King at the end of Sunday + the runner-up.", "A tie goes to the wheel!"]
};
// was this week's rules announcement already done? (ann = { wk, d, m }) Stays put for the rest of the screen it was shown on, so the
// step doesn't flip to the check-in the moment it's saved. Morning: done on an EARLIER day. Afternoon: done in this morning's mode or earlier.
export const incAnn = cls => { const a = ((cls && cls.inc) || {}).ann; return a && typeof a === "object" && a.wk === weekKey(cls) ? a : null; };
export const incRulesShown = (cls, mode) => { const a = incAnn(cls); if (!a) return false; return a.d < azToday() || (mode === "pm" && a.m === "am"); };
export function incRules(cls) {
  const k = incKey(cls), I = INC[k]; if (!I) return "";
  return '<div class="incrules"><b class="incrt">\u{1F4DC} HOW TO WIN</b><ol>' + (RULES[k] || []).map(r => "<li>" + r + "</li>").join("") + "</ol>" +
    '<div class="incprize">\u{1F381} <b>The prize:</b> <b>2 winners</b>, pulled next Monday! Each one picks 2,000 XP, a $20 gift card, or a prize up to $20.' + (((cls.inc || {}).sitout === false) ? "" : ' <small>(Last week\u2019s winners play for fun this week.)</small>') + "</div></div>";
}
export function incScreen(cls, students, view) {
  const k = incKey(cls), I = INC[k]; if (!I) return '<div class="mxscreen incscreen"><h1>No Weekly Incentive this week</h1></div>';
  const L = incBoard(students, cls), today = azToday();
  if (view === "rules") return '<div class="mxscreen incscreen inc-' + k + ' rules"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div><div class="inchead"><span class="mxwtag">\u{1F3C6} NEW THIS WEEK · TWO WINNERS</span><span class="inctitle"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><h1>' + I.ic + " " + esc(I.name) + "</h1></span></div>" + incRules(cls) +
    (k === "bounty" ? '<div class="incbounty"><b>\u{1F5FA}\uFE0F Today\u2019s bounties</b>' + bountyFor(cls, today).map(b => "<span>" + esc(b.t) + " <i>+" + b.p + "</i></span>").join("") + "</div>" : "") + "</div>";
  let mid = "";
  if (k === "bounty") mid += '<div class="incbounty"><b>\u{1F5FA}️ Today’s bounties</b>' + bountyFor(cls, today).map(b => "<span>" + esc(b.t) + " <i>+" + b.p + "</i></span>").join("") + "</div>";
  if (k === "survivor") { const a = L.filter(r => r.alive).length; const bk = L.filter(r => r.alive && r.back).length; mid += '<div class="incbig">\u{1F3DD}️ <b>' + a + "</b> still on the island · " + (L.length - a) + " voted off" + (bk ? " · \u{1F504} " + bk + " came back" : "") + '</div><div class="incsub">Voted off? A 120 XP day with ALL your rings brings you back (weekends too!), then 600 XP for the week gets you in the spin.</div>'; }
  if (k === "king") { const c = L.filter(r => r.crown); mid += '<div class="incbig">\u{1F451} ' + (c.length ? "The crown: <b>" + c.map(r => esc(r.s.name)).join(" & ") + "</b>" : "Nobody has the crown yet today!") + "</div>"; }
  const out = '<div class="mxscreen incscreen inc-' + k + (view === "both" ? " both" : "") + '"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div><div class="inchead"><span class="mxwtag">\u{1F3C6} THIS WEEK’S INCENTIVE · TWO WINNERS</span><span class="inctitle"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><h1>' + I.ic + " " + esc(I.name) + "</h1></span><p>" + esc(I.short) + "</p></div>" + (view === "both" ? '<div class="inccols">' + incRules(cls) + '<div class="incright">' : "") + mid +
    '<ol class="incboard">' + L.slice(0, 10).map((r, i) => '<li class="' + (r.alive === false ? "off" : "") + (r.out ? " sit" : "") + '"><span class="n">' + (i + 1) + "</span><b>" + esc(r.s.name) + "</b><small>" + esc(r.line) + (r.out ? " · sitting out (last week’s winner)" : "") + "</small></li>").join("") + "</ol></div>";
  return view === "both" ? out.replace(/<\/div>$/, "</div></div></div>") : out;
}
// 🎉 the reveal: every screen (students + projector) until she closes it
let rRoot = null, rSig = "";
export function incRevealSync(o) {
  const W = o && o.cls && o.cls.incWin, show = !!(W && W.open && Date.now() - new Date(W.at).getTime() < 30 * 60000) && !(o.closed && o.closed[W.id]);
  if (!show) { if (rRoot) { rRoot.remove(); rRoot = null; rSig = ""; } return; }
  if (rSig === W.id) return; rSig = W.id;
  if (!rRoot) { rRoot = document.createElement("div"); rRoot.id = "increveal"; document.body.appendChild(rRoot); }
  const I = INC[W.k] || { ic: "\u{1F3C6}", name: "Weekly Incentive" }, pool = (W.pool || []).slice(0, 30), me = o.me && incIsWinner(W, o.me), two = Array.isArray(W.winners) && W.winners.length > 1;
  rRoot.innerHTML = '<div class="incrv"><div class="incrvbox"><span class="mxwtag">' + I.ic + " " + esc(I.name).toUpperCase() + '</span><h2>' + (two ? "And the winners are…" : "This week\u2019s winner is…") + "</h2>" +
    (pool.length > 1 ? (() => { const L = pool.concat(pool).concat([W.name]); return '<div class="incspin" style="--n:' + (L.length - 1) + '">' + L.map(n => "<span>" + esc(n) + "</span>").join("") + "</div>"; })() : "") +
    '<img class="inctrophy" src="assets/incentive/trophy.webp" alt="" onerror="this.remove()"><div class="incname' + (two ? " two" : "") + '" style="animation-delay:' + (pool.length > 1 ? 4.2 : 1.2) + 's">' + (two ? W.winners.map(x => "\u{1F3C6} " + esc(x.name)).join("<br>") : "\u{1F3C6} " + esc(W.name)) + "!</div>" +
    (me ? '<p class="incme" style="animation-delay:' + (pool.length > 1 ? 5 : 2) + 's">That’s YOU! Pick your prize on your page \u{1F381}</p>' : "") +
    (o.teacher ? "" : '<button class="btn" data-incrv="close" style="animation-delay:6s">\u{1F389} Yay!</button>') + "</div></div>";
  rRoot.onclick = e => { if (e.target.closest("[data-incrv]")) { if (o.closed) o.closed[W.id] = 1; rRoot.remove(); rRoot = null; } };
}

/* ---------- 🧑‍🎓 the student's card + the winner's prize pick ---------- */
export function incCard(st, cls, students) {
  if (!st || !cls) return "";
  const W = cls.incWin, mine = W && incIsWinner(W, st.id) && !(st.incPick && st.incPick.id === W.id);
  let h = "";
  if (mine) h += '<div class="card inccard incwin"><div class="card-head"><h2>\u{1F3C6} You won ' + esc((INC[W.k] || {}).name || "the Weekly Incentive") + "!</h2></div>" +
    '<p class="small" style="margin:0 0 8px;">Pick your prize:</p><div class="incpicks">' +
    '<button class="btn gold" data-incp="xp">⭐ 2,000 XP</button><button class="btn" data-incp="gift">\u{1F4B3} A gift card ($20)</button><button class="btn" data-incp="other">\u{1F381} Something else (up to $20)</button></div>' +
    '<div class="incpform" id="incPForm" hidden><input id="incPName" maxlength="40" placeholder="Which gift card? (like Target or Roblox)"><input id="incPLink" type="url" maxlength="500" placeholder="\u{1F517} Paste the link to your prize" hidden>' +
    '<button class="btn gold small" data-incp="send">\u{1F4E8} Send to Ms. Ariana</button></div></div>';
  if (!incOn(cls)) return h;
  const k = incKey(cls), I = INC[k], L = incBoard(students, cls), i = L.findIndex(r => r.s.id === st.id), r = L[i];
  if (!r) return h;
  let line = k === "pb" ? r.lineT : k === "king" ? "your XP today: " + dayTot(st, azToday()) + " · " + r.line : r.line;
  if (k === "bounty") line = '<span class="incbt">' + bountyFor(cls, azToday()).map((b, j) => '<span class="' + (r.today[j] ? "ok" : "") + '">' + (r.today[j] ? "✅ " : "⬜ ") + esc(b.t) + " (+" + b.p + ")</span>").join("") + "</span>" + r.line;
  return h + '<div class="card inccard inc-' + k + '"><div class="card-head"><h2><img class="incic" src="assets/incentive/' + k + '-icon.webp" alt="" onerror="this.remove()"><span class="ince">' + I.ic + " </span>" + esc(I.name) + '</h2><span class="fact">#' + (i + 1) + " of " + L.length + "</span></div>" +
    '<p class="small" style="margin:0 0 6px;">' + esc(I.short) + "</p><p style=\"margin:0;\"><b>You:</b> " + (k === "bounty" ? line : esc(line)) + "</p>" +
    (r.out ? '<p class="small muted" style="margin:6px 0 0;">You won last week, so this week you’re playing for fun (you can’t win this one).</p>' : "") + "</div>";
}
if (typeof document !== "undefined") document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-incp]"); if (!b || !SC) return;
  const a = b.dataset.incp, f = document.getElementById("incPForm"), nm = document.getElementById("incPName"), ln = document.getElementById("incPLink");
  if (a === "gift" || a === "other") { SC.kind = a; f.hidden = false; nm.placeholder = a === "gift" ? "Which gift card? (like Target or Roblox)" : "What is it? (a few words)"; ln.hidden = a !== "other"; nm.focus(); return; }
  const st = SC.st(), cls = SC.cls(), W = cls && cls.incWin; if (!st || !W || !incIsWinner(W, st.id)) return;
  let kind = a === "xp" ? "xp" : SC.kind, name = a === "xp" ? "2,000 XP" : String((nm && nm.value) || "").trim().slice(0, 40), link = kind === "other" ? String((ln && ln.value) || "").trim().slice(0, 500) : "";
  if (kind === "gift") name = (name || "A") + " gift card ($20)";
  if (kind === "other" && !/^https:\/\/[^\s"'<>]+$/i.test(link)) { SC.flash("Paste the link to your prize first (it starts with https://)."); return; }
  if (kind === "other" && !name) name = "My prize";
  if (!kind || (kind !== "xp" && !name)) return;
  const at = new Date().toISOString(), e = { id: "prize", src: "inc", wk: W.wk, prizeName: "\u{1F3C6} " + name + " (" + ((INC[W.k] || {}).name || "Weekly Incentive") + ")", at };
  if (link) e.link = link;
  await SC.patch({ incPick: { id: W.id, kind, name, link, at }, spinLog: (st.spinLog || []).concat([e]) });
  SC.flash("\u{1F4E8} Sent! Ms. Ariana will get you your " + name + ".", true);
});
let SC = null;
export function incStudent(c) { SC = c; }

/* ---------- 🧑‍🏫 the console card ---------- */
let TC = null;
export function incConsole(c) { TC = c; }
export function incAdmin(students, cls) {
  if (!cls) return "";
  const wk = weekKey(cls), k = incKey(cls), I = cls.inc || {}, rw = incRevealWk(cls), W = cls.incWin && (cls.incWin.wk === wk || cls.incWin.wk === addDays(wk, -7)) ? cls.incWin : null;
  const btn = (a, l, c) => '<button class="btn small ' + (c || "") + '" data-inc="' + a + '">' + l + "</button>";
  let h = '<div class="card inccardc" id="incCard"><div class="card-head"><h2>\u{1F3C6} Weekly Incentive</h2><span class="fact">' + (INC[k] ? INC[k].ic + " " + esc(INC[k].name) + " this week" : "off this week") + "</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">One whole-class challenge a week (Monday to Sunday), TWO winners pulled the next Monday. Each winner picks 2,000 XP (you send it; it isn’t added to the Keep), a $20 gift card, or another prize up to $20. Their pick lands on your Prize winners list.</p>' +
    '<div class="row" style="gap:6px;flex-wrap:wrap;">' + Object.entries(INC).map(([x, v]) => btn("k:" + x, v.ic + " " + esc(v.name), k === x ? "gold" : "ghost")).join("") + btn("k:", "Off", k ? "ghost" : "gold") + "</div>";
  // plan the next 3 weeks
  h += '<p class="small" style="margin:10px 0 4px;"><b>\u{1F5D3}️ Next weeks</b></p><div class="incplan">' + [1, 2, 3].map(n => { const w = addDays(wk, 7 * n), v = incKey(cls, w);
    return '<label class="small">Week of ' + new Date(w + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ' <select data-incplan="' + w + '"><option value="">Off</option>' + Object.entries(INC).map(([x, o]) => '<option value="' + x + '"' + (v === x ? " selected" : "") + ">" + esc(o.name) + "</option>").join("") + "</select></label>"; }).join("") + "</div>";
  h += '<label class="small" style="display:block;margin-top:8px;"><input type="checkbox" data-inc="sitout"' + (I.sitout === false ? "" : " checked") + "> Last week’s winners sit out (still play, can’t win)</label>";
  if (INC[k]) {
    const L = incBoard(students, cls), F = incFinalists(students, cls);
    if (k === "bounty") { const today = bountyFor(cls, azToday()).map(b => b.k), A = bountyAllowed(cls).map(b => b.k), set = ((cls.inc || {}).bm) || [];
      h += '<p class="small" style="margin:10px 0 4px;"><b>\u{1F5FA}️ Today’s 3 bounties</b> ' + btn("reroll", "\u{1F3B2} Pick 3 at random", "ghost") + "</p><ul class=\"small\" style=\"margin:0;\">" + bountyFor(cls, azToday()).map(b => "<li>" + esc(b.t) + " (+" + b.p + ")</li>").join("") + "</ul>" +
        '<details class="incbm"><summary><b>\u{1F4CB} Mission list</b> <span class="muted small">(tick the ones the board can pick from · ' + (set.length ? set.length + " ticked" : "★ starters") + " · ＋ today puts one in today’s 3)</span></summary>" +
        [...new Set(BOUNTY.map(b => b.g))].map(g => '<div class="incbmg"><b>' + esc(g) + "</b>" + BOUNTY.filter(b => b.g === g).map(b => { const off = b.need && !b.need(cls);
          return '<div class="incbmr' + (off ? " off" : "") + '"><label><input type="checkbox" data-incbm="' + b.k + '"' + (A.includes(b.k) ? " checked" : "") + (off ? " disabled" : "") + "> " + esc(b.t) + ' <span class="muted">+' + b.p + (b.star ? " ★" : "") + (off ? " · not on right now" : "") + "</span></label>" +
            (A.includes(b.k) ? '<button class="linkbtn" data-inc="today:' + b.k + '">' + (today.includes(b.k) ? "✅ today" : "＋ today") + "</button>" : "") + "</div>"; }).join("") + "</div>").join("") + "</details>"; }
    h += '<p class="small" style="margin:10px 0 4px;"><b>Standings</b> <span class="muted">(updates by itself from the XP the Keep already has)</span></p><ol class="incboardc">' +
      L.map(r => '<li class="' + (r.alive === false ? "off" : "") + (r.out ? " sit" : "") + '"><b>' + esc(r.s.name) + "</b> <span>" + esc(r.lineT || r.line) + (r.out ? " · sits out" : "") + (r.wkShort ? " · " + r.wkHave + "/" + r.wkNeed + " XP week" : "") + "</span></li>").join("") + "</ol>" +
      '<p class="small" style="margin:8px 0 4px;">' + (F.length > 1 ? "\u{1F3A1} <b>" + F.length + " in the running</b>: the reveal spins between them." : F.length ? "\u{1F3C6} Winning right now: <b>" + esc(F[0].s.name) + "</b>" : "Nobody can win yet.") + "</p>";
  }
  h += '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px;">' + (INC[incKey(cls, rw)] && !(W && W.wk === rw) && (rw !== wk || azToday() >= addDays(wk, 4)) ? btn("reveal", "\u{1F389} Reveal the 2 winners of " + (rw === wk ? "this week (early)" : "last week (" + INC[incKey(cls, rw)].name + ")") + " on every screen", "gold") : "") +
    (W ? "<span class=\"small\">\u{1F3C6} " + (W.wk === wk ? "This week" : "Last week") + ": <b>" + esc(W.name) + "</b>" + (W.open ? " · \u{1F4FA} on every screen" : "") + "</span>" + (W.open ? btn("close", "✖ Close it on every screen") : "") + btn("undo", "↩ Undo the reveal", "ghost") : "") + "</div>";
  return h + "</div>";
}
if (typeof document !== "undefined") {
  document.addEventListener("click", async ev => {
    const b = ev.target.closest && ev.target.closest("[data-inc]"); if (!b || !TC || b.type === "checkbox") return;
    const cls = TC.cls(), students = TC.students(), wk = weekKey(cls), [a, x] = b.dataset.inc.split(/:(.*)/);
    if (a === "k") return TC.save({ "inc.k": x || "", ["inc.plan." + wk]: x || "" }, x ? INC[x].ic + " " + INC[x].name + " is this week’s incentive." : "No incentive this week.");
    if (a === "today") { const cur = bountyFor(cls, azToday()).map(b => b.k); let L = cur.includes(x) ? cur.filter(y => y !== x) : cur.concat([x]); if (L.length > 3) L = L.slice(L.length - 3);
      return TC.save({ ["incBm." + azToday()]: L }, L.length < 3 ? "Pick " + (3 - L.length) + " more for today." : "\u{1F5FA}️ Today’s bounties are set."); }
    if (a === "reroll") { const L = bountyAllowed(cls).map(o => o.k), out = []; while (out.length < 3 && L.length) out.push(L.splice(Math.floor(Math.random() * L.length), 1)[0]); return TC.save({ ["incBm." + azToday()]: out }); }
    if (a === "reveal") { const rw = incRevealWk(cls), k = incKey(cls, rw); if (!k) return TC.flash("No incentive to reveal.");
      const all = incBoard(students, cls, rw, true).filter(r => !r.out && !r.noWk), F = incFinalists(students, cls, rw, true); if (!all.length) return TC.flash("Nobody can win yet (to win, a student needs the week’s XP goal).");
      if (!confirm("Reveal the " + N_WIN + " winners of " + INC[k].name + " (week of " + new Date(rw + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ") on every screen now?")) return;
      // Survivor: a wheel with an extra spot for every weekend full day; ties spin; then the next best fill the rest
      const pool = []; (k === "survivor" ? F : F).forEach(r => { for (let n = 0; n < (k === "survivor" ? Math.max(1, r.spots || 1) : 1); n++) pool.push(r); });
      const W2 = []; while (W2.length < N_WIN && pool.length) { const r = pool[Math.floor(Math.random() * pool.length)]; W2.push(r); for (let n = pool.length - 1; n >= 0; n--) if (pool[n] === r) pool.splice(n, 1); }
      all.forEach(r => { if (W2.length < N_WIN && !W2.some(x => x.s.id === r.s.id)) W2.push(r); });
      const id = "inc" + Date.now().toString(36), winners = W2.map(r => ({ sid: r.s.id, name: r.s.name || "?" }));
      return TC.save({ incWin: { id, wk: rw, k, sid: winners[0].sid, name: winners.map(x => x.name).join(" & "), winners, pool: F.map(r => r.s.name || "?"), at: new Date().toISOString(), open: true }, ["incHist." + rw]: { k, sids: winners.map(x => x.sid), sid: winners[0].sid, name: winners.map(x => x.name).join(" & ") } },
        "\u{1F389} " + winners.map(x => x.name).join(" & ") + " won! It\u2019s on every screen."); }
    if (a === "close") return TC.save({ "incWin.open": false });
    if (a === "undo") { const W = cls.incWin; if (!W || !confirm("Undo the reveal? (A prize a winner already picked stays on your Prize winners list.)")) return; return TC.save({ incWin: null, ["incHist." + W.wk]: null }); }
  });
  document.addEventListener("change", ev => {
    const el = ev.target; if (!TC || !el || !el.dataset) return;
    if (el.dataset.inc === "sitout") return TC.save({ "inc.sitout": !!el.checked });
    if (el.dataset.incbm) { const cls = TC.cls(), cur = bountyAllowed(cls).map(b => b.k); const L = el.checked ? [...new Set(cur.concat([el.dataset.incbm]))] : cur.filter(k => k !== el.dataset.incbm); return TC.save({ "inc.bm": L }); }
    if (el.dataset.incplan) return TC.save({ ["inc.plan." + el.dataset.incplan]: el.value || "" });
  });
}

/* ---------- 🏆 Dec 7 (Ms. Ariana): the big, interactive incentive panel on the student's 🏆 Challenges tab ----------
   Everything here is just for fun on their own screen (taps, animations, stamps): nothing is saved, no reads. */
const DAYW = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" });
const stampKey = (sid, d) => "ck-incstamp:" + sid + ":" + d;
const stamps = (sid, d) => { try { return JSON.parse(localStorage.getItem(stampKey(sid, d)) || "[]") || []; } catch (e) { return []; } };
export function incBig(st, cls, students) {
  if (!st || !cls) return "";
  const W = cls.incWin, won = W && incIsWinner(W, st.id) && !(st.incPick && st.incPick.id === W.id) ? incCard(st, cls, students).split('<div class="card inccard inc-')[0] : "";
  if (!incOn(cls)) return won + '<div class="incx none"><b>\u{1F3C6} No Weekly Incentive this week</b><small>Check back next week!</small></div>';
  const k = incKey(cls), I = INC[k], L = incBoard(students, cls), i = L.findIndex(r => r.s.id === st.id), r = L[i] || {}, today = azToday(), wk = weekKey(cls);
  const face = s => { const g = String((companionOfS(s) || {}).glyph || ""), m = /src="([^"]+)"/.exec(g); return m ? '<img class="incface" src="' + esc(m[1]) + '" alt="">' : '<span class="incface">\u{1F43E}</span>'; };
  let mid = "";
  if (k === "survivor") {
    // 🔥 Dec 8 (Ms. Ariana): a drawn tiki torch for each student (her own torch art replaces it if assets/incentive/torch-lit.webp /
    // torch-out.webp are uploaded), the week as day tiles, and no emoji boxes
    const days = incDays(cls, wk), LOG = r.log || {};
    const torch = (lit, n) => '<span class="tch" style="--n:' + n + '">' + '<img src="assets/incentive/torch-' + (lit ? "lit" : "out") + '.webp" alt="" onerror="this.remove()">' +
      '<svg viewBox="0 0 40 84" style="--d:' + ((n * 137) % 900) + 'ms" aria-hidden="true">' +
      (lit ? '<g class="fl"><path d="M20 2C26 10 31 15 31 22C31 28 26 31 20 31C14 31 9 28 9 22C9 17 13 14 15 8C16 13 18 14 19 14C19 9 18 6 20 2Z" fill="#FF6A1A"/>' +
        '<path d="M20 10C24 15 26 18 26 23C26 27 23 29 20 29C17 29 14 27 14 23C14 20 16 18 17 15C18 18 19 19 20 19C20 16 19 13 20 10Z" fill="#FFB52E"/>' +
        '<path d="M20 18C22 21 23 23 23 25C23 27 22 28 20 28C18 28 17 27 17 25C17 23 18 21 20 18Z" fill="#FFF3A6"/></g>'
        : '<g class="sm"><path d="M20 26C17 22 23 19 20 15C18 12 21 9 20 6" fill="none" stroke="#B9B2C6" stroke-width="2.4" stroke-linecap="round"/></g>') +
      '<path d="M10 28H30L28 46Q20 50 12 46Z" fill="#9A5E26"/><path d="M10 28H30L29.4 32H10.6Z" fill="#6E3E14"/>' +
      '<rect x="13.5" y="34" width="4.5" height="3" rx="1.2" fill="#3E2008"/><rect x="22" y="34" width="4.5" height="3" rx="1.2" fill="#3E2008"/>' +
      '<path d="M14 40Q20 45 26 40" fill="none" stroke="#3E2008" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="17" y="47" width="6" height="36" rx="2" fill="#B87A36"/><rect x="17" y="47" width="2" height="36" fill="#D69A52"/>' +
      '<path d="M16 50H24M16 53H24" stroke="#E8C98A" stroke-width="2"/><path d="M16.5 64H23.5M16.5 76H23.5" stroke="#8A5520" stroke-width="1.6"/></svg></span>';
    mid = '<div class="incisle">' + L.map((x, n) => '<span class="inctorch' + (x.alive ? " lit" : " out") + (x.s.id === st.id ? " me" : "") + '"' + (x.s.id === st.id ? ' data-incx="torch"' : "") + ">" + torch(x.alive, n) + "<small>" + esc(String(x.s.name || "").split(" ")[0]) + "</small></span>").join("") + "</div>" +
      '<div class="incdays">' + days.map(d => { const school = isSchool(cls, d), v = d > today ? "later" : LOG[d] || (school ? "later" : "rest"),
          T = { vault: ["✓", "Saved by the vault"], ok: ["✓", "Made it"], bonus: ["+1", "Wheel spot"], out: ["✕", "Voted off"], back: ["↺", "Comeback"], rest: ["–", "Day off"], now: ["", "Today"], off: ["✕", "Out"], later: ["", ""] }[v] || ["", ""];
        return '<span class="dt ' + v + (d === today ? " today" : "") + (school ? "" : " wkend") + '" title="' + esc(T[1]) + '"><small>' + DAYW(d) + "</small><b>" + T[0] + "</b></span>"; }).join("") + "</div>" +
      '<p class="inctip">' + (r.short ? "\u{1F504} You're back on the island! Now reach <b>" + r.wkNeed + " XP</b> this week (you have " + r.wkHave + ") to be in Monday's spin. Weekend work counts! " : "") + (r.alive && !r.short ? (r.spots > 1 ? "\u{1F3A1} You have <b>" + r.spots + " spots</b> on Monday\u2019s wheel! " : "Weekend days with 120 + rings = extra wheel spots! ") + (r.vSaved ? "\u{1F513} Your vault saved you from a missed day! " : r.vault ? "\u{1F513} Your open vault will forgive one missed day. " : "\u{1F513} Open your vault to be safe from one missed day! ") + "Tap your torch!" : r.back ? "" : "Come back: open your <b>Treasure Vault</b> this week, or get <b>120 XP + ALL your rings</b> in one day (weekends count!). Then reach <b>" + (r.wkNeed || 600) + " XP</b> for the week to be in the spin!") + "</p>";
  }
  if (k === "pb") {
    const pct = r.score || 0, w = Math.min(200, pct);
    mid = '<div class="incrace"><span class="incgoal" style="left:50%"><b>100%</b><small>your usual</small></span>' + [125, 150].map(g => '<span class="incgoal sm" style="left:' + g / 2 + '%"><b>' + g + "%</b></span>").join("") +
      '<button class="incrunner" data-incx="run" style="left:' + (w / 2).toFixed(1) + '%">' + face(st) + "<b>" + pct + "%</b></button></div>" +
      '<p class="inctip">' + (r.now || 0) + " XP this week (weekend included) · your usual week: " + (r.base || 0) + " XP." + (pct < 100 ? " <b>" + Math.max(0, (r.base || 0) - (r.now || 0)) + " XP</b> more to beat your usual!" : pct < 125 ? " <b>" + Math.max(0, Math.ceil((r.base || 0) * 1.25) - (r.now || 0)) + " XP</b> more for 125%!" : " You're flying! \u{1F680}") + " Tap yourself to sprint!</p>";
  }
  if (k === "bounty") {
    const B = bountyFor(cls, today), S = stamps(st.id, today);
    mid = '<div class="incposters">' + B.map((b, j) => { const done = !!(r.today || [])[j], got = done && S.includes(b.k);
      return '<button class="incwanted' + (done ? " done" : "") + (got ? " got" : "") + '"' + (done && !got ? ' data-incx="stamp:' + b.k + '"' : "") + '><small>WANTED</small><b>' + esc(b.t) + "</b><em>+" + b.p + " pts</em>" + (got ? '<i class="incstamp">CLAIMED!</i>' : done ? '<span class="incclaim">Tap to claim! ⭐</span>' : "") + "</button>"; }).join("") + "</div>" +
      '<p class="inctip">\u{1F3C6} <b>' + (r.score || 0) + " bounty points</b> this week. Finish a mission and tap its poster to stamp it!</p>";
  }
  if (k === "king") {
    const K = L.filter(x => x.crown), kx = K[0], my = dayTot(st, today), top = kx ? dayTot(kx.s, today) : 0, gap = Math.max(0, top - my + 1);
    mid = '<div class="incthrone"><img class="incthr" src="assets/incentive/king-icon.webp" alt=""><div class="incking">' + (kx ? K.map(x => face(x.s) + "<b>" + esc(x.s.name) + "</b>").join("") + '<small class="incbeat">\u{1F3AF} ' + top + " XP to beat</small>" : "<b>The throne is empty!</b>") + "</div>" +
      (r.crown ? '<p class="incyou">\u{1F451} <b>YOU are the King!</b> Keep earning to hold the crown.</p>' : '<button class="incduel" data-incx="duel">⚔️ Challenge the King!</button><p class="incgap" id="incGap" hidden>' +
        (kx ? "You need <b>" + gap + " more XP</b> today" + (fullSet(students, cls, today).has(st.id) ? "" : " (and 120 + your rings)") + " to take the crown!" : "Hit <b>120 XP + your rings</b> and the crown is yours!") + "</p>") + "</div>";
  }
  return won + '<div class="incx inc-' + k + '"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div>' +
    '<span class="inctitle sm"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.remove()"><b>' + esc(I.name) + "</b></span>" +
    '<div class="incmine">' + face(st) + "<b>You: #" + (i + 1) + " of " + L.length + "</b><small>" + esc((k === "king" ? "your XP today: " + dayTot(st, today) + " · " : "") + (k === "pb" ? r.lineT || "" : r.line || "")) + "</small></div>" + mid +
    '<ol class="incmini">' + L.slice(0, 5).map((x, n) => '<li class="' + (x.s.id === st.id ? "you" : "") + (x.alive === false ? " off" : "") + '"><span class="n">' + (n + 1) + "</span>" + face(x.s) + "<b>" + esc(x.s.name) + "</b><small>" + esc(x.line) + "</small></li>").join("") + "</ol>" +
    (r.out ? '<p class="inctip">You won last week, so this week you’re playing for fun.</p>' : "") +
    (!r.out && r.wkShort ? '<p class="inctip">\u{1F4C5} To be in Monday\u2019s pull you also need <b>' + r.wkNeed + " XP this week</b> (you have " + r.wkHave + "). Weekend work counts!</p>" : "") +
    '<details class="incrl"><summary>\u{1F4DC} How to win</summary><ol>' + (RULES[k] || []).map(x => "<li>" + x + "</li>").join("") + '</ol></details><p class="incprz">\u{1F381} TWO winners, pulled next Monday! Each picks 2,000 XP, a $20 gift card, or a prize up to $20.</p></div>';
}
let companionOfS = () => null;
export function incSetCompanion(f) { companionOfS = f; }
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-incx]"); if (!b) return; const a = b.dataset.incx;
  if (a === "torch" || a === "run") { b.classList.remove("go"); void b.offsetWidth; b.classList.add("go"); return; }
  if (a === "duel") { const g = document.getElementById("incGap"); if (g) { g.hidden = false; g.classList.remove("go"); void g.offsetWidth; g.classList.add("go"); } b.classList.add("go"); return; }
  if (a.startsWith("stamp:") && SC) { const st = SC.st(); if (!st) return; const d = azToday(), L = stamps(st.id, d); if (!L.includes(a.slice(6))) L.push(a.slice(6));
    try { localStorage.setItem(stampKey(st.id, d), JSON.stringify(L)); } catch (e) {}
    b.classList.add("got"); b.removeAttribute("data-incx"); const c = b.querySelector(".incclaim"); if (c) c.outerHTML = '<i class="incstamp">CLAIMED!</i>'; }
});
