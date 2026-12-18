/* ---------- ✨ Sparkle Charm Day (Dec 15, Ms. Ariana) ----------
   On days Ms. Ariana marks as Sparkle Charm Days (cls.scDays = { "YYYY-MM-DD": true }), students earn Sparkle Charms for doing work:
     · 1 charm for each ring they close that day (their required rings, swaps count, excused rings count)
     · 1 charm for reaching 120 XP
   Each charm gives one future egg a 20% Sparkle chance (eggBoost.sc, used up one per egg by the server hatch, before the 5% charms).
   The student's page adds the new charms by itself, one save each time the number goes up: scd = { d, n } (what it already gave). */
import { esc } from "./game.js?v=20261217j";
import { azToday } from "./collect.js?v=20261217e";
import { subReq, ringDay, mondayOf, addDays } from "./doors.js?v=20261217j";

const dayTot = (st, d) => { const h = (((st && st.xpHist) || {})[d]) || {}; return Math.round(Math.max(Number(h.d) || 0, Number(h.l) || 0)); };
export const scOn = (cls, d) => !!(((cls && cls.scDays) || {})[d || azToday()]);
export const scNext = cls => Object.keys((cls && cls.scDays) || {}).filter(k => cls.scDays[k] && k >= azToday()).sort();

// how many rings are closed today (out of how many) + whether they hit 120
export function scProgress(st, cls, d) {
  d = d || azToday(); const h = (((st && st.xpHist) || {})[d]) || {}, rd = ringDay(st, cls), fx = new Set(Array.isArray(h.fix) ? h.fix : []);
  const rows = (subReq(st, cls, mondayOf(d)).rows || []);
  let rings = 0, closed = 0;
  rows.forEach(r => { const n = (r.ks || [r.k]).length; rings += n;
    if (h.full || (r.ks || []).every(k => fx.has(k))) { closed += n; return; }
    closed += Math.min(n, Math.floor((Number((h.sub || {})[r.src]) || 0) / rd)); });
  const goal = (cls && Number(cls.goal)) || 120, hit = !!h.full || dayTot(st, d) >= goal;
  return { rings, closed, hit, earned: closed + (hit ? 1 : 0), max: rings + 1 };
}
const given = (st, d) => { const g = st && st.scd; return g && g.d === d ? Number(g.n) || 0 : 0; };

let C = { st: null, cls: null, patch: null, preview: false }, saving = false, pop = null;
export function scSync(c) {
  C = Object.assign(C, c || {});
  const st = C.st, cls = C.cls, d = azToday(); if (!st || !cls || !scOn(cls, d) || saving) return;
  const P = scProgress(st, cls, d), have = given(st, d), add = P.earned - have; if (add <= 0) return;
  const eb = Object.assign({}, st.eggBoost || {}); eb.sc = (Number(eb.sc) || 0) + add;   // ✨ Sparkle Charm Day charms: a 20% Sparkle chance each (the server reads eggBoost.sc)
  pop = { n: add, total: P.earned }; showPop();
  if (C.preview || !C.patch) return;
  saving = true; Promise.resolve(C.patch({ eggBoost: eb, scd: { d, n: P.earned } })).catch(() => {}).finally(() => { saving = false; });
}
function showPop() {
  if (typeof document === "undefined" || !pop) return;
  const old = document.querySelector(".scpop"); if (old) old.remove();
  const d = document.createElement("div"); d.className = "scpop";
  d.innerHTML = '<div class="scpopin"><b>✨ +' + pop.n + " Sparkle Charm" + (pop.n === 1 ? "" : "s") + "!</b><small>" + pop.total + " today · each one = a 20% Sparkle egg</small></div>";
  document.body.appendChild(d); setTimeout(() => d.remove(), 4200); pop = null;
}

