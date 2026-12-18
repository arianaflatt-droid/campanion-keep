/* ---------- ☔ Puddle Jump (April, Reading XP mini event, Dec 18) ----------
   Reading XP makes it rain. Every 25 Reading XP this week (Mon–Sun, so weekend reading counts) splashes the student's umbrella
   into the next of 10 puddles on a rainy trail (Ms. Ariana's art, assets/puddle/). Each puddle has a prize the student taps to claim:
   gifts (+30 Sparks, +20 painted eggs / event currency, or +20 Comfort Points), Water creatures to catch, 2 egg puddles, and at the end
   the lost duckling on its lily pad: a Rare-or-better egg + 50 Sparks + the Yellow Rain Hat outfit (once).
   Same pattern as the old Reading Treasure Map (readmap.js). Ms. Ariana turns it on/off in the console (cls.puddleOn).
   Saved on the student: pud = { wk, got: [puddle indexes], log: { i: text } }, pudTotal, outfits["pud-rainhat"]. */
import { esc, SEASON } from "./game.js?v=20261218i";
import { doPull, formOf } from "./collect.js?v=20261218i";
import { weekKey } from "./doors.js?v=20261218i";
import { SUB_NAMES, subFor } from "./teams.js?v=20261218i";
import { weekReading } from "./readmap.js?v=20261218i";

export const PER_PUDDLE = 25;
const A = "assets/puddle/";
// puddle centers in % of the picture (from the 1672×941 original); the first one is the start
const START = { x: 10.5, y: 89.3 };
export const PUDDLES = [
  { n: "Drizzle Dip", k: "gift", x: 27.8, y: 79.2 },
  { n: "Pitter-Patter Pool", k: "catch", rar: "Common", x: 46.4, y: 73.9 },
  { n: "Rainbow Ripple", k: "gift", x: 66.1, y: 73.9 },
  { n: "Splish Spot", k: "egg", x: 72.1, y: 60.6 },
  { n: "Froggy Puddle", k: "catch", rar: "Uncommon", x: 56.5, y: 54.2 },
  { n: "Mud Pie Puddle", k: "gift", x: 38.9, y: 48.4 },
  { n: "Thunder Splash", k: "catch", rar: "Rare", x: 45.8, y: 36.7 },
  { n: "Boot Stomp Basin", k: "egg", x: 63.4, y: 32.9 },
  { n: "Puddle Hop Hollow", k: "gift", x: 74.2, y: 23.4 },
  { n: "Lily Pad Landing", k: "final", x: 87.6, y: 14.9 }
];
const DUCK = { x: 85, y: 45 };   // the lost duckling on a lily pad in the pond
export const puddleOn = cls => !!(cls && cls.puddleOn);
const readSub = (st, cls) => subFor(cls, st, "r");
const pudOf = (st, cls) => { const m = st && st.pud; return m && m.wk === weekKey(cls) ? m : { wk: weekKey(cls), got: [], log: {} }; };
export function puddleState(st, cls) {
  const r = weekReading(st, cls), reached = Math.min(PUDDLES.length, Math.floor(r / PER_PUDDLE)), m = pudOf(st, cls);
  const got = m.got || [], ready = []; for (let i = 0; i < reached; i++) if (!got.includes(i)) ready.push(i);
  return { r, reached, got, ready, m, next: reached < PUDDLES.length ? PUDDLES[reached] : null, toNext: reached < PUDDLES.length ? (reached + 1) * PER_PUDDLE - r : 0 };
}
export const puddleReady = (st, cls) => (puddleOn(cls) ? puddleState(st, cls).ready.length : 0);

