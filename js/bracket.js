/* ---------- 🏆 Bracket Battle (Dec 2, Ms. Ariana): a Morning mode game she turns on and off, right after her slides ----------
   1. ✍️ She types a prompt ("Best pizza topping?"). Students send an answer from their screen; answers pop onto the projector (no names).
   2. ✅ On the console she picks 4, 8 or 16 answers (or taps Random) and starts the bracket.
   3. ⚔️ One matchup at a time: two answers on the big screen, students vote on their own screen, live vote bars.
      She taps "Next matchup" to lock in the winner (a tie: she picks). Winners move on until one is left.
   4. 🏆 The champion answer fills the screen with confetti.
   Saved: the class doc cls.mmx.br = { on, id, q, ph: "submit" | "vote" | "done", e: [{ i: student id, t: answer }], m: matchup #, w: { matchup #: entry # } }
   Student: brs = { id, t } (their answer) and brv = { id, m, v } (their vote for matchup m). One small save per answer / vote.
   No new reads: the class doc + students the screens already watch. Names are never shown on the projector or student screens. */
import { esc } from "./game.js?v=20261208u";
import { azToday } from "./collect.js?v=20261208u";

export const br = cls => ((cls && cls.mmx) || {}).br || {};
/* 🗓️ Dec 2 (Ms. Ariana): plan it ahead, day by day. cls.mmx.brp = { "YYYY-MM-DD": { q, on } } (set the afternoon before).
   A day that's on gets a Bracket Battle step in Morning mode (before the slides); the console starts that day's bracket
   with its prompt the first time it opens that day (one save). Days with nothing planned (or turned off) have no step. */
export const brPlan = (cls, d) => ((((cls && cls.mmx) || {}).brp) || {})[d || azToday()] || null;
export const brOn = cls => { const P = brPlan(cls); return !!(P && P.on && P.q); };
const isoD = t => t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
function planDays(cls) { const off = (cls && cls.offDays) || {}, out = [], t = new Date(azToday() + "T12:00:00");
  for (let i = 0; i < 21 && out.length < 6; i++) { const iso = isoD(t), w = t.getDay(); if (w && w < 6 && !off[iso]) out.push(iso); t.setDate(t.getDate() + 1); } return out; }
let autoBusy = "";
export function brSync(cls) {   // the console: today's planned bracket starts once (a new id + its prompt)
  if (!TC || !cls) return; const d = azToday(), P = brPlan(cls, d), B = br(cls);
  if (!P || !P.on || !P.q || B.d === d || autoBusy === d) return; autoBusy = d;
  TC.save({ "mmx.br": { d, id: "br" + Date.now().toString(36), q: P.q, ph: "submit", e: [], m: 0, w: {}, hide: {} } }).catch(() => { autoBusy = ""; });
}
const SIZES = [4, 8, 16];
const clean = t => String(t || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 50);

// every matchup in order: round 1 pairs, then the winners' pairs, ... { a, b } are entry numbers (null = not decided yet)
export function matchups(B) {
  const e = B.e || [], w = B.w || {}, out = []; let cur = e.map((_, i) => i), idx = 0, round = 0;
  while (cur.length > 1) { const next = [];
    for (let j = 0; j < cur.length; j += 2) { const m = { n: idx, r: round, a: cur[j], b: cur[j + 1] }; out.push(m); next.push(w[idx] != null ? Number(w[idx]) : null); idx++; }
    cur = next; round++; }
  return out;
}
const rounds = n => Math.round(Math.log2(n || 1));
const roundName = (r, total) => { const left = total - r; return left === 1 ? "THE FINAL" : left === 2 ? "SEMIFINALS" : left === 3 ? "QUARTERFINALS" : "ROUND " + (r + 1); };
export function answers(cls, students) {
  const B = br(cls), hide = B.hide || {};
  return (students || []).filter(s => !s.isTeacher && s.brs && s.brs.id === B.id && clean(s.brs.t)).map(s => ({ id: s.id, n: s.name || "", t: clean(s.brs.t), hid: !!hide[s.id] }));
}
export function votes(cls, students) {
  const B = br(cls), n = { a: 0, b: 0 }, M = matchups(B)[B.m || 0]; if (!M) return n;
  (students || []).forEach(s => { const v = s.brv; if (v && v.id === B.id && v.m === (B.m || 0)) { if (Number(v.v) === M.a) n.a++; else if (Number(v.v) === M.b) n.b++; } });
  return n;
}
const txt = (B, i) => i == null ? "?" : esc(((B.e || [])[i] || {}).t || "?");

