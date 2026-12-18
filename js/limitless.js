/* ---------- ♾️ Limitless Goals (Dec 18, Ms. Ariana) ----------
   Each student gets their OWN goal every month, set by Ms. Ariana. Reaching it earns a prize THEY pick (one per month).
   This replaces the Grade Level Quest grade prizes (the Quest itself stays, with no prizes).
   🧩 What the goal counts is still being decided, so for now the goal is her own words and she marks it reached.
   Saved on the student:
     lgoal   = { "YYYY-MM": { text, done: "YYYY-MM-DD" } }                 (teacher-only)
     lgPrize = { "YYYY-MM": { name, link, setAt, rejAt, given } }           (teacher-only)
     lgNo    = { m, name, reason, at }  her "this prize won't work" note   (teacher-only)
     lgReq   = { m, name, link, at }    the student's own pick             (the student writes it, one save)
   Prize picture: classes/<id>/rewards/<sid> as lg = { "YYYY-MM": { img, at } } (only that student + Ms. Ariana read it). */
import { esc, goalXP } from "./game.js?v=20261218a";
import { azToday } from "./collect.js?v=20261218a";
import { dailyRun, SP_START, spEarly } from "./streakpass.js?v=20261218i";
/* 🗓️ Dec 18: the tab turns on by itself Monday, January 4 (or earlier if she ticks the box). */
export const lgLive = cls => !!(cls && cls.lgOn) || azToday() >= SP_START || spEarly();
import { weekRun } from "./ultra.js?v=20261218d";
import { passOf } from "./quest.js?v=20261214x";
import { SUB_NAMES } from "./teams.js?v=20261218a";

/* 🎯 Dec 18 (Ms. Ariana): goals the site already tracks, with a live progress bar.
   lgoal[m] = { t: type, n: target, sub (subject key, for "subxp"), text (her own words, optional), done } */
