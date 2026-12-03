/* ---------- 🏁 Daily Challenges (Dec 2, Ms. Ariana) ----------
   One challenge a day, the SAME for the whole class. She plans them by day on the console (cls.dcp = { "YYYY-MM-DD": key }),
   announces it in Morning mode (a "Daily Challenge" step on the projector), and every student sees their own progress in a
   tall card in the LEFT margin of their page all day (a small button they can open on narrow screens).
   Every challenge is about earning XP and closing rings through the day. No time-of-day pressure.
   Student save (one per challenge day, when they cross the finish): dc = { d: day, k: key, fin: time, won: true|false } + the reward.
   Next morning's Shoutouts list who won / finished (dcShoutGroups). No new reads: class doc + the students' own saves.

   🦆 #1 DUCK DASH: race our class duck up the track.
     · You move with your XP (most of the track); the last stretch opens only with all 3 rings. Finish = 120 XP + 3 rings.
     · The duck runs at YOUR usual pace: your own morning / lunch / end-of-day XP from your last 10 school days
       (a steady class pace if there isn't enough yet). He naps at lunch.
     · Every ring you close drops a banana peel: the duck slips back 12 XP.
     · Beat him: 50 Stardust (Friday: 50 Pearls). Finish after him: 20 Stardust (Friday: 20 Pearls). */
import { esc, companionOf, HEAD_FNS } from "./game.js?v=20261202m";
import { azToday, azNow } from "./collect.js?v=20261202m";
import { portalDay, addDays } from "./doors.js?v=20261202m";

const CA = "assets/challenge/";
export const CHALLENGES = {
  duck: { name: "Duck Dash", short: "Race our class duck to 120 XP + all 3 rings!", win: 50, fin: 20 }
};
const GOAL = 120, PEEL = 12;
/* 🏎️ Dec 2 (Ms. Ariana): beat the duck and your companion wears the red Racing Headband all of the NEXT school day
   (only from winning Duck Dash). Saved with the win: dcWear = { d: next school day, k: "duck" }. */
export const WEAR = { duck: { img: CA + "dd-headband.webp", name: "Racing Headband" } };
const nextSchool = (cls, d) => { const off = (cls && cls.offDays) || {}, t = new Date(d + "T12:00:00"); for (let i = 0; i < 14; i++) { t.setDate(t.getDate() + 1); const iso = isoD(t), w = t.getDay(); if (w && w < 6 && !off[iso]) return iso; } return d; };
export const dcWearing = st => { if (!DC_ON()) return null; const w = st && st.dcWear; return w && w.d === azToday() && WEAR[w.k] ? WEAR[w.k] : null; };
HEAD_FNS.unshift(st => { const w = dcWearing(st); return w ? w.img : ""; });
export const dcPlan = (cls, d) => ((cls && cls.dcp) || {})[d || azToday()] || "";
/* 🚧 Dec 2 (Ms. Ariana): not launched until there's at least a week of challenges. Until then it only works in the
   demo pages (Student demo + the console demo), so she can try it; the real class sees nothing. Flip to true to launch. */
export const DC_LAUNCH = false;
const DC_ON = () => DC_LAUNCH || (typeof location !== "undefined" && /demo\.html$/.test(location.pathname));
export const dcToday = cls => DC_ON() && CHALLENGES[dcPlan(cls)] ? dcPlan(cls) : "";
const isFri = d => new Date(d + "T12:00:00").getDay() === 5;
const isoD = t => t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
const mins = () => { const t = azNow(); return t.h * 60 + t.m; };
const hm = s => { const [h, m] = String(s || "12:00").split(":").map(Number); return h * 60 + (m || 0); };
const art = (f, fb, cl) => '<img class="' + (cl || "") + '" src="' + CA + f + '.webp" alt="" onerror="this.onerror=null;this.src=\'' + fb + '\'">';

