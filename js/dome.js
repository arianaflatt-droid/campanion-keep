/* ---------- ⚔️ The Battle Dome (Planet JP, Nov 30, Ms. Ariana) ----------
   A ladder of 8 trainers (JP's ducks, then Commander JP), Endless mode, the PvP door, and the final boss: Ms. Ariana.
   • 🎟️ Tickets: every 30 XP on a school day = 1 ticket (a 120 XP day = 4). Unused tickets carry over for the week.
     Every battle uses a ticket (win or lose). An opened Treasure Vault = 1 FREE Ms. Ariana challenge (no ticket, no ladder needed).
   • Real battles vs the computer (the same battle engine as the arena), so students can lose.
   • Rewards (first win of each trainer): Stardust, eggs, the trainer's badge + outfit, their signature creature;
     Commander JP: Legendary egg, the Champion's Belt badge, the Champion Trophy for My Room, Endless + Ms. Ariana unlocked.
     Rematch stars: Hard = silver, Expert = gold (bigger prizes). 3 wins in a row = bonus Stardust. Every 5 wins = a Dome Pass chest.
     Endless milestones: wave 5 Stardust, 10 Rare egg, 20 Legendary egg, every 10 after = a mystery prize.
   • Ms. Ariana: 6 creatures at level 100 that she picks each week (cls.domeTeam = { wk, fams }). Beating her = Stardust,
     the Hall of Fame + the Announcements. Dome battles vs her count toward the teacher badges.
   Saved on the student (one save when a battle ends): dome = { b, s:{n:1|2}, t:{wk:used}, w, ws, best, em:{}, ab, aw:[wks], as, asb, av, aWins }
   and the rewards in the same write (planet.dust, doorEggs, eggBoost, legendaryPulls, outfits, roomOwned, coll + collTouch). */
import { esc, weekKey } from "./game.js?v=20261208u";
import { azToday, fighterFrom, formOf, resolveRound, hitDamage, alive, MOVES, owned, ownedFams } from "./collect.js?v=20261208u";
import { CREATURES } from "./creatures.js?v=20261208u";
import { freshSt, planetSave, planetNow, planetCtx } from "./safari.js?v=20261208u";
import { domeVaultLeft } from "./teachbattle.js?v=20261208u";
import { BG as BBG, roundFx, vsFx, crest, hpFrame, placeFx } from "./bfx.js?v=20261208u";

const D = "assets/planet/dome/", BG = "assets/badges/";
export const TICKET_XP = 30;
export const TRAINERS = [
  { n: 1, name: "Alien Duck", img: "assets/pets/place/ad-wave.webp", win: "assets/pets/place/ad-cheer.webp", lvl: 5, team: ["C-11", "C-52", "C-56", "C-49"], dust: 25, egg: "", outfit: "antennae", oname: "Alien Antennae",
    hi: "Welcome to the Dome, Captain! Let's have a friendly battle!", lose: "Wow, you're good! Here's your first badge!" },
  { n: 2, name: "Chef Duck", img: "assets/planet/cafe/chef-duck.webp", win: "assets/planet/cafe/chef-duck-cheer.webp", lvl: 9, team: ["C-55", "C-27", "C-37", "U-27"], dust: 40, egg: "egg", outfit: "chefhat", oname: "Chef Hat",
    hi: "Things are about to get spicy in here!", lose: "That battle was well done! Like a perfect cupcake!" },
  { n: 3, name: "Zookeeper Duck", img: "assets/planet/zoo/zk-point.webp", win: "assets/planet/zoo/zk-cheer.webp", lvl: 14, team: ["C-31", "C-38", "U-24", "U-02"], dust: 60, egg: "", outfit: "safari", oname: "Safari Hat",
    hi: "My creatures are wild and ready! Are yours?", lose: "You tamed my whole team! Amazing!" },
  { n: 4, name: "Mechanic Duck", img: "assets/planet/hangar/mechanic-duck.webp", win: "assets/planet/hangar/mechanic-duck.webp", lvl: 19, team: ["C-51", "U-32", "U-43", "R-26"], dust: 80, egg: "egg", outfit: "goggles", oname: "Mechanic Goggles",
    hi: "My team is tuned up and fully charged!", lose: "You took my team apart like a pro mechanic!" },
  { n: 5, name: "Station Engineer Duck", img: "assets/planet/station/se-wave.webp", win: "assets/planet/station/se-cheer.webp", lvl: 25, team: ["U-29", "U-21", "U-09", "R-17"], dust: 100, egg: "", outfit: "hardhat", oname: "Engineer Hard Hat",
    hi: "Up here in orbit, my sky team rules!", lose: "Houston, we have a CHAMPION!" },
  { n: 6, name: "Salon Stylist Duck", img: "assets/pets/salon/stylist-duck.webp", win: "assets/pets/salon/stylist-duck-cheer.webp", lvl: 31, team: ["C-53", "U-49", "R-28", "S-28"], dust: 130, egg: "rare", outfit: "bow", oname: "Sparkle Bow",
    hi: "Darling, my crystal team SPARKLES. Ready?", lose: "Fabulous battling, darling! Simply fabulous!" },
  { n: 7, name: "Astronaut Duck", img: "assets/planet/moon/mb-duck-wave.webp", win: "assets/planet/moon/mb-duck-cheer.webp", lvl: 38, team: ["R-24", "S-21", "R-09", "S-43"], dust: 160, egg: "", outfit: "helmet", oname: "Astronaut Star Headband",
    hi: "From the Moon Base, my team is out of this world!", lose: "You beat me to the moon and back!" },
  { n: 8, name: "Commander JP", img: D + "jp-battle.webp", win: D + "jp-cheer.webp", lvl: 46, team: ["S-38", "S-31", "S-18", "S-44", "S-11"], dust: 250, egg: "leg", outfit: "headset", oname: "Commander Headset", jp: 1,
    hi: "So you made it to the top, Captain. Show me what you've got!", lose: "Incredible! You're the new Dome Champion! Ms. Ariana is waiting for you..." }];
