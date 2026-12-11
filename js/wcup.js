/* ---------- 🏆❄️ Winter Class Cup (Dec 1–17, 2026, Ms. Ariana / Unbound) ----------
   All 8 Unbound classes. Each school day, classes in a match score 3 categories from the day's numbers:
   ① Show up: % of the active roster on time + fully present AM and PM ② Hit 120 XP: % at 120+ ③ Class XP: total XP
   (Fridays add weekend XP up to Sunday 2 pm AZ). 3-class match: 2 / 1 / 0 points per category, 2-class: 2 / 0, ties share.
   Dec 1–7: 5 seeding days (fixed matchups). Seeds = point totals (ties: avg 120 %, avg attendance %, total XP, draw).
   Dec 8–16: double-elimination bracket A–O. Dec 17: winners announced.
   Data: the console reads the shared Google Sheet (gviz CSV, public link) and saves only the daily numbers on the class doc:
   cls.wcup = { at, d: { "2026-12-01": { Kennedy: [roster, fullAMPM, at120, schoolXP, weekendXP] } } }  (one write when they change).
   Everything else (scores, seeds, bracket, champion) is worked out on each screen from those numbers. */
import { esc } from "./game.js?v=20261209o";
import { azToday } from "./collect.js?v=20261209o";
import { realDay } from "./doors.js?v=20261209o";   // Dec 2: a teacher-marked "Full day" counts its REAL XP here

export const WC_SHEET = "1Nm8huiKnOxO85wgn6qhlim0jEWX6k_n3FqSMMVVEkaE";
export const WC_CLASSES = ["Kennedy", "Kameryn", "Ariana", "Kristen", "Hasina", "Katy", "Erica", "Paola"];
export const WC_ME = "Ariana";
const SEED_DAYS = { "2026-12-01": [["Kennedy", "Kameryn", "Ariana"], ["Kristen", "Hasina", "Katy"], ["Erica", "Paola"]],
  "2026-12-02": [["Kennedy", "Ariana", "Kristen"], ["Kameryn", "Erica", "Paola"], ["Hasina", "Katy"]],
  "2026-12-03": [["Kameryn", "Katy", "Erica"], ["Ariana", "Kristen", "Paola"], ["Kennedy", "Hasina"]],
  "2026-12-04": [["Kennedy", "Katy", "Paola"], ["Ariana", "Hasina", "Erica"], ["Kameryn", "Kristen"]],
  "2026-12-07": [["Kennedy", "Kristen", "Erica"], ["Kameryn", "Hasina", "Paola"], ["Ariana", "Katy"]] };
const FRIDAYS = { "2026-12-04": 1, "2026-12-11": 1 };
// the bracket: [match, date, side A, side B]; "S1" = seed 1, "WA" = winner of A, "LA" = loser of A
const BR = [["A", "2026-12-08", "S1", "S8"], ["B", "2026-12-08", "S4", "S5"], ["C", "2026-12-08", "S2", "S7"], ["D", "2026-12-08", "S3", "S6"],
  ["E", "2026-12-09", "WA", "WB"], ["F", "2026-12-09", "WC", "WD"], ["G", "2026-12-09", "LA", "LB"], ["H", "2026-12-09", "LC", "LD"],
  ["I", "2026-12-10", "WG", "LF"], ["J", "2026-12-10", "WH", "LE"], ["K", "2026-12-11", "WE", "WF"], ["L", "2026-12-11", "WI", "WJ"],
  ["M", "2026-12-14", "WL", "LK"], ["N", "2026-12-15", "WK", "WM"], ["O", "2026-12-16", "WK", "WM"]];
const BR_NAME = { A: "Upper round 1", B: "Upper round 1", C: "Upper round 1", D: "Upper round 1", E: "Upper semifinal", F: "Upper semifinal",
  G: "Lower round 1", H: "Lower round 1", I: "Lower round 2", J: "Lower round 2", K: "Upper final", L: "Lower semifinal", M: "Lower final", N: "Grand final", O: "Deciding final" };
// 🛑 Dec 11 (Ms. Ariana): the Winter Cup is over: turned off everywhere (console card, Morning/Afternoon mode step, student banner,
// projector, and the sheet pull). Saved results stay in cls.wcup untouched. Set WC_OFF = false to bring it back.
export const WC_OFF = true;
export const wcOn = d => { if (WC_OFF) return false; d = d || azToday(); return d >= "2026-11-30" && d <= "2026-12-18"; };
const MON = { Nov: 11, Dec: 12, Jan: 1 };
const isoOf = s => { const m = String(s || "").match(/([A-Z][a-z]{2})\s+(\d{1,2})/); if (!m || !MON[m[1]]) return ""; return "2026-" + String(MON[m[1]]).padStart(2, "0") + "-" + m[2].padStart(2, "0"); };
const nice = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

