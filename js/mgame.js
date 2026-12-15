/* ⚔️ Dec 7 (Ms. Ariana): MONDAY CLASS GAMES, in place of Challenge Mode in the Monday afternoon block.
   Three games take turns each Monday, played live on the projector. The XP the class earns DURING the block drives them:
     ⚔️ Boss Raid           · the whole class vs. a Legendary or Ultra creature. Every XP is a hit. Knock it out before time's up.
     🦆 Class vs. the Duck  · tug-of-war. The giant duck pulls the whole block; the class's XP pulls back. Get the duck into the mud.
     🏁 Monday Grand Prix   · each companion drives a kart with their own XP. Names only on the screen, never XP.
   The prize is in-game only: bonus egg pulls for everyone who hits 120 XP + closes their rings that day (no student-doc writes:
   cls.mgWins[day].ok is the list, and collect.js counts it). The console starts the game on Go (cls.mg = the XP everyone had then)
   and writes the result once when the boss/duck goes down or the timer ends. */
import { esc, companionOf } from "./game.js?v=20261214r";
import { azToday } from "./collect.js?v=20261214r";
import { CREATURES } from "./creatures.js?v=20261214r";
import { dailyPool } from "./wheel.js?v=20261214r";

const A = "assets/monday/";
export const MG = {
  raid: { ic: "⚔️", name: "Boss Raid", bg: A + "raid-bg.webp", title: A + "raid-title.webp", word: "BOSS RAID",
    how: "Every XP anyone earns is a hit on the boss. Knock out its health before the timer runs out!" },
  duck: { ic: "\u{1F986}", name: "Class vs. the Duck", bg: A + "duck-bg.webp", title: A + "duck-title.webp", word: "CLASS vs. THE DUCK",
    how: "The giant duck pulls the whole time. Every XP you earn pulls the rope back. Pull it into the mud before time runs out!" },
  gp: { ic: "\u{1F3C1}", name: "Monday Grand Prix", bg: A + "gp-bg.webp", title: A + "gp-title.webp", word: "MONDAY GRAND PRIX",
    how: "Every XP you earn moves your kart. Cross the finish line and hit 120 + rings for the prize!" }
};
MG.esc = { ic: "\u{1F510}", name: "Escape Room", bg: A + "esc-bg.webp", title: A + "esc-title.webp", altTitle: A + "raid-title.webp", word: "ESCAPE ROOM",
  how: "We’re locked in! Every XP helps open a lock, and each lock gives us a riddle. The first letters of the answers spell the password!" };
/* 🍕 Dec 8 (Ms. Ariana): NIGHT SHIFT AT THE PIZZA PALACE. The class works the night shift, 12 AM to 6 AM across the block. The power
   drains the whole time and every XP the class earns recharges it (power = 50% + (class XP − the drain so far) ÷ the goal). Low power:
   the lights flicker and the robot band peeks in at the doors (owl under 50%, raccoon under 30%, cat under 15%). Still powered at
   6 AM = WIN. Power hits 0 = lights out and the band throws a surprise concert (the class tries again next time). */
MG.ns = { ic: "\u{1F355}", name: "Night Shift", bg: A + "ns-bg.webp", title: A + "ns-title.webp", word: "NIGHT SHIFT",
  how: "Keep the Pizza Palace's power on until 6 AM! The power drains all night, and every XP you earn recharges it." };
/* ⛏️ Dec 14 (Ms. Ariana): BLOCK BUILDERS (round 2). Class XP builds a blocky castle from the ground up (block cubes drop onto the build
   line and the castle fills in from the bottom). Halfway through the block, night falls and silly slimes hop in from the sides.
   Castle finished (class XP reaches the goal) = WIN at sunrise, and the slimes bounce away. Not finished when time's up = the slimes move in. */
MG.block = { ic: "⛏️", name: "Block Builders", bg: A + "block-bg.webp", title: A + "block-title.webp", word: "BLOCK BUILDERS",
  how: "Every XP you earn places a block on our castle! Night falls halfway and the slimes come out. Finish the castle before sunrise!" };
/* 🎢 Dec 14 (Ms. Ariana): MAGIC KINGDOM DAY (round 2). Class XP powers the park's rides one at a time: each ride stands as a grey
   "closed" ride on its spot, charges up, then lights up and starts moving when it opens. All rides open + the last stretch of XP =
   the castle fireworks finale (WIN). Ride list = PARK_RIDES (the sky tram joins the empty top-left spot once its art is made). */
MG.park = { ic: "\u{1F3A2}", name: "Magic Kingdom Day", bg: A + "park-bg.webp", title: A + "park-title.webp", word: "MAGIC KINGDOM DAY",
  how: "Every XP you earn powers up the park! Open every ride, then light up the castle for the fireworks show!" };
// spot = where the ride stands on the park picture (center x %, base y %, width %)
export const PARK_RIDES = [   // 📐 Dec 14: measured from the park picture's circles (x = circle center, y = where the ride's base sits, w = ride width), all %
  // built back to front (Dec 14, Ms. Ariana): the back ride first, so nothing new pops up behind a ride that's already there
  { k: "haunted", n: "Silly Haunted House", x: 73.3, y: 46.6, w: 17.5 },
  { k: "teacups", n: "Spinning Teacups", x: 19, y: 66.5, w: 24 },
  { k: "pirate", n: "Pirate Ship", x: 81.1, y: 67, w: 23 },
  { k: "coaster", n: "Star Coaster", x: 50, y: 84, w: 31 }
];
/* 🌳 Dec 14 (Ms. Ariana): SPIRIT FOREST (round 2). The sleepy forest spirit needs help. Class XP grows the sapling on the mossy mound
   into a giant blooming tree (it grows bigger and the blossom tree fades in), lights 6 paper lanterns one by one and wakes little
   forest friends who pop out of the grass. Goal reached = the spirit wakes up and the lantern festival starts (WIN). */
MG.spirit = { ic: "\u{1F333}", name: "Spirit Forest", bg: A + "spirit-bg.webp", title: A + "spirit-title.webp", word: "SPIRIT FOREST",
  how: "The forest spirit is asleep! Every XP you earn grows the magic tree, lights a lantern and wakes a forest friend. Wake the spirit for the lantern festival!" };
export const MG_KEYS = ["raid", "duck", "gp", "esc", "ns", "block", "park", "spirit"];
/* 🎯 Dec 14 (Ms. Ariana): the projector words for the Monday Class Game block match the game that's picked that day
   (her own typed words for today still win). Boss Raid names the boss, the Escape Room names the room. */