const SIGS = { 1: "C-56", 2: "U-27", 3: "U-02", 4: "R-26", 5: "R-17", 6: "S-28", 7: "S-43", 8: "S-11" };
const SIG = t => SIGS[t.n] || t.team[t.team.length - 1];   // the trainer's signature creature = its ace (kept the same when the teams grew to 4, Nov 29)
const DEF_AR = ["L-08", "L-14", "L-21", "L-49", "L-55", "L-101"];
export const LEGEND_FAMS = (() => { const seen = {}; CREATURES.forEach(c => { if ((c.rarity === "Legendary" || c.rarity === "Ultra") && !seen[c.fam]) seen[c.fam] = c.rarity; }); return Object.keys(seen).map(f => ({ fam: f, r: seen[f] })); })();
export const arTeam = cls => { const t = cls && cls.domeTeam && cls.domeTeam.fams; return Array.isArray(t) && t.length ? t.slice(0, 6) : DEF_AR; };
export const arTeamPicked = cls => !!(cls && cls.domeTeam && cls.domeTeam.wk === weekKey(cls));
const tname = cls => (cls && cls.teacher && cls.teacher.name) || "Ms. Ariana";

/* ---------- the student's Dome state ---------- */
export const domeOf = st => (st && st.dome) || {};
function dayTot(st, d) { const h = ((st && st.xpHist) || {})[d] || {}; return Math.max(Number(h.d) || 0, Number(h.l) || 0, Number(h.mo) || 0); }
const addDays = (iso, n) => { const t = new Date(iso + "T12:00:00"); t.setDate(t.getDate() + n); return t.toISOString().slice(0, 10); };
export function tickets(st, cls) {
  const wk = weekKey(cls), today = azToday(); let got = 0;
  for (let i = 0; i < 7; i++) { const d = addDays(wk, i); if (d > today) break; got += Math.floor(dayTot(st, d) / TICKET_XP); }
  const used = Number((domeOf(st).t || {})[wk]) || 0;
  return { got, used, left: Math.max(0, got - used), wk };
}
const beaten = st => Number(domeOf(st).b) || 0;
export const arUnlocked = st => beaten(st) >= 8;
export function arFree(st, battles) { try { return Math.max(0, domeVaultLeft(st, battles) - (Number(domeOf(st).av) || 0)); } catch (e) { return 0; } }
export const domeChampion = st => beaten(st) >= 8;

/* ---------- making fighters ---------- */
const npc = (fam, lvl) => { const f = fighterFrom({ coll: { [fam]: { lvl: Math.max(1, Math.min(100, Math.round(lvl))) } } }, fam); if (f) { f.cur = f.hp; f.boosts = null; } return f; };
const DIFF = [{ k: "n", name: "Normal", up: 0 }, { k: "h", name: "Hard", up: 12 }, { k: "x", name: "Expert", up: 25 }];
const POOL = r => LEGEND_FAMS.length && r === "L" ? LEGEND_FAMS.map(x => x.fam) : [...new Set(CREATURES.filter(c => c.rarity === r).map(c => c.fam))];
const pickN = (arr, n) => { const a = arr.slice(), o = []; while (o.length < n && a.length) o.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return o; };
function endlessFoe(w) {
  const lvl = 24 + w * 3, r = w < 4 ? ["Uncommon", "Rare"] : w < 9 ? ["Rare", "Super Rare"] : w < 16 ? ["Super Rare", "L"] : ["L", "L"];
  const t = TRAINERS[Math.floor(Math.random() * 7)], fams = pickN(POOL(r[0]), 2).concat(pickN(POOL(r[1]), 2));
  return { name: t.name, img: t.img, win: t.win, team: fams.map(f => npc(f, lvl)).filter(Boolean), lvl };
}

/* ---------- page state (only on this page until a battle ends) ---------- */
let view = "lobby", B = null, C = null;   // B = the battle in progress
const rer = () => { const c = planetCtx(); if (c && c.rerender) c.rerender(); };
export const domeBusy = () => !!B;
/* 🎨 Nov 29: pictures instead of emojis (the emoji shows until a picture is uploaded) */
const ICS = { ladder: "assets/room/trophy_dome.webp", endless: D + "ic-endless.webp", ariana: D + "ic-ariana.webp", vs: "assets/ui/ck/battle.webp", lock: D + "ic-lock.webp",
  vault: "assets/vault/vault-open.webp", dust: "assets/planet/stardust.webp", star: D + "dome-star-gold.webp", egg: "assets/egg-common.webp", rare: "assets/egg-rare.webp", leg: "assets/egg-legendary.webp",
  flame: "assets/ui/ck/streak-flame.webp", lvl: "assets/ui/ck/lv-star.webp", shield: "assets/ui/ck/shield.webp", heart: "assets/ui/ck/hp-heart.webp", power: D + "ic-power.webp", sparkle: "assets/ui/ck/twinkle.webp", chest: D + "dome-chest-open.webp" };
