/* ---------- 🔥 Streak Pass (Dec 18, Ms. Ariana) — replaces the monthly Season Pass ----------
   Sits at the TOP of the Checklist. Two tracks:
     🔥 Daily  = 120 XP school days in a row (weekends, days off for everyone and excused days never break it)
     📅 Weekly = 600 XP weeks in a row (ultra.js weekRun: less in a week with days off; this week counts once reached)
   Milestones get bigger. The FIRST time ever a student reaches a milestone it pays the full reward (Sparks, Comfort Points,
   eggs, Stardust, pearls, Auction coins). Reaching it again in a later streak pays Sparks only (her rule).
   🏆 Beat your best: every day past their best-ever streak = a NEW RECORD bonus.
   🧊 Streak Freeze (her rule): earned for every 600 XP week AND every 5 days in a row at 120. Hold up to 2. A freeze is used by
   itself on a missed school day, so the daily streak keeps going. Worked out from xpHist (nothing saved), from FREEZE_FROM on.
   Saved on the student: spass = { d: { s: run start, got: [milestones] }, w: { s, got }, dEver: [], wEver: [], rd: record day paid, rw }. */
import { esc, goalXP, weekKey, SIDE_RESOLVE } from "./game.js?v=20261218k";
import { azToday } from "./collect.js?v=20261218a";
import { addDays, mondayOf, histWeekTotal, wkShare } from "./doors.js?v=20261218k";
import { weekRun, WEEK_XP } from "./ultra.js?v=20261218k";
import { kdOf } from "./kingdom.js?v=20261218k";

/* 🗓️ Dec 18 (Ms. Ariana): streaks start FRESH on Monday, January 4. Before then students don't see the Streak Pass (or the
   Limitless tab), and nothing before Jan 4 counts toward a streak, a freeze, a best or a flame color.
   The demo pages and her ?preview=1 view show it early (counting from Dec 1) so she can look. */
export const SP_START = "2027-01-04";
export const spEarly = () => { try { return /demo\.html$/.test(location.pathname) || new URLSearchParams(location.search).get("preview") === "1"; } catch (e) { return false; } };
export const spLive = () => spEarly() || azToday() >= SP_START;
const spFrom = () => spEarly() && azToday() < SP_START ? "2026-12-01" : SP_START;
const fromStart = st => { const h = (st && st.xpHist) || {}, f = spFrom(), out = {}; Object.keys(h).forEach(d => { if (d >= f) out[d] = h[d]; }); return Object.assign({}, st, { xpHist: out }); };
export const FREEZE_MAX = 2, FREEZE_EVERY = 5;
const FREEZE_FROM_FN = () => spFrom();
export const D_MS = [1, 2, 3, 5, 7, 10, 15, 20, 25, 30, 40, 50, 60, 75, 90, 100];
export const W_MS = [1, 2, 3, 4, 6, 8, 10, 12, 15, 20];
const dNext = n => n < 100 ? D_MS.find(x => x > n) : (Math.floor(n / 25) + 1) * 25;
const wNext = n => n < 20 ? W_MS.find(x => x > n) : (Math.floor(n / 5) + 1) * 5;
const dList = upTo => { const out = D_MS.filter(x => x <= upTo); for (let x = 125; x <= upTo; x += 25) out.push(x); return out; };
const wList = upTo => { const out = W_MS.filter(x => x <= upTo); for (let x = 25; x <= upTo; x += 5) out.push(x); return out; };
// first-time rewards: s Sparks, cp Comfort Points, egg (normal), rare (Rare-or-better egg), leg (Legendary egg), dust Stardust, pearl, coin (Auction coins)
const D_REW = { 1: { s: 30 }, 2: { cp: 20 }, 3: { s: 50, egg: 1 }, 5: { dust: 30, cp: 20 }, 7: { pearl: 15, cp: 30 }, 10: { rare: 1 }, 15: { s: 100, coin: 20 }, 20: { dust: 50, pearl: 25 },
  25: { rare: 1, cp: 50 }, 30: { leg: 1 }, 40: { s: 150, coin: 30 }, 50: { leg: 1, dust: 100 }, 60: { pearl: 50, cp: 100 }, 75: { leg: 1 }, 90: { s: 200, coin: 50 }, 100: { leg: 1, pearl: 100 } };