const MG_GOAL = {
  raid: T => "Boss Raid vs. " + ((T.boss && T.boss.name) || "the boss") + "! Every XP you earn is a hit on the boss. Knock out ALL its health before the timer runs out!",
  duck: () => "Class vs. the Duck! The giant duck is pulling the rope. Every XP you earn pulls it back. Drag the duck into the mud before time runs out!",
  gp: () => "Monday Grand Prix! Every XP you earn moves your kart. Race to the finish line before the timer runs out!",
  esc: T => "Escape Room" + (T.cs && T.cs.name ? ": " + T.cs.name : "") + "! Every XP opens a lock and each lock gives us a riddle. The first letters of the answers spell the password. Crack it to escape!",
  spirit: () => "Spirit Forest! The forest spirit is asleep. Every XP you earn grows the magic tree, lights a lantern and wakes a forest friend. Wake the spirit for the lantern festival!",
  park: () => "Magic Kingdom Day! Every XP you earn powers up the park. Open every ride, then light up the castle for the fireworks show!",
  block: () => "Block Builders! Every XP you earn places a block on our castle. Night falls halfway and the slimes come out. Finish the castle before sunrise!",
  ns: () => "Night Shift at the Pizza Palace! The power drains all night. Every XP you earn recharges it. Keep the lights on until 6 AM!"
};
export function mgWords(cls, d) { const T = mgToday(cls, d), f = MG_GOAL[T.k]; return (f ? f(T) : MG.raid.how) + " ANY XP counts, in any subject! Prize: bonus eggs for everyone at 120 XP + rings today."; }   // 💬 Dec 14 (Ms. Ariana): any XP adds to the game, rings are only for the prize
// 🔐 Dec 7: the Escape Room's 6 rooms. The first letters of the 5 answers spell the password. (Answers only show on her console.)
export const ESC_CASES = [
  { id: "candy", name: "The Candy Factory", alt: "assets/heist/bg-factory.webp", pass: "CANDY", clues: [
    ["I’m tall when I’m young and short when I’m old. What am I?", "Candle"], ["What goes up but never comes down?", "Age"],
    ["What has one eye but can’t see, and helps you sew?", "Needle"], ["Where does today come before yesterday?", "Dictionary"], ["What has three feet but can’t walk?", "Yardstick"]] },
  { id: "magic", name: "The Wizard’s Tower", alt: "assets/heist/bg-tower.webp", pass: "MAGIC", clues: [
    ["I have cities but no houses, forests but no trees, and water but no fish. What am I?", "Map"], ["Which months have 28 days?", "All of them"],
    ["What has a thumb and four fingers but isn’t alive?", "Glove"], ["What do you call an alligator wearing a vest?", "Investigator"], ["What has lots of teeth but can’t bite?", "Comb"]] },
  { id: "treat", name: "The Gingerbread House", alt: "assets/heist/bg-gingerbread.webp", pass: "TREAT", clues: [
    ["What starts with T, ends with T, and has T in it?", "Teapot"], ["What kind of band never plays music?", "Rubber band"],
    ["What can’t talk, but answers when you speak to it?", "Echo"], ["What fruit keeps the doctor away?", "Apple"], ["What gets wetter the more it dries?", "Towel"]] },
  { id: "light", name: "The Lighthouse", alt: "assets/heist/bg-lake.webp", pass: "LIGHT", clues: [
    ["What building has the most stories?", "Library"], ["Which letter is also a part of your face?", "I (eye)"],
    ["What has four wheels and flies?", "Garbage truck"], ["What gets bigger the more you take away from it?", "Hole"], ["What has bark but no bite?", "Tree"]] },
  { id: "plums", name: "The Mystery Garden", alt: "assets/heist/bg-forest.webp", pass: "PLUMS", clues: [
    ["What has lots of eyes but can’t see?", "Potato"], ["What do you lose every time you stand up?", "Lap"],
    ["What goes up when the rain comes down?", "Umbrella"], ["What kind of room has no doors or windows?", "Mushroom"], ["What is full of holes but still holds water?", "Sponge"]] },
  { id: "chest", name: "The Pirate Ship", alt: "assets/heist/bg-rooftops.webp", pass: "CHEST", clues: [
    ["What has a head and a tail but no body?", "Coin"], ["What always goes to bed with its shoes on?", "Horse"],
    ["What has to be broken before you can use it?", "Egg"], ["What goes up and down but never moves?", "Stairs"], ["What flies but has no wings?", "Time"]] }
];
const escCase = (cls, d) => { const C = (cls && cls.mgc) || {}, v = (C.esc || {})[d || azToday()]; return ESC_CASES[v != null && ESC_CASES[v] ? Number(v) : mod(wkIdx(d || azToday()), ESC_CASES.length)]; };
export const escCaseIdx = (cls, d) => ESC_CASES.indexOf(escCase(cls, d));
// the art she hasn't made yet falls back to stand-ins (checked once per page)
const ART = {}; const artOk = (src, cb) => { if (ART[src] != null) return ART[src]; ART[src] = false; const im = new Image(); im.onload = () => { ART[src] = true; if (cb) cb(); }; im.src = src; return false; };
const KART = ["red", "blue", "green", "purple", "orange", "pink"];
const PER = { 1: 25, 2: 35, 3: 45 };   // XP per student the boss / duck needs (easy / normal / hard)
export const MG_LAP = 40;               // Grand Prix: XP in the block to cross the finish line
export const mgEggsFor = boss => boss && boss.rarity === "Ultra" ? 3 : 2;

// 🐉 the bosses: every Legendary and Ultra (final forms), in a fixed shuffled order, so a new one comes up each Monday
const hash = n => { let x = (n * 2654435761) >>> 0; x ^= x >>> 15; return (x * 2246822519) >>> 0; };
export const MG_BOSSES = CREATURES.filter(c => (c.rarity === "Legendary" || c.rarity === "Ultra") && c.stage === c.stages && c.img).sort((a, b) => hash(a.id) - hash(b.id));
const wkIdx = d => Math.round((new Date(d + "T12:00:00") - new Date("2026-12-14T12:00:00")) / (7 * 864e5));
const mod = (a, n) => ((a % n) + n) % n;

const dayTot = (st, d) => { const h = ((st.xpHist || {})[d]) || {}; return Math.round(Math.max(Number(h.d) || 0, Number(h.l) || 0)); };
const kids = S => (S || []).filter(s => s && !s.isTeacher && s.companionId);
const first = s => String((s && s.name) || "").split(" ")[0];
const petImg = s => { const c = companionOf(s) || {}, m = /src="([^"]+)"/.exec(c.glyph || ""); return m ? m[1] : ""; };

