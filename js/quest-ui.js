// Grade Level Quest screens: the student's road + guardian battles, and the teacher's tracker.
import { esc } from "./game.js?v=20261218k";
import { BG as BBG, roundFx, vsFx, crest, hpFrame, placeFx } from "./bfx.js?v=20261218k";
import { owned, ownedFams, fighterFrom, formOf, resolveRound, hitDamage, alive, MOVES, RARITY_COLOR } from "./collect.js?v=20261218a";
import { SUBJECTS, GRADES, ROAD_SPOTS, roadArt, battleArt, QUEST_XP, QUEST_CP, WEAPON_KINDS, weapon, weaponId, qKey, startOf, passOf, doneOf,
  testState, currentGrade, doneCount, readyTests, weaponsOwned, heldWeapon } from "./quest.js?v=20261214x";

const SUBJ = Object.fromEntries(SUBJECTS.map(([k, n, i]) => [k, { n, i }]));
let qb = null;   // the guardian battle in progress (only on this page; nothing is saved until the student wins)
export const questBusy = () => !!qb || !!qCut;


/* ---------- 🎁 Nov 30: a prize for each grade (like the Vault prize) ----------
   It unlocks when the grade's FINAL guardian battle is ready (2 tests won + the 3rd passed), or the grade is done.
   Student pick: st.qPrizeReq = { g, link, name, at } (one save). Ms. Ariana: st.qPrize[g] = { name, link, given } from the tracker. */
export function prizeUnlocked(st, g) {
  if (g < startOf(st)) return false;
  if (SUBJECTS.every(([k]) => doneOf(st)[qKey(g, k)])) return true;
  return doneCount(st, g) >= 2 && SUBJECTS.some(([k]) => !doneOf(st)[qKey(g, k)] && testState(st, g, k) === "battle");
}
export function prizeOf(st, g) {
  const t = ((st && st.qPrize) || {})[g]; let r = st && st.qPrizeReq && Number(st.qPrizeReq.g) === g ? st.qPrizeReq : null;
  if (r && t && t.rejAt && String(r.at || "") <= String(t.rejAt)) r = null;   // ✋ Dec 16: a pick she said wasn't okay doesn't count
  // Dec 1: her prize is the starting pick; a pick the student sends AFTER she set it replaces it (older settings count as set Dec 1)
  if (t && (t.name || t.link) && r && String(r.at || "") > String(t.setAt || "2026-12-01T12:00:00Z")) return { name: r.name, link: r.link, by: "student", given: t.given };
  return t && (t.name || t.link) ? Object.assign({ by: "teacher" }, t) : r ? { name: r.name, link: r.link, by: "student", given: t && t.given } : t ? Object.assign({}, t) : null;
}
/* 🖼️ Dec 2 (Ms. Ariana): a picture for each grade's prize, like the Vault prize. Saved with the vault picture in rewards/<sid>
   as q = { grade: { img, at } } (only that student + Ms. Ariana can read it). A student pick newer than the picture = "add a new picture".
   📦 "Ordered ✔" checks a prize off (qPrize[g].given), and only THEN does the next grade's prize show for them. */
export const qPicOf = (pics, sid, g) => (((pics || {})["q:" + sid] || {})[g]) || null;
let myQPics = {};
export const setMyQuestPics = q => { myQPics = q || {}; };
/* 🎁 Dec 8 (Ms. Ariana): unlocked Grade Level Quest prizes show on her Prize winners list too (until "Ordered ✔") */
export function questPrizeRows(students) {
  return [];   // ♾️ Dec 18 (Ms. Ariana): grade prizes are gone (Limitless Goals have the prizes now)
  const out = []; (students || []).filter(s => s && s.companionId && !s.isTeacher).forEach(s => {
    for (let g = startOf(s); g < 9; g++) { if (!prizeUnlocked(s, g)) continue; const P = prizeOf(s, g) || {}; if (P.given) continue;
      out.push({ s, g, name: GRADES[g].name, P }); } });
  return out;
}
export function questNeedPics(students, pics) {
  return [];   // ♾️ Dec 18: grade prizes are gone
  const out = [];
  (students || []).filter(s => s.companionId && !s.isTeacher).forEach(s => { const g = currentPrizeGrade(s); if (g == null) return; const P = prizeOf(s, g); if (!P || !(P.name || P.link) || P.given) return;
    const pic = qPicOf(pics, s.id, g), r = s.qPrizeReq && Number(s.qPrizeReq.g) === g ? s.qPrizeReq : null;
    if (!pic || (P.by === "student" && r && String(r.at || "") > String(pic.at || ""))) out.push({ s, g, P, changed: !!pic }); });
  return out;
}
// the one grade prize that's showing now: the first one not checked off yet (a later grade waits until the earlier one is ordered)
// 🩹 Dec 3 (Ms. Ariana): once the prize for the grade they're on now is ordered, the NEXT grade's prize shows (so it can be set),
// even while they're still finishing that grade's last battle
const prizeTop = s => { const cur = currentGrade(s), P = prizeOf(s, cur); return Math.min(9, cur + 1 + (P && P.given ? 1 : 0)); };
export function currentPrizeGrade(s) {
  const cur = currentGrade(s);
  for (let g = startOf(s); g < prizeTop(s); g++) { const P = prizeOf(s, g), un = prizeUnlocked(s, g); if (P && P.given) continue; if (g < cur && !un) continue; return g; }
  return null;
}
// 🎁 Dec 3 (Ms. Ariana): what the Checklist's Grade Level Quest bar needs: the grade prize showing now, its picture and the 3 tests
export function questBarInfo(s) {
  if (!s) return null;   // 🩹 Dec 9: students whose start grade was never set (they start at K) get the bar too
  const g = currentGrade(s); if (g == null || !GRADES[g]) return null;   // ♾️ Dec 18: the grade they're on (no prizes to wait for any more)
  const P = prizeOf(s, g), un = prizeUnlocked(s, g), pic = myQPics[g], rq = s.qPrizeReq && Number(s.qPrizeReq.g) === g ? s.qPrizeReq : null;
  const stale = pic && P && P.by === "student" && rq && String(rq.at || "") > String(pic.at || "");
  const tests = SUBJECTS.map(([k, name, ic]) => ({ k, name, ic, st: testState(s, g, k) }));
  return { g, grade: GRADES[g].name, P, un, given: !!(P && P.given), img: pic && pic.img && !stale ? pic.img : "", tests };
}
const safeLink = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || "")) ? String(u) : "";
export let qpEdit = false; export const setQpEdit = v => { qpEdit = !!v; };
/* 💵 Dec 3 (Ms. Ariana): grade prizes up to the student's OWN grade (getting to grade level) are up to $50; once they're at grade
   level, prizes for the grades above it are up to $15. Their own grade is the 🌈 Grade set on the Quest tab (4th or 5th). */
