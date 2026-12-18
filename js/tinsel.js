/* ---------- 🦌 Tinsel: the exclusive reindeer Nebble (Dec 14, plan: claude/tinsel-reindeer-nebble.md) ----------
   Anyone at grade level in Math, Reading AND Language (the Grade Level Quest's "at grade level": a test passed at their own
   grade or higher in that subject, st.grade = 4 or 5) by the end of the first school day back from winter break can adopt
   Tinsel. After that day nobody new can get it; anyone who has it keeps it forever (it can't be released).
   The card sits right above the Treasure Vault (vault page, or My Companion when the doors are off). It adopts by itself. One write when they adopt (planet.pets.o.tinsel). */
import { esc } from "./game.js?v=20261218d";
import { azToday } from "./collect.js?v=20261218d";
import { addDays } from "./doors.js?v=20261218d";
import { breakRuns } from "./calendar.js?v=20261218d";
import { atGradeLevel } from "./quest-ui.js?v=20261218d";
import { planetNow, planetSave } from "./safari.js?v=20261218d";
import { PERSONALITIES } from "./pets.js?v=20261218d";

const SUBS = [["m", "Math", "\u{1F522}"], ["r", "Reading", "\u{1F4D6}"], ["l", "Language", "✏️"]];
const FALLBACK = "2027-01-04";   // the Monday after New Year, if the break isn't on the calendar
const wd = iso => new Date(iso + "T12:00:00").getDay();
let C = { st: null, cls: null, rerender: null, preview: false }, pop = null;
let tried = "";
// 🦌 Dec 15 (Ms. Ariana): Tinsel unlocks by itself the moment all 3 subjects are at grade level (no button to find), with the pop-up
export function tinselSync(c) {
  C = Object.assign(C, c || {});
  const st = C.st; if (!st || hasTinsel(st) || tried === st.id) return;
  const P = tinselProgress(st); if (!P || P.n < 3 || azToday() > tinselDeadline(C.cls)) return;
  tried = st.id; setTimeout(adopt, 400);
}

// The first school day back after the winter break on the class calendar (a break that touches Dec 20 – Jan 6).
export function tinselDeadline(cls) {
  const r = breakRuns(cls).filter(b => b.end >= "2026-12-20" && b.start <= "2027-01-06").sort((a, b) => b.days.length - a.days.length)[0];
  if (!r) return FALLBACK;
  const off = (cls && cls.offDays) || {}; let d = addDays(r.end, 1);
  while (wd(d) === 0 || wd(d) === 6 || off[d]) d = addDays(d, 1);
  return d;
}
export const hasTinsel = st => !!((((st || {}).planet || {}).pets || {}).o || {}).tinsel;
export function tinselProgress(st) { const A = atGradeLevel(st); if (!A) return null; return { A, n: SUBS.filter(([k]) => A[k]).length }; }
function daysLeft(dl) { const t = azToday(); let n = 0, d = t; while (d < dl && n < 60) { d = addDays(d, 1); n++; } return n; }
function snow() { let h = ""; for (let i = 0; i < 22; i++) h += '<i style="left:' + ((i * 37) % 100) + "%;animation-delay:-" + ((i * 1.7) % 9).toFixed(1) + "s;animation-duration:" + (7 + (i % 5)) + "s;--s:" + (3 + (i % 4)) + 'px"></i>'; return '<div class="tnsnow">' + h + "</div>"; }