// today's game + boss: her pick for the day, or the rotation (only the games she left on)
export function mgToday(cls, d) {
  d = d || azToday(); const C = (cls && cls.mgc) || {}, off = Array.isArray(C.off) ? C.off : [], on = MG_KEYS.filter(k => !off.includes(k));
  const p = (C.pick || {})[d], k = MG[p] ? p : on.length ? on[mod(wkIdx(d), on.length)] : "raid";
  const bid = (C.boss || {})[d], boss = MG_BOSSES.find(b => b.id === bid) || MG_BOSSES[mod(wkIdx(d), MG_BOSSES.length)];
  return { k, boss, str: [1, 2, 3].includes(Number(C.str)) ? Number(C.str) : 2, cs: escCase(cls, d) };
}
// the start (written by the console on Go): who had how much XP
export function mgStart(cls, students, i) {
  const d = azToday(), T = mgToday(cls, d), base = {}; let n = 0;
  kids(students).forEach(s => { const x = dayTot(s, d); base[s.id] = x; if (x > 0) n++; });
  n = Math.max(5, n);
  const target = T.k === "gp" ? MG_LAP : Math.max(100, Math.round(n * PER[T.str] * (T.k === "raid" && T.boss && T.boss.rarity === "Ultra" ? 1.3 : 1) / 10) * 10);
  return { d, i, k: T.k, boss: T.boss ? T.boss.id : 0, base, n, target, at: Date.now() };
}
// where the game is right now
export function mgState(cls, students, N) {
  const G = cls && cls.mg, d = azToday(); if (!G || G.d !== d) return null;
  const boss = MG_BOSSES.find(b => b.id === G.boss) || MG_BOSSES[0], base = G.base || {};
  const goal = (cls && Number(cls.goal)) || 120;
  const L = kids(students).map(s => { const now = dayTot(s, d), b0 = base[s.id] != null ? base[s.id] : now; return { s, e: Math.max(0, now - b0), hit: b0 < goal && now >= goal }; });   // hit = reached 120 during the game
  const total = L.reduce((a, r) => a + r.e, 0), target = Number(G.target) || 300;
  /* 🚀 Dec 14 (Ms. Ariana): on Mondays the game keeps going through the Rocketship block right after it (its own 30-min block with
     its own Next button). The game's time = its block + that Rocketship block. ⏱️ The drain goes by real minutes played against the
     planned minutes, so adding time to the timer never jumps the battery or the duck. */
  const B = (N && N.B) || [], gB = B[G.i] || (N && N.i === G.i ? N.b : null) || { m: 90 }, nB = B[G.i + 1], rkNext = !!(nB && nB.rk && !nB.mg);
  const inG = !!N && N.i === G.i, inR = !!N && rkNext && N.i === G.i + 1, here = inG || inR;
  const gMs = (Number(gB.m) || 90) * 60000, plan = gMs + (rkNext ? (Number(nB.m) || 30) * 60000 : 0);
  const el = N ? Math.max(0, (N.dur || 0) - (N.left || 0)) : 0;
  const played = !here ? plan : inG ? (N.state === "up" ? gMs : el) : N.state === "wait" ? gMs : gMs + (N.state === "up" ? Math.max(N.dur || 0, plan - gMs) : el);
  const drain = Math.max(0, played / plan), frac = Math.min(1, drain);
  const over = !here || (inR && N.state === "up") || (inG && N.state === "up" && !rkNext), locks = Math.min(5, Math.floor(total / target * 5 + 1e-9));
  // 🔐 the Escape Room is won when she taps "They said it!" (or all 5 locks are open when the block ends)
  /* 🍕 Dec 14 (Ms. Ariana): "it's draining but not refilling". The power drains a little all night and EVERY XP recharges it right away
     (each 10% of the goal = +12.5% power). Power at 0 is only a blackout now: more XP turns the lights back on (it no longer ends the game).
     6 AM with any power left = WIN. */
  // ⭐ Dec 14 (Ms. Ariana): every student who reaches 120 XP during the night shift adds +5% power on top of the XP recharge
  const hits = L.filter(r => r.hit), power = Math.max(0, Math.min(1, 0.5 + 1.25 * total / target - 0.85 * Math.min(1.25, drain) + 0.05 * hits.length)), dark = G.k === "ns" && !(inG && N.state === "wait") && power <= 0 && frac > 0.02;
  const win = G.k === "gp" ? false : G.k === "esc" ? !!G.open || (over && locks >= 5) : G.k === "ns" ? over && power > 0 : total >= target;
  return { G, k: G.k, boss, L, hits, total, target, frac, drain, over, dark, power, win, locks, cs: escCase(cls, d), done: !!G.done, wait: inG && N.state === "wait", cont: inR };
}
// the result, written once by the console
export function mgResult(cls, students, S) {
  const d = azToday(), pool = new Set(dailyPool(students || [], cls, d).map(r => r.x.id));
  let ok = [], top = [];
  if (S.k === "gp") { const fin = S.L.filter(r => r.e >= S.target); ok = fin.filter(r => pool.has(r.s.id)).map(r => r.s.id);
    top = S.L.filter(r => r.e > 0).sort((a, b) => b.e - a.e).slice(0, 3).map(r => r.s.id); }
  else if (S.win) ok = [...pool];
  return { k: S.k, boss: S.boss.id, win: S.k === "gp" ? ok.length > 0 : S.win, eggs: mgEggsFor(S.k === "raid" ? S.boss : null), ok, top, fin: S.k === "gp" ? S.L.filter(r => r.e >= S.target).map(r => r.s.id) : null };
}
// later the same day: more students hit 120 + rings → add them (raid/duck wins; Grand Prix finishers)
export function mgGrow(cls, students) {
  const d = azToday(), W = ((cls && cls.mgWins) || {})[d]; if (!W || !W.win) return null;
  const pool = dailyPool(students || [], cls, d).map(r => r.x.id).filter(id => W.k !== "gp" || (W.fin || []).includes(id));
  const add = pool.filter(id => !(W.ok || []).includes(id)); return add.length ? (W.ok || []).concat(add) : null;
}