/* ---------- 📺 the big screen ---------- */
const confetti = () => '<div class="fsrconf" aria-hidden="true">' + Array.from({ length: 40 }, (_, i) => '<i style="left:' + ((i * 37) % 100) + "%;animation-delay:" + ((i * 97) % 1800) + "ms;background:" + ["#FFD34D", "#FF7AD9", "#7AE7FF", "#8BF08B", "#B08CFF"][i % 5] + '"></i>').join("") + "</div>";
/* 🏆 Dec 4 (Ms. Ariana): a real bracket. Every round is a column; each matchup sits exactly halfway between the two it came from,
   joined by gold elbow lines (lit up along the winners' path). The matchup being voted on glows; losers fade; the champion gets the trophy. */
function treeHTML(B, cur, just) {   // just = { r, i, n }: the answer that just moved on (it pops) and the matchup it came from (its line draws)
  const M = matchups(B), R = rounds((B.e || []).length), cols = R + 1, cw = 100 / cols, pad = cw * 0.07, w = B.w || {};
  const cy = (r, j) => { const cnt = Math.pow(2, R - r - 1); return (j + 0.5) / cnt * 100; };   // match centre (% of the tree height)
  let h = '<div class="brtree2" style="--n1:' + Math.pow(2, R - 1) + '">', lines = "";
  for (let r = 0; r < R; r++) {
    h += '<small class="brrt" style="left:' + (r * cw + cw / 2).toFixed(2) + '%">' + roundName(r, R) + "</small>";
    M.filter(m => m.r === r).forEach((m, j) => {
      const win = w[m.n] != null ? Number(w[m.n]) : null, y = cy(r, j), x0 = r * cw + pad, x1 = (r + 1) * cw - pad;
      const slot = i => '<span class="' + (win != null && win === i ? "won" : win != null && i != null ? "lost" : i == null ? "tbd" : "") + (just && just.r === r && just.i === i ? " just" : "") + '">' + (win != null && win === i ? "⭐ " : "") + txt(B, i) + "</span>";
      h += '<div class="brm2' + (m.n === cur ? " now" : "") + (win != null ? " decided" : "") + '" style="left:' + x0.toFixed(2) + "%;width:" + (x1 - x0).toFixed(2) + "%;--y:" + (y / 100).toFixed(4) + '">' + slot(m.a) + slot(m.b) + "</div>";
      // elbow to the next round (or to the champion box)
      const nx = (r + 1) * cw + pad, ny = r + 1 < R ? cy(r + 1, Math.floor(j / 2)) : 50, mid = (x1 + nx) / 2;
      lines += '<path class="' + (win != null ? "lit" : "") + (just && just.n === m.n ? " fresh" : "") + '" d="M' + x1.toFixed(2) + " " + y.toFixed(2) + " H" + mid.toFixed(2) + " V" + ny.toFixed(2) + " H" + nx.toFixed(2) + '"/>';
    });
  }
  const champ = w[M.length - 1], cx0 = R * cw + pad, cx1 = cols * cw - pad;
  h += '<small class="brrt" style="left:' + (R * cw + cw / 2).toFixed(2) + '%">CHAMPION</small>';
  h += '<div class="brchamp2' + (champ != null ? " won" : "") + (just && just.r === R ? " just" : "") + '" style="left:' + cx0.toFixed(2) + "%;width:" + (cx1 - cx0).toFixed(2) + '%"><img src="assets/bracket/trophy.webp" alt=""><b>' + (champ != null ? txt(B, Number(champ)) : "?") + "</b></div>";
  return h + '<svg class="brlines" viewBox="0 0 100 100" preserveAspectRatio="none">' + lines + "</svg></div>";
}
// 🔤 Dec 9: long answers get a smaller font so the card (and the vote bar under it) stays on the screen
const fitCls = t => { const n = String(t || "").replace(/<[^>]*>|&[a-z#0-9]+;/gi, "x").length; return n > 70 ? ' class="brlong3"' : n > 44 ? ' class="brlong2"' : n > 24 ? ' class="brlong1"' : ""; };
/* 🎚️ the vote bar: two sparkly fills (like the Checklist tubes) pushing against each other from both ends, a glowing star where they meet */
const voteBar = (pa, tot) => '<div class="brbar2"><span class="brfa" style="width:' + pa + '%"><i class="tshine"></i></span><span class="brfb" style="width:' + (100 - pa) + '%"><i class="tshine"></i></span>' +
  '<img class="brmeet" src="assets/ui/ck/twinkle.webp" alt="" style="left:' + pa + '%"><b class="brpa">' + (tot ? pa + "%" : "") + '</b><b class="brpb">' + (tot ? 100 - pa + "%" : "") + "</b></div>";
export function brScreen(cls, students) {
  const B = br(cls), q = esc(B.q || "Bracket Battle!");
  if (!B.ph || B.ph === "submit") { const A = answers(cls, students).filter(a => !a.hid);
    return '<div class="mxscreen brscreen"><div class="brhead"><span class="mxwtag">\u{1F3C6} BRACKET BATTLE</span><h1><span class="brttl">' + q + "</span></h1><p>Send your answer from your screen! <b>" + A.length + "</b> so far</p></div>" + '<img class="brhost" src="assets/bracket/host.webp" alt="">' +
      '<div class="brcloud">' + A.map((a, i) => '<span class="brbub c' + (i % 6) + '" style="--rot:' + (((i * 37) % 9) - 4) + 'deg">' + esc(a.t) + "</span>").join("") + "</div></div>"; }
  const M = matchups(B), total = rounds((B.e || []).length);
  if (B.ph === "done") { const w = (B.w || {})[M.length - 1];
    return '<div class="mxscreen brscreen brdone">' + confetti() + '<div class="brhead"><span class="mxwtag">\u{1F3C6} BRACKET BATTLE</span><h1><span class="brttl">' + q + "</span></h1></div>" +
      '<img class="brhost cheer" src="assets/bracket/host.webp" alt=""><div class="brwin"><img class="brburst" src="assets/battle/crit-burst.webp" alt=""><img class="brcrest" src="assets/bracket/trophy.webp" alt=""><small>THE CHAMPION</small><b>' + txt(B, w == null ? null : Number(w)) + "</b></div>" + treeHTML(B, -1) + "</div>"; }
  /* 📊 Dec 4 (Ms. Ariana): the bracket gets its own screen BETWEEN matchups. After she locks in a winner it fills the screen:
     the winner pops into its next spot, its gold line draws in, and "Up next" shows the coming matchup. She taps Start on the console. */
  if (B.ph === "tree") { const lw = B.lw != null ? Number(B.lw) : (B.m || 1) - 1, L = M[lw] || {}, wi = (B.w || {})[lw] != null ? Number((B.w || {})[lw]) : null, nx = M[B.m || 0];
    return '<div class="mxscreen brscreen brtreeph"><div class="brhead"><span class="mxwtag">\u{1F3C6} BRACKET BATTLE · THE BRACKET SO FAR</span><h1><span class="brttl">' + q + "</span></h1></div>" +
      '<div class="brmoves"><img src="assets/ui/ck/twinkle.webp" alt=""><b>' + txt(B, wi) + "</b> moves on!" + (nx ? '<small>Up next: ' + txt(B, nx.a) + " vs " + txt(B, nx.b) + " · " + roundName(nx.r, total) + "</small>" : "") + "</div>" +
      treeHTML(B, nx ? nx.n : -1, wi == null ? null : { r: (L.r || 0) + 1, i: wi, n: lw }) + "</div>"; }
  const m = M[B.m || 0] || M[0], V = votes(cls, students), tot = V.a + V.b, pa = tot ? Math.round(V.a / tot * 100) : 50;
  return '<div class="mxscreen brscreen"><div class="brhead"><span class="mxwtag">\u{1F3C6} BRACKET BATTLE · ' + roundName(m.r, total) + " · MATCHUP " + ((B.m || 0) + 1) + " OF " + M.length + '</span><h1><span class="brttl">' + q + "</span></h1></div>" +
    '<div class="brduel"><div class="brside a"><b' + fitCls(txt(B, m.a)) + '>' + txt(B, m.a) + "</b><em>" + V.a + " vote" + (V.a === 1 ? "" : "s") + '</em></div><img class="brvs" src="assets/bracket/vs.webp" alt="VS"><div class="brside b"><b' + fitCls(txt(B, m.b)) + '>' + txt(B, m.b) + "</b><em>" + V.b + " vote" + (V.b === 1 ? "" : "s") + "</em></div></div>" +
    voteBar(pa, tot) + '<p class="brhint">Vote on your screen! ' + tot + " voted</p></div>";
}

/* ---------- 🧑‍🏫 the console card ---------- */
let TC = null, picks = null;
export function brConsole(c) { TC = c; }
export function brCard(cls, students, live) {
  const today = azToday(), on = brOn(cls), B0 = br(cls), B = B0.d === today ? B0 : {}, A = B.id ? answers(cls, students) : [];
  const dl = d => d === today ? "Today" : new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const plan = '<div class="brplan"><b>\u{1F5D3}\uFE0F Plan by day</b> <span class="small muted">type a prompt and turn the day on (set tomorrow\u2019s the afternoon before). Shows in Morning mode before your slides.</span>' +
    planDays(cls).map(d => { const P = brPlan(cls, d) || {}; return '<div class="brpd' + (P.on && P.q ? " on" : "") + '"><span class="brpdd">' + dl(d) + '</span><input class="mxin" maxlength="80" data-brpq="' + d + '" placeholder="Prompt, like: Best pizza topping?" value="' + esc(P.q || "") + '">' +
      '<button class="btn small" data-br="pq:' + d + '">Save</button><button class="btn small ' + (P.on && P.q ? "gold" : "ghost") + '" data-br="pon:' + d + '">' + (P.on && P.q ? "\u2705 On" : "Off") + "</button></div>"; }).join("") + "</div>";
  let h = '<div class="card mxcard brcard' + (live ? " live" : "") + '" id="brCard"><div class="card-head"><h2>\u{1F3C6} Bracket Battle</h2><span class="fact">' + (on ? "on today · before your slides" : "off today") + "</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">A Morning mode game: you give a prompt, students send answers, you pick 4, 8 or 16 to go head to head, and the class votes until one wins.</p>' +
    plan + (B.id ? '<div class="row" style="gap:8px;align-items:center;margin-top:10px;"><b>Today: ' + esc(B.q || "") + '</b><button class="btn small ghost" data-br="new">\u{1F504} Start today\u2019s over</button></div>' : "");
  if (!B.id) return h + (on ? '<p class="small muted" style="margin:8px 0 0;">Today\u2019s bracket starts when the console opens.</p>' : "") + "</div>";
  if (!B.ph || B.ph === "submit") {
    const ids = picks || A.filter(a => !a.hid).slice(0, 0).map(a => a.id), sel = new Set(ids);
    h += '<p style="margin:10px 0 4px;"><b>' + A.length + " answer" + (A.length === 1 ? "" : "s") + "</b> · tap answers to pick them (" + sel.size + ' picked) · <span class="small muted">names are only shown here</span></p>' +
      '<div class="brpicks">' + A.map(a => '<button class="brpick' + (sel.has(a.id) ? " on" : "") + (a.hid ? " hid" : "") + '" data-br="pick:' + a.id + '"><b>' + esc(a.t) + "</b><small>" + esc(a.n) + '</small></button><button class="linkbtn" data-br="' + (a.hid ? "show:" : "hide:") + a.id + '" title="' + (a.hid ? "Show it again" : "Hide this answer from the screen") + '">' + (a.hid ? "↩" : "✖") + "</button>").join("") + "</div>" +
      '<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap;">' + SIZES.filter(n => A.filter(a => !a.hid).length >= n).map(n => '<button class="btn small ghost" data-br="rand:' + n + '">\u{1F3B2} Random ' + n + "</button>").join("") +
      (SIZES.includes(sel.size) ? '<button class="btn small gold" data-br="start">⚔️ Start the bracket with these ' + sel.size + "</button>" : '<span class="small muted">Pick 4, 8 or 16 to start.</span>') + "</div>";
  } else if (B.ph === "tree") { const M = matchups(B), m = M[B.m || 0];
    h += '<p style="margin:10px 0 4px;">\u{1F4CA} <b>The bracket is on the big screen.</b> Up next: matchup ' + ((B.m || 0) + 1) + " of " + M.length + ": " + txt(B, m.a) + " vs " + txt(B, m.b) + "</p>" +
      '<div class="row" style="gap:8px;flex-wrap:wrap;"><button class="btn small gold" data-br="go">▶ Start matchup ' + ((B.m || 0) + 1) + '</button><button class="btn small ghost" data-br="back">◀ Back a matchup</button></div>';
  } else if (B.ph === "vote") {
    const M = matchups(B), m = M[B.m || 0], V = votes(cls, students);
    h += '<p style="margin:10px 0 4px;"><b>Matchup ' + ((B.m || 0) + 1) + " of " + M.length + ":</b> " + txt(B, m.a) + " <b>(" + V.a + ")</b> vs " + txt(B, m.b) + " <b>(" + V.b + ")</b></p>" +
      '<div class="row" style="gap:8px;flex-wrap:wrap;">' + (V.a !== V.b ? '<button class="btn small gold" data-br="next">✅ Lock it in: ' + txt(B, V.a > V.b ? m.a : m.b) + " wins" + ((B.m || 0) === M.length - 1 ? " the bracket!" : " → next matchup") + "</button>"
        : '<span class="small muted">It’s a tie, you pick:</span><button class="btn small" data-br="win:' + m.a + '">' + txt(B, m.a) + '</button><button class="btn small" data-br="win:' + m.b + '">' + txt(B, m.b) + "</button>") +
      ((B.m || 0) > 0 ? '<button class="btn small ghost" data-br="back">◀ Back a matchup</button>' : "") + "</div>";
  } else h += '<p style="margin:10px 0 0;">\u{1F3C6} <b>Winner:</b> ' + txt(B, Number((B.w || {})[matchups(B).length - 1])) + ' <button class="btn small ghost" data-br="back">◀ Back</button></p>';
  return h + "</div>";
}
if (typeof document !== "undefined") document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-br]"); if (!b || !TC) return;
  const cls = TC.cls(), students = TC.students(), B = br(cls), [a, x] = b.dataset.br.split(":");
  const A = answers(cls, students).filter(z => !z.hid), save = (d, msg) => TC.save(d, msg);
  if (a === "pq" || a === "pon") { const inp = document.querySelector('[data-brpq="' + x + '"]'), q = clean(inp ? inp.value : (brPlan(cls, x) || {}).q).slice(0, 80), P = brPlan(cls, x) || {};
    if (!q) return TC.flash("Type a prompt for that day first.");
    const on2 = a === "pon" ? !(P.on && P.q) : (P.q ? !!P.on : true), up = { ["mmx.brp." + x]: { q, on: on2 } };
    if (x === azToday() && B.d === x && (!B.ph || B.ph === "submit")) up["mmx.br.q"] = q;   // today's prompt changed before the bracket started
    return save(up, on2 ? "\u{1F3C6} Bracket Battle is on for " + (x === azToday() ? "today" : x) + "." : "Bracket Battle is off for that day."); }
  if (a === "new") { const P = brPlan(cls); if (!P || !P.q) return; picks = null;
    return save({ "mmx.br": { d: azToday(), id: "br" + Date.now().toString(36), q: P.q, ph: "submit", e: [], m: 0, w: {}, hide: {} } }, "\u2728 Today\u2019s bracket started over."); }
  if (a === "pick") { const s = new Set(picks || []); s.has(x) ? s.delete(x) : (s.size < 16 && s.add(x)); picks = [...s]; return TC.rerender(); }
  if (a === "hide" || a === "show") { picks = (picks || []).filter(i => i !== x); return save({ ["mmx.br.hide." + x]: a === "hide" }); }
  if (a === "rand") { const n = Number(x), L = A.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } picks = L.slice(0, n).map(z => z.id); return TC.rerender(); }
  if (a === "start") { const L = (picks || []).map(id => A.find(z => z.id === id)).filter(Boolean); if (!SIZES.includes(L.length)) return;
    for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; }   // shuffled, so friends aren't always paired up
    picks = null; return save({ "mmx.br.e": L.map(z => ({ i: z.id, t: z.t })), "mmx.br.ph": "vote", "mmx.br.m": 0, "mmx.br.w": {} }, "⚔️ The bracket is on the big screen. Matchup 1!"); }
  if (a === "next" || a === "win") { const M = matchups(B), m = M[B.m || 0], V = votes(cls, students); if (!m) return;
    const w = a === "win" ? Number(x) : V.a > V.b ? m.a : m.b, last = (B.m || 0) >= M.length - 1;
    return save({ ["mmx.br.w." + m.n]: w, "mmx.br.lw": m.n, "mmx.br.m": last ? B.m || 0 : (B.m || 0) + 1, "mmx.br.ph": last ? "done" : "tree" }, last ? "\u{1F3C6} We have a champion!" : "\u{1F4CA} The bracket is on the big screen. Tap Start when you\u2019re ready."); }
  if (a === "go") return save({ "mmx.br.ph": "vote" }, "⚔️ Matchup " + ((B.m || 0) + 1) + " is on!");
  if (a === "back") { if (B.ph === "done") return save({ "mmx.br.ph": "vote" });
    if (B.ph === "tree") { const m = Math.max(0, (B.m || 0) - 1); return save({ "mmx.br.m": m, ["mmx.br.w." + m]: null, "mmx.br.ph": "vote" }); } const m = Math.max(0, (B.m || 0) - 1); return save({ "mmx.br.m": m, ["mmx.br.w." + m]: null }); }
});