export const prizeCap = (s, g) => { const own = Number(s && s.grade) || 0; return own && g > own ? 15 : 50; };
// 🎯 which subjects they've passed AT their own grade (or above): { m: true, r: false, l: true }, null when no grade is set
export function atGradeLevel(s) { const own = Number(s && s.grade) || 0; if (!own) return null; const o = {};
  // 🩹 Dec 15 (Ms. Ariana): "passed 3rd grade math puts a 4th grader AT grade level for math": a subject also counts once every
  // test BELOW their grade is passed or done (Henry: 3rd grade Math passed → at 4th grade level in Math)
  SUBJECTS.forEach(([k]) => { o[k] = startOf(s) >= own || [...Array(own).keys()].every(g => !!testState(s, g, k)) || [...Array(9 - own).keys()].some(i => !!testState(s, own + i, k)); }); return o; }
function prizeCard(s) {
  const cur = currentGrade(s); let h = "";
  { const g0 = currentPrizeGrade(s); if (g0 == null) return ""; for (let g = g0; g <= g0; g++) {
    const P = prizeOf(s, g), un = prizeUnlocked(s, g), pic = myQPics[g];
    h += '<div class="card qprize' + (un ? " un" : "") + '"><div class="card-head"><h2>\u{1F381} ' + esc(GRADES[g].name) + " prize</h2><span class=\"qpbadge " + (un ? "un" : "lock") + "\">" + (un ? '<img src="' + G0 + 'p-1.webp" alt="">UNLOCKED!' : '<img src="assets/planet/dome/ic-lock.webp" alt="">Unlocks at the final battle') + "</span></div>";
    // 🎁 Dec 1 (Ms. Ariana): just the prize they have now, then the spot to pick a new one
    const has = P && (P.name || P.link);
    const rq = s.qPrizeReq && Number(s.qPrizeReq.g) === g ? s.qPrizeReq : null, stale = pic && P && P.by === "student" && rq && String(rq.at || "") > String(pic.at || "");   // their new pick: hide the old picture
    if (has && pic && pic.img && !stale) h += '<div class="qppic"><img src="' + esc(pic.img) + '" alt=""></div>';
    h += '<div class="qpnow">' + (has ? '<span class="qpnowl"><img class="qpic" src="' + G0 + 'p-1.webp" alt=""> Your prize:</span> <b>' + esc(P.name || "your prize") + "</b>" + (safeLink(P.link) ? ' <a href="' + esc(P.link) + '" target="_blank" rel="noopener">see it</a>' : "") +
        ' <small>(' + (P.by === "student" ? "your pick" : "picked by Ms. Ariana") + ")</small>" + (P.given ? " ✅ Ms. Ariana ordered it!" : un ? ' <b class="qpyay">Unlocked! Ms. Ariana will order it for you.</b>' : "")
      : '<span class="qpnowl"><img class="qpic" src="' + G0 + 'p-1.webp" alt=""> No prize picked yet.</span>' + (un ? ' <b class="qpyay">It’s unlocked, so pick one!</b>' : "")) + "</div>";
    if (!(P && P.given) && !(un && has)) {
      const r = s.qPrizeReq && Number(s.qPrizeReq.g) === g ? s.qPrizeReq : null;
      h += '<p class="small qp50">' + (has ? "Want something else? " : "") + "Pick any <b>one item up to $" + prizeCap(s, g) + "</b>. Paste its link (Amazon, Target…)." + (un ? "" : " It unlocks when your <b>final</b> " + esc(GRADES[g].short) + " grade guardian battle is ready.") + "</p>" +
        '<input id="qpLink" type="url" maxlength="500" placeholder="\u{1F517} Paste the link to your prize" value=""><input id="qpName" type="text" maxlength="40" placeholder="What is it? (a few words)" value="">' +
        '<div class="row" style="gap:8px;justify-content:center;"><button class="btn gold small" data-qpsave="' + g + '">\u{1F4E8} ' + (has ? "Send my new pick" : "Send to Ms. Ariana") + "</button></div>";
    }
    h += "</div>";
  } }
  return h;
}
/* ---------- student: the road ---------- */
export function questTab(s, petMarkup) {
  const cur = currentGrade(s), ready = readyTests(s), held = heldWeapon(s);
  let h = '' +   // Nov 21: the "Go Tell Your Teacher" banner was removed
    '<div class="card questintro"><div class="card-head"><h2>\u{1F5FA}️ Grade Level Quest</h2>' +
    "" + (cur >= 9 ? '<span class="qgchip done"><b>\u{1F3C6} Road complete!</b></span>' : '<span class="qgchip"><img src="' + roadArt(cur) + '" alt=""><span><small>YOU ARE IN</small><b>' + esc(GRADES[cur].name) + "</b><em>" + esc(GRADES[cur].area) + "</em></span></span>") + "</div>" +
    (() => { const passed = Array.from({ length: 9 }, (_, g) => g < startOf(s) ? 3 : doneCount(s, g)).reduce((a, b) => a + b, 0), pct = passed / 27 * 100;
      return '<div class="qprog"><div class="qprogt"><b>' + passed + " of 27 tests passed</b><small>K → 8th grade</small></div>" +
        '<span class="tube ' + AREA_TUBE[Math.min(8, cur)] + '"><span class="tfill" style="width:' + Math.max(2, pct).toFixed(1) + '%"><i class="tshine"></i></span><span class="tlabel">' + Math.round(pct) + "%</span></span>" +
        '<div class="qprogdots">' + GRADES.map((G, g) => '<i class="' + (g < cur ? "done" : g === cur ? "here" : "") + '" title="' + esc(G.name) + '">' + esc(G.short) + "</i>").join("") + "</div></div>"; })() +
    '<p class="lede" style="font-size:13.5px;">Pass a Math, Reading or Language test and Ms. Ariana unlocks a <b>guardian battle</b>. Win it for a <b>Legendary egg</b>, Sparks, Comfort Points and a new weapon! ' +
    "Finish all 3 tests at a grade to go through the portal to the next area.</p>";
  if (ready.length) h += '<div class="qready">' + ready.map(r => { const n = doneCount(s, r.g) + 1, fam = GRADES[r.g].guardians[n - 1], gc = formOf(fam, 1);
    return '<button class="qbattle" data-qfight="' + r.g + ":" + r.s + '"><img src="' + esc(gc.img) + '" alt=""><span><b>⚔️ Battle ' + esc(gc.name) + "!</b><small>" +
      esc(GRADES[r.g].short + " grade " + SUBJ[r.s].n) + " test passed</small></span></button>"; }).join("") + "</div>";
  else h += '<p class="muted small" style="margin-top:6px;">No battles waiting right now. Pass your next test to unlock one!</p>';
  h += "</div>";   // ♾️ Dec 18: no grade prize card any more
  // weapons
  const ws = weaponsOwned(s);
  h += '<div class="card qwcard"><div class="card-head"><h2><img class="kdi" src="assets/quest/gear/2-sword.webp" alt=""> My weapons</h2><span class="fact">' + ws.length + " / 27</span></div>";
  h += ws.length ? '<div class="qweapons">' + ws.map(id => { const w = weapon(id); return '<button class="qw' + (held && held.id === id ? " on" : "") + '" data-qhold="' + id + '" title="' + esc(w.name) + '"><img src="' + esc(w.img) + '" alt=""><small>' + esc(w.name) + "</small></button>"; }).join("") + "</div>" +
    '<p class="muted small" style="margin-top:8px;text-align:center;">Tap a weapon for your companion to hold it (it works with any hat). Tap it again to put it away.</p>'
    : '<p class="lede">Win guardian battles to earn shields, staffs and swords!</p>';
  h += "</div>";
  // the road, current grade first, then the rest in order
  // 📜 Nov 21: current grade first, then the ones still ahead, then the finished ones (folded up) at the bottom
  const order = cur < 9 ? [cur].concat([...Array(9).keys()].filter(g => g < cur)) : [...Array(9).keys()];   // 📜 Dec 1: just the grade they're on (+ finished ones folded)
  order.forEach(g => { h += roadCard(s, g, cur, petMarkup); });
  if (cur < 8) h += '<p class="qnext">\u{1F512} Next up: <b>' + esc(GRADES[cur + 1].name) + "</b> \u00b7 " + esc(GRADES[cur + 1].area) + "</p>";
  return h;
}
function roadCard(s, g, cur, petMarkup) {
  const G = GRADES[g], start = startOf(s);
  if (g < start) return '<div class="qroad small done"><b>✅ ' + esc(G.name) + "</b> · " + esc(G.area) + ' <span class="muted small">(finished before the quest — weapons unlocked!)</span></div>';
  const done = doneOf(s), byN = {};
  SUBJECTS.forEach(([k]) => { const d = done[qKey(g, k)]; if (d) byN[d.n] = k; });
  const fin = g < cur;   // a grade they already passed: folded into one line, tap to see its map
  let h = (fin ? '<details class="qroadfold"><summary><img class="kdi" src="' + KD_OK + '" alt=""><b>' + esc(G.name) + "</b> · " + esc(G.area) + ' <span class="qfoldtag">All 3 tests passed</span><span class="qfoldmore">Show map</span></summary>' : "") +
    '<div class="qroad' + (g === cur ? " here" : "") + (g > cur ? " later" : "") + '"><div class="qmap"><img class="qbg" src="' + roadArt(g) + '" alt="' + esc(G.name + " — " + G.area) + '" loading="lazy">';
  ROAD_SPOTS[g].forEach(([x, y], i) => {
    const k = byN[i + 1];
    h += '<span class="qspot' + (k ? " ok" : "") + '" style="left:' + x + "%;top:" + y + '%">' + (k ? SIC(k) + '<img class="qok" src="' + KD_OK + '" alt="done">' : "") + "</span>";
  });
  if (g === cur) {   // 🌀 the portal glows brighter with each test passed, and opens when the grade is done
    const n = doneCount(s, g), [px, py] = PORTAL[g];
    h += '<span class="qportal p' + n + '" style="left:' + px + "%;top:" + py + '%"><i></i><i></i></span>';
    if (n < 3) {   // 👤 the next guardian waits on its stop as a dark shadow
      const fam = GRADES[g].guardians[n], gc = fam ? formOf(fam, 1) : null, [gx, gy] = ROAD_SPOTS[g][n];
      if (gc) h += '<span class="qshadow" style="left:' + (gx + 9) + "%;top:" + (gy - 7) + '%" title="Who is waiting here?"><img src="' + esc(gc.img) + '" alt=""><b>?</b></span>';
    }
  }
  if (g === cur && petMarkup) { const n = doneCount(s, g), [x, y] = ROAD_SPOTS[g][Math.min(2, n)];
    const walk = qWalk && qWalk.g === g && qWalk.to === n ? ROAD_SPOTS[g][qWalk.from] : null; if (walk) qWalk = null;   // 🚶 walk from the last stop
    h += '<span class="qme' + (walk ? " walk" : "") + '" style="left:' + x + "%;top:" + y + "%" + (walk ? ";--wx:" + (walk[0] - x) + "cqw;--wy:" + (walk[1] - y) * 0.5625 + "cqw" : "") + '"><span class="qme-in">' + petMarkup + "</span></span>"; }
  if (g > cur) h += '<span class="qlock">\u{1F512} Finish ' + esc(GRADES[cur] ? GRADES[cur].name : "") + " first</span>";
  h += '</div><div class="qchips">' + SUBJECTS.map(([k, n, i]) => {
    const st = testState(s, g, k);
    return '<span class="qchip ' + (st || "todo") + '">' + SIC(k) + "<b>" + n + "</b>" + (st === "done" ? '<img class="qcok" src="' + KD_OK + '" alt="done">' : st === "battle" ? '<button class="btn small gold" data-qfight="' + g + ":" + k + '">⚔️ Battle!</button>' : st === "wait" ? '<em class="qcwait">saved</em>' : '<em class="qctodo">pass the test</em>') + "</span>";
  }).join("") + "</div></div>";
  return h + (fin ? "</details>" : "");
}
const G0 = "assets/gshow/";
// 🌀 Dec 1: where each map's portal is (% of the map), the colour of each area's progress tube, and the walk after a win
const PORTAL = [[79, 22], [80, 22], [78, 24], [81, 25], [80, 25], [87, 24], [80, 22], [82, 20], [82, 22]];
const AREA_TUBE = ["s-r", "s-f", "s-v", "s-ss", "s-m", "s-f", "s-l", "s-l", "s-w"];
let qWalk = null;   // { g, from, to } : the companion walks the road to its new stop once   // 🎁 the present art
const SIC = k => '<img class="qsic" src="assets/ui/subj/' + k + '.webp" alt="">';   // 🖼️ Dec 1: the Checklist's subject pictures
const KD_OK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2E9E5B" stroke="#145A30" stroke-width="1.5"/><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>');