/* ---------- 📺 the projector scene (built once, then only moved, so the animations stay smooth) ---------- */
let last = { key: "", total: 0, won: false, hits: null };
const pct = x => (Math.max(0, Math.min(1, x)) * 100).toFixed(1) + "%";
export function mgScene(host, cls, students, N) {
  const S = mgState(cls, students, N), T = mgToday(cls), k = S ? S.k : T.k, I = MG[k], boss = S ? S.boss : T.boss;
  const key = (S ? S.G.d + ":" + S.G.at : "pre") + ":" + k + ":" + (boss && boss.id) + ":" + (S ? S.L.length : 0) + ":" + (k === "esc" ? (S ? S.cs : T.cs).id : "");
  let el = host.querySelector(".mgs");
  if (!el || el.dataset.key !== key || last.key === "") {
    last = { key, total: S ? S.total : 0, won: false, hits: S && S.hits ? new Set(S.hits.map(r => r.s.id)) : null };
    const ultra = boss && boss.rarity === "Ultra";
    let mid = "";
    if (k === "raid") mid = '<div class="mgboss' + (ultra ? " ultra" : "") + '"><img class="b" src="' + esc(boss.img) + '" alt=""><div class="mghits"></div></div>' +
      '<div class="mgplate"><b>' + esc(boss.name) + "</b><small>" + (ultra ? "\u{1F31F} ULTRA BOSS" : "✨ LEGENDARY BOSS") + '</small><div class="mghp"><span></span><em></em></div></div>';
    else if (k === "ns") mid = '<div class="mgns"><i class="nsdim"></i>' + ["owl", "raccoon", "cat"].map((r, j) => '<img class="nsbot nsb' + j + '" src="' + A + "ns-" + r + '.webp" alt="">').join("") +
      '<div class="nspanel"><div class="nsclock"><b class="nst">12:00</b><small>AM</small></div><div class="nsbat"><i class="nsfill"></i><img src="' + A + 'ns-battery.webp" alt=""><b class="nsp">50%</b></div></div>' +
      '<img class="ns6" src="' + A + 'ns-6am.webp" alt=""><img class="nsconcert" src="' + A + 'ns-concert.webp" alt=""></div>';
    else if (k === "esc") { const cs = S ? S.cs : T.cs, door = artOk(A + "esc-door.webp", () => { last.key = ""; }) ;
      mid = '<div class="mgesc"><div class="escdoor' + (door ? " art" : "") + '">' + (door ? '<img class="d" src="' + A + 'esc-door.webp" alt=""><img class="o" src="' + A + 'esc-door-open.webp" alt="" onerror="this.remove()">' : "<i></i>") +
        '<div class="esclocks">' + [0, 1, 2, 3, 4].map(n => '<span class="lk" data-n="' + n + '"></span>').join("") + "</div></div>" +
        '<div class="escclues"><div class="escroom">\u{1F510} ' + esc(cs.name) + '</div><ol>' + cs.clues.map((c, n) => '<li data-n="' + n + '"><b>Lock ' + (n + 1) + "</b><span>" + esc(c[0]) + "</span></li>").join("") + '</ol><div class="escpw"></div></div></div>'; }
    else if (k === "spirit") mid = '<div class="mgspirit"><i class="spglow"></i><div class="sptree"><img class="sm" src="' + A + 'spirit-tree-small.webp" alt=""><img class="bg2" src="' + A + 'spirit-tree-big.webp" alt=""></div>' +
      [[30, 30], [20, 46], [36, 52], [64, 52], [80, 46], [70, 30]].map((p, j) => '<img class="splan" data-n="' + j + '" style="left:' + p[0] + "%;top:" + p[1] + '%;animation-delay:-' + (j * 0.4) + 's" src="' + A + 'spirit-lantern.webp" alt="">').join("") +
      [[16, 82], [30, 92], [70, 92], [84, 82], [24, 70], [76, 70]].map((p, j) => '<img class="spfr" data-n="' + j + '" style="left:' + p[0] + "%;top:" + p[1] + '%" src="' + A + 'spirit-sprite.webp" alt="">').join("") +
      '<div class="spguard"><img class="zz" src="' + A + 'spirit-guardian.webp" alt=""><img class="up" src="' + A + 'spirit-guardian-awake.webp" alt=""></div>' +
      '<div class="spfloat"></div><div class="mgplate sp"><b>\u{1F333} Magic tree</b><div class="mghp"><span class="pksp"></span><em></em></div><small class="spnext"></small></div></div>';
    else if (k === "park") mid = '<div class="mgpark"><div class="pkstage"><img class="pkfw" src="' + A + 'park-fireworks.webp" alt="">' +
      PARK_RIDES.map((r, j) => '<div class="pkride r-' + r.k + '" data-n="' + j + '" style="left:' + r.x + "%;top:" + r.y + "%;width:" + r.w + "%;z-index:" + Math.round(r.y) + '"><img src="' + A + "park-" + r.k + '.webp" alt=""><i class="pkboom"></i><i class="pktw"><b></b><b></b><b></b><b></b></i><span class="pkchg"><i class="pksp"></i></span></div>').join("") + '<div class="pkfwx"></div>' +
      '</div><div class="mgplate pk"><b>\u{1F3A2} Park power</b><div class="mghp"><span class="pksp"></span><em></em></div><small class="pknext"></small></div></div>';
    else if (k === "block") mid = '<div class="mgblk"><img class="blkn" src="' + A + 'block-bg-night.webp" alt="">' +
      [0, 1, 2, 3].map(j => '<img class="blksl s' + j + '" src="' + A + 'block-slime.webp" alt="">').join("") +
      '<div class="blkc"><img class="ghost" src="' + A + 'block-castle.webp" alt=""><div class="real"><img src="' + A + 'block-castle.webp" alt=""></div><i class="blkline"></i><div class="drops"></div></div>' +
      '<div class="mgplate blk"><b>\u{1F3F0} Our castle</b><div class="mghp"><span></span><em></em></div><small class="blkt"></small></div></div>';
    else if (k === "duck") mid = '<div class="mgtug"><div class="mgrope"><img class="flag" src="' + A + 'duck-flag.webp" alt=""></div>' +
      '<div class="mgteam">' + (S ? S.L : kids(students)).slice(0, 8).map(r => { const s = r.s || r, p = petImg(s); return p ? '<img src="' + esc(p) + '" alt="">' : ""; }).join("") + "</div>" +
      '<img class="mgduck" src="' + A + 'duck-giant.webp" alt=""><i class="mgmud"></i></div><div class="mgplate tug"><b>Class</b><div class="mghp tug"><span></span><em></em></div><b>Duck</b></div>';
    else { const L = (S ? S.L.map(r => r.s) : kids(students)).slice(0, 32), cols = L.length > 12 ? 2 : 1, per = Math.ceil(L.length / cols) || 1;
      mid = '<div class="mggp c' + cols + '" style="--rows:' + per + '">' + Array.from({ length: cols }, (_, c) => '<div class="col"><i class="fline"></i><img class="farch" src="' + A + 'gp-finish.webp" alt="">' +
        L.slice(c * per, (c + 1) * per).map((s, j) => '<div class="ln" data-id="' + esc(s.id) + '"><span class="nm">' + esc(first(s)) + '</span><span class="kart"><img class="puff" src="' + A + 'gp-smoke.webp" alt="">' +
          '<img class="car" src="' + A + "gp-kart-" + KART[(c * per + j) % KART.length] + '.webp" alt="">' + (petImg(s) ? '<img class="pet" src="' + esc(petImg(s)) + '" alt="">' : "") + '<b class="md"></b></span></div>').join("") + "</div>").join("") + "</div>"; }
    const bgSrc = k === "esc" ? A + "esc-" + (S ? S.cs : T.cs).id + ".webp" : I.bg, bgAlt = k === "esc" ? (S ? S.cs : T.cs).alt : I.alt;
    host.innerHTML = '<div class="mgs mg-' + k + '" data-key="' + esc(key) + '"><img class="mgbg" src="' + esc(bgSrc) + '"' + (bgAlt ? ' onerror="this.onerror=null;this.src=\'' + bgAlt + '\'"' : "") + ' alt="">' +
      '<div class="mgtitle"><img src="' + esc(I.title) + '"' + (I.altTitle ? ' onerror="this.onerror=null;this.src=\'' + I.altTitle + '\'"' : "") + ' alt=""><b>' + esc(I.word) + "</b></div>" + mid +
      '<div class="mgmsg"></div><div class="mgend"></div></div>';
    el = host.querySelector(".mgs");
  }
  const msg = el.querySelector(".mgmsg"), end = el.querySelector(".mgend"), set = (e, t) => { if (e && e.innerHTML !== t) e.innerHTML = t; };
  if (!S) { set(msg, S === null && N && N.state !== "wait" ? "Press ▶ Go on the console to start today’s game!" : esc(I.how)); return; }
  el.classList.toggle("wait", S.wait);
  if (k === "raid") {
    const left = Math.max(0, S.target - S.total);
    el.querySelector(".mghp span").style.width = pct(left / S.target); set(el.querySelector(".mghp em"), left + " / " + S.target + " HP");
    if (S.total > last.total && !S.wait) { const n = S.total - last.total, h = el.querySelector(".mghits"), b = document.createElement("span");
      b.className = "hit"; b.style.left = (15 + Math.random() * 60) + "%"; b.style.top = (10 + Math.random() * 55) + "%"; b.innerHTML = '<img src="' + A + 'raid-hit.webp" alt=""><b>-' + n + "</b>";
      h.appendChild(b); setTimeout(() => b.remove(), 1600); el.querySelector(".mgboss").classList.remove("ow"); void el.offsetWidth; el.querySelector(".mgboss").classList.add("ow"); }
    set(msg, S.win ? "" : S.wait ? esc(I.how) : "⚔️ Every XP is a hit! <b>" + S.L.filter(r => r.e > 0).length + "</b> heroes in the fight");
    el.classList.toggle("won", S.win);
    set(end, S.win ? '<b>\u{1F389} ' + esc(S.boss.name) + " is DEFEATED!</b><small>Everyone who hits 120 XP + closes their rings today gets " + mgEggsFor(S.boss) + " bonus eggs!</small>"
      : S.over ? "<b>" + esc(S.boss.name) + " got away… this time!</b><small>We’ll get the next boss next Monday!</small>" : "");
  } else if (k === "ns") {
    const pw = S.wait ? 0.5 : S.power, mins = Math.min(360, Math.floor(S.frac * 360)), hr = Math.floor(mins / 60), t = (hr === 0 ? 12 : hr) + ":" + String(mins % 60).padStart(2, "0");
    set(el.querySelector(".nst"), S.win ? "6:00" : t); el.querySelector(".nsfill").style.height = (pw * 100).toFixed(1) + "%"; set(el.querySelector(".nsp"), Math.round(pw * 100) + "%");
    el.classList.toggle("low", pw < 0.5 && !S.win); el.classList.toggle("vlow", pw < 0.3 && !S.win); el.classList.toggle("crit", pw < 0.15 && !S.win);
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over); el.classList.toggle("blackout", !!S.dark && !S.over);
    // ⚡ new XP: the battery jumps, a "+⚡" pops, and the robots run away from the doors for a few seconds
    if (S.total > last.total && !S.wait && !S.over) { const n = S.total - last.total, bp = el.querySelector(".nsbat"), b = document.createElement("b");
      b.className = "nsplus"; b.textContent = "+" + n + " XP \u26A1"; bp.appendChild(b); setTimeout(() => b.remove(), 2200);
      el.classList.add("shoo"); clearTimeout(el._shoo); el._shoo = setTimeout(() => el.classList.remove("shoo"), 7000); }
    // ⭐ someone just reached 120: "+5% ⭐ Ava hit 120!"
    const was = last.hits || new Set(), newHits = (S.hits || []).filter(r => !was.has(r.s.id));
    if (last.hits && newHits.length && !S.wait && !S.over) { const bp = el.querySelector(".nsbat"); newHits.slice(0, 4).forEach((r, j) => { const b = document.createElement("b");
      b.className = "nsplus ns120"; b.style.animationDelay = (j * 0.5) + "s"; b.textContent = "\u2B50 " + first(r.s) + " hit 120! +5%"; bp.appendChild(b); setTimeout(() => b.remove(), 2800 + j * 500); });
      el.classList.add("shoo"); clearTimeout(el._shoo); el._shoo = setTimeout(() => el.classList.remove("shoo"), 7000); }
    last.hits = new Set((S.hits || []).map(r => r.s.id));
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : S.dark ? "\u26A1 BLACKOUT! Earn XP to turn the lights back on!" : pw < 0.15 ? "\u26A0\uFE0F The power is almost out! EARN XP NOW!" : pw < 0.3 ? "\u{1F440} Someone is at the door\u2026 recharge the power!" : pw < 0.5 ? "\u{1F50B} The lights are flickering\u2026 keep earning XP!" : "\u{1F355} Keep the power on until 6 AM! Every XP recharges it.");
    set(end, S.win ? "<b>\u{1F305} 6 AM! You survived the night shift!</b><small>Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F3B8} Lights out\u2026 SURPRISE CONCERT!</b><small>The robot band got us this time. We\u2019ll survive the next shift!</small>" : "");
  } else if (k === "esc") {
    const lk = artOk(A + "esc-lock.webp") && artOk(A + "esc-lock-open.webp");
    el.querySelectorAll(".lk").forEach(e => { const open = Number(e.dataset.n) < S.locks, h = lk ? '<img src="' + A + (open ? "esc-lock-open" : "esc-lock") + '.webp" alt="">' : open ? "\u{1F513}" : "\u{1F512}";
      if (e.innerHTML !== h) { e.innerHTML = h; if (open) { e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); } } e.classList.toggle("open", open); });
    el.querySelectorAll(".escclues li").forEach(e => { const n = Number(e.dataset.n); e.classList.toggle("open", n < S.locks); e.classList.toggle("new", n === S.locks - 1 && !S.win); });
    const nx = Math.ceil(S.target / 5 * (S.locks + 1)) - S.total;
    set(el.querySelector(".escpw"), S.win ? "" : S.locks >= 5 ? "\u{1F5E3}️ All 5 locks are open! <b>Say the PASSWORD!</b><small>Hint: the first letter of each answer</small>" : "\u{1F511} <b>" + Math.max(1, nx) + " XP</b> to the next lock");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    set(msg, S.win ? "" : S.wait ? esc(I.how) : "\u{1F50E} " + S.locks + " of 5 locks open · every XP helps!");
    set(end, S.win ? "<b>\u{1F389} We escaped " + esc(S.cs.name) + "!</b><small>" + (S.G.by ? "\u{1F513} " + esc(S.G.by) + " cracked the code! " : "") + "The password was " + esc(S.cs.pass) + "! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F512} The door stayed locked… this time!</b><small>We’ll crack the next room next Monday!</small>" : "");
  } else if (k === "spirit") {
    const p = Math.min(1, S.total / S.target), box = el.querySelector(".mgspirit"), lit = Math.min(6, Math.floor(p * 6 + 1e-9)), fr = Math.min(6, Math.floor(p * 7 + 1e-9));
    box.style.setProperty("--p", p.toFixed(3));
    el.querySelectorAll(".splan").forEach(e => { const on = Number(e.dataset.n) < lit; if (on && !e.classList.contains("on")) { e.classList.add("pop"); setTimeout(() => e.classList.remove("pop"), 1200); } e.classList.toggle("on", on); });
    el.querySelectorAll(".spfr").forEach(e => e.classList.toggle("on", Number(e.dataset.n) < fr));
    if (S.total > last.total && !S.wait && !S.win) { const fl = el.querySelector(".spfloat"); for (let j = 0; j < Math.min(5, Math.ceil((S.total - last.total) / 8)); j++) { const b = document.createElement("i");
      b.style.left = (38 + Math.random() * 24) + "%"; b.style.animationDelay = (j * 0.15) + "s"; fl.appendChild(b); setTimeout(() => b.remove(), 2600); } }
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), Math.round(p * 100) + "% grown");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    set(el.querySelector(".spnext"), S.win ? "\u{1F3EE} Lantern festival!" : S.over ? "" : lit + " of 6 lanterns lit");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : p >= 0.8 ? "\u{1F33A} The tree is blooming! A little more XP to wake the spirit!" : "\u{1F331} Every XP grows the magic tree! <b>" + S.L.filter(r => r.e > 0).length + "</b> helpers in the forest");
    set(end, S.win ? "<b>\u{1F3EE} The spirit is awake!</b><small>The magic tree is in full bloom and the lantern festival begins! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F319} The spirit is still sleeping…</b><small>The tree grew " + Math.round(p * 100) + "%. We’ll wake the spirit next Monday!</small>" : "");
  } else if (k === "park") {
    const R5 = PARK_RIDES.length + 1, p = Math.min(1, S.total / S.target), seg = S.target / R5, open = Math.min(PARK_RIDES.length, Math.floor(S.total / seg + 1e-9));
    el.querySelectorAll(".pkride").forEach(e => { const j = Number(e.dataset.n), on = j < open, chg = j === open && !S.win;
      if (on && !e.classList.contains("on")) { e.classList.add("on", "pop"); setTimeout(() => e.classList.remove("pop"), 1600); }
      if (!on) e.classList.remove("on"); e.classList.toggle("chg", chg);
      if (chg) e.querySelector(".pkchg i").style.width = pct((S.total - j * seg) / seg); });
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), open + " of " + PARK_RIDES.length + " rides open");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    // 🎆 the finale: real fireworks launch over the castle (rockets shoot up, then burst), until the scene changes
    if (S.win && !el._fw) { const box = el.querySelector(".pkfwx"), C = ["#FF5FA8", "#FFD34D", "#6FD8FF", "#B57BFF", "#7CFF8A", "#FF8A3D"];
      const boom = () => { if (!el.isConnected || !el.classList.contains("won")) { clearInterval(el._fw); el._fw = 0; return; }
        const x = 12 + Math.random() * 76, y = 10 + Math.random() * 30, c = C[Math.floor(Math.random() * C.length)], r = document.createElement("i");
        r.className = "fwr"; r.style.left = x + "%"; r.style.setProperty("--h", (100 - y) + "%"); r.style.setProperty("--c", c); box.appendChild(r);
        setTimeout(() => { r.remove(); const b = document.createElement("i"); b.className = "fwb"; b.style.left = x + "%"; b.style.top = y + "%";
          b.innerHTML = Array.from({ length: 22 }, (_, n) => '<b style="--a:' + (n * 360 / 22) + 'deg;--c:' + (n % 4 ? c : "#fff") + '"></b>').join(""); box.appendChild(b); setTimeout(() => b.remove(), 1700); }, 900); };
      boom(); setTimeout(boom, 350); el._fw = setInterval(boom, 650); }
    const nx = PARK_RIDES[open], left = Math.max(1, Math.ceil((open + 1) * seg - S.total));
    set(el.querySelector(".pknext"), S.win ? "\u{1F386} Fireworks!" : S.over ? "" : nx ? "Next: " + esc(nx.n) + " · " + left + " XP" : "\u{1F3F0} Light up the castle · " + left + " XP");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : open >= PARK_RIDES.length ? "\u{1F3F0} Every ride is open! Light up the castle for the FIREWORKS!" : "⚡ Every XP powers the park! <b>" + open + "</b> ride" + (open === 1 ? "" : "s") + " open");
    set(end, S.win ? "<b>\u{1F386} The park is open: FIREWORKS!</b><small>Every ride is running and the castle is lit! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F319} The park closed for the night</b><small>We opened " + open + " of " + PARK_RIDES.length + " rides. We’ll open the whole park next Monday!</small>" : "");
  } else if (k === "block") {
    const p = Math.min(1, S.total / S.target), night = !S.win && !S.wait && (S.frac >= 0.5 || S.over), t = night ? Math.min(1, Math.max(0, (S.frac - 0.5) / 0.5)) : 0;
    const box = el.querySelector(".mgblk"); box.style.setProperty("--p", p.toFixed(3)); box.style.setProperty("--t", (S.over && !S.win ? 1 : t).toFixed(3));
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), Math.round(p * 100) + "% built");
    el.classList.toggle("night", night); el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    if (S.total > last.total && !S.wait && !S.win) { const dr = el.querySelector(".drops"), n = Math.min(3, Math.ceil((S.total - last.total) / 10));
      for (let j = 0; j < n; j++) { const c = document.createElement("img"); c.src = A + (Math.random() < 0.7 ? "block-stone" : "block-wood") + ".webp"; c.alt = ""; c.className = "cube";
        c.style.left = (12 + Math.random() * 70) + "%"; c.style.animationDelay = (j * 0.18) + "s"; dr.appendChild(c); setTimeout(() => c.remove(), 1900); } }
    const run = N && N.state === "run" && N.i === S.G.i, toNight = run ? Math.ceil((N.left - N.dur / 2) / 60000) : 0, toSun = run ? Math.ceil(N.left / 60000) : 0;
    set(el.querySelector(".blkt"), S.win ? "\u{1F305} Finished!" : S.over ? "" : !run ? "" : toNight > 0 ? "\u{1F319} Night falls in " + toNight + " min" : "\u{1F305} Sunrise in " + toSun + " min");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : night ? "\u{1F319} Night has fallen! The slimes are coming. Finish the castle before sunrise!" : "⛏️ Every XP places a block! <b>" + S.L.filter(r => r.e > 0).length + "</b> builders at work");
    set(end, S.win ? "<b>\u{1F3F0} The castle is finished!</b><small>The slimes bounce away at sunrise! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F7E2} The slimes moved in!</b><small>The castle wasn’t finished by sunrise. We’ll build it next Monday!</small>" : "");
  } else if (k === "duck") {
    const duck = S.target * Math.min(1, S.drain), lead = S.total - duck, pos = S.win ? 1 : Math.max(-1, Math.min(1, lead / (S.target * 0.35)));
    el.querySelector(".mgtug").style.setProperty("--pos", pos.toFixed(3));
    el.querySelector(".mghp span").style.width = pct(S.total / S.target); set(el.querySelector(".mghp em"), Math.min(S.total, S.target) + " / " + S.target + " XP");
    set(msg, S.win ? "" : S.wait ? esc(I.how) : pos >= 0 ? "\u{1F4AA} We’re winning! Keep pulling!" : "\u{1F986} The duck is winning! PULL! Earn XP!");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    set(end, S.win ? "<b>\u{1F4A6} SPLASH! The duck is in the mud!</b><small>Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F986} The duck wins this time!</b><small>Rematch next time!</small>" : "");
  } else {
    const rank = S.L.filter(r => r.e > 0).sort((a, b) => b.e - a.e).slice(0, 3).map(r => r.s.id);
    S.L.forEach(r => { const ln = el.querySelector('.ln[data-id="' + CSS.escape(r.s.id) + '"]'); if (!ln) return; const p = Math.min(1, r.e / S.target);
      const was = Number(ln.style.getPropertyValue("--x")) || 0; if (p > was) { ln.classList.remove("go"); void ln.offsetWidth; ln.classList.add("go"); }
      ln.style.setProperty("--x", p.toFixed(3)); ln.classList.toggle("fin", p >= 1); const m = rank.indexOf(r.s.id); set(ln.querySelector(".md"), m >= 0 ? ["\u{1F947}", "\u{1F948}", "\u{1F949}"][m] : ""); });
    const fin = S.L.filter(r => r.e >= S.target).length;
    set(msg, S.wait ? esc(I.how) : "\u{1F3C1} <b>" + fin + "</b> across the finish line! Every XP moves your kart.");
    set(end, S.over ? "<b>\u{1F3C6} Race over!</b><small>" + (fin ? "Everyone who crossed the line and hits 120 XP + rings today gets 2 bonus eggs. Top 3 get 1 more!" : "Nobody crossed the line this time. Next Monday!") + "</small>" : "");
  }
  last.total = S.total;
}

