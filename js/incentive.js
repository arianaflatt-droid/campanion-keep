/* ---------- 🏆 Weekly Incentive (Dec 7, Ms. Ariana) ----------
   One whole-class challenge a week with ONE winner. She picks which one runs (or turns it off) on the console:
     🏝️ Survivor            · everyone starts on the island Monday. A school day without 120 XP + rings = voted off
                               (once the day is over). One comeback: a 150 XP day (with rings) brings you back. Friday's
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
import { esc, weekKey } from "./game.js?v=20261207l";
import { azToday, azNow } from "./collect.js?v=20261207l";
import { addDays } from "./doors.js?v=20261207l";
import { dailyPool } from "./wheel.js?v=20261207l";

export const INC = {
  survivor: { ic: "\u{1F3DD}️", name: "Survivor", short: "Hit 120 XP + close your rings every day to stay on the island. Miss a day and you’re voted off (one comeback: a 150 XP day). Friday’s survivors spin for the prize!" },
  pb: { ic: "\u{1F4C8}", name: "Personal Best Champion", short: "Beat YOUR OWN usual week! Your XP this week compared to your average week. The biggest jump wins." },
  bounty: { ic: "\u{1F5FA}️", name: "Bounty Board", short: "3 new missions every day. Each one you finish earns bounty points. Most points by Friday wins!" },
  king: { ic: "\u{1F451}", name: "Dethrone the King", short: "The crown goes to whoever earns the most XP each day (with 120 + rings). Whoever holds the crown on Friday wins!" }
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
const weekXP = (st, wk) => [0, 1, 2, 3, 4, 5, 6].reduce((t, i) => t + dayTot(st, addDays(wk, i)), 0);
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
// last week's winner sits out (still plays, can't win) unless she turned that off
export const sitsOut = (st, cls, wk) => { const I = (cls && cls.inc) || {}; if (I.sitout === false) return false; const h = ((cls && cls.incHist) || {})[addDays(wk || weekKey(cls), -7)]; return !!(h && h.sid === st.id); };

/* ----- 🏝️ Survivor ----- */
function survivor(students, cls, wk, final) {
  const today = azToday(), days = weekDays(cls, wk).filter(d => d <= today), K = kids(students), goal = goalOf(cls);
  const full = {}; days.forEach(d => { full[d] = fullSet(students, cls, d); });
  return K.map(s => {
    let alive = true, back = false, outOn = "";
    days.forEach(d => {
      const ok = full[d].has(s.id), over = d < today || (final && d === today);   // at the reveal, today counts as over
      if (alive) { if (!ok && over) { alive = false; outOn = d; } }
      else if (!back && ok && dayTot(s, d) >= goal + 30) { alive = true; back = true; outOn = ""; }
    });
    const lasted = days.filter(d => full[d].has(s.id)).length;
    return { s, alive, back, outOn, score: (alive ? 100 : 0) + lasted, line: alive ? (back ? "back on the island! (comeback used)" : "still on the island") : "voted off " + new Date(outOn + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" }) };
  }).sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 📈 Personal Best ----- */
function personal(students, cls, wk) {
  const K = kids(students), base = s => { const w = [1, 2, 3].map(i => weekXP(s, addDays(wk, -7 * i))).filter(v => v > 0); return w.length ? w.reduce((a, b) => a + b, 0) / w.length : 0; };
  const med = (() => { const v = K.map(base).filter(x => x > 0).sort((a, b) => a - b); return v.length ? v[Math.floor(v.length / 2)] : 600; })();
  return K.map(s => { const b0 = base(s), b = Math.max(100, b0 || med), now = weekXP(s, wk), pct = Math.round(now / b * 100);
    return { s, score: pct, now, base: Math.round(b), line: now + " XP · " + pct + "% of your usual " + Math.round(b) + (b0 ? "" : " (class usual)") }; })
    .sort((a, b) => b.score - a.score || b.now - a.now);
}
/* ----- 🗺️ Bounty Board ----- */
export const bountyAllowed = cls => { const A = ((cls && cls.inc) || {}).bm; const L = BOUNTY.filter(b => !b.need || b.need(cls)); return Array.isArray(A) && A.length ? L.filter(b => A.includes(b.k)) : L.filter(b => b.star); };
export function bountyFor(cls, d) {
  const set = ((cls && cls.incBm) || {})[d]; const L = bountyAllowed(cls);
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
  const today = azToday(), days = weekDays(cls, wk).filter(d => d <= today), K = kids(students);
  const full = {}; days.forEach(d => { full[d] = fullSet(students, cls, d); });
  return K.map(s => { let pts = 0, todayDone = [];
    days.forEach(d => bountyFor(cls, d).forEach(b => { const ok = bountyDone(b, s, cls, d, full[d]); if (ok) pts += b.p; if (d === today) todayDone.push(ok); }));
    return { s, score: pts, today: todayDone, line: pts + " bounty point" + (pts === 1 ? "" : "s") }; }).sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
/* ----- 👑 Dethrone the King ----- */
function kingOf(students, cls, d) {
  const L = dailyPool(students, cls, d).map(r => ({ s: r.x, xp: r.xp })).sort((a, b) => b.xp - a.xp);
  if (!L.length) return null; const top = L.filter(r => r.xp === L[0].xp); return { list: top, xp: L[0].xp };
}
function king(students, cls, wk) {
  const today = azToday(), days = weekDays(cls, wk).filter(d => d <= today), K = kids(students), crowns = {};
  let holder = null;
  days.forEach(d => { const k = kingOf(students, cls, d); if (k) { k.list.forEach(r => { crowns[r.s.id] = (crowns[r.s.id] || 0) + 1; }); holder = k; } });
  const lastDay = days[days.length - 1], tk = lastDay ? kingOf(students, cls, lastDay) : null, crownIds = new Set(((tk || holder) || { list: [] }).list.map(r => r.s.id));
  return K.map(s => ({ s, crown: crownIds.has(s.id), score: (crownIds.has(s.id) ? 1000 : 0) + (crowns[s.id] || 0) * 10 + Math.min(9, Math.floor(dayTot(s, lastDay || today) / 100)), crowns: crowns[s.id] || 0,
    line: (crownIds.has(s.id) ? "\u{1F451} has the crown! " : "") + (crowns[s.id] ? crowns[s.id] + " crown day" + (crowns[s.id] === 1 ? "" : "s") : "no crown yet") + " · " + dayTot(s, lastDay || today) + " XP " + (lastDay === today ? "today" : "") }))
    .sort((a, b) => b.score - a.score || String(a.s.name).localeCompare(String(b.s.name)));
}
export function incBoard(students, cls, wk, final) {
  wk = wk || weekKey(cls); const k = incKey(cls, wk);
  const L = k === "survivor" ? survivor(students, cls, wk, final) : k === "pb" ? personal(students, cls, wk) : k === "bounty" ? bounty(students, cls, wk) : k === "king" ? king(students, cls, wk) : [];
  L.forEach(r => { r.out = sitsOut(r.s, cls, wk); }); return L;
}
// who can win right now: the top score among those not sitting out (Survivor: every survivor; a tie = all of them → a wheel spin)
export function incFinalists(students, cls, wk, final) {
  const k = incKey(cls, wk), L = incBoard(students, cls, wk, final).filter(r => !r.out); if (!L.length) return [];
  if (k === "survivor") { const alive = L.filter(r => r.alive); if (alive.length) return alive; }
  if (k === "king") { const c = L.filter(r => r.crown); if (c.length) return c; }
  const top = L[0].score; return L.filter(r => r.score === top);
}

/* ---------- 📺 the big screen (the projector's event frame + the reveal) ---------- */
/* 📜 Dec 7 (Ms. Ariana): the RULES, announced in Morning mode (and in the afternoon of a week whose morning didn't show them yet:
   cls.inc.ann = the week the rules were shown, saved by the console once per week) */
const RULES = {
  survivor: ["Everyone starts ON the island Monday morning.", "Every school day: hit <b>120 XP</b> and <b>close your rings</b> to stay on the island.", "Miss a day and you\u2019re <b>voted off</b> when the day is over.",
    "\u{1F504} <b>One comeback:</b> get voted off? A <b>150 XP</b> day (with your rings) brings you back. Only once!", "Friday: everyone still on the island goes on the wheel. ONE winner!"],
  pb: ["You\u2019re racing <b>yourself</b>, not your classmates!", "We compare your XP <b>this week</b> to <b>your usual week</b> (your average of the last 3 weeks).", "The biggest jump wins. 120% of your usual beats 105%, even with less XP!",
    "Every XP counts: weekends too.", "Friday: the student with the biggest jump is the ONE winner."],
  bounty: ["Every school day there are <b>3 new missions</b> on the Bounty Board.", "Each mission you finish earns <b>bounty points</b> (+1 to +4). The Keep checks them for you!", "Check your \u{1F4CB} Checklist page to see today\u2019s missions and your points.",
    "Missions change every day, so come back each morning.", "Friday: the most bounty points wins. A tie goes to the wheel!"],
  king: ["Every day, the student with the <b>most XP</b> (who also hit <b>120 + rings</b>) takes the \u{1F451} crown.", "The crown can change hands EVERY day. Knock the King off the throne!", "Your XP resets each day, so anyone can take it tomorrow.",
    "Whoever has the crown at the end of Friday wins.", "A tie for the crown goes to the wheel!"]
};
// was this week's rules announcement already done? (ann = { wk, d, m }) Stays put for the rest of the screen it was shown on, so the
// step doesn't flip to the check-in the moment it's saved. Morning: done on an EARLIER day. Afternoon: done in this morning's mode or earlier.
export const incAnn = cls => { const a = ((cls && cls.inc) || {}).ann; return a && typeof a === "object" && a.wk === weekKey(cls) ? a : null; };
export const incRulesShown = (cls, mode) => { const a = incAnn(cls); if (!a) return false; return a.d < azToday() || (mode === "pm" && a.m === "am"); };
export function incRules(cls) {
  const k = incKey(cls), I = INC[k]; if (!I) return "";
  return '<div class="incrules"><b class="incrt">\u{1F4DC} HOW TO WIN</b><ol>' + (RULES[k] || []).map(r => "<li>" + r + "</li>").join("") + "</ol>" +
    '<div class="incprize">\u{1F381} <b>The prize:</b> 2,000 XP, a $20 gift card, or a prize up to $20, the winner picks!' + (((cls.inc || {}).sitout === false) ? "" : ' <small>(Last week\u2019s winner plays for fun this week.)</small>') + "</div></div>";
}
export function incScreen(cls, students, view) {
  const k = incKey(cls), I = INC[k]; if (!I) return '<div class="mxscreen incscreen"><h1>No Weekly Incentive this week</h1></div>';
  const L = incBoard(students, cls), today = azToday();
  if (view === "rules") return '<div class="mxscreen incscreen inc-' + k + ' rules"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div><div class="inchead"><span class="mxwtag">\u{1F3C6} NEW THIS WEEK · ONE WINNER</span><span class="inctitle"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><h1>' + I.ic + " " + esc(I.name) + "</h1></span></div>" + incRules(cls) +
    (k === "bounty" ? '<div class="incbounty"><b>\u{1F5FA}\uFE0F Today\u2019s bounties</b>' + bountyFor(cls, today).map(b => "<span>" + esc(b.t) + " <i>+" + b.p + "</i></span>").join("") + "</div>" : "") + "</div>";
  let mid = "";
  if (k === "bounty") mid += '<div class="incbounty"><b>\u{1F5FA}️ Today’s bounties</b>' + bountyFor(cls, today).map(b => "<span>" + esc(b.t) + " <i>+" + b.p + "</i></span>").join("") + "</div>";
  if (k === "survivor") { const a = L.filter(r => r.alive).length; mid += '<div class="incbig">\u{1F3DD}️ <b>' + a + "</b> still on the island · " + (L.length - a) + " voted off</div>"; }
  if (k === "king") { const c = L.filter(r => r.crown); mid += '<div class="incbig">\u{1F451} ' + (c.length ? "The crown: <b>" + c.map(r => esc(r.s.name)).join(" & ") + "</b>" : "Nobody has the crown yet today!") + "</div>"; }
  const out = '<div class="mxscreen incscreen inc-' + k + (view === "both" ? " both" : "") + '"><div class="incbg" style="background-image:url(assets/incentive/' + k + '-bg.webp)"></div><div class="inchead"><span class="mxwtag">\u{1F3C6} THIS WEEK’S INCENTIVE · ONE WINNER</span><span class="inctitle"><img src="assets/incentive/' + k + '-title.webp" alt="" onerror="this.parentNode.classList.add(\'noimg\');this.remove()"><h1>' + I.ic + " " + esc(I.name) + "</h1></span><p>" + esc(I.short) + "</p></div>" + (view === "both" ? '<div class="inccols">' + incRules(cls) + '<div class="incright">' : "") + mid +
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
  const I = INC[W.k] || { ic: "\u{1F3C6}", name: "Weekly Incentive" }, pool = (W.pool || []).slice(0, 30), me = o.me && o.me === W.sid;
  rRoot.innerHTML = '<div class="incrv"><div class="incrvbox"><span class="mxwtag">' + I.ic + " " + esc(I.name).toUpperCase() + '</span><h2>This week’s winner is…</h2>' +
    (pool.length > 1 ? (() => { const L = pool.concat(pool).concat([W.name]); return '<div class="incspin" style="--n:' + (L.length - 1) + '">' + L.map(n => "<span>" + esc(n) + "</span>").join("") + "</div>"; })() : "") +
    '<img class="inctrophy" src="assets/incentive/trophy.webp" alt="" onerror="this.remove()"><div class="incname" style="animation-delay:' + (pool.length > 1 ? 4.2 : 1.2) + 's">\u{1F3C6} ' + esc(W.name) + "!</div>" +
    (me ? '<p class="incme" style="animation-delay:' + (pool.length > 1 ? 5 : 2) + 's">That’s YOU! Pick your prize on your page \u{1F381}</p>' : "") +
    (o.teacher ? "" : '<button class="btn" data-incrv="close" style="animation-delay:6s">\u{1F389} Yay!</button>') + "</div></div>";
  rRoot.onclick = e => { if (e.target.closest("[data-incrv]")) { if (o.closed) o.closed[W.id] = 1; rRoot.remove(); rRoot = null; } };
}

/* ---------- 🧑‍🎓 the student's card + the winner's prize pick ---------- */
export function incCard(st, cls, students) {
  if (!st || !cls) return "";
  const W = cls.incWin, mine = W && W.sid === st.id && !(st.incPick && st.incPick.id === W.id);
  let h = "";
  if (mine) h += '<div class="card inccard incwin"><div class="card-head"><h2>\u{1F3C6} You won ' + esc((INC[W.k] || {}).name || "the Weekly Incentive") + "!</h2></div>" +
    '<p class="small" style="margin:0 0 8px;">Pick your prize:</p><div class="incpicks">' +
    '<button class="btn gold" data-incp="xp">⭐ 2,000 XP</button><button class="btn" data-incp="gift">\u{1F4B3} A gift card ($20)</button><button class="btn" data-incp="other">\u{1F381} Something else (up to $20)</button></div>' +
    '<div class="incpform" id="incPForm" hidden><input id="incPName" maxlength="40" placeholder="Which gift card? (like Target or Roblox)"><input id="incPLink" type="url" maxlength="500" placeholder="\u{1F517} Paste the link to your prize" hidden>' +
    '<button class="btn gold small" data-incp="send">\u{1F4E8} Send to Ms. Ariana</button></div></div>';
  if (!incOn(cls)) return h;
  const k = incKey(cls), I = INC[k], L = incBoard(students, cls), i = L.findIndex(r => r.s.id === st.id), r = L[i];
  if (!r) return h;
  let line = r.line;
  if (k === "bounty") line = '<span class="incbt">' + bountyFor(cls, azToday()).map((b, j) => '<span class="' + (r.today[j] ? "ok" : "") + '">' + (r.today[j] ? "✅ " : "⬜ ") + esc(b.t) + " (+" + b.p + ")</span>").join("") + "</span>" + r.line;
  return h + '<div class="card inccard inc-' + k + '"><div class="card-head"><h2><img class="incic" src="assets/incentive/' + k + '-icon.webp" alt="" onerror="this.remove()"><span class="ince">' + I.ic + " </span>" + esc(I.name) + '</h2><span class="fact">#' + (i + 1) + " of " + L.length + "</span></div>" +
    '<p class="small" style="margin:0 0 6px;">' + esc(I.short) + "</p><p style=\"margin:0;\"><b>You:</b> " + (k === "bounty" ? line : esc(line)) + "</p>" +
    (r.out ? '<p class="small muted" style="margin:6px 0 0;">You won last week, so this week you’re playing for fun (you can’t win this one).</p>' : "") + "</div>";
}
if (typeof document !== "undefined") document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-incp]"); if (!b || !SC) return;
  const a = b.dataset.incp, f = document.getElementById("incPForm"), nm = document.getElementById("incPName"), ln = document.getElementById("incPLink");
  if (a === "gift" || a === "other") { SC.kind = a; f.hidden = false; nm.placeholder = a === "gift" ? "Which gift card? (like Target or Roblox)" : "What is it? (a few words)"; ln.hidden = a !== "other"; nm.focus(); return; }
  const st = SC.st(), cls = SC.cls(), W = cls && cls.incWin; if (!st || !W || W.sid !== st.id) return;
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
  const wk = weekKey(cls), k = incKey(cls), I = cls.inc || {}, W = cls.incWin && cls.incWin.wk === wk ? cls.incWin : null;
  const btn = (a, l, c) => '<button class="btn small ' + (c || "") + '" data-inc="' + a + '">' + l + "</button>";
  let h = '<div class="card inccardc" id="incCard"><div class="card-head"><h2>\u{1F3C6} Weekly Incentive</h2><span class="fact">' + (INC[k] ? INC[k].ic + " " + esc(INC[k].name) + " this week" : "off this week") + "</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">One whole-class challenge a week, ONE winner. The winner picks 2,000 XP (you send it; it isn’t added to the Keep), a $20 gift card, or another prize up to $20. Their pick lands on your Prize winners list.</p>' +
    '<div class="row" style="gap:6px;flex-wrap:wrap;">' + Object.entries(INC).map(([x, v]) => btn("k:" + x, v.ic + " " + esc(v.name), k === x ? "gold" : "ghost")).join("") + btn("k:", "Off", k ? "ghost" : "gold") + "</div>";
  // plan the next 3 weeks
  h += '<p class="small" style="margin:10px 0 4px;"><b>\u{1F5D3}️ Next weeks</b></p><div class="incplan">' + [1, 2, 3].map(n => { const w = addDays(wk, 7 * n), v = incKey(cls, w);
    return '<label class="small">Week of ' + new Date(w + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ' <select data-incplan="' + w + '"><option value="">Off</option>' + Object.entries(INC).map(([x, o]) => '<option value="' + x + '"' + (v === x ? " selected" : "") + ">" + esc(o.name) + "</option>").join("") + "</select></label>"; }).join("") + "</div>";
  h += '<label class="small" style="display:block;margin-top:8px;"><input type="checkbox" data-inc="sitout"' + (I.sitout === false ? "" : " checked") + "> Last week’s winner sits out (still plays, can’t win)</label>";
  if (INC[k]) {
    const L = incBoard(students, cls), F = incFinalists(students, cls);
    if (k === "bounty") { const today = bountyFor(cls, azToday()).map(b => b.k), A = bountyAllowed(cls).map(b => b.k), set = ((cls.inc || {}).bm) || [];
      h += '<p class="small" style="margin:10px 0 4px;"><b>\u{1F5FA}️ Today’s 3 bounties</b> ' + btn("reroll", "\u{1F3B2} Pick 3 at random", "ghost") + "</p><ul class=\"small\" style=\"margin:0;\">" + bountyFor(cls, azToday()).map(b => "<li>" + esc(b.t) + " (+" + b.p + ")</li>").join("") + "</ul>" +
        '<details class="incbm"><summary><b>\u{1F4CB} Mission list</b> <span class="muted small">(tick the ones the board can pick from · ' + (set.length ? set.length + " ticked" : "★ starters") + " · ＋ today puts one in today’s 3)</span></summary>" +
        [...new Set(BOUNTY.map(b => b.g))].map(g => '<div class="incbmg"><b>' + esc(g) + "</b>" + BOUNTY.filter(b => b.g === g).map(b => { const off = b.need && !b.need(cls);
          return '<div class="incbmr' + (off ? " off" : "") + '"><label><input type="checkbox" data-incbm="' + b.k + '"' + (A.includes(b.k) ? " checked" : "") + (off ? " disabled" : "") + "> " + esc(b.t) + ' <span class="muted">+' + b.p + (b.star ? " ★" : "") + (off ? " · not on right now" : "") + "</span></label>" +
            (A.includes(b.k) ? '<button class="linkbtn" data-inc="today:' + b.k + '">' + (today.includes(b.k) ? "✅ today" : "＋ today") + "</button>" : "") + "</div>"; }).join("") + "</div>").join("") + "</details>"; }
    h += '<p class="small" style="margin:10px 0 4px;"><b>Standings</b> <span class="muted">(updates by itself from the XP the Keep already has)</span></p><ol class="incboardc">' +
      L.map(r => '<li class="' + (r.alive === false ? "off" : "") + (r.out ? " sit" : "") + '"><b>' + esc(r.s.name) + "</b> <span>" + esc(r.line) + (r.out ? " · sits out" : "") + "</span></li>").join("") + "</ol>" +
      '<p class="small" style="margin:8px 0 4px;">' + (F.length > 1 ? "\u{1F3A1} <b>" + F.length + " in the running</b>: the reveal spins between them." : F.length ? "\u{1F3C6} Winning right now: <b>" + esc(F[0].s.name) + "</b>" : "Nobody can win yet.") + "</p>";
  }
  h += '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px;">' + (INC[k] && !W ? btn("reveal", "\u{1F389} Reveal this week’s winner on every screen", "gold") : "") +
    (W ? "<span class=\"small\">\u{1F3C6} Winner: <b>" + esc(W.name) + "</b>" + (W.open ? " · \u{1F4FA} on every screen" : "") + "</span>" + (W.open ? btn("close", "✖ Close it on every screen") : "") + btn("undo", "↩ Undo the reveal", "ghost") : "") + "</div>";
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
    if (a === "reveal") { const F = incFinalists(students, cls, wk, true); if (!F.length) return TC.flash("Nobody can win yet this week.");
      if (!confirm("Reveal this week’s winner on every screen now?")) return;
      const w = F[Math.floor(Math.random() * F.length)], k = incKey(cls), id = "inc" + Date.now().toString(36);
      return TC.save({ incWin: { id, wk, k, sid: w.s.id, name: w.s.name || "?", pool: F.map(r => r.s.name || "?"), at: new Date().toISOString(), open: true }, ["incHist." + wk]: { k, sid: w.s.id, name: w.s.name || "?" } }, "\u{1F389} " + (w.s.name || "") + " won! It’s on every screen."); }
    if (a === "close") return TC.save({ "incWin.open": false });
    if (a === "undo") { if (!confirm("Undo this week’s reveal? (If the winner already picked a prize, it stays on your Prize winners list.)")) return; return TC.save({ incWin: null, ["incHist." + wk]: null }); }
  });
  document.addEventListener("change", ev => {
    const el = ev.target; if (!TC || !el || !el.dataset) return;
    if (el.dataset.inc === "sitout") return TC.save({ "inc.sitout": !!el.checked });
    if (el.dataset.incbm) { const cls = TC.cls(), cur = bountyAllowed(cls).map(b => b.k); const L = el.checked ? [...new Set(cur.concat([el.dataset.incbm]))] : cur.filter(k => k !== el.dataset.incbm); return TC.save({ "inc.bm": L }); }
    if (el.dataset.incplan) return TC.save({ ["inc.plan." + el.dataset.incplan]: el.value || "" });
  });
}