const ICON = { gift: "\u{1F381}", catch: "\u{1F41F}", egg: "\u{1F95A}", final: "\u{1F425}" };
const WHAT = { gift: "a gift", catch: "a Water creature to catch", egg: "an egg", final: "the lost duckling!" };
let pop = null;
// A small card for the Checklist tab
export function puddleCard(st, cls) {
  if (!puddleOn(cls)) return "";
  const S = puddleState(st, cls);
  return '<div class="card pudcard"><img class="pudcardpic" src="' + A + 'puddle-umbrella.webp" alt=""><div><h3>\u2614 Puddle Jump</h3><p class="small">Every <b>' + PER_PUDDLE + " Reading XP</b> this week splashes you into the next puddle. " +
    "<b>" + S.reached + " / " + PUDDLES.length + "</b> puddles" + (S.ready.length ? " · <b>" + S.ready.length + " prize" + (S.ready.length === 1 ? "" : "s") + " to claim!</b>" : S.next ? " · " + S.toNext + " more to the next one" : " · you found the duckling! \u{1F425}") + "</p>" +
    '<button class="btn small gold" data-tab="puddle">\u2614 Go puddle jumping</button></div></div>';
}
export function puddleTab(st, cls) {
  const S = puddleState(st, cls), subName = SUB_NAMES[readSub(st, cls)] || "Reading", done = S.got.includes(PUDDLES.length - 1);
  let h = '<div class="card pudtab"><div class="card-head"><div class="pudh"><span class="pudtitle"><img src="' + A + 'puddle-title.webp" alt=""><b>Puddle Jump</b></span></div><span class="fact">' + S.reached + " / " + PUDDLES.length + " puddles</span></div>" +
    '<p class="lede">Reading makes it rain! Every <b>' + PER_PUDDLE + " " + esc(subName) + " XP</b> this week splashes you into the next puddle. Weekend reading counts too. A lost duckling is waiting at the pond. A new trail starts every Monday.</p>";
  if (pop) h += '<div class="rmpop pudpop">' + (pop.img ? '<img src="' + esc(pop.img) + '" alt="">' : '<span class="rmpopic">' + pop.icon + "</span>") + "<div><b>" + pop.title + "</b><br><small>" + esc(pop.sub) + '</small></div><button class="btn small" data-pud="ok">Yay!</button></div>';
  const here = S.reached ? PUDDLES[S.reached - 1] : START;
  h += '<div class="pudmap" style="background-image:url(' + A + 'puddle-bg.webp)">' +
    '<img class="pudcloud c1" src="' + A + 'puddle-cloud.webp" alt=""><img class="pudcloud c2" src="' + A + 'puddle-cloud.webp" alt="">' +
    PUDDLES.map((p, i) => { const got = S.got.includes(i), ready = S.ready.includes(i), locked = i >= S.reached;
      return '<div class="pudspot' + (got ? " got" : ready ? " ready" : locked ? " locked" : "") + (p.k === "final" ? " final" : "") + '" style="left:' + p.x + "%;top:" + p.y + '%">' +
        (ready ? '<button class="pudclaim" data-pud="claim" data-i="' + i + '" title="' + esc(p.n) + '"><img src="' + A + 'puddle-prize.webp" alt=""><b>' + ICON[p.k] + " Claim!</b></button>"
          : '<span class="pudmark" title="' + esc(p.n) + " · " + (i + 1) * PER_PUDDLE + ' XP">' + (got ? "\u2705" : locked ? (i + 1) * PER_PUDDLE : ICON[p.k]) + "</span>") + "</div>"; }).join("") +
    '<img class="pudduck' + (done ? " found" : "") + '" src="' + A + 'puddle-duckling.webp" alt="The lost duckling" style="left:' + DUCK.x + "%;top:" + DUCK.y + '%">' +
    '<span class="pudme" style="left:' + here.x + "%;top:" + here.y + '%"><img class="pudsplash" src="' + A + 'puddle-splash.webp" alt=""><img class="pudumb" src="' + A + 'puddle-umbrella.webp" alt="You"></span>' +
    '<span class="pudrain" aria-hidden="true"></span></div>' +
    '<span class="pbar rmbar"><span style="width:' + Math.min(100, S.r / (PER_PUDDLE * PUDDLES.length) * 100) + '%"></span></span>' +
    '<p class="small" style="margin-top:6px;"><b>' + S.r + " / " + PER_PUDDLE * PUDDLES.length + "</b> " + esc(subName) + " XP this week · " +
    (S.next ? "<b>" + S.toNext + " more</b> to splash into <b>" + esc(S.next.n) + "</b> (" + WHAT[S.next.k] + ")" : "\u{1F425} You reached the pond! A new trail starts Monday.") + "</p>" +
    '<ul class="pudlog">' + PUDDLES.map((p, i) => S.got.includes(i) ? "<li>" + esc((S.m.log || {})[i] || p.n) + "</li>" : "").join("") + "</ul></div>";
  return h;
}

