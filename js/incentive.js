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
import { esc, weekKey } from "./game.js?v=20261218k";
import { azToday, azNow, family, sparkleImg } from "./collect.js?v=20261218a";
import { addDays, vaultGift, wkGoalOf, weekGoalAt, ringDay, vaultMet } from "./doors.js?v=20261218k";
import { dailyPool } from "./wheel.js?v=20261218k";
import { CREATURES, FAMILIES } from "./creatures.js?v=20261218a";
import { duckImgOf } from "./shop-data.js?v=20261214x";   // 🪐 Dec 11: Planet Hopping uses each student's own S.S. Duck
import { RACE_CT, RACE_MAP, RB_AT, DT_AT, raceCountry, rimg, raceOf, raceDay, racePoints, raceSum, routeCards, raceGame } from "./race.js?v=20261214x";   // 🌍 Dec 10

export const INC = {
  survivor: { ic: "\u{1F3DD}️", name: "Survivor", short: "Hit 120 XP + close ALL your rings every day to stay on the island. Miss a day and you’re voted off (one comeback: a 120 XP day with all your rings, and then 600 XP for the week). Open your Treasure Vault and you're safe all week! Catch up on the weekend to come back! Weekend days are bonus days: extra spots on the wheel, or your comeback. Next Monday the survivors (with 600 XP for the week) spin for 2 winners!" },
  pb: { ic: "\u{1F4C8}", name: "Personal Best Champion", short: "Beat YOUR OWN usual week! Your XP this week (weekend included) compared to your average week. The 2 biggest jumps win, pulled next Monday. You need 600 XP for the week to win, and weekend work counts!" },
  bounty: { ic: "\u{1F5FA}️", name: "Bounty Board", short: "3 new missions every day, weekends too. Each one you finish earns bounty points. The 2 top bounty hunters win, pulled next Monday! You need 600 XP for the week to win, and weekend work counts." },
  tower: { ic: "\u{1F5FC}", name: "Climb the Tower", short: "Every day a new creature guards the stairs. Hit 120 XP + close ALL your rings to beat it and climb a floor (weekends too)! Reach floor 5 to be in Monday's spin; floors 6 and 7 add extra spots. You need 600 XP for the week to win." },
  bingo: { ic: "\u{1F3B1}", name: "Bingo Week", short: "You get your own bingo card with 9 goals. The Keep stamps a square when you do it (weekends count!). 3 in a row puts you in Monday's spin; the WHOLE card = 3 spots on the wheel. Open your Treasure Vault for the free middle square, and you're in the spin! You need 600 XP for the week to win." },
  chairs: { ic: "\u{1FA91}", name: "Musical Chairs", short: "Everyone gets a chair Monday. Every school day: hit 120 XP + close ALL your rings to keep it. Miss a day and the music stops: your chair is gone, no comebacks! Weekend days with 120 + ALL rings add a spot on the wheel. Open your Treasure Vault and your chair is safe all week! You need 600 XP for the week to be in the spin." },
  duel: { ic: "\u2694\uFE0F", name: "Daily Duels", short: "Every day you get a new duel partner (weekends too). Hit 120 XP + ALL your rings to win your duel: 2 points! If you both do it, the most XP gets 2 and the other gets 1. Open your Vault for +2. The 2 most points win next Monday! You need 600 XP for the week to win." },
  coaster: { ic: "\u{1F3A2}", name: "Coaster Builder", short: "Pick your coaster car color! Every day with 120 XP + ALL your rings builds the next track piece (weekends too). A 150 XP day makes it GOLD. Finish all 5 pieces to be in Monday's spin; every full day after that is a test ride = an extra spot. Your Vault = your coaster is finished (or a test ride if it already is)! You need 600 XP for the week to win." },
  hop: { ic: "\u{1FA90}", name: "Planet Hopping", short: "Your own S.S. Duck rocket starts on Candy Planet! Every day with 120 XP + ALL your rings, it hops to the next planet (weekends too): Jelly, Crystal, Jungle, Lava, then Planet JP, the last stop. A 150 XP day = a turbo boost (half a hop). Land on Planet JP to be in Monday's spin; every hop after you land = an extra spot. Your Vault = a warp straight to Planet JP! You need 600 XP for the week to win." },
  bead: { ic: "\u{1F4FF}", name: "Bead Bracelet", short: "Every ring you close is a bead on your bracelet: red Math, blue Reading, green Language (weekends too)! A full day (120 XP + ALL rings) adds a silver star charm and a 150 XP day adds a rainbow sparkle bead. Finish with 12 beads + 3 charms to be in Monday's spin; every charm after that = an extra spot. Your Vault = a gold heart charm that finishes your bracelet! You need 600 XP for the week to win." },
  maze: { ic: "\u{1F33F}", name: "The Maze", short: "Every day with 120 XP + ALL your rings brings you to a fork in the maze (weekends too). Pick left or right: one way hides a gold key, the other a treasure! Find 3 gold keys to open the exit gate and be in Monday's spin; every key or treasure after that = an extra spot. Your Vault = a shortcut straight out of the maze! You need 600 XP for the week to win." },
  hero: { ic: "\u{1F9B8}", name: "Super Duck Squad", short: "A silly villain attacks Duck City every day (weekends too)! Hit 120 XP + ALL your rings to save the city and pick a hero duck to join your squad. A 150 XP day = 2 heroes! Recruit all 6 heroes to be in Monday's spin; every hero after that = an extra spot. Your Vault = your whole squad assembled! You need 600 XP for the week to win." },
  wiz: { ic: "\u{1FA84}", name: "Hogwarts Academy", short: "Put on the Sorting Hat to join Gryffindor, Ravenclaw, Hufflepuff or Slytherin (just for fun: every house works together)! Every day with 120 XP + ALL your rings, you learn that day\u2019s spell (weekends too). A 150 XP day brews a bonus potion. Collect 5 spells and potions to be in Monday\u2019s spin; every one after that = an extra spot. Your Vault = a golden wand that puts you in the spin! You need 600 XP for the week to win." },
  slive: { ic: "\u{1F4FA}", name: "Squishy Live", short: "The whole class runs a squishy unboxing livestream all week! Every XP you earn shows up in the stream chat under your own cute username and fills the bar to open the next blind box. Up to 3 squishies a day join the shelves (weekend boxes need half the XP). 120 XP + ALL rings = a SUPER CHAT boost; opening your Vault = a COLLAB that unlocks the secret squishy. 600 XP + ALL your rings for the week = your own blind box in Monday\u2019s reveal: 2 hold the golden bear = 2 winners!" },
  chef: { ic: "\u{1F469}\u200D\u{1F373}", name: "Chef Cook-Off", short: "Pick your signature dish! Every day the 3 judges give up to 3 stars: one for serving your dish (120 XP + ALL rings), one for 150 XP, and one for the day's twist. Weekend Bake Sale: a full day = 2 stars. Your Vault = +2 stars. The 2 chefs with the most stars win the Golden Apron! You need 600 XP for the week to win." },
  race: { ic: "\u{1F30D}", name: "Race Around the World", short: "Every day is a new country (weekends too)! Solve the Route Info clue, play the Roadblock game at 60 XP, pick your Detour at 90 XP, and hit 120 XP + ALL rings to check in at the Pit Stop and get your passport stamp. The 2 racers with the most points win! You need 600 XP for the week to win." },
  auction: { ic: "\u{1F528}", name: "Auction House", short: "Earn coins all week: 10 for every 120 XP + ALL rings day (weekends too), +5 for a 150 XP day, +10 for opening your Vault. Next Monday morning we hold a LIVE auction: one prize at a time, little prizes first, big prizes last. Bid your coins to win! Didn't win? You keep every coin for the next auction! You need 600 XP for the week to bid." },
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
/* 🏆 Dec 11 (Ms. Ariana): a "Last week's winners" step in Morning mode, right before the new rules, on the morning(s) until last week's
   winners are revealed (and for the rest of the reveal day). The Reveal button is on the step's card (the Weekly Incentive card). */
export const incLastWk = cls => addDays(weekKey(cls), -7);
export const incWinStepOn = cls => { const lw = incLastWk(cls); if (!incKey(cls, lw) || incKey(cls, lw) === "auction") return false; if (!((cls && cls.incHist) || {})[lw]) return true;
  const W = cls.incWin; return !!(W && W.wk === lw && String(W.at || "").slice(0, 10) === new Date().toISOString().slice(0, 10)); };
export function incWinScreen(cls, students) {
  const lw = incLastWk(cls), k = incKey(cls, lw), I = INC[k] || { ic: "\u{1F3C6}", name: "Weekly Incentive" }, H = ((cls && cls.incHist) || {})[lw], W = cls && cls.incWin && cls.incWin.wk === lw ? cls.incWin : null;
  const names = W && Array.isArray(W.winners) && W.winners.length ? W.winners.map(x => x.name) : H && H.name ? String(H.name).split(" & ") : [];
  const F = names.length ? [] : incFinalists(students || [], cls, lw, true);
  return '<div class="mxscreen incscreen incwinscr inc-' + k + '"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div><div class="inchead"><span class="mxwtag">\u{1F3C6} LAST WEEK\u2019S WINNERS</span>' +
    '<span class="inctitle"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><h1>' + esc(I.name) + "</h1></span></div>" +
    (names.length ? '<div class="iwnames">' + names.map((n, i) => '<div class="iwn" style="animation-delay:' + (0.2 + i * 0.5) + 's"><span>\u{1F3C6}</span><b>' + esc(n) + "</b></div>").join("") + '</div><p class="iwsub">' + (k === "auction" ? "Congratulations! Ms. Ariana will get you your prizes." : "Congratulations! Pick your prize: 2,000 XP, a $20 gift card, or a prize up to $20.") + '</p>'
      : '<div class="iwdrum">\u{1F941}</div><p class="iwsub">Who won? <b>' + F.length + "</b> " + (F.length === 1 ? "student is" : "students are") + " in the running" + (k === "auction" ? " for the auction prizes" : "") + "\u2026 Ms. Ariana is about to reveal the winners!</p>") + "</div>";
}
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
export const VAULT_BONUS = { survivor: "safe on the island all week", pb: "+10%", bounty: "+5 bounty points", king: "+1 crown day", tower: "straight to floor 5", auction: "+10 coins", bingo: "free square + in the spin", chairs: "your chair is safe all week", duel: "+2 duel points", coaster: "finishes your coaster", bead: "finishes your bracelet", hop: "a warp to Planet JP", maze: "straight out of the maze", hero: "your whole squad", wiz: "a golden wand: in the spin", slive: "a COLLAB: helps unlock the secret squishy", chef: "+2 stars", race: "a Fast Forward: +3 points" };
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
    const wkNeed = wkGoalOf(s, cls), wkHave = Math.round(weekXP(s, wk)); let short = back && alive && wkHave < wkNeed;
    let missed = short && final; if (missed) { alive = false; outOn = outOn || days[days.length - 1]; }
    if (V) { alive = true; short = false; missed = false; outOn = ""; vSaved = true; }   // 🔓 Dec 17 (Ms. Ariana): an open vault = straight to the end (safe, in the spin)
    return { s, alive, back, outOn, vSaved, vault: V, wkNeed, wkHave, short, spots: alive && !short ? spots : 0, log, score: (alive ? (short ? 50 : 100) : 0) + lasted, line: alive ? (V ? "safe: vault opened! \u{1F513}" : back ? (short ? "back on the island! needs " + wkHave + "/" + wkNeed + " XP this week to spin" : "back on the island! (comeback used, " + wkNeed + " XP done)") : "still on the island") + (spots > 1 ? " · \u{1F3A1} " + spots + " wheel spots" : "") : missed ? "came back, but needed " + wkNeed + " XP for the week (had " + wkHave + ")" : "voted off " + new Date(outOn + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" }) };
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
/* ----- 🗼 Climb the Tower (Dec 9, Ms. Ariana) -----
   A 7-floor tower. Every day (weekends too) one random creature guards the stairs, the same one for the whole class (picked from
   the date, rarer as the week goes on). Beat it = a 120 XP + ALL rings day = climb a floor. The Vault = +1 floor.
   Floor 5 = in Monday's spin; floors 6 and 7 = an extra wheel spot each. No saves. */
export const TW_TOP = 7, TW_IN = 5;
/* 🗓️ Dec 11 (Ms. Ariana): short weeks. Goals with a fixed count shrink to the number of school days that week
   (Mon–Fri minus the day-off boxes in the console's school calendar): a 4-day week needs 4, a 3-day week needs 3.
   Every extra full day after that still adds a wheel spot. */
export const schoolN = (cls, wk) => { const n = weekDays(cls, wk || weekKey(cls)).length; return n > 0 ? n : 5; };
export const twIn = (cls, wk) => Math.min(TW_IN, schoolN(cls, wk));
export const coNeed = (cls, wk) => Math.min(5, schoolN(cls, wk));
// which track pictures a shorter coaster uses (always starts with the lift hill and ends at the station)
const CO_SET = { 5: [0, 1, 2, 3, 4], 4: [0, 1, 2, 4], 3: [0, 2, 4], 2: [0, 4], 1: [4] };
const TW_R = ["Common", "Common", "Uncommon", "Uncommon", "Rare", "Super Rare", "Legendary"];
let twPool = null;
export function towerGuard(d) {
  if (!twPool) { twPool = {}; CREATURES.forEach(c => { if (c.img && !c.event && TW_R.includes(c.rarity)) (twPool[c.rarity] = twPool[c.rarity] || []).push(c); }); }
  const i = (new Date(d + "T12:00:00").getDay() + 6) % 7, L = twPool[TW_R[i]] || twPool.Common || []; return L.length ? L[hash("tower:" + d) % L.length] : null;
}
function tower(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), K = kids(students), full = {}; days.forEach(d => { full[d] = fullSet(students, cls, d); });
  return K.map(s => { const log = {}; let fl = 0; days.forEach(d => { if (full[d].has(s.id)) { fl++; log[d] = "win"; } else log[d] = d === today ? "now" : "miss"; });
    const V = vaultOpen(s, cls, wk), IN = twIn(cls, wk); if (V) fl = Math.max(IN, fl + 1); fl = Math.min(TW_TOP, fl); const spots = fl >= IN ? 1 + fl - IN : 0;
    return { s, floor: fl, log, vault: V, spots, beatToday: !!(full[today] && full[today].has(s.id)), score: fl * 10 + Math.min(9, Math.floor(weekXP(s, wk) / 200)),
      line: "floor " + fl + " of " + TW_TOP + (spots ? " · " + spots + " wheel spot" + (spots === 1 ? "" : "s") : "") + (V ? " (\u{1F513} vault)" : "") }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 🔨 Auction House (Dec 9, Ms. Ariana) -----
   Coins, earned in Auction weeks only: 10 for each 120 XP + ALL rings day (weekends too), +5 more for a 150+ day, +10 for opening the Vault.
   Coins carry over ALL YEAR: unspent coins wait for the next Auction week (bank = everything earned − everything paid).
   Lots: 2 BIG prizes (the winner picks 2,000 XP or a $20 prize, like every incentive) + 6 little prizes she names on the console
   (cls.inc.auc.little = [6 names]). Secret bids from the Challenges tab until Sunday night: st.aucBid = { wk, b: { b1, b2, l0…l5 } }
   (one save per "Place my bids"). The reveal (next Monday): big prizes first (at most 1 big per student), then the little ones;
   highest bid wins, ties = a random pick; a winner pays their bid, everyone else keeps every coin. Results: incHist[wk].lots. */
/* 🔨 Dec 15 (Ms. Ariana): her OWN prizes. Up to 3 BIG prizes and up to 12 little ones, each with a name, a picture and (optional) link,
   set on the console (cls.inc.auc.items = { b1..b3, l0..l11: { n, link, charm } }; pictures in rewards/auction = { pics: { id: dataURL } }).
   No more "2,000 XP or a $20 prize" choice. Winners go straight to her Prize winners list (incHist[wk].v2), and the Sparkle Charm coupon
   (charm: true) goes into the winner's charms by itself. Only the prizes she fills in show up. */
export const AUC_BIG = 10, AUC_LITTLE = 20;   // 🔨 Dec 17 (Ms. Ariana): up to 20 little prizes and 10 big ones
let aucDraft = { wk: "", b: {} };   // what they typed but haven't placed yet (survives a re-render)
const AUC_IDS = Array.from({ length: AUC_BIG }, (_, i) => "b" + (i + 1)).concat(Array.from({ length: AUC_LITTLE }, (_, i) => "l" + i));
// 🔨 Dec 17 (Ms. Ariana): the little prizes go in HER order (cls.inc.auc.order = little ids), and they come first: little prizes, then the big ones last
const aucOrder = (A, big) => { const L = AUC_IDS.filter(id => id[0] === (big ? "b" : "l")), o = ((A && (big ? A.orderB : A.order)) || []).filter((id, i, a) => L.includes(id) && a.indexOf(id) === i); return o.concat(L.filter(id => !o.includes(id))); };
let AUC_PICS = {};
export const aucSetPics = m => { AUC_PICS = m || {}; };
export const aucPic = id => AUC_PICS[id] || "";
export const aucActive = cls => !!cls && (incKey(cls) === "auction" || !!(cls.incWin && cls.incWin.k === "auction"));
/* 🔨 Dec 17 (Ms. Ariana): lot kinds. t = "" (her own prize: name, picture, link) · "coupon" (one of her 6 coupons, with its art) ·
   "cp" (amt Comfort Points, up to 200) · "egg" / "segg" (an egg / a Sparkle egg holding the creature family fam she picks).
   Comfort Points, eggs and the Sparkle Charm coupon are given by themselves on the winner's page (aucCharmSync). */
export const AUC_COUPONS = [["game", "Pick the class game"], ["charm", "Sparkle Charm"], ["duck", "Dress Duck for the week"], ["room", "Private breakout room"], ["bg", "Pick Ms. Ariana\u2019s background"], ["costume", "Ms. Ariana wears a costume"]];
export const AUC_AUTO = ["cp", "egg", "segg"];
const aucCpn = k => AUC_COUPONS.find(c => c[0] === k);
const aucFamC = fam => { const f = family(fam); return f ? CREATURES.find(c => c.id === f.forms[0]) || null : null; };
export const AUC_FAMS = FAMILIES.filter(f => f.rarity !== "Ultra" && aucFamC(f.id)).map(f => { const c = aucFamC(f.id); return { id: f.id, name: c.name, rarity: f.event ? "Event Legendary" : f.rarity }; });
function aucAuto(x) {   // the name + picture a lot gets from its kind (her own name/picture win if she set them)
  const t = x.t || "", c = t === "egg" || t === "segg" ? aucFamC(x.fam) : null, amt = Math.max(0, Math.min(200, Math.round(Number(x.amt) || 0)));
  if (t === "charm") return { name: "\u{1F31F} Sparkle Charm", pic: "assets/incentive/coupon-charm.webp" };   // 🌟 Dec 17: its own kind in the menu too
  if (t === "coupon") { const k = aucCpn(x.cpn); return { name: k ? k[1] + " coupon" : "", pic: k ? "assets/incentive/coupon-" + k[0] + ".webp" : "" }; }
  if (t === "cp") return { name: amt ? amt + " Comfort Points" : "", pic: "" };
  if (c) return { name: (t === "segg" ? "\u2728 Sparkle egg: " : "\u{1F95A} Egg: ") + c.name, pic: t === "segg" ? sparkleImg(c) : c.img };
  return { name: "", pic: "" };
}
export const aucLotPic = l => (l && (l.mystery ? l.dpic : aucPic(l.id) || l.dpic)) || "";
// 🌟 Dec 15: a won Sparkle Charm coupon goes into the winner's charms by itself (once per prize: st.aucCh["wk:id"])
// 🔨 Dec 17: Comfort Points (cpBonus) and eggs (goalEggs "a:FAM" / "as:FAM", hatched by the server) too: one prize per save
let aucChBusy = false;
export function aucCharmSync(st, cls, patch, flash) {
  if (!st || !cls || !patch || aucChBusy) return; const got = st.aucCh || {}, todo = [];
  Object.entries(cls.incHist || {}).forEach(([wk, H]) => { if (H && H.k === "auction" && H.v2) (H.lots || []).forEach(l => { if ((l.charm || AUC_AUTO.includes(l.t)) && l.sid === st.id && !got[wk + ":" + l.id]) todo.push([wk + ":" + l.id, l]); }); });
  if (!todo.length) return;
  const [key, l] = todo[0], d = { aucCh: Object.assign({}, got, { [key]: new Date().toISOString() }) }; let msg = "";
  if (l.t === "cp") { const n = Math.max(0, Math.min(200, Math.round(Number(l.amt) || 0))); d.cpBonus = (Number(st.cpBonus) || 0) + n; msg = "\u{1F6CF}\uFE0F +" + n + " Comfort Points from the Auction House! Spend them on your room."; }
  else if (l.t === "egg" || l.t === "segg") { if (l.fam) d.goalEggs = ((st.goalEggs || []).slice()).concat([(l.t === "segg" ? "as:" : "a:") + l.fam]); msg = "\u{1F528} Your Auction House " + (l.t === "segg" ? "Sparkle egg" : "egg") + " is in your Creature Collector. Go hatch it!"; }
  else { const eb = Object.assign({}, st.eggBoost || {}); eb.sc = (Number(eb.sc) || 0) + 1; d.eggBoost = eb; msg = "\u{1F31F} Your Auction House Sparkle Charm is in your charms! Your next egg has a 20% Sparkle chance."; }
  aucChBusy = true;
  Promise.resolve(patch(d)).then(() => { if (flash) flash(msg, true); }).catch(() => {}).finally(() => { aucChBusy = false; });   // the next one goes on the next render
}
// pub: what students see before the results (eggs stay a mystery: Dec 17, Ms. Ariana)
export function aucLots(cls, pub) { const A = (((cls && cls.inc) || {}).auc) || {}, I = A.items || {}, old = A.little || [], it = id => I[id] || {}, nm = id => String(it(id).n || "").trim();
  const one = (id, big, i) => { const x = it(id), au = aucAuto(x), t = x.t || "";
    const L = { id, big: big ? 1 : 0, name: nm(id) || au.name || (!big && !A.items && Number(id.slice(1)) < 6 ? String(old[Number(id.slice(1))] || "").trim() : ""), link: t ? "" : x.link || "", charm: t === "charm" || (t === "coupon" ? x.cpn === "charm" : !t && !!x.charm), t, amt: t === "cp" ? Math.max(0, Math.min(200, Math.round(Number(x.amt) || 0))) : 0, fam: t === "egg" || t === "segg" ? x.fam || "" : "", dpic: au.pic };
    return pub && (t === "egg" || t === "segg") ? { id, big: big ? 1 : 0, name: t === "segg" ? "\u2728 Mystery Sparkle egg" : "\u{1F95A} Mystery egg", link: "", charm: false, t, amt: 0, fam: "", dpic: "assets/incentive/auction-egg.webp", mystery: true } : L; };
  const big = aucOrder(A, true).map((id, i) => one(id, true, i)).filter(l => l.name);
  const little = aucOrder(A).map((id, i) => one(id, false, i)).filter(l => l.name);
  return (little.length ? little : [{ id: "l0", name: "Little prize (coming soon)", unset: true }]).concat(big.length ? big : [{ id: "b1", big: 1, name: "Big prize (coming soon)", unset: true }]); }
const aucWeeks = cls => { const P = (((cls && cls.inc) || {}).plan) || {}, cur = weekKey(cls), W = new Set(Object.keys(P).filter(w => P[w] === "auction" && w <= cur)); if (incKey(cls, cur) === "auction") W.add(cur); return [...W].sort(); };
const fsCache = new WeakMap();
const fullOn = (students, cls, d) => { let M = fsCache.get(students); if (!M) { M = {}; fsCache.set(students, M); } return M[d] || (M[d] = fullSet(students, cls, d)); };
export function aucCoins(s, cls, students, onlyWk) {
  const today = azToday(); let earned = 0, wkE = 0;
  aucWeeks(cls).forEach(w => { let e = 0; incDays(cls, w).filter(d => d <= today).forEach(d => { if (fullOn(students, cls, d).has(s.id)) e += 10 + (dayTot(s, d) >= 150 ? 5 : 0); });
    if (vaultOpen(s, cls, w)) e += 10; earned += e; if (w === onlyWk) wkE = e; });
  earned += Number(s && s.aucBonus) || 0;   // 🔥 Dec 18: Auction coins from the Streak Pass
  let spent = 0; Object.values((cls && cls.incHist) || {}).forEach(h => { if (h && h.k === "auction") (h.lots || []).forEach(l => { if (l.sid === s.id) spent += Number(l.paid) || 0; }); });
  return { bank: Math.max(0, earned - spent), week: wkE, spent };
}
export const aucBidOf = (s, wk) => { const B = s && s.aucBid; return B && B.wk === wk && B.b ? B.b : {}; };
const bidSum = b => AUC_IDS.reduce((t, k) => t + (Number(b[k]) || 0), 0);
function auction(students, cls, wk) {
  const K = kids(students);
  return K.map(s => { const c = aucCoins(s, cls, students, wk), b = aucBidOf(s, wk), n = bidSum(b);
    return { s, coins: c.bank, wkCoins: c.week, bid: n, score: c.bank, line: n ? "has placed secret bids \u{1F92B}" : "saving coins \u{1F437}", lineT: c.bank + " coins (" + c.week + " this week)" + (n ? " · bids " + n : " · no bids yet") }; })
    .sort((a, b) => String(a.s.name).localeCompare(String(b.s.name)));   // 🤫 by name, so nobody can tell who has the most coins
}
// the reveal's results: big prizes first (one big per student), then little; highest bid wins, ties = random
export function aucResults(students, cls, wk) {
  const lots = aucLots(cls).filter(l => !l.unset), K = kids(students).filter(s => { const n = Math.round(weekXP(s, wk)); return n >= wkGoalOf(s, cls); });
  const ok = K.map(s => { const b = aucBidOf(s, wk); return { s, b, n: bidSum(b), bank: aucCoins(s, cls, students).bank }; }).filter(x => x.n > 0 && x.n <= x.bank);
  const bigWon = new Set(), out = [];
  lots.filter(l => l.big).concat(lots.filter(l => !l.big)).forEach(l => { const C = ok.filter(x => (Number(x.b[l.id]) || 0) > 0 && !(l.big && bigWon.has(x.s.id))); const X = { id: l.id, name: l.name, big: !!l.big, link: l.link || "", charm: !!l.charm, t: l.t || "", amt: l.amt || 0, fam: l.fam || "", dpic: l.dpic || "" }; if (!C.length) { out.push(X); return; }
    const top = Math.max(...C.map(x => Number(x.b[l.id]) || 0)), T = C.filter(x => (Number(x.b[l.id]) || 0) === top), w = T[Math.floor(Math.random() * T.length)];
    if (l.big) bigWon.add(w.s.id); out.push(Object.assign(X, { sid: w.s.id, n: w.s.name || "?", paid: top, tie: T.length > 1 })); });
  return out.filter(l => !l.big).concat(out.filter(l => l.big));   // revealed little first (in her order), big last
}
/* ----- 🔨 LIVE auction (Dec 17, Ms. Ariana) -----
   No more secret bids all week. The Monday after an Auction House week, in Morning mode (after Music and Warm-up), she runs it
   live: one prize at a time (little prizes first in her order, big prizes last). She shows the prize, presses Open bidding,
   students raise the bid on their own screens (the top bid + name show on the big screen), and SOLD! gives it to the top bid
   and moves to the next prize. A student can bid up to the coins they have left (spent coins come off right away), only with
   the week's XP goal, and only 1 big prize each.
   Saved: cls.aucLive = { wk, on, i, open, last: { name, n, paid } } (her console, one small write per step) · each sale goes
   into incHist[wk].lots right away (so coins, the Prize winners list and the automatic prizes work as it goes) · a bid is
   st.aucLive = { wk, id, amt, at } on the student (shows up for everyone through the public cards). */
export function aucLiveOn(cls) { const lw = incLastWk(cls); if (incKey(cls, lw) !== "auction") return false; const H = ((cls && cls.incHist) || {})[lw];
  return !H || (!!H.live && (!H.done || String(H.doneAt || "").slice(0, 10) === azToday())); }
const aucLS = cls => { const L = (cls && cls.aucLive) || {}, lw = incLastWk(cls); return L.wk === lw ? L : { wk: lw, on: false, i: 0, open: false }; };
const firstName = n => String(n || "?").split(" ")[0];
export function aucLiveTop(cls, students, lot) {
  if (!lot) return null; const wk = incLastWk(cls), H = ((cls && cls.incHist) || {})[wk] || {}, bigWon = new Set((H.lots || []).filter(x => x.big && x.sid).map(x => x.sid)); let best = null;
  kids(students).forEach(s => { const b = s.aucLive; if (!b || b.wk !== wk || b.id !== lot.id) return; const amt = Math.floor(Number(b.amt) || 0); if (amt <= 0) return;
    if (Math.round(weekXP(s, wk)) < wkGoalOf(s, cls) || (lot.big && bigWon.has(s.id)) || amt > aucCoins(s, cls, students).bank) return;
    if (!best || amt > best.amt || (amt === best.amt && String(b.at || "") < String(best.at || ""))) best = { sid: s.id, n: s.name, amt, at: b.at }; });
  return best; }
function aucLiveCur(cls) { const L = aucLS(cls), full = aucLots(cls).filter(l => !l.unset), pub = aucLots(cls, true).filter(l => !l.unset); return { L, full, pub, lot: full[L.i] || null, show: pub[L.i] || null, n: full.length, done: L.i >= full.length }; }
function aucLiveCard(show, C) {   // the prize as everyone sees it (mystery eggs stay a mystery until SOLD)
  const p = aucLotPic(show) || "assets/incentive/auction-" + (show.big ? "big" : "little") + ".webp";
  return '<div class="alcard' + (show.big ? " big" : "") + '"><small class="altag">' + (show.big ? "\u2B50 BIG PRIZE" : "\u{1F381} LITTLE PRIZE") + " \u00B7 " + (C.L.i + 1) + " of " + C.n + '</small><img src="' + esc(p) + '" alt=""><b>' + esc(show.name) + "</b></div>"; }
function aucSoldLine(L) { const x = L.last; if (!x) return ""; return '<div class="alsold">' + (x.n ? "\u{1F528} SOLD! <b>" + esc(x.name) + "</b> to <b>" + esc(firstName(x.n)) + "</b> for " + x.paid + " coin" + (x.paid === 1 ? "" : "s") + "!" : "No bids for <b>" + esc(x.name) + "</b>.") + "</div>"; }
// 📺 the big screen (Morning mode step "auclive")
export function aucLiveScreen(cls, students) {
  const C = aucLiveCur(cls), L = C.L, wk = L.wk;
  let mid;
  if (!L.on) mid = '<div class="almsg"><b>\u{1F528} The LIVE auction is about to start!</b><small>Little prizes first, big prizes last. Get your coins ready!</small></div>';
  else if (C.done) { const H = ((cls && cls.incHist) || {})[wk] || {}, sold = (H.lots || []).filter(l => l.sid);
    mid = aucSoldLine(L) + '<div class="almsg"><b>\u{1F389} That\u2019s the auction!</b><small>' + sold.length + " prize" + (sold.length === 1 ? "" : "s") + " sold. Didn\u2019t win? You keep every coin for next time!</small></div>" +
      '<div class="aucsold' + (sold.length > 21 ? " many tons" : sold.length > 12 ? " many" : "") + '">' + sold.map(l => '<div class="aucsl' + (l.big ? " big" : "") + '" style="opacity:1;animation:none"><img src="' + esc(aucLotPic(l) || "assets/incentive/auction-" + (l.big ? "big" : "little") + ".webp") + '" alt=""><span><small>' + esc(l.name) + "</small><b>" + esc(firstName(l.n)) + "</b><em>" + l.paid + " coins</em></span></div>").join("") + "</div>"; }
  else { const top = L.open ? aucLiveTop(cls, students, C.lot) : null, nb = L.open ? kids(students).filter(s => s.aucLive && s.aucLive.wk === wk && s.aucLive.id === C.lot.id && Number(s.aucLive.amt) > 0).length : 0;
    mid = aucSoldLine(L) + aucLiveCard(C.show, C) + (L.open ? '<div class="alopen"><span class="alpulse">BIDDING IS OPEN!</span>' + (top ? '<div class="altop"><img src="assets/incentive/auction-coin.webp" alt=""><b>' + top.amt + "</b><span>coins \u00B7 " + esc(firstName(top.n)) + "</span></div>" : '<div class="altop none">No bids yet. Be the first!</div>') + "<small>" + nb + " bidder" + (nb === 1 ? "" : "s") + "</small></div>" : '<div class="alwait">Get ready to bid\u2026</div>'); }
  return '<div class="mxscreen incscreen inc-auction alive"><div class="incbg" style="background-image:url(assets/incentive/auction-bg.webp)"></div><div class="inchead"><span class="mxwtag">\u{1F528} LIVE AUCTION</span><span class="inctitle"><img src="assets/incentive/auction-title.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><h1>Auction House</h1></span></div>' + mid + "</div>"; }
// 🎛️ her controls (on the Weekly Incentive card)
function aucLiveAdmin(cls, students) {
  const C = aucLiveCur(cls), L = C.L, btn = (a, l, c) => '<button class="btn small ' + (c || "") + '" data-inc="' + a + '">' + l + "</button>";
  let h = '<div class="alctl"><b>\u{1F528} LIVE auction for the week of ' + new Date(L.wk + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + "</b> <span class=\"small muted\">(Morning mode puts it right after Music and Warm-up; you can also run it from here)</span><div>";
  if (!L.on) h += btn("alstart", "\u25B6 Start the live auction", "gold");
  else if (C.done) h += '<span class="small">\u{1F389} All ' + C.n + " prizes done.</span> " + btn("alundo", "\u21A9 Undo the last sale", "ghost");
  else { const top = aucLiveTop(cls, students, C.lot);
    h += '<span class="small">Prize <b>' + (L.i + 1) + " of " + C.n + "</b>: <b>" + esc(C.lot.name) + "</b>" + (C.lot.big ? " \u2B50" : "") + (L.open ? " \u00B7 top bid: <b>" + (top ? top.amt + " (" + esc(top.n) + ")" : "none yet") + "</b>" : "") + "</span><br>" +
      (L.open ? btn("alsold", top ? "\u{1F528} SOLD to " + esc(firstName(top.n)) + "! (next prize)" : "No bids: next prize", "gold") + btn("alclose", "\u23F8 Close bidding", "ghost") : btn("alopen", "\u{1F7E2} Open bidding", "gold")) +
      (L.i > 0 ? btn("alundo", "\u21A9 Undo the last sale", "ghost") : ""); }
  return h + "</div></div>"; }
async function aucLiveAct(a, cls, students) {
  const C = aucLiveCur(cls), L = C.L, wk = L.wk, now = new Date().toISOString(), H = Object.assign({ k: "auction", v2: 1, live: 1, at: now, lots: [] }, ((cls.incHist || {})[wk]) || {});
  if (a === "alstart") return TC.save({ aucLive: { wk, on: true, i: 0, open: false, last: null } }, "\u{1F528} Live auction started. Open bidding when you\u2019re ready!");
  if (a === "alopen") return TC.save({ aucLive: Object.assign({}, L, { wk, on: true, open: true }) });
  if (a === "alclose") return TC.save({ aucLive: Object.assign({}, L, { open: false }) });
  if (a === "alsold") { if (!C.lot) return; const top = aucLiveTop(cls, students, C.lot), l = C.lot;
    const X = { id: l.id, name: l.name, big: !!l.big, link: l.link || "", charm: !!l.charm, t: l.t || "", amt: l.amt || 0, fam: l.fam || "", dpic: l.dpic || "" };
    if (top) Object.assign(X, { sid: top.sid, n: top.n || "?", paid: top.amt });
    const lots = (H.lots || []).filter(x => x.id !== l.id).concat([X]), done = L.i + 1 >= C.n;
    const H2 = Object.assign({}, H, { k: "auction", v2: 1, live: 1, lots, done, doneAt: done ? now : "", at: H.at || now });
    return TC.save({ ["incHist." + wk]: H2, incWin: { id: "live" + wk, wk, k: "auction", v2: 1, live: 1, lots, name: lots.filter(x => x.sid).map(x => x.n).filter((v, i, A) => A.indexOf(v) === i).join(" & ") || "No bids", winners: [], pool: [], at: now, open: false },
      aucLive: { wk, on: true, i: L.i + 1, open: false, last: { name: l.name, n: top ? top.n : "", paid: top ? top.amt : 0 } } }, top ? "\u{1F528} SOLD to " + top.n + "!" : "No bids. On to the next prize."); }
  if (a === "alundo") { if (L.i <= 0) return; const prev = C.full[L.i - 1]; if (!confirm("Undo the sale of " + (prev ? prev.name : "the last prize") + "? Its coins go back and it comes up again.")) return;
    const lots = (H.lots || []).filter(x => !prev || x.id !== prev.id);
    return TC.save({ ["incHist." + wk]: Object.assign({}, H, { lots, done: false, doneAt: "" }), incWin: Object.assign({}, cls.incWin || {}, { lots }), aucLive: { wk, on: true, i: L.i - 1, open: false, last: null } }, "\u21A9 Undone."); }
}
// 📱 the student's screen: the current prize + a bid box, over their page while it runs
let alRoot = null, alDraft = { id: "", v: "" }, alHide = "";
export function aucLiveSync(o) {
  const cls = o && o.cls, students = (o && o.students) || [], me = o && o.me, C = cls && aucLiveOn(cls) ? aucLiveCur(cls) : null, L = C && C.L;
  const show = !!(C && L.on && me && alHide !== L.wk + ":" + (C.done ? "done" : "run"));
  if (!show) { if (alRoot) { alRoot.remove(); alRoot = null; } return; }
  if (!alRoot) { alRoot = document.createElement("div"); alRoot.id = "auclive"; document.body.appendChild(alRoot); }
  const st = students.find(x => x.id === me) || {}, bank = aucCoins(st, cls, students).bank, okGoal = Math.round(weekXP(st, L.wk)) >= wkGoalOf(st, cls);
  let body;
  if (C.done) { const H = ((cls.incHist || {})[L.wk]) || {}, mine = (H.lots || []).filter(l => l.sid === me);
    body = aucSoldLine(L) + '<div class="almsg"><b>\u{1F389} That\u2019s the auction!</b><small>' + (mine.length ? "You won: " + mine.map(l => esc(l.name)).join(", ") + "!" : "You keep all " + bank + " coins for next time!") + "</small></div>" + '<button class="btn gold" data-incp="alhide">Close</button>'; }
  else { const top = L.open ? aucLiveTop(cls, students, C.lot) : null, H = ((cls.incHist || {})[L.wk]) || {}, bigDone = C.lot.big && (H.lots || []).some(x => x.big && x.sid === me), mineTop = top && top.sid === me;
    const min = (top ? top.amt : 0) + 1, why = !okGoal ? "You need " + wkGoalOf(st, cls) + " XP last week to bid. Watch and cheer!" : bigDone ? "You already won a big prize, so you can\u2019t bid on this one." : bank < min ? "You have " + bank + " coins. Not enough to beat the top bid." : "";
    if (alDraft.id !== C.lot.id) alDraft = { id: C.lot.id, v: "" };
    body = aucSoldLine(L) + aucLiveCard(C.show, C) + (L.open ? '<div class="alopen"><span class="alpulse">BIDDING IS OPEN!</span>' + (top ? '<div class="altop"><img src="assets/incentive/auction-coin.webp" alt=""><b>' + top.amt + "</b><span>coins \u00B7 " + (mineTop ? "YOU!" : esc(firstName(top.n))) + "</span></div>" : '<div class="altop none">No bids yet. Be the first!</div>') + "</div>" +
      (mineTop ? '<p class="alme">\u{1F389} You have the top bid!</p>' : why ? '<p class="alme no">' + esc(why) + "</p>" :
        '<div class="albid"><input type="number" min="' + min + '" max="' + bank + '" step="1" inputmode="numeric" id="alBidIn" value="' + esc(alDraft.v || String(min)) + '"><button class="btn gold" data-incp="albid">\u{1F528} Bid!</button><small>You have <b>' + bank + "</b> coins</small></div>") :
      '<div class="alwait">Get ready to bid\u2026 You have <b>' + bank + "</b> coins.</div>"); }
  const focus = document.activeElement && document.activeElement.id === "alBidIn";
  if (focus) return;   // don't wipe the box while they type
  alRoot.innerHTML = '<div class="alpop">' + body + "</div>";
}
if (typeof document !== "undefined") document.addEventListener("input", ev => { if (ev.target && ev.target.id === "alBidIn") alDraft.v = ev.target.value; });

/* ----- 🎱 Bingo Week (Dec 9, Ms. Ariana) -----
   Each student gets their own 3×3 card (picked from their id + the week, same on every screen). The middle square is
   "Open your Treasure Vault" (a free square). The Keep stamps a square by itself when its goal happens any day this week.
   3 in a row (any row, column or diagonal) = in Monday's spin. The whole card = 3 spots on the wheel. No saves. */
const BG_POOL = [
  { k: "full", t: "A 120 XP + ALL rings day" }, { k: "x150", t: "A 150 XP day" }, { k: "x180", t: "A 180 XP day" },
  { k: "m40", t: "40 XP in Math in one day" }, { k: "r40", t: "40 XP in Reading in one day" }, { k: "l40", t: "40 XP in Language in one day" },
  { k: "bal30", t: "30+ in Math, Reading AND Language in one day" }, { k: "wkend", t: "A weekend day with 120 XP + ALL rings" },
  { k: "three", t: "3 full days this week" }, { k: "row3", t: "3 full days in a row" }, { k: "mo60", t: "60 XP before lunch" },
  { k: "beat", t: "Beat your XP from the day before" }, { k: "wk600", t: "600 XP this week" }, { k: "five", t: "5 full days this week" },
  { k: "dc", t: "Finish a Daily Challenge", need: cls => !!(cls && cls.dcp) }
];
const BG_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
export function bingoCard(s, cls, wk) {
  const P = BG_POOL.filter(g => !g.need || g.need(cls)).slice(), out = []; let i = 0;
  while (out.length < 8 && P.length) out.push(P.splice(hash(s.id + ":" + wk + ":bingo" + i++) % P.length, 1)[0]);
  out.splice(4, 0, { k: "vault", t: "Open your Treasure Vault (FREE square!)" }); return out;
}
function bingoDone(g, s, cls, wk, students) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), full = d => fullOn(students, cls, d).has(s.id);
  const H = d => ((s.xpHist || {})[d]) || {}, sub = d => H(d).sub || {};
  if (g.k === "vault") return vaultOpen(s, cls, wk);
  if (g.k === "full") return days.some(full);
  if (/^x\d+$/.test(g.k)) return days.some(d => dayTot(s, d) >= Number(g.k.slice(1)));
  if (/^[mrl]40$/.test(g.k)) return days.some(d => (Number(sub(d)[g.k[0]]) || 0) >= 40);
  if (g.k === "bal30") return days.some(d => ["m", "r", "l"].every(x => (Number(sub(d)[x]) || 0) >= 30));
  if (g.k === "wkend") return days.some(d => !isSchool(cls, d) && full(d));
  if (g.k === "three") return days.filter(full).length >= 3;
  if (g.k === "five") return days.filter(full).length >= 5;
  if (g.k === "row3") { let run = 0; for (const d of days) { run = full(d) ? run + 1 : 0; if (run >= 3) return true; } return false; }
  if (g.k === "mo60") return days.some(d => (Number(H(d).mo) || 0) >= 60);
  if (g.k === "beat") return days.some(d => { const t = dayTot(s, d); return t > 0 && t > dayTot(s, addDays(d, -1)); });
  if (g.k === "wk600") return weekXP(s, wk) >= 600;
  if (g.k === "dc") return days.some(d => !!(s.dc && s.dc.d === d && s.dc.fin)) || !!(s.dcWins && days.some(d => s.dcWins[d]));
  return false;
}
function bingo(students, cls, wk) {
  return kids(students).map(s => { const C = bingoCard(s, cls, wk), got = C.map(g => bingoDone(g, s, cls, wk, students)); let lines = BG_LINES.filter(L => L.every(i => got[i])).length, n = got.filter(Boolean).length, all = n === 9, vb = got[4] && !lines; if (vb) lines = 1;   // 🔓 Dec 17: an open vault = in the spin
    const spots = all ? 3 : lines ? 1 : 0;
    return { s, card: C, got, lines, n, all, spots, vault: got[4], score: lines * 100 + n, line: all ? "BLACKOUT! the whole card \u{1F31F}" : vb ? "\u{1F513} vault opened: in the spin! · " + n + "/9 squares" : lines ? lines + " bingo" + (lines === 1 ? "" : "s") + "! · " + n + "/9 squares" : n + "/9 squares" }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 🪑 Musical Chairs (Dec 9, Ms. Ariana) -----
   Everyone has a chair Monday. Each school day: 120 XP + ALL rings keeps your chair; a missed school day (once it's over) = the
   music stops and your chair is gone. NO comebacks. Still sitting? Every weekend day with 120 + ALL rings = an extra wheel spot. */
function chairs(students, cls, wk, final) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today);
  return kids(students).map(s => { let alive = true, outOn = "", spots = 1; const log = {}, V = vaultOpen(s, cls, wk);   // 🔓 Dec 17: an open vault keeps your chair all week
    days.forEach(d => { const ok = fullOn(students, cls, d).has(s.id), over = d < today || (final && d === today);
      if (!alive) { log[d] = "off"; return; }
      if (V && !ok && isSchool(cls, d) && over) { log[d] = "vault"; return; }
      if (!isSchool(cls, d)) { if (ok) { spots++; log[d] = "bonus"; } else log[d] = "rest"; return; }
      if (ok) log[d] = "ok"; else if (over) { alive = false; outOn = d; log[d] = "out"; } else log[d] = "now"; });
    const lasted = days.filter(d => fullOn(students, cls, d).has(s.id)).length;
    return { s, alive, outOn, log, vault: V, spots: alive ? spots : 0, score: (alive ? 100 : 0) + lasted, line: alive ? (V ? "\u{1F513} chair saved by the vault" : "still in a chair \u{1FA91}") + (spots > 1 ? " · " + spots + " wheel spots" : "") : "out (the music stopped " + DAYW(outOn) + ")" }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- ⚔️ Daily Duels (Dec 9, Ms. Ariana) -----
   Every day (weekends too) everyone gets a random duel partner, the same pairs on every screen (picked from the date; with an odd
   number, one group of 3). Only one of you hits 120 XP + ALL rings = 2 points. Both = the most XP gets 2, the other gets 1
   (a tie at the top = 2 each). The Vault = +2 points. Most points by Sunday wins. No saves. */
export function duelPairs(students, d) {
  const K = kids(students).slice().sort((a, b) => hash(d + ":duel:" + a.id) - hash(d + ":duel:" + b.id) || String(a.id).localeCompare(String(b.id))), G = [];
  for (let i = 0; i + 1 < K.length; i += 2) G.push([K[i], K[i + 1]]);
  if (K.length % 2) { if (G.length) G[G.length - 1].push(K[K.length - 1]); else if (K.length) G.push([K[0]]); }
  return G;
}
function duelDay(students, cls, d) {
  const pts = {}, full = fullOn(students, cls, d);
  duelPairs(students, d).forEach(G => { const F = G.filter(s => full.has(s.id)); if (!F.length) return; if (F.length === 1) { pts[F[0].id] = 2; return; }
    const top = Math.max(...F.map(s => dayTot(s, d))); F.forEach(s => { pts[s.id] = dayTot(s, d) === top ? 2 : 1; }); });
  return pts;
}
function duel(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), P = {}; days.forEach(d => { P[d] = duelDay(students, cls, d); });
  return kids(students).map(s => { let pts = 0, wins = 0; days.forEach(d => { const p = P[d][s.id] || 0; pts += p; if (p === 2) wins++; }); const V = vaultOpen(s, cls, wk); if (V) pts += 2;
    return { s, score: pts, wins, vault: V, todayPts: (P[today] || {})[s.id] || 0, line: pts + " duel point" + (pts === 1 ? "" : "s") + (V ? " (\u{1F513} +2)" : "") }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 🎢 Coaster Builder (Dec 10, Ms. Ariana) -----
   Pick a coaster car color Monday. Every full day (120 XP + ALL rings, weekends too) builds the next track piece: lift hill, big
   drop, loop, corkscrew, station. A 150 XP day makes that piece GOLD. The Vault = a bonus piece. All 5 = in Monday's spin, and every
   full day after that is a test ride = one more wheel spot. Student save: coaster = { wk, c } (the car color, one save). */
export const CO_PIECES = ["Lift hill", "Big drop", "Loop", "Corkscrew", "Station"];
export const CO_COLORS = { pink: ["Pink", 0], blue: ["Blue", 190], green: ["Green", 110], orange: ["Orange", 330], purple: ["Purple", 260] };
const coCar = (s, wk) => { const c = s && s.coaster; return c && c.wk === wk && CO_COLORS[c.c] ? c.c : ""; };
function coaster(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today);
  const N = coNeed(cls, wk);
  return kids(students).map(s => { const F = days.filter(d => fullOn(students, cls, d).has(s.id)), V = vaultOpen(s, cls, wk), n = V ? Math.max(N, F.length + 1) : F.length, pieces = Math.min(N, n);   // 🔓 Dec 17: the vault finishes the coaster (or +1 test ride if it's done)
    const gold = F.slice(0, N).map(d => dayTot(s, d) >= 150); const extra = Math.max(0, n - N), spots = pieces >= N ? 1 + extra : 0;
    const why = F.map(d => { const h = ((s.xpHist || {})[d]) || {}; return new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" }) + " " + dayTot(s, d) + " XP" + (h.full ? " (full credit)" : h.fix ? " (rings excused)" : ""); }).concat(V ? [vaultGift(s, cls, wk) ? "vault gift" : "vault opened"] : []).join(", ");   // 🔎 Dec 15: what each piece came from (console standings)
    return { s, pieces, need: N, done: pieces >= N, gold, extra, spots, vault: V, why, car: coCar(s, wk), score: pieces * 10 + extra, line: pieces >= N ? "\u{1F3A2} coaster finished!" + (extra ? " · " + extra + " test ride" + (extra === 1 ? "" : "s") : "") : pieces + " of " + N + " track pieces" }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* 🎢 Dec 14 (Ms. Ariana): the projector board is a real coaster now. The track pieces run across the screen (boarding gate →
   lift hill → … → station) and every student's car (in the color they picked) sits under the piece they've built up to.
   Finished coasters glow gold at the station, with their test rides (= extra spots) on the car. */
function coasterPJ(L, CN) {
  const SET = CO_SET[CN] || CO_SET[5], fin = L.filter(r => r.done).length;
  const car = r => { const c = CO_COLORS[r.car] ? r.car : ""; return '<span class="cpcar' + (c ? "" : " nocol") + (r.done ? " done" : "") + '"><img src="assets/incentive/coaster-car.webp" alt="" style="filter:hue-rotate(' + (c ? CO_COLORS[c][1] : 0) + "deg)" + (c ? "" : " saturate(.15) brightness(1.15)") + '"><b>' + esc(String(r.s.name || "").split(" ")[0]) + (r.extra ? " <i>+" + r.extra + "</i>" : "") + "</b></span>"; };
  const cols = [{ n: 0, img: "assets/incentive/coaster-ticket.webp", t: "Boarding" }].concat(SET.map((pi, i) => ({ n: i + 1, img: "assets/incentive/coaster-p" + (pi + 1) + ".webp", t: CO_PIECES[pi] })));
  return '<div class="cpj"><div class="cpjtrack">' + cols.map(c => { const P = L.filter(r => r.pieces === c.n), last = c.n === CN;
      return '<div class="cpcol' + (c.n === 0 ? " gate" : "") + (last ? " fin" : "") + (P.length ? "" : " empty") + '" style="flex-grow:' + (1 + Math.min(P.length, 30) / 7).toFixed(2) + ";--cw:" + (P.length > 12 ? "clamp(40px,3vw,62px)" : P.length > 5 ? "clamp(48px,4vw,78px)" : "clamp(54px,5.2vw,96px)") + '"><div class="cppiece"><img src="' + c.img + '" alt=""></div>' +
        '<div class="cplab"><b>' + (last ? "\u{1F3C1} " : c.n ? c.n + ". " : "\u{1F39F}️ ") + esc(c.t) + "</b>" + (last ? "<small>FINISHED = in the spin!</small>" : "") + "</div>" +
        '<div class="cpcars">' + (P.length ? P.map(car).join("") : '<em>' + (last ? "Who’ll finish first?" : "—") + "</em>") + "</div></div>"; }).join("") + "</div>" +
    '<div class="incbig cpjstat"><img class="incbigic" src="assets/incentive/coaster-icon.webp" alt="" onerror="this.remove()"><b>' + fin + "</b> coaster" + (fin === 1 ? "" : "s") + " finished · " + L.reduce((t, r) => t + r.pieces, 0) + " track pieces built by the class</div></div>";
}
// 🎢 Dec 14: on the real projector the board can be short, so each crowded column shrinks its cars until every name fits
// (and drops the car pictures, leaving just name tags, if it still doesn't). Nothing is saved.
function cpFit(el) {
  if (el.dataset.fit === el.childElementCount + "|" + el.clientHeight + "|" + el.clientWidth) return;
  el.classList.remove("names"); let sc = 1; el.style.setProperty("--cs", 1);
  while (el.scrollHeight > el.clientHeight + 2 && sc > 0.42) { sc -= 0.08; el.style.setProperty("--cs", sc.toFixed(2)); }
  if (el.scrollHeight > el.clientHeight + 2) { el.classList.add("names"); sc = 1; el.style.setProperty("--cs", 1); while (el.scrollHeight > el.clientHeight + 2 && sc > 0.3) { sc -= 0.07; el.style.setProperty("--cs", sc.toFixed(2)); } }
  el.dataset.fit = el.childElementCount + "|" + el.clientHeight + "|" + el.clientWidth;
}
if (typeof document !== "undefined") setInterval(() => { const L = document.querySelectorAll(".cpcars"); if (L.length) L.forEach(cpFit); }, 700);
function coasterHTML(r, o) { o = o || {}; const f = CO_COLORS[r.car || "pink"][1];
  const SET = CO_SET[r.need || 5] || CO_SET[5];
  return '<div class="cotrack' + (r.done ? " done" : "") + '">' + SET.map((pi, i) => '<span class="copc' + (i < r.pieces ? " on" : "") + (r.gold && r.gold[i] ? " gold" : "") + '"><img src="assets/incentive/coaster-p' + (pi + 1) + '.webp" alt=""><small>' + CO_PIECES[pi] + "</small></span>").join("") +
    '<img class="cocar" src="assets/incentive/coaster-car.webp" alt="" style="filter:hue-rotate(' + f + 'deg);--p:' + Math.max(0, r.pieces - 1) + ';--n:' + SET.length + '">' + "</div>"; }
/* ----- 🌍 Race Around the World (Dec 10): js/race.js has the games; the scoring lives here ----- */
const RH = () => ({ fullOn, dayTot, vaultOpen });
function race(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today);
  return kids(students).map(s => { let pts = 0, stamps = 0; const per = {}; days.forEach(d => { const p = racePoints(s, cls, students, wk, d, RH()); per[d] = p; pts += raceSum(p); if (p.full) stamps++; });
    const V = vaultOpen(s, cls, wk); if (V) pts += 3; const tp = per[today] || null;
    return { s, score: pts, stamps, per, today: tp, vault: V, line: pts + " race point" + (pts === 1 ? "" : "s") + " · " + stamps + " stamp" + (stamps === 1 ? "" : "s"), lineT: pts + " pts · " + stamps + " stamps" + (tp ? " · today " + raceSum(tp) : "") + (V ? " · \u{1F513} +3" : "") }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 👩‍🍳 Chef Cook-Off (Dec 10, Ms. Ariana: her "MasterChef", the STAR version) -----
   Pick a signature dish Monday. Every day the 3 judges (Chef Raccoon, Chef Cat, Chef Bear) give up to 3 stars:
   ⭐ served (120 XP + ALL rings) · ⭐ 150 XP · ⭐ the day's twist (only once the dish is served).
   Weekend Bake Sale: a full day = 2 stars. The Vault = +2 stars. The 2 chefs with the most stars win the Golden Apron.
   Student save: chef = { wk, dish } (one save). */
export const CHEF_DISHES = { pizza: "Pizza", cupcakes: "Cupcakes", ramen: "Ramen", tacos: "Tacos", pancakes: "Pancakes" };
const CH_SUB = { m: "Math", r: "Reading", l: "Language" };
export const chefMystery = wk => ["m", "r", "l"][hash(String(wk) + "mb") % 3];
export function chefTwist(d, wk) { const w = new Date(d + "T12:00:00").getDay();
  if (w === 1) { const s = chefMystery(wk); return { k: "mb", ic: "\u{1F4E6}", n: "Mystery Box", t: "Get 40 XP in " + CH_SUB[s] + "!", s }; }
  if (w === 2) return { k: "br", ic: "\u{1F95E}", n: "Breakfast Rush", t: "Get 60 XP before lunch!" };
  if (w === 3) return { k: "dd", ic: "\u{1F9C1}", n: "Dessert Day", t: "Get 40 XP in Reading!" };
  if (w === 4) return { k: "pt", ic: "⏱️", n: "Pressure Test", t: "Get 30+ XP in Math, Reading AND Language!" };
  if (w === 5) return { k: "fi", ic: "\u{1F3C6}", n: "Grand Finale", t: "Get 180 XP today!" };
  return { k: "bs", ic: "\u{1F370}", n: "Weekend Bake Sale", t: "A full day (120 XP + ALL rings) = 2 stars!" }; }
function chefDay(s, students, cls, d, wk) { const h = ((s.xpHist || {})[d]) || {}, sub = h.sub || {}, tot = dayTot(s, d), full = fullOn(students, cls, d).has(s.id), T = chefTwist(d, wk);
  if (T.k === "bs") return { full, stars: full ? 2 : 0, xp150: false, tw: false, T };
  const n = x => Number(sub[x]) || 0, tw = full && (T.k === "mb" ? n(T.s) >= 40 : T.k === "br" ? (Number(h.l) || 0) >= 60 : T.k === "dd" ? n("r") >= 40 : T.k === "pt" ? n("m") >= 30 && n("r") >= 30 && n("l") >= 30 : tot >= 180);
  const x1 = full && tot >= 150; return { full, xp150: x1, tw, stars: (full ? 1 : 0) + (x1 ? 1 : 0) + (tw ? 1 : 0), T }; }
const chefDish = (s, wk) => { const c = s && s.chef; return c && c.wk === wk && CHEF_DISHES[c.dish] ? c.dish : ""; };
function chef(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today);
  return kids(students).map(s => { const per = {}; let st = 0; days.forEach(d => { per[d] = chefDay(s, students, cls, d, wk); st += per[d].stars; });
    const V = vaultOpen(s, cls, wk); if (V) st += 2; const t = per[today];
    return { s, score: st, per, today: t || null, vault: V, dish: chefDish(s, wk), line: st + " star" + (st === 1 ? "" : "s"), lineT: st + " ⭐" + (t ? " · today " + t.stars : "") + (V ? " · \u{1F513} +2" : "") }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
const CJ = ["Chef Raccoon", "Chef Cat", "Chef Bear"];
function chefJudges(n, big) { return '<div class="chjudges' + (big ? " big" : "") + '">' + [0, 1, 2].map(i => '<span class="chj' + (i < n ? " on" : "") + '"><img src="assets/incentive/chef-judge' + (i + 1) + '.webp" alt=""><small>' + (i < n ? "\u2B50 " : "") + CJ[i] + "</small></span>").join("") + "</div>"; }
/* ----- 🌿 The Maze (Dec 11, Ms. Ariana) -----
   Every full day (120 XP + ALL rings, weekends too) brings you to a fork: pick left or right. One way hides a gold key, the other a
   treasure. Two treasures in a row and the next fork is always a key. Keys open the exit gate (3 keys; fewer on a short week).
   Out of the maze = in Monday's spin; every key or treasure after that = one more spot. The Vault = a shortcut = 1 key.
   Missed picking on a day? The fork waits for you (any day this week). Student save: maze = { wk, p: { date: "L" | "R" } }. */
export const mzNeed = (cls, wk) => Math.max(1, Math.round(3 * schoolN(cls, wk) / 5));
const mzPicks = (s, wk) => { const m = s && s.maze; return m && m.wk === wk ? (m.p || {}) : {}; };
function maze(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), N = mzNeed(cls, wk);
  return kids(students).map(s => { const P = mzPicks(s, wk), F = days.filter(d => fullOn(students, cls, d).has(s.id)); let keys = 0, tre = 0, dry = 0; const log = {};
    F.forEach(d => { const p = P[d]; if (!p) return; const keySide = dry >= 2 ? p : (hash(s.id + d + "mz") % 2 ? "L" : "R"); if (p === keySide) { keys++; dry = 0; log[d] = "key"; } else { tre++; dry++; log[d] = "tre"; } });
    const V = vaultOpen(s, cls, wk), K = V ? Math.max(N, keys + 1) : keys, out = K >= N, extra = out ? (K - N) + tre : 0, wait = F.filter(d => !P[d]);
    return { s, keys: K, need: N, tre, out, spots: out ? 1 + extra : 0, wait, log, vault: V, score: Math.min(K, N) * 10 + extra,
      line: out ? "\u{1F6AA} out of the maze!" + (extra ? " · " + (1 + extra) + " spots" : "") : K + " of " + N + " keys" + (tre ? " · " + tre + " treasure" + (tre === 1 ? "" : "s") : "") }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 🦸 Super Duck Squad (Dec 11, revised: a TEAM of 6 original hero ducks) -----
   A silly villain attacks Duck City every day (weekends too). 120 XP + ALL rings saves the city and recruits a hero: the student
   PICKS who joins. A 150 XP day = 2 heroes. The Vault = a bonus hero. All 6 (fewer on a short week) = in Monday's spin; every hero
   earned after the squad is full = one more spot. Student save: squad = { wk, h: [hero numbers in the order they joined] }. */
export const SQ_HEROES = [["Captain Quack", "the leader with the star shield"], ["Thunder Bill", "super strength"], ["Zip Feather", "super speed"], ["Sky Paddle", "flight"], ["Mega Mallard", "giant power"], ["Shadow Drake", "sneaky stealth"]];
export const SQ_VILLAINS = [["Baron Bread-Snatch", "a grumpy goose stealing all the bread"], ["Robo-Croak", "a cranky robot frog pushing every button"], ["Rocket Raccoon-y", "a sneaky raccoon swiping the rubber ducks"], ["Captain Drizzle", "a grumpy storm cloud raining on the park"], ["King Pinch", "a crab boss pinching everything in sight"]];
export const sqNeed = (cls, wk) => Math.min(6, Math.max(1, Math.round(6 * schoolN(cls, wk) / 5)));
export const sqVillain = d => (new Date(d + "T12:00:00").getDay() + 6) % 7 % 5;
const sqList = (s, wk) => { const q = s && s.squad; return q && q.wk === wk && Array.isArray(q.h) ? q.h.filter(n => n >= 0 && n < 6) : []; };
function squad(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), N = sqNeed(cls, wk);
  return kids(students).map(s => { const F = days.filter(d => fullOn(students, cls, d).has(s.id)), V = vaultOpen(s, cls, wk);
    const e0 = F.reduce((n, d) => n + (dayTot(s, d) >= 150 ? 2 : 1), 0), earned = V ? Math.max(N, e0 + 1) : e0, H = sqList(s, wk).slice(0, Math.min(6, earned)), have = Math.max(H.length, Math.min(earned, 6) >= N && H.length >= N ? H.length : H.length);
    const full = Math.min(earned, 6) >= N && (H.length >= N || V), extra = full ? Math.max(0, earned - N) : 0, toPick = Math.min(6, earned) - H.length;
    return { s, heroes: H, earned, need: N, full, toPick, saves: F.length, savedToday: F.includes(today), spots: full ? 1 + extra : 0, vault: V, score: Math.min(H.length, N) * 10 + extra,
      line: full ? "\u{1F9B8} squad assembled!" + (extra ? " · " + (1 + extra) + " spots" : "") : H.length + " of " + N + " heroes" + (toPick > 0 ? " · " + toPick + " to pick" : "") }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
const heroImg = (i, cl) => '<img class="' + (cl || "") + '" src="assets/incentive/hero-duck' + (i + 1) + '.webp" alt="">';

/* ----- 📺 Squishy Live (Dec 16, Ms. Ariana: a WHOLE-CLASS weekly incentive) -----
   A cozy squishy-unboxing livestream runs all week on the projector (no host, just the box). Everyone's XP pours into the stream
   chat under a cute username built from their first name, and fills the bar for the box on the desk. Each box costs SL cost XP
   (about a quarter of the class doing 120: absent students don't stop it), up to 3 boxes a day; weekend boxes cost half.
   25% the box wiggles, 50% the ribbon flies off, 75% light pours out, 100% a squishy pops out and joins the shelves.
   A 120 XP + ALL rings day = a SUPER CHAT (+60 to the bar). Opening the Vault = a COLLAB; enough Collabs = the SECRET squishy.
   Winners: 600 XP for the week + ALL the week's rings (the Treasure Vault rule) = a blind box with your username in Monday's reveal; the 2 picked
   winners' boxes hold the golden bear. Nothing new is saved: it all comes from XP, rings and the vault. */
export const SL_SQ = ["Strawberry Mochi", "Boba Tea", "Cinnamon Roll", "Panda", "Axolotl", "Sleepy Moon", "Ocean Drop", "Heart Drop", "Galaxy Drop", "Lily Pad Drop", "Rainbow Drop", "Gold Star Drop",
  "Cherry Gumdrop", "Lime Gumdrop", "Grape Gumdrop", "Lemon Gumdrop", "Blue Raspberry Gumdrop", "Bubblegum Gumdrop", "Pink Glitter Dumpling", "Teal Glitter Dumpling", "Gold Glitter Dumpling", "Purple Glitter Bao", "Bunny Glitter Dumpling", "Rainbow Glitter Dumpling"];
const SL_UN = ["{N}Squish", "mochi_{n}", "{N}.boba", "Sparkle{N}", "{n}_the_bun", "xo{N}xo", "Squishy{N}22", "{n}loves_mochi", "Peachy{N}", "{n}.unboxes", "Bubble{N}", "{N}Sprinkles"];
export const slUser = s => { const f = String((s && s.name) || "friend").trim().split(/\s+/)[0].replace(/[^A-Za-zÀ-ɏ'-]/g, "") || "friend", N = f.charAt(0).toUpperCase() + f.slice(1).toLowerCase();
  return SL_UN[hash(String((s && s.name) || f).trim().toLowerCase()) % SL_UN.length].replace("{N}", N).replace("{n}", N.toLowerCase()); };
const slCost = (cls, students, d) => { const I = (cls && cls.inc) || {}, n = Math.max(4, kids(students).length), base = Number(I.slCost) || Math.max(240, Math.round(n * 120 * 0.25 / 10) * 10), w = new Date(d + "T12:00:00").getDay(); return w === 0 || w === 6 ? Math.round(base / 2) : base; };
const slOrder = wk => { const a = SL_SQ.map((_, i) => i); let h = hash("sl" + wk); for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 2654435761) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const slSecretNeed = students => Math.max(2, Math.round(kids(students).length / 5));
export const slPic = i => "assets/incentive/sl-sq" + (i + 1) + ".webp";
// the whole week of the stream: per day the class XP, boxes opened, today's box progress, the shelf, Collabs and the secret squishy
export function slState(students, cls, wk) {
  wk = wk || weekKey(cls); const today = azToday(), K = kids(students), O = slOrder(wk), days = incDays(cls, wk).filter(d => d <= today);
  const per = {}; let n = 0;
  days.forEach(d => { const F = fullOn(students, cls, d), x = K.reduce((t, s) => t + dayTot(s, d), 0) + 60 * K.filter(s => F.has(s.id)).length, c = slCost(cls, students, d), got = Math.min(3, Math.floor(x / c));
    per[d] = { x, cost: c, got, from: n, p: got >= 3 ? 1 : (x - got * c) / c, supers: K.filter(s => F.has(s.id)).length }; n += got; });
  const collabs = K.filter(s => vaultOpen(s, cls, wk)).length, need = slSecretNeed(students);
  return { per, today: per[today] || { x: 0, cost: slCost(cls, students, today), got: 0, from: n, p: 0, supers: 0 }, shelf: O.slice(0, Math.min(n, 24)), total: n, collabs, need, secret: collabs >= need };
}
function slive(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today);
  return kids(students).map(s => { const full = days.filter(d => fullOn(students, cls, d).has(s.id)).length, xp = Math.round(weekXP(s, wk)), box = vaultMet(s, cls, wk) || vaultOpen(s, cls, wk);   // Dec 16 (Ms. Ariana): 600 XP + ALL the week's rings (the Treasure Vault rule)
    return { s, user: slUser(s), full, xp, box, done: box, spots: box ? 1 : 0, today: dayTot(s, today), score: (box ? 100000 : 0) + xp,
      line: box ? "\u{1F381} blind box earned!" : xp + " of " + wkGoalOf(s, cls) + " XP · all rings for the week" }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
// 💬 the stream chat (projector only): remembered between renders on this screen, never saved
const SL_VIEW = ["MochiMuffin", "boba_bun", "SquishQueen", "peachy.pop", "xX_DumplingDash_Xx", "CloudyCuddles", "StrawberryMilk7", "tofu.tumble", "JellyBeanJam", "SquishSquad99", "marshmallow.moon", "PuddingPaws", "glitter_gummy", "TinyTaro", "CocoaCloud", "sprinkle.storm", "HoneyBunHugs", "slowrise_sunny", "BubbleTeaBean", "PastelPixel"];
const SL_CHAT = ["hiii I'm here!! \u{1F44B}", "just joined, what did I miss??", "the box looks SO cute today", "what do you think is inside? \u{1F440}", "I hope it's a food squishy \u{1F353}", "I hope it's an animal one \u{1F43C}", "I'm guessing a mochi!!", "the shelves are filling up \u{1F60D}", "this is my favorite stream", "the lights are so pretty today ✨", "ok I'm ready", "can't wait can't wait can't wait", "the suspense \u{1F62D}", "squish squish squish", "who else is here from yesterday?", "this class is so good at this", "keep going everyone!! \u{1F4AA}", "the bar is moving!!", "so close!!", "I got my snacks ready \u{1F37F}", "I'm saving a spot on my shelf for this one", "slow-rise squishies are the best", "I would squish it all day", "the last one was SO cute", "3 squishies today?? let's gooo", "my cat is watching too \u{1F431}", "sending good vibes \u{1F496}", "the box is wiggling a little I think", "rate the last squishy 1 to 10, I say 11", "is it a secret one?? \u{1F308}"];
const SL_XP = ["+{xp} XP!! open it open it \u{1F496}", "just added {xp} XP ✨", "+{xp} for the box!!", "here's {xp} more XP, let's gooo", "{xp} XP coming in hot \u{1F525}", "I did my lesson! +{xp} \u{1F4DA}", "+{xp} XP, it's almost open!!", "squish power +{xp} \u{1F4AA}", "+{xp}! I want to see what's inside \u{1F440}", "adding {xp} XP for the shelf!", "+{xp} XP, who's next??", "{xp} XP from me, you're welcome \u{1F60E}", "+{xp} XP!! the ribbon is moving!!", "+{xp} and I'm not stopping", "{xp} more XP, team squishy \u{1F496}"];
// 💬 Dec 16 (Ms. Ariana): "vary the typings more": lots more viewers and lines, and nothing repeats until most of a list has been used
SL_VIEW.push("KawaiiKoala", "noodle.nugget", "SnuggleSprout", "DreamyDonut", "lil_lychee", "PopcornPuff", "SugarPlumSky", "mango.mochi", "BerryBlossom", "squishmallow.fan", "CuddleCupcake", "PeppermintPip", "gummybear.gang", "TaffyTwirl", "sunny.side.squish", "MeltyMarsh", "CherryCheeks", "pixel.panda", "Bubbles4Days", "WaffleWiggle");
SL_CHAT.push("omg the music is so good today", "first time here!! hi everyone \u{1F44B}", "my little brother is watching with me", "squishy gang where you at", "I'm on my 3rd snack already", "the ring light is giving main character", "anyone else's favorite the water drops??", "glitter dumplings are SO underrated", "gumdrops are squishier than they look", "I have a mochi one at home!!", "I'd name it Sir Squishalot", "please be a panda please be a panda", "chat is moving so fast \u{1F635}", "lol my dog just barked at the screen", "I'm literally shaking", "this stream is so cozy", "brb getting water", "back! did it open yet??", "the shelves look so pretty", "how many are on the shelf now?", "I could watch this all day", "everyone say hi to the box \u{1F44B}", "the box looks extra sparkly", "I think it's a rare one this time", "my prediction: gumdrop \u{1F36C}", "my prediction: water drop \u{1F4A7}", "my prediction: glitter dumpling ✨", "the tension is real", "who's carrying today??", "XP train choo choo \u{1F682}", "love this class \u{1F496}", "my mom said I can watch one more box", "pls open pls open pls open", "how is everyone so fast at XP", "this is better than TV", "heart heart heart \u{1F496}\u{1F496}\u{1F496}", "lowkey want all of them", "the squishies on the shelf are vibing", "I would give the box a hug", "that last reveal had me SCREAMING", "is the box getting heavier?", "drop a \u{1F36C} if you love gumdrops", "drop a \u{1F4A7} if you love water drops", "sooo close I can feel it", "I'm telling all my friends about this stream", "best class ever, no contest", "who else is doing their lessons right now?", "doing a happy dance \u{1F483}", "I can hear the squish from here", "today feels like a lucky day \u{1F340}");
SL_XP.push("finished a lesson, +{xp} \u{1F389}", "+{xp}!! that one was hard but I did it", "{xp} XP for the squishies \u{1F9F8}", "math done! +{xp} \u{1F522}", "reading done! +{xp} \u{1F4D6}", "language done! +{xp} ✏️", "+{xp} XP, the box needs it more than me", "boom +{xp} \u{1F4A5}", "sending {xp} XP your way, box", "+{xp} \u{1F680} to the moon", "{xp} XP and counting \u{1F4C8}", "+{xp}, I'm on a roll", "ok +{xp} more, I'm warmed up now", "just got {xp} XP, who's matching me?", "+{xp} XP! squish incoming", "power up +{xp} ⚡", "{xp} XP for team squishy!!", "another {xp} XP \u{1F60E}", "+{xp}! keep it going chat", "+{xp} XP, my brain is huge today \u{1F9E0}", "dropping {xp} XP like it's hot", "{xp} XP, let's fill that bar!!", "+{xp} for the shelf, +{xp} for the vibes", "+{xp}! opening it with my brain power", "{xp} XP delivered \u{1F4E6}");
const slRecent = new Map();   // list → recently used lines (so the chat doesn't repeat itself)
const slFresh = a => { let r = slRecent.get(a); if (!r) slRecent.set(a, r = []); const keep = Math.min(a.length - 1, Math.floor(a.length * 0.7)); let x, n = 0; do { x = a[Math.floor(Math.random() * a.length)]; } while (r.includes(x) && ++n < 30); r.push(x); while (r.length > keep) r.shift(); return x; };
const SL_STAGE = { 1: ["IT MOVED \u{1F631}", "did anyone else see that??", "it's wiggling!!", "something's in there \u{1F440}", "wiggle wiggle wiggle"], 2: ["THE RIBBON \u{1F380}", "the ribbon is off!!", "omg omg omg", "halfway there!!", "I can't look \u{1F648}"], 3: ["I SEE LIGHT ✨", "the lid is opening!!", "it's SO close", "just a little more XP!!", "my heart \u{1F62D}"],
  4: ["IT'S A {squishy}!!! \u{1F60D}", "NO WAY a {squishy} \u{1F62D}\u{1F496}", "I WANTED THAT ONE", "10/10 squishy", "put it on the shelf!!", "best one yet", "AAAAAA so cute", "squish it squish it", "that's going on my wishlist", "GG class \u{1F389}"] };
const SL_SUPER = ["a SUPER CHAT?! legend \u{1F62D}", "{u} carried the stream \u{1F4AA}", "thank you {u}!! ✨", "that's how it's done \u{1F3C6}", "the bar just JUMPED"];
const SL_SECRET = ["\u{1F308} SECRET BOX UNLOCKED!!", "wait... is that the SECRET one?!", "IT'S THE GALAXY KITTY \u{1F631}\u{1F30C}", "I've never seen one in real life!!", "this class is legendary"];
let SLS = { wk: "", d: "", prev: null, full: null, vault: null, msgs: [], cnt: -1, stage: 0, rev: null, sec: null };
const slPick = a => a[Math.floor(Math.random() * a.length)];
// ⏱️ Dec 16 (Ms. Ariana): comments show up ONE BY ONE (a queue that drips into the chat), never in chunks
const slAdd = m => { SLS.msgs.push(m); if (SLS.msgs.length > 40) SLS.msgs.splice(0, SLS.msgs.length - 40); };
const slSay = (u, t, k, xp, now) => { const m = { u, t, k: k || "v", xp: xp || 0, id: Math.random().toString(36).slice(2, 8) }; if (now) slAdd(m); else { (SLS.q = SLS.q || []).push(m); if (SLS.q.length > 60) SLS.q.splice(0, SLS.q.length - 60); } };
const slShown = new Set();
const slMsgHTML = m => { const nw = !slShown.has(m.id); slShown.add(m.id); return '<p class="slm ' + m.k + (nw ? " nw" : "") + '" data-m="' + m.id + '">' + (m.k === "sys" ? "<b>" + esc(m.t) + "</b>" : '<b class="slu">' + (m.k === "s" || m.k === "super" || m.k === "collab" ? "⭐ " : "") + esc(m.u) + "</b> " + esc(m.t)) + (m.xp ? ' <i class="slxp">+' + m.xp + " XP</i>" : "") + "</p>" };
function slTick(students, cls) {
  const wk = weekKey(cls), today = azToday(), K = kids(students), S = slState(students, cls, wk), F = fullOn(students, cls, today);
  if (SLS.wk !== wk || SLS.d !== today) { SLS = { wk, d: today, prev: {}, full: {}, vault: {}, msgs: [], cnt: S.total, stage: 0, rev: null, sec: S.secret ? 0 : null };
    K.forEach(s => { SLS.prev[s.id] = dayTot(s, today); SLS.full[s.id] = F.has(s.id); SLS.vault[s.id] = vaultOpen(s, cls, wk); });
    slSay("", (new Date(today + "T12:00:00").getDay() % 6 === 0 ? "weekend stream!! fewer people, same squishies \u{1F60E}" : "\u{1F534} We're LIVE! Box " + (S.today.got + 1) + " of 3 is on the desk"), "sys", 0, 1);
    K.filter(s => SLS.prev[s.id] > 0).slice(0, 4).forEach(s => slSay(slUser(s), "joined the stream! \u{1F44B}", "s"));
    for (let i = 0; i < 4; i++) slSay(slFresh(SL_VIEW), slFresh(SL_CHAT), "v", 0, 1);
    SLS.stage = Math.min(3, Math.floor(S.today.p * 4)); return S; }
  K.forEach(s => { const u = slUser(s), now = dayTot(s, today), was = SLS.prev[s.id] || 0;
    if (now > was) { if (!was) slSay(u, "joined the stream! \u{1F44B}", "s"); let left = now - was; const parts = left >= 60 ? 2 : 1; for (let i = 0; i < parts; i++) { const x = i === parts - 1 ? left : Math.round(left / 2); left -= x; slSay(u, slFresh(SL_XP).replace("{xp}", x).replace(/^\+\d+ XP/, "+" + x + " XP"), "s", x); } }
    SLS.prev[s.id] = now;
    if (F.has(s.id) && !SLS.full[s.id]) { slSay(u, "⭐ SUPER CHAT: 120 XP + ALL RINGS!! \u{1F496}", "super"); slSay(slFresh(SL_VIEW), slFresh(SL_SUPER).replace("{u}", u)); } SLS.full[s.id] = F.has(s.id);
    const v = vaultOpen(s, cls, wk); if (v && !SLS.vault[s.id]) slSay(u, "\u{1F91D} COLLAB! opened their vault! The secret box got closer \u{1F308}", "collab"); SLS.vault[s.id] = v; });
  if (S.total > SLS.cnt) { const i = S.shelf[S.total - 1]; SLS.rev = { i, at: Date.now() }; SL_STAGE[4].slice().sort(() => Math.random() - .5).slice(0, 4).forEach(t => slSay(slFresh(SL_VIEW), t.replace("{squishy}", SL_SQ[i].toUpperCase())));
    slSay("", S.today.got >= 3 ? "That's all 3 for today! See you tomorrow \u{1F44B}" : "New box incoming! \u{1F4E6}", "sys"); SLS.stage = 0; }
  SLS.cnt = S.total;
  const st = S.today.got >= 3 ? 0 : Math.min(3, Math.floor(S.today.p * 4)); if (st > SLS.stage) SL_STAGE[st].slice().sort(() => Math.random() - .5).slice(0, 3).forEach(t => slSay(slFresh(SL_VIEW), t)); SLS.stage = st;
  if (S.secret && SLS.sec == null) { SLS.sec = Date.now(); SL_SECRET.forEach(t => slSay(slFresh(SL_VIEW), t)); }
  return S;
}
// pretend viewers keep chatting while the stream is on the screen
// the drip: one comment at a time (faster when lots are waiting); pretend viewers chat in the quiet moments
if (typeof document !== "undefined" && typeof setTimeout !== "undefined") { let quiet = 0; const drip = () => { const box = document.getElementById("slchat"), q = SLS.q || [];
  if (box && !document.hidden) { if (!q.length && ++quiet >= 3 + Math.floor(Math.random() * 3)) { quiet = 0; slSay(slFresh(SL_VIEW), slFresh(SL_CHAT)); }
    const m = q.shift(); if (m) { slAdd(m); box.insertAdjacentHTML("beforeend", slMsgHTML(m)); while (box.children.length > 14) box.firstElementChild.remove(); } }
  setTimeout(drip, q.length > 12 ? 450 : q.length > 4 ? 800 : 1300); }; setTimeout(drip, 1300); }
const SL_SHELF = [[21.5, 26, 83], [35, 26, 83], [49.6, 26, 83]];   // shelf top y %, from x %, to x % (on sl-bg)
function slStage(students, cls, o) {
  o = o || {}; const S = o.pj ? slTick(students, cls) : slState(students, cls), T = S.today, done = T.got >= 3, stg = done ? 0 : Math.min(3, Math.floor(T.p * 4));
  const rv = o.pj && SLS.rev && Date.now() - SLS.rev.at < 9000 ? SLS.rev : null, ago = rv ? (Date.now() - rv.at) / 1000 : 0;
  const shelf = S.shelf.map((q, n) => { const r = SL_SHELF[Math.floor(n / 8)], c = n % 8, x = r[1] + (r[2] - r[1]) * (c + .5) / 8; return '<img class="slsq' + (rv && n === S.total - 1 ? " new" : "") + '" src="' + slPic(q) + '" alt="" style="left:' + x.toFixed(1) + "%;top:" + r[0] + "%" + (rv && n === S.total - 1 ? ";animation-delay:" + (5.5 - ago).toFixed(2) + "s" : "") + '">'; }).join("");
  const nm = S.shelf.length ? SL_SQ[S.shelf[S.shelf.length - 1]] : "";
  return '<div class="slroom"><img class="slbgimg" src="assets/incentive/sl-bg.webp" alt="">' + shelf +
    (S.secret ? '<img class="slsq secret" src="assets/incentive/sl-secret.webp" alt="" style="left:88%;top:44%">' : "") +
    '<div class="slbox s' + stg + (done ? " done" : "") + (rv ? " wait" : "") + '"' + (rv ? ' style="animation-delay:' + (7 - ago).toFixed(2) + 's"' : "") + '><i class="slrays"></i><img class="slb" src="assets/incentive/sl-box.webp" alt=""><i class="slribbon">\u{1F380}</i>' + (done ? '<b class="sldone">See you tomorrow! \u{1F44B}</b>' : "") + "</div>" +
    (rv ? '<div class="slrev" style="animation-delay:' + (-ago).toFixed(2) + 's"><img class="slbo" src="assets/incentive/sl-box-open.webp" alt=""><img class="slpop" src="' + slPic(rv.i) + '" alt="" style="animation-delay:' + (0.6 - ago).toFixed(2) + 's"><b style="animation-delay:' + (1 - ago).toFixed(2) + 's">It’s a ' + esc(SL_SQ[rv.i]) + "!</b></div>" : "") + "</div>" +
    '<div class="slhud"><span class="sllive">\u{1F534} LIVE</span><span class="slview">\u{1F441} ' + (120 + 7 * kids(students).filter(s => dayTot(s, azToday()) > 0).length + (S.total * 3)) + ' watching</span></div>' +
    '<div class="slbar"><b>' + (done ? "All 3 boxes opened today! \u{1F389}" : "Box " + (T.got + 1) + " of 3 today") + "</b><i><i style=\"width:" + Math.round(100 * (done ? 1 : T.p)) + '%"></i></i><small>' + (done ? S.total + " squishies on the shelves" : Math.round(T.x - T.got * T.cost) + " / " + T.cost + " XP") + " · \u{1F308} secret: " + Math.min(S.collabs, S.need) + "/" + S.need + " collabs" + (nm ? " · newest: " + esc(nm) : "") + "</small></div>";
}
/* ----- 🪄 Starfall Wizard Academy (Dec 16, Ms. Ariana: the houses are JUST FOR FUN, nobody's house wins) -----
   Monday (or whenever) the student taps the Sorting Hat and is sorted into one of 4 houses (saved once: wiz = { wk, h }).
   Every full day (120 XP + ALL rings, weekends too) = that day's spell. A 150 XP day = a bonus potion. The Vault = a golden wand.
   Spells + potions + the wand: 5 (fewer on a short week) = in Monday's spin; every one after that = one more spot.
   The projector shows the 4 house banners lighting up the Great Hall TOGETHER (one shared candle count, no house scores). */
export const WZ_HOUSES = [["Gryffindor", "brave", "#B3202A", "\u{1F981}"], ["Ravenclaw", "wise", "#2A4FA8", "\u{1F985}"], ["Hufflepuff", "loyal", "#D9A514", "\u{1F9A1}"], ["Slytherin", "ambitious", "#1E7A3A", "\u{1F40D}"]];   // Dec 16: Ms. Ariana: use the real Hogwarts names (a parody, no money made)
export const WZ_SPELLS = [["Lumos", "lights up the tip of your wand", "\u2728"], ["Wingardium Leviosa", "makes things float", "\u{1FAB6}"], ["Alohomora", "unlocks any door", "\u{1F513}"], ["Accio", "summons things right to you", "\u{1F9F9}"], ["Expecto Patronum", "calls a glowing silver Patronus", "\u{1F98C}"], ["Reparo", "fixes anything that\u2019s broken", "\u{1FAD6}"], ["Riddikulus", "turns scary things silly", "\u{1F606}"]];
export const wzNeed = (cls, wk) => Math.min(5, schoolN(cls, wk));
const wzDay = d => (new Date(d + "T12:00:00").getDay() + 6) % 7;   // Mon 0 … Sun 6 = that day's spell
const wzHouse = (s, wk) => { const w = s && s.wiz; return w && w.wk === wk && w.h >= 0 && w.h < 4 ? w.h : -1; };
function wizard(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), N = wzNeed(cls, wk);
  return kids(students).map(s => { const F = days.filter(d => fullOn(students, cls, d).has(s.id)), V = vaultOpen(s, cls, wk);
    const spells = F.map(wzDay), potions = F.filter(d => dayTot(s, d) >= 150).length, n0 = spells.length + potions, n = V ? Math.max(N, n0 + 1) : n0, done = n >= N, extra = done ? n - N : 0;
    return { s, house: wzHouse(s, wk), spells, potions, wand: V, vault: V, n, need: N, done, extra, spots: done ? 1 + extra : 0, today: F.includes(today), score: Math.min(n, N) * 10 + extra,
      line: done ? "\u{1FA84} in the spin!" + (extra ? " · " + (1 + extra) + " spots" : "") : n + " of " + N + " spells & potions" }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
const wzPic = (f, emo, cl) => '<span class="wzp ' + (cl || "") + '"><img src="assets/incentive/' + f + '.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><i>' + emo + "</i></span>";
const wzCrest = (h, cl) => h < 0 ? wzPic("wiz-hat", "\u{1F3A9}", cl) : wzPic("wiz-crest" + (h + 1), WZ_HOUSES[h][3], cl);
const wzSpell = (i, cl) => wzPic("wiz-spell" + (i + 1), WZ_SPELLS[i][2], cl);
function wizardPJ(L, cls, today) {
  const N = wzNeed(cls, weekKey(cls)), tot = L.reduce((t, r) => t + r.n, 0), lit = Math.min(40, tot), sp = WZ_SPELLS[wzDay(today)], nT = L.filter(r => r.today).length;
  return '<div class="wzpj"><div class="wzcandles"><img class="wzprobe" src="assets/incentive/wiz-candle.webp" alt="" hidden onload="this.parentNode.classList.add(\'cart\')" onerror="this.remove()">' + Array.from({ length: 40 }, (_, i) => '<i class="' + (i < lit ? "on" : "") + '" style="--i:' + i + '"></i>').join("") + "</div>" +
    '<div class="wzhouses">' + WZ_HOUSES.map((H, h) => { const P = L.filter(r => r.house === h); return '<div class="wzban" style="--c:' + H[2] + '"><img class="wzbimg" src="assets/incentive/wiz-banner' + (h + 1) + '.webp" alt="" onload="this.parentNode.classList.add(\'art\')" onerror="this.remove()"><i class="wzrod"></i>' + wzCrest(h, "wzbc") + "<b>" + H[0] + "</b><small>the " + H[1] + " ones</small><p>" +
      (P.length ? P.map(r => "<i" + (r.done ? ' class="in"' : "") + ">" + esc(String(r.s.name || "").split(" ")[0]) + (r.done ? " ✨" : "") + "</i>").join("") : "<em>nobody sorted yet</em>") + "</p></div>"; }).join("") + "</div>" +
    '<div class="incbig">' + wzSpell(wzDay(today), "incbigic") + "Today’s spell: <b>" + esc(sp[0]) + "</b> · <b>" + nT + "</b> learned it · the whole school has lit <b>" + tot + "</b> candle" + (tot === 1 ? "" : "s") + " in the Great Hall</div></div>";
}
/* ----- 📿 Bead Bracelet (Dec 11, Ms. Ariana) -----
   Every ring you close is a bead on your bracelet (red Math, blue Reading, green Language), weekends too. A full day (120 XP + ALL
   rings) adds a silver star charm, a 150 XP day adds a rainbow sparkle bead, and the Vault adds a gold heart charm.
   12 beads + 3 charms (fewer on a short week) = in Monday's spin; every charm after that = one more spot. Nothing to save. */
export const bdNeed = (cls, wk) => { const n = schoolN(cls, wk); return { b: Math.max(3, Math.round(12 * n / 5)), c: Math.max(1, Math.round(3 * n / 5)) }; };
const BD_TINT = { m: "brightness(.4) sepia(1) saturate(10) hue-rotate(-45deg) brightness(.95) contrast(1.1)", r: "brightness(.4) sepia(1) saturate(10) hue-rotate(185deg) brightness(.95) contrast(1.1)", l: "brightness(.4) sepia(1) saturate(10) hue-rotate(85deg) brightness(1.1) contrast(1.1)" };
function bead(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), N = bdNeed(cls, wk), R = ringDay();
  return kids(students).map(s => { const items = []; let beads = 0, charms = 0;
    days.forEach(d => { const sub = (((s.xpHist || {})[d]) || {}).sub || {}; ["m", "r", "l"].forEach(k => { if ((Number(sub[k]) || 0) >= R) { items.push({ t: "b", c: k }); beads++; } });
      if (dayTot(s, d) >= 150) { items.push({ t: "s" }); beads++; } if (fullOn(students, cls, d).has(s.id)) { items.push({ t: "c" }); charms++; } });
    const V = vaultOpen(s, cls, wk); if (V) { items.push({ t: "g" }); charms++;   // 🔓 Dec 17: the vault finishes the bracelet (gold charms + plain beads fill the gaps)
      while (charms < N.c) { items.push({ t: "g" }); charms++; } while (beads < N.b) { items.unshift({ t: "v" }); beads++; } }
    const done = beads >= N.b && charms >= N.c, extra = done ? charms - N.c : 0;
    return { s, items, beads, charms, need: N, done, spots: done ? 1 + extra : 0, vault: V, score: Math.min(beads, N.b) + Math.min(charms, N.c) * 4 + extra * 4 + (done ? 100 : 0),
      line: done ? "\u{1F4FF} bracelet finished!" + (extra ? " · " + (1 + extra) + " spots" : "") : beads + "/" + N.b + " beads · " + charms + "/" + N.c + " charms" }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
// the bracelet: beads threaded on the string (turned to follow the circle), charms hanging off it, the clasp at the bottom
function braceletHTML(items, cl) {
  const L = items.slice(0, 30), n = Math.max(L.length, 12), step = 330 / n;
  return '<div class="bdring ' + (cl || "") + '"><img class="bdstr" src="assets/incentive/bead-string.webp" alt="">' + L.map((it, i) => { const ang = 105 + step * (i + 0.5), rad = ang * Math.PI / 180, x = 50 + 46.6 * Math.cos(rad), y = 50.3 + 45.6 * Math.sin(rad);
    const pos = 'left:' + x.toFixed(2) + "%;top:" + y.toFixed(2) + "%;";
    if (it.t === "c" || it.t === "g") return '<img class="bdch" src="assets/incentive/bead-' + (it.t === "g" ? "gold" : "charm") + '.webp" alt="" style="' + pos + "transform:translate(-50%,-8%) rotate(" + (ang - 90).toFixed(1) + 'deg)">';
    return '<img class="bdb' + (it.t === "s" ? " sp" : "") + '" src="assets/incentive/bead-' + (it.t === "s" ? "sparkle" : "bead") + '.webp" alt="" style="' + pos + "transform:translate(-50%,-50%) rotate(" + (ang + 90).toFixed(1) + "deg);" + (it.t === "b" ? "filter:" + BD_TINT[it.c] : it.t === "v" ? "filter:sepia(1) saturate(5) hue-rotate(-12deg) brightness(1.08)" : "") + '">'; }).join("") + "</div>";
}
/* ----- 🪐 Planet Hopping (Dec 11, Ms. Ariana) -----
   Every student's OWN S.S. Duck rocket (their Duck Hangar paint job) starts on Candy Planet and hops: Jelly, Crystal, Jungle, Lava,
   then lands on Planet JP, the last stop. A full day (120 XP + ALL rings, weekends too) = 1 hop, a 150 XP day = a turbo boost (+½ hop),
   the Vault = a warp (+1 hop). Landing on Planet JP = in Monday's spin; every full hop after landing = one more spot.
   A short week skips planets in the middle (fewer hops to Planet JP). Nothing to save. */
const HOP_ALL = [["Candy Planet", "hop-p1", "\u{1F36D}"], ["Jelly Planet", "hop-p2", "\u{1FAE7}"], ["Crystal Planet", "hop-p3", "\u{1F48E}"], ["Jungle Planet", "hop-p4", "\u{1F334}"], ["Lava Planet", "hop-p5", "\u{1F30B}"]];
const HOP_SET = { 5: [0, 1, 2, 3, 4], 4: [0, 1, 2, 4], 3: [0, 2, 4], 2: [0, 4], 1: [0] };
export const hopNeed = (cls, wk) => Math.min(5, schoolN(cls, wk));
export const hopStops = (cls, wk) => (HOP_SET[hopNeed(cls, wk)] || HOP_SET[5]).map(i => HOP_ALL[i]).concat([["Planet JP", "", "\u{1FA90}"]]);
const hopPic = (S, cl) => S[1] ? '<img class="' + (cl || "") + '" src="assets/incentive/' + S[1] + '.webp" alt="" onerror="var s=document.createElement(\'span\');s.className=\'remo ' + (cl || "") + '\';s.textContent=\'' + S[2] + '\';this.replaceWith(s)">' : '<img class="' + (cl || "") + '" src="assets/planet/planet-jp.webp" alt="">';
function hop(students, cls, wk) {
  const today = azToday(), days = incDays(cls, wk).filter(d => d <= today), N = hopNeed(cls, wk);
  return kids(students).map(s => { let h = 0; days.forEach(d => { if (fullOn(students, cls, d).has(s.id)) h += 1 + (dayTot(s, d) >= 150 ? 0.5 : 0); });
    const V = vaultOpen(s, cls, wk); if (V) h = Math.max(N, h + 1); const landed = h >= N, at = Math.min(h, N), extra = landed ? Math.floor(h - N) : 0, S = hopStops(cls, wk);
    return { s, hops: h, at, need: N, landed, spots: landed ? 1 + extra : 0, vault: V, rocket: duckImgOf(s), score: at * 10 + extra,
      line: landed ? "\u{1FA90} landed on Planet JP!" + (extra ? " · " + (1 + extra) + " spots" : "") : "at " + S[Math.floor(at)][0] + " · " + (N - at) + " hop" + (N - at === 1 ? "" : "s") + " to go" }; })
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
const HOP_MAP = [[7, 80], [27, 62], [12, 30], [45, 40], [68, 62], [88, 26]];
export function incBoard(students, cls, wk, final) {
  wk = wk || weekKey(cls); const k = incKey(cls, wk);
  const L = k === "survivor" ? survivor(students, cls, wk, final) : k === "pb" ? personal(students, cls, wk) : k === "bounty" ? bounty(students, cls, wk) : k === "king" ? king(students, cls, wk) : k === "tower" ? tower(students, cls, wk) : k === "auction" ? auction(students, cls, wk) : k === "bingo" ? bingo(students, cls, wk) : k === "chairs" ? chairs(students, cls, wk, final) : k === "duel" ? duel(students, cls, wk) : k === "coaster" ? coaster(students, cls, wk) : k === "race" ? race(students, cls, wk) : k === "chef" ? chef(students, cls, wk) : k === "maze" ? maze(students, cls, wk) : k === "hero" ? squad(students, cls, wk) : k === "bead" ? bead(students, cls, wk) : k === "hop" ? hop(students, cls, wk) : k === "wiz" ? wizard(students, cls, wk) : k === "slive" ? slive(students, cls, wk) : [];
  // 📅 Dec 9 (Ms. Ariana): EVERY incentive needs the week's goal (600 XP, or their own lower goal) to be in Monday's pull.
  // During the week it's shown as a goal to reach; at the final count, anyone short can't win (they still played).
  L.forEach(r => { r.out = k !== "auction" && sitsOut(r.s, cls, wk); r.wkNeed = wkGoalOf(r.s, cls); r.wkHave = Math.round(weekXP(r.s, wk)); r.wkShort = r.wkHave < r.wkNeed; r.noWk = !!final && r.wkShort; }); return L;
}
// who can win right now: the top score among those not sitting out (Survivor: every survivor; a tie = all of them → a wheel spin)
export function incFinalists(students, cls, wk, final) {
  const k = incKey(cls, wk), L = incBoard(students, cls, wk, final).filter(r => !r.out && !r.noWk); if (!L.length) return [];
  if (k === "survivor") { const alive = L.filter(r => r.alive); if (alive.length) return alive; }
  if (k === "king") { const c = L.filter(r => r.crown); if (c.length) return c; }
  if (k === "tower") { const t = L.filter(r => r.floor >= twIn(cls, wk)); if (t.length) return t; }
  if (k === "bingo") { const t = L.filter(r => r.lines > 0); if (t.length) return t; }
  if (k === "chairs") { const t = L.filter(r => r.alive); if (t.length) return t; }
  if (k === "coaster") { const t = L.filter(r => r.done); if (t.length) return t; }
  if (k === "maze") { const t = L.filter(r => r.out); if (t.length) return t; }
  if (k === "bead") { const t = L.filter(r => r.done); if (t.length) return t; }
  if (k === "hop") { const t = L.filter(r => r.landed); if (t.length) return t; }
  if (k === "hero") { const t = L.filter(r => r.full); if (t.length) return t; }
  if (k === "wiz") { const t = L.filter(r => r.done); if (t.length) return t; }
  if (k === "slive") { const t = L.filter(r => r.box); if (t.length) return t; }
  const top = L[0].score; return L.filter(r => r.score === top);
}

/* ---------- 📺 the big screen (the projector's event frame + the reveal) ---------- */
/* 📜 Dec 7 (Ms. Ariana): the RULES, announced in Morning mode (and in the afternoon of a week whose morning didn't show them yet:
   cls.inc.ann = the week the rules were shown, saved by the console once per week) */
const RULES = {
  slive: ["\u{1F4FA} The whole class runs a <b>squishy unboxing livestream</b> on the big screen all week, <b>weekends too!</b>", "\u{1F4AC} Every XP you earn pops up in the <b>stream chat</b> under your own cute username and fills the bar to open the next <b>blind box</b>. Up to <b>3 squishies a day</b> join the shelves!", "\u2B50 <b>120 XP + ALL your rings</b> = a <b>SUPER CHAT</b> that boosts the bar. \u{1F91D} Opening your <b>Treasure Vault</b> = a <b>COLLAB</b> that helps unlock the <b>secret squishy</b>.", "\u{1F381} <b>600 XP</b> for the week + <b>ALL your rings</b> finished for the week (or opening your <b>Treasure Vault</b>) = your own <b>blind box</b> in Monday\u2019s reveal.", "\u{1F3C6} Two of the boxes hold the <b>golden bear</b>: those are the <b>2 winners!</b>"],
  wiz: ["\u{1F3A9} <b>Put on the Sorting Hat</b> on your \u{1F3C6} Challenges tab to join a house! Gryffindor, Ravenclaw, Hufflepuff or Slytherin? The houses are <b>just for fun</b>: every house lights up the Great Hall together.", "Every day with <b>120 XP</b> and <b>ALL your rings</b>, you learn <b>that day\u2019s spell</b>, <b>weekends too!</b>", "\u{1F9EA} A <b>150 XP</b> day brews a <b>bonus potion</b>! \u{1F513} Your <b>Treasure Vault</b> = a <b>golden wand</b> that puts you <b>in the spin</b>!", "\u{1FA84} Collect <b>5 spells and potions</b> to be in Monday\u2019s spin!", "\u2B50 Every one after that = <b>one more spot</b> on the wheel.", "\u{1F4C5} You also need <b>600 XP for the week</b> to win. Weekend work counts!"],
  survivor: ["Everyone starts ON the island Monday morning.", "Every school day: hit <b>120 XP</b> and close <b>ALL your rings</b> to stay on the island.", "Miss a school day and you’re <b>voted off</b> when the day is over.",
    "\u{1F3E1} <b>Weekend work counts!</b> Still on the island? Every weekend day with 120 XP + ALL rings = <b>one more spot on the wheel</b>.", "\u{1F513} <b>Open your Treasure Vault</b> (weekend work counts!) and you're <b>safe on the island all week</b>, even after a missed day!", "\u{1F504} <b>One comeback:</b> voted off? A <b>120 XP</b> day with <b>ALL your rings closed</b> brings you back. <b>Catch up on the weekend</b> to come back, too!", "\u{1F4C5} Everyone needs <b>600 XP for the week</b> (your weekly goal) to be in Monday's spin, and that goes for a comeback too!", "\u{1F3A1} <b>Next Monday</b> we spin the survivors for <b>2 winners!</b>"],
  pb: ["You’re racing <b>yourself</b>, not your classmates!", "We compare your XP <b>this week</b> to <b>your usual week</b> (your average of the last 3 weeks).", "The biggest jump wins. 120% of your usual beats 105%, even with less XP!", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal). Weekend work counts!",
    "\u{1F3E1} <b>Weekend work counts!</b> The week runs Monday to Sunday.", "\u{1F513} <b>Open your Treasure Vault</b> this week = <b>+10%</b>!", "\u{1F3C6} <b>Next Monday</b> we pull the <b>2 winners</b>: the 2 biggest jumps!"],
  bounty: ["Every day there are <b>3 new missions</b> on the Bounty Board, <b>weekends too!</b>", "Each mission you finish earns <b>bounty points</b> (+1 to +4). The Keep checks them for you!", "Open your \u{1F3C6} Challenges tab to see today’s missions and your points.", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal). Weekend work counts!",
    "\u{1F3E1} Weekend missions count! The week runs Monday to Sunday.", "\u{1F513} <b>Open your Treasure Vault</b> this week = <b>+5 bounty points</b>!", "\u{1F3C6} <b>Next Monday</b> we pull the <b>2 winners</b>: the 2 most bounty points. Ties go to the wheel!"],
  king: ["Every day, the student with the <b>most XP</b> (who also hit <b>120 XP + ALL rings</b>) takes the \u{1F451} crown.", "The crown can change hands EVERY day. Knock the King off the throne!", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal). Weekend work counts!", "\u{1F3E1} <b>Weekend work counts!</b> Weekend crown days count too (the week runs Monday to Sunday).",
    "\u{1F513} <b>Open your Treasure Vault</b> this week = <b>+1 crown day</b>!", "\u{1F3C6} <b>Next Monday</b> we pull the <b>2 winners</b>: the King at the end of Sunday + the runner-up.", "A tie goes to the wheel!"],
  tower: ["Every day a <b>new creature</b> guards the stairs of the tower, <b>weekends too!</b> They get tougher as the week goes on.", "Hit <b>120 XP</b> and close <b>ALL your rings</b> to beat today's guardian and <b>climb a floor</b>!", "\u{1F513} <b>Open your Treasure Vault</b> this week = <b>straight to floor 5</b> (or +1 floor if you're already there)!",
    "\u{1F3A1} Reach <b>floor 5</b> to be in Monday's spin. <b>Floors 6 and 7</b> add an extra spot each!", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal). Weekend work counts!", "\u{1F3C6} <b>Next Monday</b> we spin the climbers for <b>2 winners!</b>"],
  bingo: ["You get your <b>own bingo card</b> with <b>9 goals</b>. Every card is different!", "The Keep <b>stamps a square by itself</b> when you do its goal, any day this week. <b>Weekends count!</b>", "\u{1F513} <b>Open your Treasure Vault</b>: the middle square is <b>FREE</b> and you're <b>in the spin</b>!",
    "\u{1F3B1} <b>3 in a row</b> (across, down or corner to corner) puts you in Monday's spin!", "\u{1F31F} Fill the <b>WHOLE card</b> for <b>3 spots</b> on the wheel!", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal).", "\u{1F3C6} <b>Next Monday</b> we spin for <b>2 winners!</b>"],
  chairs: ["Everyone gets a <b>chair</b> on Monday morning.", "Every school day: hit <b>120 XP</b> and close <b>ALL your rings</b> to <b>keep your chair</b>.", "Miss a school day and <b>the music stops</b>: your chair is gone when the day is over. <b>No comebacks!</b>", "\u{1F513} <b>Open your Treasure Vault</b> and your chair is <b>safe all week</b>!",
    "\u{1F3E1} Still in your chair? Every <b>weekend day</b> with 120 XP + ALL rings = <b>one more spot on the wheel</b>.", "\u{1F4C5} Everyone needs <b>600 XP for the week</b> (your weekly goal) to be in the spin.", "\u{1F3A1} <b>Next Monday</b> we spin everyone still sitting for <b>2 winners!</b>"],
  duel: ["Every morning you get a <b>new duel partner</b>, <b>weekends too!</b>", "Hit <b>120 XP</b> and close <b>ALL your rings</b> to win your duel: <b>2 points!</b>", "If you <b>both</b> do it, the one with <b>more XP</b> gets 2 points and the other still gets <b>1</b>.",
    "\u{1F513} <b>Open your Treasure Vault</b> this week = <b>+2 points</b>!", "\u{1F4C5} To win, you also need <b>600 XP for the week</b> (your weekly goal).", "\u{1F3C6} <b>Next Monday</b> the <b>2 most points</b> win! Ties go to the wheel."],
  coaster: ["<b>Pick your coaster car color</b> on your \u{1F3C6} Challenges tab!", "Every day with <b>120 XP</b> and <b>ALL your rings</b> builds the next <b>track piece</b>, <b>weekends too!</b>", "A <b>150 XP</b> day makes that piece <b>GOLD</b>! \u{1F513} Your <b>Treasure Vault</b> = your <b>coaster is finished</b>!",
    "\u{1F3A2} Finish all <b>5 pieces</b> (lift hill, big drop, loop, corkscrew, station) to be in Monday's spin!", "\u{1F39F}\uFE0F Every full day after that is a <b>test ride</b> = one more spot on the wheel.", "\u{1F4C5} You also need <b>600 XP for the week</b>. <b>Next Monday</b> we spin for <b>2 winners!</b>"],
  hop: ["\u{1F680} <b>Your own S.S. Duck rocket</b> (your Duck Hangar paint job!) starts on <b>Candy Planet</b>.", "Every day with <b>120 XP</b> and <b>ALL your rings</b>, it <b>hops to the next planet</b>, <b>weekends too!</b> Jelly \u2192 Crystal \u2192 Jungle \u2192 Lava \u2192 <b>Planet JP</b>.",
    "\u26A1 A <b>150 XP</b> day = a <b>turbo boost</b> (half a hop)! \u{1F513} Your <b>Treasure Vault</b> = a <b>warp straight to Planet JP</b>!", "\u{1FA90} <b>Land on Planet JP</b>, the last stop, to be in Monday's spin!", "\u2B50 Every hop after you land = <b>one more spot</b> on the wheel.", "\u{1F4C5} You also need <b>600 XP for the week</b>. <b>Next Monday</b> we spin for <b>2 winners!</b>"],
  bead: ["Every <b>ring</b> you close is a <b>bead</b> on your bracelet: <b style=\"color:#e0533a\">red Math</b>, <b style=\"color:#2e7fd6\">blue Reading</b>, <b style=\"color:#2fa84f\">green Language</b>. <b>Weekends too!</b>", "\u2B50 A <b>full day</b> (120 XP + ALL rings) adds a <b>silver star charm</b>. \u{1F308} A <b>150 XP</b> day adds a <b>rainbow sparkle bead</b>!",
    "\u{1F4FF} Finish with <b>12 beads + 3 charms</b> to be in Monday's spin!", "\u2728 Every charm after that = <b>one more spot</b> on the wheel.", "\u{1F513} Your <b>Treasure Vault</b> = a <b>gold heart charm</b> that <b>finishes your bracelet</b>!", "\u{1F4C5} You also need <b>600 XP for the week</b>. <b>Next Monday</b> we spin for <b>2 winners!</b>"],
  maze: ["Every day with <b>120 XP</b> and <b>ALL your rings</b> brings you to a <b>fork</b> in the maze, <b>weekends too!</b>", "\u{1F449} Pick <b>left or right</b> on your \u{1F3C6} Challenges tab: one way hides a <b>gold key</b>, the other a <b>treasure</b>. Two treasures in a row? The next fork is always a key!",
    "\u{1F511} Find <b>3 gold keys</b> to open the <b>exit gate</b> and be in Monday's spin!", "\u{1F4B0} Out of the maze? Every key or treasure after that = <b>one more spot</b> on the wheel.", "\u{1F513} Your <b>Treasure Vault</b> = a shortcut <b>straight out of the maze</b>!", "\u{1F4C5} You also need <b>600 XP for the week</b>. <b>Next Monday</b> we spin for <b>2 winners!</b>"],
  hero: ["Every day a <b>silly villain</b> attacks Duck City, <b>weekends too!</b>", "Hit <b>120 XP</b> and close <b>ALL your rings</b> to <b>save the city</b> and <b>pick a hero duck</b> to join your squad!", "\u{1F4AA} A <b>150 XP</b> day recruits <b>2 heroes</b>! \u{1F513} Your <b>Treasure Vault</b> = your <b>squad is assembled</b>!",
    "\u{1F9B8} Recruit all <b>6 heroes</b>: Captain Quack, Thunder Bill, Zip Feather, Sky Paddle, Mega Mallard and Shadow Drake, to be in Monday's spin!", "\u2B50 Every hero you earn after your squad is full = <b>one more spot</b> on the wheel.", "\u{1F4C5} You also need <b>600 XP for the week</b>. <b>Next Monday</b> we spin for <b>2 winners!</b>"],
  chef: ["<b>Pick your signature dish</b> on your \u{1F3C6} Challenges tab: pizza, cupcakes, ramen, tacos or pancakes!", "Every day the <b>3 judges</b> give up to <b>3 stars</b>: \u2B50 serve your dish (<b>120 XP + ALL rings</b>), \u2B50 <b>150 XP</b>, \u2B50 beat the <b>daily twist</b>.",
    "Twists: <b>Mon</b> Mystery Box (40 in a surprise subject) \u00b7 <b>Tue</b> Breakfast Rush (60 before lunch) \u00b7 <b>Wed</b> Dessert Day (40 Reading) \u00b7 <b>Thu</b> Pressure Test (30+ in all 3) \u00b7 <b>Fri</b> Grand Finale (180 XP)",
    "\u{1F370} <b>Weekend Bake Sale:</b> a full day = <b>2 stars</b>! \u{1F513} Your <b>Treasure Vault</b> = <b>+2 stars</b>.", "\u{1F4C5} You need <b>600 XP for the week</b>. The <b>2 chefs with the most stars</b> win the <b>Golden Apron</b> next Monday! Ties go to the wheel."],
  race: ["Every day is a <b>new country</b>, <b>weekends too!</b>", "\u{1F5FA}\uFE0F <b>Route Info:</b> open the clue and pick the right place: <b>+1</b>", "\u{1F6A7} <b>Roadblock</b> (at <b>60 XP</b>): play the country's game, 3 tries, best try counts: <b>+1 to +3</b>",
    "\u{1F500} <b>Detour</b> (at <b>90 XP</b>): pick Brain Power (40 Math) or Word Power (40 Reading or Language): <b>+1</b>", "\u{1F3C1} <b>Pit Stop:</b> 120 XP + ALL rings = your passport stamp: <b>+3</b> (full by lunch: <b>+2</b> more)", "\u{1F513} Your <b>Treasure Vault</b> = a Fast Forward: <b>+3</b>", "\u{1F4C5} You need <b>600 XP for the week</b>. The <b>2 racers with the most points</b> win next Monday!"],
  auction: ["Earn <b>auction coins</b>: <b>10</b> for every day with 120 XP + ALL your rings, <b>weekends too!</b>", "A <b>150 XP</b> day earns <b>+5</b> more. \u{1F513} <b>Open your Treasure Vault</b> = <b>+10 coins</b>!", "\u{1F528} <b>Next Monday morning</b> we hold a <b>LIVE auction</b>: one prize at a time, <b>little prizes first</b>, <b>big prizes last</b>. Bid on your own screen!",
    "The <b>highest bid</b> wins each prize (the top bid shows on the big screen). You can win only <b>1 big prize</b>.", "\u{1F437} Didn't win? You <b>keep every coin</b>! Coins save all year for the next auction.", "\u{1F4C5} You need <b>600 XP for the week</b> (your weekly goal) for your bids to count.", "\u{1F3C6} <b>SOLD!</b> Winners get their prize: Comfort Points, eggs and charms go right to you."]
};
// was this week's rules announcement already done? (ann = { wk, d, m }) Stays put for the rest of the screen it was shown on, so the
// step doesn't flip to the check-in the moment it's saved. Morning: done on an EARLIER day. Afternoon: done in this morning's mode or earlier.
export const incAnn = cls => { const a = ((cls && cls.inc) || {}).ann; return a && typeof a === "object" && a.wk === weekKey(cls) ? a : null; };
export const incRulesShown = (cls, mode) => { const a = incAnn(cls); if (!a) return false; return a.d < azToday() || (mode === "pm" && a.m === "am"); };
// 🗓️ Dec 11: the rules and the one-line summary say this week's real numbers (short weeks, a lowered weekly goal)
function weekText(t, k, cls, wk) { wk = wk || weekKey(cls); const G = weekGoalAt(cls, wk), n = schoolN(cls, wk); t = String(t);
  if (G !== 600) t = t.replace(/600 XP/g, G + " XP");
  if (k === "coaster" && coNeed(cls, wk) < 5) { const N = coNeed(cls, wk), names = (CO_SET[N] || []).map(i => CO_PIECES[i].toLowerCase()).join(", ");
    t = t.replace("all <b>5 pieces</b> (lift hill, big drop, loop, corkscrew, station)", "all <b>" + N + " pieces</b> (" + names + "; it\u2019s a short " + n + "-day week)").replace("all 5 pieces", "all " + N + " pieces"); }
  if (k === "tower" && twIn(cls, wk) < TW_IN) { const N = twIn(cls, wk);
    t = t.replace("<b>floor 5</b>", "<b>floor " + N + "</b> (a short " + n + "-day week)").replace("<b>Floors 6 and 7</b> add an extra spot each", "<b>Every floor above it</b> adds an extra spot").replace("Reach floor 5", "Reach floor " + N).replace("floors 6 and 7 add extra spots", "every floor above it adds a spot"); }
  if (k === "hero" && sqNeed(cls, wk) < 6) { const N = sqNeed(cls, wk); t = t.replace("all <b>6 heroes</b>: Captain Quack, Thunder Bill, Zip Feather, Sky Paddle, Mega Mallard and Shadow Drake,", "<b>" + N + " heroes</b> (a short " + n + "-day week)").replace("all 6 heroes", N + " heroes"); }
  if (k === "hop" && hopNeed(cls, wk) < 5) { const S = hopStops(cls, wk).slice(1, -1).map(x => x[0].split(" ")[0]); t = t.replace("Jelly \u2192 Crystal \u2192 Jungle \u2192 Lava \u2192", S.join(" \u2192 ") + (S.length ? " \u2192" : "")).replace("Jelly, Crystal, Jungle, Lava, then", (S.length ? S.join(", ") + ", then" : "then") ).replace("<b>Planet JP</b>.", "<b>Planet JP</b> (a short " + n + "-day week).");
  }
  if (k === "bead" && bdNeed(cls, wk).b < 12) { const N = bdNeed(cls, wk); t = t.replace("12 beads + 3 charms", N.b + " beads + " + N.c + " charm" + (N.c === 1 ? "" : "s") + (t.includes("<b>12") ? " (a short " + n + "-day week)" : "")); }
  if (k === "wiz" && wzNeed(cls, wk) < 5) { const N = wzNeed(cls, wk); t = t.replace(/5 spells and potions/g, N + " spell" + (N === 1 ? "" : "s") + " and potions"); }
  if (k === "maze" && mzNeed(cls, wk) < 3) { const N = mzNeed(cls, wk); t = t.replace(/3 gold keys/g, N + " gold key" + (N === 1 ? "" : "s")).replace(/3 keys/g, N + " key" + (N === 1 ? "" : "s")); }
  return t; }
export const incShort = (cls, k, wk) => { const I = INC[k || incKey(cls)]; return I ? weekText(I.short, k || incKey(cls), cls, wk) : ""; };
export function incRules(cls) {
  const k = incKey(cls), I = INC[k]; if (!I) return "";
  return '<div class="incrules"><b class="incrt">\u{1F4DC} HOW TO WIN</b><ol>' + (RULES[k] || []).map(r => "<li>" + weekText(r, k, cls) + "</li>").join("") + "</ol>" +
    (k === "auction" ? '<div class="incprize">\u{1F381} <b>Up for auction:</b> ' + aucLots(cls, true).filter(l => !l.unset).map(l => (l.big ? "<b>" + esc(l.name) + "</b>" : esc(l.name))).join(", ") + ".</div></div>" :
    '<div class="incprize">\u{1F381} <b>The prize:</b> <b>2 winners</b>, pulled next Monday! Each one picks 2,000 XP, a $20 gift card, or a prize up to $20.' + (((cls.inc || {}).sitout === false) ? "" : ' <small>(Last week\u2019s winners play for fun this week.)</small>') + "</div></div>");
}
// 🗼 the guardian card + the 7 doors (student panel + projector)
function twGuardHTML(d, beat, o) { const g = towerGuard(d); if (!g) return ""; o = o || {};
  return '<div class="twguard' + (beat ? " beat" : "") + (o.cls ? " " + o.cls : "") + '"><img class="twvs" src="assets/incentive/tower-vs.webp" alt=""><img class="twmon" src="' + esc(g.img) + '" alt=""><span class="twgn"><small>' + (o.label || "TODAY’S GUARDIAN") + "</small><b>" + esc(g.name) + "</b><em>" + esc(g.rarity) + "</em></span>" + (beat ? '<i class="twbeat">BEATEN!</i>' : "") + "</div>"; }
function twDoors(floor, face, IN) { IN = IN || TW_IN; return '<div class="twdoors">' + Array.from({ length: TW_TOP }, (_, i) => { const n = TW_TOP - i, open = n <= floor;
  return '<span class="twfl' + (open ? " open" : "") + (n === floor ? " me" : "") + (n >= IN ? " spin" : "") + '"><img src="assets/incentive/tower-door' + (open ? "-open" : "") + '.webp" alt=""><b>' + n + "</b>" + (n === floor && face ? face : "") + "</span>"; }).join("") + "</div>"; }
// 🔨 the 8 prizes
function aucLotHTML(l, o) { o = o || {}; const p = aucLotPic(l);
  return '<div class="auclot' + (l.big ? " big" : "") + (l.unset ? " unset" : "") + (p ? " haspic" : "") + '"><span class="aucart"><img src="assets/incentive/auction-' + (l.big ? "big" : "little") + '.webp" alt="">' + (p ? '<img class="aucpz" src="' + esc(p) + '" alt="">' : "") + "</span><b>" + esc(l.name) + "</b>" +
    (l.big ? "<small>\u2B50 BIG PRIZE</small>" : l.charm ? "<small>\u{1F31F} goes right into your charms</small>" : l.t === "cp" ? "<small>\u{1F6CF}\uFE0F goes right into your Comfort Points</small>" : l.t === "egg" || l.t === "segg" ? "<small>\u{1F95A} goes right into your Creature Collector</small>" : "") + (l.unset ? "" : (o.extra || "")) + "</div>"; }
// 🎱 a bingo card · 🪑 the chairs · ⚔️ a duel line
function bingoHTML(r, o) { o = o || {}; return '<div class="bgcard' + (o.cls ? " " + o.cls : "") + '"><img class="bgframe" src="assets/incentive/bingo-card.webp" alt=""><div class="bggrid">' + (r.card || []).map((g, i) => '<span class="bgsq' + (r.got[i] ? " on" : "") + (i === 4 ? " free" : "") + '"><b>' + esc(g.t) + "</b>" + (r.got[i] ? '<img class="bgstamp" src="assets/incentive/bingo-stamp.webp" alt="">' : "") + "</span>").join("") + "</div></div>"; }
const chairHTML = (name, alive, me) => '<span class="chseat' + (alive ? "" : " out") + (me ? " me" : "") + '"><img src="assets/incentive/chairs-chair.webp" alt=""><small>' + esc(String(name || "").split(" ")[0]) + "</small></span>";
// 🔥 the tiki torch (her torch art; the drawn one is the backup). Shared by the student card and the projector.
const incTorch = (lit, n) => '<span class="tch" style="--n:' + n + '">' + '<img src="assets/incentive/torch-' + (lit ? "lit" : "out") + '.webp" alt="" onerror="this.remove()">' +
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
export function incScreen(cls, students, view) {
  const k = incKey(cls), I = INC[k]; if (!I) return '<div class="mxscreen incscreen"><h1>No Weekly Incentive this week</h1></div>';
  const L = incBoard(students, cls), today = azToday();
  if (view === "rules") return '<div class="mxscreen incscreen inc-' + k + ' rules"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div><div class="inchead"><span class="mxwtag">\u{1F3C6} NEW THIS WEEK · TWO WINNERS</span><span class="inctitle"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><h1>' + esc(I.name) + "</h1></span></div>" + incRules(cls) +
    (k === "bounty" ? '<div class="incbounty"><b>\u{1F5FA}\uFE0F Today\u2019s bounties</b>' + bountyFor(cls, today).map(b => "<span>" + esc(b.t) + " <i>+" + b.p + "</i></span>").join("") + "</div>" : "") + "</div>";
  let mid = "";
  if (k === "bounty") mid += '<div class="incbounty"><b>\u{1F5FA}️ Today’s bounties</b>' + bountyFor(cls, today).map(b => "<span>" + esc(b.t) + " <i>+" + b.p + "</i></span>").join("") + "</div>";
  if (k === "survivor") { const a = L.filter(r => r.alive).length; const bk = L.filter(r => r.alive && r.back).length; mid += '<div class="incbig"><img class="incbigic" src="assets/incentive/survivor-icon.webp" alt="" onerror="this.remove()"><b>' + a + "</b> still on the island · " + (L.length - a) + " voted off" + (bk ? " · \u{1F504} " + bk + " came back" : "") + '</div><div class="incsub">Voted off? A 120 XP day with ALL your rings brings you back (weekends too!), then 600 XP for the week gets you in the spin.</div>'; }
  if (k === "tower") { const fl = n => L.filter(r => r.floor === n), IN = twIn(cls, weekKey(cls)); mid += '<div class="twpj">' + twGuardHTML(today, false, { cls: "pj" }) + '<div class="twboard">' + Array.from({ length: TW_TOP + 1 }, (_, i) => { const n = TW_TOP - i, P = fl(n);
      return '<div class="twrow' + (n >= IN ? " spin" : "") + (n === 0 ? " ground" : "") + '"><b>' + (n ? "Floor " + n : "Ground") + (n >= IN ? " \u{1F3A1}" : "") + "</b><span>" + (P.length ? P.map(r => "<i>" + esc(String(r.s.name || "").split(" ")[0]) + "</i>").join("") : "<em>nobody yet</em>") + "</span></div>"; }).join("") + "</div></div>"; }
  if (k === "auction") { const nb = L.filter(r => r.bid > 0).length; mid += (() => { const LL = aucLots(cls, true); return '<div class="aucpj' + (LL.length > 15 ? " many" : LL.length > 10 ? " some" : "") + '">' + LL.map(l => aucLotHTML(l)).join(""); })() + '</div><div class="incbig"><img class="incbigic" src="assets/incentive/auction-bank.webp" alt="" onerror="this.remove()">Save your coins! The <b>LIVE auction</b> is next Monday morning.</div>'; }
  if (k === "coaster") mid += coasterPJ(L, coNeed(cls, weekKey(cls)));
  if (k === "wiz") mid += wizardPJ(L, cls, today);
  if (k === "slive") return '<div class="mxscreen incscreen inc-slive slpj"><div class="slwrap">' + slStage(students, cls, { pj: 1 }) + '<img class="sltitle" src="assets/incentive/sl-title.webp" alt=""><b class="sltt">Squishy Live</b><div class="slchat" id="slchat">' + SLS.msgs.slice(-14).map(slMsgHTML).join("") + "</div></div></div>";
  if (k === "hop") { const S = hopStops(cls, weekKey(cls)), N = S.length - 1, MAP = S.map((_, i) => HOP_MAP[Math.round(i * 5 / N)]);
    mid += '<div class="hoppj">' + S.map((P, i) => { const here = L.filter(r => Math.floor(r.at) === i); return '<div class="hopstop' + (i === N ? " jp" : "") + '" style="left:' + MAP[i][0] + "%;top:" + MAP[i][1] + '%">' + hopPic(P, "hopp") + (i === N && here.length ? '<img class="hopflag" src="assets/incentive/hop-flag.webp" alt="">' : "") + "<b>" + esc(P[0]) + "</b>" + (here.length ? "<p>" + here.map(r => "<i>" + esc(String(r.s.name || "").split(" ")[0]) + (r.spots > 1 ? " \u00d7" + r.spots : "") + "</i>").join("") + "</p>" : "") + "</div>"; }).join("") + "</div>"; }
  if (k === "bead") { const top = L.slice(0, 8), dn = L.filter(r => r.done).length;
    mid += '<div class="bdpj">' + top.map(r => '<div class="bdmini">' + braceletHTML(r.items, "mini") + "<b>" + esc(String(r.s.name || "").split(" ")[0]) + "</b><small>" + (r.done ? "\u2705 finished" : r.beads + "\u{1F535} " + r.charms + "\u2B50") + "</small></div>").join("") + '</div><div class="incbig"><img class="incbigic" src="assets/incentive/bead-icon.webp" alt="" onerror="this.remove()"><b>' + dn + "</b> bracelet" + (dn === 1 ? "" : "s") + " finished</div>"; }
  if (k === "maze") { const MN = mzNeed(cls, weekKey(cls)), at = n => L.filter(r => Math.min(r.keys, MN) === n), outN = L.filter(r => r.out).length;
    mid += '<div class="mzpj"><img class="mzgate" src="assets/incentive/maze-gate' + (outN ? "-open" : "") + '.webp" alt=""><div class="twboard">' + Array.from({ length: MN + 1 }, (_, i) => MN - i).map(n => { const P = at(n); return '<div class="twrow' + (n >= MN ? " spin" : "") + (n === 0 ? " ground" : "") + '"><b>' + (n >= MN ? "\u{1F6AA} Out!" : "\u{1F511}".repeat(n) || "Start") + "</b><span>" + (P.length ? P.map(r => "<i>" + esc(String(r.s.name || "").split(" ")[0]) + (r.spots > 1 ? " \u00d7" + r.spots : "") + "</i>").join("") : "<em>nobody yet</em>") + "</span></div>"; }).join("") + "</div></div>"; }
  if (k === "hero") { const v = sqVillain(today), V = SQ_VILLAINS[v], sv = L.filter(r => r.savedToday).length, SN = sqNeed(cls, weekKey(cls));
    mid += '<div class="sqpj"><div class="sqvs"><div class="sqvil"><img src="assets/incentive/hero-villain' + (v + 1) + '.webp" alt=""><b>' + esc(V[0]) + "</b><small>" + esc(V[1]) + '</small></div><div class="sqteam">' + SQ_HEROES.map((h, i) => '<span>' + heroImg(i) + "<small>" + esc(h[0]) + "</small></span>").join("") + "</div></div>" +
      '<div class="incbig"><img class="incbigic" src="assets/incentive/hero-saved.webp" alt="" onerror="this.remove()"><b>' + sv + "</b> hero" + (sv === 1 ? "" : "es") + " saved the city today \u00b7 <b>" + L.filter(r => r.full).length + "</b> full squad" + (L.filter(r => r.full).length === 1 ? "" : "s") + " (" + SN + " heroes)</div></div>"; }
  if (k === "chef") { const T = chefTwist(today, weekKey(cls)), srv = L.filter(r => r.today && r.today.full).length;
    mid += '<div class="chpj"><div class="chtw"><span>' + T.ic + '</span><div><small>TODAY\u2019S TWIST</small><b>' + esc(T.n) + "</b><em>" + esc(T.t) + "</em></div></div>" + chefJudges(3, true) + '<div class="incbig"><b>' + srv + "</b> dish" + (srv === 1 ? "" : "es") + " served today</div></div>"; }
  if (k === "race") { const C = raceCountry(today), wk0 = weekKey(cls), days = incDays(cls, wk0), inT = L.filter(r => r.today && r.today.full), top = L.filter(r => r.today && r.today.rs).sort((a, b) => b.today.rs - a.today.rs).slice(0, 5);
    mid += '<div class="rcpj"><div class="rcmap">' + days.map((d, i) => { const c = raceCountry(d), xy = RACE_MAP[c.k]; return '<span class="rcstop' + (d === today ? " now" : d < today ? " past" : "") + '" style="left:' + xy[0] + "%;top:" + xy[1] + '%">' + (d === today ? rimg("plane", "\u2708\uFE0F", "rcplane") : "") + "<b>" + c.f + "</b><small>" + c.n + "</small></span>"; }).join("") + "</div>" +
      '<div class="rcside"><div class="rcnow">' + rimg("host", "\u{1F986}", "rchost") + '<small>TODAY\u2019S LEG</small><b>' + C.f + " " + C.n + "</b><em>Roadblock: " + C.gn + "</em></div>" +
      '<div class="rcbox"><b>\u{1F3C1} Checked in today</b><p class="rcbig"><b>' + inT.length + "</b> of " + L.length + "</p></div>" +
      '<div class="rcbox"><b>\u{1F6A7} Roadblock top scores</b><p>' + (top.length ? top.map((r, i) => "<i>" + (i + 1) + ". " + esc(String(r.s.name || "").split(" ")[0]) + " \u00b7 " + r.today.rs + "</i>").join("") : "<em>no scores yet</em>") + "</p></div></div></div>"; }
  if (k === "chairs") { const a = L.filter(r => r.alive).length, outT = L.filter(r => !r.alive && r.outOn === addDays(today, -1)).length;
    mid += '<div class="incbig">' + (outT ? '<img class="incbigic" src="assets/incentive/chairs-stop.webp" alt="" onerror="this.remove()">' : '<img class="incbigic" src="assets/incentive/chairs-chair.webp" alt="" onerror="this.remove()">') + "<b>" + a + "</b> still in a chair · " + (L.length - a) + " out" + (outT ? " · the music stopped for " + outT + " yesterday!" : "") + '</div><div class="chring">' + L.slice().sort((x, y) => (y.alive ? 1 : 0) - (x.alive ? 1 : 0)).map(r => chairHTML(r.s.name, r.alive)).join("") + "</div>"; }
  if (k === "duel") { const full = fullOn(students, cls, today);
    mid += '<div class="dupj">' + duelPairs(students, today).map(G => '<span class="duel">' + G.map(x => '<b class="' + (full.has(x.id) ? "won" : "") + '">' + esc(String(x.name || "").split(" ")[0]) + (full.has(x.id) ? " \u2705" : "") + "</b>").join('<img class="duvs" src="assets/incentive/duel-icon.webp" alt="vs">') + "</span>").join("") + "</div>"; }
  if (k === "king") { const c = L.filter(r => r.crown); mid += '<div class="incbig">\u{1F451} ' + (c.length ? "The crown: <b>" + c.map(r => esc(r.s.name)).join(" & ") + "</b>" : "Nobody has the crown yet today!") + "</div>"; }
  const out = '<div class="mxscreen incscreen inc-' + k + (view === "both" ? " both" : "") + '"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div><div class="inchead"><span class="mxwtag">\u{1F3C6} THIS WEEK’S INCENTIVE · TWO WINNERS</span><span class="inctitle"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><h1>' + esc(I.name) + "</h1></span><p>" + esc(incShort(cls, k)) + "</p></div>" + (view === "both" ? '<div class="inccols">' + incRules(cls) + '<div class="incright">' : "") + mid +
    (k === "tower" || k === "auction" || k === "chairs" || k === "coaster" || k === "wiz" || k === "slive" ? "" : k === "survivor" ? '<div class="incisle incpj">' + L.map((x, n) => [x, n]).sort((p, q) => (q[0].alive ? 1 : 0) - (p[0].alive ? 1 : 0)).map(([x, n]) => '<span class="inctorch' + (x.alive ? " lit" : " out") + '">' + incTorch(x.alive, n) + "<small>" + esc(String(x.s.name || "").split(" ")[0]) + "</small></span>").join("") + "</div>" :
    '<ol class="incboard">' + L.slice(0, 10).map((r, i) => '<li class="' + (r.alive === false ? "off" : "") + (r.out ? " sit" : "") + '"><span class="n">' + (i + 1) + "</span><b>" + esc(r.s.name) + "</b><small>" + esc(r.line) + (r.out ? " · sitting out (last week’s winner)" : "") + "</small></li>").join("") + "</ol>") + "</div>";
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
  if (W.k === "auction") {   // 🔨 SOLD! one prize at a time
    const myL = (W.lots || []).filter(l => l.sid && l.sid === o.me);
    rRoot.innerHTML = '<div class="incrv"><div class="incrvbox aucrv"><span class="mxwtag">' + I.ic + " AUCTION HOUSE</span><h2>The auction results!</h2>" + '<img class="aucgavel" src="assets/incentive/auction-gavel.webp" alt="" onerror="this.remove()">' +
      '<div class="aucsold' + ((W.lots || []).length > 21 ? " many tons" : (W.lots || []).length > 12 ? " many" : "") + '">' + (W.lots || []).map((l, i) => '<div class="aucsl' + (l.big ? " big" : "") + '" style="animation-delay:' + (0.8 + i * ((W.lots || []).length > 12 ? 0.5 : 0.7)).toFixed(1) + 's"><img src="' + esc(aucLotPic(l) || "assets/incentive/auction-" + (l.big ? "big" : "little") + ".webp") + '" alt=""><span><small>' + esc(l.big ? "BIG PRIZE: " + l.name : l.name) + "</small><b>" + (l.sid ? "SOLD to " + esc(l.n) + "!" : "No bids") + "</b>" + (l.sid ? "<em>" + l.paid + " coins" + (l.tie ? " (tie, picked at random)" : "") + "</em>" : "") + "</span></div>").join("") + "</div>" +
      (myL.length ? '<p class="incme" style="animation-delay:' + (1.2 + (W.lots || []).length * ((W.lots || []).length > 12 ? 0.5 : 0.7)).toFixed(1) + 's">You won ' + myL.map(l => esc(l.name)).join(" + ") + "! Check your page \u{1F381}</p>" : "") +
      (o.teacher ? "" : '<button class="btn" data-incrv="close" style="animation-delay:7s">\u{1F389} Yay!</button>') + "</div></div>";
    rRoot.onclick = e => { if (e.target.closest("[data-incrv]")) { if (o.closed) o.closed[W.id] = 1; rRoot.remove(); rRoot = null; } };
    return;
  }
  if (W.k === "slive") {   // 📺 the WINNER REVEAL STREAM: one blind box per finalist (their username on it), opened one at a time; the 2 winners' boxes hold the golden bear (opened last)
    const wn = (Array.isArray(W.winners) && W.winners.length ? W.winners.map(x => x.name) : [W.name]).filter(Boolean), rest = [...new Set(pool)].filter(n => !wn.includes(n)).slice(0, 22), L = rest.concat(wn), h0 = hash(String(W.id || ""));
    const meName = (Array.isArray(W.winners) ? W.winners : []).find(x => x.sid === o.me);
    rRoot.innerHTML = '<div class="incrv"><div class="incrvbox slrv"><span class="mxwtag">\u{1F4FA} SQUISHY LIVE</span><h2>\u{1F381} WINNER REVEAL STREAM!</h2><p class="slrvsub">' + L.length + " blind boxes on the table \u00b7 only 2 golden squishies in there \u{1F440}</p>" +
      '<div class="slrvgrid">' + L.map((n, i) => { const gold = wn.includes(n), q = (h0 + i * 7) % 24, t = (1.5 + i * (L.length > 12 ? 0.55 : 0.9)).toFixed(2);
        return '<div class="slrvb' + (gold ? " gold" : "") + '" style="--t:' + t + 's"><img class="c" src="assets/incentive/sl-box.webp" alt=""><img class="o" src="assets/incentive/sl-box-open.webp" alt=""><img class="q" src="' + (gold ? "assets/incentive/sl-golden.webp" : slPic(q)) + '" alt=""><small>' + esc(slUser({ name: n })) + "</small></div>"; }).join("") + "</div>" +
      '<div class="incname two slrvwin" style="animation-delay:' + (2.5 + L.length * (L.length > 12 ? 0.55 : 0.9)).toFixed(1) + 's">\u{1F3C6} GOLDEN SQUISHY!!!<br>' + wn.map(esc).join(" & ") + "!</div>" +
      (meName ? '<p class="incme" style="animation-delay:' + (3.5 + L.length * (L.length > 12 ? 0.55 : 0.9)).toFixed(1) + 's">That\u2019s YOU! Pick your prize on your page \u{1F381}</p>' : "") +
      (o.teacher ? "" : '<button class="btn" data-incrv="close" style="animation-delay:' + (5 + L.length * 0.9).toFixed(0) + 's">\u{1F389} Yay!</button>') + "</div></div>";
    rRoot.onclick = e => { if (e.target.closest("[data-incrv]")) { if (o.closed) o.closed[W.id] = 1; rRoot.remove(); rRoot = null; } };
    return;
  }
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
  const W = cls.incWin, mine = W && W.k !== "auction" && incIsWinner(W, st.id) && !(st.incPick && st.incPick.id === W.id);
  let h = "";
  if (mine) h += '<div class="card inccard incwin"><div class="card-head"><h2>\u{1F3C6} You won ' + esc((INC[W.k] || {}).name || "the Weekly Incentive") + "!</h2></div>" +
    '<p class="small" style="margin:0 0 8px;">Pick your prize:</p><div class="incpicks">' +
    '<button class="btn gold" data-incp="xp">⭐ 2,000 XP</button><button class="btn" data-incp="gift">\u{1F4B3} A gift card ($20)</button><button class="btn" data-incp="other">\u{1F381} Something else (up to $20)</button></div>' +
    '<div class="incpform" id="incPForm" hidden><input id="incPName" maxlength="40" placeholder="Which gift card? (like Target or Roblox)"><input id="incPLink" type="url" maxlength="500" placeholder="\u{1F517} Paste the link to your prize" hidden>' +
    '<button class="btn gold small" data-incp="send">\u{1F4E8} Send to Ms. Ariana</button></div></div>';
  // 🔨 Dec 15: auction winners don't send anything: every prize they won is already on Ms. Ariana's list (the charm is already in their charms)
  const myWon = W && W.k === "auction" && W.v2 ? (W.lots || []).filter(l => l.sid === st.id) : [], seenK = "ck-aucseen-" + st.id;
  let seen = ""; try { seen = localStorage.getItem(seenK) || ""; } catch (e) {}
  if (myWon.length && seen !== W.id) h += '<div class="card inccard incwin aucwon"><div class="card-head"><h2>\u{1F528} You won in the Auction House!</h2></div><div class="aucwl">' + myWon.map(l => '<div class="aucw"><img src="' + esc(aucLotPic(l) || "assets/incentive/auction-" + (l.big ? "big" : "little") + ".webp") + '" alt=""><span><b>' + esc(l.name) + "</b><small>" + l.paid + " coins · " + (l.charm ? "\u{1F31F} It\u2019s in your charms now!" : "Ms. Ariana will get it to you!") + "</small></span></div>").join("") +
    '</div><button class="btn small" data-incp="aucseen:' + esc(W.id) + '">\u{1F389} Got it!</button></div>';
  const myLittle = W && W.k === "auction" && !W.v2 ? (W.lots || []).filter(l => !l.big && l.sid === st.id && !((st.aucGot || {})[W.id + ":" + l.id])) : [];
  if (myLittle.length) h += '<div class="card inccard incwin"><div class="card-head"><h2>\u{1F528} You won in the Auction House!</h2></div>' + myLittle.map(l => '<p style="margin:0 0 6px;"><b>' + esc(l.name) + "</b> (" + l.paid + ' coins) <button class="btn gold small" data-incp="little:' + l.id + '">\u{1F4E8} Tell Ms. Ariana</button></p>').join("") + "</div>";
  if (!incOn(cls)) return h;
  const k = incKey(cls), I = INC[k], L = incBoard(students, cls), i = L.findIndex(r => r.s.id === st.id), r = L[i];
  if (!r) return h;
  let line = k === "pb" || k === "auction" ? r.lineT : k === "king" ? "your XP today: " + dayTot(st, azToday()) + " · " + r.line : r.line;
  if (k === "bounty") line = '<span class="incbt">' + bountyFor(cls, azToday()).map((b, j) => '<span class="' + (r.today[j] ? "ok" : "") + '">' + (r.today[j] ? "✅ " : "⬜ ") + esc(b.t) + " (+" + b.p + ")</span>").join("") + "</span>" + r.line;
  return h + '<div class="card inccard inc-' + k + '"><div class="card-head"><h2><img class="incic" src="assets/incentive/' + k + '-icon.webp" alt="" onerror="this.remove()"><span class="ince">' + I.ic + " </span>" + esc(I.name) + '</h2></div>' +
    '<p class="small" style="margin:0 0 6px;">' + esc(incShort(cls, k)) + "</p><p style=\"margin:0;\"><b>You:</b> " + (k === "bounty" ? line : esc(line)) + "</p>" +
    (r.out ? '<p class="small muted" style="margin:6px 0 0;">You won last week, so this week you’re playing for fun (you can’t win this one).</p>' : "") + "</div>";
}
if (typeof document !== "undefined") document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-incp]"); if (!b || !SC) return;
  if (b.dataset.incp === "alhide") { const cls = SC.cls(), C = aucLiveCur(cls); alHide = C.L.wk + ":" + (C.done ? "done" : "run"); aucLiveSync({ cls, students: SC.students(), me: SC.st().id }); return; }
  if (b.dataset.incp === "albid") { const st = SC.st(), cls = SC.cls(), students = SC.students(), C = aucLiveCur(cls), L = C.L; if (!st || !L.open || !C.lot) return;
    const inp = document.getElementById("alBidIn"), amt = Math.floor(Number(inp && inp.value) || 0), top = aucLiveTop(cls, students, C.lot), bank = aucCoins(st, cls, students).bank;
    if (amt <= (top ? top.amt : 0)) return SC.flash("Bid more than " + (top ? top.amt : 0) + " coins to take the top spot!");
    if (amt > bank) return SC.flash("You only have " + bank + " coins.");
    alDraft.v = ""; if (inp) inp.blur(); await SC.patch({ aucLive: { wk: L.wk, id: C.lot.id, amt, at: new Date().toISOString() } }); SC.flash("\u{1F528} You bid " + amt + " coins!", true); return; }
  if (b.dataset.incp.startsWith("aucseen:")) { try { localStorage.setItem("ck-aucseen-" + SC.st().id, b.dataset.incp.slice(8)); } catch (e) {} const c = b.closest(".aucwon"); if (c) c.remove(); return; }
  if (b.dataset.incp.startsWith("little:")) { const st = SC.st(), cls = SC.cls(), W = cls && cls.incWin, id = b.dataset.incp.slice(7), l = W && (W.lots || []).find(x => x.id === id && x.sid === st.id); if (!l) return;
    const at = new Date().toISOString(); await SC.patch({ aucGot: Object.assign({}, st.aucGot || {}, { [W.id + ":" + id]: at }), spinLog: (st.spinLog || []).concat([{ id: "prize", src: "inc", wk: W.wk, prizeName: "\u{1F528} " + l.name + " (Auction House, " + l.paid + " coins)", at }]) });
    SC.flash("\u{1F4E8} Sent! Ms. Ariana will get you your " + l.name + ".", true); return; }
  const a = b.dataset.incp, f = document.getElementById("incPForm"), nm = document.getElementById("incPName"), ln = document.getElementById("incPLink");
  if (a === "gift" || a === "other") { SC.kind = a; f.hidden = false; nm.placeholder = a === "gift" ? "Which gift card? (like Target or Roblox)" : "What is it? (a few words)"; ln.hidden = false; ln.placeholder = a === "gift" ? "\u{1F517} Link to the gift card (optional)" : "\u{1F517} Paste the link to your prize"; nm.focus(); return; }
  const st = SC.st(), cls = SC.cls(), W = cls && cls.incWin; if (!st || !W || !incIsWinner(W, st.id)) return;
  let kind = a === "xp" ? "xp" : SC.kind, name = a === "xp" ? "2,000 XP" : String((nm && nm.value) || "").trim().slice(0, 40), link = kind === "xp" ? "" : String((ln && ln.value) || "").trim().slice(0, 500);
  // 🔗 Dec 14 (Ms. Ariana): links weren't reaching her prize list. A link typed into the name box is moved to the link, and gift cards can have a link too.
  if (kind !== "xp") { const m = String((nm && nm.value) || "").match(/https?:\/\/[^\s"'<>]+/i); if (m && !link) link = m[0].slice(0, 500); if (m) name = String(nm.value).replace(m[0], "").trim().slice(0, 40); }
  if (link && !/^https?:\/\//i.test(link)) link = "https://" + link;
  if (kind === "gift" && link && !/^https?:\/\/[^\s"'<>]+$/i.test(link)) link = "";
  if (kind === "gift") name = (name || "A") + " gift card ($20)";
  if (kind === "other" && !/^https?:\/\/[^\s"'<>]+$/i.test(link)) { SC.flash("Paste the link to your prize first (it starts with https://)."); return; }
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
// 🔨 Dec 15: the prize editor (up to 3 big + 12 little: name, link, picture; the little ones can be the auto Sparkle Charm)
let aucEdOpen = null;
if (typeof document !== "undefined") document.addEventListener("toggle", ev => { const d = ev.target; if (d && d.classList && d.classList.contains("aucedit")) aucEdOpen = !!d.open; }, true);
function aucEditor(cls, open) {
  const A = (((cls && cls.inc) || {}).auc) || {}, I = A.items || {}, old = A.little || [], it = id => I[id] || {};
  const KIND = [["", "\u{1F381} Prize"], ["coupon", "\u{1F39F}\uFE0F Coupon"], ["charm", "\u{1F31F} Sparkle Charm"], ["cp", "\u{1F6CF}\uFE0F Comfort Points"], ["egg", "\u{1F95A} Egg"], ["segg", "\u2728 Sparkle egg"]];
  const famOpts = sel => '<option value="">Pick a creature\u2026</option>' + ["Common", "Uncommon", "Rare", "Super Rare", "Legendary", "Event Legendary"].map(R => '<optgroup label="' + R + '">' + AUC_FAMS.filter(f => f.rarity === R).sort((a, b) => a.name.localeCompare(b.name)).map(f => '<option value="' + f.id + '"' + (sel === f.id ? " selected" : "") + ">" + esc(f.name) + "</option>").join("") + "</optgroup>").join("");
  const row = (id, big, i, pre) => { const x = it(id), t = x.t || "", au = aucAuto(x), oi = Number(id.slice(1)), n = x.n != null ? x.n : !A.items && !big && oi < 6 ? old[oi] || "" : "", p = aucPic(id) || au.pic;
    return '<div class="aucrow' + (big ? " big" : "") + '">' + (pre || "") + '<label class="aucph" title="Add a picture">' + (p ? '<img src="' + esc(p) + '" alt="">' : "\u{1F4F7}") + '<input type="file" accept="image/*" data-aucpic="' + id + '" hidden></label>' +
      '<select data-auct="' + id + '" title="What kind of prize">' + KIND.map(k => '<option value="' + k[0] + '"' + (t === k[0] ? " selected" : "") + ">" + k[1] + "</option>").join("") + "</select>" +
      (t === "coupon" ? '<select data-aucf="' + id + ':cpn"><option value="">Pick a coupon\u2026</option>' + AUC_COUPONS.map(c => '<option value="' + c[0] + '"' + (x.cpn === c[0] ? " selected" : "") + ">" + esc(c[1]) + "</option>").join("") + "</select>" : "") +
      (t === "cp" ? '<input data-aucf="' + id + ':amt" type="number" min="1" max="200" step="5" value="' + esc(x.amt || "") + '" placeholder="How many (up to 200)" style="width:150px">' : "") +
      (t === "egg" || t === "segg" ? '<select data-aucf="' + id + ':fam">' + famOpts(x.fam) + "</select>" : "") +
      '<input data-aucf="' + id + ':n" maxlength="50" value="' + esc(n) + '" placeholder="' + esc(au.name ? au.name + " (or type a name)" : (big ? "Big prize " + i : "Little prize " + (i + 1)) + " name") + '">' +
      (t ? "" : '<input data-aucf="' + id + ':link" type="url" maxlength="500" value="' + esc(x.link || "") + '" placeholder="\u{1F517} Link to order it (optional)">') +
      (big || t ? "" : '<label class="small" title="The winner gets a Sparkle Charm (20% Sparkle egg) right away"><input type="checkbox" data-aucc="' + id + '"' + (x.charm ? " checked" : "") + "> \u{1F31F} Sparkle Charm</label>") +
      (t === "cp" || t === "egg" || t === "segg" || t === "charm" || (t === "coupon" && x.cpn === "charm") ? '<span class="small muted">given by itself</span>' : "") +
      (n || x.link || aucPic(id) || t ? '<button class="btn ghost small" data-inc="aucclr:' + id + '" title="Remove this prize">\u2715</button>' : "") + "</div>"; };
  const filled = id => !!String(it(id).n || aucAuto(it(id)).name || (id[0] === "l" && !A.items && Number(id.slice(1)) < 6 ? old[Number(id.slice(1))] || "" : "")).trim() || !!it(id).t;
  const list = (big, MAX, MIN) => { const O = aucOrder(A, big), last = O.reduce((m, id, i) => filled(id) ? i : m, -1), N = Math.min(MAX, Math.max(MIN, last + 2));
    const mv = (id, i) => '<span class="aucmv"><b class="small">' + (i + 1) + "</b>" + (filled(id) ? '<button class="btn ghost small" data-inc="aucup:' + id + '" title="Move up"' + (i ? "" : " disabled") + '>\u25B2</button><button class="btn ghost small" data-inc="aucdn:' + id + '" title="Move down"' + (i < last ? "" : " disabled") + ">\u25BC</button>" : "") + "</span>";
    return O.slice(0, N).map((id, i) => row(id, big, i + (big ? 1 : 0), mv(id, i))).join("") + (N < MAX ? '<p class="small muted" style="margin:4px 0 0;">Fill in the last one to get another row (up to ' + MAX + ").</p>" : ""); };
  if (aucEdOpen != null) open = aucEdOpen;   // 🔨 Dec 17 (Ms. Ariana): it stays the way she left it (open while she types, adds pictures or links)
  return '<details class="incbm aucedit"' + (open ? " open" : "") + '><summary><b>\u{1F528} Auction House prizes</b> <span class="muted small">(up to 20 little + 10 big; little ones are sold first in your order, big ones last; coins carry over all year)</span></summary>' +
    '<p class="small muted" style="margin:6px 0;">Winners go straight to your \u{1F381} Prize winners list with the picture and link. A prize with no link (like a coupon) says \u201Cgive in class\u201D. Pick the kind first: \u{1F39F}\uFE0F Coupon (your 6 coupons, with their pictures), \u{1F31F} Sparkle Charm, \u{1F6CF}\uFE0F Comfort Points, \u{1F95A} Egg or \u2728 Sparkle egg (you pick the creature). Comfort Points, eggs and the Sparkle Charm go to the winner by themselves.</p>' +
    '<b class="small">\u{1F381} Little prizes (sold first, in this order: use \u25B2\u25BC to move them \u00B7 win as many as you like)</b>' + list(false, AUC_LITTLE, 3) +
    '<b class="small" style="display:block;margin-top:8px;">\u2B50 Big prizes (sold last, in this order \u00B7 1 per student)</b>' + list(true, AUC_BIG, 3) + "</details>";
}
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
  if (aucLiveOn(cls)) h += aucLiveAdmin(cls, students);   // 🔨 Dec 17: last week was an Auction House week: run it LIVE
  if (k === "auction" || [1, 2, 3].some(n => incKey(cls, addDays(wk, 7 * n)) === "auction")) h += aucEditor(cls, k === "auction");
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
      L.map(r => '<li class="' + (r.alive === false ? "off" : "") + (r.out ? " sit" : "") + '"><b>' + esc(r.s.name) + "</b> <span>" + esc(r.lineT || r.line) + (r.out ? " · sits out" : "") + (r.wkShort ? " · " + r.wkHave + "/" + r.wkNeed + " XP week" : "") + (r.why ? ' <small class="muted">(from: ' + esc(r.why) + ")</small>" : "") + "</span></li>").join("") + "</ol>" +
      '<p class="small" style="margin:8px 0 4px;">' + (k === "auction" ? "\u{1F528} <b>" + L.filter(r => (r.coins || 0) > 0).length + " of " + L.length + "</b> have coins. The LIVE auction runs next Monday in Morning mode (after Music and Warm-up), one prize at a time." : F.length > 1 ? "\u{1F3A1} <b>" + F.length + " in the running</b>: the reveal spins between them." : F.length ? "\u{1F3C6} Winning right now: <b>" + esc(F[0].s.name) + "</b>" : "Nobody can win yet.") + "</p>";
  }
  h += '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px;">' + (INC[incKey(cls, rw)] && incKey(cls, rw) !== "auction" && !(W && W.wk === rw) && (rw !== wk || azToday() >= addDays(wk, 4)) ? btn("reveal", "\u{1F389} Reveal " + (incKey(cls, rw) === "auction" ? "the auction results of " : "the 2 winners of ") + (rw === wk ? "this week (early)" : "last week (" + INC[incKey(cls, rw)].name + ")") + " on every screen", "gold") : "") +
    (W ? "<span class=\"small\">\u{1F3C6} " + (W.wk === wk ? "This week" : "Last week") + ": <b>" + esc(W.name) + "</b>" + (W.open ? " · \u{1F4FA} on every screen" : "") + "</span>" + (W.open ? btn("close", "✖ Close it on every screen") : "") + btn("undo", "↩ Undo the reveal", "ghost") : "") + "</div>";
  return h + "</div>";
}
if (typeof document !== "undefined") {
  document.addEventListener("click", async ev => {
    const b = ev.target.closest && ev.target.closest("[data-inc]"); if (!b || !TC || b.type === "checkbox") return;
    const cls = TC.cls(), students = TC.students(), wk = weekKey(cls), [a, x] = b.dataset.inc.split(/:(.*)/);
    if (["alstart", "alopen", "alclose", "alsold", "alundo"].includes(a)) return aucLiveAct(a, cls, students);   // 🔨 Dec 17: the LIVE auction
    if (a === "aucup" || a === "aucdn") { const cls = TC.cls(), A = ((cls.inc || {}).auc) || {}, bg = x[0] === "b", O = aucOrder(A, bg), I = A.items || {}, has = id => !!(String((I[id] || {}).n || aucAuto(I[id] || {}).name || "").trim() || (I[id] || {}).t);
      const i = O.indexOf(x); let j = i; do { j += a === "aucup" ? -1 : 1; } while (j >= 0 && j < O.length && !has(O[j]));
      if (i < 0 || j < 0 || j >= O.length) return; [O[i], O[j]] = [O[j], O[i]]; return TC.save({ [bg ? "inc.auc.orderB" : "inc.auc.order"]: O }, "\u{1F528} Order saved."); }   // 🔨 Dec 17
    if (a === "aucclr") { if (!confirm("Remove this prize?")) return; if (TC.aucPic) TC.aucPic(x, null); return TC.save({ ["inc.auc.items." + x]: { n: "", link: "", charm: false, t: "", cpn: "", amt: 0, fam: "" } }, "\u{1F528} Prize removed."); }
    if (a === "k") return TC.save({ "inc.k": x || "", ["inc.plan." + wk]: x || "" }, x ? INC[x].ic + " " + INC[x].name + " is this week’s incentive." : "No incentive this week.");
    if (a === "today") { const cur = bountyFor(cls, azToday()).map(b => b.k); let L = cur.includes(x) ? cur.filter(y => y !== x) : cur.concat([x]); if (L.length > 3) L = L.slice(L.length - 3);
      return TC.save({ ["incBm." + azToday()]: L }, L.length < 3 ? "Pick " + (3 - L.length) + " more for today." : "\u{1F5FA}️ Today’s bounties are set."); }
    if (a === "reroll") { const L = bountyAllowed(cls).map(o => o.k), out = []; while (out.length < 3 && L.length) out.push(L.splice(Math.floor(Math.random() * L.length), 1)[0]); return TC.save({ ["incBm." + azToday()]: out }); }
    if (a === "reveal" && incKey(cls, incRevealWk(cls)) === "auction") { const rw = incRevealWk(cls), R = aucResults(students, cls, rw), sold = R.filter(l => l.sid);
      if (!sold.length) return TC.flash("No bids to reveal yet (bids count when a student has the week\u2019s XP goal and enough coins).");
      if (!confirm("Reveal the Auction House results (week of " + new Date(rw + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ") on every screen now?\n\n" + sold.map(l => (l.big ? "BIG PRIZE: " : "") + l.name + ": " + l.n + " (" + l.paid + " coins)").join("\n"))) return;
      const id = "inc" + Date.now().toString(36), big = sold.filter(l => l.big).map(l => ({ sid: l.sid, name: l.n }));
      return TC.save({ incWin: { id, wk: rw, k: "auction", sid: (big[0] || sold[0]).sid, name: sold.map(l => l.n).filter((v, i, A) => A.indexOf(v) === i).join(" & "), winners: big, lots: R, pool: [], at: new Date().toISOString(), open: true, v2: 1 },
        ["incHist." + rw]: { k: "auction", lots: R, sids: big.map(x => x.sid), sid: (big[0] || {}).sid || "", name: big.map(x => x.name).join(" & "), v2: 1, at: new Date().toISOString() } }, "\u{1F528} SOLD! The auction results are on every screen."); }
    if (a === "reveal") { const rw = incRevealWk(cls), k = incKey(cls, rw); if (!k) return TC.flash("No incentive to reveal.");
      const all = incBoard(students, cls, rw, true).filter(r => !r.out && !r.noWk), F = incFinalists(students, cls, rw, true); if (!all.length) return TC.flash("Nobody can win yet (to win, a student needs the week’s XP goal).");
      if (!confirm("Reveal the " + N_WIN + " winners of " + INC[k].name + " (week of " + new Date(rw + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ") on every screen now?")) return;
      // Survivor: a wheel with an extra spot for every weekend full day; ties spin; then the next best fill the rest
      const pool = []; (k === "survivor" ? F : F).forEach(r => { for (let n = 0; n < (k === "survivor" || k === "tower" || k === "bingo" || k === "chairs" || k === "coaster" || k === "maze" || k === "hero" || k === "wiz" || k === "bead" || k === "hop" ? Math.max(1, r.spots || 1) : 1); n++) pool.push(r); });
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
    if (el.dataset.aucf) { const [id, f] = el.dataset.aucf.split(":"), cls = TC.cls(), A = ((cls.inc || {}).auc) || {};
      const upd = { ["inc.auc.items." + id + "." + f]: f === "amt" ? Math.max(0, Math.min(200, Math.round(Number(el.value) || 0))) : String(el.value || "").trim().slice(0, f === "n" ? 50 : 500) };
      if (!A.items) (A.little || []).forEach((nm, i) => { if (String(nm || "").trim() && "l" + i !== id) upd["inc.auc.items.l" + i + ".n"] = String(nm).trim(); });   // first save: bring the old 6 names along
      return TC.save(upd, "\u{1F528} Prize saved."); }
    if (el.dataset.auct) return TC.save({ ["inc.auc.items." + el.dataset.auct + ".t"]: el.value || "" }, "\u{1F528} Prize kind saved.");   // 🔨 Dec 17
    if (el.dataset.aucc) return TC.save({ ["inc.auc.items." + el.dataset.aucc + ".charm"]: !!el.checked }, el.checked ? "\u{1F31F} The winner gets a Sparkle Charm by itself." : "Saved.");
    if (el.dataset.aucpic && el.files && el.files[0] && TC.aucPic) { const id = el.dataset.aucpic; return TC.aucPic(id, el.files[0]); }
    if (el.dataset.incauc != null) { const cls = TC.cls(), L = (((cls.inc || {}).auc || {}).little || []).slice(); while (L.length < AUC_LITTLE) L.push(""); L[Number(el.dataset.incauc)] = String(el.value || "").trim().slice(0, 40); return TC.save({ "inc.auc.little": L }, "\u{1F528} Little prize saved."); }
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
    const torch = incTorch;
    mid = '<div class="incisle">' + L.map((x, n) => '<span class="inctorch' + (x.alive ? " lit" : " out") + (x.s.id === st.id ? " me" : "") + '"' + (x.s.id === st.id ? ' data-incx="torch"' : "") + ">" + torch(x.alive, n) + "<small>" + esc(String(x.s.name || "").split(" ")[0]) + "</small></span>").join("") + "</div>" +
      '<div class="incdays">' + days.map(d => { const school = isSchool(cls, d), v = d > today ? "later" : LOG[d] || (school ? "later" : "rest"),
          T = { vault: ["✓", "Saved by the vault"], ok: ["✓", "Made it"], bonus: ["+1", "Wheel spot"], out: ["✕", "Voted off"], back: ["↺", "Comeback"], rest: ["–", "Day off"], now: ["", "Today"], off: ["✕", "Out"], later: ["", ""] }[v] || ["", ""];
        return '<span class="dt ' + v + (d === today ? " today" : "") + (school ? "" : " wkend") + '" title="' + esc(T[1]) + '"><small>' + DAYW(d) + "</small><b>" + T[0] + "</b></span>"; }).join("") + "</div>" +
      '<p class="inctip">' + (r.short ? "\u{1F504} You're back on the island! Now reach <b>" + r.wkNeed + " XP</b> this week (you have " + r.wkHave + ") to be in Monday's spin. Weekend work counts! " : "") + (r.alive && !r.short ? (r.spots > 1 ? "\u{1F3A1} You have <b>" + r.spots + " spots</b> on Monday\u2019s wheel! " : "Weekend days with 120 + rings = extra wheel spots! ") + (r.vault ? "\u{1F513} Your open vault keeps you safe on the island all week! " : "\u{1F513} Open your vault to be safe all week! ") + "Tap your torch!" : r.back ? "" : "Come back: open your <b>Treasure Vault</b> this week, or get <b>120 XP + ALL your rings</b> in one day (weekends count!). Then reach <b>" + (r.wkNeed || 600) + " XP</b> for the week to be in the spin!") + "</p>";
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
  if (k === "tower") {
    const days = incDays(cls, wk), LOG = r.log || {}, fl = r.floor || 0, TW_IN = twIn(cls, wk);
    mid = '<div class="twbig">' + twDoors(fl, '<button class="twme" data-incx="run">' + face(st) + "</button>", TW_IN) + "<div>" + twGuardHTML(today, r.beatToday) +
      '<p class="inctip">' + (r.beatToday ? "\u{1F389} You beat today\u2019s guardian and climbed a floor!" : "\u2694\uFE0F Hit <b>120 XP + ALL your rings</b> today to beat it and climb!") + "</p>" +
      '<div class="incdays">' + days.map(d => { const v = d > today ? "later" : LOG[d] || "later", T = { win: ["\u2B06", "Climbed!"], miss: ["\u2715", "Missed"], now: ["", "Today"], later: ["", ""] }[v] || ["", ""];
        return '<span class="dt ' + (v === "win" ? "ok" : v === "miss" ? "off" : v) + (d === today ? " today" : "") + '" title="' + esc(T[1]) + '"><small>' + DAYW(d) + "</small><b>" + T[0] + "</b></span>"; }).join("") + "</div>" +
      '<p class="inctip">' + (fl >= TW_IN ? "\u{1F3A1} You have <b>" + r.spots + " spot" + (r.spots === 1 ? "" : "s") + "</b> on Monday\u2019s wheel!" + (fl < TW_TOP ? " Keep climbing for more!" : " You reached the TOP! \u{1F31F}") : "<b>" + (TW_IN - fl) + " more floor" + (TW_IN - fl === 1 ? "" : "s") + "</b> to reach floor 5 and the spin!") + (r.vault ? " \u{1F513} Your vault added a floor!" : "") + "</p></div></div>";
  }
  if (k === "auction") {
    const lots = aucLots(cls, true), c = { bank: r.coins || 0, week: r.wkCoins || 0 };   // 🔨 Dec 17: no secret bids any more: the bidding is LIVE next Monday
    mid = '<div class="aucme"><img src="assets/incentive/auction-bank.webp" alt=""><span><b>' + c.bank + " coins</b><small>" + c.week + " earned this week · saved coins carry over all year</small></span></div>" +
      '<div class="aucgrid">' + lots.map(l => aucLotHTML(l)).join("") + "</div>" +
      '<p class="inctip">\u{1F528} <b>LIVE auction next Monday morning</b> (after Music and Warm-up): one prize at a time, little prizes first, big prizes last. Bid on your screen! You can win only 1 big prize, and you keep every coin you don\u2019t spend.</p>';
  }
  if (k === "coaster") {
    const picked = !!r.car;
    mid = (picked ? "" : '<div class="copick"><b>\u{1F3A2} Pick your coaster car color!</b><div>' + Object.entries(CO_COLORS).map(([c, v]) => '<button class="cobtn" data-incx="coast:' + c + '"><img src="assets/incentive/coaster-car.webp" alt="" style="filter:hue-rotate(' + v[1] + 'deg)"><small>' + v[0] + "</small></button>").join("") + "</div></div>") +
      coasterHTML(r) + '<p class="inctip">' + (r.done ? "\u{1F389} Your coaster is finished! You\u2019re in Monday\u2019s spin" + (r.extra ? " with <b>" + (1 + r.extra) + " spots</b>" : "") + ". Every full day now is a test ride (+1 spot)!" : "<b>" + (r.need - r.pieces) + " more piece" + (r.need - r.pieces === 1 ? "" : "s") + "</b> to finish your coaster! Next: the <b>" + CO_PIECES[(CO_SET[r.need] || CO_SET[5])[r.pieces]] + "</b>. 120 XP + ALL rings builds it (150 XP makes it gold).") + "</p>";
  }
  if (k === "hop") {
    const S = hopStops(cls, wk), N = S.length - 1, f = Math.min(r.at || 0, N) / N;
    mid = '<div class="hopbig"><div class="hoptrack"><i class="hopline"></i>' + S.map((P, i) => '<span class="hopst' + (i <= (r.at || 0) ? " on" : "") + (i === N ? " jp" : "") + '" style="left:' + (i / N * 100).toFixed(1) + '%">' + hopPic(P, "hopp") + (i === N && r.landed ? '<img class="hopflag" src="assets/incentive/hop-flag.webp" alt="">' : "") + "<small>" + esc(P[0]) + "</small></span>").join("") +
      '<img class="hoprk' + (r.landed ? " landed" : "") + '" src="' + esc(r.rocket || "assets/planet/ss-duck.webp") + '" alt="" style="left:' + (f * 100).toFixed(1) + '%">' + "</div>" +
      '<p class="inctip">' + (r.landed ? "\u{1F389} You landed on <b>Planet JP</b>! You have <b>" + r.spots + " spot" + (r.spots === 1 ? "" : "s") + "</b> on Monday\u2019s wheel. Every hop now adds one more!" : "<b>" + (r.need - r.at) + " hop" + (r.need - r.at === 1 ? "" : "s") + "</b> to Planet JP! Next stop: <b>" + esc(S[Math.min(N, Math.floor(r.at) + 1)][0]) + "</b>. 120 XP + ALL rings = 1 hop, 150 XP = a turbo boost (+\u00bd).") + "</p></div>";
  }
  if (k === "bead") {
    const N = r.need;
    mid = '<div class="bdbig">' + braceletHTML(r.items || []) + '<div class="bdcount"><span class="' + (r.beads >= N.b ? "ok" : "") + '"><img src="assets/incentive/bead-bead.webp" alt=""><b>' + r.beads + " / " + N.b + '</b><small>beads</small></span><span class="' + (r.charms >= N.c ? "ok" : "") + '"><img src="assets/incentive/bead-charm.webp" alt=""><b>' + r.charms + " / " + N.c + "</b><small>charms</small></span></div>" +
      '<p class="inctip">' + (r.done ? "\u{1F389} Your bracelet is finished! You have <b>" + r.spots + " spot" + (r.spots === 1 ? "" : "s") + "</b> on Monday\u2019s wheel. Every charm now adds one more!" : "Close your <b>Math, Reading and Language rings</b> for beads. A full day adds a star charm, 150 XP adds a sparkle bead!") + "</p></div>";
  }
  if (k === "maze") {
    const P = mzPicks(st, wk), next = (r.wait || [])[0];
    mid = '<div class="mzbig">' + (next ? '<div class="mzfork"><b>\u{1F33F} A fork in the maze!' + (r.wait.length > 1 ? " <small>(" + r.wait.length + " forks waiting)</small>" : "") + '</b><small>' + (next === today ? "Today" : DAYW(next)) + ': which way?</small><div class="mzforkpic"><img src="assets/incentive/maze-fork.webp" alt=""><button class="mzgo l" data-incx="maze:L:' + next + '">\u2B05 Left</button><button class="mzgo r" data-incx="maze:R:' + next + '">Right \u27A1</button></div></div>'
        : '<div class="mzwait">' + (fullOn(students, cls, today).has(st.id) ? "\u2705 You picked today\u2019s path. Come back tomorrow for a new fork!" : "\u{1F33F} Hit <b>120 XP + ALL your rings</b> to reach today\u2019s fork!") + "</div>") +
      '<div class="mzkeys">' + Array.from({ length: r.need }, (_, i) => '<span class="' + (i < r.keys ? "on" : "") + '"><img src="assets/incentive/maze-key.webp" alt=""></span>').join("") + (r.tre ? '<span class="mztre"><img src="assets/incentive/maze-treasure.webp" alt=""><b>\u00d7' + r.tre + "</b></span>" : "") + "</div>" +
      '<img class="mzgate" src="assets/incentive/maze-gate' + (r.out ? "-open" : "") + '.webp" alt="">' +
      '<div class="chweek">' + incDays(cls, wk).map(d => '<span class="' + (d === today ? "now" : "") + '"><small>' + DAYW(d) + "</small><b>" + ((r.log || {})[d] === "key" ? "\u{1F511}" : (r.log || {})[d] === "tre" ? "\u{1F4B0}" : (r.wait || []).includes(d) ? "\u2753" : "\u00b7") + "</b></span>").join("") + "</div>" +
      '<p class="inctip">' + (r.out ? "\u{1F389} You\u2019re out of the maze! You have <b>" + r.spots + " spot" + (r.spots === 1 ? "" : "s") + "</b> on Monday\u2019s wheel. Every key or treasure now adds one more!" : "<b>" + (r.need - r.keys) + " more key" + (r.need - r.keys === 1 ? "" : "s") + "</b> to open the gate!" + (r.vault ? "" : " Open your Vault to go straight out!")) + "</p></div>";
  }
  if (k === "hero") {
    const v = sqVillain(today), V = SQ_VILLAINS[v], H = r.heroes || [];
    mid = '<div class="sqbig"><div class="sqvil small"><img src="assets/incentive/hero-villain' + (v + 1) + '.webp" alt=""><div><small>TODAY\u2019S VILLAIN</small><b>' + esc(V[0]) + "</b><em>" + esc(V[1]) + "</em><p>" + (r.savedToday ? "\u{1F4A5} You saved the city today!" : "Hit <b>120 XP + ALL your rings</b> to stop " + esc(V[0].split(" ")[0] === "King" ? V[0] : V[0]) + "!") + "</p></div></div>" +
      (r.toPick > 0 && H.length < 6 ? '<div class="sqpick"><b>\u{1F9B8} Pick ' + (r.toPick > 1 ? r.toPick + " heroes" : "a hero") + " to join your squad!</b><div>" + SQ_HEROES.map((h, i) => H.includes(i) ? "" : '<button class="sqbtn" data-incx="squad:' + i + '">' + heroImg(i) + "<b>" + esc(h[0]) + "</b><small>" + esc(h[1]) + "</small></button>").join("") + "</div></div>" : "") +
      '<div class="sqmine">' + SQ_HEROES.map((h, i) => { const on = H.includes(i); return '<span class="' + (on ? "on" : "") + '">' + heroImg(i) + "<small>" + (on ? esc(h[0]) : "?") + "</small></span>"; }).join("") + "</div>" +
      '<p class="inctip">' + (r.full ? "\u{1F389} Your squad is assembled! You have <b>" + r.spots + " spot" + (r.spots === 1 ? "" : "s") + "</b> on Monday\u2019s wheel." : "<b>" + H.length + " of " + r.need + "</b> heroes recruited. " + (r.need - Math.min(r.need, r.earned)) + " more save" + (r.need - Math.min(r.need, r.earned) === 1 ? "" : "s") + " to go (150 XP days count double)!") + "</p></div>";
  }
  if (k === "chef") {
    const t = r.today || { stars: 0, full: false, xp150: false, tw: false, T: chefTwist(today, wk) }, T = t.T, xp = dayTot(st, today);
    mid = (r.dish ? "" : '<div class="copick chpick"><b>\u{1F469}\u200D\u{1F373} Pick your signature dish!</b><div>' + Object.entries(CHEF_DISHES).map(([d0, n0]) => '<button class="cobtn" data-incx="chef:' + d0 + '"><img src="assets/incentive/chef-' + d0 + '.webp" alt=""><small>' + n0 + "</small></button>").join("") + "</div></div>") +
      '<div class="chkit"><img class="chstove" src="assets/incentive/chef-stove.webp" alt="">' + (r.dish ? '<img class="chdish' + (t.full ? " served" : "") + '" src="assets/incentive/chef-' + r.dish + '.webp" alt="">' : "") + "</div>" +
      chefJudges(t.stars) +
      '<div class="chtw"><span>' + T.ic + '</span><div><small>TODAY\u2019S TWIST</small><b>' + esc(T.n) + "</b><em>" + esc(T.t) + "</em></div></div>" +
      (T.k === "bs" ? '<ul class="chlist"><li class="' + (t.full ? "on" : "") + '">\u2B50\u2B50 Full day: 120 XP + ALL rings (' + xp + " XP so far)</li></ul>"
        : '<ul class="chlist"><li class="' + (t.full ? "on" : "") + '">\u2B50 Serve your dish: 120 XP + ALL rings (' + xp + ' XP so far)</li><li class="' + (t.xp150 ? "on" : "") + '">\u2B50 Reach 150 XP</li><li class="' + (t.tw ? "on" : "") + '">\u2B50 ' + esc(T.t) + (t.full ? "" : " <small>(after you serve)</small>") + "</li></ul>") +
      '<div class="chweek">' + incDays(cls, wk).map(d => { const p = (r.per || {})[d]; return '<span class="' + (d === today ? "now" : "") + '"><small>' + DAYW(d) + "</small><b>" + (p ? "\u2B50".repeat(p.stars) || "\u2013" : "\u00b7") + "</b></span>"; }).join("") + "</div>" +
      '<p class="inctip"><b>' + (r.score || 0) + " star" + (r.score === 1 ? "" : "s") + "</b> this week" + (r.vault ? " (\u{1F513} +2 from your Vault)" : "") + ". The 2 chefs with the most stars win the Golden Apron!</p>";
  }
  if (k === "race") {
    const C = raceCountry(today), p = r.today || {}, xp = dayTot(st, today), rd = raceDay(st, wk, today), days = incDays(cls, wk);
    const step = (ic, t, state, body) => '<div class="rcstep ' + state + '"><span class="rcsic">' + ic + '</span><div><b>' + t + "</b>" + body + "</div></div>";
    mid = '<div class="rcpass">' + rimg("passport", "\u{1F6C2}", "rcpassimg") + days.map(d => { const c = raceCountry(d), pp = (r.per || {})[d]; return '<span class="rcslot' + (pp && pp.full ? " on" : "") + (d === today ? " now" : "") + '">' + (pp && pp.full ? rimg("stamp-" + c.k, c.f, "rcst") : '<em>' + c.f + "</em>") + "<small>" + DAYW(d) + "</small></span>"; }).join("") + "</div>" +
      '<div class="rcleg"><div class="rclegh">' + (rd.ri ? rimg("lm-" + C.k, C.lm, "rclm") : '<span class="remo rclm">\u{1F30D}</span>') + "<div><small>TODAY\u2019S LEG</small><b>" + (rd.ri ? C.f + " " + C.n : "\u2753 Mystery country") + "</b><em>" + (raceSum(p) || 0) + " points today \u00b7 " + (r.score || 0) + " this week</em></div></div>" +
      step(rimg(rd.ri ? "envelope-open" : "envelope", "\u{1F5FA}\uFE0F", "rcsimg"), "Route Info", rd.ri ? "done" : "now", rd.ri ? "<p>\u2705 You found " + C.n + "! +1</p>" : '<p class="rcclue">\u201C' + esc(C.clue) + '\u201D</p><div class="rccards">' + routeCards(st.id, today).map(c => '<button class="rccard" data-incx="race:ri:' + c.k + '">' + rimg("lm-" + c.k, c.lm, "rcci") + "<small>" + c.n + "</small></button>").join("") + "</div>") +
      step("\u{1F6A7}", "Roadblock: " + C.gn, xp >= RB_AT ? (rd.t >= 3 ? "done" : "now") : "lock", xp < RB_AT ? "<p>\u{1F512} Unlocks at <b>" + RB_AT + " XP</b> (you have " + xp + ").</p>" : "<p>" + (rd.t ? "Best: <b>+" + (rd.rb || 0) + "</b> (score " + (rd.rs || 0) + ") \u00b7 " : "") + (3 - (rd.t || 0)) + " tr" + (3 - (rd.t || 0) === 1 ? "y" : "ies") + " left</p>" + (rd.t >= 3 ? "" : '<button class="btn gold small" data-incx="race:play">\u25B6 Play ' + esc(C.gn) + "</button>")) +
      step(rimg("detour", "\u{1F500}", "rcsimg"), "Detour", rd.dt ? (p.dtDone ? "done" : "now") : xp >= DT_AT ? "now" : "lock", xp < DT_AT && !rd.dt ? "<p>\u{1F512} Unlocks at <b>" + DT_AT + " XP</b>.</p>" : rd.dt ? "<p>" + (rd.dt === "m" ? "\u{1F9E0} Brain Power: 40 Math" : "\u{1F4D6} Word Power: 40 Reading or Language") + (p.dtDone ? " \u2705 +1" : " \u00b7 keep going!") + "</p>" : '<div class="rcdt"><button class="btn small" data-incx="race:dt:m">\u{1F9E0} Brain Power<br><small>40 Math</small></button><button class="btn small" data-incx="race:dt:r">\u{1F4D6} Word Power<br><small>40 Reading or Language</small></button></div>') +
      step(rimg("pitstop", "\u{1F3C1}", "rcsimg"), "Pit Stop", p.full ? "done" : "now", p.full ? "<p>\u2705 Checked in! Passport stamp +3" + (p.ex ? " \u00b7 " + rimg("express", "\u26A1", "rcexp") + " Express +2" : "") + "</p>" : "<p>Hit <b>120 XP + ALL your rings</b> to check in (" + xp + " XP so far). Before lunch = Express +2!</p>") + "</div>";
  }
  if (k === "bingo") {
    mid = '<div class="bgwrap">' + bingoHTML(r) + '<p class="inctip">' + (r.all ? "\u{1F31F} <b>BLACKOUT!</b> The whole card: <b>3 spots</b> on Monday\u2019s wheel!" : r.lines ? "\u{1F3B1} <b>BINGO!</b> You\u2019re in Monday\u2019s spin! Fill the whole card for 3 spots." : "Get <b>3 in a row</b> (across, down or corner to corner) to be in the spin!") + (r.got && !r.got[4] ? " \u{1F513} Open your Treasure Vault for the free middle square." : "") + "</p></div>";
  }
  if (k === "chairs") {
    const days = incDays(cls, wk), LOG = r.log || {};
    mid = '<div class="chring mine">' + L.map(x => chairHTML(x.s.name, x.alive, x.s.id === st.id)).join("") + "</div>" +
      '<div class="incdays">' + days.map(d => { const v = d > today ? "later" : LOG[d] || "later", T = { vault: ["\u2713", "Saved by the vault"], ok: ["\u2713", "Kept my chair"], bonus: ["+1", "Wheel spot"], out: ["\u2715", "The music stopped"], off: ["", "Out"], rest: ["\u2013", "Day off"], now: ["", "Today"], later: ["", ""] }[v] || ["", ""];
        return '<span class="dt ' + v + (d === today ? " today" : "") + (isSchool(cls, d) ? "" : " wkend") + '" title="' + esc(T[1]) + '"><small>' + DAYW(d) + "</small><b>" + T[0] + "</b></span>"; }).join("") + "</div>" +
      '<p class="inctip">' + (r.alive ? (r.spots > 1 ? "\u{1F3A1} You have <b>" + r.spots + " spots</b> on Monday\u2019s wheel! " : "") + (r.vault ? "\u{1F513} Your open vault keeps your chair safe all week!" : "\u{1FA91} Keep your chair: <b>120 XP + ALL your rings</b> every school day! \u{1F513} Or open your vault to keep it all week.") : "\u{1F3B5} The music stopped for you this week. You can still earn XP for everything else, and next week is a new game!") + "</p>";
  }
  if (k === "duel") {
    const G = (duelPairs(students, today).find(g => g.some(x => x.id === st.id)) || []).filter(x => x.id !== st.id), full = fullOn(students, cls, today), me = full.has(st.id);
    mid = '<div class="duelme"><span class="dside me">' + face(st) + "<b>YOU</b><small>" + (me ? "\u2705 done!" : "not yet") + '</small></span><img class="duvs big" src="assets/incentive/duel-icon.webp" alt="vs">' +
      (G.length ? G.map(x => '<span class="dside">' + face(x) + "<b>" + esc(String(x.name || "").split(" ")[0]) + "</b><small>" + (full.has(x.id) ? "\u2705 done!" : "not yet") + "</small></span>").join("") : '<span class="dside"><b>No partner today</b></span>') + "</div>" +
      '<p class="inctip">' + (me ? (r.todayPts === 2 ? "\u{1F3C6} You\u2019re winning today\u2019s duel: <b>2 points</b>!" : "\u2705 You did it: <b>1 point</b> so far. More XP than your partner = 2!") : "\u2694\uFE0F Hit <b>120 XP + ALL your rings</b> today to win your duel!") + " You have <b>" + (r.score || 0) + " points</b> this week.</p>";
  }
  if (k === "slive") {
    const S = slState(students, cls, wk), T = S.today, done = T.got >= 3;
    mid = '<div class="slme"><div class="slmini">' + slStage(students, cls) + '</div><p class="slun">Your stream name: <b>⭐ ' + esc(r.user || slUser(st)) + "</b></p>" +
      '<div class="slshelf"><b>\u{1F9F8} On the shelves this week (' + S.total + ")</b><div>" + (S.shelf.length ? S.shelf.map(q => '<img src="' + slPic(q) + '" alt="" title="' + esc(SL_SQ[q]) + '">').join("") : "<em>No squishies yet. Earn XP to open the first box!</em>") + (S.secret ? '<img class="sec" src="assets/incentive/sl-secret.webp" alt="" title="The secret Galaxy Kitty!">' : "") + "</div></div>" +
      '<p class="inctip">' + (r.box ? "\u{1F381} You earned your <b>blind box</b> for Monday’s reveal! Will it be golden?" : "\u{1F381} For your blind box: <b>" + (r.xp || 0) + " of " + wkGoalOf(st, cls) + " XP</b> this week AND <b>all your rings</b> finished for the week (the same rule as opening your Treasure Vault).") + " You added <b>" + (r.today || 0) + " XP</b> to the stream today.</p></div>";
  }
  if (k === "wiz") {
    const sp = wzDay(today), H = r.house, mine = (r.spells || []);
    mid = '<div class="wzbig">' + (H < 0 ? '<div class="wzsort"><button class="wzhat" data-incx="wiz:sort">' + wzPic("wiz-hat", "\u{1F3A9}", "wzhatp") + '<b>Put on the Sorting Hat!</b><small>Which house will you join?</small></button></div>' :
      '<div class="wzmyh" style="--c:' + WZ_HOUSES[H][2] + '">' + wzCrest(H, "wzmc") + '<div><small>YOUR HOUSE</small><b>' + WZ_HOUSES[H][0] + '</b><em>the ' + WZ_HOUSES[H][1] + ' ones · every house wins together!</em></div></div>') +
      '<div class="wztoday' + (r.today ? " got" : "") + '">' + wzSpell(sp, "wzts") + '<div><small>TODAY’S SPELL</small><b>' + esc(WZ_SPELLS[sp][0]) + '</b><em>It ' + esc(WZ_SPELLS[sp][1]) + '.</em>' +
        (r.today ? '<button class="wzcast" data-incx="wiz:cast:' + sp + '">\u{1FA84} Cast it!</button>' : '<p>Hit <b>120 XP + ALL your rings</b> today to learn it!</p>') + '</div></div>' +
      '<div class="wzbook"><b>\u{1F4D6} Your spellbook</b><div>' + WZ_SPELLS.map((x, i) => { const on = mine.includes(i); return '<span class="' + (on ? "on" : "") + '"' + (on ? ' data-incx="wiz:cast:' + i + '"' : "") + '>' + wzSpell(i) + '<small>' + (on ? esc(x[0]) : "?") + "</small></span>"; }).join("") +
        Array.from({ length: r.potions || 0 }, () => '<span class="on pot">' + wzPic("wiz-potion", "\u{1F9EA}") + "<small>Potion</small></span>").join("") + (r.wand ? '<span class="on wand">' + wzPic("wiz-wand", "\u{1FA84}") + "<small>Golden wand</small></span>" : "") + "</div></div>" +
      '<p class="inctip">' + (r.done ? "\u{1F389} You’re in Monday’s spin with <b>" + r.spots + " spot" + (r.spots === 1 ? "" : "s") + "</b>! Every spell or potion now = one more." : "<b>" + (r.n || 0) + " of " + r.need + "</b> spells & potions. " + Math.max(0, r.need - (r.n || 0)) + " more to be in Monday’s spin!") + "</p></div>";
  }
  if (k === "king") {
    const K = L.filter(x => x.crown), kx = K[0], my = dayTot(st, today), top = kx ? dayTot(kx.s, today) : 0, gap = Math.max(0, top - my + 1);
    mid = '<div class="incthrone"><img class="incthr" src="assets/incentive/king-icon.webp" alt=""><div class="incking">' + (kx ? K.map(x => face(x.s) + "<b>" + esc(x.s.name) + "</b>").join("") + '<small class="incbeat">\u{1F3AF} ' + top + " XP to beat</small>" : "<b>The throne is empty!</b>") + "</div>" +
      (r.crown ? '<p class="incyou">\u{1F451} <b>YOU are the King!</b> Keep earning to hold the crown.</p>' : '<button class="incduel" data-incx="duel">⚔️ Challenge the King!</button><p class="incgap" id="incGap" hidden>' +
        (kx ? "You need <b>" + gap + " more XP</b> today" + (fullSet(students, cls, today).has(st.id) ? "" : " (and 120 + your rings)") + " to take the crown!" : "Hit <b>120 XP + your rings</b> and the crown is yours!") + "</p>") + "</div>";
  }
  return won + '<div class="incx inc-' + k + '"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div>' +
    '<span class="inctitle sm"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.remove()"><b>' + esc(I.name) + "</b></span>" +
    // ✨ Dec 14 (Ms. Ariana): a nicer "You" box (their companion in a gold ring, their name, their progress in a pill; coaster/maze/hero/bead get a bar)
    '<div class="incmine"><span class="incmyf">' + face(st) + '</span><span class="incmy"><small>YOU</small><b>' + esc(String(st.name || "").split(" ")[0]) + '</b></span><em class="incml">' + esc((k === "king" ? "your XP today: " + dayTot(st, today) + " · " : "") + (k === "pb" ? r.lineT || "" : r.line || "")) + "</em>" +
      (k === "coaster" && r.need ? '<i class="incmbar"><i style="width:' + Math.round(100 * Math.min(1, r.pieces / r.need)) + '%"></i></i>' : "") + (k === "wiz" && r.need ? '<span class="tube s-l wztube"><span class="tfill" style="width:' + Math.round(100 * Math.min(1, r.n / r.need)) + '%"><i class="tshine"></i><i class="tbub"></i><i class="tbub b2"></i><i class="tbub b3"></i></span><span class="tlabel">' + Math.min(r.n, r.need) + " / " + r.need + '</span></span>' : "") + "</div>" + mid +
    // 🙈 Dec 14 (Ms. Ariana): students only see their OWN progress here (no top-5 list, no rank)
    (r.out ? '<p class="inctip">You won last week, so this week you’re playing for fun.</p>' : "") +
    (!r.out && r.wkShort ? '<p class="inctip">\u{1F4C5} To be in Monday\u2019s pull you also need <b>' + r.wkNeed + " XP this week</b> (you have " + r.wkHave + "). Weekend work counts!</p>" : "") +
    '<details class="incrl"><summary>\u{1F4DC} How to win</summary><ol>' + (RULES[k] || []).map(x => "<li>" + x + "</li>").join("") + '</ol></details><p class="incprz">' + (k === "auction" ? "\u{1F528} Results revealed next Monday: the highest bid wins each prize!" : "\u{1F381} TWO winners, pulled next Monday! Each picks 2,000 XP, a $20 gift card, or a prize up to $20.") + "</p></div>";
}
let companionOfS = () => null;
export function incSetCompanion(f) { companionOfS = f; }
if (typeof document !== "undefined") document.addEventListener("input", ev => {
  const el = ev.target; if (!el || !el.dataset || el.dataset.aucbid == null) return; try { const c = SC && SC.cls(), wk = c && weekKey(c); if (aucDraft.wk !== wk) aucDraft = { wk, b: {} }; aucDraft.b[el.dataset.aucbid] = el.value; } catch (e) {}
  const L = document.getElementById("aucLeft"); if (!L) return;
  let t = 0; document.querySelectorAll("[data-aucbid]").forEach(i => { t += Math.max(0, Math.floor(Number(i.value) || 0)); }); const m = /of (\d+)/.exec(L.textContent), bank = m ? Number(m[1]) : 0;
  L.innerHTML = "Your bids: <b>" + t + "</b> of " + bank + " coins" + (t > bank ? ' <em class="aucover">too many!</em>' : "");
});
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-incx]"); if (!b) return; const a = b.dataset.incx;
  if (a === "torch" || a === "run") { b.classList.remove("go"); void b.offsetWidth; b.classList.add("go"); return; }
  if (a.startsWith("coast:") && SC) { const st = SC.st(), cls = SC.cls(); if (!st || !cls) return; SC.patch({ coaster: { wk: weekKey(cls), c: a.slice(6) } }); return; }
  if (a.startsWith("maze:") && SC) { const st = SC.st(), cls = SC.cls(); if (!st || !cls || incKey(cls) !== "maze") return; const [, side, d] = a.split(":"), wk = weekKey(cls);
    if (!incDays(cls, wk).includes(d) || d > azToday() || !fullOn(SC.students(), cls, d).has(st.id)) return; const P = Object.assign({}, mzPicks(st, wk)); if (P[d]) return; P[d] = side === "L" ? "L" : "R";
    SC.patch({ maze: { wk, p: P } }); setTimeout(() => { const r = maze(SC.students(), SC.cls(), wk).find(x => x.s.id === st.id); if (r && r.log[d]) SC.flash(r.log[d] === "key" ? "\u{1F511} You found a GOLD KEY!" : "\u{1F4B0} You found a treasure!", true); }, 600); return; }
  if (a === "wiz:sort" && SC) { const st = SC.st(), cls = SC.cls(); if (!st || !cls || incKey(cls) !== "wiz") return; const wk = weekKey(cls); if (wzHouse(st, wk) >= 0) return;
    // 🎩 fair-ish sorting: the house with the fewest students so far (ties picked at random), so the 4 banners stay about even
    const C = [0, 0, 0, 0]; (SC.students() || []).forEach(x => { const q = wzHouse(x, wk); if (q >= 0 && x.id !== st.id) C[q]++; }); const lo = Math.min.apply(null, C), opts = [0, 1, 2, 3].filter(i => C[i] === lo), H = opts[Math.floor(Math.random() * opts.length)];
    b.classList.add("go"); setTimeout(() => { SC.patch({ wiz: { wk, h: H } }); SC.flash("\u{1F3A9} The Sorting Hat says… " + WZ_HOUSES[H][0].toUpperCase() + "! " + WZ_HOUSES[H][3], true); }, 1600); return; }
  if (a.startsWith("wiz:cast:")) { const i = Number(a.slice(9)), sp = WZ_SPELLS[i]; if (!sp) return; const fx = document.createElement("div"); fx.className = "wzfx wzfx" + i; fx.innerHTML = Array.from({ length: 18 }, (_, n) => '<i style="--n:' + n + ';--x:' + Math.round(Math.random() * 100) + ';--d:' + (Math.random() * .8).toFixed(2) + 's">' + sp[2] + "</i>").join("") + "<b>" + esc(sp[0]) + "!</b>";
    document.body.appendChild(fx); setTimeout(() => fx.remove(), 2600); return; }
  if (a.startsWith("squad:") && SC) { const st = SC.st(), cls = SC.cls(); if (!st || !cls || incKey(cls) !== "hero") return; const wk = weekKey(cls), i = Number(a.slice(6)), r = squad(SC.students(), cls, wk).find(x => x.s.id === st.id);
    if (!r || r.toPick <= 0 || !(i >= 0 && i < 6) || r.heroes.includes(i)) return; SC.patch({ squad: { wk, h: r.heroes.concat([i]) } }); SC.flash("\u{1F9B8} " + SQ_HEROES[i][0] + " joined your squad!", true); return; }
  if (a.startsWith("chef:") && SC) { const st = SC.st(), cls = SC.cls(); if (!st || !cls || !CHEF_DISHES[a.slice(5)]) return; SC.patch({ chef: { wk: weekKey(cls), dish: a.slice(5) } }); return; }
  if (a.startsWith("race:") && SC) { const st = SC.st(), cls = SC.cls(); if (!st || !cls || incKey(cls) !== "race") return; const wk = weekKey(cls), d = azToday(), R = JSON.parse(JSON.stringify(raceOf(st, wk))), D = (R.d = R.d || {})[d] = R.d[d] || {}, [, act, v] = a.split(":");
    const save = () => SC.patch({ race: R });
    if (act === "ri") { if (D.ri) return; if (v === raceCountry(d).k) { D.ri = 1; save(); SC.flash("\u{1F5FA}\uFE0F You found " + raceCountry(d).n + "! +1", true); } else { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); } return; }
    if (act === "dt") { if (D.dt || dayTot(st, d) < DT_AT) return; D.dt = v === "m" ? "m" : "r"; save(); return; }
    if (act === "play") { if ((D.t || 0) >= 3 || dayTot(st, d) < RB_AT) return; raceGame(raceCountry(d), res => { const st2 = SC.st(), R2 = JSON.parse(JSON.stringify(raceOf(st2, wk))), D2 = (R2.d = R2.d || {})[d] = R2.d[d] || {};
        D2.t = (D2.t || 0) + 1; if (res.pts > (D2.rb || 0)) D2.rb = res.pts; if (res.s > (D2.rs || 0)) D2.rs = res.s; SC.patch({ race: R2 }); }); return; }
    return; }
  if (a === "aucsave" && SC) { const st = SC.st(), cls = SC.cls(); if (!st || !cls || incKey(cls) !== "auction") return; const wk = weekKey(cls), out = {};
    document.querySelectorAll("[data-aucbid]").forEach(i => { const n = Math.max(0, Math.floor(Number(i.value) || 0)); if (n) out[i.dataset.aucbid] = n; });
    const bank = aucCoins(st, cls, SC.students ? SC.students() : [st]).bank, tot = bidSum(out);
    if (tot > bank) { SC.flash("You only have " + bank + " coins. Lower your bids (they add up to " + tot + ")."); return; }
    SC.patch({ aucBid: { wk, b: out, at: new Date().toISOString() } }).then(() => SC.flash(tot ? "\u{1F92B} Your secret bids are in! (" + tot + " coins)" : "Your bids are cleared.", true)); return; }
  if (a === "duel") { const g = document.getElementById("incGap"); if (g) { g.hidden = false; g.classList.remove("go"); void g.offsetWidth; g.classList.add("go"); } b.classList.add("go"); return; }
  if (a.startsWith("stamp:") && SC) { const st = SC.st(); if (!st) return; const d = azToday(), L = stamps(st.id, d); if (!L.includes(a.slice(6))) L.push(a.slice(6));
    try { localStorage.setItem(stampKey(st.id, d), JSON.stringify(L)); } catch (e) {}
    b.classList.add("got"); b.removeAttribute("data-incx"); const c = b.querySelector(".incclaim"); if (c) c.outerHTML = '<i class="incstamp">CLAIMED!</i>'; }
});