const ICE = { endless: "\u{1F300}", lock: "\u{1F512}", power: "\u{1F4A5}" };
const ic = (k, cls) => '<img class="dmic' + (cls ? " " + cls : "") + '" src="' + ICS[k] + '" alt=""' + (ICE[k] ? ' onerror="this.replaceWith(document.createTextNode(\'' + ICE[k] + '\'))"' : "") + ">";
const MVIC = { attack: "vs", power: "power", guard: "shield", heal: "heart" };
/* 🧪 the same glowing glass-tube bars as the Checklist (Ms. Ariana: alien lime for you, purple for the other side) */
const TGEM = { sc: "lime", l: "purple" };
const tube = (pct, cls, label, key) => { const p = Math.max(0, Math.min(100, pct || 0)), full = p >= 100;
  return '<span class="tube dmtube ' + cls + (full ? " full" : "") + '"><span class="tfill" style="width:' + p.toFixed(1) + '%"><i class="tshine"></i><i class="tbub"></i><i class="tbub b2"></i></span>' +
    '<span class="tlabel">' + label + '</span><span class="tcap"><img class="tsock" src="assets/ui/ck/socket.webp" alt="">' + (full ? '<img class="tgem" src="assets/ui/ck/gem-' + TGEM[key] + '.webp" alt="">' : "") + "</span></span>"; };
const tk = () => '<img class="dmtk" src="' + D + 'dome-ticket.webp" alt="ticket">';
const cimg = (fam, lvl) => { const c = formOf(fam, lvl || 1); return c ? c.img : ""; };