/* ---------- reading the sheet (console only) ---------- */
function csv(text) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(f); f = ""; } else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; } else f += c; }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
const num = v => { const n = Number(String(v || "").replace(/[,%\s]/g, "")); return String(v || "").trim() === "" || isNaN(n) ? null : n; };
// rows look like: "Tue, Dec 1","Kennedy","27","<full AM+PM>","<at 120>","<school XP>","<weekend XP>"
export function parseSheet(text) {
  const d = {}, rows = /\t/.test(text) ? String(text).split(/\r?\n/).map(l => l.split("\t")) : csv(text);   // pasted from the sheet = tabs
  rows.forEach(r => { const iso = isoOf(r[0]), c = String(r[1] || "").trim(); if (!iso || !WC_CLASSES.includes(c)) return;
    // 🩹 Dec 10 (Ms. Ariana): "the attendance looked off". The sheet's own Attendance % leaves out EXCUSED students
    // (Full AM+PM ÷ roster − excused, and there's no excused column), and from Dec 8 its XP category is the AVERAGE XP per
    // student. So we read the sheet's own worked-out columns too: H = attendance (0–1), I = 120+ rate, J = the XP it scores.
    const v = [num(r[2]), num(r[3]), num(r[4]), num(r[5]), num(r[6]), num(r[7]), num(r[8]), num(r[9])]; if (v[0] == null) return;
    while (v.length > 5 && v[v.length - 1] == null) v.pop();
    (d[iso] = d[iso] || {})[c] = v; });
  return d;
}
export async function fetchSheet() {
  const r = await fetch("https://docs.google.com/spreadsheets/d/" + WC_SHEET + "/gviz/tq?tqx=out:csv&gid=0&t=" + Date.now());
  if (!r.ok) throw new Error("the sheet said " + r.status); return parseSheet(await r.text());
}

/* ---------- scoring ---------- */
const pct = x => x == null ? null : (Math.abs(x) <= 1.5 ? x * 100 : x);   // the sheet sends 0.8 (or "80%" when pasted)
const stats = (W, d, c) => { const v = (((W && W.d) || {})[d] || {})[c]; if (!v || !v[0] || v[1] == null || v[2] == null || v[3] == null) return null;
  if (v[5] != null && v[6] != null && v[7] != null) return { att: pct(v[5]), x120: pct(v[6]), xp: v[7], roster: v[0], off: true };   // the sheet's own numbers
  return { att: v[1] / v[0] * 100, x120: v[2] / v[0] * 100, xp: v[3] + (FRIDAYS[d] ? (v[4] || 0) : 0), roster: v[0] }; };