/* ---------- 🦆 the duck's pace ---------- */
function usual(st, cls, d) {   // the student's own day: averages of morning (mo), lunch (l) and day (d) XP over their last 10 school days
  const H = (st && st.xpHist) || {}, off = (cls && cls.offDays) || {}, out = [];
  let x = d; for (let i = 0; i < 30 && out.length < 10; i++) { x = addDays(x, -1); const w = new Date(x + "T12:00:00").getDay(); if (!w || w > 5 || off[x]) continue; const h = H[x]; if (h && Number(h.d) > 0 && !h.full) out.push(h); }
  if (out.length < 3) return null;
  const avg = k => out.reduce((n, h) => n + (Number(h[k]) || 0), 0) / out.length, day = avg("d");
  return { mo: Math.min(day, avg("mo")), l: Math.min(day, Math.max(avg("mo"), avg("l") || day * 0.5)), d: day };
}
export function duckXP(st, cls, d, at) {
  const t = at == null ? mins() : at, U = usual(st, cls, d), lunch = hm(cls && cls.lunchCutoff), P = U
    ? [[465, 0], [495, U.mo], [lunch, U.l], [lunch + 45, U.l], [885, U.d]]   // 7:45 start · 8:15 morning · lunch (he naps 45 min) · 2:45 end
    : [[465, 0], [lunch, GOAL * 0.5], [lunch + 45, GOAL * 0.5], [885, GOAL]];
  if (t <= P[0][0]) return 0; if (t >= P[P.length - 1][0]) return P[P.length - 1][1];
  for (let i = 1; i < P.length; i++) if (t <= P[i][0]) { const [a, va] = P[i - 1], [b, vb] = P[i]; return b === a ? vb : va + (vb - va) * (t - a) / (b - a); }
  return 0;
}
function raceState(st, cls) {
  const d = azToday(), p = portalDay(st, cls, d), rings = (p.rings || []).filter(r => r.have >= r.need).length, nR = (p.rings || []).length || 3;
  const xp = Math.min(GOAL, p.total), me = Math.min(1, xp / GOAL * 0.85 + rings / nR * 0.15) * (xp >= GOAL && rings >= nR ? 1 : 0.999);
  const dx = Math.max(0, duckXP(st, cls, d) - PEEL * rings), duck = Math.min(1, dx / GOAL), done = xp >= GOAL && rings >= nR;
  return { d, xp, rings, nR, me, duck, done, duckDone: duck >= 1, peels: rings };
}