/* ---------- the Dome page (Planet JP tab) ---------- */
export function domeHTML(st, cls, students, battles, open) {
  st = freshSt(st); C = { st, cls, students, battles, open };
  const T = tickets(st, cls), d = domeOf(st), b = beaten(st), free = arFree(st, battles);
  let h = '<div class="card dmcard">';
  h += '<div class="dmhead"><img src="' + D + 'dome-building.webp" alt=""><div><h2>Battle Dome</h2><p class="lede">' + (b >= 8 ? ic("ladder") + " Dome Champion!" : "Beat all 8 trainers to become the Dome Champion.") + '</p></div>' +
    '<div class="dmtix">' + tk() + "<b>" + T.left + '</b><small>ticket' + (T.left === 1 ? "" : "s") + " left this week<br>(every " + TICKET_XP + " XP = 1)</small></div></div>";
  if (view === "lobby") {
    h += '<div class="dmlobby" style="background-image:url(' + D + 'dome-lobby.webp)">' +
      '<button class="dmdoor d1" data-dm="v:ladder"><span>' + ic("ladder") + 'Trainer Ladder</span><small>' + Math.min(b, 8) + " / 8 beaten</small></button>" +
      '<button class="dmdoor d2' + (b >= 8 ? "" : " lock") + '" data-dm="v:endless"><span>' + ic("endless") + 'Endless</span><small>' + (b >= 8 ? "best: wave " + (Number(d.best) || 0) : "beat Commander JP") + "</small></button>" +
      '<button class="dmdoor d3" data-dm="pvp"><span>' + ic("vs") + 'Classmates</span><small>challenge a friend</small></button></div>';
    // the final boss
    const can = arUnlocked(st) || free;
    h += '<div class="dmboss' + (can ? "" : " lock") + '"><img src="' + D + 'ariana-battle.webp" alt=""><div><h3>' + ic("ariana") + ' Final boss: ' + esc(tname(cls)) + "</h3>" +
      "<p>6 secret creatures, all <b>level 100</b>. Her team changes every week. You’ll only see it when you face her!</p><div class=\"dmteam\">" + arTeam(cls).map(() => '<img class="dmmyst" src="' + D + 'dome-mystery.webp" alt="?" title="A mystery Lv 100 creature">').join("") + "</div>" +
      (can ? (open ? '<div class="row" style="gap:6px;flex-wrap:wrap;">' + (free ? '<button class="btn gold" data-dm="fight:ar:free">' + ic("vault") + ' Use your vault challenge (free!)</button>' : "") +
        (arUnlocked(st) ? '<button class="btn' + (free ? " ghost" : " gold") + '" data-dm="fight:ar"' + (T.left ? "" : " disabled") + ">" + tk() + " Challenge her (1 ticket)</button>" : "") + "</div>" : '<p class="small muted">Come back while Planet JP is open.</p>')
        : '<p class="small muted">' + ic("lock") + ' Beat Commander JP, or open your Treasure Vault, to face her.</p>') +
      ((d.aWins || 0) ? '<p class="small">You’ve beaten her <b>' + d.aWins + "</b> time" + (d.aWins === 1 ? "" : "s") + "!</p>" : "") + "</div></div>";
    h += badgeRow(st) + passRow(st) + boards(cls, C.students);
  } else if (view === "ladder") {
    h += '<button class="btn ghost small dmback" data-dm="v:lobby">← Dome lobby</button><div class="dmladder">' + TRAINERS.map(t => trainerCard(st, t, T.left, open)).join("") + "</div>";
  } else if (view === "endless") {
    h += '<button class="btn ghost small dmback" data-dm="v:lobby">← Dome lobby</button><div class="dmendless"><img class="dmportal" src="' + D + 'dome-endless-portal.webp" alt=""><h3>' + ic("endless") + ' Endless mode</h3><p>Wave after wave of stronger trainers. Your team’s HP carries over, so pick a tough team! One ticket per run.</p>' +
      '<p>Your best: <b>wave ' + (Number(d.best) || 0) + "</b></p><p class=\"small\">Milestones: wave 5 = 75 Stardust · wave 10 = Rare egg · wave 20 = Legendary egg · every 10 after = a mystery prize</p>" +
      (b < 8 ? '<p class="small muted">' + ic("lock") + ' Beat Commander JP first.</p>' : open ? '<button class="btn gold" data-dm="fight:endless"' + (T.left ? "" : " disabled") + ">" + tk() + " Start a run (1 ticket)</button>" : '<p class="small muted">Come back while Planet JP is open.</p>') + "</div>";
  }
  return h + "</div>";
}
function trainerCard(st, t, left, open) {
  const b = beaten(st), d = domeOf(st), star = Number((d.s || {})[t.n]) || 0, lock = t.n > b + 1, done = t.n <= b;
  const diffs = !done ? [DIFF[0]] : star >= 2 ? [] : [DIFF[star + 1]];
  return '<div class="dmtr' + (lock ? " lock" : "") + (done ? " done" : "") + (t.jp ? " jp" : "") + '"><img class="dmtrimg" src="' + t.img + '" alt=""><div class="dmtrinfo"><b>' + t.n + ". " + esc(t.name) + "</b>" +
    '<div class="dmteam">' + t.team.map(() => '<img class="dmmyst" src="' + D + 'dome-mystery.webp" alt="?">').join("") + '<small>' + t.team.length + " secret creatures · Lv " + t.lvl + "</small></div>" +
    '<small class="dmprize">' + (done ? (star >= 2 ? ic("star") + " Gold star! All done." : "Rematch on " + diffs[0].name + " for a " + (star ? "gold" : "silver") + " star + a bigger prize") : prizeText(t)) + "</small></div>" +
    '<div class="dmtrside"><img class="dmbadge' + (done ? "" : " dim") + '" src="' + BG + "dome-" + t.n + '.webp" alt="" onerror="this.style.visibility=\'hidden\'">' +
    (star ? '<img class="dmstar s' + star + '" src="' + D + "dome-star-" + (star >= 2 ? "gold" : "silver") + '.webp" alt="' + (star >= 2 ? "gold star" : "silver star") + '">' : "") +
    (lock ? '<span class="dmlock">' + ic("lock") + ' </span>' : diffs.length && open ? '<button class="btn small gold" data-dm="fight:' + t.n + ":" + diffs[0].k + '"' + (left ? "" : " disabled") + ">" + tk() + (done ? diffs[0].name : "Battle") + "</button>" : "") + "</div></div>";
}
const prizeText = t => "Win: " + t.dust + " Stardust" + (t.egg === "egg" ? " + an egg" : t.egg === "rare" ? " + a Rare egg" : t.egg === "leg" ? " + a Legendary egg" : "") + ", " + t.oname + ", the badge" + (t.jp ? ", the Champion’s Belt + Trophy" : "") + " and their signature creature";
function badgeRow(st) {
  const b = beaten(st);
  return '<div class="dmbadges"><b>Dome badges</b><div>' + TRAINERS.map(t => '<img class="' + (t.n <= b ? "" : "dim") + '" src="' + BG + "dome-" + t.n + '.webp" alt="" title="' + esc(t.name) + '" onerror="this.style.visibility=\'hidden\'">').join("") +
    '<img class="belt' + (b >= 8 ? "" : " dim") + '" src="' + BG + 'dome-belt.webp" alt="" title="Champion’s Belt"></div></div>';
}
function passRow(st) {
  const d = domeOf(st), w = Number(d.w) || 0, k = w % 5;
  return '<div class="dmpass"><img class="dmchest" src="' + D + 'dome-chest.webp" alt=""><b>Dome Pass</b>' + tube(k * 20, "s-sc dmtpass", k + " / 5 wins", "sc") + '<small>' + k + " / 5 wins to the next chest · win streak: " + (Number(d.ws) || 0) + " (3 in a row = bonus Stardust)</small></div>";
}
function boards(cls, students) {
  const kids = (students || []).filter(s => !s.isTeacher && s.dome), wk = weekKey(cls);
  const end = kids.filter(s => (Number(s.dome.best) || 0) > 0).sort((a, b) => b.dome.best - a.dome.best).slice(0, 5);
  const ar = kids.filter(s => (s.dome.aw || []).includes(wk));
  return '<div class="dmboards"><div><b>' + ic("endless") + ' Endless leaderboard</b>' + (end.length ? "<ol>" + end.map(s => "<li>" + esc(s.name) + " · wave " + s.dome.best + "</li>").join("") + "</ol>" : '<p class="small muted">No runs yet.</p>') + "</div>" +
    "<div><b>" + ic("ariana") + " Beat " + esc(tname(cls)) + " this week</b>" + (ar.length ? "<p>" + ar.map(s => esc(s.name)).join(", ") + "</p>" : '<p class="small muted">Nobody yet. Will you be first?</p>') + "</div></div>";
}
// for the Announcements page + Hall of Fame
export function domeNews(cls, students) {
  const wk = weekKey(cls), ar = (students || []).filter(s => !s.isTeacher && s.dome && (s.dome.aw || []).includes(wk));
  if (!ar.length) return "";
  return '<div class="card dmnews"><img src="assets/planet/dome/ariana-cheer.webp" alt=""><div><b>' + ic("ariana") + ' They beat ' + esc(tname(cls)) + " in the Battle Dome this week!</b><p>" + ar.map(s => esc(s.name)).join(" · ") + "</p></div></div>";
}

