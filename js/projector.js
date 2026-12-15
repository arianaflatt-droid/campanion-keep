/* ---------- 📺 Projector mode (Dec 4, Ms. Ariana) ----------
   Her all-day projector page, on the student screen tab (?screen=1) whenever Morning / Afternoon mode isn't running:
     · top: a parchment "Working on Currently!" board (the block's subject + her words) and a big glowing timer
     · a space ribbon: "Today: Rocketship is …" (a countdown tag on days with a set time)
     · the whole bottom: the event she puts up (Present Meter, Showdown, Winter Cup, Battle Area, the Keep …) in a frame,
       or her announcement pictures when no event is up. Planet JP rockets and Kingdom subs still fly across everything.
   She drives it from the console's 📺 Projector card: Go (start / next block), Pause, −1 / +1 / +5 min, Set time, End early,
   Back, jump to any block, today's words, today's Rocketship line, pictures and events. The timer chimes and waits for her Go.
   🚀 Rocketship: she pastes the link on At a glance. During a Rocketship block (running, before 2:00 pm Arizona time), a student
   with full Planet JP tanks (120 XP + rings) gets a big "Go to Rocketship!" button. Tapping it opens the link and saves
   rkw = { d, t } on the student once a day, so At a glance shows who went.
   Saved on the class: pj = { on, d, i, s, dur, pz, end, w: { block: words }, rk, ev } (today's run, one small save per tap),
   pjs = { mon: [blocks], … } (her schedule, built-in until she edits it), pjr = { mon: { t, at, tag } } (Rocketship lines),
   pjp = [{ id, on }] (pictures; the pictures themselves live in /private/pic-pj-N, teacher-only), rkLink.
   No new reads for students: the class doc they already watch. */
import { esc } from "./game.js?v=20261214x";
import { azToday, azNow } from "./collect.js?v=20261214x";
import { dailyPool } from "./wheel.js?v=20261214x";
import { shownNews } from "./news.js?v=20261214x";
import { mgScene, mgStart, mgState, mgResult, mgGrow, mgPanel, mgToday, mgNextMon, MG, MG_BOSSES, escCracked, mgWords } from "./mgame.js?v=20261214z";
import { playIntro } from "./intro.js?v=20261214z";   // 🎬 Dec 14: Monday Class Game intros   // ⚔️ Dec 7: Monday Class Games

export const PJ_PIC_IDS = [1, 2, 3, 4, 5, 6].map(n => "pj-" + n);
const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], DAYN = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday" };
const RK_WORDS = "Finish your 120 XP and close your rings to go to Rocketship!";
const AM = [
  { ic: "\u{1F4DA}", t: "Reading", m: 30, w: "Reading time! Work on your Reading lessons." },
  { ic: "\u{1F4DA}", t: "Reading", m: 10, w: "Keep going in Reading. If you're at 25 XP in Reading: free time!" },
  { ic: "➗", t: "Math", m: 30, w: "Math time! Work on your Math lessons." },
  { ic: "➗", t: "Math", m: 10, w: "Keep going in Math. If you're at 25 XP in Math: free time!" },
  { ic: "\u{1F170}️", t: "Language", m: 30, w: "Language time! Work on your Language lessons." },
  { ic: "\u{1F170}️", t: "Language", m: 10, w: "Keep going in Language. If you're at 25 XP in Language: free time!" },
  { ic: "\u{1F680}", t: "Any subject", m: 30, w: "Work on any subject and get to 120 XP. If you're at 120, Rocketship!", rk: true }];
const WHEEL = { ic: "\u{1F3A1}", t: "Challenge Mode", m: 90, w: "Get to 120 XP and close your rings! Every student at 120 XP goes on the wheel for Challenge Mode, and every 10 XP past 120 gets you an extra spot on the wheel!", wh: true };
// ⚔️ Dec 7 (Ms. Ariana): Challenge Mode is off Mondays. The Monday Class Game takes its block (Boss Raid / Class vs. the Duck / Grand Prix)
const MGB = { ic: "⚔️", t: "Monday Class Game", m: 90, w: "Monday Class Game! Every XP you earn right now counts for the whole class. Hit 120 XP + close your rings to share the prize!", mg: true };
const RKB = { ic: "\u{1F680}", t: "Rocketship", m: 30, w: RK_WORDS, rk: true };
// 🚀 Dec 14 (Ms. Ariana): on Mondays the class game keeps going through Rocketship time: one 120-min block (its 90 + Rocketship's 30).
// A block marked both ⚔️ and 🚀 = the game, with the Rocketship button opening for its last 30 minutes.
const RK_LAST = 30;
const DEF = { mon: AM.concat([MGB, RKB]), tue: AM.concat([RKB]), wed: AM.concat([RKB]), thu: AM.concat([RKB]), fri: AM.concat([RKB]) };
const DEF_RK = { mon: { t: "Today: Rocketship is at 1:30!", at: "13:30" }, tue: { t: "Today: Rocketship is after lunch!", tag: "\u{1F34E} After lunch" },
  wed: { t: "Today: Rocketship is after Town Hall and Math Block!", tag: "\u{1F3DB}️ After Town Hall" }, thu: { t: "Today: Rocketship is after lunch!", tag: "\u{1F34E} After lunch" }, fri: { t: "Today: Rocketship is after lunch!", tag: "\u{1F34E} After lunch" } };
const RK_CUTOFF = 14 * 60;   // 2:00 pm Arizona: no Rocketship button after this

export const pjDay = d => DAYS[new Date((d || azToday()) + "T12:00:00").getDay()];
export const pjOn = cls => !!(cls && cls.pj && cls.pj.on);
// a saved schedule's old Challenge Mode block (wh) is the Monday Class Game now (same minutes)
// 🚀 Dec 14 (Ms. Ariana): Rocketship is its own block again (with its own Next button); the game keeps going through it. A Monday block
// saved as one joined game + Rocketship block (from dec14c) is split back into the two.
const mgMerge = B => { const o = []; B.forEach(x => { if (x && x.mg && x.rk) { o.push(Object.assign({}, x, { m: Math.max(10, (Number(x.m) || 120) - RKB.m), rk: false })); o.push(Object.assign({}, RKB)); } else o.push(x); }); return o; };   // 🚀 Dec 14: a saved Monday game + Rocketship = one block
export const pjBlocks = (cls, day) => { const S = (cls && cls.pjs) || {}; return Array.isArray(S[day]) && S[day].length ? mgMerge(S[day].map(x => x && x.wh ? Object.assign({}, MGB, { m: x.m || MGB.m }) : x)) : (DEF[day] || DEF.fri); };
const rkBase = (cls, day) => Object.assign({}, DEF_RK[day] || DEF_RK.fri, ((cls && cls.pjr) || {})[day] || {});
const minsNow = () => { const t = azNow(); return t.h * 60 + t.m; };
const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };   // 90:00, not 1:30:00
const hhmm = at => { const [h, m] = String(at || "").split(":").map(Number); return isNaN(h) ? null : h * 60 + (m || 0); };
const clock = at => { const v = hhmm(at); if (v == null) return ""; const h = Math.floor(v / 60), m = v % 60; return (h % 12 || 12) + ":" + String(m).padStart(2, "0") + (h < 12 ? " am" : " pm"); };