const CATS = [["att", "\u{1F64B} Show up", s => Math.round(s.att) + "%"], ["x120", "⭐ Hit 120 XP", s => Math.round(s.x120) + "%"], ["xp", "\u{1F4AA} Class XP", s => s.xp < 1000 ? (Math.round(s.xp * 10) / 10) + " XP each" : Math.round(s.xp).toLocaleString() + " XP"]];
function scoreMatch(W, d, list) {
  const S = list.map(c => ({ c, s: stats(W, d, c) })); if (S.some(x => !x.s)) return { d, list, ready: false };
  const P = list.length === 3 ? [2, 1, 0] : [2, 0], pts = {}, cat = {}; list.forEach(c => { pts[c] = 0; cat[c] = {}; });
  CATS.forEach(([k]) => { const o = S.slice().sort((a, b) => b.s[k] - a.s[k]); let i = 0;
    while (i < o.length) { let j = i; while (j + 1 < o.length && Math.abs(o[j + 1].s[k] - o[i].s[k]) < 1e-9) j++;
      let sum = 0; for (let t = i; t <= j; t++) sum += P[t]; const each = sum / (j - i + 1); for (let t = i; t <= j; t++) { pts[o[t].c] += each; cat[o[t].c][k] = each; } i = j + 1; } });
  return { d, list, ready: true, S, pts, cat };
}
export function wcState(W) {
  const out = { days: [], seeds: null, br: {}, champ: null, second: null, third: null };
  // seeding
  const tot = {}; WC_CLASSES.forEach(c => { tot[c] = { c, pts: 0, n: 0, x120: 0, att: 0, xp: 0 }; });
  let seedDone = true;
  Object.keys(SEED_DAYS).forEach(d => { const ms = SEED_DAYS[d].map(l => scoreMatch(W, d, l)); out.days.push({ d, ms });
    ms.forEach(m => { if (!m.ready) { seedDone = false; return; } m.S.forEach(x => { const t = tot[x.c]; t.pts += m.pts[x.c]; t.n++; t.x120 += x.s.x120; t.att += x.s.att; t.xp += x.s.xp; }); }); });
  const draw = (W && W.draw) || WC_CLASSES;
  out.table = Object.values(tot).sort((a, b) => b.pts - a.pts || (b.x120 / (b.n || 1)) - (a.x120 / (a.n || 1)) || (b.att / (b.n || 1)) - (a.att / (a.n || 1)) || b.xp - a.xp || draw.indexOf(a.c) - draw.indexOf(b.c));
  if (!seedDone) return out;
  out.seeds = out.table.map(t => t.c); const seedOf = c => out.seeds.indexOf(c) + 1;
  // bracket
  const who = ref => { if (ref[0] === "S") return out.seeds[Number(ref.slice(1)) - 1]; const m = out.br[ref.slice(1)]; return m && m.win ? (ref[0] === "W" ? m.win : m.lose) : null; };
  for (const [k, d, a, b] of BR) {
    if (k === "O" && !(out.br.N && out.br.N.win && out.br.N.win === out.br.N.b)) { out.br.O = { k, d, skip: !!(out.br.N && out.br.N.win), a: null, b: null }; continue; }
    const A = who(a), B = who(b), m = { k, d, a: A, b: B };
    if (A && B) { const r = scoreMatch(W, d, [A, B]); Object.assign(m, r);
      if (r.ready) { const ka = [r.pts[A], r.S[0].s.x120, r.S[0].s.att, r.S[0].s.xp, -seedOf(A)], kb = [r.pts[B], r.S[1].s.x120, r.S[1].s.att, r.S[1].s.xp, -seedOf(B)];
        let i = 0; while (i < 5 && ka[i] === kb[i]) i++; const aw = i < 5 && ka[i] > kb[i]; m.win = aw ? A : B; m.lose = aw ? B : A; } }
    out.br[k] = m;
  }
  const N = out.br.N, O = out.br.O, M = out.br.M;
  if (N && N.win) { if (N.win === N.a) { out.champ = N.a; out.second = N.b; } else if (O && O.win) { out.champ = O.win; out.second = O.lose; } }
  if (M && M.lose) out.third = M.lose;
  return out;
}
// the match a class plays on day d (seeding or bracket)
export function matchOn(st, d, c) {
  const day = st.days.find(x => x.d === d); if (day) return day.ms.find(m => m.list.includes(c)) || null;
  return Object.values(st.br).find(m => m.d === d && (m.a === c || m.b === c)) || null;
}
const lastPlayed = (st, c, before) => { let best = null;
  st.days.forEach(day => day.ms.forEach(m => { if (m.ready && m.list.includes(c) && m.d < before && (!best || m.d > best.d)) best = m; }));
  Object.values(st.br).forEach(m => { if (m.ready && (m.a === c || m.b === c) && m.d < before && (!best || m.d > best.d)) best = m; }); return best; };