/* ---------- the battle (its own full-screen layer) ---------- */
let root = null;
function layer() { if (!root) { root = document.createElement("div"); root.id = "dmroot"; document.body.appendChild(root); } return root; }
function close() { B = null; if (root) root.remove(); root = null; rer(); }
function start(kind, n, diff) {
  const st = C.st, mine = ownedFams(st).sort((a, b) => (owned(st)[b].lvl || 1) - (owned(st)[a].lvl || 1));
  if (!mine.length) return alert("You need a creature first! Hatch one in your Creature Collector.");
  let foe;
  if (kind === "ar") foe = { name: tname(C.cls), img: D + "ariana-battle.webp", win: D + "ariana-cheer.webp", team: arTeam(C.cls).map(f => npc(f, 100)).filter(Boolean), lvl: 100, hi: "Level 100, all six. Let’s see what you’ve learned!", lose: "You beat me! I’m SO proud of you!" };
  else if (kind === "endless") foe = endlessFoe(1);
  else { const t = TRAINERS[n - 1], up = (DIFF.find(x => x.k === diff) || DIFF[0]).up; foe = Object.assign({}, t, { team: t.team.map(f => npc(f, t.lvl + up)).filter(Boolean) }); }
  B = { kind, n, diff: diff || "n", free: diff === "free", foe, wave: 1, phase: "pick", picks: mine.slice(0, 4), mine, lines: [foe.hi || foe.name + " wants to battle!"] };
  draw();
}
function fight() {
  const st = C.st, team = B.picks.map(f => fighterFrom(st, f)).filter(Boolean);
  B.bt = { a: { id: "me" }, b: { id: "cpu" }, team: { A: team, B: B.foe.team }, active: { A: 0, B: 0 }, moves: { A: null, B: null }, log: [], status: "fight", turn: "A", round: 0 };
  B.vs = 1; B.phase = "fight"; B.lines = ["Go, <b>" + esc(team[0].name) + "</b>!", esc(B.foe.name) + " sends out <b>" + esc(B.foe.team[0].name) + "</b>!"];
  draw();
}
function aiMove(f, me) {
  const r = Math.random(), low = f.cur < f.hp * 0.35;
  if (low && !f.healed && r < 0.45) return { m: "heal" };
  if (f.alt && r < 0.25) return { m: "alt" };
  return r < 0.72 ? { m: "attack" } : r < 0.88 ? { m: "power" } : { m: "guard" };
}
function next(side) { const i = B.bt.team[side].findIndex(f => f.cur > 0); if (i >= 0) { B.bt.active[side] = i; return B.bt.team[side][i]; } return null; }
function round(mv) {
  const bt = B.bt, before = bt.log.length, foe = bt.team.B[bt.active.B];
  bt.moves = { A: mv, B: aiMove(foe, bt.team.A[bt.active.A]) };
  resolveRound(bt);
  B.fx = bt.log.slice(before);   // ✨ the round's effects play on the next draw
  B.lines = bt.log.slice(before).map(lineOf).filter(Boolean);
  if (bt.status === "done") return end(bt.winner === "A");
  if (bt.active.B == null) { const f = next("B"); if (f) B.lines.push(esc(B.foe.name) + " sends out <b>" + esc(f.name) + "</b>!"); }
  if (bt.active.A == null) { const f = next("A"); if (f) B.lines.push("Go, <b>" + esc(f.name) + "</b>!"); }
  if (!alive(bt.team.A)) return end(false);
  if (!alive(bt.team.B)) return end(true);
  bt.status = "fight"; draw();
}
function lineOf(e) {
  if (e.k === "hit") return "<b>" + esc(e.a) + "</b> used " + esc(e.atk) + "! " + (e.miss ? (e.dodged ? "Dodged!" : "It missed!") : (e.crit ? ic("power") + " Critical! " : "") + (e.weak ? "Super effective! " : "") + e.dmg + " damage.");
  if (e.k === "guard") return ic("shield") + " <b>" + esc(e.n) + "</b> is guarding.";
  if (e.k === "heal") return ic("heart") + " <b>" + esc(e.n) + "</b> healed " + e.amt + " HP!";
  if (e.k === "faint") return "<b>" + esc(e.n) + "</b> fainted!";
  if (e.k === "ux" && e.t) return esc(e.t);
  return "";
}
function end(won) {
  if (B.kind === "endless" && won) { B.phase = "wave"; B.lines.push(ic("ladder") + " Wave " + B.wave + " cleared!"); return draw(); }
  B.phase = won ? "won" : "lost"; B.won = won;
  if (B.kind === "endless") B.waves = B.wave - 1;
  draw(); save();
}
function nextWave() {
  B.wave++; B.foe = endlessFoe(B.wave);
  const bt = B.bt; bt.team.B = B.foe.team; bt.active.B = 0; if (bt.active.A == null) next("A"); bt.status = "fight";
  B.phase = "fight"; B.lines = [ic("endless") + " Wave " + B.wave + "! " + esc(B.foe.name) + " sends out <b>" + esc(B.foe.team[0].name) + "</b>!"]; draw();
}