// where today's run is: { d, day, B, i, b, w, state: wait | run | pause | up, left, dur, P }
export function pjNow(cls) {
  const P = (cls && cls.pj) || {}, d = azToday(), day = pjDay(d), B = pjBlocks(cls, day), today = P.d === d;
  const i = today ? Math.max(0, Math.min(B.length - 1, Number(P.i) || 0)) : 0;
  let b = B[i] || null;
  // 🎯 Dec 14: the Monday Class Game block shows today's game (name + its goal), not the general words
  let bw = b ? b.w : "";
  if (b && b.mg) { try { const k = mgToday(cls, d).k, G = MG[k]; if (G) { b = Object.assign({}, b, { ic: G.ic, t: G.name, mgk: k }); bw = mgWords(cls, d); } } catch (e) {} }
  if (b && b.rk && !b.mg && B[i - 1] && B[i - 1].mg) { try { const G = MG[mgToday(cls, d).k]; if (G) bw = (b.w || RK_WORDS) + " " + G.ic + " " + G.name + " keeps going: every XP still counts!"; } catch (e) {} }
  const w = today && P.w && P.w[i] != null ? String(P.w[i]) : bw;
  let state = "wait", dur = b ? b.m * 60000 : 0, left = dur;
  if (today && P.s) {
    dur = Number(P.dur) || dur;
    if (P.end) { state = "up"; left = 0; }
    else if (P.pz != null) { state = "pause"; left = Math.max(0, Number(P.pz)); }
    else { left = Math.min(dur, Math.max(0, Number(P.s) + dur - Date.now())); state = left <= 0 ? "up" : "run"; }
  }
  return { d, day, B, i, b, w, state, left, dur, today, P, rk: today && P.rk ? { t: String(P.rk) } : rkBase(cls, day), ev: cls && cls.pjev != null ? String(cls.pjev) : today ? P.ev || "" : "", ev2: cls && cls.pjev && cls.pjev2 && cls.pjev2 !== cls.pjev ? String(cls.pjev2) : "" };   // 🎬🎬 Dec 8: a 2nd event side by side   // 🩹 Dec 7: the event stays until she changes it (it used to clear with a new day's first Go)
}
// 🚀 the Rocketship button is live: a running (or paused) Rocketship block, before 2:00 pm, with a link
/* 🚀 Dec 8 (Ms. Ariana): the Rocketship link changes every day, so a saved link only counts on the day it was saved
   (cls.rkLinkD). Each school morning the console shows a reminder to paste today's link until she does. */
export const rkLinkToday = cls => !!(cls && cls.rkLink && cls.rkLinkD === azToday());
export const rkNeedsLink = cls => { const d = azToday(), w = new Date(d + "T12:00:00").getDay(); return !!cls && pjOn(cls) && w >= 1 && w <= 5 && !((cls.offDays || {})[d]) && !rkLinkToday(cls) && minsNow() < RK_CUTOFF; };
export function pjRkLive(cls) {
  if (!pjOn(cls) || !rkLinkToday(cls)) return false;
  const N = pjNow(cls); if (!(N.b && N.b.rk && (N.state === "run" || N.state === "pause") && minsNow() < RK_CUTOFF)) return false;
  return true;
}
function rkTag(R) {
  if (R.at) { const v = hhmm(R.at), now = minsNow(); if (v == null) return R.tag || ""; if (now >= v) return "\u{1F680} Rocketship time!";
    const l = v - now; return "⏰ in " + (l >= 60 ? Math.floor(l / 60) + " hr " : "") + (l % 60) + " min"; }
  return R.tag || "";
}
function wheelInfo(students, cls) {
  const pool = dailyPool(students || [], cls, azToday()), goal = (cls && Number(cls.goal)) || 120;
  return { n: pool.length, spots: pool.reduce((a, r) => a + 1 + Math.max(0, Math.floor((r.xp - goal) / 10)), 0) };
}

/* ---------- 📺 the projector page (its own layer over the student screen tab) ---------- */
let R = null, C = null, T = null, sig = {}, chimed = "", rot = 0, rotT = null, actx = null;
const pics = () => ((C.cls && C.cls.pjp) || []).filter(p => p.on && C.pics && C.pics[p.id]);
// 📣 Dec 7 (Ms. Ariana): announcements she picks from her Announcements list show on the board too (only while they're showing)
const pjNews = cls => { const L = Array.isArray(cls && cls.pjn) ? cls.pjn : []; return shownNews(cls).filter(n => L.includes(n.id)); };
const boardItems = () => pjNews(C.cls).map(n => ({ news: n })).concat(pics().map(p => ({ img: C.pics[p.id] })));
const newsCard = n => { const img = n.pic && C.news ? C.news[n.pic] : "";
  // 🖼️ Dec 7 (Ms. Ariana): an announcement with a picture is JUST its picture (no paper, no "ANNOUNCEMENT" tag); no picture = its words
  if (img) return '<img class="pjnimg" src="' + img + '" alt="' + esc(n.title || "") + '">';
  return '<div class="pjnews">' + (n.title ? "<h3>" + esc(n.title) + "</h3>" : "") + (n.text ? "<p>" + esc(n.text).replace(/\n/g, "<br>") + "</p>" : "") + "</div>"; };