const W_REW = { 1: { s: 50 }, 2: { egg: 1, cp: 30 }, 3: { coin: 20, dust: 30 }, 4: { rare: 1 }, 6: { pearl: 25, s: 100 }, 8: { leg: 1 }, 10: { coin: 50, dust: 50 }, 12: { rare: 1, cp: 100 }, 15: { leg: 1 }, 20: { leg: 1, pearl: 100 } };
export const rewardOf = (k, n, first) => !first ? { s: k === "d" ? Math.min(100, 10 + n * 3) : Math.min(150, 25 + n * 10) } : (k === "d" ? D_REW[n] : W_REW[n]) || { leg: 1 };
const REC_D = { s: 15, cp: 5 }, REC_W = { s: 40, cp: 10 };   // each new record day / week
const LABEL = { s: n => n + " Sparks", cp: n => n + " Comfort Points", egg: n => (n > 1 ? n + " eggs" : "an egg"), rare: () => "a Rare+ egg", leg: () => "a Legendary egg", dust: n => n + " Stardust", pearl: n => n + " pearls", coin: n => n + " Auction coins" };
const ICON = { s: "\u2728", cp: "\u{1F6CB}\uFE0F", egg: "\u{1F95A}", rare: "\u{1F48E}", leg: "\u{1F31F}", dust: "\u2B50", pearl: "\u{1FAE7}", coin: "\u{1FA99}" };
const PIC = { egg: "assets/egg-common.webp", rare: "assets/egg-rare.webp", leg: "assets/egg-legendary.webp", dust: "assets/planet/stardust.webp", pearl: "assets/kingdom/pearl.webp", s: "assets/ui/ck/lv-star.webp" };
export const rewardText = r => Object.keys(r).map(k => LABEL[k](r[k])).join(" + ");
const rewardPic = r => { const k = ["leg", "rare", "egg", "pearl", "dust", "s"].find(x => r[x]); return k && PIC[k] ? '<img src="' + PIC[k] + '" alt="">' : (ICON[Object.keys(r)[0]] || "\u{1F381}"); };

const wd = iso => { const [y, m, d] = String(iso).split("-").map(Number); return new Date(y, m - 1, d).getDay(); };
const weekGoalOn = (st, cls, mon) => { const off = (cls && cls.offDays) || {}; let days = 0; for (let i = 0; i < 5; i++) if (!off[addDays(mon, i)]) days++; return Math.round(WEEK_XP * days / 5 * wkShare(st, cls)); };
/* The daily streak with catch-up and freezes:
   { cur, start, best, prevBest, freezes, used: [frozen dates], repaired: [caught-up dates], pending: { date, short, need, have } | null, doneToday, byDay }
   🩹 Dec 18 (Ms. Ariana): Catch-up. A missed school day is saved if the NEXT school day earns 120 + what they were short
   (80 yesterday = 40 short → 160 today). The saved day counts toward the streak. Catch-up comes first: a freeze is only used
   if they don't make it. While that next day is still today, the streak waits (pending). */
