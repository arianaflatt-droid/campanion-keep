/* ---------- 🧪 Solo Potion Brewing (Haunt-O-Ween) and 🍽️ Solo Feast Cooking (Gobble-Palooza), in place of the boss battle ----------
   Feast Cooking works the same way: Corn (Math), Potatoes (Reading), Bread (Language) + 2 Pie Spice (Goal Subject) = 1 dish, +20 corn each, dishes fill the student's own Feast Table.
   Saved as soloFeast = { days, extra, got } (soloBrew for potions); the 15-dish Cornucopia egg is soloFeastLeg. Switch: cls.feastSolo (potions: cls.brewSolo).
   Ms. Ariana turns it on in Events (cls.brewSolo = true). The Haunt-O-Ween tab then shows each student's own cauldron
   instead of the boss. Ingredients come from that day's subject XP (every 25 XP = 1; Math = Eyeballs, Reading = Bat Wings,
   Language = Spider Legs; cls.subSwap swaps a student's subject; 🎃 Pumpkin Seeds = the student's Goal Subject from their doors), plus Free Ingredients from the wheel.
   One recipe for the whole class each day (about 1 potion a day), unlimited potions. Leftovers don't combine across days, but a day's unbrewed potions wait CARRY_DAYS (7) days (Nov 1).
   Each potion: +20 candy and a potion glow for the day. Shelf rewards at 3 / 6 / 10 / 15 potions.
   Saved on the student (student-writable): soloBrew = { days: { date: potions }, fx: { date: effect }, extra: { date: { e|b|s: n } }, got: { "3": true, ... } }
   Shelf rewards use fields the student page may write: doorEggs, candyBonus, doorXP, legendaryPulls, soloBrewLeg (counted by brewLegLeft). */
import { esc, isHaunt, isGobble, isJingle, isFrost, isHeart, isLucky, isSpring, boostMult } from "./game.js?v=20261218a";
import { azToday } from "./collect.js?v=20261218a";
import { TEAM_EVENTS, ingOf, subFor, SUB_NAMES, PER_XP, EFFECTS, effect, cauldronHTML, soloTableHTML, soloHouseHTML, soloBoxHTML, soloTrapHTML, giantEggHTML, DISHES } from "./teams.js?v=20261218a";
import { SUBJECT_KEYS, addDays } from "./doors.js?v=20261218a";

export const BREW = TEAM_EVENTS.potion;
const FEAST_ING = { key: "solofeast", ing: [
  { k: "e", sub: "m", name: "Corn", icon: "\u{1F33D}", subject: "Math" },
  { k: "b", sub: "r", name: "Potatoes", icon: "\u{1F954}", subject: "Reading" },
  { k: "s", sub: "l", name: "Bread", icon: "\u{1F35E}", subject: "Language" }] };
// The 4th ingredient comes from each student's own Goal Subject (the one their Daily Doors use, set in the Students tab).
export const GOAL_ING = { k: "g", name: "Pumpkin Seeds", icon: "\u{1F383}", goal: true };
export const SEED_XP = 22.5;   // Goal Subject XP per Pumpkin Seed / Pie Spice: 2 = 45 XP, so one potion or dish = 25 + 25 + 25 + 45 = 120 XP
export const goalKey = st => SUBJECT_KEYS[String((st && st.goalSubject) || "").trim().toLowerCase()] || null;
export const POTION_CANDY = 20;
// One config per season: potions (Haunt-O-Ween) and feast dishes (Gobble-Palooza).
const HAUNT = { key: "haunt", E: BREW, goal: GOAL_ING, field: "soloBrew", legField: "soloBrewLeg", sw: "brewSolo", fx: true,
  icon: "\u{1F9EA}", title: "Your Potion Cauldron", one: "potion", many: "potions", One: "Potion", verb: "Brew", done: "brewed", cur: "candy", where: "cauldron", bossName: "Ghost-olotl",
  hide: ["attack", "brew", "witchhat"], badge: "Master Brewer", legLabel: "a Brewraith egg", shelfTitle: "Your potion shelf", shelfIcon: "\u{1F9EA}",
  shelf: [
    { n: 3, icon: "\u{1F95A}", label: "an egg" },
    { n: 6, icon: "\u{1F36C}", label: "100 candy + 50 Sparks" },
    { n: 10, icon: "\u{1F3C5}", label: "Master Brewer badge + a Legendary egg" },
    { n: 15, icon: "\u{1F9EA}", label: "a Brewraith egg" }] };
const GOBBLE = { key: "gobble", E: FEAST_ING, goal: { k: "g", name: "Pie Spice", icon: "\u{1F967}", goal: true }, field: "soloFeast", legField: "soloFeastLeg", sw: "feastSolo", fx: false,
  icon: "\u{1F37D}\uFE0F", title: "Your Feast Kitchen", one: "dish", many: "dishes", One: "Dish", verb: "Cook", done: "cooked", cur: "corn", where: "kitchen", bossName: "Turducken",
  hide: ["attack", "pie", "pilgrimhat"], badge: "Feast Master", legLabel: "a Cornucopia egg", shelfTitle: "Your Feast Table", shelfIcon: "\u{1F37D}\uFE0F",
  shelf: [
    { n: 3, icon: "\u{1F95A}", label: "an egg" },
    { n: 6, icon: "\u{1F33D}", label: "100 corn + 50 Sparks" },
    { n: 10, icon: "\u{1F3C5}", label: "Feast Master badge + a Legendary egg" },
    { n: 15, icon: "\u{1F983}", label: "a Cornucopia egg" }] };