/* ---------- 🧑‍🏫 the console panel (inside Projector mode) ---------- */
/* 📅 Dec 11 (Ms. Ariana): plan next Monday's game ahead of time (any day): mgPanel(…, d) with d = next Monday. Picks are saved by date. */
export const mgNextMon = () => { const t = new Date(azToday() + "T12:00:00"), w = t.getDay(); if (w !== 1) t.setDate(t.getDate() + ((8 - w) % 7 || 7)); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); };
export function mgPanel(cls, students, N, d0) {
  const d = d0 || azToday(), plan = d !== azToday(), T = mgToday(cls, d), C = cls.mgc || {}, off = C.off || [], S = plan ? null : mgState(cls, students, N), W = plan ? null : (cls.mgWins || {})[azToday()];
  const dn = new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  const b = (a, l, on) => '<button class="btn small ' + (on ? "gold" : "ghost") + '" data-pjx="mg:' + a + '">' + l + "</button>";
  let h = '<div class="mgpanel" data-mgd="' + d + '"><p class="small" style="margin:12px 0 4px;"><b>⚔️ Monday Class Game</b> <span class="muted">(' + (plan ? "setting up <b>" + dn + "</b> · it starts when you press ▶ Go on its block that afternoon" : "today · it starts when you press ▶ Go on its block · the XP earned in the block counts") + ")</span></p>" +
    '<div class="row" style="gap:6px;flex-wrap:wrap;">' + MG_KEYS.map(k => b("pick:" + k, MG[k].ic + " " + MG[k].name, T.k === k)).join("") + "</div>";
  if (T.k === "raid") h += '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span class="small">Boss:</span><select data-mgboss class="mxin">' +
    MG_BOSSES.map(x => '<option value="' + x.id + '"' + (T.boss && x.id === T.boss.id ? " selected" : "") + ">" + esc(x.name) + (x.rarity === "Ultra" ? " (Ultra)" : "") + "</option>").join("") + "</select>" + b("boss", "\u{1F3B2} Another boss") + "</div>";
  if (T.k === "esc") { const ci = ESC_CASES.indexOf(T.cs);
    h += '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span class="small">Room:</span>' + ESC_CASES.map((c, n) => b("case:" + n, esc(c.name), n === ci)).join("") + "</div>" +
      '<details class="small" style="margin-top:6px;"><summary><b>\u{1F92B} The riddles + answers</b> (only you see this) · password: <b>' + esc(T.cs.pass) + "</b></summary><ol style=\"margin:6px 0 0 18px;\">" +
      T.cs.clues.map(c => "<li>" + esc(c[0]) + " <b>" + esc(c[1]) + "</b></li>").join("") + "</ol></details>" +
      (S && S.k === "esc" && !S.win ? '<div class="row" style="gap:6px;margin-top:6px;">' + (S.locks >= 5 ? '<span class="small">\u{1F5DD}\uFE0F All 5 open! Students type the password on their own Challenges tab, and the first right answer opens the door by itself. </span>' + b("open", "\u{1F6AA} Or open it now (they said " + esc(T.cs.pass) + ")") : '<span class="small muted">\u{1F512} ' + S.locks + " of 5 locks open. Students see the open riddles on their own Challenges tab; at 5 they type the password there.</span>") + "</div>" : ""); }
  if (T.k !== "gp") h += '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;"><span class="small">How strong:</span>' + [[1, "Easy"], [2, "Normal"], [3, "Hard"]].map(([v, l]) => b("str:" + v, l, T.str === v)).join("") +
    '<span class="small muted">(' + PER[T.str] + " XP per student" + (T.k === "raid" && T.boss && T.boss.rarity === "Ultra" ? ", +30% for an Ultra" : "") + ")</span></div>";
  if (S) h += '<p class="small" style="margin:6px 0 0;">\u{1F4FA} Live: <b>' + S.total + "</b> XP earned in the block" + (S.k === "gp" ? " · <b>" + S.L.filter(r => r.e >= S.target).length + "</b> across the line (" + S.target + " XP)" : " of <b>" + S.target + "</b>") + (S.win ? " · \u{1F389} WON!" : "") + "</p>" +
    '<div class="row" style="gap:6px;margin-top:4px;">' + b("restart", "↺ Restart the count from now") + "</div>";
  else if (!plan && N && N.b && N.b.mg && N.state !== "wait") h += '<div class="row" style="gap:6px;margin-top:6px;">' + b("restart", "▶ Start the game now (counts XP from now)", true) + "</div>";
  if (W) h += '<p class="small" style="margin:6px 0 0;">' + (W.win ? "\u{1F389} Won! <b>" + (W.ok || []).length + "</b> students at 120 + rings got " + W.eggs + " bonus eggs" + (W.top && W.top.length ? " (top 3 got 1 more)" : "") + ". Students who get there later today get them too." : "No win today. No eggs.") + "</p>";
  h += '<p class="small muted" style="margin:8px 0 2px;">Takes turns each Monday (untick one to skip it):</p><div class="row" style="gap:10px;flex-wrap:wrap;">' +
    MG_KEYS.map(k => '<label class="small"><input type="checkbox" data-mgon="' + k + '"' + (off.includes(k) ? "" : " checked") + "> " + MG[k].ic + " " + MG[k].name + "</label>").join("") + "</div>" +
    '<p class="small muted" style="margin:4px 0 0;">Prize: 2 bonus eggs (3 for an Ultra boss) for everyone who hits 120 XP + closes their rings that day. Grand Prix: cross the line (' + MG_LAP + " XP in the block) + 120 + rings; the top 3 get 1 more.</p></div>";
  return h;
}