/* ---------- drawing ---------- */
const crest = c => '<span class="wcname' + (c === WC_ME ? " me" : "") + '">' + esc(c || "?") + "</span>";
function matchCard(m, big, title) {
  if (!m) return "";
  const list = m.list || [m.a, m.b], head = '<div class="wcmhead"><b>' + esc(title || (m.k ? "Match " + m.k + " · " + BR_NAME[m.k] : "Seeding match")) + "</b><small>" + nice(m.d) + (FRIDAYS[m.d] ? " · + weekend XP to Sun 2 pm" : "") + "</small></div>";
  if (!list[0] || !list[1]) return '<div class="wcmatch wait">' + head + '<p>Waiting for earlier matches…</p></div>';
  if (!m.ready) return '<div class="wcmatch wait' + (big ? " big" : "") + '">' + head + '<div class="wcvs">' + list.map(crest).join('<i>vs</i>') + "</div><p>❄️ Scores come in the next morning.</p></div>";
  const win = m.win || list.slice().sort((a, b) => m.pts[b] - m.pts[a])[0], max = {}; CATS.forEach(([k]) => { max[k] = Math.max(...m.S.map(x => x.s[k])) || 1; });
  return '<div class="wcmatch done' + (big ? " big" : "") + '">' + head + '<div class="wcrows">' + m.S.map(x => '<div class="wcrow' + (x.c === win ? " win" : "") + (x.c === WC_ME ? " me" : "") + '">' +
    '<div class="wcrname">' + (x.c === win ? "\u{1F3C6} " : "") + esc(x.c) + "<b>" + (+m.pts[x.c].toFixed(1)) + " pts</b></div>" +
    CATS.map(([k, n, f]) => '<div class="wcbar"><small>' + n + " · " + f(x.s) + (m.cat[x.c][k] ? " · +" + (+m.cat[x.c][k].toFixed(1)) : "") + '</small><span><i style="width:' + Math.max(3, x.s[k] / max[k] * 100).toFixed(1) + '%"></i></span></div>').join("") + "</div>").join("") + "</div></div>";
}
function bracketHTML(st) {
  if (!st.seeds) return '<p class="wcnote">❄️ The bracket fills in once the 5 seeding days are scored (Dec 7).</p>';
  const cell = k => { const m = st.br[k]; if (!m) return ""; if (m.skip) return '<div class="wcb skip"><small>' + k + "</small>Not needed</div>";
    const side = c => '<span class="' + (m.win === c ? "w" : m.lose === c ? "l" : "") + (c === WC_ME ? " me" : "") + '">' + (c ? esc(c) + (st.seeds.indexOf(c) >= 0 ? "<sup>" + (st.seeds.indexOf(c) + 1) + "</sup>" : "") : "…") + "</span>";
    return '<div class="wcb' + (m.win ? " done" : "") + '"><small>' + k + " · " + nice(m.d).replace(/^\w+, /, "") + "</small>" + side(m.a) + side(m.b) + "</div>"; };
  const col = (t, ks) => '<div class="wcbcol"><h4>' + t + "</h4>" + ks.map(cell).join("") + "</div>";
  return '<div class="wcbr"><div class="wcbrow up"><h3>⬆️ Upper bracket</h3><div class="wcbcols">' + col("Round 1", ["A", "B", "C", "D"]) + col("Semifinals", ["E", "F"]) + col("Upper final", ["K"]) + col("Grand final", ["N", "O"]) + "</div></div>" +
    '<div class="wcbrow low"><h3>⬇️ Lower bracket <small>(second loss = out)</small></h3><div class="wcbcols">' + col("Round 1", ["G", "H"]) + col("Round 2", ["I", "J"]) + col("Semifinal", ["L"]) + col("Lower final", ["M"]) + "</div></div></div>";
}
function tableHTML(st) {
  return '<table class="wctable"><tr><th>#</th><th>Class</th><th>Points</th><th>Avg 120 XP</th><th>Avg show up</th><th>XP</th></tr>' + st.table.map((t, i) =>
    '<tr class="' + (t.c === WC_ME ? "me" : "") + '"><td>' + (i + 1) + "</td><td>" + esc(t.c) + "</td><td><b>" + (+t.pts.toFixed(1)) + "</b></td><td>" + (t.n ? Math.round(t.x120 / t.n) + "%" : "–") + "</td><td>" + (t.n ? Math.round(t.att / t.n) + "%" : "–") + "</td><td>" + Math.round(t.xp).toLocaleString() + "</td></tr>").join("") + "</table>";
}
const snow = n => { let h = '<div class="wcsnow" aria-hidden="true">'; for (let i = 0; i < n; i++) h += '<i style="left:' + ((i * 37) % 100) + "%;animation-duration:" + (6 + (i * 13) % 7) + "s;animation-delay:-" + ((i * 7) % 9) + "s;font-size:" + (10 + (i * 5) % 14) + 'px">❄</i>'; return h + "</div>"; };
function headline(st, d) {
  if (st.champ) return "\u{1F3C6} " + esc(st.champ) + " won the Winter Cup!";
  if (d < "2026-12-01") return "The Winter Class Cup starts tomorrow!";
  if (d <= "2026-12-07") return "Seeding days: every class plays every day!";
  if (d <= "2026-12-16") return "Championship bracket: two losses and you’re out!";
  return "Winter Cup winners!";
}
// 🎨 art (Ms. Ariana, Nov 30): assets/wcup/*. Until a picture is uploaded the emoji / existing art shows.
const WA = "assets/wcup/";
const pic = (f, alt, fb, cls) => '<img class="' + (cls || "") + '" src="' + WA + f + '.webp" alt="' + alt + '" onerror="' + (fb && fb.indexOf(".webp") > 0 ? "this.onerror=null;this.src='" + fb + "'" : "this.replaceWith(Object.assign(document.createElement('span'),{className:'" + (cls || "") + " emo',textContent:'" + fb + "'}))") + '">';
const CATIC = { att: ["ic-showup", "\u{1F64B}", "Showed up (AM + PM)"], x120: ["ic-120", "⭐", "Hit 120 XP"], xp: ["ic-xp", "\u{1F4AA}", "Class XP total"] };
const winnerOf = m => m && m.ready ? (m.win || (m.list || [m.a, m.b]).slice().sort((a, b) => m.pts[b] - m.pts[a])[0]) : null;
const alive = (st, c) => { let L = 0; Object.values(st.br).forEach(m => { if (m.lose === c) L++; }); return L; };
// 🎙️ Commander JP calls the Cup (it's his competition)
function jpSays(st, d, today, last) {
  const vs = m => (m.list || [m.a, m.b]).filter(c => c && c !== WC_ME).join(" and ");
  if (st.champ === WC_ME) return ["ARIANA’S CLASS WINS THE WINTER CUP!", "Ms. Ariana’s class takes the whole thing! I’m SO proud of you!"];
  if (st.champ) return [esc(st.champ) + "’s class wins the Winter Cup!", "What a championship! Thank you for every 120 and every on-time morning."];
  if (d < "2026-12-01") return ["Welcome to MY Winter Class Cup!", "Every class in Unbound plays. Show up, hit 120 XP and earn XP together!"];
  const L = st.seeds ? alive(st, WC_ME) : 0, lw = winnerOf(last), out = [];
  if (st.seeds && L >= 2) return ["Ariana’s championship run is over… for now.", "Hold your heads high! Keep hitting 120 and grabbing daily shout-outs."];
  if (last && last.ready) out.push(lw === WC_ME ? "WHAT A WIN! Ariana took " + (+last.pts[WC_ME].toFixed(1)) + " of " + (last.list || [1, 1]).length * 2 + " points!" : "Tough one yesterday. Every day starts fresh!");
  if (today && (today.list || [today.a, today.b]).every(Boolean)) out.push("Today: Ariana vs " + esc(vs(today)) + ". " + (st.seeds && L === 1 ? "One more loss and Ariana is out. Let’s GO!" : "Show up for AM + PM and hit 120 XP!"));
  else if (st.seeds && d <= "2026-12-16") out.push("No match for Ariana today, but every 120 still counts!");
  if (!out.length) out.push("Seeding days: every class plays every day!");
  if (out.length < 2) out.push(st.seeds ? "Ariana is the #" + (st.seeds.indexOf(WC_ME) + 1) + " seed. One loss is NOT the end!" : "Most points after 5 days gets the best seed!");
  return out;
}
// a match, simply: each class is a column with big points; each category shows who won it
function bigMatch(m, title, screen) {
  if (!m) return ""; const list = (m.list || [m.a, m.b]);
  const head = '<div class="wch2">' + title + "<small>" + nice(m.d) + (m.k ? " · " + BR_NAME[m.k] : "") + "</small></div>";
  if (!list[0] || !list[1]) return '<div class="wcbox">' + head + '<p class="wcbig">Waiting for earlier matches…</p></div>';
  const w = winnerOf(m);
  return '<div class="wcbox' + (m.ready ? " done" : "") + '">' + head + '<div class="wcteams n' + list.length + '">' + list.map((c, i) => {
      const x = m.ready ? m.S.find(y => y.c === c) : null;
      return (i ? '<div class="wcvsx">' + pic("wc-vs", "VS", "", "wcvsimg") + "</div>" : "") + '<div class="wcteam' + (c === WC_ME ? " me" : "") + (m.ready && c === w ? " win" : "") + '">' + (m.ready && c === w ? '<span class="wccrown">\u{1F451}</span>' : "") +
        "<b>" + esc(c) + "</b>" + (m.ready ? '<div class="wcpts"><span>' + (+m.pts[c].toFixed(1)) + "</span><small>points</small></div>" + CATS.map(([k, , f]) => { const mxv = Math.max(1, ...list.map(cc => { const y = m.S.find(z => z.c === cc); return y ? Number(y.s[k]) || 0 : 0; })), pc = k === "xp" ? (Number(x.s.xp) || 0) / mxv * 100 : Math.min(100, Number(x.s[k]) || 0);
          return '<div class="wccat' + (m.cat[c][k] >= 2 ? " top" : "") + '"><i class="wcfill" style="width:' + pc.toFixed(1) + '%"></i>' + pic(CATIC[k][0], "", CATIC[k][1], "wcic") + '<em class="wccl">' + CATIC[k][2] + "</em><span>" + f(x.s) + "</span></div>"; }).join("") : "") + "</div>"; }).join("") + "</div>" +
    (m.ready ? "" : '<p class="wchint">❄️ The score comes in tomorrow morning.</p>') + "</div>";
}
function pathHTML(st) {   // our road through the bracket, in plain words
  const mine = Object.values(st.br).filter(m => m.a === WC_ME || m.b === WC_ME).sort((a, b) => a.d.localeCompare(b.d));
  return '<div class="wcpath">' + mine.map(m => { const o = m.a === WC_ME ? m.b : m.a, res = m.win ? (m.win === WC_ME ? "won" : "lost") : "next";
    return '<div class="wcstep ' + res + '"><small>' + nice(m.d) + " · " + BR_NAME[m.k] + "</small><b>vs " + esc(o || "…") + "</b><span>" + (res === "won" ? "✅ WON" : res === "lost" ? "❌ lost" : "⏳ coming up") + "</span></div>"; }).join("") + "</div>";
}
// the student's page (an overlay) and the Morning mode big screen share this
/* ❄️ Dec 2 (Ms. Ariana): "Beat yesterday's best": our class XP so far today (live, from the students' own day totals)
   filling a frosty ice tube toward the highest class XP from the last school day in the sheet (school XP, no weekend). */