/* ---------- student: the guardian battle (on this page only, vs the computer) ---------- */
function startFight(s, g, k) {
  if (testState(s, g, k) !== "battle") return false;
  const n = doneCount(s, g) + 1, fam = GRADES[g].guardians[n - 1];
  const mine = ownedFams(s).sort((a, b) => (owned(s)[b].lvl || 1) - (owned(s)[a].lvl || 1));
  qb = { g, k, n, fam, phase: "pick", picks: mine.slice(0, 3), mine, bt: null, lines: [] };
  return true;
}
// The Guardian's Blessing: the student's team is powered up so the battle is always won.
function makeBattle() {
  const s = qbStudent, team = qb.picks.map(f => fighterFrom(s, f)).filter(Boolean).map(f => Object.assign(f, { hp: f.hp * 3, cur: f.hp * 3, df: Math.round(f.df * 1.5), dmg: Math.round(f.dmg * 1.3) }));
  const lvl = 5 + qb.g * 10, gd = fighterFrom({ coll: { [qb.fam]: { lvl } } }, qb.fam);
  const lead = team[0], weakest = Math.min(...team.map(f => f.hp));
  gd.hp = gd.cur = 150 + qb.g * 75;                                               // a big, impressive guardian
  const boost = (gd.hp / 6) / Math.max(1, hitDamage(lead, gd, false).dmg);         // the blessing: about 6 good hits to win
  team.forEach(f => { f.dmg = Math.max(f.dmg, Math.round(f.dmg * boost)); });
  gd.dmg = Math.max(2, Math.round(weakest * 0.035 * (50 + Math.min(...team.map(f => f.df))) / 50));   // its hits only tickle (even super effective ones)
  gd.dodge = 0; gd.poison = 0; gd.daze = 0; gd.alt = null;
  qb.bt = { a: { id: "me", name: s.name }, b: { id: "g", name: gd.name }, team: { A: team, B: [gd] }, active: { A: 0, B: 0 }, moves: { A: null, B: null }, log: [], status: "fight", turn: "A", round: 0 };
  qb.vs = 1; qb.phase = "fight"; qb.lines = ["✨ The Guardian’s Blessing powers up your team!", esc(gd.name) + " appears!"];
}
let qbStudent = null;
function aiMove() { const r = Math.random(); return r < 0.7 ? { m: "attack" } : r < 0.85 ? { m: "power" } : { m: "guard" }; }
function playRound(mv) {
  const bt = qb.bt, before = bt.log.length;
  bt.moves = { A: mv, B: aiMove() };
  resolveRound(bt);
  qb.fx = bt.log.slice(before);
  // the blessing never lets the student lose: bring out the next creature, or revive the team
  if (bt.active.A == null) {
    const next = bt.team.A.findIndex(f => f.cur > 0);
    if (next >= 0) { bt.active.A = next; bt.log.push({ k: "send", s: "A", n: bt.team.A[next].name }); }
    else { bt.team.A.forEach(f => { f.cur = f.hp; }); bt.active.A = 0; bt.log.push({ k: "revive" }); }
    if (bt.status === "lead") bt.status = "fight";
  }
  qb.lines = bt.log.slice(before).map(lineOf).filter(Boolean);
  if (bt.status === "done" && bt.winner === "A") qb.phase = "won";
}
function lineOf(e) {
  if (e.k === "hit") return "<b>" + esc(e.a) + "</b> used " + esc(e.atk) + "! " + (e.miss ? (e.dodged ? "Dodged!" : "It missed!") : (e.crit ? "\u{1F4A5} Critical! " : "") + (e.weak ? "Super effective! " : "") + e.dmg + " damage.");
  if (e.k === "guard") return "\u{1F6E1}️ <b>" + esc(e.n) + "</b> is guarding.";
  if (e.k === "heal") return "\u{1F49A} <b>" + esc(e.n) + "</b> healed " + e.amt + " HP!";
  if (e.k === "faint") return "<b>" + esc(e.n) + "</b> fainted!";
  if (e.k === "send") return "Go, <b>" + esc(e.n) + "</b>!";
  if (e.k === "revive") return "✨ The Guardian’s Blessing revives your team!";
  if (e.k === "poison") return "\u{1F922} <b>" + esc(e.d) + "</b> was poisoned!";
  if (e.k === "psn") return "\u{1F922} <b>" + esc(e.n) + "</b> is hurt by poison.";
  if (e.k === "daze") return "✨ <b>" + esc(e.d) + "</b> is dazzled!";
  if (e.k === "ux") return esc(e.t);
  if (e.k === "defdown") return "\u{1F4A7} <b>" + esc(e.d) + "</b>’s defense dropped!";
  if (e.k === "win") return "\u{1F3C6} You won!";
  return "";
}
const pic = f => '<img src="' + esc(f.img) + '" alt="">';
const bar = f => hpFrame(f.cur, f.hp);
let qCut = null;   // 🎬 Dec 1: "grade complete" cutscene { g, i }
function cutHTML() {
  const g = qCut.g, G = GRADES[g], N = GRADES[g + 1], i = qCut.i;
  if (i === 0) return '<div class="qcut"><div class="qcutpic" style="background-image:url(' + roadArt(g) + ')"><div class="qcutburst"></div></div><div class="qcutbox"><small>\u{1F3C6} GRADE COMPLETE!</small><h2>' + esc(G.name) + " is finished!</h2>" +
    "<p>You beat all 3 guardians of <b>" + esc(G.area) + "</b>. Math \u2714 Reading \u2714 Language \u2714</p>" + '<div class="qcutsubs">' + SUBJECTS.map(([k]) => SIC(k)).join("") + '</div><button class="btn gold big" data-qact="cutnext">' + (N ? "Through the portal \u25B6" : "Yay! \u{1F389}") + "</button></div></div>";
  if (!N) { qCut = null; return ""; }
  return '<div class="qcut"><div class="qcutpic in" style="background-image:url(' + roadArt(g + 1) + ')"></div><div class="qcutbox"><small>\u2728 A NEW AREA UNLOCKED</small><h2>Welcome to ' + esc(N.name) + "!</h2>" +
    "<p><b>" + esc(N.area) + "</b> is open. New guardians and new weapons are waiting. Pass your next test to start!</p>" + (prizeOf(qbStudent || {}, g) ? "" : "") + '<button class="btn gold big" data-qact="cutnext">Let\u2019s go! \u{1F680}</button></div></div>';
}
export function questOverlay(s) {
  if (qCut) { qbStudent = s; const c = cutHTML(); if (c) return '<div class="qbover qcutover">' + c + "</div>"; }
  if (!qb) return "";
  qbStudent = s;
  const G = GRADES[qb.g], gc = formOf(qb.fam, 1);
  let h = '<div class="qbover" style="background-image:url(' + battleArt(qb.g) + '),url(' + BBG.quest + ')"><div class="qbtop"><b>' + esc(G.name) + " · " + esc(G.area) + "</b> — " + esc(SUBJ[qb.k].n) + " test" +
    (qb.phase !== "won" ? '<button class="btn ghost small" data-qact="quit">Leave</button>' : "") + "</div>";
  if (qb.phase === "pick") {
    h += '<div class="qbpanel"><h3>Pick up to 3 creatures to battle <span style="color:' + RARITY_COLOR.Legendary + '">' + esc(gc.name) + "</span></h3>" +
      '<div class="qbpick">' + qb.mine.map(f => { const c = formOf(f, owned(s)[f].lvl || 1), on = qb.picks.includes(f);
        return '<button class="tpick' + (on ? " on" : "") + '" data-qpick="' + f + '"><img src="' + esc(c.img) + '" alt=""><b>' + esc(owned(s)[f].nick || c.name) + "</b><small>Lv " + (owned(s)[f].lvl || 1) + "</small></button>"; }).join("") + "</div>" +
      '<button class="btn big" data-qact="go"' + (qb.picks.length ? "" : " disabled") + ">⚔️ Start the battle!</button></div></div>";
    return h;
  }
  const bt = qb.bt, me = bt.team.A[bt.active.A] || bt.team.A[0], gd = bt.team.B[0];
  h += '<div class="qbfield"><div class="qbside them">' + '<div class="qbbar"><b>' + esc(gd.name) + "</b> Lv " + gd.lvl + bar(gd) + "</div>" + pic(gd) + "</div>" +
    '<div class="qbside mine">' + pic(me) + '<div class="qbbar"><b>' + esc(me.name) + "</b> ✨ blessed" + bar(me) + "</div></div>" +
    (qb.vs ? vsFx(me.img, me.name, gd.img, gd.name) : "") + "</div>" +
    '<div class="qbpanel small"><p>' + (qb.lines.join("<br>") || "&nbsp;") + "</p></div>";
  if (qb.fx) { const evs = qb.fx, bt2 = bt; setTimeout(() => { const r = document.querySelector(".qbover"); if (r) placeFx(r.querySelector(".qbfield"), r.querySelector(".qbside.mine img"), r.querySelector(".qbside.them img"), pos => roundFx(bt2, evs, pos)); }, 0); }
  qb.fx = null; qb.vs = 0;
  if (qb.phase === "won") {
    const n = qb.n, w = weapon(weaponId(qb.g, n - 1));
    h += '<div class="qbpanel win">' + crest(true) + '<h3>\u{1F3C6} You beat ' + esc(gd.name) + "!</h3>" +
      '<div class="qchest"><img class="c1" src="assets/kingdom/quest-chest-closed.webp" alt=""><img class="c2" src="assets/kingdom/quest-chest-open.webp" alt=""><span class="burst"></span><img class="wpn" src="' + esc(w.img) + '" alt=""><b>New weapon: ' + esc(w.name) + "!</b></div>" +
      '<div class="qrewards"><span>\u{1F95A}<b>Legendary egg</b></span><span>⭐<b>+' + QUEST_XP[n - 1] + " Sparks</b></span><span>\u{1F6CB}️<b>+" + QUEST_CP[n - 1] + ' Comfort Points</b></span><span><img src="' + esc(w.img) + '" alt=""><b>' + esc(w.name) + "</b></span></div>" +
      (qb.saved ? '<button class="btn big" data-qact="done">Yay! \u{1F389}</button>' : '<p class="muted">Saving your rewards…</p>') + "</div>";
  } else {
    const btn = (m, label, sub, ok) => '<button class="mvbtn mv-' + m + '" data-qmove="' + m + '"' + (ok ? "" : " disabled") + ">" + MOVES[m].icon + " <b>" + label + "</b><small>" + sub + "</small></button>";
    const d = hitDamage(me, gd, false).dmg;
    h += '<div class="qbpanel"><div class="mvgrid">' + btn("attack", esc(me.attack), "about " + d + " damage", true) +
      btn("power", "Power Move", "about " + Math.round(d * MOVES.power.mult) + " · 75% to hit", true) + btn("guard", "Guard", "take half damage", true) +
      btn("heal", "Heal", me.healed ? "already used" : "+" + Math.round(me.hp * MOVES.heal.pct) + " HP · once", !me.healed && me.cur < me.hp) +
      (me.alt ? btn("alt", esc(me.alt.name), "special attack", true) : "") + (me.more || []).map((x, i) => btn(i ? "alt3" : "alt2", esc((x.alt || {}).name || "Special"), "special attack", true)).join("") + "</div></div>";
  }
  return h + "</div>";
}

