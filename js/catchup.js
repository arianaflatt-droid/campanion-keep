/* ---------- 📝 Catch-Up Notes (Dec 14, Ms. Ariana) ----------
   Her stand-alone Catch-Up Notes tool, built into the console so it reads the Keep's own numbers instead of spreadsheets:
     · today's XP + each subject (xpHist[date].d / .sub, kept fresh by the live feeder),
     · the week so far (Mon–Sun history) against each student's weekly goal (short weeks / their own goal),
     · the 3 rings with her replacement subjects (cls.subSwap via subFor); a subject that fills 2–3 rings needs the sum,
       excused rings / Full days / "skip rings this week" count as done.
   One copy-ready message per student (same wording as the tool). Pronouns are saved once per student on the class
   (cls.pron[id] = "he" | "she" | "they", one small save when she changes one). Nothing else is saved. */
import { esc } from "./game.js?v=20261218d";
import { azToday } from "./collect.js?v=20261218d";
import { SUB_NAMES, subFor } from "./teams.js?v=20261218d";
import { SUB_REQ, ringDay, subReq, mondayOf, addDays, histWeekTotal, weekGoalAt, ringPass } from "./doors.js?v=20261218d";

let TC = null;
export function cuConsole(c) { TC = c; }
const ui = { mode: "both", date: "", sig: "" };
try { ui.sig = localStorage.getItem("ck-cu-sig") || ""; ui.mode = localStorage.getItem("ck-cu-mode") || "both"; } catch (e) {}
const SIG = () => ui.sig || "Ms. Ariana";
const kids = S => (S || []).filter(s => s && !s.isTeacher && s.companionId).sort((a, b) => String(a.name).localeCompare(String(b.name)));
const full = s => String((s && s.name) || "").trim();
/* 👤 Dec 14 (Ms. Ariana): notes use just the first name, plus the last initial only when another student on the roster has the
   same first name ("Olivia R." / "Olivia S."). */
const fn = s => full(s).split(/\s+/)[0] || "";
function noteName(st, K) {
  const f = fn(st), dup = (K || []).some(o => o.id !== st.id && fn(o).toLowerCase() === f.toLowerCase());
  if (!dup) return f;
  const parts = full(st).split(/\s+/), last = parts.length > 1 ? parts[parts.length - 1].replace(/[^A-Za-z\u00C0-\u024F]/g, "") : "";
  return last ? f + " " + last.charAt(0).toUpperCase() + "." : f;
}

function pronounSet(v) {
  v = String(v || "").toLowerCase();
  if (v === "he") return { subj: "he", obj: "him", poss: "his", needs: "needs", is: "is", has: "has" };
  if (v === "she") return { subj: "she", obj: "her", poss: "her", needs: "needs", is: "is", has: "has" };
  return { subj: "they", obj: "them", poss: "their", needs: "need", is: "are", has: "have" };   // "they need", "they are" (the old tool said "they needs")
}
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
function joinWithAnd(a) { a = a.filter(Boolean); if (a.length <= 1) return a[0] || ""; if (a.length === 2) return a[0] + " and " + a[1]; return a.slice(0, -1).join(", ") + ", and " + a[a.length - 1]; }
const stripSig = (m, sig) => m.endsWith(" - " + sig) ? m.slice(0, m.length - sig.length - 3) : m;