export const soloCfg = cls => isSpring(cls) ? SPRING : isLucky(cls) ? LUCKY : isGobble(cls) ? GOBBLE : isJingle(cls) ? JINGLE : isFrost(cls) ? FROST : isHeart(cls) ? HEART : HAUNT;
const JINGLE_ING = { key: "sologinger", ing: [
  { k: "e", sub: "m", name: "Gingerbread", icon: "\u{1F36A}", subject: "Math" },
  { k: "b", sub: "r", name: "Icing", icon: "\u{1F366}", subject: "Reading" },
  { k: "s", sub: "l", name: "Gumdrops", icon: "\u{1F36C}", subject: "Language" }] };
const JINGLE = { key: "jingle", E: JINGLE_ING, goal: { k: "g", name: "Sprinkles", icon: "\u2728", goal: true }, field: "soloGinger", legField: "soloGingerLeg", sw: "gingerSolo", fx: false,
  icon: "\u{1F36A}", title: "Your Gingerbread House", one: "batch", many: "batches", One: "Batch", verb: "Bake", done: "baked", cur: "presents", where: "kitchen", bossName: "Grinch-a-Duck",
  hide: ["attack", "cocoa", "antlers"], badge: "Master Baker", legLabel: "a Gingermischief egg", shelfTitle: "Your gingerbread bakes", shelfIcon: "\u{1F36A}", name: "Gingerbread Baking", tabName: "Jingle Jam", cls: "ginger",
  shelf: [
    { n: 3, icon: "\u{1F95A}", label: "an egg" },
    { n: 6, icon: "\u{1F381}", label: "100 presents + 50 Sparks" },
    { n: 10, icon: "\u{1F3C5}", label: "Master Baker badge + a Legendary egg" },
    { n: 15, icon: "\u{1F36A}", label: "a Gingermischief egg" }] };
const FROST_ING = { key: "solosnow", ing: [
  { k: "e", sub: "m", name: "Snow", icon: "\u2744\uFE0F", subject: "Math" },
  { k: "b", sub: "r", name: "Mittens", icon: "\u{1F9E4}", subject: "Reading" },
  { k: "s", sub: "l", name: "Buckets", icon: "\u{1FAA3}", subject: "Language" }] };
const FROST = { key: "frost", E: FROST_ING, goal: { k: "g", name: "Carrots", icon: "\u{1F955}", goal: true }, field: "soloSnow", legField: "soloSnowLeg", sw: "snowSolo", fx: false,
  icon: "\u26C4", title: "Your Snowman", one: "step", many: "steps", One: "Step", verb: "Build", done: "built", cur: "snowflakes", where: "snowman", bossName: "Abominable Snowlotl",
  hide: ["snowball", "cocoa", "earmuffs"], badge: "Snow Sculptor", legLabel: "a Snowmorrow egg", shelfTitle: "Your snowman steps", shelfIcon: "\u26C4", name: "Snowman Building", tabName: "Frostbite Festival", cls: "snowman", ingFor: "snowman", art: "snowman",
  shelf: [
    { n: 3, icon: "\u{1F95A}", label: "an egg" },
    { n: 6, icon: "\u2744\uFE0F", label: "100 snowflakes + 50 Sparks" },
    { n: 10, icon: "\u{1F3C5}", label: "Snow Sculptor badge + a Legendary egg" },
    { n: 15, icon: "\u2603\uFE0F", label: "a Snowmorrow egg" }] };
const HEART_ING = { key: "solobox", ing: [
  { k: "e", sub: "m", name: "Chocolate", icon: "\u{1F36B}", subject: "Math" },
  { k: "b", sub: "r", name: "Strawberries", icon: "\u{1F353}", subject: "Reading" },
  { k: "s", sub: "l", name: "Cream", icon: "\u{1F95B}", subject: "Language" }] };
const HEART = { key: "heart", E: HEART_ING, goal: { k: "g", name: "Pink Frosting", icon: "\u{1F496}", goal: true }, field: "soloBox", legField: "soloBoxLeg", sw: "boxSolo", fx: false,
  icon: "\u{1F36B}", title: "Your Candy Box", one: "chocolate", many: "chocolates", One: "Chocolate", verb: "Make", done: "made", cur: "hearts", where: "candy box", bossName: "Heartbreaker-otl",
  hide: ["attack", "strawberry", "cupidcrown"], badge: "Master Chocolatier", legLabel: "a Candivora egg", shelfTitle: "Your chocolates", shelfIcon: "\u{1F36B}", name: "Chocolate Making", tabName: "Sweetheart Showdown", cls: "candybox", ingFor: "chocolate", art: "box",
  shelf: [
    { n: 3, icon: "\u{1F95A}", label: "an egg" },
    { n: 6, icon: "\u{1F496}", label: "100 hearts + 50 Sparks" },
    { n: 10, icon: "\u{1F3C5}", label: "Master Chocolatier badge + a Legendary egg" },
    { n: 15, icon: "\u{1F36B}", label: "a Candivora egg" }] };