export async function puddleClick(el, c) {
  const a = el.dataset.pud, s = c.me, cls = c.cls;
  if (a === "ok") { pop = null; return c.render(true); }
  if (a !== "claim" || !puddleOn(cls)) return;
  const i = Number(el.dataset.i), S = puddleState(s, cls), p = PUDDLES[i];
  if (!p || !S.ready.includes(i)) return;
  const data = {}, cur = SEASON.key === "spring" ? "painted eggs" : SEASON.cur || "candy", coin = SEASON.coin || "\u{1F36C}";
  let res;
  if (p.k === "gift") {
    const roll = Math.floor(Math.random() * 3);
    if (roll === 0) { data.doorXP = (Number(s.doorXP) || 0) + 30; res = { img: A + "puddle-prize.webp", icon: "\u2B50", title: "+30 Sparks", sub: "Use them to level up your creatures!" }; }
    else if (roll === 1) { data.candyBonus = (Number(s.candyBonus) || 0) + 20; res = { img: A + "puddle-prize.webp", icon: coin, title: "+20 " + cur, sub: "They\u2019re in your " + (SEASON.basket || "basket") + "." }; }
    else { data.cpBonus = (Number(s.cpBonus) || 0) + 20; res = { img: A + "puddle-prize.webp", icon: "\u{1F6CB}\uFE0F", title: "+20 Comfort Points", sub: "Spend them on your room!" }; }
  } else if (p.k === "egg") { data.doorEggs = (Number(s.doorEggs) || 0) + 1; res = { icon: "\u{1F95A}", title: "An egg was floating in the puddle!", sub: "Hatch it in the Creature Collector." }; }
  else if (p.k === "final") {
    data.doorXP = (Number(s.doorXP) || 0) + 50; data.goalEggs = (s.goalEggs || []).concat(["rare"]);
    const hat = !(s.outfits || {})["pud-rainhat"]; if (hat) data.outfits = Object.assign({}, s.outfits || {}, { "pud-rainhat": true });
    res = { img: A + "puddle-duckling.webp", icon: "\u{1F425}", title: "You found the lost duckling! A Rare-or-better egg + 50 Sparks" + (hat ? " + the Yellow Rain Hat" : ""), sub: "Hatch your egg in the Creature Collector." + (hat ? " Wear the rain hat from your Gear." : "") };
  } else {
    const r = doPull(s, p.rar, cls, { types: ["Water"] }), cr = formOf(r.fam, r.lvl);
    data.coll = r.coll; res = { img: cr.img, title: "You caught " + esc(cr.name) + " splashing in the puddle!", sub: p.rar + (r.dupe ? " · you already had one, so it went up a level" : " · it\u2019s in your Creature Collector") };
  }
  const m = pudOf(s, cls);
  data.pud = { wk: m.wk, got: (m.got || []).concat([i]), log: Object.assign({}, m.log || {}, { [i]: (res.icon || "\u{1F41F}") + " " + p.n + ": " + res.title.replace(/<[^>]+>/g, "") }) };
  data.pudTotal = (Number(s.pudTotal) || 0) + 1;
  pop = Object.assign({ i }, res);
  await c.patch(data, true);
  return c.render(true);
}

// Console: on/off + who's where this week
export function puddleAdmin(students, cls) {
  const on = puddleOn(cls), kids = students.filter(s => s.companionId && !s.isTeacher);
  let h = '<div class="card"><div class="card-head"><h2>\u2614 Puddle Jump</h2><span class="fact">' + (on ? "on" : "off") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Reading makes it rain: every ' + PER_PUDDLE + " Reading XP this week splashes a student into the next of " + PUDDLES.length + " puddles (gifts, Water creatures, 2 eggs, and the lost duckling at the pond for " + PER_PUDDLE * PUDDLES.length + " Reading XP: a Rare-or-better egg, 50 Sparks and a Yellow Rain Hat). Weekend reading counts. A new trail every Monday.</p>" +
    '<label class="modebox" style="margin:6px 0;"><input type="checkbox" id="puddleBox"' + (on ? " checked" : "") + "><span><b>Show Puddle Jump</b> <small>(Adventures tab + a card on the Checklist)</small></span></label>";
  if (on) {
    const rows = kids.map(s => ({ s, S: puddleState(s, cls) })).sort((a, b) => b.S.reached - a.S.reached || b.S.r - a.S.r);
    h += '<div class="inv" style="margin-top:8px;">' + rows.map(({ s, S }) => "<span>" + (S.reached >= PUDDLES.length ? "\u{1F425} " : "\u2614 ") + esc(s.name) + " <b>" + S.reached + "</b>/" + PUDDLES.length + "</span>").join("") + "</div>";
  }
  return h + "</div>";
}