const isSchool = (iso, off) => { const w = wd(iso); return w > 0 && w < 6 && !off[iso]; };
const nextSchool = (iso, off) => { let d = iso; for (let k = 0; k < 30; k++) { d = addDays(d, 1); if (isSchool(d, off)) return d; } return d; };
export function dailyRun(st, cls) {
  const FREEZE_FROM = FREEZE_FROM_FN(); st = fromStart(st);
  const goal = goalXP(cls), h = (st && st.xpHist) || {}, off = (cls && cls.offDays) || {}, today = azToday();
  const val = x => Math.max(Number(x && x.d) || 0, Number(x && x.l) || 0, Number(x && x.mo) || 0, x && (x.h || x.lh) ? goal : 0);
  let run = 0, start = null, best = 0, prevBest = 0, fz = 0, used = [], repaired = [], pending = null, doneToday = false, lastMon = null; const byDay = {};
  const earnWeek = mon => { if (mon >= mondayOf(FREEZE_FROM) && histWeekTotal(st, mon) >= weekGoalOn(st, cls, mon) && weekGoalOn(st, cls, mon) > 0) fz = Math.min(FREEZE_MAX, fz + 1); };
  const keep = date => { if (!run) start = date; run++; byDay[date] = run; best = Math.max(best, run); if (date >= FREEZE_FROM && run % FREEZE_EVERY === 0) fz = Math.min(FREEZE_MAX, fz + 1); };
  const days = Object.keys(h).sort().filter(d => isSchool(d, off) && d <= today);
  days.forEach((date, i) => {
    const mon = mondayOf(date); if (lastMon && mon !== lastMon) earnWeek(lastMon); lastMon = mon;
    const x = h[date] || {}, v = val(x);
    if (v >= goal) { keep(date); if (date === today) doneToday = true; return; }
    if (x.e || date === today) return;   // excused days don't break it; today isn't over yet
    if (!run) { prevBest = Math.max(prevBest, run); return; }   // nothing to save
    const short = goal - v, nd = days[i + 1], ns = nextSchool(date, off);
    const v2 = nd ? val(h[nd] || {}) : 0;
    if (nd && v2 >= goal + short) { keep(date); repaired.push(date); return; }   // 🩹 caught up the next school day
    if ((nd === today || (!nd && ns >= today))) { pending = { date, short, need: goal + short, have: nd === today ? v2 : 0 }; return; }   // still time today
    if (date >= FREEZE_FROM && fz > 0) { fz--; used.push(date); return; }   // 🧊 a freeze saves it
    prevBest = Math.max(prevBest, run); run = 0; start = null;
  });
  if (lastMon && lastMon === weekKey(cls)) earnWeek(lastMon);   // this week's 600 counts as soon as it's reached
  return { cur: run, start, best: Math.max(best, run), prevBest, freezes: fz, used, repaired, pending, doneToday, byDay };
}
const spOf = st => (st && st.spass) || {};
// milestones ready to claim on each track (this run), plus a new record
export function spassState(st, cls) {
  const D = dailyRun(st, cls), W = weekRun(fromStart(st), cls), sp = spOf(st);
  const dGot = sp.d && sp.d.s === D.start ? sp.d.got || [] : [], wGot = sp.w && sp.w.s === W.start ? sp.w.got || [] : [];
  const dReady = D.start ? dList(D.cur).filter(n => !dGot.includes(n)) : [], wReady = W.start ? wList(W.cur).filter(n => !wGot.includes(n)) : [];
  const recFrom = Math.max(D.prevBest, Number(sp.rd) || 0), rec = D.cur > recFrom && D.prevBest > 0 ? Math.min(20, D.cur - recFrom) : 0;   // at most 20 record days per claim
  return { D, W, dGot, wGot, dReady, wReady, rec, recFrom, dEver: sp.dEver || [], wEver: sp.wEver || [] };
}
export const spassReady = (st, cls) => { if (!spLive()) return 0; try { const S = spassState(st, cls); return S.dReady.length + S.wReady.length + (S.rec ? 1 : 0); } catch (e) { return 0; } };

/* ---------- 🔥 My flame (Dec 18, Ms. Ariana): students name their flame and pick its color ----------
   Colors unlock with their BEST daily streak ever (so a broken streak never takes a color away).
   Saved on the student: flame = { n: name (14 letters max), c: color key, at }. Ms. Ariana sees every name on the console
   (Students tab) and can clear one. Only shows on the student's own Streak Pass card. */
