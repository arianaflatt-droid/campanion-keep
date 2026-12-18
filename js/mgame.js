/* ⚔️ Dec 7 (Ms. Ariana): MONDAY CLASS GAMES, in place of Challenge Mode in the Monday afternoon block.
   Three games take turns each Monday, played live on the projector. The XP the class earns DURING the block drives them:
     ⚔️ Boss Raid           · the whole class vs. a Legendary or Ultra creature. Every XP is a hit. Knock it out before time's up.
     🦆 Class vs. the Duck  · tug-of-war. The giant duck pulls the whole block; the class's XP pulls back. Get the duck into the mud.
     🏁 Monday Grand Prix   · each companion drives a kart with their own XP. Names only on the screen, never XP.
   The prize is in-game only: bonus egg pulls for everyone who hits 120 XP + closes their rings that day (no student-doc writes:
   cls.mgWins[day].ok is the list, and collect.js counts it). The console starts the game on Go (cls.mg = the XP everyone had then)
   and writes the result once when the boss/duck goes down or the timer ends. */
import { esc, companionOf } from "./game.js?v=20261218i";
import { azToday } from "./collect.js?v=20261218i";
import { CREATURES } from "./creatures.js?v=20261218i";
import { dailyPool } from "./wheel.js?v=20261218i";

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
  { k: "tram", n: "Sky Tram", x: 34, y: 44.5, w: 19 },   // 🚡 Dec 15: the top-left spot (art came in)
  { k: "teacups", n: "Spinning Teacups", x: 19, y: 66.5, w: 24 },
  { k: "pirate", n: "Pirate Ship", x: 81.1, y: 67, w: 23 },
  { k: "coaster", n: "Star Coaster", x: 50, y: 84, w: 31 }
];
/* 🌳 Dec 14 (Ms. Ariana): SPIRIT FOREST (round 2). The sleepy forest spirit needs help. Class XP grows the sapling on the mossy mound
   into a giant blooming tree (it grows bigger and the blossom tree fades in), lights 6 paper lanterns one by one and wakes little
   forest friends who pop out of the grass. Goal reached = the spirit wakes up and the lantern festival starts (WIN). */
MG.spirit = { ic: "\u{1F333}", name: "Spirit Forest", bg: A + "spirit-bg.webp", title: A + "spirit-title.webp", word: "SPIRIT FOREST",
  how: "The forest spirit is asleep! Every XP you earn grows the magic tree, lights a lantern and wakes a forest friend. Wake the spirit for the lantern festival!" };
/* 🌿 Dec 15 (Ms. Ariana): CREATURE CATCH (round 2). Wild creatures from the Keep hide in the tall grass of the meadow. Each 1/8 of the
   class goal throws a catch orb at the one that's peeking out: 7 wild ones, then a sparkly Legendary steps out last. Catch all 8 = WIN. */
MG.catch = { ic: "\u{1F33F}", name: "Creature Catch", bg: A + "catch-bg.webp", title: A + "catch-title.webp", word: "CREATURE CATCH",
  how: "Wild creatures are hiding in the tall grass! Every XP you earn charges a catch orb. Catch all 8, including the Legendary, before time runs out!" };
// 7 wild ones (back row first, then the front), and the Legendary in the middle at the end. x = center %, y = base %, w = width %
export const CATCH_SPOTS = [{ x: 20, y: 58, w: 15 }, { x: 40, y: 54, w: 14 }, { x: 62, y: 54, w: 14 }, { x: 82, y: 58, w: 15 },
  { x: 16, y: 80, w: 17 }, { x: 84, y: 80, w: 17 }, { x: 34, y: 78, w: 16 }, { x: 60, y: 82, w: 22, leg: true }];
// the fort pieces, in build order (back first): walls and ramps around the open field. x = center %, y = base %, w = width %, f = flipped
export const STORM_PIECES = [{ k: "wall", x: 38, y: 58, w: 7 }, { k: "wall", x: 62, y: 58, w: 7 }, { k: "ramp", x: 24, y: 64, w: 11 }, { k: "ramp", x: 76, y: 64, w: 11, f: 1 },
  { k: "wall", x: 50, y: 60, w: 7 }, { k: "wall", x: 30, y: 74, w: 8 }, { k: "wall", x: 70, y: 74, w: 8 }, { k: "ramp", x: 16, y: 82, w: 13 },
  { k: "ramp", x: 84, y: 82, w: 13, f: 1 }, { k: "wall", x: 42, y: 80, w: 8.5 }, { k: "wall", x: 58, y: 80, w: 8.5 }, { k: "wall", x: 50, y: 92, w: 9 }];
const hashD = d => String(d).split("").reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export function catchList(d) {
  const com = CREATURES.filter(c => c.stage === 1 && c.rarity === "Common" && /\/c\d+-1\.webp/.test(c.img || ""));
  const leg = CREATURES.filter(c => c.rarity === "Legendary" && !c.event && /\/l\d+-1\.webp/.test(c.img || ""));
  let h = hashD(d); const out = [], used = new Set();
  while (out.length < 7 && used.size < com.length) { h = (h * 1103515245 + 12345) >>> 0; const c = com[h % com.length]; if (!used.has(c.id)) { used.add(c.id); out.push(c); } }
  h = (h * 1103515245 + 12345) >>> 0; out.push(leg[h % Math.max(1, leg.length)] || com[0]); return out;
}
/* 🪂 Dec 15 (Ms. Ariana): STORM DROP (round 2, a battle-royale island feel, our own art). The class drops onto the island from the party
   balloon. A purple storm closes in from both sides the whole block; every XP builds the walls and ramps that push it back (wood walls
   and ramps pop up around the field), and supply drops float down at 25 / 50 / 75%. Goal reached = the storm breaks: CLASS VICTORY! */
MG.storm = { ic: "\u{1FA82}", name: "Storm Drop", bg: A + "storm-bg.webp", title: A + "storm-title.webp", word: "STORM DROP",
  how: "The storm is closing in on our island! Every XP you earn builds a wall or a ramp that holds it back. Build the whole fort before the storm wins!" };
/* 🏰 Dec 15 (Ms. Ariana): CASTLE DEFENSE (round 2). Silly slimes march down the winding path toward the class castle the whole block.
   Every XP builds bonk towers on the stone circles (closest to the castle first); a slime that reaches a tower gets bonked away.
   At 75% the big boss slime starts marching. Goal reached = the boss gets bonked and the castle is safe (WIN). */
MG.defense = { ic: "\u{1F3F0}", name: "Castle Defense", bg: A + "defense-bg.webp", title: A + "defense-title.webp", word: "CASTLE DEFENSE",
  how: "Silly slimes are marching on our castle! Every XP you earn builds a bonk tower. Build them all and bonk the slime king before he gets there!" };
// the winding path (x %, y % of the background), left → castle on the right
export const DEF_PATH = [[-4, 29], [6, 31], [12, 36], [15, 43], [21, 47], [28, 45], [35, 38], [41, 34], [44, 40], [43, 50], [37, 57], [36, 66], [42, 72], [50, 72], [55, 64], [59, 54],
  [66, 49], [73, 47], [79, 50], [82, 58], [87, 64], [93, 63]];