/* ---------- saving the result + rewards (one write) ---------- */
function save() {
  const st = C.st, cls = C.cls, pl = planetNow(), d = JSON.parse(JSON.stringify(domeOf(st))), data = {}, won = [], wk = weekKey(cls);
  d.t = d.t || {}; d.s = d.s || {}; d.em = d.em || {};
  if (!B.free) d.t[wk] = (Number(d.t[wk]) || 0) + 1; else d.av = (Number(d.av) || 0) + 1;
  Object.keys(d.t).forEach(k => { if (k < addDays(wk, -21)) delete d.t[k]; });   // keep it small
  const dust = n => { pl.dust = (Number(pl.dust) || 0) + n; won.push(ic("dust") + n + " Stardust"); };
  const egg = () => { data.doorEggs = (Number(data.doorEggs != null ? data.doorEggs : st.doorEggs) || 0) + 1; won.push(ic("egg") + "an egg"); };
  const rare = () => { data.doorEggs = (Number(data.doorEggs != null ? data.doorEggs : st.doorEggs) || 0) + 1; const eb = Object.assign({}, st.eggBoost || {}); eb.rare = (Number(eb.rare) || 0) + 1; data.eggBoost = eb; won.push(ic("rare") + " a Rare egg"); };
  const leg = () => { data.legendaryPulls = (Number(st.legendaryPulls) || 0) + 1; won.push(ic("leg") + "a Legendary egg"); };
  const isWin = !!B.won || (B.kind === "endless" && B.waves > 0);
  if (B.kind === "endless") {
    const w = B.waves || 0; if (w > (Number(d.best) || 0)) { d.best = w; won.push(ic("endless") + " New best: wave " + w + "!"); }
    [[5, () => dust(75)], [10, rare], [20, leg]].forEach(([m, f]) => { if (w >= m && !d.em[m]) { d.em[m] = 1; f(); } });
    for (let m = 30; m <= w; m += 10) if (!d.em[m]) { d.em[m] = 1; [() => dust(150), egg, rare][Math.floor(Math.random() * 3)](); }
  } else if (B.kind === "ar") {
    d.ab = (Number(d.ab) || 0) + 1;
    if (B.won) { d.aWins = (Number(d.aWins) || 0) + 1; d.aw = (d.aw || []).filter(x => x >= addDays(wk, -56)); if (!d.aw.includes(wk)) d.aw.push(wk); d.as = (Number(d.as) || 0) + 1; d.asb = Math.max(Number(d.asb) || 0, d.as); dust(300); won.push("\u{1F3C6} a spot on the Hall of Fame and the Announcements!"); }
    else d.as = 0;
  } else if (B.won) {
    const t = TRAINERS[B.n - 1];
    if (B.diff === "n" && B.n > (Number(d.b) || 0)) {
      d.b = B.n; dust(t.dust); if (t.egg === "egg") egg(); if (t.egg === "rare") rare(); if (t.egg === "leg") leg();
      data.outfits = Object.assign({}, st.outfits || {}, { ["dome-" + t.outfit]: true }); won.push('<img class="dmwstar" src="' + D + "outfit-" + t.outfit + '.webp" alt="">the ' + t.oname + " (wear it from Gear!)");
      won.push('<img class="dmic" src="' + BG + "dome-" + t.n + '.webp" alt="">the ' + t.name + " badge");
      const sig = SIG(t), have = owned(st)[sig];
      if (!have) { data.coll = Object.assign({}, owned(st), { [sig]: { lvl: 1, at: new Date().toISOString() } }); data.collTouch = [sig]; won.push('<img class="dmic" src="' + cimg(sig, 1) + '" alt="">' + esc((formOf(sig, 1) || {}).name || "a new creature") + " joined your team!"); }
      else if ((have.lvl || 1) < 100) { data.coll = Object.assign({}, owned(st), { [sig]: Object.assign({}, have, { lvl: (have.lvl || 1) + 1 }) }); data.collTouch = [sig]; won.push(ic("lvl") + "your " + esc((formOf(sig, have.lvl || 1) || {}).name || "creature") + " leveled up!"); }
      if (t.jp) { const ro = (st.roomOwned || []).slice(); if (!ro.includes("trophy_dome")) ro.push("trophy_dome"); data.roomOwned = ro; won.push(ic("ladder") + "the Champion’s Belt + the Dome Champion Trophy (put it in My Room)", ic("endless") + " Endless mode is open!", ic("ariana") + " " + tname(cls) + " will battle you now!"); }
    } else if (B.diff === "h" && !(Number(d.s[B.n]) >= 1)) { d.s[B.n] = 1; dust(t.dust * 2); egg(); won.push('<img class="dmwstar" src="' + D + 'dome-star-silver.webp" alt="">a silver star'); }
    else if (B.diff === "x" && !(Number(d.s[B.n]) >= 2)) { d.s[B.n] = 2; dust(t.dust * 3); rare(); won.push('<img class="dmwstar" src="' + D + 'dome-star-gold.webp" alt="">a gold star'); }
  }
  if (isWin) { d.w = (Number(d.w) || 0) + 1; d.ws = (Number(d.ws) || 0) + 1; if (d.ws % 3 === 0) { dust(30); won.push(ic("flame") + "3 wins in a row bonus!"); }
    if (d.w % 5 === 0) { won.push('<img class="dmchestopen" src="' + D + 'dome-chest-open.webp" alt="">Dome Pass chest!'); [() => dust(80), egg, rare][Math.floor(Math.random() * 3)](); } }
  else d.ws = 0;
  data.dome = d; st.dome = d;
  planetSave(pl, data);
  B.won2 = won;
  draw();
}