/* ---------- 🧑‍🎓 the student's card (Challenges tab) ---------- */
export function mgStudent(st, cls, students) {
  const d = azToday(), G = cls && cls.mg && cls.mg.d === d ? cls.mg : null, W = ((cls && cls.mgWins) || {})[d]; if (!G && !W) return "";
  const k = (W || G).k, I = MG[k] || MG.raid, boss = MG_BOSSES.find(b => b.id === (W || G).boss);
  const got = W && (W.ok || []).includes(st.id), n = W ? (Number(W.eggs) || 2) + (got && (W.top || []).includes(st.id) ? 1 : 0) : 0;
  const escBox = k === "esc" && G && !W ? escStudent(st, cls, students, G) : "";
  const bgS = k === "esc" ? A + "esc-" + escCase(cls, d).id + ".webp" : I.bg;
  return '<div class="mgcard mg-' + k + (escBox ? " hasesc" : "") + '"><img class="bg" src="' + esc(bgS) + '"' + (I.alt ? ' onerror="this.onerror=null;this.src=\'' + I.alt + '\'"' : "") + ' alt="">' + (k === "raid" && boss ? '<img class="bs" src="' + esc(boss.img) + '" alt="">' : "") +
    "<div><b>" + I.ic + " Monday Class Game: " + esc(I.name) + (k === "raid" && boss ? " vs. " + esc(boss.name) : "") + "</b><small>" +
    (!W ? esc(I.how) : !W.win ? "Not this time. Next Monday!" : got ? "\u{1F389} We won! You got <b>" + n + " bonus eggs</b> in your Creature Collector!" : "\u{1F389} We won! Hit <b>120 XP + close your rings</b> today to get your " + W.eggs + " bonus eggs!") + "</small></div>" + escBox + "</div>";
}