export function pjScreenSync(c) {
  C = c;
  if (!c.show) { if (R) { R.remove(); R = null; sig = {}; } clearInterval(T); T = null; clearInterval(rotT); rotT = null; document.body.classList.remove("pjscreenon"); return; }
  if (!R) { R = document.createElement("div"); R.id = "pjscreen";
    R.innerHTML = '<div class="pjtop"><div class="pjmain" id="pjMain"></div><div class="pjtimer" id="pjTimer"><div class="in"><span class="lb" id="pjLb"></span><b id="pjT"></b><small id="pjTs"></small></div></div></div>' +
      '<div class="pjrk" id="pjRk"></div><div class="pjev" id="pjEv"></div><div class="pjxside" id="pjSide"></div><div class="pjwh" id="pjWh"></div>';
    document.body.appendChild(R);
    // 🔔 Dec 7 (Ms. Ariana): the ding is always on. Any tap or key on the projector tab wakes the sound up quietly (no button),
    // and the console plays the ding too when the projector tab can't (see dingCheck below), so it's never silent.
    ["pointerdown", "keydown", "touchstart"].forEach(t => window.addEventListener(t, () => { try { const a = audio(); if (a && a.state !== "running") a.resume(); } catch (e) {} }, { passive: true }));
  }
  document.body.classList.add("pjscreenon");
  draw();
  if (!T) T = setInterval(draw, 250);
  if (!rotT) rotT = setInterval(() => { rot++; if (!String(sig.ev || "").startsWith("ev:")) { sig.ev = ""; draw(); } }, 12000);   // 🩹 Dec 7: only the pictures rotate (this used to reload the event every 12 s, so the Keep flashed in)
}
function setHTML(id, k, h) { if (sig[k] === h) return; sig[k] = h; const e = document.getElementById(id); if (e) e.innerHTML = h; }
function draw() {
  if (!R || !C) return;
  const N = pjNow(C.cls), b = N.b || { ic: "⭐", t: "All done!", m: 0, w: "" }, nx = N.B[N.i + 1];
  // the board
  let main;
  if (N.state === "up") main = '<span class="pjcur up"><i></i>TIME’S UP!</span><div class="pjsubj"><span class="ic">⏰</span><b>Time’s up for ' + esc(b.t) + "!</b></div>" +
    '<p class="pjins">' + (nx ? "Up next: <b>" + esc(nx.ic + " " + nx.t) + "</b> · waiting for Ms. Ariana…" : "That’s the last one today. Great work! \u{1F389}") + "</p>";
  else main = '<span class="pjcur' + (N.state === "wait" ? " wait" : "") + '"><i></i>' + (N.state === "wait" ? "UP NEXT" : "WORKING ON CURRENTLY!") + '</span><div class="pjsubj"><span class="ic">' + esc(b.ic || "⭐") + "</span><b>" + esc(b.t) + "</b></div>" +
    '<p class="pjins' + (N.w.length > 90 ? " long" : "") + '">' + esc(N.w).replace(/\n/g, "<br>") + "</p>";
  const pct = N.dur ? Math.max(0, Math.min(1, 1 - N.left / N.dur)) : 0;
  setHTML("pjMain", "main", main + '<div class="pjbar"><span style="width:' + (N.state === "wait" ? 0 : N.state === "up" ? 100 : (pct * 100).toFixed(1)) + '%"></span></div>');
  // the timer
  const tm = document.getElementById("pjTimer");
  if (tm) {
    const hurry = N.state === "run" && N.left <= 60000;
    tm.className = "pjtimer" + (hurry ? " hurry" : "") + (N.state === "up" ? " up" : "") + (N.state === "pause" ? " pause" : "") + (N.state === "wait" ? " wait" : "");
    tm.style.setProperty("--p", (N.state === "up" ? 100 : pct * 100).toFixed(1) + "%");
    const set = (id, t) => { const e = document.getElementById(id); if (e && e.textContent !== t) e.textContent = t; };
    set("pjLb", N.state === "up" ? "NICE WORK!" : N.state === "pause" ? "⏸ PAUSED" : N.state === "wait" ? "READY" : "TIME LEFT");
    set("pjT", N.state === "up" ? "TIME!" : fmt(N.left)); set("pjTs", (b.ic || "") + " " + b.t);
  }
  // ⏰ the chime, once per block run
  const ck = N.d + ":" + N.i + ":" + (N.P.s || 0);
  if (N.state === "up" && N.today && N.P.s && chimed !== ck) { chimed = ck; if (!bookedFor(ck)) chime(); }
  if (!actx) audio(); if (actx && actx.state !== "running" && navigator.userActivation && navigator.userActivation.hasBeenActive && Date.now() - (draw._r || 0) > 2000) { draw._r = Date.now(); actx.resume().catch(() => {}); }
  const ok = !!(actx && actx.state === "running"); bookDing(N, ok); if (ok && BC && Date.now() - pjAlive > 1500) { pjAlive = Date.now(); try { BC.postMessage({ alive: 1 }); } catch (e) {} }
  // 🚀 the ribbon
  const tag = rkTag(N.rk);
  setHTML("pjRk", "rk", '<i class="tr"></i><img class="ship" src="assets/planet/ss-duck.webp" alt=""><img class="tw" src="assets/ui/ck/twinkle.webp" style="left:38%;top:6px" alt=""><img class="tw b" src="assets/ui/ck/twinkle.webp" style="left:70%;top:30px" alt="">' +
    "<span>" + esc(N.rk.t || "") + "</span>" + (tag ? '<em class="when">' + esc(tag) + "</em>" : ""));
  // 🎡 the old Challenge Mode counter (only a block still marked wh would use it; Mondays have the class game now)
  if (b.wh && !b.mg && N.state !== "wait") { const W = wheelInfo(C.students, C.cls);
    setHTML("pjWh", "wh", '<span class="w">\u{1F3A1}</span><b>' + W.n + " student" + (W.n === 1 ? "" : "s") + " · " + W.spots + " spot" + (W.spots === 1 ? "" : "s") + "</b><small>on the Challenge Mode wheel so far</small>"); R.classList.add("haswh"); }
  else { setHTML("pjWh", "wh", ""); R.classList.remove("haswh"); }
  // the big bottom: an event, or the pictures
  // ⚔️ the Monday Class Game: its block takes the whole bottom (over the event and the pictures)
  // 🎬 Dec 14: the first time the game is running on this projector today, its intro plays (once per day + game)
  if (b.mg && b.mgk && N.today && N.state === "run") { try { const T = mgToday(C.cls, N.d); playIntro("mg-" + b.mgk, "mg:" + N.d + ":" + N.i + ":" + b.mgk, T); } catch (er) {} }
  // 🚀 the Rocketship block right after the Monday game: the game stays on the big screen and keeps counting
  const mgCont = !b.mg && b.rk && C.cls && C.cls.mg && C.cls.mg.d === N.d && C.cls.mg.i === N.i - 1 && N.B[N.i - 1] && N.B[N.i - 1].mg;
  if (b.mg || mgCont) { R.classList.remove("hasside"); setHTML("pjSide", "side", ""); const e = document.getElementById("pjEv");
    if (sig.ev !== "mg") { sig.ev = "mg"; e.innerHTML = '<div class="pjmg"></div>'; }
    try { mgScene(e.firstChild, C.cls, C.students, N); } catch (er) { console.error(er); } return; }
  const ev = N.ev && C.evUrl ? C.evUrl(N.ev) : "", ev2 = ev && N.ev2 && C.evUrl ? C.evUrl(N.ev2) : "";
  // 🎬🎬 Dec 8 (Ms. Ariana): two events side by side, no announcements
  R.classList.toggle("hastwo", !!ev2);
  // 📣 Dec 7 (Ms. Ariana): with an event up, her announcements + pictures stand in a column on the right side (2 at a time, taking turns)
  { const S = ev && !ev2 ? boardItems() : [], sn = S.length, pair = sn > 2 ? [S[(rot * 2) % sn], S[(rot * 2 + 1) % sn]] : S;
    R.classList.toggle("hasside", !!(ev && sn));
    setHTML("pjSide", "side", ev && sn ? pair.map(x => '<div class="pjxsi' + (x.img || (x.news && x.news.pic && C.news && C.news[x.news.pic]) ? " pic" : "") + '">' + (x.news ? newsCard(x.news) : '<img src="' + x.img + '" alt="">') + "</div>").join("") +
      (sn > 2 ? '<span class="pjdots">' + Array.from({ length: Math.ceil(sn / 2) }, (_, k) => k === rot % Math.ceil(sn / 2) ? "●" : "○").join(" ") + "</span>" : "") : ""); }
  if (ev) { const kk = "ev:" + ev + "|" + ev2; if (sig.ev !== kk) { sig.ev = kk; const e = document.getElementById("pjEv"), fr = u => '<iframe class="pjevframe" src="' + esc(u) + '" title="Event" onload="var f=this;setTimeout(function(){f.classList.add(\'on\')},900)"></iframe>';
    e.innerHTML = ev2 ? '<div class="pjtwo">' + fr(ev) + fr(ev2) + "</div>" : fr(ev); } }
  else { const L = boardItems(), n = L.length, two = n >= 2 ? [L[(rot * 2) % n], L[(rot * 2 + 1) % n]] : L;
    const h = n ? '<div class="pjboard n' + Math.min(2, n) + '">' + two.map(x => x.news ? newsCard(x.news) : '<img src="' + x.img + '" alt="">').join("") + "</div>" + (n > 2 ? '<span class="pjdots">' + Array.from({ length: Math.ceil(n / 2) }, (_, k) => k === rot % Math.ceil(n / 2) ? "●" : "○").join(" ") + "</span>" : "")
      : '<div class="pjboard none"><div class="pjhi"><b>⭐ Get to 120 XP today!</b><small>' + esc(N.rk.t || "") + "</small></div></div>";
    const hk = "p:" + h.length + ":" + h.slice(0, 200) + rot + ":" + n; if (sig.ev !== hk) { sig.ev = hk; document.getElementById("pjEv").innerHTML = h; } }
}
const BC = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("ck-pj-ding") : null;
let heard = {};
let heardAlive = 0;   // the projector tab (with sound allowed) said hello this long ago
if (BC) BC.onmessage = e => { if (e.data && e.data.dinged) heard[e.data.dinged] = 1; if (e.data && e.data.alive) heardAlive = Date.now(); };
function audio() { if (!actx) { const A = window.AudioContext || window.webkitAudioContext; actx = A ? new A() : null; } return actx; }
// 🔔 Dec 7 (Ms. Ariana): a real "DING!": a bright bell struck 3 times (a bell's tone + its overtones, ringing out)
function bell(a, at, vol) {
  const out = [];
  [[1, 1], [2.76, .5], [5.4, .25], [8.9, .12]].forEach(([m, v]) => { try { const o = a.createOscillator(), g = a.createGain(); o.type = "sine"; o.frequency.value = 880 * m; o.connect(g); g.connect(a.destination);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol * v, at + .005); g.gain.exponentialRampToValueAtTime(.0008, at + 2.4 / Math.sqrt(m)); o.start(at); o.stop(at + 2.6); out.push(o); } catch (e) {} });
  return out;
}
/* 🔔 Dec 7 (Ms. Ariana): "the timer isn't making a noise". Browsers slow down a tab's timers when it's in the background (to about once a
   minute), so the ding came late or not at all. Now the ding is booked on the sound card's own clock the moment the timer starts
   (that clock never slows down), and it's moved or cancelled whenever she pauses, adds time or changes the block.
   Only ONE tab books it: the projector tab when its sound is allowed, otherwise the console tab (they tell each other on a channel). */