/* ---------- 🧑‍🎓 the student's card (left margin, its own layer) ---------- */
let root = null, sig = "", open = false, C = null, cheer = 0, claimBusy = "", lastRings = -1, slipUntil = 0;   // 🍌 the duck shows his slip picture for 2.5 s after a new ring
const racerImg = st => { const c = companionOf(st) || {}, m = /src="([^"]+)"/.exec(c.glyph || ""); return m ? m[1] : ""; };
export function dcSync(o) {   // o = { st, cls, patch, preview }
  C = o; const k = o && o.cls && o.st ? dcToday(o.cls) : "";
  if (!k) { if (root) { root.remove(); root = null; sig = ""; } return; }
  if (!root) { root = document.createElement("div"); root.id = "dcroot"; document.body.appendChild(root); root.addEventListener("click", onClick); }
  const st = o.st, R = raceState(st, o.cls), mine = st.dc && st.dc.d === R.d ? st.dc : null;
  if (R.done && !mine && claimBusy !== R.d && !o.preview) claim(R);
  if (lastRings >= 0 && R.rings > lastRings) { slipUntil = Date.now() + 2500; setTimeout(() => { sig = ""; dcSync(C); }, 2600); } lastRings = R.rings;
  const key = [slipUntil > Date.now(), k, R.d, Math.round(R.me * 200), Math.round(R.duck * 200), R.rings, mine ? mine.won + ":" + mine.cel : "", open, cheer].join("|");
  if (key === sig) return; sig = key;
  root.className = "dcwrap" + (open ? " open" : "");
  root.innerHTML = duckCard(st, R, mine) + '<button class="dcpill" data-dc="toggle">' + art("dd-duck-run", "assets/bracket/host.webp", "dcpillimg") + "<b>" + esc(CHALLENGES[k].name) + "</b><small>" + (mine ? (mine.won ? "You won!" : "Finished!") : Math.round(R.me * 100) + "%") + "</small></button>";
}
function duckCard(st, R, mine) {
  const ri = racerImg(st), pos = f => (8 + f * 82).toFixed(1);   // % from the bottom of the track
  const peels = Array.from({ length: R.peels }, (_, i) => '<span class="dcpeel" style="left:' + (66 + (i % 2) * 14) + "%;bottom:" + (12 + i * 9) + '%">' + art("dd-peel", "assets/battle/st-stun.webp", "dcpeelimg") + "</span>").join("");
  const ahead = R.me >= R.duck, left = Math.max(0, GOAL - R.xp);
  let msg = mine ? (mine.won ? "\u{1F3C6} <b>You beat the duck!</b> +" + (isFri(R.d) ? CHALLENGES.duck.win + " Pearls" : CHALLENGES.duck.win + " Stardust") + '. Tomorrow your companion wears the <b>Racing Headband</b>!' + (st.roomOwned && st.roomOwned.includes("shelf_ddflag") ? " The <b>Checkered Flag</b> is in My Room (shelf spot)." : "") + '<img class="dcwearimg" src="' + WEAR.duck.img + '" alt="" onerror="this.remove()">' : "✅ <b>You finished!</b> +" + (isFri(R.d) ? CHALLENGES.duck.fin + " Pearls" : CHALLENGES.duck.fin + " Stardust") + ". The duck got there first this time.")
    : R.xp >= GOAL ? "Close " + (R.nR - R.rings) + " more ring" + (R.nR - R.rings === 1 ? "" : "s") + " to cross the finish!"
    : (ahead ? "You’re <b>ahead</b>! " : "The duck is ahead! ") + left + " XP" + (R.rings < R.nR ? " + " + (R.nR - R.rings) + " ring" + (R.nR - R.rings === 1 ? "" : "s") : "") + " to go. Every ring drops a banana peel!";
  return '<div class="dccard dc-duck' + (mine ? " fin" : "") + '"><span class="dctag">TODAY’S CHALLENGE</span><span class="dctitle">Duck Dash!</span>' +
    '<div class="dctrack"><div class="dcfinish"></div><i class="dclane l1"></i><i class="dclane l2"></i>' + peels +
    '<button class="dcrun me' + (cheer === 1 ? " hop" : "") + '" data-dc="cheer:me" style="left:30%;bottom:' + pos(R.me) + '%">' + (ri ? '<img src="' + esc(ri) + '" alt="">' : "<span>\u{1F43E}</span>") + "<small>YOU</small></button>" +
    '<button class="dcrun duck' + (cheer === 2 ? " quack" : "") + (R.rings && !mine ? " slipped" : "") + '" data-dc="cheer:duck" style="left:72%;bottom:' + pos(R.duck) + '%">' + art(cheer === 2 || slipUntil > Date.now() ? "dd-duck-slip" : "dd-duck-run", "assets/bracket/host.webp") + "<small>DUCK</small></button>" +
    (mine && !mine.cel ? '<button class="dcfin" data-dc="celebrate">' + art("dd-finish", "assets/battle/win-banner.webp", "dcfinimg") + "<b>FINISH!</b></button>" : "") + "</div>" +
    '<span class="tube s-ss dctube"><span class="tfill" style="width:' + Math.max(3, R.xp / GOAL * 100).toFixed(1) + '%"><i class="tshine"></i></span><span class="tlabel">' + Math.round(R.xp) + "/" + GOAL + " XP · " + R.rings + "/" + R.nR + " rings</span></span>" +
    '<p class="dcmsg">' + msg + "</p></div>";
}
async function claim(R) {
  claimBusy = R.d; const st = C.st, won = !R.duckDone && R.me >= R.duck, fri = isFri(R.d), n = won ? CHALLENGES.duck.win : CHALLENGES.duck.fin;
  const dc = { d: R.d, k: "duck", fin: new Date().toISOString(), won, n, cur: fri ? "pearls" : "dust" }, data = { dc };
  if (won) data.dcWear = { d: nextSchool(C.cls, R.d), k: "duck" };   // 🏎️ the Racing Headband tomorrow
  if (won && !(st.roomOwned || []).includes("shelf_ddflag")) data.roomOwned = (st.roomOwned || []).concat(["shelf_ddflag"]);   // 🏁 first win: the Checkered Flag for My Room
  if (fri) { const kd = JSON.parse(JSON.stringify(st.kd || {})); kd.p = (Number(kd.p) || 0) + n; data.kd = kd; }
  else { const pl = JSON.parse(JSON.stringify(st.planet || {})); pl.dust = (Number(pl.dust) || 0) + n; pl.sv = (Number(pl.sv) || 0) + 1; data.planet = pl; }
  Object.assign(st, data); sig = ""; open = true;
  try { if (C.patch) await C.patch(data); } catch (e) {}
  dcSync(C);
}
function onClick(ev) {
  const b = ev.target.closest("[data-dc]"); if (!b || !C) return; const a = b.dataset.dc;
  if (a === "toggle") { open = !open; sig = ""; return dcSync(C); }
  if (a.startsWith("cheer:")) { cheer = a === "cheer:me" ? 1 : 2; sig = ""; dcSync(C); setTimeout(() => { cheer = 0; sig = ""; dcSync(C); }, 900); return; }
  if (a === "celebrate") { boom(); const st = C.st; if (st.dc) { st.dc = Object.assign({}, st.dc, { cel: 1 }); if (C.patch && !C.preview) C.patch({ dc: st.dc }); } sig = ""; dcSync(C); }
}
function boom() {
  const L = document.createElement("div"); L.className = "dcboom";
  L.innerHTML = Array.from({ length: 36 }, (_, i) => '<i style="left:' + ((i * 29) % 100) + "%;animation-delay:" + ((i * 53) % 700) + "ms;background:" + ["#FFD34D", "#FF7AD9", "#7AE7FF", "#8BF08B", "#FF8A65"][i % 5] + '"></i>').join("") +
    '<div class="dcboomt">' + art("dd-duck-slip", "assets/bracket/host.webp", "dcboomduck") + "<b>" + (C.st.dc && C.st.dc.won ? "YOU BEAT THE DUCK!" : "YOU FINISHED!") + "</b></div>";
  document.body.appendChild(L); setTimeout(() => L.remove(), 3200);
}