// 🍀 Solo Trap Building (Lucky Leprechaun Hunt): each 120 XP builds the next piece of the student's own leprechaun trap.
const LUCKY_ING = { key: "solotrap", ing: [
  { k: "e", sub: "m", name: "Wood", icon: "\u{1FAB5}", subject: "Math" },
  { k: "b", sub: "r", name: "Rainbows", icon: "\u{1F308}", subject: "Reading" },
  { k: "s", sub: "l", name: "Gold Coins", icon: "\u{1FA99}", subject: "Language" }] };
const LUCKY = { key: "lucky", E: LUCKY_ING, goal: { k: "g", name: "Shamrocks", icon: "\u2618\uFE0F", goal: true }, field: "soloTrap", legField: "soloTrapLeg", sw: "trapSolo", fx: false,
  icon: "\u{1FAA4}", title: "Your Leprechaun Trap", one: "trap piece", many: "trap pieces", One: "Trap piece", verb: "Build", done: "built", cur: "coins", where: "trap", bossName: "Lepre-quack",
  hide: ["attack", "charms", "luckyhat"], badge: "Master Trapper", legLabel: "a Prismalotl egg", shelfTitle: "Your trap pieces", shelfIcon: "\u{1FAA4}", name: "Trap Building", tabName: "Lucky Leprechaun Hunt", cls: "trap", ingFor: "trap piece", art: "trap",
  shelf: [
    { n: 3, icon: "\u{1F95A}", label: "an egg" },
    { n: 6, icon: "\u{1FA99}", label: "100 coins + 50 Sparks" },
    { n: 10, icon: "\u{1F3C5}", label: "Master Trapper badge + a Legendary egg" },
    { n: 15, icon: "\u{1F308}", label: "a Prismalotl egg" }] };
// 🥚 Solo Giant Egg (Hoppalotl's Egg Hunt): each 120 XP paints the next layer of the student's own Giant Egg.
// Each of the 10 layers: +30 painted eggs, +50 Sparks and an egg (per). The 10th finishes it: Master Egg Artist badge + a Faberwing egg (legAt).
const SPRING_ING = { key: "soloegg", ing: [
  { k: "e", sub: "m", name: "Paint", icon: "\u{1F3A8}", subject: "Math" },
  { k: "b", sub: "r", name: "Brushes", icon: "\u{1F58C}\uFE0F", subject: "Reading" },
  { k: "s", sub: "l", name: "Ribbons", icon: "\u{1F380}", subject: "Language" }] };
const SPRING = { key: "spring", E: SPRING_ING, goal: { k: "g", name: "Glitter", icon: "\u2728", goal: true }, field: "soloEgg", legField: "soloEggLeg", sw: "eggSolo", fx: false,
  icon: "\u{1F95A}", title: "Your Giant Egg", one: "layer", many: "layers", One: "Layer", verb: "Paint", done: "painted", cur: "painted eggs", where: "Giant Egg", bossName: "Hoppalotl",
  hide: ["attack", "chocbunny", "bunnyears"], badge: "Master Egg Artist", legLabel: "a Faberwing egg", shelfTitle: "Your egg layers", shelfIcon: "\u{1F95A}", name: "Giant Egg Painting", tabName: "Hoppalotl\u2019s Egg Hunt", cls: "giantegg", ingFor: "layer", art: "egg",
  per: { n: 10, cur: 30, xp: 50, egg: 1 }, legAt: 10,
  shelf: [
    { n: 3, icon: "\u{1F95A}", label: "a bonus egg" },
    { n: 6, icon: "\u{1F3A8}", label: "100 painted eggs + 50 Sparks" },
    { n: 10, icon: "\u{1F3C5}", label: "Master Egg Artist badge + a Faberwing egg" },
    { n: 15, icon: "\u{1F31F}", label: "a Legendary egg" }] };