let booked = { key: "", at: 0, nodes: [] }, pjAlive = 0;
function bookDing(N, mine) {
  const a = actx, key = mine && N.state === "run" && a && a.state === "running" ? N.d + ":" + N.i + ":" + N.P.s + ":" + N.dur : "";
  if (key === booked.key) return;
  if (!key && N.state === "up" && booked.key && Math.abs(Date.now() - booked.at) < 4000) return;   // it's ringing right now: let it ring
  booked.nodes.forEach(o => { try { o.stop(); } catch (e) {} }); booked = { key, at: 0, nodes: [] };
  if (!key) return;
  const t = a.currentTime + Math.max(0, N.left) / 1000; booked.at = Date.now() + N.left;
  [0, .55, 1.1].forEach(d => { booked.nodes = booked.nodes.concat(bell(a, t + d, .6)); });
}
// a booked ding for this run already rang (or is about to): don't ring a second one
const bookedFor = ck => booked.key.startsWith(ck + ":") && Math.abs(Date.now() - booked.at) < 4000;
function chime() {
  const a = audio(); if (!a) return;
  if (a.state !== "running") { a.resume().catch(() => {}); return; }   // the browser hasn't allowed sound here yet: the console tab dings instead
  const t = a.currentTime + .05; [0, .55, 1.1].forEach(d => bell(a, t + d, .6));
  try { BC && BC.postMessage({ dinged: chimed }); } catch (e) {}
}

/* ---------- 🧑‍🏫 the console card ---------- */
let TC = null, edDay = "", draft = null, open = false;
export function pjConsole(c) { TC = c; }
// ⚔️ Dec 11: the Monday Class Game set-up, also on the Morning & Afternoon tab (today if it's Monday and today has the block, otherwise next Monday)
export function mgSetupCard(cls) { if (!cls || !TC || !TC.students) return ""; const N = pjNow(cls), now = N.B.some(x => x.mg);
  return '<details class="card mgsetup" open><summary class="mxsetuphead"><span>⚔️ <b>Monday Class Game</b></span><span class="small muted">' + (now ? "today" : "next Monday") + "</span></summary>" + mgPanel(cls, TC.students(), now ? N : null, now ? undefined : mgNextMon()) + "</details>"; }