/* ---------- student clicks ---------- */
export async function questClick(el, c) {
  const s = c.me;
  if (el.dataset.qfight) { const [g, k] = el.dataset.qfight.split(":"); if (!startFight(s, Number(g), k)) c.flash("That battle isn’t ready yet."); return c.render(true); }
  if (el.dataset.qhold) { const id = el.dataset.qhold; return c.patch({ held: s.held === id ? null : id }); }
  if (el.dataset.qact === "cutnext") { if (qCut) { qCut.i++; if (qCut.i > 1) qCut = null; } return c.render(true); }
  if (!qb) return;
  if (el.dataset.qpick) { const f = el.dataset.qpick; qb.picks = qb.picks.includes(f) ? qb.picks.filter(x => x !== f) : qb.picks.length < 3 ? qb.picks.concat([f]) : qb.picks; return c.render(true); }
  if (el.dataset.qmove) { if (qb.phase !== "fight") return; playRound({ m: el.dataset.qmove }); c.render(true); if (qb.phase === "won") await claim(c); return; }
  const a = el.dataset.qact;
  if (a === "go") { qbStudent = s; makeBattle(); return c.render(true); }
  if (a === "quit") { qb = null; return c.render(true); }
  if (a === "done") { const g = qb && qb.g; qb = null; if (g != null && SUBJECTS.every(([k]) => doneOf(s)[qKey(g, k)])) qCut = { g, i: 0 }; else if (g != null) { const n = doneCount(s, g); if (n > 0) qWalk = { g, from: n - 1, to: n }; } return c.render(true); }
}
async function claim(c) {
  const s = c.me, key = qKey(qb.g, qb.k);
  if (doneOf(s)[key]) { qb.saved = true; return c.render(true); }
  const n = qb.n, questDone = Object.assign({}, doneOf(s), { [key]: { n, at: new Date().toISOString() } });
  const data = { questDone, questXP: (Number(s.questXP) || 0) + QUEST_XP[n - 1], legendaryPulls: (Number(s.legendaryPulls) || 0) + 1 };
  if (!s.held) data.held = weaponId(qb.g, n - 1);   // first weapon goes straight into their companion's paws
  try { await c.patch(data, true); qb.saved = true; }
  catch (e) { c.flash("Your rewards didn’t save — tell Ms. Ariana! (" + (e.code || e.message) + ")"); qb = null; }
  c.render(true);
}