export function tinselCard(st, cls) {
  if (!st) return "";
  const dl = tinselDeadline(cls), today = azToday(), own = hasTinsel(st);
  if (!own && today > dl) return "";                         // the window closed
  if (own && today > addDays(dl, 14)) return "";             // a couple of weeks of bragging, then the card goes away
  const P = tinselProgress(st), n = P ? P.n : 0, ready = !own && n === 3;
  let h = '<div class="card tinselcard' + (own ? " got" : ready ? " ready" : "") + '">' + snow() + '<div class="tnhills"></div><div class="tninner">';
  h += '<div class="tnbadge">✨ EXCLUSIVE · WINTER 2026 ✨</div>';
  h += '<div class="tnpic"><div class="tnglow"></div><img class="tnimg' + (own || ready ? "" : " sil") + '" src="assets/pets/tinsel' + (own ? "-happy" : "") + '.webp" alt="Tinsel">' + (own || ready ? "" : '<span class="tnq">?</span>') + "</div>";
  h += '<h2 class="tntitle">' + (own ? "Tinsel is yours! \u{1F98C}" : "Tinsel the Reindeer Nebble") + "</h2>";
  if (own) h += '<p class="tnlede">You reached grade level in all 3 core subjects! Find Tinsel in the <b>Special</b> row of My Nebbles.</p>';
  else {
    h += '<p class="tnlede">Get to <b>grade level</b> in Math, Reading <i>and</i> Language before we come back from break to adopt this one-of-a-kind Nebble.</p>';
    if (!P) h += '<p class="tnsm">Ms. Ariana is setting up your grade. Check back soon!</p>';
    else {
      h += '<div class="tnsubs">' + SUBS.map(([k, nm, e]) => '<span class="tnsub' + (P.A[k] ? " on" : "") + '"><b>' + (P.A[k] ? "✅" : e) + "</b>" + nm + "</span>").join("") + "</div>";
      // ✨ the checklist's glass tube with the gold sparkle fill, and the gold gem in the socket when all 3 are done
      h += '<div class="tnbar"><span class="tube tntube' + (n === 3 ? " full" : "") + '"><span class="tfill" style="width:' + Math.round(n / 3 * 100) + '%"><i class="tshine"></i></span>' +
        '<span class="tlabel">' + n + " of 3 subjects at grade level</span>" + '<span class="tcap"><img class="tsock" src="assets/ui/ck/socket.webp" alt="">' +
        (n === 3 ? '<img class="tgem" src="assets/ui/ck/gem-gold.webp" alt="Done!">' : "") + "</span></span></div>";
    }
    const dlD = new Date(dl + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }), left = daysLeft(dl);
    h += ready ? '<button class="btn tnbtn" data-tinsel="adopt">\u{1F98C} Adopt Tinsel!</button>'
      : '<div class="tndl">⏳ Last day: <b>' + esc(dlD) + "</b>" + (left ? " (" + left + " day" + (left === 1 ? "" : "s") + " left)" : " (today!)") + "</div>";
  }
  return h + "</div></div>";
}

function adopt() {
  const st = C.st; if (!st || hasTinsel(st)) return;
  const P = tinselProgress(st); if (!P || P.n < 3 || azToday() > tinselDeadline(C.cls)) return;
  const p = planetNow(), pets = Object.assign({}, p.pets || {}), o = Object.assign({}, pets.o || {});
  o.tinsel = { n: "Tinsel", p: PERSONALITIES[Math.floor(Math.random() * PERSONALITIES.length)].k, h: "", at: azToday() };
  pets.o = o; p.pets = pets; planetSave(p);
  pop = true; showPop(); if (C.rerender) C.rerender();
}
function showPop() {
  const d = document.createElement("div"); d.className = "tnpop";
  d.innerHTML = '<div class="tnpopbox">' + snow() + '<div class="tnpopin"><img src="assets/pets/tinsel-happy.webp" alt=""><h2>Tinsel joined your Nebbles!</h2>' +
    "<p>You're at grade level in Math, Reading and Language. Tinsel is one of a kind, just like you!" + (C.preview ? " (Preview: nothing was saved.)" : "") +
    '</p><button class="btn" data-tinsel="close">Yay! \u{1F389}</button></div></div>';
  document.body.appendChild(d);
}
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-tinsel]"); if (!b) return;
  if (b.dataset.tinsel === "adopt") adopt();
  if (b.dataset.tinsel === "close") { const p = b.closest(".tnpop"); if (p) p.remove(); }
});