export const GOAL_TYPES = {
  xp:      { name: "Earn XP this month", unit: "XP", icon: "\u2B50", def: 2400, txt: g => "Earn " + g.n.toLocaleString() + " XP this month" },
  extra:   { name: "Extra XP (over 120 a day)", unit: "extra XP", icon: "\u{1F680}", def: 300, txt: g => "Earn " + g.n.toLocaleString() + " extra XP this month (XP over 120 in a day)" },
  subxp:   { name: "XP in one subject", unit: "XP", icon: "\u{1F4DA}", def: 500, txt: g => "Earn " + g.n.toLocaleString() + " " + (SUB_NAMES[g.sub] || "subject") + " XP this month" },
  dstreak: { name: "Daily streak (120 XP days)", unit: "days", icon: "\u{1F525}", def: 10, txt: g => "Reach a " + g.n + "-day streak of 120 XP days" },
  wstreak: { name: "Weekly streak (600 XP weeks)", unit: "weeks", icon: "\u{1F4C5}", def: 4, txt: g => "Hit 600 XP " + g.n + " weeks in a row" },
  vault:   { name: "Open the Treasure Vault", unit: "vaults", icon: "\u{1F48E}", def: 2, txt: g => "Open your Treasure Vault " + (g.n === 1 ? "once" : g.n + " times") + " this month" },
  test:    { name: "Pass Grade Level tests", unit: "tests", icon: "\u{1F5FA}\uFE0F", def: 1, txt: g => "Pass " + (g.n === 1 ? "a Grade Level test" : g.n + " Grade Level tests") + " this month" },
  subday:  { name: "Subject XP every day for weeks", unit: "days", icon: "\u{1F4C6}", def: 25, txt: g => "Earn " + (g.n || 25) + " " + (SUB_NAMES[g.sub] || "subject") + " XP every school day for " + (g.w || 2) + " week" + ((g.w || 2) === 1 ? "" : "s") + (g.from ? " (from " + new Date(g.from + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ")" : "") },
  custom:  { name: "My own goal (I mark it)", unit: "", icon: "\u270F\uFE0F", def: 1, txt: g => g.text || "My goal" }
};
const inM = (d, m) => String(d || "").slice(0, 7) === m;
const dayXP = x => Math.max(Number(x && x.d) || 0, Number(x && x.l) || 0);
export const goalText = g => !g ? "" : (g.text && g.text.trim()) || ((GOAL_TYPES[g.t] || GOAL_TYPES.custom).txt(Object.assign({ n: 0 }, g)));
// { have, need, auto } for a month's goal (auto = the site counts it, not her button)
export function lgProgress(st, cls, m, g) {
  m = m || lgMonth(); g = g || goalOf(st, m); if (!g) return null;
  const t = GOAL_TYPES[g.t] ? g.t : "custom", need = Math.max(1, Number(g.n) || 1), h = (st && st.xpHist) || {};
  let have = 0;
  if (t === "xp") Object.keys(h).forEach(d => { if (inM(d, m)) have += dayXP(h[d]); });
  else if (t === "extra") { const goal = goalXP(cls); Object.keys(h).forEach(d => { if (inM(d, m)) have += Math.max(0, dayXP(h[d]) - goal); }); }
  else if (t === "subxp") Object.keys(h).forEach(d => { if (inM(d, m)) have += Number(((h[d] || {}).sub || {})[g.sub]) || 0; });
  else if (t === "dstreak") { const D = dailyRun(st, cls); Object.keys(D.byDay || {}).forEach(d => { if (inM(d, m)) have = Math.max(have, D.byDay[d]); }); }
  else if (t === "wstreak") { const W = weekRun(st, cls); Object.keys(W.byWeek || {}).forEach(w => { const end = new Date(w + "T12:00:00"); end.setDate(end.getDate() + 6);
    if (inM(w, m) || inM(end.toISOString().slice(0, 10), m)) have = Math.max(have, W.byWeek[w]); }); }
  else if (t === "vault") Object.keys((st && st.vault) || {}).forEach(w => { if (st.vault[w] === "open" && inM(w, m)) have++; });
  else if (t === "test") Object.values(passOf(st)).forEach(d => { if (inM(d, m)) have++; });
  else if (t === "subday") { const S = subDays(st, cls, g); have = S.hit; return { have, need: Math.max(1, S.need), auto: true, t, pct: Math.min(100, have / Math.max(1, S.need) * 100), perDay: Number(g.n) || 25 }; }
  else have = g.done ? 1 : 0;
  have = Math.round(have);
  return { have, need, auto: t !== "custom", t, pct: Math.min(100, have / need * 100) };
}

/* 📆 Dec 18 (Ms. Ariana): "earn N subject XP every school day for W weeks", from a start date she picks.
   need = school days in the window (no weekends, no days off, no excused days); hit = days with N+ XP in that subject. */
const addD = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
function subDays(st, cls, g) {
  const from = g.from || lgMonth() + "-01", w = Math.max(1, Number(g.w) || 2), per = Math.max(1, Number(g.n) || 25), h = (st && st.xpHist) || {}, off = (cls && cls.offDays) || {};
  let need = 0, hit = 0; const end = addD(from, w * 7 - 1);
  for (let d = from; d <= end; d = addD(d, 1)) { const wd = new Date(d + "T12:00:00").getDay(); if (wd === 0 || wd === 6 || off[d]) continue;
    const x = h[d] || {}; if (x.e) continue; need++; if ((Number((x.sub || {})[g.sub]) || 0) >= per) hit++; }
  return { need, hit, end };
}
export const lgMonth = d => String(d || azToday()).slice(0, 7);
export const nextMonth = m => { const [y, mo] = m.split("-").map(Number); return mo === 12 ? (y + 1) + "-01" : y + "-" + String(mo + 1).padStart(2, "0"); };
export const monthName = m => new Date(m + "-15T12:00:00").toLocaleDateString("en-US", { month: "long" });
const safeLink = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || "")) ? String(u) : "";
const fixLink = u => { u = String(u || "").trim(); return safeLink(u) || (u ? "https://" + u.replace(/^https?:\/\//, "") : ""); };
export const goalOf = (st, m) => (((st && st.lgoal) || {})[m || lgMonth()]) || null;
export const reached = (st, m) => { const g = goalOf(st, m); return !!(g && g.done); };
const barHTML = (P, t) => { const T = GOAL_TYPES[t] || GOAL_TYPES.custom;
  return '<div class="lgbar"><span class="lgbarfill" style="width:' + Math.max(2, P.pct).toFixed(1) + '%"></span><span class="lgbarlab">' + goalIcon(t, "lgic xs") + " " + P.have.toLocaleString() + " / " + P.need.toLocaleString() + " " + esc(T.unit) + "</span></div>"; };
/* The console marks an automatic goal reached the first time it sees it (one save per student per month). */
const autoSeen = new Set();
export function lgAutoMark(students, cls, patch) {
  const m = lgMonth();
  kids(students).forEach(s => { const g = goalOf(s, m); if (!g || g.done || !GOAL_TYPES[g.t] || g.t === "custom") return;
    const k = s.id + ":" + m; if (autoSeen.has(k)) return; const P = lgProgress(s, cls, m, g); if (!P || P.have < P.need) return;
    autoSeen.add(k); const all = Object.assign({}, s.lgoal || {}); all[m] = Object.assign({}, g, { done: azToday() }); patch(s.id, { lgoal: all }).catch(() => autoSeen.delete(k)); });
}
// the prize for a month: her setting, or the student's pick (a pick sent after she set it wins; a pick she said no to doesn't count)
export function lgPrizeOf(st, m) {
  m = m || lgMonth();
  const t = ((st && st.lgPrize) || {})[m]; let r = st && st.lgReq && st.lgReq.m === m ? st.lgReq : null;
  if (r && t && t.rejAt && String(r.at || "") <= String(t.rejAt)) r = null;
  if (t && (t.name || t.link) && r && String(r.at || "") > String(t.setAt || "")) return { name: r.name, link: r.link, by: "student", given: t.given };
  return t && (t.name || t.link) ? Object.assign({ by: "teacher" }, t) : r ? { name: r.name, link: r.link, by: "student", given: t && t.given } : t ? Object.assign({}, t) : null;
}
export const lgPicOf = (pics, sid, m) => (((pics || {})["lg:" + sid] || {})[m]) || null;
let myPics = {};
export const setMyLgPics = p => { myPics = p || {}; };
const kids = students => (students || []).filter(s => s && s.companionId && !s.isTeacher);

/* 🎁 reached goals show on her Prize winners list until "Ordered ✔" (this month and last month, so a late order isn't lost) */
export function lgPrizeRows(students) {
  const m = lgMonth(), months = [m, prevMonth(m)], out = [];
  kids(students).forEach(s => months.forEach(mm => { if (!reached(s, mm)) return; const P = lgPrizeOf(s, mm) || {};
    out.push({ s, m: mm, P, ordered: !!P.given, at: (goalOf(s, mm) || {}).done || "" }); }));
  return out;
}
export const prevMonth = m => { const [y, mo] = m.split("-").map(Number); return mo === 1 ? (y - 1) + "-12" : y + "-" + String(mo - 1).padStart(2, "0"); };

/* ---------- student: the ♾️ Limitless tab ---------- */
/* 🎨 Dec 18 (Ms. Ariana's art): banner, goal icons, a gold progress bar with the prize chest at the end, the medal when reached */
const A = "assets/limitless/";
export const LG_PIC = { xp: "ic-xp", extra: "ic-extra", subxp: "ic-subject", subday: "ic-subject", dstreak: "ic-dstreak", wstreak: "ic-wstreak", vault: "ic-vault", test: "ic-test", custom: "ic-custom" };
export const goalIcon = (t, cl) => LG_PIC[t] ? '<img class="' + (cl || "lgic") + '" src="' + A + LG_PIC[t] + '.webp" alt="">' : '<span class="' + (cl || "lgic") + ' lgemo">' + (GOAL_TYPES[t] || GOAL_TYPES.custom).icon + "</span>";
const bigBar = (P, t, done) => { const T = GOAL_TYPES[t] || GOAL_TYPES.custom;
  return '<div class="lgroad"><div class="lgbig"><span class="lgbigfill" style="width:' + Math.max(3, done ? 100 : P.pct).toFixed(1) + '%"></span><span class="lgbiglab">' + P.have.toLocaleString() + " / " + P.need.toLocaleString() + " " + esc(T.unit) + "</span></div>" +
    '<img class="lgchest' + (done ? " open" : "") + '" src="' + A + (done ? "lg-chest-open" : "lg-chest") + '.webp" alt=""></div>'; };
let editing = false;
export function limitlessTab(s, cls) {
  const m = lgMonth(), g = goalOf(s, m), done = !!(g && g.done), P = lgPrizeOf(s, m), has = P && (P.name || P.link), pic = myPics[m];
  const rq = s.lgReq && s.lgReq.m === m ? s.lgReq : null, stale = pic && P && P.by === "student" && rq && String(rq.at || "") > String(pic.at || "");
  const no = s.lgNo && s.lgNo.m === m && !(rq && String(rq.at || "") > String(s.lgNo.at || "")) && !(P && P.given) ? s.lgNo : null;
  const t = g ? (GOAL_TYPES[g.t] ? g.t : "custom") : "custom", PR = g ? lgProgress(s, cls, m, g) : null;
  let h = '<div class="card lgcard lgart nopaper' + (done ? " done" : "") + '">' +
    '<div class="lghero" style="background-image:url(' + A + 'lg-banner.webp)"><img class="lglogo" src="' + A + 'lg-tab.webp" alt=""><div class="lghtxt"><b>My Limitless Goal</b><span>No limits! \u00b7 ' + esc(monthName(m)) + "</span></div></div>";
  h += '<div class="lggoal">' + (g && goalText(g)
    ? (done ? '<img class="lgmedal" src="' + A + 'lg-reached.webp" alt="">' : goalIcon(t, "lgic big")) +
      '<span class="lglab">' + (done ? "Goal reached!" : "This month\u2019s goal") + '</span><b class="lgtext">' + esc(goalText(g)) + "</b>" +
      (PR && PR.auto ? bigBar(PR, t, done) : done ? "" : '<div class="lgroad">' + '<img class="lgchest solo" src="' + A + 'lg-chest.webp" alt=""></div>') +
      (done ? '<span class="lgdone">\u{1F389} You reached it! Amazing work.</span>' : PR && PR.auto ? '<span class="lgwork"><b>' + Math.max(0, PR.need - PR.have).toLocaleString() + " " + esc((GOAL_TYPES[t] || {}).unit || "") + "</b> to go to open your prize chest. You\u2019ve got this!" +
        (t === "subday" ? (x => "<br>Today: <b>" + x + " / " + PR.perDay + " " + esc(SUB_NAMES[g.sub] || "") + " XP</b>" + (x >= PR.perDay ? " \u2705" : ""))(Number((((s.xpHist || {})[azToday()] || {}).sub || {})[g.sub]) || 0) : "") + "</span>" : '<span class="lgwork">You\u2019ve got this! Ms. Ariana will mark it when you reach it.</span>')
    : '<img class="lgic big" src="' + A + 'lg-chest.webp" alt=""><span class="lglab">This month\u2019s goal</span><b class="lgtext muted">Ms. Ariana is setting your goal for ' + esc(monthName(m)) + ".</b>") + "</div>";
  // the prize
  h += '<div class="lgprize"><h3><img class="lgh3ic" src="' + A + (done ? "lg-chest-open" : "lg-chest") + '.webp" alt="">Your prize for reaching it</h3>';
  if (has && pic && pic.img && !stale) h += '<div class="qppic"><img src="' + esc(pic.img) + '" alt=""></div>';
  h += '<div class="qpnow">' + (has ? "<b>" + esc(P.name || "your prize") + "</b>" + (safeLink(P.link) ? ' <a href="' + esc(P.link) + '" target="_blank" rel="noopener">see it</a>' : "") +
      " <small>(" + (P.by === "student" ? "your pick" : "picked by Ms. Ariana") + ")</small>" + (P.given ? " \u2705 Ms. Ariana ordered it!" : done ? ' <b class="qpyay">Ms. Ariana will order it for you!</b>' : "")
    : "No prize picked yet." + (done ? ' <b class="qpyay">You reached your goal, so pick one!</b>' : "")) + "</div>";
  if (no) h += '<div class="nxpsame lgno">\u270B Ms. Ariana looked at <b>' + esc(no.name || "your prize") + "</b> and it won\u2019t work: " + esc(no.reason || "Please pick a different prize.") + "</div>";
  if (!(P && P.given) && !(done && has && !no)) {
    if (has && !editing && !no) h += '<p class="small" style="text-align:center;"><button class="btn ghost small" data-lg="edit"><img class="lgbtnic" src="' + A + 'ic-custom.webp" alt="">Pick a different prize</button></p>';
    else h += '<div class="lgpick"><img class="lgquill" src="' + A + 'ic-custom.webp" alt=""><p class="small qp50">Pick <b>one prize</b> for this month. Paste its link (Amazon, Target\u2026).' + (cls && cls.lgCap ? " Up to <b>$" + esc(cls.lgCap) + "</b>." : "") + "</p></div>" +
      '<input id="lgLink" type="url" maxlength="500" placeholder="\u{1F517} Paste the link to your prize" value=""><input id="lgName" type="text" maxlength="40" placeholder="What is it? (a few words)" value="">' +
      '<div class="row" style="gap:8px;justify-content:center;"><button class="btn gold small" data-lg="save">\u{1F4E8} ' + (has ? "Send my new pick" : "Send to Ms. Ariana") + "</button>" + (editing ? '<button class="btn ghost small" data-lg="cancel">Cancel</button>' : "") + "</div>";
  }
  h += "</div>";
  // past months
  const past = Object.keys(s.lgoal || {}).filter(k => k < m).sort().reverse().slice(0, 6);
  if (past.length) h += '<details class="lgpast"><summary>Past goals (' + past.length + ")</summary><ul>" + past.map(k => { const G = s.lgoal[k] || {}, PP = lgPrizeOf(s, k);
    return "<li>" + goalIcon(GOAL_TYPES[G.t] ? G.t : "custom", "lgic sm") + "<b>" + esc(monthName(k)) + ":</b> " + esc(goalText(G)) + (G.done ? " \u2705" + (PP && PP.name ? " \u00b7 \u{1F381} " + esc(PP.name) : "") : " \u2014 not reached") + "</li>"; }).join("") + "</ul></details>";
  return h + "</div>";
}
// a line for the Checklist / badge count: 1 when they reached the goal but haven't picked a prize
export const lgTodo = s => { const m = lgMonth(), P = lgPrizeOf(s, m); return reached(s, m) && !(P && (P.name || P.link)) ? 1 : 0; };
export async function limitlessClick(el, c) {
  const a = el.dataset.lg, s = c.me; if (!s) return;
  if (a === "edit") { editing = true; return c.render(true); }
  if (a === "cancel") { editing = false; return c.render(true); }
  if (a !== "save") return;
  const link = fixLink((document.getElementById("lgLink") || {}).value), name = String((document.getElementById("lgName") || {}).value || "").trim().slice(0, 40);
  if (!link && !name) { c.flash("Paste a link or type what your prize is."); return; }
  editing = false; await c.patch({ lgReq: { m: lgMonth(), link, name: name || "my prize", at: new Date().toISOString() } }, true);
  c.flash("\u{1F4E8} Sent to Ms. Ariana!", true);
}

/* ---------- teacher: the ♾️ Limitless Goals tab ---------- */
export function limitlessAdmin(students, cls, pics, busy) {
  const m = busy && busy.lgNext ? nextMonth(lgMonth()) : lgMonth(), team = kids(students).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
  const set = team.filter(s => goalText(goalOf(s, m))).length, hit = team.filter(s => reached(s, m)).length;
  let h = '<div class="card"><div class="card-head"><h2>\u267E\uFE0F Limitless Goals</h2><span class="fact">' + esc(monthName(m)) + " \u00b7 " + set + " / " + team.length + " set \u00b7 " + hit + " reached</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Each student\u2019s own goal for the month. Reaching it earns <b>one prize they pick</b> (it shows on Prize winners, like the old grade prizes). Pick what the goal counts and the number: the site tracks it and marks it <b>Reached</b> by itself (you can still press it). \u270F\uFE0F \u201CMy own goal\u201D is one you type and mark yourself. The words box is optional: leave it empty and the goal reads itself.</p>' +
    '<div class="row" style="gap:8px;margin-bottom:8px;flex-wrap:wrap;"><button class="btn small' + (busy && busy.lgNext ? " ghost" : "") + '" data-lgt="month:now">' + esc(monthName(lgMonth())) + "</button>" +
      '<button class="btn small' + (busy && busy.lgNext ? "" : " ghost") + '" data-lgt="month:next">' + esc(monthName(nextMonth(lgMonth()))) + " (set ahead)</button>" +
      '<label class="small"><input type="checkbox" id="lgOn"' + (cls && cls.lgOn ? " checked" : "") + '> Show the tab to students now</label> <small class="muted">(it turns on by itself Monday, January 4)</small>' +
      '<label class="small" style="margin-left:auto;">Prize limit $ <input id="lgCap" type="number" min="0" step="1" value="' + esc(cls && cls.lgCap || "") + '" style="width:70px;" placeholder="none"></label></div>' +
    '<div class="scroll-x"><table class="tbl lgtbl"><thead><tr><th>Student</th><th>\u267E\uFE0F Goal for ' + esc(monthName(m)) + "</th><th>Progress</th><th>Reached</th><th>\u{1F381} Prize</th></tr></thead><tbody>";
  team.forEach(s => {
    const g = goalOf(s, m) || {}, P = lgPrizeOf(s, m), pic = lgPicOf(pics, s.id, m), has = P && (P.name || P.link);
    const rq = s.lgReq && s.lgReq.m === m ? s.lgReq : null, need = has && (!pic || (P.by === "student" && rq && String(rq.at || "") > String(pic.at || "")));
    h += '<tr class="' + (g.done ? "lgrow done" : "lgrow") + '"><td><b>' + esc(s.name) + "</b></td>" +
      '<td><div class="lgset"><select data-lgtype="' + s.id + ":" + m + '"><option value="">\u2014 pick \u2014</option>' + Object.keys(GOAL_TYPES).map(k => '<option value="' + k + '"' + (g.t === k || (!g.t && g.text && k === "custom") ? " selected" : "") + ">" + GOAL_TYPES[k].icon + " " + esc(GOAL_TYPES[k].name) + "</option>").join("") + "</select>" +
        (g.t && g.t !== "custom" ? '<input class="lgn" type="number" min="1" step="1" data-lgn="' + s.id + ":" + m + '" value="' + esc(g.n || GOAL_TYPES[g.t].def) + '" title="' + esc(GOAL_TYPES[g.t].unit) + '">' + (g.t === "subday" ? "" : "<small>" + esc(GOAL_TYPES[g.t].unit) + "</small>") : "") +
        (g.t === "subday" ? '<small>XP a day for</small><input class="lgn" type="number" min="1" max="12" step="1" data-lgw="' + s.id + ":" + m + '" value="' + esc(g.w || 2) + '"><small>weeks from</small><input type="date" data-lgfrom="' + s.id + ":" + m + '" value="' + esc(g.from || m + "-01") + '">' : "") +
        (g.t === "subxp" || g.t === "subday" ? '<select data-lgsub="' + s.id + ":" + m + '">' + Object.keys(SUB_NAMES).map(k => '<option value="' + k + '"' + (g.sub === k ? " selected" : "") + ">" + esc(SUB_NAMES[k]) + "</option>").join("") + "</select>" : "") + "</div>" +
        '<input class="lgin" type="text" maxlength="160" data-lggoal="' + s.id + ":" + m + '" value="' + esc(g.text || "") + '" placeholder="' + (g.t && g.t !== "custom" ? esc(goalText(Object.assign({}, g, { text: "" }))) + " (or your own words)" : "Type " + esc(s.name) + "\u2019s goal") + '"></td>' +
      (P0 => '<td class="lgprog">' + (P0 && P0.auto ? barHTML(P0, g.t) : '<small class="muted">' + (g.t === "custom" || g.text ? "you mark it" : "\u2014") + "</small>") + "</td>")(goalText(g) ? lgProgress(s, cls, m, g) : null) +
      '<td><button class="btn small' + (g.done ? "" : " ghost") + '" data-lgt="' + s.id + ":" + m + ':done"' + (goalText(g) ? "" : " disabled") + ">" + (g.done ? "\u2705 Reached" : "Reached?") + "</button></td>" +
      '<td class="qprizecol"><div class="qpc' + (g.done && !(P && P.given) ? " owe" : "") + (need ? " needpic" : "") + '">' + (pic && pic.img ? '<img class="qpcimg" src="' + esc(pic.img) + '" alt="">' : "") +
        (has ? (safeLink(P.link) ? '<a href="' + esc(P.link) + '" target="_blank" rel="noopener">' + esc(P.name || "link") + "</a>" : esc(P.name)) + (P.by === "student" ? " <small>(their pick)</small>" : " <small>(yours \u00b7 they can change it)</small>") : '<small class="muted">no pick yet</small>') +
        " " + (P && P.given ? "\u2705" : g.done ? "\u{1F389}" : "") +
        ' <button class="btn small ghost" data-lgt="' + s.id + ":" + m + ':set" title="Set or change the prize">\u270F\uFE0F</button>' +
        (has && !P.given ? ' <button class="btn small ghost" data-lgt="' + s.id + ":" + m + ':no" title="This prize won\u2019t work: tell them why">\u270B Not okay</button>' : "") +
        '<label class="btn small ' + (need ? "gold" : "ghost") + '" title="Prize picture">\u{1F4F7}' + (need ? (pic ? " New pic!" : " Add pic") : "") + '<input type="file" accept="image/*" data-lgpic="' + s.id + ":" + m + '" hidden></label>' +
        (g.done && has && !P.given ? '<button class="btn small" data-lgt="' + s.id + ":" + m + ':given">Ordered \u2714</button>' : P && P.given ? '<button class="btn small ghost" data-lgt="' + s.id + ":" + m + ':undo" title="Not ordered yet">\u21A9</button>' : "") + "</div></td></tr>";
  });
  return h + "</tbody></table></div></div>";
}
// teacher clicks: returns true when handled. ctx = { students, patch(sid, data), flash, render, busy, saveClass(data) }
export async function limitlessTeacherClick(el, ctx) {
  const v = el.dataset.lgt; if (!v) return false;
  if (v === "month:now" || v === "month:next") { ctx.busy.lgNext = v === "month:next"; ctx.render(); return true; }
  const [sid, m, act] = v.split(":"), s = ctx.students.find(x => x.id === sid); if (!s) return true;
  if (act === "done") { const all = Object.assign({}, s.lgoal || {}), g = Object.assign({}, all[m] || {}); if (g.done) delete g.done; else g.done = azToday(); all[m] = g;
    await ctx.patch(sid, { lgoal: all }); if (g.done) ctx.flash("\u{1F389} " + s.name + " reached their " + monthName(m) + " goal! It\u2019s on your Prize winners list.", true); return true; }
  const allP = Object.assign({}, s.lgPrize || {}), P = lgPrizeOf(s, m) || {}, cur = Object.assign({}, allP[m] || {});
  if (act === "set") { const name = prompt("Prize for " + s.name + " (" + monthName(m) + "):", P.name || ""); if (name == null) return true; const link = prompt("Link (optional):", P.link || ""); if (link == null) return true;
    cur.setAt = new Date().toISOString(); cur.name = String(name).trim().slice(0, 60); cur.link = fixLink(link); }
  if (act === "no") { const why = prompt("Why won\u2019t \u201C" + (P.name || "that prize") + "\u201D work for " + s.name + "? (they\u2019ll see this and pick a different prize)", "Please pick a different prize."); if (why == null) return true;
    const at = new Date().toISOString(); cur.rejAt = at; if (P.by !== "student") { cur.name = ""; cur.link = ""; } allP[m] = cur;
    await ctx.patch(sid, { lgPrize: allP, lgNo: { m, reason: String(why).trim().slice(0, 200) || "Please pick a different prize.", name: String(P.name || "your prize").slice(0, 40), at } });
    ctx.flash("\u270B Sent. " + s.name + " will see your reason and pick a different prize.", true); return true; }
  if (act === "given") { if (!cur.name && P.name) { cur.name = P.name; cur.link = safeLink(P.link); } cur.given = azToday(); }
  if (act === "undo") delete cur.given;
  allP[m] = cur; await ctx.patch(sid, { lgPrize: allP }); if (act === "given") ctx.flash("\u{1F4E6} Checked off as ordered.", true);
  return true;
}
// typing a goal (saved when the box loses focus / Enter) and the prize limit
export async function limitlessTeacherChange(el, ctx) {
  if (el.id === "lgOn") { await ctx.saveClass({ lgOn: !!el.checked }); ctx.flash("Saved \u2014 the Limitless Goal tab is " + (el.checked ? "showing to students." : "hidden until Monday, January 4."), true); return true; }
  if (el.id === "lgCap") { await ctx.saveClass({ lgCap: Math.max(0, Math.floor(Number(el.value) || 0)) || null }); return true; }
  const tv = el.dataset && (el.dataset.lgtype || el.dataset.lgn || el.dataset.lgsub || el.dataset.lgw || el.dataset.lgfrom);
  if (tv) { const [sid, m] = tv.split(":"), s = ctx.students.find(x => x.id === sid); if (!s) return true;
    const all = Object.assign({}, s.lgoal || {}), g = Object.assign({}, all[m] || {});
    if (el.dataset.lgtype) { g.t = el.value || null; if (!g.t) delete g.t; else { if (g.t !== "custom" && !(Number(g.n) > 0)) g.n = GOAL_TYPES[g.t].def; if ((g.t === "subxp" || g.t === "subday") && !g.sub) g.sub = "m"; if (g.t === "subday") { g.w = g.w || 2; g.from = g.from || (m === lgMonth() ? azToday() : m + "-01"); } } delete g.done; }
    if (el.dataset.lgn) { g.n = Math.max(1, Math.floor(Number(el.value) || 1)); delete g.done; }
    if (el.dataset.lgsub) { g.sub = el.value; delete g.done; }
    if (el.dataset.lgw) { g.w = Math.min(12, Math.max(1, Math.floor(Number(el.value) || 1))); delete g.done; }
    if (el.dataset.lgfrom && /^\d{4}-\d{2}-\d{2}$/.test(el.value)) { g.from = el.value; delete g.done; }
    all[m] = g; await ctx.patch(sid, { lgoal: all }); ctx.flash("Saved " + s.name + "\u2019s " + monthName(m) + " goal: " + goalText(g), true); return true; }
  const v = el.dataset && el.dataset.lggoal; if (!v) return false;
  const [sid, m] = v.split(":"), s = ctx.students.find(x => x.id === sid); if (!s) return true;
  const all = Object.assign({}, s.lgoal || {}), g = Object.assign({}, all[m] || {}), text = String(el.value || "").trim().slice(0, 160);
  if ((g.text || "") === text) return true;
  g.text = text; if (!text && (!g.t || g.t === "custom")) delete g.done; all[m] = g; await ctx.patch(sid, { lgoal: all }); ctx.flash("Saved " + s.name + "\u2019s " + monthName(m) + " goal.", true);
  return true;
}