// 🎨 Ms. Ariana's charm pictures (assets/sparkle/sc-charm.webp, sc-slot.webp); the emoji shows until they're uploaded
const scPic = (f, e) => '<img src="assets/sparkle/' + f + '.webp" alt="" onerror="this.replaceWith(document.createTextNode(\'' + e + '\'))">';
// ✨ the card at the top of the Checklist on a Sparkle Charm Day (and a heads-up the school day before one)
export function scCard(st, cls) {
  if (!st || !cls) return "";
  const d = azToday();
  if (!scOn(cls, d)) { const nx = scNext(cls)[0]; if (!nx || nx !== addDays(d, 1)) return "";
    return '<div class="card sccard soon"><div class="sch"><span class="scic">✨</span><div><b>Tomorrow is a Sparkle Charm Day!</b><small>Every ring you close and hitting 120 XP earns a Sparkle Charm.</small></div></div></div>'; }
  const P = scProgress(st, cls, d), eb = Number((st.eggBoost || {}).sc) || 0;
  const slots = Array.from({ length: P.max }, (_, i) => '<span class="scslot' + (i < P.earned ? " on" : "") + '" title="' + (i < P.rings ? "Ring " + (i + 1) : "120 XP") + '">' + scPic("sc-slot", i < P.earned ? "" : i < P.rings ? "\u{1F48D}" : "\u2B50") + (i < P.earned ? scPic("sc-charm", "\u2728") : "") + "<small>" + (i < P.rings ? "Ring " + (i + 1) : "120 XP") + "</small></span>").join("");
  return '<div class="card sccard"><div class="sch"><span class="scic">' + scPic("sc-charm", "\u2728") + '</span><div><b>Sparkle Charm Day!</b><small>Every ring you close = 1 Sparkle Charm. Hit 120 XP = 1 more! Each charm gives one egg a <b>20% Sparkle chance</b>!</small></div></div>' +
    '<div class="scslots">' + slots + "</div>" +
    '<p class="scline">' + (P.earned >= P.max ? "\u{1F31F} You earned every charm today!" : P.earned + " of " + P.max + " charms today") + (eb ? " · ✨ " + eb + " charm" + (eb === 1 ? "" : "s") + " waiting for your next eggs" : "") + "</p></div>";
}

// the console card (Daily tab): make today a Sparkle Charm Day, or pick days ahead
export function scAdmin(cls, students) {
  const d = azToday(), on = scOn(cls, d), next = scNext(cls).filter(k => k !== d);
  const got = on ? (students || []).filter(s => !s.isTeacher && s.companionId).map(s => given(s, d)).reduce((a, b) => a + b, 0) : 0;
  return '<div class="card scadmin"><div class="card-head"><h2>✨ Sparkle Charm Day</h2><span class="fact">' + (on ? "TODAY" : next.length ? "next: " + esc(new Date(next[0] + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })) : "off") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">On a Sparkle Charm Day students earn a <b>Sparkle Charm</b> for every ring they close and one more for reaching 120 XP. Each charm gives one egg a <b>20% Sparkle chance</b> (4× the regular Sparkle Charm). Great for a harder day.</p>' +
    '<div class="row" style="gap:8px;flex-wrap:wrap;align-items:center;">' +
    '<button class="btn small' + (on ? " ghost" : " gold") + '" data-act="scToday">' + (on ? "Turn off for today" : "✨ Make today a Sparkle Charm Day") + "</button>" +
    '<input type="date" id="scDate" class="mxin" min="' + d + '" style="max-width:170px;"><button class="btn ghost small" data-act="scAdd">Add that day</button></div>' +
    (next.length ? '<p class="small" style="margin:8px 0 0;">Coming up: ' + next.map(k => esc(new Date(k + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })) + ' <button class="linkbtn" data-act="scDel" data-d="' + k + '" title="Remove">✖</button>').join(" · ") + "</p>" : "") +
    (on ? '<p class="small muted" style="margin:6px 0 0;">✨ ' + got + " charms earned by the class so far today.</p>" : "") + "</div>";
}