JINGLE.ingFor = "gingerbread"; JINGLE.art = "ginger"; HAUNT.ingFor = "potion"; GOBBLE.ingFor = "dish";
HAUNT.name = "Potion Brewing"; HAUNT.tabName = "Haunt-O-Ween"; HAUNT.cls = "potion"; GOBBLE.name = "Feast Cooking"; GOBBLE.tabName = "Gobble-Palooza"; GOBBLE.cls = "feast";
const ALL_ING = k => k.E.ing.concat([k.goal]);
export const soloIngs = ALL_ING;
// Oct 27 (Ms. Ariana): the 4th ingredient (Pumpkin Seeds, Pie Spice...) no longer comes from a Goal Subject. It comes from ANY XP
// left over after the 3 main ingredients take theirs, so a potion is still 120 XP in all: 25 Math + 25 Reading + 25 Language + 45 from anywhere.
// (Leftover Math/Reading/Language XP counts too.) The Goal Subject still drives the Daily Doors.
const goalOf = () => "any";
// The ingredients a student uses: the 3 main ingredients, plus the Goal Subject one when they have a Goal Subject.
const ingsFor = (st, k) => goalOf(st) ? ALL_ING(k) : k.E.ing;
const srcName = (st, cls, g) => g.goal ? "any subject" : SUB_NAMES[subFor(cls, st, g.sub)];
export const SHELF = HAUNT.shelf;
export const soloOn = cls => !!(cls && ((cls.brewSolo && isHaunt(cls)) || (cls.feastSolo && isGobble(cls)) || (cls.gingerSolo && isJingle(cls)) || (cls.snowSolo && isFrost(cls)) || (cls.boxSolo && isHeart(cls)) || (cls.trapSolo && isLucky(cls)) || (cls.eggSolo && isSpring(cls))));
const seed = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return ((h >>> 0) % 10007) / 10007; };
// Today's recipe: 1 of each potion ingredient (25 XP each) + 2 Pumpkin Seeds (45 leftover XP from any subject). Ms. Ariana can change it (cls.soloRecipe[date]).
export function soloRecipe(cls, date) {
  const o = ((cls && cls.soloRecipe) || {})[date];
  if (o) return { e: Math.max(0, Number(o.e) || 0), b: Math.max(0, Number(o.b) || 0), s: Math.max(0, Number(o.s) || 0), g: o.g == null ? 2 : Math.max(0, Number(o.g) || 0) };
  const r = { e: 1, b: 1, s: 1, g: 2 };   // 25 Math + 25 Reading + 25 Language + 45 XP from anywhere = 120 XP
  return r;
}
// Students can name their cauldron (or feast table, candy box...): saved as name on their solo save (soloBrew.name ...).
export const NAME_MAX = 24;
let naming = "";
export function potNaming(field) { naming = field || ""; }
export function potNameData(st, cls, raw) {
  const k = soloCfg(cls), name = String(raw || "").replace(/\s+/g, " ").trim().slice(0, NAME_MAX), sb = Object.assign({}, soloOf(st, k));
  if (name) sb.name = name; else delete sb.name;
  return { [k.field]: sb };
}
export const soloOf = (st, k) => (st && st[(k || HAUNT).field]) || {};
export const soloTotal = (st, k) => Object.values(soloOf(st, k).days || {}).reduce((a, b) => a + (Number(b) || 0), 0);
export function soloDay(st, cls, date) {
  date = date || azToday();
  const k = soloCfg(cls), need = Object.assign({}, soloRecipe(cls, date)), got = ingOf(k.E, st, date, cls), ex = (soloOf(st, k).extra || {})[date] || {}, have = {}, gk = goalOf(st);
  // 4th ingredient (Pumpkin Seeds / Pie Spice): 1 per SEED_XP of the day's XP that the 3 main ingredients don't use.
  // seedsAt(p) = seeds when the main ingredients are kept for p potions; potions can be made while both add up (120 XP each with the normal recipe).
  const h = ((((st && st.xpHist) || {})[date]) || {}), subs = h.sub || {};
  let T = 0, subSum = 0; Object.keys(subs).forEach(s => { const v = Number(subs[s]) || 0; subSum += v; T += v * boostMult(cls, s, date); });
  T += Math.max(0, (Number(h.d != null ? h.d : h.l) || 0) - subSum);   // XP with no subject on it still counts
  const mainXP = k.E.ing.reduce((a, g) => a + (need[g.k] || 0) * PER_XP, 0), exG = Number(ex.g) || 0;
  const seedsAt = p => Math.floor(Math.max(0, T - p * mainXP) / SEED_XP) + exG;
  ALL_ING(k).forEach(g => { if (!g.goal) have[g.k] = (got[g.k] || 0) + (Number(ex[g.k]) || 0); });
  const mainMax = k.E.ing.filter(g => need[g.k] > 0).reduce((m, g) => Math.min(m, Math.floor(have[g.k] / need[g.k])), 99);
  let possible = 0; for (let p = 1; p <= mainMax; p++) { if (!need.g || seedsAt(p) >= p * need.g) possible = p; else break; }
  const made0 = Number((soloOf(st, k).days || {})[date]) || 0;
  got.g = seedsAt(made0 + 1) - exG;   // shown toward the next one (main ingredients kept for it first)
  ALL_ING(k).forEach(g => { have[g.k] = (got[g.k] || 0) + (Number(ex[g.k]) || 0); });
  if (!k.E.ing.some(g => need[g.k] > 0)) possible = need.g ? Math.floor(have.g / need.g) : 0;
  const made = Number((soloOf(st, k).days || {})[date]) || 0;
  // what's left toward the next one, after the ones already made
  const left = {}; ALL_ING(k).forEach(g => { left[g.k] = Math.max(0, have[g.k] - made * need[g.k]); });
  return { date, need, have, left, made, ready: Math.max(0, possible - made), total: soloTotal(st, k) };
}
// Nov 1 fix: potions/dishes a student earned on an earlier day stay ready for CARRY_DAYS days. Before, only TODAY's XP counted, so XP
// that was pasted later (the next morning's end-of-day paste saves to the previous school day, or work done after the last paste) never
// turned into potions. Each one is still counted on the day its XP was earned (days[date]), so nothing is counted twice.
export const CARRY_DAYS = 7;
export function soloWaiting(st, cls) {
  const today = azToday(), out = [];
  for (let i = CARRY_DAYS - 1; i >= 1; i--) { const date = addDays(today, -i), d = soloDay(st, cls, date); if (d.ready) out.push({ date, n: d.ready }); }
  return out;   // oldest first, today not included
}
export function soloReadyAll(st, cls) { return soloDay(st, cls).ready + soloWaiting(st, cls).reduce((a, x) => a + x.n, 0); }
export const soloReady = (st, cls) => soloOn(cls) ? soloReadyAll(st, cls) : 0;