function chaseHTML(cls, students, d) {
  const W = (cls && cls.wcup && cls.wcup.d) || {}, prev = Object.keys(W).filter(x => x < d).sort().pop(); if (!prev) return "";
  const rows = Object.entries(W[prev]).map(([c, v]) => ({ c, xp: Number(v && v[3]) || 0 })).filter(r => r.xp > 0).sort((a, b) => b.xp - a.xp); if (!rows.length) return "";
  const top = rows[0], mine = rows.find(r => r.c === WC_ME), kids = (students || []).filter(s => !s.isTeacher && s.companionId);
  const now = Math.round(kids.reduce((n, s) => { const h = realDay(((s.xpHist || {})[d]) || {}) || {}; return n + Math.max(Number(h.d) || 0, Number(h.l) || 0); }, 0));   // 🩹 Dec 2: "Full day" marks don't add XP to the class total
  const goal = top.c === WC_ME && rows[1] ? Math.max(top.xp, 1) : top.xp, pct = Math.min(100, now / goal * 100), beat = now > goal, minePct = mine ? Math.min(100, mine.xp / goal * 100) : 0;
  const day = new Date(prev + "T12:00:00").toLocaleDateString("en-US", { weekday: "long" });
  return '<div class="wcchase' + (beat ? " beat" : "") + '"><div class="wcch2">' + pic("wc-ic-snowflake", "", "assets/wcup/ic-xp.webp", "wcic") + " BEAT " + esc(day.toUpperCase()) + "\u2019S BEST!" +
    "<small>" + (beat ? "\u{1F389} We passed it! Keep going!" : (goal - now).toLocaleString() + " XP to go") + "</small></div>" +
    '<div class="wcice"><span class="wcicefill" style="width:' + Math.max(2, pct).toFixed(1) + '%"><i class="wcshine"></i><i class="wcsnow"></i></span>' +
    (mine && top.c !== WC_ME ? '<span class="wcmark mine" style="left:' + minePct.toFixed(1) + '%"><b>Us ' + esc(day.slice(0, 3)) + "</b></span>" : "") +
    '<span class="wcmark goal"><b>' + pic("wc-trophy", "", "", "wcchmed") + " " + esc(top.c) + " " + top.xp.toLocaleString() + "</b></span>" +
    '<span class="wcnow">' + now.toLocaleString() + " XP today</span></div>" +
    '<div class="wcchrow">' + rows.slice(0, 3).map((r, i) => '<span class="' + (r.c === WC_ME ? "me" : "") + '">' + pic("wc-medal-" + (i + 1), "", ["\u{1F947}", "\u{1F948}", "\u{1F949}"][i], "wcchmed") + " " + esc(r.c) + " <b>" + r.xp.toLocaleString() + "</b></span>").join("") + "</div></div>";
}
export function wcPage(cls, students, opt) {
  opt = opt || {}; const W = cls && cls.wcup, st = wcState(W), d = azToday(), today = matchOn(st, d, WC_ME), last = lastPlayed(st, WC_ME, d);
  const seed = st.seeds ? st.seeds.indexOf(WC_ME) + 1 : st.table.some(t => t.n) ? st.table.findIndex(t => t.c === WC_ME) + 1 : 0;
  const goal = (cls && Number(cls.goal)) || 120, wd = new Date(d + "T12:00:00").getDay(), di = wd >= 1 && wd <= 5 ? wd - 1 : -1;
  const kids = (students || []).filter(s => !s.isTeacher && s.companionId), hit = di < 0 ? 0 : kids.filter(s => { const h = (s.xpHist || {})[d]; return h ? Math.max(Number((realDay(h) || {}).d) || 0, Number((realDay(h) || {}).l) || 0) >= goal : Number(((s.xp || [])[di])) >= goal; }).length;   // real XP, not a Full-day mark
  const say = jpSays(st, d, today, last), cheer = (last && winnerOf(last) === WC_ME) || st.champ === WC_ME;
  let h = '<div class="wcpage' + (opt.screen ? " screen" : "") + '">' + snow(opt.screen ? 46 : 30) +
    '<div class="wctop">' + '<div class="wctitlebox">' + pic("wc-title", "", "", "wctitle") + '<div class="wctitletxt"><small>UNBOUND · DEC 1–16</small><h1>Winter Class Cup</h1></div></div>' +
    '<div class="wcseed">' + pic("wc-trophy", "", "\u{1F3C6}", "wctrophy") + "<span><small>" + (st.seeds ? "ARIANA’S SEED" : seed ? "ARIANA’S RANK" : "OUR CLASS") + "</small><b>" + (seed ? "#" + seed : "Ariana") + "</b></span></div></div>" +
    '<div class="wcjp">' + pic(cheer ? "jp-announcer-cheer" : "jp-announcer", "Commander JP", "assets/planet/dome/" + (cheer ? "jp-cheer" : "jp-battle") + ".webp", "wcjpimg") +
    '<div class="wcbubble"><small>\u{1F399}️ COMMANDER JP</small>' + say.map((t, i) => "<p" + (i ? "" : ' class="lead"') + ">" + t + "</p>").join("") + "</div></div>" +
    (st.champ ? "" : chaseHTML(cls, students, d));
  if (st.champ) h += '<div class="wcpodium"><div class="p2">' + pic("wc-medal-2", "", "\u{1F948}", "wcmedal") + "<b>" + esc(st.second || "") + '</b></div><div class="p1">' + pic("wc-medal-1", "", "\u{1F947}", "wcmedal") + "<b>" + esc(st.champ) + '</b></div><div class="p3">' + pic("wc-medal-3", "", "\u{1F949}", "wcmedal") + "<b>" + esc(st.third || "") + "</b></div></div>";
  if (today && !st.champ) h += bigMatch(today, pic("wc-ic-match", "", "\u{1F3D2}", "wcic wch2ic") + " TODAY’S MATCH", opt.screen) +
    (di >= 0 ? '<div class="wclive"><b>' + pic("ic-120", "", "⭐", "wcic") + " Today so far: " + hit + " of " + kids.length + " in Ariana’s class at " + goal + ' XP</b><span><i style="width:' + (kids.length ? hit / kids.length * 100 : 0).toFixed(1) + '%"></i></span></div>' : "");
  if (last) h += bigMatch(last, winnerOf(last) === WC_ME ? "\u{1F389} ARIANA WON THE LAST MATCH!" : "LAST MATCH", opt.screen);
  if (st.seeds) h += '<div class="wcbox"><div class="wch2">\u{1F5FA}️ ARIANA’S ROAD TO THE CUP<small>first loss = comeback bracket · second loss = out</small></div>' + pathHTML(st) +
    (opt.screen ? '<div class="wcbrwrap">' + bracketHTML(st) + "</div>" : '<details class="wcmore"><summary>See the whole bracket</summary>' + bracketHTML(st) + "</details>") + "</div>";
  else h += '<div class="wcbox"><div class="wch2">\u{1F4CA} STANDINGS<small>most points after 5 days = best seed</small></div><div class="wcrank">' + st.table.map((t, i) =>
    '<div class="wcrk' + (t.c === WC_ME ? " me" : "") + '"><span class="n">' + (t.n ? i + 1 : "–") + "</span><b>" + esc(t.c) + "</b><span class=\"p\">" + (+t.pts.toFixed(1)) + " pts</span></div>").join("") + "</div></div>";
  h += '<div class="wcrules">' + Object.values(CATIC).map(([f, e, n]) => "<span>" + pic(f, "", e, "wcic") + "<b>" + n + "</b></span>").join("") + "</div>";
  if (!opt.screen) h += '<button class="btn gold wcclose" data-wc="close">Back</button>';
  return h + "</div>";
}
// the little banner on the student's Checklist
export function wcBanner(cls) {
  if (!wcOn() || !cls) return ""; const st = wcState(cls.wcup), d = azToday(), m = matchOn(st, d, WC_ME);
  const vs = m ? (m.list || [m.a, m.b]).filter(c => c && c !== WC_ME).join(" & ") : "";
  return '<button class="card wcbanner" data-wc="open">' + snow(10) + pic("wc-trophy", "", "\u{1F3C6}", "wcbcup") + '<img class="wcbjp" src="assets/wcup/jp-announcer.webp" alt="" onerror="this.onerror=null;this.src=\'assets/planet/dome/jp-cheer.webp\'"><span><b>Winter Class Cup</b><small>' + (st.champ ? esc(st.champ) + " won the cup!" : m ? "Today: Ariana vs " + esc(vs || "…") + " · every 120 XP counts!" : headline(st, d)) + '</small></span><span class="wcbgo">See it ➔</span></button>';
}
let root = null, ctxS = null;
export function wcSync(c) { ctxS = c; if (root && c) root.innerHTML = wcPage(c.cls, c.students); }
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-wc]"); if (!b) return;
  if (b.dataset.wc === "close") { if (root) root.remove(); root = null; return; }
  if (b.dataset.wc === "open" && ctxS) { root = document.createElement("div"); root.id = "wcroot"; root.innerHTML = wcPage(ctxS.cls, ctxS.students); document.body.appendChild(root); }
});