// ---------- the numbers, from the Keep ----------
function dayInfo(st, cls, date) {
  const h = ((st.xpHist || {})[date]) || {}, sub = h.sub || {}, rd = ringDay(st, cls), fix = h.fix || [];
  const xp = Math.round(Number(h.d != null ? h.d : h.l != null ? h.l : 0) || 0);
  const skip = h.full || ringPass(st, cls, mondayOf(date));
  const by = {}; SUB_REQ.forEach(k => { const src = subFor(cls, st, k, date); (by[src] = by[src] || { src, name: SUB_NAMES[src] || src, need: 0, ks: [] }).need += rd; by[src].ks.push(k); });
  const shortfalls = skip ? [] : Object.values(by).filter(r => !r.ks.every(k => fix.includes(k))).map(r => { const have = Math.round(Number(sub[r.src]) || 0); return { subject: r.name, required: r.need, have, short: Math.max(0, r.need - have) }; }).filter(r => r.short > 0);
  const rings = joinWithAnd([...new Set(SUB_REQ.map(k => SUB_NAMES[subFor(cls, st, k)] || k))]);
  return { xp, shortfalls, rings, rd };
}
function weekInfo(st, cls, date) {
  const wk = mondayOf(date), q = subReq(st, cls, wk), xp = histWeekTotal(st, wk), goal = Number(st.wkGoal) > 0 ? Number(st.wkGoal) : weekGoalAt(cls, wk);
  const shortfalls = !q.on || ringPass(st, cls, wk) ? [] : q.rows.filter(r => r.have < r.need).map(r => ({ subject: r.name, required: r.need, have: r.have, short: r.need - r.have }));
  const rw = Math.round((q.days || 5) * SUB_DAY_W), rings = joinWithAnd([...new Set(SUB_REQ.map(k => SUB_NAMES[subFor(cls, st, k)] || k))]);
  return { xp, goal, shortfalls, rw, rings };
}
const SUB_DAY_W = 25;

// ---------- the messages: the 3 daily templates from her Catch-Up Notes handover PDF ----------
function dailyNotHit(name, xp, p, goal, sh, rd, sig) {
  let ringPart = "", outside = Math.max(0, goal - xp);
  if (sh.length) { outside = Math.max(0, outside - sh.reduce((t, s) => t + s.short, 0)); ringPart = rd + " XP" + (sh.length > 1 ? " each" : "") + " in " + joinWithAnd([...new Set(sh.map(s => s.subject))]) + (outside > 0 ? ", plus " : ""); }
  return name + " has earned " + xp + "/" + goal + " XP today. " + cap(p.subj) + " " + p.needs + " " + ringPart + (outside > 0 || !ringPart ? outside + " additional XP" : "") + " to meet " + p.poss + " daily goal of " + goal + "XP. Please have " + p.obj + " work after school. Even if absent, unfinished daily XP must be made up later in the week. - " + sig;
}
function dailyHitMissingCore(name, xp, goal, p, sh, rd, sig) {
  return name + " has earned " + xp + "/" + goal + " XP today. " + cap(p.subj) + " " + p.needs + " " + rd + " XP" + (sh.length > 1 ? " each" : "") + " in " + joinWithAnd([...new Set(sh.map(s => s.subject))]) + ". Please check " + p.poss + " Timeback with " + p.obj + " and have " + p.obj + " work after school to get all rings closed. Even if absent, unfinished daily XP must be made up later in the week. - " + sig;
}
function dailyDone(name, xp, p, rings, sig) {
  return name + " has earned " + xp + " XP today and finished all of " + p.poss + " core subjects (" + rings + ")! I am so proud of " + p.obj + "! Please remind " + name + " that " + p.subj + " can check companion keep for Planet Jp and other rewards! - " + sig;
}
/* 📄 Dec 14 (Ms. Ariana): "follow the wording on the PDF". The weekly notes use the PDF's 3 daily templates word for word,
   with "this week", the weekly goal and the week's ring amount, and "over the weekend" for "after school". */