/* ---------- drawing the battle layer ---------- */
const hp = (f, mine) => hpFrame(f.cur, f.hp);   // ❤️ Dec 1: her framed HP bar
const dots = (team, act) => '<span class="dmdots">' + team.map((f, i) => '<i class="' + (f.cur > 0 ? (i === act ? "on" : "") : "out") + '"></i>').join("") + "</span>";
function draw() {
  if (!B) return;
  const el = layer(), st = C.st, foe = B.foe;
  let h = '<div class="dmover" style="background-image:url(' + BBG.dome + '),url(' + D + 'dome-arena.webp)"><div class="dmtop"><b>' + (B.kind === "ar" ? ic("ariana") + " Final boss" : B.kind === "endless" ? ic("endless") + " Endless · wave " + B.wave : "\u{1F3C6} Trainer " + B.n + (B.diff !== "n" ? " · " + (B.diff === "h" ? "Hard" : "Expert") : "")) + "</b>" +
    (B.phase === "pick" || B.phase === "fight" || B.phase === "wave" ? '<button class="btn ghost small" data-dm="quit">' + (B.phase === "pick" ? "Back" : "Give up") + "</button>" : "") + "</div>";
  h += '<img class="dmfoe' + (B.phase === "won" ? " sad" : "") + '" src="' + (B.phase === "lost" ? foe.win || foe.img : foe.img) + '" alt="">';
  if (B.phase === "pick") {
    h += '<div class="dmpanel"><div class="dmsay"><b>' + esc(foe.name) + ":</b> " + esc(foe.hi || "Let’s battle!") + '</div><div class="dmteam big">' + foe.team.map(f => '<span><img class="dmmyst" src="' + D + 'dome-mystery.webp" alt="?"><small>Lv ' + f.lvl + "</small></span>").join("") + "</div>" +
      "<h3>Pick up to 4 creatures</h3>" + (B.kind === "endless" ? '<p class="small">Your HP carries over between waves!</p>' : "") +
      '<div class="dmpick">' + B.mine.map(f => { const e = owned(st)[f], c = formOf(f, e.lvl || 1), on = B.picks.includes(f);
        return '<button class="tpick' + (on ? " on" : "") + '" data-dm="pick:' + f + '"><img src="' + esc(c.img) + '" alt=""><b>' + esc(e.nick || c.name) + "</b><small>Lv " + (e.lvl || 1) + "</small></button>"; }).join("") + "</div>" +
      '<button class="btn gold big" data-dm="go"' + (B.picks.length ? "" : " disabled") + ">" + ic("vs") + " Battle!</button></div>";
    el.innerHTML = h + "</div>"; return;
  }
  const bt = B.bt, me = bt.team.A[bt.active.A] || bt.team.A.find(f => f.cur > 0) || bt.team.A[0], them = bt.team.B.find(f => f.cur > 0 && f === bt.team.B[bt.active.B]) || bt.team.B.find(f => f.cur > 0) || (B.lastB != null ? bt.team.B[B.lastB] : null) || bt.team.B[bt.active.B] || bt.team.B[0];
  if (them && them.cur > 0) B.lastB = bt.team.B.indexOf(them);   // after a win, keep showing the one that just fainted
  h += '<div class="dmfield"><div class="dmside them"><div class="dmbar"><b>' + esc(them.name) + "</b> Lv " + them.lvl + dots(bt.team.B, bt.active.B) + hp(them) + '</div><img class="dmmon" src="' + them.img + '" alt=""></div>' +
    '<div class="dmside mine"><img class="dmmon me" src="' + me.img + '" alt=""><div class="dmbar"><b>' + esc(me.name) + "</b> Lv " + me.lvl + dots(bt.team.A, bt.active.A) + hp(me, true) + "</div></div>" +
    (B.vs ? vsFx(me.img, me.name, them.img, them.name) : "") + "</div>";
  const fxNow = B.fx; B.fx = null; B.vs = 0;
  h += '<div class="dmpanel"><p class="dmlog">' + (B.lines.join("<br>") || "&nbsp;") + "</p>";
  if (B.phase === "fight") {
    const btn = (m, label, sub, ok) => '<button class="mvbtn mv-' + m + '" data-dm="mv:' + m + '"' + (ok ? "" : " disabled") + ">" + ic(MVIC[m]) + " <b>" + label + "</b><small>" + sub + "</small></button>";
    const dmg = hitDamage(me, them, false).dmg;
    h += '<div class="mvgrid">' + btn("attack", esc(me.attack), "about " + dmg + " damage", true) + btn("power", "Power Move", "about " + Math.round(dmg * MOVES.power.mult) + " · 75% to hit", true) +
      btn("guard", "Guard", "take half damage", true) + btn("heal", "Heal", me.healed ? "already used" : "+" + Math.round(me.hp * MOVES.heal.pct) + " HP · once", !me.healed && me.cur < me.hp) +
      (me.alt ? btn("alt", esc(me.alt.name), "special attack", true) : "") + "</div>";
  } else if (B.phase === "wave") {
    h += '<button class="btn gold big" data-dm="wave">' + ic("endless") + ' Next wave!</button><button class="btn ghost" data-dm="stop">Stop here (save wave ' + B.wave + ")</button>";
  } else {
    const win = B.phase === "won" || (B.kind === "endless" && B.waves > 0);
    h += '<div class="dmresult ' + (B.phase === "won" ? "win" : "lose") + '">' + crest(B.phase === "won" || (B.kind === "endless" && B.waves > 0)) + '<h2>' + (B.phase === "won" ? ic("ladder", "big") + " You won!" : B.kind === "endless" ? ic("endless") + " Run over: " + B.waves + " wave" + (B.waves === 1 ? "" : "s") + "!" : "So close!") + "</h2>" +
      "<p>" + esc(B.phase === "won" ? foe.lose || "Great battle!" : B.kind === "endless" ? "Great run! Level up your team and try again." : "Level up your creatures, try a different team, and come back with another ticket!") + "</p>" +
      (B.won2 ? (B.won2.length ? '<div class="dmwon">' + B.won2.map(x => "<span>" + x + "</span>").join("") + "</div>" : "") + '<button class="btn gold big" data-dm="done">' + (win ? "Yay!" : "OK") + "</button>" : '<p class="small muted">Saving…</p>') + "</div>";
  }
  el.innerHTML = h + "</div></div>";
  if (fxNow) placeFx(el.querySelector(".dmfield"), el.querySelector(".dmmon.me"), el.querySelector(".dmside.them .dmmon"), pos => roundFx(bt, fxNow, pos));
}