/* ---------- teacher: the tracker ---------- */
function prizeCell(s, pics) {
  const cur = currentGrade(s); let out = [];
  for (let g = startOf(s); g < prizeTop(s); g++) {
    const P = prizeOf(s, g), un = prizeUnlocked(s, g); if (P && P.given) continue; if (g < cur && !un) continue;   // 📦 Dec 3 (Ms. Ariana): once it's ordered, it comes off the list
    const pic = qPicOf(pics, s.id, g), need = questNeedPics([s], pics).some(x => x.g === g);
    out.push('<div class="qpc' + (un && !(P && P.given) ? " owe" : "") + (need ? " needpic" : "") + '">' + (pic && pic.img ? '<img class="qpcimg" src="' + esc(pic.img) + '" alt="">' : "") + '<small>' + esc(GRADES[g].short) + ":</small> " + (P && (P.name || P.link) ? (safeLink(P.link) ? '<a href="' + esc(P.link) + '" target="_blank" rel="noopener">' + esc(P.name || "link") + "</a>" : esc(P.name)) + (P.by === "student" ? " <small>(their pick)</small>" : " <small>(yours \u00b7 they can change it)</small>") : '<i class="muted">no pick yet</i>') + ' <small class="qpcap' + (prizeCap(s, g) === 15 ? " low" : "") + '">up to $' + prizeCap(s, g) + "</small>" +
      " " + (P && P.given ? "\u2705" : un ? "\u{1F389}" : "\u{1F512}") +
      ' <button class="btn small ghost" data-qprize="' + s.id + ":" + g + ':set" title="Set or change the prize">\u270F\uFE0F</button>' +
      (P && (P.name || P.link) && !P.given ? ' <button class="btn small ghost" data-qprize="' + s.id + ":" + g + ':no" title="This prize won\u2019t work: tell them why and their screen asks them to pick a different one">\u270B Not okay</button>' : "") +
      '<label class="btn small ' + (need ? "gold" : "ghost") + '" title="' + (need ? (pic ? "They changed their pick: add the new picture" : "Add a picture") : "Change the picture") + '">\u{1F4F7}' + (need ? (pic ? " New pic!" : " Add pic") : "") + '<input type="file" accept="image/*" data-qpic="' + s.id + ":" + g + '" hidden></label>' +
      (un && !(P && P.given) ? '<button class="btn small" data-qprize="' + s.id + ":" + g + ':given">Ordered \u2714</button>' : P && P.given ? '<button class="btn small ghost" data-qprize="' + s.id + ":" + g + ':undo" title="Not given yet">\u21A9</button>' : "") + "</div>");
  }
  return "<td class=\"qprizecol\">" + (out.join("") || "\u2013") + "</td>";
}
export async function questPrizeClick(el, ctx) {
  const [sid, gs, act] = el.dataset.qprize.split(":"), g = Number(gs), s = ctx.students.find(x => x.id === sid); if (!s) return;
  const all = Object.assign({}, s.qPrize || {}), P = prizeOf(s, g) || {}, cur = Object.assign({}, all[g] || {});
  if (act === "set") { const name = prompt("Prize for " + s.name + " (" + GRADES[g].name + "):", P.name || ""); if (name == null) return; const link = prompt("Link (optional):", P.link || ""); if (link == null) return;
    cur.setAt = new Date().toISOString(); cur.name = String(name).trim().slice(0, 60); cur.link = safeLink(String(link).trim()) || (String(link).trim() ? "https://" + String(link).trim().replace(/^https?:\/\//, "") : ""); }
  /* ✋ Dec 16 (Ms. Ariana): the student's grade prize pick isn't okay. She types why; their screen shows it until they pick again. */
  if (act === "no") { const why = prompt("Why won\u2019t \u201C" + (P.name || "that prize") + "\u201D work for " + s.name + "? (they\u2019ll see this and pick a different prize)", "It costs more than $" + prizeCap(s, g) + ". Please pick something under $" + prizeCap(s, g) + "."); if (why == null) return;
    const at = new Date().toISOString(); cur.rejAt = at; if (P.by !== "student") { cur.name = ""; cur.link = ""; } all[g] = cur;
    await ctx.patch(sid, { qPrize: all, qPrizeNo: { g, reason: String(why).trim().slice(0, 200) || "Please pick a different prize.", name: String(P.name || "your prize").slice(0, 40), at } });
    ctx.flash("\u270B Sent. " + s.name + " will see your reason and pick a different prize.", true); return; }
  if (act === "given") { if (!cur.name && P.name) { cur.name = P.name; cur.link = safeLink(P.link); } cur.given = new Date().toISOString().slice(0, 10); }
  if (act === "undo") delete cur.given;
  all[g] = cur; await ctx.patch(sid, { qPrize: all }); if (act === "given") ctx.flash("\u{1F4E6} Checked off as ordered. Their next grade prize shows now.", true);
}
export function questTracker(students, pics) {
  const team = students.filter(x => x.companionId);
  let h = '<div class="card"><div class="card-head"><h2>\u{1F5FA}️ Grade Level Quest</h2><span class="fact">K – 8th</span></div>' +
    '<p class="lede" style="font-size:13px;">Set where each student <b>starts</b> (grades below it are done — they get those weapons, no other rewards). ' +
    "Then click <b>M</b>, <b>R</b> or <b>L</b> when a student passes a test: they get a guardian battle on their page. " +
    "⚔️ = passed, waiting for them to battle · ✅ = won · ⏳ = passed early, saved until the grades below are finished.</p>" +
    '<p class="lede" style="font-size:13px;">\u{1F308} <b>Grade</b> = the student\u2019s own grade (4th or 5th). Finishing all 3 tests at that grade gives them an <b>Ultra Legendary egg</b> (once). The \u{1F308} column shows the Ultras they have.</p>' +
    '<div class="scroll-x"><table class="tbl qtrack"><thead><tr><th>Student</th><th>\u{1F308} Grade</th><th>\u{1F3AF} At grade level</th><th>\u{1F308}</th><th>Starts at</th>' + GRADES.map(G => "<th>" + esc(G.short) + "</th>").join("") + "</tr></thead><tbody>";
  team.forEach(s => {
    const start = startOf(s), cur = currentGrade(s);
    const ug = Number(s.grade) || 0, nU = Object.keys(s.coll || {}).filter(f => /^L-(4[6-9]|5\d|6[0-2])$/.test(f)).length, uEgg = Math.max(0, (Number(s.ultraEggs) || 0) - (Number(s.ultraUsed) || 0));
    h += "<tr><td><b>" + esc(s.name) + '</b></td><td><select data-ugrade="' + s.id + '"><option value="0">\u2013</option>' + [4, 5].map(n => '<option value="' + n + '"' + (ug === n ? " selected" : "") + ">" + n + "th</option>").join("") + "</select></td>" +
      (A => '<td class="qgl" title="At grade level in each subject: every test below their grade passed (or a test at their grade or higher)">' + (A ? SUBJECTS.map(([k, n]) => '<span class="qglb' + (A[k] ? " on" : "") + '">' + (A[k] ? "\u2705 " : "") + n[0] + "</span>").join("") + (SUBJECTS.every(([k]) => A[k]) ? '<b class="qglall">\u{1F3AF} AT GRADE LEVEL</b>' : "") : '<small class="muted">set Grade</small>') +
        ((((s.planet || {}).pets || {}).o || {}).tinsel ? ' <small title="Tinsel the reindeer Nebble is unlocked">\u{1F98C} Tinsel</small>' : "") + "</td>")(atGradeLevel(s)) +   // 🦌 Dec 15
      '<td title="Ultras they have' + (uEgg ? " + Ultra eggs to hatch" : "") + '">' + nU + (uEgg ? " <small>(+" + uEgg + " \u{1F95A})</small>" : "") + (s.ultraGoals && s.ultraGoals.q ? " \u2705" : "") + "</td>" +
      "<td><select data-qstart=\"" + s.id + '">' + GRADES.map((G, i) => '<option value="' + i + '"' + (i === start ? " selected" : "") + ">" + esc(G.short) + "</option>").join("") +
      '<option value="9"' + (start === 9 ? " selected" : "") + ">done</option></select></td>";
    GRADES.forEach((G, g) => {
      h += '<td class="' + (g === cur ? "qcur" : "") + (g === ug ? " qown" : "") + '">' + (g < start ? '<span class="qall">✅</span>' : SUBJECTS.map(([k, n]) => {
        const st = testState(s, g, k), mark = st === "done" ? "✅" : st === "battle" ? "⚔️" : st === "wait" ? "⏳" : n[0];
        return '<button class="qb ' + (st || "todo") + '" data-qpass="' + s.id + ":" + g + ":" + k + '" title="' + esc(G.short + " " + n + (st === "done" ? " — won" : st ? " — passed" : " — click when passed")) + '">' + mark + "</button>";
      }).join("")) + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div></div>";
}
export async function questTeacherClick(el, ctx) {
  const [sid, g, k] = el.dataset.qpass.split(":"), s = ctx.students.find(x => x.id === sid); if (!s) return;
  const key = qKey(Number(g), k);
  if (doneOf(s)[key]) return ctx.flash(s.name + " already won that battle.");
  const pass = Object.assign({}, passOf(s));
  if (pass[key]) delete pass[key]; else pass[key] = new Date().toISOString().slice(0, 10);
  return ctx.patch(sid, { questPass: pass });
}
export async function questTeacherChange(el, ctx) {
  if (el.dataset.ugrade) return ctx.patch(el.dataset.ugrade, { grade: Number(el.value) || null });   // 🌈 the student's own grade (Ultra goal)
  return ctx.patch(el.dataset.qstart, { questStart: Number(el.value) || 0 });
}