/* ---------- 📺 the Morning mode step (projector) ---------- */
export function dcScreen(cls) {
  const k = dcToday(cls); if (!k) return "";
  return '<div class="mxscreen dcscreen dc-' + k + '"><div class="dcsboard">' + '<span class="dcsign">' + art("dd-title", "assets/keep/wood-sign.webp", "dcstitle") + "<b>DUCK DASH</b></span>" + '<h1>Today’s Challenge!</h1>' +
    '<div class="dcsrow">' + art("dd-duck-run", "assets/bracket/host.webp", "dcsduck") + '<ul><li><b>Race our duck</b> to 120 XP and all 3 rings.</li><li>The duck runs at <b>your</b> usual pace, so beat your normal day!</li>' +
    "<li>Every ring you close drops a <b>banana peel</b> and he slips back.</li><li>Beat him and your companion wears the <b>Racing Headband</b> tomorrow!</li><li>Beat him: <b>+" + CHALLENGES.duck.win + (isFri(azToday()) ? " Pearls" : " Stardust") + "</b> · Finish: <b>+" + CHALLENGES.duck.fin + (isFri(azToday()) ? " Pearls" : " Stardust") + "</b></li></ul>" +
    art("dd-peel", "assets/battle/st-stun.webp", "dcspeel") + "</div><p>Watch the left side of your page all day!</p></div></div>";
}

/* ---------- 📣 next morning's Shoutouts ---------- */
export function dcShoutGroups(kids, cls, d) {
  const k = dcPlan(cls, d); if (!DC_ON() || !CHALLENGES[k]) return [];
  const L = (kids || []).filter(s => s.dc && s.dc.d === d && s.dc.fin), dn = s => s.name;
  const won = L.filter(s => s.dc.won), fin = L.filter(s => !s.dc.won);
  return [won.length ? { key: "dcwin", ic: "\u{1F3C1}", t: "Beat the duck in Duck Dash!", names: won.map(s => ({ id: s.id, n: dn(s), w: "won the race!" })) } : null,
    fin.length ? { key: "dcfin", ic: "\u{1F986}", t: "Finished Duck Dash", names: fin.map(s => ({ id: s.id, n: dn(s), w: "120 XP + all rings!" })) } : null].filter(Boolean);
}

/* ---------- 🧑‍🏫 the console card: plan by day ---------- */
let TC = null;
export function dcConsole(c) { TC = c; }
function planDays(cls) { const off = (cls && cls.offDays) || {}, out = [], t = new Date(azToday() + "T12:00:00");
  for (let i = 0; i < 21 && out.length < 6; i++) { const iso = isoD(t), w = t.getDay(); if (w && w < 6 && !off[iso]) out.push(iso); t.setDate(t.getDate() + 1); } return out; }
export function dcCard(cls, students, live) {
  if (!DC_ON()) return "";
  const today = azToday(), k = dcToday(cls), kids = (students || []).filter(s => !s.isTeacher && s.companionId);
  const fin = kids.filter(s => s.dc && s.dc.d === today && s.dc.fin), won = fin.filter(s => s.dc.won);
  const dl = d => d === today ? "Today" : new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  return '<div class="card mxcard dccardc' + (live ? " live" : "") + '" id="dcCard"><div class="card-head"><h2>\u{1F3C1} Daily Challenge</h2><span class="fact">' + (k ? esc(CHALLENGES[k].name) + " today" : "none today") + "</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">Pick a challenge for each day. It shows in Morning mode (after the Warm-up) and on the left side of every student’s page all day.</p>' +
    (k ? '<p style="margin:0 0 8px;"><b>Today so far:</b> ' + won.length + " beat the duck · " + (fin.length - won.length) + " finished · " + (kids.length - fin.length) + " still racing</p>" : "") +
    '<div class="brplan">' + planDays(cls).map(d => { const v = dcPlan(cls, d); return '<div class="brpd' + (v ? " on" : "") + '"><span class="brpdd">' + dl(d) + '</span><select class="mxin" data-dcplan="' + d + '"><option value="">No challenge</option>' +
      Object.entries(CHALLENGES).map(([key, c]) => '<option value="' + key + '"' + (v === key ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") + "</select></div>"; }).join("") + "</div></div>";
}
if (typeof document !== "undefined") document.addEventListener("change", ev => {
  const s = ev.target && ev.target.dataset && ev.target.dataset.dcplan; if (!s || !TC) return;
  const v = ev.target.value; TC.save({ ["dcp." + s]: v || null }, v ? "\u{1F3C1} " + CHALLENGES[v].name + " is set for " + (s === azToday() ? "today" : s) + "." : "No challenge that day.");
});