// the stone circles (x %, base y %), in build order (the ones closest to the castle first)
export const DEF_TOWERS = [[84, 78], [84, 45.5], [67, 61], [50, 82], [53, 43], [45.5, 59], [21.5, 67.5], [32.5, 43.5], [20, 29]];
export const MG_KEYS = ["raid", "duck", "gp", "esc", "ns", "block", "park", "spirit", "catch", "storm", "defense", "ninja", "build", "pinata", "voyage", "hero", "spy", "moon", "squish"];
// a point along the path (0 = start on the left, 1 = the castle)
const DEF_LEN = (() => { const L = [0]; for (let i = 1; i < DEF_PATH.length; i++) L.push(L[i - 1] + Math.hypot(DEF_PATH[i][0] - DEF_PATH[i - 1][0], (DEF_PATH[i][1] - DEF_PATH[i - 1][1]) * 0.56)); return L; })();
export function defAt(t) {
  const T = DEF_LEN[DEF_LEN.length - 1] * Math.max(0, Math.min(1, t)); let i = 1; while (i < DEF_LEN.length - 1 && DEF_LEN[i] < T) i++;
  const a = DEF_PATH[i - 1], b = DEF_PATH[i], f = (T - DEF_LEN[i - 1]) / ((DEF_LEN[i] - DEF_LEN[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
// where along the path each tower bonks (the path point closest to its stone circle)
const DEF_TT = DEF_TOWERS.map(([x, y]) => { let best = 0, bd = 1e9; for (let k = 0; k <= 200; k++) { const p = defAt(k / 200), d = Math.hypot(p[0] - x, (p[1] - y) * 0.56); if (d < bd) { bd = d; best = k / 200; } } return best; });
// 🟢 Dec 15 (Ms. Ariana): slimes march down the path. Every step each slime checks the towers AHEAD of it that are built right now,
// so a tower that goes up in front of a slime still stops it. At a tower: the tower punches (POW!) and the slime gets bonked away.
// With no tower ahead it reaches the castle and the castle shakes.
const DEF_SPEED = 1 / 15;   // the whole path in 15 s
function defSlime(box) {
  if (!document.body.contains(box)) { clearInterval(box._t); clearInterval(box._m); return; }
  if (!box._m) { box._sl = []; let last = performance.now(); box._m = setInterval(() => { const now = performance.now(), dt = Math.min(0.3, (now - last) / 1000); last = now; defMove(box, dt); }, 60); }
  if (!box._live) return;
  const im = document.createElement("img"); im.className = "dfsl"; im.src = A + "defense-slime.webp"; box.querySelector(".dfslimes").appendChild(im);
  box._sl.push({ t: 0, im }); defMove(box, 0);
}
function defMove(box, dt) {
  if (!document.body.contains(box)) { clearInterval(box._t); clearInterval(box._m); return; }
  const built = box._built || 0, host = box.querySelector(".dfslimes");
  box._sl = box._sl.filter(sl => {
    const nt = sl.t + dt * DEF_SPEED, j = DEF_TT.findIndex((t, k) => k < built && t >= sl.t - 0.005 && t <= nt);
    if (j >= 0 || nt >= 1) {   // bonk at tower j, or splat on the castle
      const stop = j >= 0 ? DEF_TT[j] : 1, p = defAt(stop), b = document.createElement("img");
      sl.im.style.left = p[0] + "%"; sl.im.style.top = p[1] + "%";
      b.className = "dfbonk"; b.src = A + "defense-bonk.webp"; b.style.left = p[0] + "%"; b.style.top = p[1] + "%"; host.appendChild(b);
      sl.im.classList.add(j >= 0 ? "bonked" : "hitc");
      if (j >= 0) { const t = box.querySelector('.dftw[data-n="' + j + '"]'); if (t) { t.classList.remove("punch"); void t.offsetWidth; t.classList.add("punch"); } }
      else { const c = box.querySelector(".dfcastle"); c.classList.remove("ow"); void c.offsetWidth; c.classList.add("ow"); }
      setTimeout(() => { sl.im.remove(); b.remove(); }, 1100); return false;
    }
    sl.t = nt; const p = defAt(nt); sl.im.style.left = p[0] + "%"; sl.im.style.top = p[1] + "%"; sl.im.style.zIndex = Math.round(p[1]); return true;
  });
}
/* 🎯 Dec 14 (Ms. Ariana): the projector words for the Monday Class Game block match the game that's picked that day
   (her own typed words for today still win). Boss Raid names the boss, the Escape Room names the room. */
const MG_GOAL = {
  raid: T => "Boss Raid vs. " + ((T.boss && T.boss.name) || "the boss") + "! Every XP you earn is a hit on the boss. Knock out ALL its health before the timer runs out!",
  duck: () => "Class vs. the Duck! The giant duck is pulling the rope. Every XP you earn pulls it back. Drag the duck into the mud before time runs out!",
  gp: () => "Monday Grand Prix! Every XP you earn moves your kart. Race to the finish line before the timer runs out!",
  esc: T => "Escape Room" + (T.cs && T.cs.name ? ": " + T.cs.name : "") + "! Every XP opens a lock and each lock gives us a riddle. The first letters of the answers spell the password. Crack it to escape!",
  catch: () => "Creature Catch! Wild creatures are hiding in the grass. Every XP you earn charges a catch orb. Catch all 8, including the Legendary, before time runs out!",
  defense: () => "Castle Defense! Silly slimes are marching on our castle. Every XP you earn builds a bonk tower. Bonk the slime king before he gets there!",
  storm: () => "Storm Drop! The storm is closing in on our island. Every XP you earn builds a wall or a ramp that holds it back. Build the fort before the storm wins!",
  spirit: () => "Spirit Forest! The forest spirit is asleep. Every XP you earn grows the magic tree, lights a lantern and wakes a forest friend. Wake the spirit for the lantern festival!",
  park: () => "Magic Kingdom Day! Every XP you earn powers up the park. Open every ride, then light up the castle for the fireworks show!",
  block: () => "Block Builders! Every XP you earn places a block on our castle. Night falls halfway and the slimes come out. Finish the castle before sunrise!",
  ninja: () => "Ninja Academy! Our ninja ducks are training 5 skills. Every XP you earn fills a training scroll. Master all 5 to graduate with your headbands!",
  build: () => "Build Battle! A goofy giant robot is stomping toward our fort. Every XP you earn builds it bigger and stronger: wood, stone, then metal. Finish it before the robot gets there!",
  pinata: () => "Loot Pi\u00f1ata Party! Every XP you earn whacks the pi\u00f1ata and fills it with loot. It drops a prize at every level. Fill it to BURST it for a dance party!",
  voyage: () => "Grand Line Voyage! Our duck crew is sailing for the treasure. Every XP you earn fills the sails. Get past every sea monster and reach the treasure island!",
  hero: () => "Hero Academy Test! Math XP powers the strength test, Reading XP the speed test and Language XP the flight test. Pass all three to graduate as heroes!",
  spy: () => "Secret Spy Mission! Every XP you earn helps our spy duck switch off the lasers, crack the safe and sneak past the sleepy guard dog to grab the TOP SECRET file!",
  squish: () => "Squishy Unboxing Party! A stack of blind boxes is waiting in the toy shop. Every XP you earn unboxes them: each box pops open and a squishy hops onto the big shelf. Hit 120 XP + rings and the next box is GOLDEN! Open all 10 for the Secret Golden Squishy!",
  moon: () => "Magical Moon Guardians! A grumpy shadow cloud is hiding the moon. Every XP you earn charges a moon crystal. Transform all 5 guardians to clear the sky!",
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
/* 🥷 Dec 15 (Ms. Ariana): NINJA ACADEMY. Our own ninja duck trains 5 skills in a row (stealth, speed, clones, balance, star toss).
   Each 1/5 of the class goal fills that skill's training scroll; when it fills, the duck shows the skill off. All 5 = the class
   graduates and the headband drops (WIN). */
MG.ninja = { ic: "\u{1F977}", name: "Ninja Academy", bg: A + "ninja-bg.webp", title: A + "ninja-title.webp", word: "NINJA ACADEMY",
  how: "Our ninja ducks are training! Every XP you earn fills a training scroll. Master all 5 skills to graduate with your headbands!" };
export const NINJA_SKILLS = [{ k: "stealth", n: "Stealth" }, { k: "speed", n: "Speed" }, { k: "clones", n: "Clones" }, { k: "balance", n: "Balance" }, { k: "star", n: "Star Toss" }];
/* 🔨 Dec 15 (Ms. Ariana): BUILD BATTLE. A goofy giant robot stomps toward the class fort the whole block. Class XP builds the fort
   bigger and stronger: wood, then stone, then metal with a shield dome. At 1/4, 1/2 and 3/4 of the time the robot BONKS the fort
   ("BLOCKED!" when the class is on pace, "OUCH!" when it isn't). The fort finished (class XP reaches the goal) = the robot bounces off (WIN). */
MG.build = { ic: "\u{1F528}", name: "Build Battle", bg: A + "build-bg.webp", title: A + "build-title.webp", word: "BUILD BATTLE",
  how: "A goofy giant robot is stomping toward our fort! Every XP you earn builds it bigger and stronger: wood, then stone, then metal. Finish the fort before the robot gets there!" };
/* 🪅 Dec 15 (Ms. Ariana): LOOT PIÑATA PARTY. A big piñata hangs over the party stage. Every XP is a whack and fills it with loot;
   at 1/4, 1/2 and 3/4 it drops a prize (a gold chest, a new outfit color, a new dance). Full = it BURSTS into a dance party (WIN). */
MG.pinata = { ic: "\u{1FA85}", name: "Loot Piñata Party", bg: A + "llama-bg.webp", title: A + "llama-title.webp", word: "LOOT PIÑATA PARTY",
  how: "Every XP you earn whacks the piñata and fills it with loot! It drops a prize at every level. Fill it all the way to BURST it for a dance party!" };
// 🪅 the loot is for the PIÑATA (screen only, Ms. Ariana Dec 15): a party hat, then new rainbow colors, then it starts dancing
const PIN_LOOT = [{ n: "A party hat for the pi\u00f1ata!", ic: "\u{1F389}" }, { n: "New rainbow colors for the pi\u00f1ata!", ic: "\u{1F308}" }, { n: "The pi\u00f1ata starts DANCING!", ic: "\u{1F483}" }];
/* ⛵ Dec 16 (Ms. Ariana): GRAND LINE VOYAGE. Our own pirate duck crew sails the dotted route across the ocean. Class XP fills the
   sails and moves the ship. A silly sea monster blocks each stretch; sailing past it sends it diving. Reach the last island = the
   treasure chest opens (WIN). */
MG.voyage = { ic: "⛵", name: "Grand Line Voyage", bg: A + "voyage-bg.webp", title: A + "voyage-title.webp", word: "GRAND LINE VOYAGE",
  how: "Our duck crew is sailing for the treasure! Every XP you earn fills the sails. Get past every sea monster and reach the treasure island!" };
const VOY_PATH = [[-2, 50], [5, 46], [12, 42.5], [20, 43], [25, 46], [30, 51], [35, 54], [40, 53.5], [45, 51], [52, 45], [60, 41], [65, 41], [72, 45], [78, 51], [85, 52], [90, 50], [100, 43]];
const VOY_LEN = (() => { const L = [0]; for (let i = 1; i < VOY_PATH.length; i++) L.push(L[i - 1] + Math.hypot(VOY_PATH[i][0] - VOY_PATH[i - 1][0], (VOY_PATH[i][1] - VOY_PATH[i - 1][1]) * 0.56)); return L; })();
export function voyAt(t) { const T = VOY_LEN.at(-1) * Math.max(0, Math.min(1, t)); let i = 1; while (i < VOY_LEN.length - 1 && VOY_LEN[i] < T) i++;
  const a = VOY_PATH[i - 1], b = VOY_PATH[i], f = (T - VOY_LEN[i - 1]) / ((VOY_LEN[i] - VOY_LEN[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2((b[1] - a[1]) * 0.56, b[0] - a[0])]; }
const VOY_MON = [0.17, 0.45, 0.72], VOY_ISL = [0.31, 0.59], VOY_END = 0.885, VOY_T = p => 0.04 + p * (VOY_END - 0.04);
/* 🦸 Dec 16 (Ms. Ariana): HERO ACADEMY TEST. The class takes the hero entrance exam: Math XP = the strength test, Reading XP = the
   speed test, Language XP (+ Writing, Vocabulary) = the flight test. Each test needs 1/3 of the class goal in its own subjects.
   Pass all three = the class graduates as heroes (WIN). */
MG.hero = { ic: "\u{1F9B8}", name: "Hero Academy Test", bg: A + "ha-bg.webp", title: A + "ha-title.webp", word: "HERO ACADEMY TEST",
  how: "It's the hero entrance exam! Math XP powers the strength test, Reading XP the speed test and Language XP the flight test. Pass all three to graduate as heroes!" };
export const HERO_TESTS = [{ k: "str", n: "Strength", ic: "\u{1F4AA}", subj: "Math", s: ["m", "f"] }, { k: "spd", n: "Speed", ic: "⚡", subj: "Reading", s: ["r"] }, { k: "fly", n: "Flight", ic: "\u{1FABD}", subj: "Language", s: ["l", "w", "v"] }];
const subOf = (st, d) => (((st.xpHist || {})[d]) || {}).sub || {};
/* 🕶️ Dec 16 (Ms. Ariana): SECRET SPY MISSION. Our spy duck sneaks through the museum at night. Class XP turns off the laser
   hallway (1/3), cracks the safe (2/3) and tiptoes past the sleepy guard dog to grab the TOP SECRET file (WIN, with a silly reveal). */
MG.spy = { ic: "\u{1F576}️", name: "Secret Spy Mission", bg: A + "spy-bg.webp", title: A + "spy-title.webp", word: "SECRET SPY MISSION",
  how: "Mission time, agents! Every XP you earn helps our spy duck switch off the lasers, crack the safe and sneak past the guard dog to grab the TOP SECRET file!" };
const SPY_POS = [[13, 97, 15], [38, 91, 13], [53, 82, 11], [69, 75, 9.5]];   // where the duck stands: start, past the lasers, past the safe, at the file (x %, base y %, width %)
const SPY_SECRETS = ["Ms. Ariana's secret dance move is the Duck Waddle! \u{1F986}", "The class duck's secret snack: extra crunchy pickles! \u{1F952}", "TOP SECRET: this class is the best class in the whole school! \u{1F3C6}",
  "The guard dog's real name is Sir Fluffington the Third! \u{1F436}", "The museum's biggest treasure... is a golden rubber duck! \u{1F986}✨", "Ms. Ariana's secret superpower: she can hear a whisper from across the room! \u{1F442}"];
/* 🌙 Dec 16 (Ms. Ariana): MAGICAL MOON GUARDIANS. Our own magical animal guardians on a rooftop at night. Class XP charges 5 moon
   crystals; each full crystal = a sparkly transformation for one guardian. All 5 = they blast away the grumpy shadow cloud
   that's hiding the moon (WIN). */
MG.moon = { ic: "\u{1F319}", name: "Magical Moon Guardians", bg: A + "moon-bg.webp", title: A + "moon-title.webp", word: "MOON GUARDIANS",
  how: "A grumpy shadow cloud is hiding the moon! Every XP you earn charges a moon crystal. Each full crystal transforms a Moon Guardian. Transform all 5 to clear the sky!" };
/* 🎁 Dec 16 (Ms. Ariana): SQUISHY UNBOXING PARTY. Blind boxes in a cozy toy shop. Every 1/10 of the goal a box pops open and a squishy
   hops onto the big shelf (10 spots). Every student who reaches 120 XP during the game makes the next box GOLDEN (a sparkly squishy).
   All 10 boxes open = the Secret Golden Squishy appears on the glowing pedestal (WIN). Uses the Squishy Live squishies + boxes. */
MG.squish = { ic: "\u{1F381}", name: "Squishy Unboxing Party", bg: A + "squish-bg.webp", title: "assets/squishy/title.webp", word: "SQUISHY UNBOXING",
  how: "A stack of blind boxes is waiting in the toy shop! Every XP you earn unboxes them, and each squishy hops onto the big shelf. Open all 10 for the Secret Golden Squishy!" };
const SQ_SPOT = [[15.2, 50], [32.7, 50], [50.4, 50], [67.9, 50], [85.4, 50], [15.2, 85], [32.7, 85], [50.4, 85], [67.9, 85], [85.4, 85]];
// 🧸 Dec 16 (Ms. Ariana): uses its OWN squishies (the Daily Challenge squishy set in assets/squishy/), not the Squishy Live ones
const SQ_NAMES = ["Strawberry", "Rainbow Cloud", "Cocoa Bear", "Dino", "Pink Dumpling", "Lilac Kitty", "Mint Frog", "Peach Bunny", "Sky Whale", "Sunny Chick"], SQ_FILES = ["berry", "cloud", "cocoa", "dino", "dumpling", "lilac", "mint", "peach", "sky", "sun"];
const SQI = q => "assets/squishy/" + SQ_FILES[q] + ".webp";
const sqPick = d => { const a = SQ_NAMES.map((_, i) => i); let h = hashD("sq" + d); for (let i = a.length - 1; i > 0; i--) { h = (Math.imul(h ^ (h >>> 13), 2654435761) >>> 0); const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 10); };
export const MOON_G = [{ n: "Pink Bunny", c: "#FF7AC8", h: 40 }, { n: "Blue Kitty", c: "#5AB8FF", h: -75 }, { n: "Red Fox", c: "#FF5A3A", h: 75 }, { n: "Green Fawn", c: "#5AD06A", h: 185 }, { n: "Gold Owl", c: "#FFD34D", h: 120 }];
export function mgToday(cls, d) {
  d = d || azToday(); const C = (cls && cls.mgc) || {}, off = Array.isArray(C.off) ? C.off : [], on = MG_KEYS.filter(k => !off.includes(k));
  const p = (C.pick || {})[d], k = MG[p] ? p : on.length ? on[mod(wkIdx(d), on.length)] : "raid";
  const bid = (C.boss || {})[d], boss = MG_BOSSES.find(b => b.id === bid) || MG_BOSSES[mod(wkIdx(d), MG_BOSSES.length)];
  return { k, boss, str: [1, 2, 3].includes(Number(C.str)) ? Number(C.str) : 2, cs: escCase(cls, d) };
}
// the start (written by the console on Go): who had how much XP
export function mgStart(cls, students, i) {
  const d = azToday(), T = mgToday(cls, d), base = {}; let n = 0;
  const bs = {};   // 🦸 Dec 16: Hero Academy counts subjects, so it remembers each student's subject XP at the start too
  kids(students).forEach(s => { const x = dayTot(s, d); base[s.id] = x; if (x > 0) n++; if (T.k === "hero") bs[s.id] = Object.assign({}, subOf(s, d)); });
  n = Math.max(5, n);
  const target = T.k === "gp" ? MG_LAP : Math.max(100, Math.round(n * PER[T.str] * (T.k === "raid" && T.boss && T.boss.rarity === "Ultra" ? 1.3 : 1) / 10) * 10);
  return Object.assign({ d, i, k: T.k, boss: T.boss ? T.boss.id : 0, base, n, target, at: Date.now() }, T.k === "hero" ? { bs } : {});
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
  // 🦸 Hero Academy: each test's subject XP gained since the start (one test can't borrow from another)
  let hero = null; if (G.k === "hero") { const BS = G.bs || {}, parts = [0, 0, 0]; kids(students).forEach(s => { const now = subOf(s, d), b0 = BS[s.id] || now;
    HERO_TESTS.forEach((T, j) => { T.s.forEach(x => { parts[j] += Math.max(0, (Number(now[x]) || 0) - (Number(b0[x]) || 0)); }); }); }); hero = { parts, need: Math.max(10, Math.round(target / 3)) }; }
  const win = G.k === "gp" ? false : G.k === "hero" ? hero.parts.every(v => v >= hero.need) : G.k === "esc" ? !!G.open || (over && locks >= 5) : G.k === "ns" ? over && power > 0 : total >= target;
  return { G, k: G.k, boss, L, hits, hero, total, target, frac, drain, over, dark, power, win, locks, cs: escCase(cls, d), done: !!G.done, wait: inG && N.state === "wait", cont: inR };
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
    else if (k === "catch") { const CL = catchList(S ? S.G.d : azToday());
      mid = '<div class="mgcatch">' + CATCH_SPOTS.map((p, j) => '<div class="ctspot' + (p.leg ? " leg" : "") + '" data-n="' + j + '" style="left:' + p.x + "%;top:" + p.y + "%;width:" + p.w + "%;z-index:" + Math.round(p.y) + '">' +
        '<img class="ctcr" src="' + esc(CL[j].img) + '" alt=""><img class="ctgr" src="' + A + 'catch-grass.webp" alt=""><img class="ctorb" src="' + A + 'catch-orb.webp" alt=""><img class="ctburst" src="' + A + 'catch-burst.webp" alt="">' +
        '<span class="ctname">' + esc(CL[j].name) + '</span><span class="ctchg"><i class="pksp"></i></span></div>').join("") +
        '<div class="cttray">' + CL.map((c, j) => '<span class="ctslot' + (j === 7 ? " leg" : "") + '" data-n="' + j + '"><img class="o" src="' + A + 'catch-orb.webp" alt=""><img class="c" src="' + esc(c.img) + '" alt=""></span>').join("") + "</div>" +
        '<div class="mgplate ct"><b>\u{1F33F} Caught</b><div class="mghp"><span class="pksp"></span><em></em></div><small class="ctnext"></small></div></div>'; }
    else if (k === "defense") mid = '<div class="mgdef"><div class="dfslimes"></div>' + DEF_TOWERS.map((t, j) => '<div class="dftw" data-n="' + j + '" style="left:' + t[0] + "%;top:" + t[1] + "%;z-index:" + Math.round(t[1]) + '"><img src="' + A + 'defense-tower.webp" alt=""></div>').join("") +
      '<img class="dfcastle" src="' + A + 'defense-castle.webp" alt=""><img class="dfboss" src="' + A + 'defense-boss.webp" alt=""><img class="dfbossbonk" src="' + A + 'defense-bonk.webp" alt="">' +
      '<div class="mgplate df"><b>\u{1F3F0} Towers</b><div class="mghp"><span></span><em></em></div><small class="dfnext"></small></div></div>';
    else if (k === "storm") mid = '<div class="mgstorm"><img class="stcl l" src="' + A + 'storm-cloud.webp" alt=""><img class="stcl r" src="' + A + 'storm-cloud.webp" alt=""><i class="stdark"></i>' +
      '<img class="stball" src="' + A + 'storm-balloon.webp" alt="">' + STORM_PIECES.map((b, j) => '<img class="stpc ' + b.k + '" data-n="' + j + '" style="left:' + b.x + "%;top:" + b.y + "%;width:" + b.w + "%;z-index:" + Math.round(b.y) + (b.f ? ";transform:translate(-50%,-100%) scaleX(-1)" : "") + '" src="' + A + "storm-" + b.k + '.webp" alt="">').join("") +
      [0, 1, 2].map(j => '<img class="stdrop" data-n="' + j + '" style="left:' + [28, 50, 72][j] + '%" src="' + A + 'storm-drop.webp" alt="">').join("") +
      '<img class="stboom" src="' + A + 'catch-burst.webp" alt=""><div class="stpow"></div>' +
      '<img class="stwin" src="' + A + 'storm-victory.webp" alt=""><div class="mgplate st"><b>\u{1F6E1}\uFE0F Fort</b><div class="mghp"><span></span><em></em></div><small class="stnext"></small></div></div>';
    else if (k === "ninja") mid = '<div class="mgninja"><div class="njduck"><img class="d1" src="' + A + 'ninja-duck.webp" alt=""><img class="d2" src="' + A + 'ninja-duck.webp" alt=""><img class="d0" src="' + A + 'ninja-duck.webp" alt=""><i class="njpoof"></i><i class="njdash"></i></div>' +
      '<i class="njstar"></i><img class="njband" src="' + A + 'ninja-headband.webp" alt=""><div class="njscroll"><img src="' + A + 'ninja-scroll.webp" alt=""><div class="njsc"><small class="njsk"></small><b class="njsn"></b><span class="njbar"><i></i></span></div></div>' +
      '<div class="njpow"></div><div class="mgplate nj"><div class="njrow">' + NINJA_SKILLS.map((s, j) => '<span class="njic" data-n="' + j + '"><i style="background-position:' + (j * 25) + '% 50%"></i><small>' + s.n + "</small></span>").join("") + '</div><div class="mghp"><span></span><em></em></div></div></div>';
    else if (k === "build") mid = '<div class="mgbuild"><div class="bffort"><img class="bfw" src="' + A + 'build-fort-wood.webp" alt=""><img class="bfs" src="' + A + 'build-fort-stone.webp" alt="" onerror="this.onerror=null;this.src=\'' + A + 'build-fort-wood.webp\';this.classList.add(\'fake\')"><img class="bfm" src="' + A + 'build-fort-metal.webp" alt=""><div class="bfbits"></div></div>' +
      '<img class="bfbot" src="' + A + 'build-robot.webp" alt=""><img class="bfboom" src="' + A + 'build-boom.webp" alt=""><div class="bfpow"></div>' +
      '<div class="mgplate bf"><b class="bfst">\u{1FAB5} Wood fort</b><div class="mghp"><span></span><em></em></div><small class="bfnext"></small></div></div>';
    else if (k === "pinata") { const pets = (S ? S.L.map(r => r.s) : kids(students)).map(petImg).filter(Boolean).slice(0, 10);
      mid = '<div class="mgpin"><i class="pndisco"></i><div class="pnwrap"><div class="pnsw"><b class="pnemo">\u{1FA85}</b><img class="pnp" src="' + A + 'llama-pinata.webp" alt="" onload="this.parentNode.classList.add(\'art\')" onerror="this.remove()"><i class="pnhat"></i></div><div class="pnhits"></div></div>' +
        '<img class="pnburst" src="' + A + 'llama-burst.webp" alt="">' + '<div class="pndance">' + pets.map((p, j) => '<img style="left:' + (8 + j * 9.2) + "%;animation-delay:-" + (j * 0.17).toFixed(2) + 's" src="' + esc(p) + '" alt="">').join("") + '</div><div class="pnpow"></div>' +
        '<div class="mgplate pn"><b>\u{1FA85} Loot meter</b><div class="mghp"><span></span><em></em></div><small class="pnnext"></small></div></div>'; }
    else if (k === "voyage") mid = '<div class="mgvoy">' + VOY_ISL.map((t, j) => { const p = voyAt(t); return '<img class="vyisl" style="left:' + p[0].toFixed(1) + "%;top:" + (p[1] + 17).toFixed(1) + '%" src="' + A + 'voyage-island.webp" alt="">'; }).join("") +
      (() => { const p = voyAt(VOY_END); return '<div class="vyend" style="left:' + (p[0] + 1).toFixed(1) + "%;top:" + (p[1] + 21).toFixed(1) + '%"><img class="vyisl2" src="' + A + 'voyage-island.webp" alt=""><img class="vytr" src="' + A + 'voyage-treasure.webp" alt=""></div>'; })() +
      VOY_MON.map((t, j) => { const p = voyAt(t); return '<div class="vymon" data-n="' + j + '" style="left:' + p[0].toFixed(1) + "%;top:" + (p[1] + 9).toFixed(1) + '%"><img src="' + A + 'voyage-monster.webp" alt=""' + (j % 2 ? ' style="transform:scaleX(-1)"' : "") + '><i class="vysplash"></i></div>'; }).join("") +
      '<div class="vyship"><img src="' + A + 'voyage-ship.webp" alt=""><i class="vywind"></i></div><div class="vypow"></div>' +
      '<div class="mgplate vy"><b>⛵ Voyage</b><div class="mghp"><span></span><em></em></div><small class="vynext"></small></div></div>';
    else if (k === "hero") mid = '<div class="mghero">' +
      '<div class="hast str"><img class="st" src="' + A + 'ha-strength.webp" alt=""><i class="hamtr"><b></b></i><img class="hd" src="' + A + 'ha-hero-str.webp" alt="" onerror="this.onerror=null;this.src=\'assets/incentive/hero-duck2.webp\'"></div>' +
      '<div class="hast spd"><img class="st" src="' + A + 'ha-speed.webp" alt=""><img class="hd" src="' + A + 'ha-hero-spd.webp" alt="" onerror="this.onerror=null;this.src=\'assets/incentive/hero-duck3.webp\'"></div>' +
      '<div class="hast fly"><img class="st" src="' + A + 'ha-flight.webp" alt=""><img class="hd" src="' + A + 'ha-hero-fly.webp" alt="" onerror="this.onerror=null;this.src=\'assets/incentive/hero-duck4.webp\'"></div>' +
      '<img class="habadge" src="' + A + 'ha-badge.webp" alt=""><div class="hapow"></div><div class="harow">' + HERO_TESTS.map(t => '<div class="hat" data-k="' + t.k + '"><b>' + t.ic + " " + t.n + "</b><small>" + t.subj + ' XP</small><div class="mghp"><span></span><em></em></div></div>').join("") + "</div></div>";
    else if (k === "spy") mid = '<div class="mgspy"><i class="spdark"></i>' +
      '<div class="spst lasers"><img src="' + A + 'spy-lasers.webp" alt=""></div>' +
      '<div class="spst safe"><img src="' + A + 'spy-safe.webp" alt="" onload="this.parentNode.classList.add(\'art\')" onerror="this.remove()"><svg class="spsafe" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="spsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6C7A9C"/><stop offset="1" stop-color="#3A4566"/></linearGradient><radialGradient id="spsd" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF2B0"/><stop offset=".6" stop-color="#F2C13A"/><stop offset="1" stop-color="#B07A12"/></radialGradient></defs><rect x="10" y="94" width="14" height="6" rx="2" fill="#2A3250"/><rect x="76" y="94" width="14" height="6" rx="2" fill="#2A3250"/><rect x="4" y="6" width="92" height="90" rx="12" fill="url(#spsg)" stroke="#232B48" stroke-width="3"/><rect x="12" y="14" width="76" height="74" rx="8" fill="none" stroke="#9AA8C8" stroke-width="2.5" opacity=".7"/><rect x="80" y="30" width="7" height="14" rx="2" fill="#C99A26"/><rect x="80" y="58" width="7" height="14" rx="2" fill="#C99A26"/><circle cx="48" cy="51" r="24" fill="url(#spsd)" stroke="#8A5A08" stroke-width="3"/><g stroke="#8A5A08" stroke-width="2.5" stroke-linecap="round"><path d="M48 31v6M48 65v6M28 51h6M62 51h6M34 37l4 4M58 61l4 4M62 37l-4 4M38 61l-4 4"/></g><circle cx="48" cy="51" r="9" fill="#FFE27A" stroke="#8A5A08" stroke-width="2.5"/><path d="M48 44v7" stroke="#8A5A08" stroke-width="3" stroke-linecap="round"/><path d="M20 20h22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/></svg><i class="spdial"></i></div>' +
      '<div class="spst dog"><img src="' + A + 'spy-dog.webp" alt=""><span class="spzz"><i>z</i><i>z</i><i>Z</i></span></div>' +
      '<img class="spfile" src="' + A + 'spy-file.webp" alt=""><div class="spduck"><img src="' + A + 'spy-duck.webp" alt=""></div><div class="sppow"></div>' +
      '<div class="mgplate spp"><b>\u{1F576}️ Mission</b><div class="mghp"><span></span><em></em></div><small class="spnext"></small></div></div>';
    else if (k === "squish") { const Q = sqPick(S ? S.G.d : azToday());
      mid = '<div class="mgsq"><div class="suxshelf"><img class="sqsh" src="' + A + 'squish-shelf.webp" alt="">' + Q.map((q, j) => '<img class="sqon" data-n="' + j + '" src="' + SQI(q) + '" alt="" style="left:' + SQ_SPOT[j][0] + "%;top:" + SQ_SPOT[j][1] + '%">').join("") + "</div>" +
        '<div class="sqstack">' + [0, 1, 2].map(j => '<img class="sqst s' + j + '" src="assets/incentive/sl-box.webp" alt="">').join("") + "</div>" +
        '<div class="sqboxw"><i class="sqrays"></i><img class="sqbx c" src="assets/incentive/sl-box.webp" alt=""><img class="sqbx o" src="assets/incentive/sl-box-open.webp" alt=""><img class="sqpop" alt=""></div>' +
        '<div class="sqped"><img class="pd" src="' + A + 'squish-pedestal.webp" alt=""><img class="gb" src="assets/squishy/secret.webp" alt=""></div><div class="sqpow"></div>' +
        '<div class="mgplate sqp"><b>\u{1F381} Boxes opened</b><div class="mghp"><span></span><em></em></div><small class="sqnext"></small></div></div>'; }
    else if (k === "moon") mid = '<div class="mgmoon"><img class="mncloud" src="' + A + 'moon-shadow.webp" alt=""><i class="mnclear"></i>' +
      MOON_G.map((g, j) => '<div class="mng" data-n="' + j + '" style="left:' + (18 + j * 16) + '%;--c:' + g.c + '"><i class="mnpillar"></i><img src="' + A + "moon-g" + (j + 1) + '.webp" alt=""></div>').join("") +
      '<div class="mnpow"></div><div class="mgplate mn"><div class="mnrow">' + MOON_G.map((g, j) => '<span class="mnc" data-n="' + j + '" style="--h:' + g.h + 'deg;--c:' + g.c + '"><img class="e" src="' + A + 'moon-crystal.webp" alt=""><img class="f" src="' + A + 'moon-crystal.webp" alt=""></span>').join("") + '</div><div class="mghp"><span></span><em></em></div></div></div>';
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
  } else if (k === "catch") {
    const CL = catchList(S.G.d), seg = S.target / 8, n = Math.min(8, Math.floor(S.total / seg + 1e-9)), p = Math.min(1, S.total / S.target);
    el.querySelectorAll(".ctspot").forEach(e => { const j = Number(e.dataset.n), got = j < n, peek = j === n && !S.win && !S.over;
      if (got && !e.classList.contains("got")) { e.classList.add("got", "catching"); setTimeout(() => e.classList.remove("catching"), 2200); }
      if (!got) e.classList.remove("got", "catching"); e.classList.toggle("peek", peek);
      if (peek) e.querySelector(".ctchg i").style.width = pct((S.total - j * seg) / seg); });
    el.querySelectorAll(".ctslot").forEach(e => { const on = Number(e.dataset.n) < n; if (on && !e.classList.contains("on")) { e.classList.add("pop"); setTimeout(() => e.classList.remove("pop"), 1400); } e.classList.toggle("on", on); });
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), n + " of 8 caught");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    const nx = n < 8 ? CL[n] : null, need = Math.max(1, Math.ceil((n + 1) * seg - S.total));
    set(el.querySelector(".ctnext"), S.win ? "\u{1F31F} Caught them all!" : S.over || !nx ? "" : (n === 7 ? "\u2728 LEGENDARY: " : "Next: ") + esc(nx.name) + " · " + need + " XP");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : n === 7 ? "\u2728 A LEGENDARY " + esc(CL[7].name).toUpperCase() + " appeared! Charge the orb!" : "\u{1F33F} Every XP charges the catch orb! <b>" + S.L.filter(r => r.e > 0).length + "</b> trainers in the meadow");
    set(end, S.win ? "<b>\u{1F31F} We caught them all!</b><small>Even the Legendary " + esc(CL[7].name) + "! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F343} The wild ones got away…</b><small>We caught " + n + " of 8. We’ll catch the rest next Monday!</small>" : "");
  } else if (k === "defense") {
    const p = Math.min(1, S.total / S.target), NT = DEF_TOWERS.length, built = Math.min(NT, Math.floor(p * NT / 0.9 + 1e-9));
    el.querySelectorAll(".dftw").forEach(e => { const on = Number(e.dataset.n) < built; if (on && !e.classList.contains("on")) { e.classList.add("pop"); setTimeout(() => e.classList.remove("pop"), 1300); } e.classList.toggle("on", on); });
    const box = el.querySelector(".mgdef"); box._built = built; box._live = !S.wait && !S.win && !S.over;
    if (!box._t) { box._t = setInterval(() => defSlime(box), 2300); defSlime(box); }
    // 👑 the slime king marches once the towers are almost all up (75%), and gets bonked at the win
    const bp = S.win ? 0.62 : p < 0.75 ? -1 : Math.min(0.6, (p - 0.75) / 0.25 * 0.6), boss = el.querySelector(".dfboss");
    if (bp >= 0) { const pt = defAt(bp); boss.style.left = pt[0] + "%"; boss.style.top = pt[1] + "%"; boss.style.zIndex = Math.round(pt[1]) + 1; } el.classList.toggle("boss", bp >= 0);
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), built + " of " + NT + " towers");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    set(el.querySelector(".dfnext"), S.win ? "\u{1F451} Slime king bonked!" : S.over ? "" : p >= 0.75 ? "\u{1F451} THE SLIME KING IS COMING!" : built < NT ? "Next tower: " + Math.max(1, Math.ceil((built + 1) / NT * 0.9 * S.target - S.total)) + " XP" : "All towers up!");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : p >= 0.75 ? "\u{1F451} The SLIME KING is marching! Earn XP to bonk him!" : "\u{1F94A} Every XP builds a bonk tower! <b>" + S.L.filter(r => r.e > 0).length + "</b> defenders at the castle");
    set(end, S.win ? "<b>\u{1F3F0} The castle is safe!</b><small>Every tower is up and the slime king got BONKED! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F7E2} The slimes slimed the castle…</b><small>We built " + built + " of " + NT + " towers. We’ll bonk them next Monday!</small>" : "");
  } else if (k === "storm") {
    const p = Math.min(1, S.total / S.target), NP = STORM_PIECES.length, built = Math.min(NP, Math.floor(p * NP + 1e-9));
    // the storm closes in with time and every XP pushes it back out (0 = far out at the edges, 1 = over the whole field)
    const drops = [0.25, 0.5, 0.75].filter(x => p >= x).length, close = S.win ? 0 : Math.max(0, Math.min(1, 0.05 + S.frac * 1.05 - p * 0.8 - drops * 0.06)), box = el.querySelector(".mgstorm");
    box.style.setProperty("--c", close.toFixed(3));
    el.querySelectorAll(".stpc").forEach(e => { const on = Number(e.dataset.n) < built; if (on && !e.classList.contains("on")) { e.classList.add("pop"); setTimeout(() => e.classList.remove("pop"), 1300); } e.classList.toggle("on", on); });
    // 🪂 a supply drop lands at 25 / 50 / 75%: it bursts open, blasts the storm back (each landed drop keeps it pushed back), with a big pop-up
    const DROP_SAY = ["\u{1F4A8} STORM BLASTER!", "\u{1F6E1}\uFE0F SHIELD BUBBLE!", "\u26A1 MEGA BLAST!"];
    el.querySelectorAll(".stdrop").forEach(e => { const j = Number(e.dataset.n), on = p >= (j + 1) / 4;
      if (on && !e.classList.contains("on") && !S.wait) { e.classList.add("fall"); setTimeout(() => {
          e.classList.remove("fall"); const bm = el.querySelector(".stboom"), pw = el.querySelector(".stpow");
          bm.style.left = e.style.left; bm.style.top = "52%"; bm.classList.remove("go"); void bm.offsetWidth; bm.classList.add("go");
          pw.innerHTML = DROP_SAY[j] + "<small>Supply drop! The storm got pushed back!</small>"; pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go");
          box.classList.add("blast"); clearTimeout(box._bl); box._bl = setTimeout(() => box.classList.remove("blast"), 2600); }, 2500); }
      e.classList.toggle("on", on); });
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), built + " of " + NP + " built");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over); el.classList.toggle("danger", close > 0.6 && !S.win && !S.over);
    const nd = [0.25, 0.5, 0.75].find(x => p < x);
    set(el.querySelector(".stnext"), S.win ? "\u{1F3C6} VICTORY!" : S.over ? "" : nd ? "\u{1FA82} Supply drop at " + Math.round(nd * 100) + "%" : "\u{1F4AA} Almost there!");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : close > 0.6 ? "\u26A1 The storm is CLOSING IN! Build build BUILD!" : "\u{1FA9C} Every XP builds the fort! <b>" + S.L.filter(r => r.e > 0).length + "</b> builders on the island");
    set(end, S.win ? "<b>\u{1F3C6} CLASS VICTORY!</b><small>The fort held and the storm broke! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F32A}\uFE0F The storm got us this time…</b><small>We built " + built + " of " + NP + ". We’ll hold it next Monday!</small>" : "");
  } else if (k === "ninja") {
    const seg = S.target / 5, n = Math.min(5, Math.floor(S.total / seg + 1e-9)), p = Math.min(1, S.total / S.target), box = el.querySelector(".mgninja"), duck = el.querySelector(".njduck");
    if (box._n == null) box._n = n;
    // a skill just filled: the duck shows it off (stealth poof, speed dash, clones, balance wobble, star toss) + a pop-up
    if (n > box._n && !S.wait) { const sk = NINJA_SKILLS[n - 1], pw = el.querySelector(".njpow");
      duck.classList.remove("act-stealth", "act-speed", "act-clones", "act-balance", "act-star"); void duck.offsetWidth; duck.classList.add("act-" + sk.k);
      if (sk.k === "star") { const st = el.querySelector(".njstar"); st.classList.remove("go"); void st.offsetWidth; st.classList.add("go"); }
      clearTimeout(duck._t); duck._t = setTimeout(() => duck.classList.remove("act-" + sk.k), 2800);
      pw.innerHTML = "\u{1F94B} " + sk.n.toUpperCase() + " MASTERED!<small>" + (n < 5 ? "Next skill: " + NINJA_SKILLS[n].n : "All 5 skills!") + "</small>"; pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go"); }
    box._n = n; box.classList.toggle("clones", n >= 3);
    el.querySelectorAll(".njic").forEach(e => { const j = Number(e.dataset.n); e.classList.toggle("done", j < n); e.classList.toggle("now", j === n && !S.win && !S.over); });
    const cur = NINJA_SKILLS[Math.min(4, n)];
    set(el.querySelector(".njsk"), S.win ? "Training complete" : "Skill " + Math.min(5, n + 1) + " of 5"); set(el.querySelector(".njsn"), S.win ? "GRADUATED!" : esc(cur.n));
    el.querySelector(".njbar i").style.width = pct(S.win ? 1 : (S.total - n * seg) / seg);
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), n + " of 5 skills");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : "\u{1F4DC} Training: <b>" + esc(cur.n) + "</b> · " + Math.max(1, Math.ceil((n + 1) * seg - S.total)) + " XP to master it");
    set(end, S.win ? "<b>\u{1F977} We graduated from Ninja Academy!</b><small>All 5 skills mastered! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F4DC} Training continues…</b><small>We mastered " + n + " of 5 skills. We’ll graduate next Monday!</small>" : "");
  } else if (k === "build") {
    const p = Math.min(1, S.total / S.target), stage = S.win ? 2 : Math.min(2, Math.floor(p * 3 + 1e-9)), sp = S.win ? 1 : Math.min(1, p * 3 - stage), box = el.querySelector(".mgbuild");
    const fort = el.querySelector(".bffort"), STG = ["\u{1FAB5} Wood fort", "\u{1FAA8} Stone fort", "\u{1F6E1}️ Metal fort"];
    if (box._s == null) box._s = stage;
    if (stage > box._s && !S.wait) { fort.classList.remove("up"); void fort.offsetWidth; fort.classList.add("up"); }
    box._s = stage; fort.dataset.s = stage; fort.style.setProperty("--g", (0.72 + 0.28 * sp).toFixed(3));
    // the robot stomps closer as time goes by (it stops at the fort's front door)
    const bx = S.win ? 28 : Math.min(38, 8 + S.frac * 30); box.style.setProperty("--bx", bx.toFixed(2) + "%");
    // 🤖 BONK at 1/4, 1/2 and 3/4 of the time: on pace (XP ≥ 90% of the time gone) = BLOCKED!, behind = OUCH!
    const bonks = [0.25, 0.5, 0.75].filter(x => S.frac >= x).length; if (box._b == null) box._b = bonks;
    if (bonks > box._b && !S.wait && !S.win && !S.over) { const ok = p >= S.frac * 0.9, pw = el.querySelector(".bfpow"), bm = el.querySelector(".bfboom");
      box.classList.remove("bonk"); void box.offsetWidth; box.classList.add("bonk"); clearTimeout(box._bt); box._bt = setTimeout(() => box.classList.remove("bonk"), 1500);
      setTimeout(() => { bm.classList.remove("go"); void bm.offsetWidth; bm.classList.add("go"); fort.classList.remove("ow"); void fort.offsetWidth; fort.classList.add("ow");
        pw.innerHTML = (ok ? "\u{1F6E1}️ BLOCKED!<small>The fort held! Keep building!</small>" : "\u{1F4A5} OUCH!<small>The robot is winning. Build faster!</small>"); pw.classList.toggle("bad", !ok); pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go"); }, 650); }
    box._b = bonks;
    // 🪵 new XP: building pieces drop onto the fort
    if (S.total > last.total && !S.wait && !S.win) { const bits = el.querySelector(".bfbits"), ic = ["\u{1FAB5}", "\u{1F9F1}", "\u{1F529}"][stage];
      for (let j = 0; j < Math.min(4, Math.ceil((S.total - last.total) / 8)); j++) { const b = document.createElement("i"); b.textContent = ic; b.style.left = (18 + Math.random() * 64) + "%"; b.style.animationDelay = (j * 0.16) + "s"; bits.appendChild(b); setTimeout(() => b.remove(), 1700); } }
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), Math.round(p * 100) + "% built");
    set(el.querySelector(".bfst"), STG[stage]);
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over); el.classList.toggle("close", !S.win && !S.over && S.frac > 0.8);
    const need = Math.max(1, Math.ceil((stage + 1) / 3 * S.target - S.total));
    set(el.querySelector(".bfnext"), S.win ? "\u{1F3C6} The fort held!" : S.over ? "" : (stage < 2 ? (stage ? "Metal fort" : "Stone fort") + " in " : "Shield dome in ") + need + " XP · \u{1F916} bonk " + Math.min(3, bonks + 1) + " of 3");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : S.frac > 0.8 ? "\u{1F916} The robot is almost here! BUILD BUILD BUILD!" : "\u{1F528} Every XP builds the fort! <b>" + S.L.filter(r => r.e > 0).length + "</b> builders at work");
    set(end, S.win ? "<b>\u{1F6E1}️ The fort held!</b><small>The robot bounced right off our metal fort! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F916} The robot knocked it down…</b><small>We built " + Math.round(p * 100) + "% of the fort. We’ll build it stronger next Monday!</small>" : "");
  } else if (k === "pinata") {
    const p = Math.min(1, S.total / S.target), box = el.querySelector(".mgpin"), lv = [0.25, 0.5, 0.75].filter(x => p >= x).length;
    box.style.setProperty("--p", p.toFixed(3)); if (box._l == null) box._l = lv;
    // 🪅 new XP = a WHACK: the piñata jolts, a "+12" pops and a little candy falls
    if (S.total > last.total && !S.wait && !S.win) { const w = el.querySelector(".pnwrap"), h = el.querySelector(".pnhits"), n = S.total - last.total;
      w.classList.remove("hit"); void w.offsetWidth; w.classList.add("hit");
      const b = document.createElement("b"); b.className = "pnplus"; b.textContent = "WHACK! +" + n; b.style.left = (20 + Math.random() * 50) + "%"; h.appendChild(b); setTimeout(() => b.remove(), 1500);
      for (let j = 0; j < Math.min(3, Math.ceil(n / 10)); j++) { const c = document.createElement("i"); c.className = "pncandy"; c.textContent = ["\u{1F36C}", "\u{1F36D}", "⭐", "\u{1F36B}"][Math.floor(Math.random() * 4)];
        c.style.left = (30 + Math.random() * 40) + "%"; c.style.animationDelay = (j * 0.15) + "s"; h.appendChild(c); setTimeout(() => c.remove(), 1800); } }
    // 🎁 a loot level: the prize drops out and lands on the stage floor + a pop-up
    if (lv > box._l && !S.wait) { const L = PIN_LOOT[lv - 1], pw = el.querySelector(".pnpow"); pw.innerHTML = L.ic + " LOOT DROP!<small>" + esc(L.n) + "</small>"; const sw = el.querySelector(".pnsw"); sw.classList.remove("gift"); void sw.offsetWidth; sw.classList.add("gift"); setTimeout(() => sw.classList.remove("gift"), 1300); pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go"); }
    box._l = lv;
    [1, 2, 3].forEach(n => box.classList.toggle("l" + n, lv >= n));
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), Math.round(p * 100) + "% full");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    const nl = [0.25, 0.5, 0.75].find(x => p < x);
    set(el.querySelector(".pnnext"), S.win ? "\u{1F389} BURST!" : S.over ? "" : nl ? "Next loot drop in " + Math.max(1, Math.ceil(nl * S.target - S.total)) + " XP" : "\u{1F4A5} Burst it in " + Math.max(1, Math.ceil(S.target - S.total)) + " XP!");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : p >= 0.75 ? "\u{1FA85} It’s almost full! A little more XP to BURST it!" : "\u{1FA85} Every XP is a whack! <b>" + S.L.filter(r => r.e > 0).length + "</b> party guests swinging");
    set(end, S.win ? "<b>\u{1F389} The piñata BURST! Dance party!</b><small>Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1FA85} The piñata held on…</b><small>We filled it " + Math.round(p * 100) + "%. We’ll burst it next Monday!</small>" : "");
  } else if (k === "voyage") {
    const p = Math.min(1, S.total / S.target), t = S.win ? VOY_END : VOY_T(p), box = el.querySelector(".mgvoy"), pt = voyAt(t), ship = el.querySelector(".vyship");
    ship.style.left = pt[0].toFixed(2) + "%"; ship.style.top = pt[1].toFixed(2) + "%"; ship.style.setProperty("--a", (pt[2] * 180 / Math.PI * 0.6).toFixed(1) + "deg");
    const passed = VOY_MON.filter(x => t >= x).length; if (box._m == null) box._m = passed;
    el.querySelectorAll(".vymon").forEach(e => { const j = Number(e.dataset.n), gone = t >= VOY_MON[j], near = !gone && j === passed && !S.win && !S.over;
      if (gone && !e.classList.contains("gone") && box._m <= j && !S.wait) { e.classList.add("dive"); setTimeout(() => e.classList.remove("dive"), 1600);
        const pw = el.querySelector(".vypow"); pw.innerHTML = "\u{1F30A} SEA MONSTER " + (j + 1) + " SPLASHED!<small>Full sails ahead!</small>"; pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go"); }
      e.classList.toggle("gone", gone); e.classList.toggle("near", near); });
    box._m = passed;
    if (S.total > last.total && !S.wait && !S.win) { ship.classList.remove("puff"); void ship.offsetWidth; ship.classList.add("puff"); }
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), Math.round(p * 100) + "% of the way");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    const isl = VOY_ISL.filter(x => t >= x).length, nm = VOY_MON[passed];
    set(el.querySelector(".vynext"), S.win ? "\u{1F451} TREASURE!" : S.over ? "" : nm != null ? "\u{1F419} Sea monster " + (passed + 1) + " in " + Math.max(1, Math.ceil(((nm - 0.04) / (VOY_END - 0.04)) * S.target - S.total)) + " XP" : "\u{1F3DD}️ Treasure island in " + Math.max(1, Math.ceil(S.target - S.total)) + " XP");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : nm != null && t > nm - 0.06 ? "\u{1F419} A SEA MONSTER is in the way! Fill the sails to get past!" : "⛵ Every XP fills the sails! <b>" + S.L.filter(r => r.e > 0).length + "</b> ducks on deck · " + isl + " island" + (isl === 1 ? "" : "s") + " passed");
    set(end, S.win ? "<b>\u{1F451} We found the TREASURE!</b><small>The crew made it past every sea monster! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F30A} The tide turned…</b><small>We sailed " + Math.round(p * 100) + "% of the way. We’ll find the treasure next Monday!</small>" : "");
  } else if (k === "hero") {
    const H = S.hero || { parts: [0, 0, 0], need: S.target / 3 }, box = el.querySelector(".mghero"), done = H.parts.map(v => v >= H.need);
    if (box._d == null) box._d = done.slice();
    HERO_TESTS.forEach((T, j) => { const f = Math.min(1, H.parts[j] / H.need), card = el.querySelector('.hat[data-k="' + T.k + '"]'), st = el.querySelector(".hast." + T.k);
      card.querySelector(".mghp span").style.width = pct(f); set(card.querySelector(".mghp em"), done[j] ? "✅ PASSED!" : Math.round(H.parts[j]) + " / " + Math.round(H.need) + " XP");
      card.classList.toggle("done", done[j]); st.classList.toggle("done", done[j]); st.style.setProperty("--f", f.toFixed(3));
      // 🦸 Dec 16 (Ms. Ariana): no creeping. Each quarter of the bar (a third for the 3 hoops) = the hero does a cool move, then steps forward
      const NS = T.k === "fly" ? 3 : 4, sN = Math.min(NS, Math.floor(f * NS + 1e-9)); if (!box._st) box._st = {}; if (box._st[T.k] == null) box._st[T.k] = sN;
      if (sN > box._st[T.k] && !S.wait) { st.classList.remove("move"); void st.offsetWidth; st.classList.add("move"); clearTimeout(st._mv); st._mv = setTimeout(() => { st.classList.remove("move"); st.style.setProperty("--s", (sN / NS).toFixed(3)); }, 1100); }
      else if (!st.classList.contains("move")) st.style.setProperty("--s", (sN / NS).toFixed(3));
      box._st[T.k] = sN;
      if (done[j] && !box._d[j] && !S.wait) { st.classList.remove("pass"); void st.offsetWidth; st.classList.add("pass"); setTimeout(() => st.classList.remove("pass"), 1800);
        const pw = el.querySelector(".hapow"); pw.innerHTML = T.ic + " " + T.n.toUpperCase() + " TEST PASSED!<small>" + (done.every(Boolean) ? "That’s all three!" : "Keep going, heroes!") + "</small>"; pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go"); } });

    box._d = done.slice(); box._hp = H.parts.slice();
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    const left = HERO_TESTS.filter((T, j) => !done[j]);
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : left.length === 1 ? left[0].ic + " Just the " + left[0].n.toUpperCase() + " test left! Earn " + left[0].subj + " XP!" : "\u{1F9B8} Every XP trains a hero! Math = strength, Reading = speed, Language = flight");
    set(end, S.win ? "<b>\u{1F9B8} We graduated from Hero Academy!</b><small>Strength, speed and flight: all three tests passed! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F4CB} Exam over…</b><small>We passed " + done.filter(Boolean).length + " of 3 tests. We’ll graduate next Monday!</small>" : "");
  } else if (k === "spy") {
    const p = Math.min(1, S.total / S.target), stage = S.win ? 3 : Math.min(3, Math.floor(p * 3 + 1e-9)), sp = S.win ? 1 : Math.min(1, p * 3 - stage), box = el.querySelector(".mgspy");
    if (box._s == null) box._s = stage;
    const SAY = ["\u{1F6A8} LASERS OFF!<small>The hallway is clear. Sneak forward!</small>", "\u{1F513} SAFE CRACKED!<small>Now tiptoe past the guard dog…</small>", ""];
    const duck = el.querySelector(".spduck"), go = q => { const P = SPY_POS[q]; duck.style.left = P[0] + "%"; duck.style.top = P[1] + "%"; duck.style.width = P[2] + "%"; };
    if (stage > box._s && !S.wait) { const pw = el.querySelector(".sppow"); if (SAY[stage - 1]) { pw.innerHTML = SAY[stage - 1]; pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go"); }
      duck.classList.remove("sneak"); void duck.offsetWidth; duck.classList.add("sneak"); clearTimeout(duck._t); const to = stage; duck._t = setTimeout(() => go(to), 700); }
    else if (!duck._t || box._s === stage) go(stage);
    box._s = stage; box.dataset.s = stage; box.style.setProperty("--sp", sp.toFixed(3));
    el.querySelector(".spst.lasers").style.setProperty("--o", stage >= 1 ? 0 : (1 - 0.55 * sp).toFixed(3));
    el.querySelector(".spst.safe").style.setProperty("--r", ((stage >= 1 ? (stage >= 2 ? 1 : sp) : 0) * 1080).toFixed(0) + "deg");
    if (S.total > last.total && !S.wait && !S.win) { const t = el.querySelector(stage === 0 ? ".spst.lasers" : stage === 1 ? ".spst.safe" : ".spst.dog"); t.classList.remove("hit"); void t.offsetWidth; t.classList.add("hit"); }
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), stage + " of 3 done");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    const need = Math.max(1, Math.ceil((stage + 1) / 3 * S.target - S.total));
    set(el.querySelector(".spnext"), S.win ? "\u{1F4C1} Mission complete!" : S.over ? "" : ["\u{1F6A8} Lasers off in ", "\u{1F510} Safe cracked in ", "\u{1F4C1} File grabbed in "][stage] + need + " XP");
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : ["\u{1F6A8} Every XP shuts down a laser! <b>" + S.L.filter(r => r.e > 0).length + "</b> agents on the mission", "\u{1F510} Every XP turns the safe dial! Keep going, agents!", "\u{1F92B} Shhh… tiptoe past the guard dog! Every XP is one more quiet step"][stage]);
    const sec = SPY_SECRETS[hashD(S.G.d) % SPY_SECRETS.length];
    set(end, S.win ? "<b>\u{1F4C1} MISSION COMPLETE!</b><small>The secret file says: " + esc(sec) + "</small><small>Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F6A8} The mission was called off…</b><small>We got " + stage + " of 3 steps done. We’ll grab the file next Monday!</small>" : "");
  } else if (k === "squish") {
    const seg = S.target / 10, n = Math.min(10, Math.floor(S.total / seg + 1e-9)), p = Math.min(1, S.total / S.target), box = el.querySelector(".mgsq"), Q = sqPick(S.G.d), gold = Math.min(10, S.L.filter(r => r.hit).length);
    if (box._n == null) box._n = n;
    const f = n >= 10 ? 1 : (S.total - n * seg) / seg, bw = el.querySelector(".sqboxw");
    bw.classList.toggle("w1", f >= 0.4 && n < 10); bw.classList.toggle("w2", f >= 0.75 && n < 10); bw.classList.toggle("gold", n < 10 && n < gold); { const g = n < gold, c = el.querySelector(".sqbx.c"), o = el.querySelector(".sqbx.o"), want = g ? "assets/squishy/box-gold.webp" : "assets/incentive/sl-box.webp", wo = g ? "assets/squishy/box-open.webp" : "assets/incentive/sl-box-open.webp"; if (c && !c.src.endsWith(want)) c.src = want; if (o && !o.src.endsWith(wo)) o.src = wo; }   // 💗 Dec 16: pink boxes (gold when golden) bw.classList.toggle("gone", n >= 10);
    el.querySelectorAll(".sqon").forEach(e => { const j = Number(e.dataset.n); e.classList.toggle("on", j < n && !(box._n <= j && !S.wait)); e.classList.toggle("gold", j < gold); });
    if (n > box._n && !S.wait) { const j = n - 1, q = Q[j], pop = el.querySelector(".sqpop"), pw = el.querySelector(".sqpow"), g = j < gold;
      pop.src = SQI(q); pop.classList.toggle("gold", g); bw.classList.remove("open"); void bw.offsetWidth; bw.classList.add("open");
      pw.innerHTML = (g ? "\u2728 GOLDEN BOX! " : "\u{1F381} ") + "It\u2019s a " + esc(SQ_NAMES[q]) + "!<small>" + (j < 9 ? (9 - j) + " more box" + (j === 8 ? "" : "es") + " to open" : "That was the last box!") + "</small>"; pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go");
      setTimeout(() => { bw.classList.remove("open"); const t = el.querySelector('.sqon[data-n="' + j + '"]'); if (t) { t.classList.add("on", "land"); setTimeout(() => t.classList.remove("land"), 1200); } }, 2300); }
    box._n = n;
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), n + " of 10 boxes");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    set(el.querySelector(".sqnext"), S.win ? "\u{1F451} The Secret Golden Squishy!" : S.over ? "" : "Next box in " + Math.max(1, Math.ceil((n + 1) * seg - S.total)) + " XP" + (gold > n ? " \u00b7 \u2728 it\u2019s GOLDEN!" : ""));
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : n >= 8 ? "\u{1F451} Almost there! The Secret Golden Squishy is waiting!" : "\u{1F381} Every XP unboxes! <b>" + S.L.filter(r => r.e > 0).length + "</b> unboxers in the shop" + (gold ? " \u00b7 \u2728 " + gold + " golden box" + (gold === 1 ? "" : "es") : ""));
    set(end, S.win ? "<b>\u{1F451} The Secret Golden Squishy!</b><small>All 10 boxes unboxed and the shelf is FULL! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>\u{1F4E6} Some boxes are still closed…</b><small>We unboxed " + n + " of 10. We\u2019ll open the rest next Monday!</small>" : "");
  } else if (k === "moon") {
    const seg = S.target / 5, n = Math.min(5, Math.floor(S.total / seg + 1e-9)), p = Math.min(1, S.total / S.target), box = el.querySelector(".mgmoon");
    if (box._n == null) box._n = n;
    el.querySelectorAll(".mnc").forEach(e => { const j = Number(e.dataset.n), f = j < n ? 1 : j === n ? (S.total - j * seg) / seg : 0; e.style.setProperty("--f", Math.max(0, Math.min(1, f)).toFixed(3)); e.classList.toggle("full", j < n); e.classList.toggle("now", j === n && !S.win && !S.over); });
    el.querySelectorAll(".mng").forEach(e => { const j = Number(e.dataset.n), on = j < n;
      if (on && !e.classList.contains("on") && box._n <= j && !S.wait) { e.classList.add("tf"); setTimeout(() => e.classList.remove("tf"), 2400);
        const pw = el.querySelector(".mnpow"); pw.innerHTML = "✨ " + MOON_G[j].n.toUpperCase() + " TRANSFORMS!<small>" + (j < 4 ? (4 - j) + " more guardian" + (j === 3 ? "" : "s") + " to go!" : "All 5 Moon Guardians are here!") + "</small>"; pw.style.setProperty("--c", MOON_G[j].c); pw.classList.remove("go"); void pw.offsetWidth; pw.classList.add("go"); }
      e.classList.toggle("on", on); });
    box._n = n; box.style.setProperty("--n", n);
    el.querySelector(".mghp span").style.width = pct(p); set(el.querySelector(".mghp em"), n + " of 5 guardians");
    el.classList.toggle("won", S.win); el.classList.toggle("lost", !S.win && S.over);
    set(msg, S.win || S.over ? "" : S.wait ? esc(I.how) : n === 4 ? "\u{1F31F} One more crystal! Charge it to transform the Gold Owl!" : "\u{1F319} Every XP charges a moon crystal! <b>" + S.L.filter(r => r.e > 0).length + "</b> helpers on the rooftop");
    set(end, S.win ? "<b>\u{1F319} The moon is shining again!</b><small>All 5 Moon Guardians blasted the grumpy cloud away! Everyone who hits 120 XP + closes their rings today gets 2 bonus eggs!</small>"
      : S.over ? "<b>☁️ The cloud is still grumpy…</b><small>We transformed " + n + " of 5 guardians. We’ll clear the sky next Monday!</small>" : "");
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