/* ---------- clicks ---------- */
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-dm]"); if (!b || !C) return;
  const [a, x, y] = b.dataset.dm.split(":");
  if (a === "v") { view = x; return rer(); }
  if (a === "pvp") { const t = document.createElement("button"); t.dataset.tab = "collect"; t.hidden = true; document.body.appendChild(t); t.click(); t.remove(); setTimeout(() => { const ar = document.querySelector(".arena, #arena, .tradecard"); if (ar) ar.scrollIntoView({ behavior: "smooth" }); }, 300); return; }
  if (a === "fight") {
    if (!C.open) return;
    if (x === "ar" && y === "free") { if (!arFree(C.st, C.battles)) return; return start("ar", 0, "free"); }
    if (!tickets(C.st, C.cls).left) return alert("No tickets left this week. Every " + TICKET_XP + " XP on a school day gives you one!");
    if (x === "ar") { if (!arUnlocked(C.st)) return; return start("ar"); }
    if (x === "endless") { if (beaten(C.st) < 8) return; return start("endless"); }
    const n = Number(x), t = TRAINERS[n - 1]; if (!t || n > beaten(C.st) + 1) return; return start("tr", n, y || "n");
  }
  if (!B) return;
  if (a === "pick") { B.picks = B.picks.includes(x) ? B.picks.filter(f => f !== x) : B.picks.length < 4 ? B.picks.concat([x]) : B.picks; return draw(); }
  if (a === "go") return fight();
  if (a === "mv") { if (B.phase === "fight") round({ m: x }); return; }
  if (a === "wave") return nextWave();
  if (a === "stop") { B.waves = B.wave; B.phase = "lost"; B.won = false; draw(); return save(); }
  if (a === "quit") { if (B.phase === "pick") return close(); if (!confirm("Give up this battle? It still uses the ticket.")) return;
    if (B.kind === "endless") { B.waves = B.wave - 1; B.phase = "lost"; B.won = false; draw(); return save(); }
    B.phase = "lost"; B.won = false; draw(); return save(); }
  if (a === "done") return close();
});

/* ---------- 🍎 console: Ms. Ariana's weekly team + the Monday reminder ---------- */
let pickDraft = null;
export function domeTeamReminder(cls) {
  if (!cls || arTeamPicked(cls)) return "";
  if (new Date().getDay() !== 1) return "";
  return '<div class="banner dmremind"><span>' + ic("ariana") + ' <b>Pick this week’s Battle Dome team!</b> Choose your 6 level-100 Legendaries for students to face.</span><button class="btn small gold" data-dmt="go">Pick my team</button></div>';
}
export function domeTeamCard(cls, students) {
  if (!cls) return "";
  const cur = pickDraft || arTeam(cls), kids = (students || []).filter(s => !s.isTeacher && s.companionId);
  const champs = kids.filter(s => beaten(s) >= 8).length, wk = weekKey(cls), beat = kids.filter(s => s.dome && (s.dome.aw || []).includes(wk));
  return '<details class="card dmtcard" id="dmTeamCard"' + (pickDraft || !arTeamPicked(cls) ? " open" : "") + '><summary class="card-head"><h2>' + ic("ariana") + ' My Battle Dome team</h2><span class="fact">' + (arTeamPicked(cls) ? "picked for this week" : "⚠️ not picked this week") + "</span></summary>" +
    '<p class="small muted">Students face these 6 at level 100 after beating Commander JP (or with a vault challenge). Pick 6 Legendaries / Ultra Legendaries. ' + champs + " Dome Champion" + (champs === 1 ? "" : "s") + " so far. Beat you this week: " + (beat.length ? beat.map(s => esc(s.name)).join(", ") : "nobody yet") + ".</p>" +
    '<div class="dmtsel">' + cur.map(f => '<button data-dmt="rm:' + f + '"><img src="' + cimg(f, 100) + '" alt=""><small>' + esc((formOf(f, 100) || {}).name || f) + "</small></button>").join("") + "</div>" +
    '<div class="dmtgrid">' + LEGEND_FAMS.map(x => '<button class="' + (cur.includes(x.fam) ? "on" : "") + (x.r === "Ultra" ? " ultra" : "") + '" data-dmt="tog:' + x.fam + '" title="' + esc((formOf(x.fam, 100) || {}).name || x.fam) + '"><img src="' + cimg(x.fam, 100) + '" alt=""></button>').join("") + "</div>" +
    '<div class="row" style="gap:6px;margin-top:8px;"><button class="btn gold" data-dmt="save"' + (cur.length === 6 ? "" : " disabled") + ">Save this week’s team (" + cur.length + "/6)</button>" + (pickDraft ? '<button class="btn ghost" data-dmt="cancel">Cancel</button>' : "") + "</div></details>";
}
let T = null;
export function domeConsole(c) { T = c; }
if (typeof document !== "undefined") document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-dmt]"); if (!b || !T) return;
  const [a, f] = b.dataset.dmt.split(":");
  if (a === "go") { const e = document.getElementById("dmTeamCard"); if (e) { e.open = true; e.scrollIntoView({ behavior: "smooth" }); } return; }
  const cur = (pickDraft || arTeam(T.cls)).slice();
  if (a === "tog") { pickDraft = cur.includes(f) ? cur.filter(x => x !== f) : cur.length < 6 ? cur.concat([f]) : cur; return T.render(); }
  if (a === "rm") { pickDraft = cur.filter(x => x !== f); return T.render(); }
  if (a === "cancel") { pickDraft = null; return T.render(); }
  if (a === "save") { if (cur.length !== 6) return; const fams = cur; pickDraft = null; await T.save({ domeTeam: { wk: weekKey(T.cls), fams } }, "This week’s Dome team is saved!"); }
});
export function domeSync(c) { if (C && c) { C.students = c.students; } }