function weeklyNotHit(name, xp, p, goal, sh, rw, sig) {
  let ringPart = "", outside = Math.max(0, goal - xp);
  if (sh.length) { outside = Math.max(0, outside - sh.reduce((t, s) => t + s.short, 0)); ringPart = rw + " XP" + (sh.length > 1 ? " each" : "") + " in " + joinWithAnd([...new Set(sh.map(s => s.subject))]) + (outside > 0 ? ", plus " : ""); }
  return name + " has earned " + xp + "/" + goal + " XP this week. " + cap(p.subj) + " " + p.needs + " " + ringPart + (outside > 0 || !ringPart ? outside + " additional XP" : "") + " to meet " + p.poss + " weekly goal of " + goal + "XP. Please have " + p.obj + " work over the weekend. Even if absent, unfinished weekly XP must be made up over the weekend. - " + sig;
}
function weeklyHitMissingCore(name, xp, goal, p, sh, rw, sig) {
  return name + " has earned " + xp + "/" + goal + " XP this week. " + cap(p.subj) + " " + p.needs + " " + rw + " XP" + (sh.length > 1 ? " each" : "") + " in " + joinWithAnd([...new Set(sh.map(s => s.subject))]) + ". Please check " + p.poss + " Timeback with " + p.obj + " and have " + p.obj + " work over the weekend to get all rings closed. Even if absent, unfinished weekly XP must be made up over the weekend. - " + sig;
}
function weeklyDone(name, xp, p, rings, sig) {
  return name + " has earned " + xp + " XP this week and finished all of " + p.poss + " core subjects (" + rings + ")! I am so proud of " + p.obj + "! Please remind " + name + " that " + p.subj + " can open " + p.poss + " vault in companion keep for " + p.poss + " prize! - " + sig;
}
// both: the PDF's daily note, plus one short line about the week
const weeklyReminder = (m, wg, p, sig) => stripSig(m, sig) + " " + wg + " XP is also required for the week, so please have " + p.obj + " work over the weekend too. - " + sig;

/* ✂️ Dec 14 (Ms. Ariana): messages can be at most 320 characters. A note that's longer is tightened step by step (least important
   part first) until it fits. Notes that already fit are untouched. */
export const CU_MAX = 320;
function fit(m) {
  const steps = [
    t => t.replace(/ (\d+) XP is also required for the week, so please have \w+ work over the weekend too\./, " $1 XP is also due this week."),
    t => t.replace(/ Even if absent, unfinished (daily|weekly) XP must be made up (later in the week|over the weekend)\./, ""),
    t => t.replace(/Please check \w+ Timeback with \w+ and have (\w+) work (after school|over the weekend) to get all rings closed\./, "Please have $1 close all rings $2."),
    t => t.replace(/ I am so proud of \w+!/, ""),
    t => t.replace(/Please remind .+? that (\w+) can check companion keep for Planet Jp and other rewards!/, (x, w) => cap(w) + " can check Companion Keep for Planet Jp rewards!"),
    t => t.replace(/ core subjects \([^)]*\)/, " core subjects"),
    t => t.replace(/ to meet \w+ (daily|weekly) goal of (\d+)XP/, " to reach $2XP"),
    t => t.replace(/ Please have \w+ work (after school|over the weekend)\./, "")
  ];
  for (const f of steps) { if (m.length <= CU_MAX) break; m = f(m); }
  return m;
}
// one student → { type, meta, msg }
export function cuNote(st, cls, date, mode, K) {
  const name = noteName(st, K), p = pronounSet(((cls && cls.pron) || {})[st.id]), sig = SIG(), goal = (cls && Number(cls.goal)) || 120;
  const D = mode !== "week" ? dayInfo(st, cls, date) : null, W = mode !== "day" ? weekInfo(st, cls, date) : null;
  const dc = D ? (D.xp < goal ? "notHit" : D.shortfalls.length ? "hitMissingCore" : "fullyDone") : null;
  const wc = W ? (W.xp < W.goal ? "notHit" : W.shortfalls.length ? "hitMissingCore" : "fullyDone") : null;
  let msg, type = "nudge", meta, xpL;
  if (D && W) {
    xpL = D.xp + " today · " + W.xp + " this week"; const wHit = wc === "fullyDone";
    if (dc === "fullyDone" && wHit) { msg = weeklyDone(name, W.xp, p, W.rings, sig); type = "praise"; meta = "hit both goals: shoutout"; }
    else if (dc === "fullyDone") { msg = weeklyReminder(dailyDone(name, D.xp, p, D.rings, sig), W.goal, p, sig); meta = "hit today, behind for the week"; }
    else if (dc === "hitMissingCore" && wHit) { msg = dailyHitMissingCore(name, D.xp, goal, p, D.shortfalls, D.rd, sig); meta = "week done, a ring still open today"; }
    else if (dc === "hitMissingCore") { msg = weeklyReminder(dailyHitMissingCore(name, D.xp, goal, p, D.shortfalls, D.rd, sig), W.goal, p, sig); meta = "a ring open today, behind for the week"; }
    else if (wHit) { msg = dailyNotHit(name, D.xp, p, goal, D.shortfalls, D.rd, sig); meta = "week done, still needs today"; }
    else { msg = weeklyReminder(dailyNotHit(name, D.xp, p, goal, D.shortfalls, D.rd, sig), W.goal, p, sig); meta = "behind today and for the week"; }
  } else if (D) {
    xpL = D.xp + " today";
    if (dc === "fullyDone") { msg = dailyDone(name, D.xp, p, D.rings, sig); type = "praise"; meta = "hit today: shoutout"; }
    else if (dc === "hitMissingCore") { msg = dailyHitMissingCore(name, D.xp, goal, p, D.shortfalls, D.rd, sig); meta = "hit " + goal + ", a ring still open"; }
    else { msg = dailyNotHit(name, D.xp, p, goal, D.shortfalls, D.rd, sig); meta = "not at " + goal + " yet"; }
  } else {
    xpL = W.xp + " this week";
    if (wc === "fullyDone") { msg = weeklyDone(name, W.xp, p, W.rings, sig); type = "praise"; meta = "hit the week: shoutout"; }
    else if (wc === "hitMissingCore") { msg = weeklyHitMissingCore(name, W.xp, W.goal, p, W.shortfalls, W.rw, sig); meta = "hit " + W.goal + ", a subject still short"; }
    else { msg = weeklyNotHit(name, W.xp, p, W.goal, W.shortfalls, W.rw, sig); meta = "not at " + W.goal + " yet"; }
  }
  msg = fit(msg);
  return { id: st.id, name, full: full(st), type, meta, xpL, msg, pron: ((cls && cls.pron) || {})[st.id] || "they" };
}