/* 🔐 Dec 8 (Ms. Ariana): "it needs to be solved without me pressing buttons". Students see the riddles that are open on their own
   Challenges tab, and once all 5 locks are open they type the PASSWORD there. A right answer saves escPw = { d, g: the game, at } on their own
   doc (one small save, only when right; wrong guesses save nothing), and the console opens the door by itself: "🔓 Ava cracked the
   code!" Her "They said it!" button still works too. */
let SC = null, pwDraft = "", pwFocus = false, pwShake = 0;
export function mgSetup(c) { SC = c; }
const normPw = t => String(t || "").toUpperCase().replace(/[^A-Z]/g, "");
function escStudent(st, cls, students, G) {
  const cs = escCase(cls, G.d), base = G.base || {}, d = G.d;
  const total = kids(students).reduce((a, s) => a + Math.max(0, dayTot(s, d) - (base[s.id] != null ? base[s.id] : dayTot(s, d))), 0);
  const locks = Math.min(5, Math.floor(total / (Number(G.target) || 300) * 5 + 1e-9)), mine = st.escPw && st.escPw.d === d && st.escPw.g === G.at;
  let h = '<div class="mgesccard"><b class="er">\u{1F510} ' + esc(cs.name) + " · " + locks + " of 5 locks open</b><ol>" +
    cs.clues.map((c, n) => "<li" + (n < locks ? "" : ' class="lk"') + "><b>" + (n < locks ? "\u{1F513}" : "\u{1F512}") + "</b>" + (n < locks ? esc(c[0]) : "Earn XP to open this lock!") + "</li>").join("") + "</ol>";
  if (G.open) h += '<p class="pwok">\u{1F389} The door is open' + (G.by ? ": <b>" + esc(G.by) + "</b> cracked the code" : "") + "!</p>";
  else if (mine) h += '<p class="pwok">\u2705 You cracked it! The door is opening on the big screen\u2026</p>';
  else if (locks >= 5) { h += '<form class="mgpw' + (pwShake > Date.now() ? " no" : "") + '" data-mgpw="1"><label for="mgPwIn">\u{1F5DD}\uFE0F All 5 locks are open! Type the PASSWORD (the first letter of each answer):</label>' +
      '<div class="row"><input id="mgPwIn" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" value="' + esc(pwDraft) + '"><button class="btn gold" type="submit">Try it!</button></div>' +
      (pwShake > Date.now() ? '<small class="pwno">Not quite! Check your answers and try again.</small>' : "") + "</form>";
    if (pwFocus) setTimeout(() => { const e = document.getElementById("mgPwIn"); if (e && document.activeElement !== e) { e.focus(); const n = e.value.length; try { e.setSelectionRange(n, n); } catch (er) {} } }, 0); }
  else h += '<p class="pwwait">Solve the riddles as they open! When all 5 locks are open, you can type the password here.</p>';
  return h + "</div>";
}
if (typeof document !== "undefined") {
  document.addEventListener("input", e => { if (e.target && e.target.id === "mgPwIn") pwDraft = e.target.value; });
  document.addEventListener("focusin", e => { if (e.target && e.target.id === "mgPwIn") pwFocus = true; });
  document.addEventListener("focusout", e => { if (e.target && e.target.id === "mgPwIn") setTimeout(() => { if (document.activeElement && document.activeElement.id !== "mgPwIn") pwFocus = false; }, 50); });
  document.addEventListener("submit", e => {
    const f = e.target && e.target.closest && e.target.closest("[data-mgpw]"); if (!f || !SC) return; e.preventDefault();
    const cls = SC.cls(), st = SC.st(), G = cls && cls.mg; if (!st || !G || G.k !== "esc") return;
    const cs = escCase(cls, G.d), guess = normPw((document.getElementById("mgPwIn") || {}).value);
    if (guess && guess === normPw(cs.pass)) { pwDraft = ""; pwFocus = false; const escPw = { d: G.d, g: G.at, at: Date.now() }; st.escPw = escPw; if (SC.patch) SC.patch({ escPw }); if (SC.flash) SC.flash("\u{1F513} You cracked the code!"); if (SC.rerender) SC.rerender(); }
    else { pwShake = Date.now() + 2500; if (SC.rerender) SC.rerender(); }
  });
}
// the console: the first student who typed it right opens the door
export function escCracked(cls, students) {
  const G = cls && cls.mg; if (!G || G.k !== "esc" || G.open) return null;
  const L = kids(students).filter(s => s.escPw && s.escPw.d === G.d && s.escPw.g === G.at).sort((a, b) => a.escPw.at - b.escPw.at);
  return L[0] || null;
}