export function pjCard(cls, evs) {
  if (!cls) return "";
  const N = pjNow(cls), on = pjOn(cls), b = N.b, nx = N.B[N.i + 1], P = N.P;
  const st = N.state === "run" ? fmt(N.left) : N.state === "pause" ? "⏸ " + fmt(N.left) : N.state === "up" ? "TIME!" : "Ready";
  let h = '<div class="card pjcard' + (on ? " on" : "") + '" id="pjCard"><div class="card-head"><h2>\u{1F4FA} Projector mode</h2><span class="fact">' + (on ? DAYN[N.day] || "Today" : "off") + "</span>" +
    '<button class="btn small ' + (on ? "gold" : "ghost") + '" data-pjx="on">' + (on ? "✅ On" : "Turn on") + "</button></div>";
  if (!on) return h + '<p class="small muted" style="margin:0;">Your all-day projector page: the block you’re working on, a big timer, the Rocketship line, and the event or your announcement pictures. It shows on the <b>student screen</b> tab whenever Morning / Afternoon mode isn’t running.</p>' +
    '<div class="row" style="gap:8px;margin-top:8px;"><button class="btn small ghost" data-act="mmScreen">\u{1F4FA} Open the student screen</button></div></div>';
  h += '<p class="small muted" style="margin:0 0 6px;">' + (DAYN[N.day] || "Today") + " · block " + (N.i + 1) + " of " + N.B.length + ' · <span id="pjLive">' + st + "</span> · shows on the student screen tab</p>" +
    '<div class="pjnow"><span class="ic">' + esc(b ? b.ic : "") + "</span><b>" + esc(b ? b.t : "") + '</b><span class="t" data-pjlive>' + st + "</span></div>";
  const btn = (a, l, c2) => '<button class="btn small ' + (c2 || "") + '" data-pjx="' + a + '">' + l + "</button>";
  h += '<div class="row pjctl">' + (N.state === "wait" ? btn("go", "▶ Go: start " + esc(b.t), "gold") : btn("go", nx ? "▶ Go: next block (" + esc(nx.ic + " " + nx.t) + ", " + nx.m + " min)" : "▶ Go: start it again", "gold")) +
    (N.state === "run" ? btn("pause", "⏸ Pause") : N.state === "pause" ? btn("resume", "▶ Resume", "gold") : "") +
    (N.state === "run" || N.state === "pause" ? btn("add:-1", "−1 min") + btn("add:1", "+1 min") + btn("add:5", "+5 min") + btn("set", "⏱ Set time…") + btn("end", "⏹ End early", "danger") : "") +
    (N.i > 0 ? btn("back", "◀ Back") : "") + '<button class="btn small ghost" data-act="mmScreen">\u{1F4FA} Open the student screen</button></div>';
  h += '<p class="small" style="margin:12px 0 4px;"><b>Words on the screen</b> <span class="muted">(just for today)</span></p><textarea id="pjWords" class="mxin" rows="2" style="width:100%;">' + esc(N.w) + "</textarea>" +
    '<div class="row" style="gap:6px;margin-top:4px;">' + btn("words", "\u{1F4BE} Save words") + (N.today && P.w && P.w[N.i] != null ? btn("wordsReset", "↩ Back to the usual words", "ghost") : "") + "</div>";
  h += '<p class="small" style="margin:12px 0 4px;"><b>\u{1F680} Rocketship line</b> <span class="muted">(today)</span></p><div class="row" style="gap:6px;"><input id="pjRkIn" class="mxin" style="flex:1;min-width:220px;" value="' + esc(N.rk.t || "") + '">' + btn("rk", "\u{1F4BE} Save") + (N.today && P.rk ? btn("rkReset", "↩ Usual", "ghost") : "") + "</div>";
  // 🎬 events
  h += '<p class="small" style="margin:12px 0 4px;"><b>\u{1F3AC} On the big screen</b></p><div class="row" style="gap:6px;flex-wrap:wrap;">' + btn("ev:", "\u{1F5BC}️ My pictures", N.ev ? "ghost" : "gold") +
    (evs || []).map(([k, l]) => btn("ev:" + k, l, N.ev === k ? "gold" : "ghost")).join("") + "</div>" +
    (N.ev ? '<p class="small" style="margin:8px 0 4px;"><b>\u2795 A second event beside it</b> <span class="muted">(side by side, the announcements and pictures step aside)</span></p><div class="row" style="gap:6px;flex-wrap:wrap;">' +
      btn("ev2:", "None", N.ev2 ? "ghost" : "gold") + (evs || []).filter(([k]) => k !== N.ev).map(([k, l]) => btn("ev2:" + k, l, N.ev2 === k ? "gold" : "ghost")).join("") + "</div>" : "");
  // 🖼️ pictures
  const L = cls.pjp || [], free = PJ_PIC_IDS.filter(id => !L.some(p => p.id === id));
  { const NL = shownNews(cls), on = Array.isArray(cls.pjn) ? cls.pjn : [];
    h += '<p class="small" style="margin:12px 0 4px;"><b>\u{1F4E3} Announcements on the projector</b> <span class="muted">(tap as many as you like · with an event up they stand on the right side, 2 at a time · from your Announcements list, the ones showing right now)</span></p>' +
      (NL.length ? '<div class="row" style="gap:6px;flex-wrap:wrap;">' + NL.map(n => btn("news:" + n.id, (on.includes(n.id) ? "✅ " : "") + esc(String(n.title || n.text || "Announcement").slice(0, 40)), on.includes(n.id) ? "gold" : "ghost")).join("") + "</div>"
        : '<p class="small muted" style="margin:0;">No announcements are showing right now. Turn one on in \u{1F4E3} Announcements.</p>'); }
  h += '<p class="small" style="margin:12px 0 4px;"><b>\u{1F5BC}️ Announcement pictures</b> <span class="muted">(tap one to turn it on or off · up to 6 · 2 show at a time)</span></p><div class="pjthumbs">' +
    L.map(p => '<span class="pjth' + (p.on ? "" : " off") + '"><button data-pjx="pic:' + p.id + '" title="Turn on / off">' + (TC && TC.pics && TC.pics()[p.id] ? '<img src="' + TC.pics()[p.id] + '" alt="">' : "…") + "<small>" + (p.on ? "On" : "Off") + '</small></button><button class="x" data-pjx="picDel:' + p.id + '" title="Remove">✖</button></span>').join("") +
    (free.length ? '<label class="pjth add">＋<input type="file" accept="image/*" data-pjup="' + free[0] + '" hidden></label>' : "") + "</div>";
  // 📅 schedule
  h += '<p class="small" style="margin:12px 0 4px;"><b>\u{1F4C5} Today’s schedule</b> <span class="muted">(only you see this list · tap one to jump to it)</span></p><ol class="pjsched">' +
    N.B.map((x, k) => '<li class="' + (k === N.i ? "on" : k < N.i ? "dn" : "") + '"><button data-pjx="jump:' + k + '">' + esc(x.ic + " " + x.t) + (x.rk ? " \u{1F680}" : "") + (x.mg ? " ⚔️" : "") + "</button><span>" + x.m + " min</span></li>").join("") + "</ol>" +
    (N.B.some(x => x.mg) && TC && TC.students ? mgPanel(cls, TC.students(), N) : TC && TC.students ? '<details class="mgplan"><summary class="small"><b>⚔️ Set up next Monday\u2019s Class Game</b></summary>' + mgPanel(cls, TC.students(), null, mgNextMon()) + "</details>" : "");
  h += '<details class="pjedit"' + (open ? " open" : "") + '><summary data-pjx="edtog">✏️ Edit the weekly schedule and Rocketship lines</summary>' + editor(cls) + "</details>";
  return h + "</div>";
}
function editor(cls) {
  const day = edDay || (DAYS.indexOf(pjDay()) >= 1 && DAYS.indexOf(pjDay()) <= 5 ? pjDay() : "mon");
  if (!draft || draft.day !== day) draft = { day, B: JSON.parse(JSON.stringify(pjBlocks(cls, day))), R: rkBase(cls, day) };
  const D = draft;
  let h = '<div class="row" style="gap:6px;margin:8px 0;">' + ["mon", "tue", "wed", "thu", "fri"].map(d => '<button class="btn small ' + (d === day ? "gold" : "ghost") + '" data-pjx="eday:' + d + '">' + DAYN[d] + "</button>").join("") + "</div>";
  h += '<table class="pjtab"><tr><th></th><th>Name</th><th>Min</th><th>Words on the screen</th><th title="Rocketship button is live">\u{1F680}</th><th title="Monday Class Game">⚔️</th><th></th></tr>' +
    D.B.map((x, k) => "<tr><td><input data-pje=\"" + k + ':ic" value="' + esc(x.ic || "") + '" style="width:44px"></td><td><input data-pje="' + k + ':t" value="' + esc(x.t || "") + '" style="width:120px"></td>' +
      '<td><input data-pje="' + k + ':m" type="number" min="1" max="240" value="' + (Number(x.m) || 10) + '" style="width:60px"></td><td><textarea data-pje="' + k + ':w" rows="2" style="width:100%;min-width:220px">' + esc(x.w || "") + "</textarea></td>" +
      '<td><input type="checkbox" data-pje="' + k + ':rk"' + (x.rk ? " checked" : "") + '></td><td><input type="checkbox" data-pje="' + k + ':mg"' + (x.mg ? " checked" : "") + "></td>" +
      '<td style="white-space:nowrap"><button class="linkbtn" data-pjx="eup:' + k + '" title="Move up">▲</button><button class="linkbtn" data-pjx="edn:' + k + '" title="Move down">▼</button><button class="linkbtn" data-pjx="edel:' + k + '" title="Remove">✖</button></td></tr>').join("") + "</table>" +
    '<div class="row" style="gap:6px;margin-top:6px;"><button class="btn small ghost" data-pjx="eadd">＋ Add a block</button></div>' +
    '<p class="small" style="margin:10px 0 4px;"><b>\u{1F680} ' + DAYN[day] + '’s Rocketship line</b></p><div class="row" style="gap:6px;flex-wrap:wrap;align-items:center;"><input data-pjr="t" class="mxin" style="flex:1;min-width:260px" value="' + esc(D.R.t || "") + '">' +
    '<label class="small">Time (for the countdown): <input data-pjr="at" type="time" value="' + esc(D.R.at || "") + '"></label><label class="small">Tag: <input data-pjr="tag" value="' + esc(D.R.tag || "") + '" style="width:170px" placeholder="\u{1F34E} After lunch"></label></div>' +
    '<div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap;"><button class="btn small gold" data-pjx="esave">\u{1F4BE} Save ' + DAYN[day] + '</button><button class="btn small" data-pjx="ecopy">\u{1F4CB} Save + copy these blocks to every weekday</button><button class="btn small ghost" data-pjx="ereset">↩ Back to the usual ' + DAYN[day] + "</button></div>";
  return h;
}
const readDraft = () => {
  if (!draft) return; document.querySelectorAll("[data-pje]").forEach(el => { const [k, f] = el.dataset.pje.split(":"), x = draft.B[Number(k)]; if (!x) return;
    if (f === "rk" || f === "mg") x[f] = el.checked; else if (f === "m") x.m = Math.max(1, Math.min(240, Number(el.value) || 10)); else x[f] = el.value; });
  document.querySelectorAll("[data-pjr]").forEach(el => { draft.R[el.dataset.pjr] = el.value; });
};
const cleanB = B => B.map(x => { const o = { ic: String(x.ic || "⭐").slice(0, 8), t: String(x.t || "Block").slice(0, 40), m: Math.max(1, Math.min(240, Number(x.m) || 10)), w: String(x.w || "").slice(0, 300) }; if (x.rk) o.rk = true; if (x.mg || x.wh) o.mg = true; return o; });
if (typeof document !== "undefined") {
  document.addEventListener("click", async ev => {
    const el = ev.target.closest && ev.target.closest("[data-pjx]"); if (!el || !TC) return;
    const cls = TC.cls(), N = pjNow(cls), [a, x] = el.dataset.pjx.split(/:(.*)/), now = Date.now(), d = azToday(), P = N.P;
    // a new day starts fresh: the whole pj is written at once (on, today, block 1), then this change on top
    const up = (o, msg) => { if (N.today) return TC.save(o, msg); const pj = { on: true, d, i: 0, s: 0, w: {}, ev: "" };
      Object.entries(o).forEach(([k, v]) => { const ks = k.split(".").slice(1); let t = pj; ks.slice(0, -1).forEach(z => { t = t[z] = t[z] || {}; }); t[ks[ks.length - 1]] = v; }); return TC.save({ pj }, msg); };
    const left = N.left;
    if (a === "on") return pjOn(cls) ? TC.save({ "pj.on": false }, "\u{1F4FA} Projector mode is off.") : TC.save(N.today ? { "pj.on": true } : { pj: { on: true, d, i: 0, s: 0, w: {}, ev: "" } }, "\u{1F4FA} Projector mode is on. Open the student screen tab on your projector.");
    if (a === "go") { let i = N.i; if (N.state !== "wait") i = N.B[N.i + 1] ? N.i + 1 : N.i; const b = N.B[i];
      const o = { "pj.i": i, "pj.s": now, "pj.dur": b.m * 60000, "pj.pz": null, "pj.end": false };
      // ⚔️ starting the Monday Class Game block: remember everyone's XP right now (the game counts what's earned from here)
      const startMg = b.mg && TC.students && !(cls.mg && cls.mg.d === d && cls.mg.i === i);
      if (startMg && N.today) o.mg = mgStart(cls, TC.students(), i);
      await up(o); if (startMg && !N.today) await TC.save({ mg: mgStart(TC.cls(), TC.students(), i) }); return; }
    if (a === "mg") { const [m, v] = String(x).split(":"), pd = (el.closest("[data-mgd]") || {}).dataset ? el.closest("[data-mgd]").dataset.mgd : d, plan = pd && pd !== d, dd = plan ? pd : d, T = mgToday(cls, dd), day = plan ? "Monday\u2019s" : "Today\u2019s", clr = plan ? {} : { mg: null };
      if (m === "pick") return TC.save(Object.assign({ ["mgc.pick." + dd]: v }, clr), MG[v].ic + " " + day + " game: " + MG[v].name + (!plan && N.b && N.b.mg && N.state !== "wait" ? ". Press \u25B6 Start to begin it." : "."));
      if (m === "boss") { const L = MG_BOSSES.filter(z => z.id !== (T.boss && T.boss.id)), nb = L[Math.floor(Math.random() * L.length)]; return TC.save(Object.assign({ ["mgc.boss." + dd]: nb.id }, clr), "\u{1F409} " + day + " boss: " + nb.name); }
      if (m === "case") return TC.save({ ["mgc.esc." + dd]: Number(v) }, "\u{1F510} " + day + " room is set.");
      if (m === "str") return TC.save({ "mgc.str": Number(v), mg: null });
      if (m === "open") return TC.save({ "mg.open": true }, "\u{1F6AA} The door is open! \u{1F389}");
      if (m === "restart") return TC.save({ mg: mgStart(cls, TC.students(), N.i) }, "⚔️ The game is counting XP from now."); }
    if (a === "pause" && N.state === "run") return up({ "pj.pz": left });
    if (a === "resume" && N.state === "pause") return up({ "pj.s": now, "pj.dur": left, "pj.pz": null });
    if (a === "add" && (N.state === "run" || N.state === "pause")) { const n = Math.max(1000, left + Number(x) * 60000);
      return N.state === "pause" ? up({ "pj.pz": n }) : up({ "pj.s": now, "pj.dur": n }); }
    if (a === "set") { const v = prompt("How much time is left? (like 12 or 12:30)", fmt(left)); if (v == null) return; const [m, s] = String(v).split(":").map(Number); const n = ((m || 0) * 60 + (s || 0)) * 1000; if (!(n > 0)) return;
      return N.state === "pause" ? up({ "pj.pz": n }) : up({ "pj.s": now, "pj.dur": n, "pj.pz": null, "pj.end": false }); }
    if (a === "end") return up({ "pj.end": true, "pj.pz": null });
    if (a === "back") return up({ "pj.i": Math.max(0, N.i - 1), "pj.s": 0, "pj.pz": null, "pj.end": false });
    if (a === "jump") return up({ "pj.i": Number(x), "pj.s": 0, "pj.pz": null, "pj.end": false });
    if (a === "words") { const t = (document.getElementById("pjWords") || {}).value; if (t == null) return; return up({ ["pj.w." + N.i]: String(t).slice(0, 300) }, ); }
    if (a === "wordsReset") return up({ ["pj.w." + N.i]: null });
    if (a === "rk") { const t = (document.getElementById("pjRkIn") || {}).value; return up({ "pj.rk": String(t || "").slice(0, 120) }); }
    if (a === "rkReset") return up({ "pj.rk": null });
    if (a === "ev") return TC.save(x ? { pjev: x, pjev2: cls.pjev2 === x ? "" : cls.pjev2 || "" } : { pjev: "", pjev2: "" });
    if (a === "ev2") return TC.save({ pjev2: x || "" }, x ? "\u{1F3AC} Two events side by side on the projector." : "Back to one event.");
    if (a === "pic") { const L = (cls.pjp || []).map(p => p.id === x ? Object.assign({}, p, { on: !p.on }) : p); return TC.save({ pjp: L }); }
    if (a === "news") { const L = Array.isArray(cls.pjn) ? cls.pjn.slice() : [], k = L.indexOf(x); if (k >= 0) L.splice(k, 1); else L.push(x);
      return TC.save({ pjn: L }, k < 0 ? (N.ev ? "\u{1F4E3} It\u2019s on the projector, on the side next to the event." : "\u{1F4E3} It\u2019s on the projector.") : "Taken off the projector."); }
    if (a === "picDel") { if (!confirm("Remove this picture?")) return; const L = (cls.pjp || []).filter(p => p.id !== x); await TC.save({ pjp: L }); return TC.remove(x); }
    if (a === "edtog") { ev.preventDefault(); open = !open; return TC.rerender(); }
    if (a === "eday") { readDraft(); edDay = x; draft = null; return TC.rerender(); }
    if (a === "eadd") { readDraft(); draft.B.push({ ic: "⭐", t: "New block", m: 10, w: "" }); return TC.rerender(); }
    if (a === "edel") { readDraft(); draft.B.splice(Number(x), 1); return TC.rerender(); }
    if (a === "eup" || a === "edn") { readDraft(); const k = Number(x), j = a === "eup" ? k - 1 : k + 1; if (j < 0 || j >= draft.B.length) return; [draft.B[k], draft.B[j]] = [draft.B[j], draft.B[k]]; return TC.rerender(); }
    if (a === "esave" || a === "ecopy") { readDraft(); const B = cleanB(draft.B), Rk = { t: String(draft.R.t || "").slice(0, 120), at: draft.R.at || "", tag: String(draft.R.tag || "").slice(0, 40) };
      const o = { ["pjs." + draft.day]: B, ["pjr." + draft.day]: Rk };
      if (a === "ecopy") ["mon", "tue", "wed", "thu", "fri"].forEach(dd => { o["pjs." + dd] = B; });
      return TC.save(o, a === "ecopy" ? "\u{1F4C5} Saved, and every weekday has these blocks now." : "\u{1F4C5} " + DAYN[draft.day] + " is saved."); }
    if (a === "ereset") { if (!confirm("Go back to the usual " + DAYN[draft.day] + "?")) return; const dd = draft.day; draft = null; return TC.save({ ["pjs." + dd]: null, ["pjr." + dd]: null }, "↩ " + DAYN[dd] + " is back to the usual."); }
  });
  document.addEventListener("change", async ev => {
    const el0 = ev.target; if (el0 && el0.dataset && TC) {
      if (el0.dataset.mgboss != null) { const pd = el0.closest("[data-mgd]") ? el0.closest("[data-mgd]").dataset.mgd : azToday(), plan = pd !== azToday();
        return TC.save(Object.assign({ ["mgc.boss." + pd]: Number(el0.value) }, plan ? {} : { mg: null }), "\u{1F409} " + (plan ? "Monday\u2019s" : "Today\u2019s") + " boss is set."); }
      if (el0.dataset.mgon) { const off = ((TC.cls().mgc || {}).off || []).filter(k => k !== el0.dataset.mgon); if (!el0.checked) off.push(el0.dataset.mgon); return TC.save({ "mgc.off": off }); } }
    const el = ev.target; if (!el || !el.dataset || !el.dataset.pjup || !TC) return; const f = el.files && el.files[0]; if (!f) return;
    const id = el.dataset.pjup, cls = TC.cls();
    try { await TC.upload(f, id); await TC.save({ pjp: (cls.pjp || []).concat([{ id, on: true }]) }, "\u{1F5BC}️ Picture added."); } catch (e) { TC.flash("Couldn’t add it — " + (e.code || e.message)); }
  });
  // the console's countdown text ticks without redrawing the page
  setInterval(() => { if (!TC) return; const cls = TC.cls(); if (!pjOn(cls)) return; const N = pjNow(cls), t = N.state === "run" ? fmt(N.left) : N.state === "pause" ? "⏸ " + fmt(N.left) : N.state === "up" ? "TIME!" : "Ready";
    document.querySelectorAll("[data-pjlive],#pjLive").forEach(e => { if (e.textContent !== t) e.textContent = t; });
    const k = N.state + N.i; if (TC._k != null && TC._k !== k && TC.rerender) TC.rerender(); TC._k = k;
    // ⚔️ the Monday Class Game: write the result once (boss/duck down, or the block ended), then add students who reach 120 + rings later
    if (TC.students && cls.mg && cls.mg.d === N.d) { const S = mgState(cls, TC.students(), N);
      // 🔐 a student typed the Escape Room password on their own page: open the door (once)
      if (S && S.k === "esc" && !S.win && !S.done && S.locks >= 5 && !TC._escW) { const who = escCracked(cls, TC.students()); if (who) { TC._escW = 1; TC.save({ "mg.open": true, "mg.by": String(who.name || "").split(" ")[0] }).finally(() => { TC._escW = 0; }); } }
      if (S && !S.done && !S.wait && (S.win || S.over) && !TC._mgW) { TC._mgW = 1; TC.save(Object.assign({ "mg.done": true, ["mgWins." + N.d]: mgResult(cls, TC.students(), S) }, {})).finally(() => { TC._mgW = 0; }); }
      else if (S && S.done && Date.now() - (TC._mgG || 0) > 30000) { TC._mgG = Date.now(); const ok = mgGrow(cls, TC.students()); if (ok) TC.save({ ["mgWins." + N.d + ".ok"]: ok }); } }
    // 🔔 the timer just ended: if the projector tab on this computer didn't ding within a moment, the console dings
    const ck = N.d + ":" + N.i + ":" + (N.P.s || 0);
    const proj = Date.now() - heardAlive < 5000; bookDing(N, !proj);
    if (N.state === "up" && N.P.s && TC._ding !== ck) { const fresh = TC._ding != null || Date.now() - (Number(N.P.s) + N.dur) < 5000; TC._ding = ck;
      if (fresh && !bookedFor(ck) && !proj) setTimeout(() => { if (heard[ck]) return; const a = audio(); if (!a) return; const go = () => { const t = a.currentTime + .05; [0, .55, 1.1].forEach(d => bell(a, t + d, .6)); };
        if (a.state === "running") go(); else a.resume().then(go).catch(() => {}); }, 700); } }, 500);
  // the console tab gets taps all the time, so its sound is always allowed
  ["pointerdown", "keydown"].forEach(t => document.addEventListener(t, () => { if (!TC) return; try { const a = audio(); if (a && a.state !== "running") a.resume(); } catch (e) {} }, { passive: true }));
}