export const FLAMES = [
  ["orange", "Classic Orange", 0, "none", "#FF9A3C", "#E8452C"],
  ["gold", "Sunny Gold", 0, "hue-rotate(18deg) saturate(1.3) brightness(1.12)", "#FFD23C", "#F0A020"],
  ["red", "Ruby Red", 0, "hue-rotate(-22deg) saturate(1.6)", "#FF5A5A", "#C21B3A"],
  ["pink", "Bubblegum Pink", 3, "hue-rotate(-55deg) saturate(1.3) brightness(1.1)", "#FF8AC8", "#E0408E"],
  ["green", "Emerald Green", 5, "hue-rotate(85deg) saturate(1.4)", "#5ED68A", "#1F9E5A"],
  ["blue", "Ocean Blue", 10, "hue-rotate(185deg) saturate(1.5)", "#5AB8FF", "#2A5FD9"],
  ["purple", "Royal Purple", 15, "hue-rotate(245deg) saturate(1.4)", "#B98AFF", "#6A35C8"],
  ["ice", "Icy White", 25, "hue-rotate(180deg) saturate(.35) brightness(1.55)", "#BFEFFF", "#5FA8D8"],
  ["rainbow", "Rainbow", 40, "rainbow", "#FF6A6A", "#6A8AFF"],
  ["galaxy", "Galaxy", 60, "hue-rotate(250deg) saturate(1.8) brightness(.95)", "#3A2A7A", "#120A3A"]
];
const BAD = /(fuck|shit|bitch|dick|cock|puss|cunt|damn|hell\b|crap|sex|porn|nigg|fag|slut|whore|ass\b|asshole|boob|penis|vagina|kill|die\b|stupid|idiot|dumb|hate|poop|butt)/i;
export const flameOf = st => { const f = (st && st.flame) || {}; const c = FLAMES.find(x => x[0] === f.c) || FLAMES[0]; return { n: String(f.n || "").slice(0, 14), c }; };
export const flameOk = (c, best) => best >= c[2];
const flameStyle = c => (c[3] === "rainbow" ? "" : c[3] === "none" ? "" : "filter:" + c[3] + ";");
let flEdit = false, flPick = null;
const flameEditor = (st, best) => { const F = flameOf(st), cur = flPick || F.c[0];
  return '<div class="spfled"><b>\u{1F525} Name your flame and pick its color</b>' +
    '<input id="spFlName" type="text" maxlength="14" placeholder="Name your flame (like Sparky)" value="' + esc(F.n) + '">' +
    '<div class="spswatches">' + FLAMES.map(c => { const ok = flameOk(c, best);
      return '<button class="spsw' + (c[0] === cur ? " on" : "") + (ok ? "" : " locked") + '" data-sp="flc" data-c="' + c[0] + '"' + (ok ? "" : " disabled") + ' style="--f1:' + c[4] + ";--f2:" + c[5] + '" title="' + esc(c[1]) + (ok ? "" : " (unlocks at a " + c[2] + "-day streak)") + '">' +
        '<span class="spswf' + (c[3] === "rainbow" ? " rainbow" : "") + '" style="' + flameStyle(c) + '">' + (ok ? '<img src="assets/streak/sp-flame.webp" alt="">' : "\u{1F512}") + "</span><small>" + esc(c[1]) + (ok ? "" : "<br>Day " + c[2]) + "</small></button>"; }).join("") + "</div>" +
    '<div class="row" style="gap:8px;justify-content:center;"><button class="btn gold small" data-sp="flsave">Save my flame</button><button class="btn ghost small" data-sp="flcancel">Cancel</button></div>' +
    '<small class="muted">New colors unlock as your best streak grows. Your best so far: ' + best + " day" + (best === 1 ? "" : "s") + ".</small></div>"; };

/* 🔥 Dec 18 (Ms. Ariana): the flaming bar IS the Checklist's "earn 120 XP today" bar. Today's XP toward the goal
   (120 + what they missed on a Streak Pass catch-up day), with their own named, colored flame riding the front.
   Hotter fire at 5+ days, blue-hot at 10+; it pulses when today's goal is reached. */