/* ---------- the console card (Daily tab) ---------- */
let TC = null, busy = false, lastTry = 0, msg = "";
export function wcConsole(c) { TC = c; }
export async function wcPull(force) {
  if (!TC || busy || !wcOn()) return; const cls = TC.cls(); if (!cls) return;
  if (!force && Date.now() - lastTry < 10 * 60e3) return; lastTry = Date.now(); busy = true;
  try { const d = await fetchSheet(), old = JSON.stringify((cls.wcup || {}).d || {}), nw = JSON.stringify(d);
    if (!Object.keys(d).length) msg = "The sheet opened but no daily numbers were found.";
    else if (old !== nw) { await TC.save({ "wcup.d": d, "wcup.at": new Date().toISOString() }); msg = "Updated from the sheet."; } else msg = "Up to date with the sheet.";
  } catch (e) { msg = "Couldn’t read the sheet (" + (e.message || e) + "). Make sure it’s shared “Anyone with the link can view”."; }
  busy = false; TC.render();
}
export function wcCard(cls) {
  if (!wcOn() || !cls) return ""; const st = wcState(cls.wcup), W = cls.wcup || {}, days = Object.keys(W.d || {}).filter(d => Object.keys(W.d[d]).some(c => W.d[d][c][1] != null)).length;
  const m = matchOn(st, azToday(), WC_ME);
  return '<div class="card wcadmin" id="wcCard"><div class="card-head"><h2>\u{1F3C6} Winter Class Cup</h2><span class="fact">' + (W.at ? "sheet read " + new Date(W.at).toLocaleString("en-US", { timeZone: "America/Phoenix", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "not read yet") + "</span></div>" +
    '<p class="small">Reads the shared Winter Cup sheet by itself when the console opens (and every 10 minutes while it’s open), and saves only the daily numbers. ' + days + " day" + (days === 1 ? "" : "s") + " scored so far. " + (st.seeds ? "Our seed: <b>#" + (st.seeds.indexOf(WC_ME) + 1) + "</b>." : "") + (st.champ ? " \u{1F3C6} Champion: <b>" + esc(st.champ) + "</b>." : "") + "</p>" +
    (m ? '<p class="small">Today: <b>' + (m.list || [m.a, m.b]).map(c => esc(c || "…")).join(" vs ") + "</b></p>" : "") +
    (msg ? '<p class="small muted">' + esc(msg) + "</p>" : "") + '<details class="small" style="margin:6px 0;"><summary>Can\u2019t read it? Paste the sheet instead</summary><p class="small muted">In the sheet press Ctrl+A, then Ctrl+C, and paste here.</p><textarea id="wcPaste" rows="3" style="width:100%"></textarea><button class="btn small" data-wct="paste">\u{1F4BE} Use what I pasted</button></details>' +
    '<div class="row" style="gap:6px;"><button class="btn small" data-wct="pull">\u{1F504} Read the sheet now</button><a class="btn small ghost" href="https://docs.google.com/spreadsheets/d/' + WC_SHEET + '/edit" target="_blank" rel="noopener">Open the sheet</a></div></div>';
}
if (typeof document !== "undefined") document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest("[data-wct]"); if (b && b.dataset.wct === "pull") wcPull(true);
  if (b && b.dataset.wct === "paste" && TC) { const d = parseSheet((document.getElementById("wcPaste") || {}).value || ""); if (!Object.keys(d).length) { msg = "I couldn\u2019t find the daily numbers in what you pasted."; return TC.render(); }
    TC.save({ "wcup.d": d, "wcup.at": new Date().toISOString() }).then(() => { msg = "Saved from what you pasted."; TC.render(); }); } });