/* ---------- 👀 At a glance: the Rocketship link + who went ---------- */
export function pjRkGlance(cls, students) {
  if (!cls) return "";
  const d = azToday(), went = (students || []).filter(s => !s.isTeacher && s.rkw && s.rkw.d === d).sort((a, b) => String(a.rkw.t).localeCompare(String(b.rkw.t)));
  const live = pjRkLive(cls);
  return '<div class="card pjrkcard" id="pjRkCard"><div class="card-head"><h2>\u{1F680} Rocketship link</h2><span class="fact">' + (live ? "\u{1F7E2} button is live right now" : "button is off right now") + "</span></div>" +
    '<div class="row" style="gap:6px;"><input id="rkLinkIn" class="mxin" style="flex:1;min-width:260px" placeholder="Paste the Rocketship link here" value="' + esc(rkLinkToday(cls) ? cls.rkLink : "") + '"><button class="btn small gold" data-act="rkLinkSave">\u{1F4BE} Save</button></div>' +
    (rkLinkToday(cls) ? '<p class="small" style="margin:6px 0 0;color:#2E8A4A;"><b>\u2705 Today\u2019s link is saved.</b></p>' : '<p class="small" style="margin:6px 0 0;color:#C9302C;"><b>\u26A0\uFE0F Paste today\u2019s link.</b> The link changes every day, so yesterday\u2019s doesn\u2019t work and the student button stays off until you save today\u2019s.</p>') +
    '<p class="small muted" style="margin:6px 0 0;">Students with full Planet JP tanks (120 XP + rings) get a <b>\u{1F680} Go to Rocketship!</b> button during a Rocketship block on the projector timer (it has to be running), before 2:00 pm.</p>' +
    '<p class="small" style="margin:8px 0 0;"><b>\u{1F680} Went today (' + went.length + "):</b> " + (went.length ? went.map(s => esc(s.name || "?") + ' <span class="muted">' + new Date(s.rkw.t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Phoenix" }) + "</span>").join(" · ") : '<span class="muted">nobody yet</span>') + "</p></div>";
}

/* ---------- 🧑‍🎓 the student's Rocketship button ---------- */
let sR = null, sSig2 = "", sLast = null, sTick = null;
// 🚀 Dec 7 (Ms. Ariana): once a Rocketship block has started today, a student with full tanks who hasn't opened the link yet keeps
// the button on their page until they tap it (even after the block ends or 2:00 pm), so it can't get lost behind Planet JP and the like.
const rkReached = cls => { if (!pjOn(cls) || !rkLinkToday(cls)) return false; const N = pjNow(cls);
  return !!N.today && N.B.some((x, k) => x.rk && (k < N.i || (k === N.i && N.state !== "wait"))); };
const rkShow = (cls, st, full) => !!(cls && st && full) && (pjRkLive(cls) || (rkReached(cls) && !(st.rkw && st.rkw.d === azToday())));
const RK_FULL = ".hatchover, .battleover, .prizeover, .bookover, .qbover, .cafover, .rvover, .pjover, .pgover, .hgover, .dmover, .mbroomrover, .bparty, .cintro, .safover, .kdgame, .kdover";
function rkMini() { if (!sR) return; const m = sR.classList.contains("went") || !!document.querySelector(RK_FULL); if (sR.classList.contains("mini") !== m) sR.classList.toggle("mini", m); }
export function rkStudentSync(o) {
  sLast = o; if (!sTick && typeof window !== "undefined") sTick = setInterval(() => { if (sLast) rkStudentSync(sLast); }, 15000);   // the block ending / 2:00 pm
  const cls = o && o.cls, st = o && o.st, show = rkShow(cls, st, o && o.full);
  if (!show) { if (sR) { clearInterval(sR._mt); sR.remove(); sR = null; sSig2 = ""; } return; }
  const went = st.rkw && st.rkw.d === azToday(), s2 = (went ? 1 : 0) + "|" + cls.rkLink;
  if (sR && s2 === sSig2) return; sSig2 = s2;
  if (!sR) { sR = document.createElement("div"); sR.id = "rkroot"; document.body.appendChild(sR);
    // 🔗 Dec 9 (Ms. Ariana): "the link doesn't work for some students": it's a real link now (a tap on a link is never blocked
    // the way a pop-up can be), and it always opens, even if the button was about to go away
    sR.addEventListener("click", e => { const b = e.target.closest("[data-rk]"); if (!b || !sR || !sR._o) return; const O = sR._o;
      if (!(O.st.rkw && O.st.rkw.d === azToday())) { const rkw = { d: azToday(), t: new Date().toISOString() }; setTimeout(() => { O.st.rkw = rkw; if (O.patch) O.patch({ rkw }); sSig2 = ""; rkStudentSync(O); }, 400); } }); }   // the link opens first, then the button updates
  sR._o = o;
  // 🚀 Dec 7 (Ms. Ariana): after they've opened it, or while a full-screen view is up (Planet JP and the like), it shrinks to a little
  // 🚀 tab on the left edge so it never covers anything; not opened yet + no full-screen view = the big button at the bottom
  sR.classList.toggle("went", !!went); rkMini();
  if (!sR._mt) sR._mt = setInterval(rkMini, 700);
  const url = /^https?:\/\//i.test(String(cls.rkLink || "").trim()) ? String(cls.rkLink).trim() : "https://" + String(cls.rkLink || "").trim().replace(/^\/+/, "");
  sR.innerHTML = '<a class="rkgo" data-rk="go" href="' + esc(url) + '" target="_blank" rel="noopener"><span class="rkic">\u{1F680}</span><span><b>Go to Rocketship!</b><small>' + (went ? "Open it again" : "120 XP and your rings: you made it!") + "</small></span></a>";
}