// The student's data change for brewing/cooking one (null if none is ready). Also returns the shelf rewards it unlocked.
export function brewOne(st, cls) {
  const w = soloWaiting(st, cls), today = azToday();   // use up the oldest waiting day first
  const d = w.length ? soloDay(st, cls, w[0].date) : soloDay(st, cls); if (!d.ready) return null;
  const k = soloCfg(cls), sb = soloOf(st, k), n = d.total + 1, date = d.date;
  const fx = k.fx ? EFFECTS[Math.floor(seed(date + ":" + st.id + ":" + n) * EFFECTS.length) % EFFECTS.length].k : null;
  const got = Object.assign({}, sb.got || {}), won = [];
  const nb = Object.assign({}, sb, { days: Object.assign({}, sb.days || {}, { [date]: d.made + 1 }), got });
  if (fx) nb.fx = Object.assign({}, sb.fx || {}, { [today]: fx });   // the glow is for today
  const data = { [k.field]: nb, candyBonus: (Number(st.candyBonus) || 0) + POTION_CANDY };
  if (k.per && n <= k.per.n) { data.candyBonus += k.per.cur - POTION_CANDY; data.doorXP = (Number(st.doorXP) || 0) + k.per.xp; data.doorEggs = (Number(st.doorEggs) || 0) + k.per.egg; }   // 🥚 each Giant Egg layer
  k.shelf.forEach(m => {
    if (n < m.n || got[m.n]) return;
    got[m.n] = true; won.push(m);
    if (m.n === 3) data.doorEggs = (data.doorEggs != null ? data.doorEggs : Number(st.doorEggs) || 0) + 1;
    if (m.n === 6) { data.candyBonus += 100; data.doorXP = (data.doorXP != null ? data.doorXP : Number(st.doorXP) || 0) + 50; }
    const legN = k.legAt || 15;
    if (m.n === legN) data[k.legField] = (Number(st[k.legField]) || 0) + 1;
    else if (m.n === 10 || m.n === 15) data.legendaryPulls = (Number(st.legendaryPulls) || 0) + 1;
  });
  return { data, n, fx: fx ? effect(fx) : null, won, cfg: k };
}
// In solo mode there's no boss, so prizes that power boss attacks (an extra attack, a +10-damage brew) give a Free Ingredient instead.
// Swaps the present in place (r is what gets saved, so it shows the same later), adds the ingredient to data. Returns true if swapped.
export function soloSwap(r, st, cls, data) {
  if (!soloOn(cls) || !r) return false;
  const map = { attack: "ing", brew: "ing", g2: "g2i", g3: "g3i" };
  if (!map[r.id]) return false;
  const k = soloCfg(cls), fi = freeIngredient(Object.assign({}, st, data), cls);
  Object.assign(data, fi.data);
  r.from = r.id; r.id = map[r.id]; r.ing = { icon: fi.g.icon, name: fi.g.name, where: k.where };
  return true;
}
// A Free Ingredient from the wheel: the one the student needs most for their next potion/dish.
export function freeIngredient(st, cls) {
  const k = soloCfg(cls), d = soloDay(st, cls), sb = soloOf(st, k);
  const g = ingsFor(st, k).filter(x => d.need[x.k] > 0).sort((a, b) => (d.left[a.k] - d.need[a.k]) - (d.left[b.k] - d.need[b.k]))[0] || k.E.ing[0];
  const ex = Object.assign({}, (sb.extra || {})[d.date] || {}); ex[g.k] = (Number(ex[g.k]) || 0) + 1;
  return { g, data: { [k.field]: Object.assign({}, sb, { extra: Object.assign({}, sb.extra || {}, { [d.date]: ex }) }) } };
}

