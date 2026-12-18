/* ---------- 👀 At a glance (Dec 2, Ms. Ariana): its own console tab ----------
   1. 🚀 Who is ready for Planet JP right now (and who already launched / is still filling up).
   2. 📊 Each student's XP for one day in Math, Reading and Language, or the subject that replaces it on their own plan.
   Reads nothing new: it uses the student saves the console already has (xpHist) and the Planet JP fuel check. */
import { esc } from "./game.js?v=20261217j";
import { azToday } from "./collect.js?v=20261217e";
import { portalDay, hasSwap, addDays, ringDay } from "./doors.js?v=20261217j";
import { subFor, SUB_NAMES } from "./teams.js?v=20261217j";
import { planetOn, phase, fuel } from "./planet.js?v=20261217j";

const nm = x => esc(x.fullName || x.name);
const kidsOf = students => (students || []).filter(x => x.companionId && !x.isTeacher).slice().sort((a, b) => String(a.fullName || a.name).localeCompare(String(b.fullName || b.name)));

function planetCard(students, cls) {
  let h = '<div class="card glcard" id="glPlanet"><div class="card-head"><h2>\u{1F680} Planet JP at a glance</h2>';
  if (!planetOn(cls)) return h + '</div><p class="muted small">Planet JP is off right now.</p></div>';
  const kids = kidsOf(students), by = { go: [], ready: [], landed: [], fill: [], scrubbed: [], off: [] };
  kids.forEach(x => { let p = "off"; try { p = phase(x, cls); } catch (e) {} (by[p] || by.off).push(x); });
  const ready = by.go.concat(by.ready);
  h += '<span class="fact">' + ready.length + " ready · " + by.landed.length + " launched</span></div>";
  const chips = (L, cl, extra) => L.length ? '<div class="glchips">' + L.map(x => '<span class="glchip ' + cl + '">' + nm(x) + (extra ? extra(x) : "") + "</span>").join("") + "</div>" : '<p class="muted small" style="margin:2px 0 6px;">Nobody.</p>';
  const pct = x => { try { const f = fuel(x, cls); return " <small>" + Math.round((f.pct || 0) * 100) + "%</small>"; } catch (e) { return ""; } };
  h += '<h3 class="glh">✅ Ready to launch (' + ready.length + ")" + (by.ready.length && !by.go.length ? ' <span class="muted small">the launch window isn’t open yet</span>' : "") + "</h3>" + chips(ready, "ok");
  h += '<h3 class="glh">\u{1FA90} Already launched today (' + by.landed.length + ")</h3>" + chips(by.landed, "done");
  h += '<details class="glmore"><summary>⛽ Still filling up (' + by.fill.length + ")" + (by.scrubbed.length ? " · ❌ missed the window (" + by.scrubbed.length + ")" : "") + "</summary>" +
    chips(by.fill, "fill", pct) + (by.scrubbed.length ? '<p class="small" style="margin:8px 0 2px;"><b>Missed the launch window</b></p>' + chips(by.scrubbed, "miss") : "") + "</details>";
  return h + "</div>";
}

function xpCard(students, cls, back, only) {
  only = ["m", "r", "l"].includes(only) ? only : "";
  const kids = kidsOf(students), today = azToday();
  let date = today;
  for (let i = 0; i < back; i++) { date = addDays(date, -1); while ([0, 6].includes(new Date(date + "T12:00:00").getDay())) date = addDays(date, -1); }
  const label = date === today ? "Today" : new Date(date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  const doneK = (x, k) => { const sub = (((x.xpHist || {})[date] || {}).sub) || {}; return Math.round(Number(sub[subFor(cls, x, k, date)]) || 0) >= ringDay(x, cls); };
  // 🔎 Dec 2 (Ms. Ariana): tap a subject to see only that subject; who still needs it comes first
  const list = only ? kids.slice().sort((a, b) => doneK(a, only) - doneK(b, only)) : kids, nDone = only ? kids.filter(x => doneK(x, only)).length : 0;
  const rows = list.map(x => { const p = portalDay(x, cls, date), sw = hasSwap(x, cls), sub = (((x.xpHist || {})[date] || {}).sub) || {}, need = ringDay(x, cls);
    // each core spot shows its own subject, or the subject that replaces it on the student's own plan (with that name)
    const td = k => { const src = subFor(cls, x, k, date), have = Math.round(Number(sub[src]) || 0);
      return '<td class="' + (have >= need ? "ok" : have ? "part" : "none") + '">' + (src !== k ? "<em>" + esc(SUB_NAMES[src] || src) + "</em> " : "") + "<b>" + have + "</b><small>/" + need + "</small></td>"; };
    if (only) return "<tr><th>" + nm(x) + (sw && subFor(cls, x, only) !== only ? ' <span class="glswap">own plan</span>' : "") + "</th>" + td(only) + "</tr>";
    return "<tr><th>" + nm(x) + (sw ? ' <span class="glswap" title="On their own plan (a replacement subject)">own plan</span>' : "") + "</th>" +
      '<td class="' + (p.total >= p.goal ? "ok" : p.total ? "part" : "none") + '"><b>' + p.total + "</b><small>/" + p.goal + "</small></td>" + td("m") + td("r") + td("l") + "</tr>"; }).join("");
  const NM = { m: "\u2797 Math", r: "\u{1F4D6} Reading", l: "\u270F\uFE0F Language" };
  const pick = '<div class="glpick">' + [["", "All subjects"], ["m", NM.m], ["r", NM.r], ["l", NM.l]].map(([k, t]) => '<button class="glpb' + (only === k ? " on" : "") + '" data-act="glSub" data-k="' + k + '">' + t + "</button>").join("") +
    (only ? '<span class="glcount"><b>' + nDone + "</b> of " + kids.length + " done</span>" : "") + "</div>";
  const hd = k => '<th><button class="glth' + (only === k ? " on" : "") + '" data-act="glSub" data-k="' + (only === k ? "" : k) + '" title="' + (only === k ? "Show all subjects" : "Show only this subject") + '">' + NM[k] + "</button></th>";
  return '<div class="card glcard" id="glXp"><div class="card-head"><h2>\u{1F4CA} XP by subject</h2></div>' +
    '<div class="row" style="gap:8px;align-items:center;margin-bottom:8px;"><button class="btn ghost small" data-act="glDay" data-d="1" title="An earlier school day">◀</button><b>' + esc(label) + "</b>" +
    (back > 0 ? '<button class="btn ghost small" data-act="glDay" data-d="-1" title="A newer day">▶</button>' : "") +
    '<span class="muted small" style="margin-left:auto;">✅ green = done · yellow = started · a student on their own plan shows the replacement subject’s name</span></div>' + pick +
    '<div class="gltable' + (only ? " one" : "") + '"><table><thead><tr><th>Student</th>' + (only ? hd(only) : "<th>Total XP</th>" + hd("m") + hd("r") + hd("l")) + "</tr></thead><tbody>" + rows + "</tbody></table></div></div>";
}

export function glanceTab(students, cls, back, only) {
  if (!cls) return "";
  return planetCard(students, cls) + xpCard(students, cls, Math.max(0, Number(back) || 0), only);
}