export function fireBar(st, cls, xpNow, card) {
  const goal = goalXP(cls), live = spLive(), D = live ? dailyRun(st, cls) : { cur: 0, best: 0, pending: null };
  const need = D.pending ? D.pending.need : goal, pct = Math.min(100, xpNow / need * 100), lit = xpNow >= need, heat = D.cur >= 10 ? " hot2" : D.cur >= 5 ? " hot1" : "";
  const F0 = flameOf(st), c0 = flameOk(F0.c, Math.max(D.best || 0, D.cur || 0)) ? F0.c : FLAMES[0], SA = "assets/streak/";
  return '<div class="spfire' + heat + (lit ? " lit" : "") + '"><div class="spftrack"><span class="spffill" style="width:' + Math.max(4, pct).toFixed(1) + '%"></span>' +
    '<img class="spfrider' + (c0[3] === "rainbow" ? " rainbow" : "") + '" src="' + SA + (D.cur >= 10 ? "sp-flame-big" : "sp-flame") + '.webp" alt="" style="left:' + Math.max(4, pct).toFixed(1) + "%;" + flameStyle(c0) + '"></div>' +
    '<span class="spflab">' + (card && D.cur > 0 && !lit ? '<img class="spfwarn" src="' + SA + 'sp-warn.webp" alt="">' + (D.pending ? "Save your " + D.cur + "-day streak! " : "Your " + D.cur + "-day streak is on the line! ") : "") + (lit ? "\u{1F525} " + (D.pending ? "Caught up! Streak saved! " : live ? "Streak kept today!" + (card ? " Day " + D.cur + "." : "") + " " : "You did it! ") + xpNow.toLocaleString() + " XP"
      : xpNow.toLocaleString() + " / " + need + " XP today" + (D.pending ? " (catch-up day)" : "") + " \u00b7 " + (need - xpNow) + " to go") + "</span>" +
    (card && !lit && D.cur > 0 ? '<small class="spfnote">' + (D.pending ? "You were " + D.pending.short + " XP short on " + new Date(D.pending.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long" }) + ", so today's goal is " + need + " XP." : "") + (D.freezes ? " If you miss, a \u{1F9CA} freeze will save it." : "") + "</small>" : "") + "</div>";
}

/* 🔥 the little streak chip at the top of the Checklist's "Today" card; it opens the Streak Pass tab */
export function streakChip(st, cls) {
  if (!spLive()) return '<span class="spchip soon"><img src="assets/streak/sp-flame.webp" alt="">Streak Pass starts Monday, January 4!</span>';
  const D = dailyRun(st, cls), F = flameOf(st), c = flameOk(F.c, Math.max(D.best || 0, D.cur || 0)) ? F.c : FLAMES[0], n = spassReady(st, cls);
  return '<button class="spchip" data-tab="spass"><img class="' + (c[3] === "rainbow" ? "rainbow" : "") + '" src="assets/streak/' + (D.cur >= 10 ? "sp-flame-big" : "sp-flame") + '.webp" alt="" style="' + flameStyle(c) + '">' +
    "<b>" + D.cur + "</b>-day streak" + (F.n ? " \u00b7 " + esc(F.n) : "") + ' <span class="spchipgo">Streak Pass \u203A</span>' + (n ? ' <span class="tbadge">' + n + "</span>" : "") + "</button>";
}

/* ---------- the Streak Pass tab (Dec 18: its own tab next to the Checklist) ---------- */
let pop = null;
export function spassCard(st, cls) {
  if (!spLive()) return "";
  const S = spassState(st, cls), goal = goalXP(cls), D = S.D, W = S.W;
  const xpNow = (() => { const x = ((st && st.xpHist) || {})[azToday()] || {}; return Math.max(Number(x.d) || 0, Number(x.l) || 0, Number(x.mo) || 0); })();
  const w0 = wd(azToday()), school = w0 > 0 && w0 < 6 && !((cls && cls.offDays) || {})[azToday()];
  const dN = dNext(D.cur), wN = wNext(W.cur);
  const node = (k, n, got, ready, ever) => { const r = rewardOf(k, n, !ever.includes(n));
    return '<div class="spnode' + (got ? " got" : ready ? " ready" : "") + '" title="' + esc(rewardText(r)) + '"><span class="spnn">' + n + "</span>" + (got ? "\u2705" : rewardPic(r)) + "</div>"; };
  const track = (k, cur, next, got, readyL, ever, list) => { const show = list(Math.max(next, cur) + (k === "d" ? 30 : 6)).filter(n => n >= Math.max(1, cur - (k === "d" ? 8 : 3))).slice(0, 7);
    return '<div class="sptrack">' + show.map(n => node(k, n, got.includes(n) || (n <= cur && !readyL.includes(n)), readyL.includes(n), ever)).join("") + "</div>"; };
  const SA = "assets/streak/";
  let h = '<div class="card spass spart"><div class="sphero" style="background-image:url(' + SA + 'sp-bg.webp)"><div class="sptitle" style="background-image:url(' + SA + 'sp-title.webp)"><b>Streak Pass</b></div>' +
    '<div class="spfz" title="Streak Freezes: ' + D.freezes + " / " + FREEZE_MAX + '">' + Array.from({ length: FREEZE_MAX }, (_, i) => '<img src="' + SA + (i < D.freezes ? "sp-freeze" : "sp-freeze-empty") + '.webp" alt="">').join("") +
    "<small>" + D.freezes + " / " + FREEZE_MAX + " Streak Freeze" + (D.freezes === 1 ? "" : "s") + "</small></div></div>";
  if (pop) h += '<div class="sppop"><b>' + pop.title + "</b><small>" + esc(pop.sub) + '</small><button class="btn small" data-sp="ok">Yay!</button></div>';
  // 🔥 Dec 18 (Ms. Ariana): the flaming bar replaces the "streak on the line" / "save your streak" / "kept" boxes
  if (school) h += fireBar(st, cls, xpNow, true);
  // 🔥 the flaming bar moved to the Checklist's 120 XP bar (fireBar below, Ms. Ariana Dec 18)
  // daily
  const best = Math.max(D.best || 0, D.cur || 0), FL = flameOf(st), fc = flameOk(FL.c, best) ? FL.c : FLAMES[0];
  if (flEdit) h += flameEditor(st, best);
  h += '<div class="sprow"><div class="spflame" style="--f1:' + fc[4] + ";--f2:" + fc[5] + '"><img class="spflimg' + (D.cur >= 10 ? " big" : "") + (fc[3] === "rainbow" ? " rainbow" : "") + '" src="' + SA + (D.cur >= 10 ? "sp-flame-big" : "sp-flame") + '.webp" alt="" style="' + flameStyle(fc) + '"><span class="spbig">' + D.cur + "</span>" +
    (FL.n ? '<b class="spflname">' + esc(FL.n) + "</b>" : "") + '<button class="spflbtn" data-sp="fled" title="Name your flame and pick its color">\u270F\uFE0F ' + (FL.n ? "Edit" : "Name me!") + "</button>" + "<small>day" + (D.cur === 1 ? "" : "s") + " in a row</small><em>\u{1F3C6} Best: " + D.best + "</em></div>" +
    '<div class="spmain"><b>Daily: 120 XP every school day</b>' + track("d", D.cur, dN, S.dGot, S.dReady, S.dEver, dList) +
    '<small class="spnext">' + (D.cur < D.prevBest ? "\u{1F3C6} " + (D.prevBest - D.cur + 1) + " more day" + (D.prevBest - D.cur + 1 === 1 ? "" : "s") + " to beat your best (" + D.prevBest + ")! \u00b7 " : D.prevBest && D.cur > D.prevBest ? "\u{1F389} NEW RECORD streak! \u00b7 " : "") +
      "Next: day " + dN + " \u2192 " + esc(rewardText(rewardOf("d", dN, !S.dEver.includes(dN)))) + "</small></div></div>";
  // weekly
  h += '<div class="sprow"><div class="spflame wk"><img class="spflimg" src="' + SA + 'sp-week.webp" alt=""><span class="spbig">' + W.cur + "</span><small>week" + (W.cur === 1 ? "" : "s") + " in a row</small><em>" + Math.min(W.thisWeek, W.goal) + " / " + W.goal + " this week</em></div>" +
    '<div class="spmain"><b>Weekly: ' + W.goal + " XP every week</b>" + track("w", W.cur, wN, S.wGot, S.wReady, S.wEver, wList) +
    '<small class="spnext">Next: week ' + wN + " \u2192 " + esc(rewardText(rewardOf("w", wN, !S.wEver.includes(wN)))) + "</small></div></div>";
  // claims
  const claims = S.dReady.map(n => ["d", n]).concat(S.wReady.map(n => ["w", n]));
  if (claims.length || S.rec) h += '<div class="spclaims">' + (S.rec ? '<button class="btn gold sprecbtn" data-sp="rec"><img src="' + SA + 'sp-record.webp" alt="">NEW RECORD! Claim ' + esc(rewardText({ s: REC_D.s * S.rec, cp: REC_D.cp * S.rec })) + "</button>" : "") +
    claims.slice(0, 4).map(([k, n]) => { const first = !(k === "d" ? S.dEver : S.wEver).includes(n);
      return '<button class="btn gold" data-sp="claim" data-k="' + k + '" data-n="' + n + '"><img class="spchic" src="' + SA + 'sp-chest.webp" alt="">' + (k === "d" ? "Day " : "Week ") + n + ": " + esc(rewardText(rewardOf(k, n, first))) + "</button>"; }).join("") +
    (claims.length > 4 ? "<small>+" + (claims.length - 4) + " more</small>" : "") + "</div>";
  h += '<p class="muted small spfoot">\u{1F9CA} Earn a Streak Freeze for every ' + W.goal + " XP week and every " + FREEZE_EVERY + " days in a row (hold up to " + FREEZE_MAX + "). It saves your daily streak if you miss a school day. \u{1FA79} Missed a day? Earn 120 + the XP you were short on the next school day to catch up and keep your streak (that comes first, so you keep your freeze). " +
    "First time at a milestone = the big reward; reaching it again in a new streak = Sparks.</p>";
  return h + "</div>";
}
/* ctx = { me, cls, patch(data, quiet), render(force), flash, plusDust(st, n, data) } */
export async function spassClick(el, ctx) {
  if (!spLive()) return;
  const a = el.dataset.sp, st = ctx.me, cls = ctx.cls; if (!st) return;
  if (a === "ok") { pop = null; return ctx.render(true); }
  if (a === "fled") { flEdit = true; flPick = null; return ctx.render(true); }
  if (a === "flcancel") { flEdit = false; flPick = null; return ctx.render(true); }
  if (a === "flc") { flPick = el.dataset.c; document.querySelectorAll(".spsw").forEach(b => b.classList.toggle("on", b === el)); return; }
  if (a === "flsave") {
    const raw = String((document.getElementById("spFlName") || {}).value || ""), n = raw.replace(/[^A-Za-z0-9 '.\-]/g, "").replace(/\s+/g, " ").trim().slice(0, 14);
    if (BAD.test(n.replace(/[^a-z]/gi, "")) || BAD.test(n)) { ctx.flash("Please pick a different name for your flame."); return; }
    const D = dailyRun(st, cls), best = Math.max(D.best || 0, D.cur || 0), F = flameOf(st);
    const c = FLAMES.find(x => x[0] === (flPick || F.c[0])) || FLAMES[0];
    if (!flameOk(c, best)) { ctx.flash("That color unlocks at a " + c[2] + "-day streak."); return; }
    flEdit = false; flPick = null;
    await ctx.patch({ flame: { n, c: c[0], at: new Date().toISOString() } }, true);
    ctx.flash("\u{1F525} " + (n ? n + " is" : "Your flame is") + " now " + c[1] + "!", true); return ctx.render(true);
  }
  const S = spassState(st, cls), sp = JSON.parse(JSON.stringify(spOf(st))), data = {};
  let r, title;
  if (a === "rec") { if (!S.rec) return; r = { s: REC_D.s * S.rec, cp: REC_D.cp * S.rec }; sp.rd = S.recFrom + S.rec; title = "\u{1F3C6} NEW RECORD: " + S.D.cur + " days in a row!"; }
  else if (a === "claim") {
    const k = el.dataset.k, n = Number(el.dataset.n), ready = k === "d" ? S.dReady : S.wReady; if (!ready.includes(n)) return;
    const ever = (k === "d" ? sp.dEver : sp.wEver) || [], first = !ever.includes(n), run = k === "d" ? S.D.start : S.W.start;
    r = rewardOf(k, n, first);
    const tr = sp[k] && sp[k].s === run ? sp[k] : { s: run, got: [] }; tr.got = (tr.got || []).concat([n]); sp[k] = tr;
    if (first) sp[k === "d" ? "dEver" : "wEver"] = ever.concat([n]);
    title = (k === "d" ? "\u{1F525} Day " : "\u{1F4C5} Week ") + n + "!";
  } else return;
  data.spass = sp;
  if (r.s) data.doorXP = (Number(st.doorXP) || 0) + r.s;
  if (r.cp) data.cpBonus = (Number(st.cpBonus) || 0) + r.cp;
  if (r.egg) data.doorEggs = (Number(st.doorEggs) || 0) + r.egg;
  if (r.rare) data.goalEggs = (st.goalEggs || []).concat(["rare"]);
  if (r.leg) data.legendaryPulls = (Number(st.legendaryPulls) || 0) + 1;
  if (r.coin) data.aucBonus = (Number(st.aucBonus) || 0) + r.coin;
  if (r.pearl) { const k = kdOf(st, cls); k.p = (Number(k.p) || 0) + r.pearl; data.kd = k; }
  if (r.dust && ctx.plusDust) ctx.plusDust(st, r.dust, data);
  pop = { title, sub: "You got " + rewardText(r) + "!" + (r.egg || r.rare || r.leg ? " Hatch it in the Creature Collector." : "") };
  await ctx.patch(data, true); ctx.render(true);
}

/* ---------- teacher: every flame name, with a Clear button (Students tab) ---------- */
export function flameAdmin(students) {
  const kids = (students || []).filter(s => s && s.companionId && !s.isTeacher && s.flame && s.flame.n).sort((a, b) => String(b.flame.at || "").localeCompare(String(a.flame.at || "")));
  if (!kids.length) return '<p class="muted small">No flame names yet. Students name their flame on the Streak Pass card (top of the Checklist).</p>';
  return '<p class="muted small">Names only show on the student\u2019s own Streak Pass card. Clear any name that isn\u2019t okay (the color stays).</p><table class="tbl"><tr><th>Student</th><th>Flame name</th><th>Color</th><th></th></tr>' +
    kids.map(s => { const F = flameOf(s); return "<tr><td>" + esc(s.name || s.id) + "</td><td><b>" + esc(F.n) + '</b></td><td><span style="' + flameStyle(F.c) + '">\u{1F525}</span> ' + esc(F.c[1]) +
      '</td><td><button class="btn ghost small" data-flclear="' + esc(s.id) + '">Clear name</button></td></tr>'; }).join("") + "</table>";
}

/* 🔥 Dec 18 (Ms. Ariana): "My Streak Flame" lunch sidekick = their flame in the color they picked (the big flame at 10+ days) */
SIDE_RESOLVE.flame = st => { let D = { cur: 0, best: 0 }; try { if (spLive()) D = dailyRun(st, null); } catch (e) {}
  const F = flameOf(st), c = flameOk(F.c, Math.max(D.best || 0, D.cur || 0)) ? F.c : FLAMES[0];
  return { src: "assets/streak/" + (D.cur >= 10 ? "sp-flame-big" : "sp-flame") + ".webp", style: c[3] === "rainbow" ? "animation:sprain 3s linear infinite" : flameStyle(c).replace(/;$/, "") }; };