const dayName = iso => { const [y, m, dd] = iso.split("-").map(Number); return new Date(y, m - 1, dd).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); };
const bar = (have, need) => '<span class="pbar"><span style="width:' + Math.min(100, need ? have / need * 100 : 100) + '%"></span></span>';
// 🖼️ Nov 19: the Feast Kitchen uses Ms. Ariana's pictures for the ingredients, the dish and the Feast Table prizes
const FPIC = { e: "ing-corn", b: "ing-potato", s: "ing-bread", g: "ing-spice" };
// 🍪 Dec 1: the Gingerbread Bakery uses pictures too (assets/ginger/), the emoji shows until a picture is uploaded
const GA = "assets/ginger/", GPIC = { e: "ing-gingerbread", b: "ing-icing", s: "ing-gumdrops", g: "ing-sprinkles" };
export const jpic = (src, emo, cls) => '<img class="' + (cls || "fpic") + '" src="' + src + '" alt="" onerror="var e=document.createElement(\'span\');e.className=this.className+\' emo\';e.textContent=\'' + emo + '\';this.replaceWith(e)">';
export const jingIng = (g, cls) => GPIC[g.k] ? jpic(GA + GPIC[g.k] + ".webp", g.icon, cls) : g.icon;
export const jingBatch = cls => jpic(GA + "cookie.webp", "\u{1F36A}", cls);
const TUBE = { m: "s-m", r: "s-r", l: "s-l", g: "s-ss" };
const tube = (have, need, sub) => '<span class="tube ' + (TUBE[sub] || "s-ss") + ' ptube"><span class="tfill" style="width:' + Math.min(100, need ? have / need * 100 : 100) + '%"><i class="tshine"></i></span></span>';
const gi = (k, g, cls) => k.key === "jingle" ? jingIng(g, "fpic" + (cls ? " " + cls : "")) : k.key === "gobble" && FPIC[g.k] ? '<img class="fpic' + (cls ? " " + cls : "") + '" src="assets/feast/' + FPIC[g.k] + '.webp" alt="">' : g.icon;
const MPIC = { 3: "assets/egg-common.webp", 6: "assets/feast/ing-corn.webp", 10: "assets/badges/feast-master.webp", 15: "assets/egg-gobble.webp" };
const JMPIC = { 3: "assets/egg-common.webp", 6: "assets/gshow/p-1.webp", 10: "assets/badges/master-baker.webp", 15: "assets/egg-jingle.webp" };
const mi = (k, m) => k.key === "jingle" && JMPIC[m.n] ? jpic(JMPIC[m.n], m.icon) : k.key === "gobble" && MPIC[m.n] ? '<img class="fpic" src="' + MPIC[m.n] + '" alt="">' : m.icon;
// 🍽️ Nov 19: the Feast Kitchen table is Ms. Ariana's big round table: same dishes, new spots
const FG = '<img class="fguest g1" src="assets/gobble/turducken-sidekick.webp" alt=""><img class="fguest g2" src="assets/ghost-pet.png" alt="">' +
  '<img class="fplate p1" src="assets/feast/plate.webp" alt="" onerror="this.src=\'assets/feast/mashed.webp\';this.onerror=null"><img class="fplate p2" src="assets/feast/plate.webp" alt="" onerror="this.src=\'assets/feast/pie.webp\';this.onerror=null">';
const ROUND = [[32, 77, 11], [64, 79, 11], [47, 70, 11], [22, 64, 12], [76, 67, 12], [33, 57, 12], [68, 57, 12], [16, 72, 10], [84, 73, 9], [51, 56, 18]];   // [left %, bottom %, width %], scattered
const roundTable = html => html.replace('class="feasttable"', 'class="feasttable round"').replace('<img class="ft-table" src="assets/feast/table.webp"', FG + '<img class="ft-table" src="assets/feast/table-round.webp"')
  .replace(/class="ft-dish( ghost)? r\d" src="assets\/feast\/(\w+)\.webp"([^>]*?)style="left:[\d.]+%;width:[\d.]+%;"/g, (m, gh, key, mid) => { const i = Math.max(0, DISHES.findIndex(x => x.k === key)), p = ROUND[i];
    return 'class="ft-dish sc' + (gh || "") + '" src="assets/feast/' + key + '.webp"' + mid + 'style="left:' + p[0] + "%;bottom:" + p[1] + "%;width:" + p[2] + "%;z-index:" + (gh ? 120 : 100 - p[1]) + ';"'; })
  .replace(/<span class="ft-cook" style="left:[\d.]+%;bottom:[\d.]+%;">/, () => { const g = /ft-dish ghost r\d" src="assets\/feast\/(\w+)/.exec(html); const i = g ? DISHES.findIndex(x => x.k === g[1]) : 0, p = ROUND[Math.max(0, i)];
    return '<span class="ft-cook" style="left:' + p[0] + "%;bottom:" + (p[1] + 12) + '%;z-index:130;">'; });