/* ---------- 🧑‍🎓 the student's screen (Morning mode on the Bracket step) ---------- */
let sRoot = null, sSig = "", done = {}, draft = "";
export function brStudentSync(o) {
  const on = o && o.step && o.step.k === "bracket" && o.st && o.cls; if (!on) { if (sRoot) { sRoot.remove(); sRoot = null; sSig = ""; } return false; }
  const B = br(o.cls), st = o.st, mine = st.brs && st.brs.id === B.id ? st.brs.t : "", M = matchups(B), m = M[B.m || 0], vote = st.brv && st.brv.id === B.id && st.brv.m === (B.m || 0) ? Number(st.brv.v) : null;
  const key = B.id + "|" + B.ph + "|" + (B.m || 0); if (done[key]) { if (sRoot) { sRoot.remove(); sRoot = null; } return true; }
  if (sRoot && document.activeElement && document.activeElement.id === "brIn") return true;   // don't redraw while typing
  const sig = key + "|" + mine + "|" + vote + "|" + JSON.stringify(B.w || {}) + "|" + (B.q || ""); if (sRoot && sig === sSig) return true; sSig = sig;
  if (!sRoot) { sRoot = document.createElement("div"); sRoot.id = "brroot"; document.body.appendChild(sRoot); }
  const head = '<span class="mxwtag">\u{1F3C6} BRACKET BATTLE</span><h2>' + esc(B.q || "Bracket Battle!") + "</h2>";
  let h;
  if (!B.id) h = head + '<p class="mxthanks">Get ready, a bracket is coming!</p><button class="btn" data-brs="close">OK</button>';
  else if (!B.ph || B.ph === "submit") h = head + (mine && !draft ? '<div class="mxsent"><i>' + esc(mine) + '</i></div><p class="mxthanks">✅ Sent! Watch the big screen.</p><div class="row" style="gap:8px;justify-content:center;"><button class="btn ghost" data-brs="edit">✏️ Change it</button><button class="btn" data-brs="close">Done</button></div>'
    : '<input id="brIn" maxlength="50" placeholder="Type your answer" value="' + esc(draft || mine) + '" autocomplete="off"><div class="row" style="gap:8px;justify-content:center;margin-top:10px;"><button class="btn gold" data-brs="send">\u{1F4E8} Send it!</button><button class="btn ghost" data-brs="close">Later</button></div>');
  else if (B.ph === "tree") { const lw = B.lw != null ? Number(B.lw) : (B.m || 1) - 1, wi = (B.w || {})[lw];
    h = head + '<div class="brwin small"><small>⭐ MOVES ON</small><b>' + txt(B, wi == null ? null : Number(wi)) + '</b></div><p class="mxthanks">\u{1F4CA} Look at the big screen to see the bracket! The next matchup is coming.</p><button class="btn" data-brs="close">OK</button>'; }
  else if (B.ph === "done") h = head + '<div class="brwin small"><small>\u{1F3C6} THE CHAMPION</small><b>' + txt(B, Number((B.w || {})[M.length - 1])) + '</b></div><button class="btn" data-brs="close">Yay!</button>';
  else h = head + '<p class="mxthanks">Matchup ' + ((B.m || 0) + 1) + " of " + M.length + ": tap your favorite!</p>" + '<div class="brvote">' + [m.a, m.b].map(i => '<button class="brvb' + (vote === i ? " on" : vote != null ? " off" : "") + '" data-brs="v:' + i + '"' + (vote != null ? " disabled" : "") + ">" + txt(B, i) + (vote === i ? "<small>✅ your vote</small>" : "") + "</button>").join('<span class="brvs small">VS</span>') + "</div>" +
    (vote != null ? '<p class="mxthanks">\u{1F512} Your vote is locked in! Watch the big screen.</p>' : '<p class="mxthanks small">Choose carefully: once you vote, it\u2019s locked in!</p>') + '<button class="btn ghost" data-brs="close">' + (vote != null ? "Done" : "Later") + "</button>";
  sRoot.innerHTML = '<div class="mxsdim"></div><div class="mxsbox brsbox">' + h + "</div>"; sRoot._o = o; return true;
}
if (typeof document !== "undefined") {
  document.addEventListener("input", ev => { if (ev.target && ev.target.id === "brIn") draft = ev.target.value; });
  document.addEventListener("click", ev => {
    const b = ev.target.closest && ev.target.closest("[data-brs]"); if (!b || !sRoot || !sRoot._o) return; const o = sRoot._o, B = br(o.cls), [a, x] = b.dataset.brs.split(":");
    const key = B.id + "|" + B.ph + "|" + (B.m || 0);
    if (a === "close") { done[key] = 1; sRoot.remove(); sRoot = null; return; }
    if (a === "edit") { draft = (o.st.brs || {}).t || " "; sSig = ""; return brStudentSync(o); }
    if (a === "send") { const t = clean(draft || (document.getElementById("brIn") || {}).value); if (!t) return; const brs = { id: B.id, t }; o.st.brs = brs; draft = ""; sSig = ""; if (o.patch) o.patch({ brs }); return brStudentSync(o); }
    if (a === "v" && B.ph === "vote" && o.st.brv && o.st.brv.id === B.id && o.st.brv.m === (B.m || 0)) return;   // 🔒 Dec 4: one vote per matchup, no switching
    if (a === "v" && B.ph === "vote") { const brv = { id: B.id, m: B.m || 0, v: Number(x) }; o.st.brv = brv; sSig = ""; if (o.patch) o.patch({ brv }); return brStudentSync(o); }
  });
}