// ---------- the tab ----------
let notes = [];
export function catchUpTab(students, cls) {
  const date = ui.date || azToday(), K = kids(students), off = ((cls && cls.offDays) || {})[date];
  notes = K.map(s => cuNote(s, cls, date, ui.mode, K));
  const nN = notes.filter(n => n.type === "nudge").length, pN = notes.length - nN;
  const mb = (k, l) => '<button class="btn small ' + (ui.mode === k ? "gold" : "ghost") + '" data-cu="mode:' + k + '">' + l + "</button>";
  let h = '<div class="card cucard"><div class="card-head"><h2>\u{1F4DD} Catch-Up Notes</h2><span class="fact"><b>' + nN + "</b> nudge" + (nN === 1 ? "" : "s") + " · <b>" + pN + "</b> shoutout" + (pN === 1 ? "" : "s") + "</span></div>" +
    '<p class="small" style="margin:0 0 8px;">Straight from Companion Keep: XP and rings (with each student’s replacement subjects), live during the day. Edit any note before copying.</p>' +
    '<div class="row cubar" style="gap:8px;flex-wrap:wrap;align-items:center;">' + mb("day", "\u{1F4C5} Daily") + mb("week", "\u{1F5D3}️ Weekly") + mb("both", "\u{1F4C5}+\u{1F5D3}️ Both") +
    '<label class="small">Day <input type="date" data-cu-date value="' + esc(date) + '" class="mxin"></label>' +
    '<label class="small">Sign as <input data-cu-sig value="' + esc(SIG()) + '" class="mxin" style="width:130px;"></label>' +
    '<button class="btn small" data-cu="all">\u{1F4CB} Copy all notes</button><button class="btn small ghost" data-cu="nudges">Copy just the nudges</button></div>' +
    (off ? '<p class="small" style="color:#C9302C;margin:8px 0 0;"><b>\u{1F3D6}️ ' + esc(date) + " is a day off on your calendar.</b> Daily notes may not make sense for it.</p>" : "") +
    '<div class="cugrid">' + notes.map((n, i) => '<div class="cunote ' + n.type + '"><div class="cuhead"><b>' + esc(n.full) + '</b><select data-cu-pron="' + esc(n.id) + '" title="Pronouns (saved)">' +
      [["he", "he/him"], ["she", "she/her"], ["they", "they/them"]].map(([v, l]) => '<option value="' + v + '"' + (n.pron === v ? " selected" : "") + ">" + l + "</option>").join("") + "</select></div>" +
      '<small class="cumeta">' + esc(n.xpL) + " XP · " + esc(n.meta) + '</small><textarea id="cuMsg' + i + '" rows="6">' + esc(n.msg) + '</textarea><div class="cufoot"><span class="cuok" id="cuOk' + i + '"></span><small class="culen' + (n.msg.length > CU_MAX ? " over" : "") + '" id="cuLen' + i + '">' + n.msg.length + "/" + CU_MAX + '</small><button class="btn small ' + (n.type === "praise" ? "" : "gold") + '" data-cu="copy:' + i + '">Copy</button></div></div>').join("") + "</div>" +
    (K.length ? "" : '<p class="lede">No students with companions yet.</p>') + "</div>";
  return h;
}
function copyText(t, done) {
  const ok = () => { try { done(); } catch (e) {} };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, () => { if (legacy(t)) ok(); else alert("Couldn’t copy automatically. Select the text and press Ctrl+C."); });
  else if (legacy(t)) ok();
}
function legacy(t) { const a = document.createElement("textarea"); a.value = t; a.style.position = "fixed"; a.style.left = "-9999px"; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); return ok; }
const curText = i => { const e = document.getElementById("cuMsg" + i); return e ? e.value : (notes[i] || {}).msg || ""; };
if (typeof document !== "undefined") {
  document.addEventListener("click", ev => {
    const b = ev.target.closest && ev.target.closest("[data-cu]"); if (!b || !TC) return;
    const [a, v] = b.dataset.cu.split(":");
    if (a === "mode") { ui.mode = v; try { localStorage.setItem("ck-cu-mode", v); } catch (e) {} TC.rerender(); return; }
    if (a === "copy") { const i = Number(v); copyText(curText(i), () => { const o = document.getElementById("cuOk" + i); if (o) { o.textContent = "Copied!"; setTimeout(() => { o.textContent = ""; }, 1400); } }); return; }
    if (a === "all" || a === "nudges") { const L = notes.map((n, i) => [n, curText(i)]).filter(([n]) => a === "all" || n.type === "nudge"); if (!L.length) return;
      copyText(L.map(([n, t]) => n.name + ":\n" + t).join("\n\n"), () => TC.flash("\u{1F4CB} Copied " + L.length + " note" + (L.length === 1 ? "" : "s") + ".", true)); }
  });
  // live character count while she edits a note
  document.addEventListener("input", ev => { const t = ev.target; if (!t || !t.id || !/^cuMsg\d+$/.test(t.id)) return; const c = document.getElementById("cuLen" + t.id.slice(5)); if (c) { c.textContent = t.value.length + "/" + CU_MAX; c.classList.toggle("over", t.value.length > CU_MAX); } });
  document.addEventListener("change", ev => {
    const t = ev.target; if (!TC || !t || !t.matches) return;
    if (t.matches("[data-cu-date]")) { ui.date = t.value || ""; TC.rerender(); return; }
    if (t.matches("[data-cu-sig]")) { ui.sig = String(t.value || "").trim().slice(0, 60); try { localStorage.setItem("ck-cu-sig", ui.sig); } catch (e) {} TC.rerender(); return; }
    if (t.matches("[data-cu-pron]")) { const id = t.dataset.cuPron, v = ["he", "she", "they"].includes(t.value) ? t.value : "they"; TC.save({ ["pron." + id]: v }); }
  });
}