export function soloCard(st, cls, flash) {
  const k = soloCfg(cls), d = soloDay(st, cls), wait = soloWaiting(st, cls), nWait = wait.reduce((a, x) => a + x.n, 0), all = d.ready + nWait, fxk = (soloOf(st, k).fx || {})[d.date], fx = fxk ? effect(fxk) : null, ings = ingsFor(st, k);
  const c = { E: k.E, team: { id: "solo-" + st.id }, have: d.left, brewed: d.made > 0 && !d.ready };
  const pic = k.key === "gobble" ? roundTable(soloTableHTML("solo-" + st.id, d.total, c.brewed)) : k.art === "box" ? soloBoxHTML("solo-" + st.id, d.total, c.brewed) : k.art === "trap" ? soloTrapHTML("solo-" + st.id, d.total, c.brewed) : k.art === "egg" ? giantEggHTML("solo-" + st.id, d.total, c.brewed) : k.art ? soloHouseHTML("solo-" + st.id, d.total, k.art === "snowman" ? "snowman" : "ginger") : cauldronHTML(c);
  const nm = soloOf(st, k).name;
  let h = '<div class="card potion tev-' + k.cls + ' solobrew"><div class="card-head"><h2>' + (k.key === "gobble" ? '<img class="fpic" src="assets/feast/ic-dish.webp" alt="">' : k.key === "jingle" ? jingBatch() : k.icon) + " " + (nm ? esc(nm) : k.title) + '</h2><span class="fact">' + d.total + " " + (d.total === 1 ? k.one : k.many) + " " + k.done + "</span></div>" +
    (naming === k.field
      ? '<div class="row potname" style="gap:8px;align-items:center;margin:4px 0 8px;"><input id="potNameIn" type="text" maxlength="' + NAME_MAX + '" placeholder="Name your ' + k.where + '" value="' + esc(nm || "") + '" style="flex:1;min-width:160px">' +
        '<button class="btn small" data-act="potNameSave">Save</button><button class="btn ghost small" data-act="potNameCancel">Cancel</button></div>'
      : '<p class="small" style="margin:0 0 6px;"><button class="btn ghost small" data-act="potName">\u270F\uFE0F ' + (nm ? "Rename your " + k.where : "Name your " + k.where) + "</button></p>") +
    pic +
    '<p class="lede" style="margin:8px 0;text-align:center;"><b>Today’s recipe</b>: ' + ings.filter(g => d.need[g.k]).map(g => d.need[g.k] + " " + gi(k, g) + " " + g.name).join(" + ") + "</p>";
  h += '<div class="recipe">' + ings.filter(g => d.need[g.k]).map(g => { const sub = srcName(st, cls, g) + "", hv = Math.min(d.left[g.k], d.need[g.k]);
    return '<div class="pring"><span class="ri-ic">' + gi(k, g, "big") + '</span><span class="ri-nm">' + g.name + " <small>(" + esc(sub) + ")</small></span>" + (k.key === "jingle" ? tube(hv, d.need[g.k], g.goal ? "g" : subFor(cls, st, g.sub)) : bar(hv, d.need[g.k])) +
      '<b class="ri-n">' + d.left[g.k] + " / " + d.need[g.k] + (d.left[g.k] >= d.need[g.k] ? " ✅" : "") + "</b></div>"; }).join("") + "</div>";
  if (nWait) h += '<p class="small" style="text-align:center;margin:10px 0 0;">' + (k.key === "jingle" ? jingBatch() : "\u{1F4E6}") + ' <b>' + nWait + " " + (nWait === 1 ? k.one : k.many) + "</b> waiting from earlier days (your XP from " + wait.map(x => dayName(x.date)).join(", ") + " came in later). " + k.verb + " " + (nWait === 1 ? "it" : "them") + " now!</p>";
  if (all) h += '<div style="text-align:center;margin:12px 0;"><button class="attackbtn" data-act="soloBrew">' + (k.key === "gobble" ? '<img class="fpic" src="assets/feast/ic-dish.webp" alt="">' : k.key === "jingle" ? jingBatch() : k.icon) + " " + k.verb + " a " + k.one + "!" + (all > 1 ? " (" + all + " ready)" : "") + "</button></div>";
  else {
    const g = ings.filter(x => d.need[x.k] && d.left[x.k] < d.need[x.k]).map(x => Math.ceil((d.need[x.k] - d.left[x.k]) * (x.goal ? SEED_XP : PER_XP)) + " more " + srcName(st, cls, x) + " XP");
    h += '<p class="small" style="text-align:center;margin:10px 0;">' + (d.made ? "✨ You " + k.done + " " + d.made + " " + (d.made === 1 ? k.one : k.many) + " today! " : "") + "Next " + k.one + ": earn <b>" + g.join("</b> and <b>") + "</b>.</p>";
  }
  if (fx) h += '<div class="banner info" style="margin:8px 0;">✨ Your companion is glowing with a <b>' + fx.icon + " " + esc(fx.name) + "</b> today!</div>";
  // shelf
  const shown = Math.min(d.total, 15), dish = i => k.key === "gobble" ? '<img src="assets/feast/' + DISHES[i % DISHES.length].k + '.webp" alt="" style="width:100%;height:100%;object-fit:contain" onerror="this.replaceWith(document.createTextNode(\'\\u{1F37D}\\uFE0F\'))">' : k.key === "jingle" ? jingBatch("sdish") : k.key === "frost" ? "\u26C4" : k.key === "heart" ? "\u{1F36B}" : k.key === "lucky" ? "\u{1FA99}" : k.key === "spring" ? "\u{1F95A}" : "\u{1F9EA}";
  h += '<h3 class="pshelfh" style="margin-top:14px;">' + (k.key === "gobble" ? '<img class="fpic" src="assets/feast/ic-dish.webp" alt="">' : k.key === "jingle" ? jingBatch() : k.key === "frost" ? "\u2744\uFE0F" : k.key === "heart" ? "\u{1F36C}" : k.key === "lucky" ? "\u{1F340}" : k.key === "spring" ? "\u{1F3A8}" : "\u{1F9F4}") + " " + k.shelfTitle + '</h3><div class="pshelf">' + Array.from({ length: 15 }, (_, i) => '<span class="' + (i < shown ? "on" : "") + (k.shelf.some(m => m.n === i + 1) ? " goal" : "") + '">' + (i < shown ? dish(i) : k.shelf.some(m => m.n === i + 1) ? mi(k, k.shelf.find(m => m.n === i + 1)) : "") + "</span>").join("") +
    (d.total > 15 ? '<span class="more">+' + (d.total - 15) + "</span>" : "") + "</div>";
  h += '<ul class="pmiles">' + k.shelf.map(m => '<li class="' + (d.total >= m.n ? "done" : "") + '"><b>' + m.n + " " + k.many + "</b>: " + mi(k, m) + " " + m.label + (d.total >= m.n ? " ✅" : " (" + (m.n - d.total) + " to go)") + "</li>").join("") + "</ul>";
  const mySw = k.E.ing.filter(g => subFor(cls, st, g.sub) !== g.sub);
  if (mySw.length) h += '<p class="small" style="margin-top:8px;">\u{1F501} <b>Just for you:</b> ' + mySw.map(g => gi(k, g) + " " + g.name + " come from <b>" + SUB_NAMES[subFor(cls, st, g.sub)] + "</b>").join(" · ") + ".</p>";
  h += '<p class="muted small" style="margin-top:8px;">Every ' + PER_XP + " XP = 1 ingredient: " + ings.filter(g => !g.goal).map(g => esc(srcName(st, cls, g)) + " = " + gi(k, g) + " " + g.name).join(", ") + ". Every " + (2 * SEED_XP) + " more XP from ANY subject (after those) = 2 " + gi(k, k.goal) + " " + k.goal.name + ", so each " + k.one + " is 120 XP in all" +
    ". Each " + k.one + " gives +" + (k.per ? k.per.cur + " " + k.cur + ", +" + k.per.xp + " Sparks and an egg (for the first " + k.per.n + ")" : POTION_CANDY + " " + k.cur) + ". " + k.verb + " as many as you can! A new recipe comes every day, and leftover ingredients don’t carry over.</p>";
  return h + "</div>";
}

// Teacher: on/off, today's recipe, subject swaps and the class shelf.
export function soloAdmin(students, cls, today) {
  const k = soloCfg(cls), on = !!cls[k.sw], r = soloRecipe(cls, today), sw = cls.subSwap || {}, kids = students.filter(x => x.companionId).slice().sort((a, b) => String(a.fullName || a.name).localeCompare(String(b.fullName || b.name)));
  let h = '<div class="card"><div class="card-head"><h2>' + k.icon + " Solo " + k.name + '</h2><span class="fact">' + (on ? "ON · " + k.bossName + " hidden" : "off") + "</span></div>" +
    '<p class="lede" style="margin-bottom:10px;">Turn this on to swap the ' + k.bossName + ' battle for solo ' + k.name.toLowerCase() + ' on the ' + k.tabName + ' tab. ' + (k.key === "gobble" ? "Corn, the Gobble Shop and the Pie Wheel" : k.key === "frost" ? "Snowflakes, the Snow Shop and the Blizzard Wheel" : k.key === "heart" ? "Hearts, the Sweet Shop and the Sweetheart Spinner" : k.key === "lucky" ? "Coins, the Lucky Shop and the Rainbow Wheel" : k.key === "spring" ? "Painted eggs, the Bunny Shop and the Egg Hunt Wheel" : k.key === "jingle" ? "Presents, the Jingle shop and the Present Wheel" : "Candy, the Candy Shop and the wheel") + ' stay. The ' + k.bossName + ' keeps its HP for later.</p>' +
    '<button class="btn' + (on ? " ghost" : "") + '" data-act="soloToggle">' + (on ? "\u{1F47B} Switch back to the " + k.bossName + " battle" : k.icon + " Turn on Solo " + k.name) + "</button>";
  if (!on) return h + "</div>";
  h += '<h3 style="margin-top:14px;">Today’s recipe</h3><div class="row" style="gap:10px;align-items:center;">' +
    ALL_ING(k).map(g => '<label class="small">' + g.icon + " " + g.name + (g.goal ? " (any XP)" : "") + ' <input id="soloR-' + g.k + '" type="number" min="0" max="9" value="' + r[g.k] + '" style="width:60px"></label>').join("") +
    '<button class="btn small" data-act="soloRecipe">Save today’s recipe</button></div><p class="muted small">Every ' + PER_XP + " XP in Math, Reading or Language = 1 ingredient, and every " + (2 * SEED_XP) + " XP left over from ANY subject = 2 " + k.goal.icon + " " + k.goal.name + ". The normal recipe adds up to 120 XP = 1 " + k.one + ".</p>";
  h += '<h3 style="margin-top:14px;">Students</h3><div class="scroll-x"><table class="tbl"><thead><tr><th>Student</th><th>' + k.One + "s</th><th>Today</th>" + k.E.ing.map(g => "<th>" + g.icon + " from</th>").join("") + "" + "</tr></thead><tbody>" +
    kids.map(x => { const d = soloDay(x, cls, today), t = d.total;
      return "<tr><td><b>" + esc(x.name) + "</b></td><td>" + t + " " + k.shelf.filter(m => t >= m.n).map(m => m.icon).join("") + "</td><td>" + d.made + (soloReadyAll(x, cls) ? " (+" + soloReadyAll(x, cls) + " ready)" : "") + "</td>" +
        k.E.ing.map(g => { const cur = (sw[x.id] || {})[g.sub] || ""; return '<td><select data-subswap="' + x.id + ":" + g.sub + '"><option value="">' + SUB_NAMES[g.sub] + "</option>" +
          Object.entries(SUB_NAMES).filter(([kk]) => kk !== g.sub).map(([kk, n]) => '<option value="' + kk + '"' + (cur === kk ? " selected" : "") + ">" + n + "</option>").join("") + "</select></td>"; }).join("") +
        "" + "</tr>"; }).join("") +
    "</tbody></table></div><p class=\"muted small\">Change a subject to swap where that student’s ingredient comes from." + " " + k.goal.icon + " " + k.goal.name + " come from any XP left over (no Goal Subject).</p>";
  return h + "</div>";
}
