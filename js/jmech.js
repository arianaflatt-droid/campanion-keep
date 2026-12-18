/* ---------- 🌳 Dec 8: battle mechanics of the January club Ultras (js/jan-ultra.js), Ms. Ariana's own battle info ----------
   Called from collect.js resolveRound for a fighter with f.mech. Everything lives on the fighter in the battle doc
   (numbers, strings and small lists only, never undefined). The battle rules keep hp and dmg fixed, so damage boosts
   are multipliers here, never changes to f.dmg.
   jC coins (Aurumane) · jM momentum (Victorynx) · jN notes "FMR" (Symphoria) · jS stars (Pixelion) · jCh chapter 1–5 (Libralion)
   jL letters (Lexicorn) · jDm { p, n } damage up for n rounds · jImm rounds blocking bad effects · jStun = the round it can't attack
   jRev / jHalf = its once-per-battle ability used · jUU / jRes = Linguara's Universal Understanding */
const R = () => Math.random();
const P = x => Math.round(x * 100) + "%";
const log = (bt, s, t, x) => bt.log.push(Object.assign({ k: "ux", s, t }, x || {}));
const heal = (f, p) => { const a = Math.max(0, Math.min(f.hp - f.cur, Math.round(f.hp * p))); f.cur += a; return a; };
const hpx = (bt, s, f) => ({ i: bt.active[s], left: f.cur, max: f.hp });
const dmgUp = (f, p, turns) => { f.jDm = { p, n: turns + 1 }; };
function defUp(f, p, turns) { if (f.dfUpT > 0) return; f.dfUpOrig = f.df; f.dfUpT = turns + 1; f.df = Math.round(f.df * (1 + p)); }
export function cleanse(f) {
  f.psn = 0; f.burn = false; f.dazed = 0; f.jStun = 0;
  if (f.blind) delete f.blind;
  if (f.adT > 0) { f.adT = 0; delete f.adP; }
  if (f.uxAd) f.uxAd = 0;
  if (f.dfT > 0) { f.df = f.dfOrig || f.df; delete f.dfOrig; f.dfT = 0; }
}
// Plot Twist: the opponent loses its good effects
function strip(f) {
  f.uxB = null; f.shielded = 0; f.shN = 0; f.evade = 0; f.cheered = 0; delete f.jDm;
  if (f.dfUpT > 0) { f.df = f.dfUpOrig || f.df; delete f.dfUpOrig; f.dfUpT = 0; }
  if (f.accT > 0) { f.accT = 0; delete f.accB; }
}

/* 🔤 Lexicorn's words */
export const WORDS = { SEA: "+25% damage", GEM: "Defense +30% for 2 turns", SUN: "heals 20% HP", WAVE: "the next 2 hits on it do 30% less", STAR: "a sure critical hit", MAGIC: "+50% damage and heals 15% HP" };
const WORD_ORDER = ["MAGIC", "STAR", "WAVE", "SEA", "SUN", "GEM"];
export function canSpell(letters, w) { const have = (letters || []).slice(); for (const ch of w) { const i = have.indexOf(ch); if (i < 0) return false; have.splice(i, 1); } return true; }
export const spellable = f => WORD_ORDER.filter(w => canSpell(f.jL, w));
const missing = (letters, w) => { const have = (letters || []).slice(), out = []; for (const ch of w) { const i = have.indexOf(ch); if (i < 0) out.push(ch); else have.splice(i, 1); } return out; };
function addLetter(f) {
  const L = f.jL = (f.jL || []).slice(); if (L.length >= 6) return null;
  // new letters lean toward finishing a word: the word closest to done (that still fits), one of its missing letters
  const opts = WORD_ORDER.map(w => ({ w, m: missing(L, w) })).filter(o => o.m.length && L.length + o.m.length <= 6).sort((a, b) => a.m.length - b.m.length);
  let ch;
  if (opts.length && R() < 0.8) { const best = opts.filter(o => o.m.length === opts[0].m.length), o = best[Math.floor(R() * best.length)]; ch = o.m[Math.floor(R() * o.m.length)]; }
  else { const pool = "SEAGMUNWVTRIC"; ch = pool[Math.floor(R() * pool.length)]; }
  L.push(ch); return ch;
}
function useWord(f, w) { const L = (f.jL || []).slice(); for (const ch of w) { const i = L.indexOf(ch); if (i >= 0) L.splice(i, 1); } f.jL = L; }
function giveMagic(f) {
  const L = (f.jL || []).slice(), need = missing(L, "MAGIC");
  need.forEach(ch => L.push(ch));
  while (L.length > 6) { const keep = "MAGIC".split(""), i = L.findIndex((ch, j) => { const k = keep.indexOf(ch); if (k < 0) return true; keep.splice(k, 1); return false; }); L.splice(i < 0 ? 0 : i, 1); }
  f.jL = L;
}

/* ⭐ Pixelion's Power-Up Stars */
const STARS = { R: "Red Damage Boost", G: "Green Extra Health", B: "Blue Shield Boost", Y: "Yellow Speed Boost", P: "Purple Critical Boost", O: "Orange Combo Boost" };
function addStar(f) { const have = f.jS || []; if (have.length >= 3) return null; const left = Object.keys(STARS).filter(k => !have.includes(k)); const k = left[Math.floor(R() * left.length)]; f.jS = have.concat([k]); return k; }

const NOTE = { F: "\u{1F534} Flame Note", M: "\u{1F535} Melody Note", R: "\u{1F7E1} Rhythm Note" };
const CHAPTERS = ["", "I · Once Upon a Time", "II · The Adventure Begins", "III · The Rising Challenge", "IV · The Hero's Triumph", "V · Happily Ever After"];
const TRADES = ["\u{1F527} Engineer: Defense +25% for 2 turns", "\u{1FA7A} Medical professional: heals 15% HP", "\u{1F58C}️ Artist: +30% damage", "\u{1F477} Builder: the next hit on it does 40% less"];
const LETTERS = ["\u{1F48C} Letter of Encouragement (gold): Damage +25% for 2 turns", "\u{1F497} Letter of Comfort (pink): heals 20% HP", "\u{1F499} Letter of Courage (blue): Defense +30% for 2 turns", "\u{1F49C} Letter of Hope (lavender): bad effects cleared and blocked for 2 turns"];
const COLORS = ["\u{1F534} Red (Courage): Damage +25% for 2 turns", "\u{1F7E0} Orange (Enthusiasm): +30% damage", "\u{1F7E1} Yellow (Happiness): heals 15% HP", "\u{1F7E2} Green (Understanding): Defense +25% for 2 turns", "\u{1F535} Blue (Harmony): the opponent's Damage -20% for 2 turns", "\u{1F7E3} Purple (Imagination): bad effects blocked for 2 turns"];

/* 🎨 Apr: Doodleduck's Magical Palette (jP = colors collected, "PMYS") and 💎 Faberwing's gemstones (jG 0–3) */
const PAINT = { P: "\u{1FA77} Strawberry Pink", M: "\u{1F49A} Mint Green", Y: "\u{1F49B} Sunshine Yellow", S: "\u{1FA75} Sky Blue" };
const PASTEL = ["\u{1FA77} Pink paint: heals 15% HP", "\u{1F49A} Mint paint: Defense +20% for 2 turns", "\u{1F49B} Yellow paint: Damage +20% for 2 turns", "\u{1FA75} Sky paint: the next hit on it does 25% less"];
function addPaint(f) { const have = f.jP || "", left = Object.keys(PAINT).filter(k => !have.includes(k)); if (!left.length) return null; const k = left[Math.floor(R() * left.length)]; f.jP = have + k; return k; }
function addGem(f, n) { const was = f.jG || 0; f.jG = Math.min(3, was + (n || 1)); return f.jG - was; }
/* Before the hit: { mult, crit } for this attack (slot 0–3 = attack, alt, 3rd, 4th) */
export function pre(bt, s, att, def, slot, mv) {
  const out = { mult: 1, crit: false }, j = (att.jm || [])[slot] || {};
  if (att.jDm && att.jDm.n > 0) out.mult *= 1 + att.jDm.p;
  if (j.finale && att.cur < att.hp * 0.3) out.mult *= 1 + j.finale;
  if (j.trades) { out.roll = Math.floor(R() * 4); if (out.roll === 2) out.mult *= 1.3; }
  if (j.letters) out.roll = Math.floor(R() * 4);
  if (j.chroma) { out.roll = Math.floor(R() * 6); if (out.roll === 1) out.mult *= 1.3; }
  if (j.fury) { out.n = Math.min(5, att.jC || 0); out.mult *= 1 + 0.1 * out.n; }
  if (j.finish) { out.n = Math.min(5, att.jM || 0); out.mult *= 1 + 0.1 * out.n; }
  if (j.symph) { const n = att.jN || ""; out.notes = n; if (n.includes("F")) out.mult *= 1.25; if (n.length >= 3) out.mult *= 1.15; }
  if (j.combo) { const st = att.jS || []; out.stars = st; if (st.includes("R")) out.mult *= 1.3; if (st.includes("O")) out.mult *= 1.5; if (st.includes("P")) out.crit = true; }
  if (j.chapter) { const c = att.jCh || 1; out.ch = c; if (c >= 2) out.mult *= 1.15; if (c >= 5) { out.mult *= 1.25; out.crit = true; } }
  if (j.pastel) out.roll = Math.floor(R() * 4);
  if (j.master) { out.n = (att.jP || "").length; if (out.n >= 4) out.mult *= 1 + j.master; }
  if (j.word) { const can = spellable(att), w = mv && mv.w && can.includes(mv.w) ? mv.w : can[0] || null; out.word = w;
    if (w === "SEA") out.mult *= 1.25; if (w === "MAGIC") out.mult *= 1.5; if (w === "STAR") out.crit = true; }
  return out;
}
/* The defender's own protection: Aurumane's coins add Defense, Linguara's Universal Understanding */
export function defHit(bt, s, o, att, def, type, weak, dmg) {
  if (dmg <= 0) return dmg;
  if (def.mech === "aurumane" && def.jC > 0) { const df = def.df, up = df * (1 + 0.05 * Math.min(5, def.jC)); dmg = Math.max(1, Math.round(dmg * (50 + df) / (50 + up))); }
  if (def.mech === "faber" && def.jG > 0) { const df = def.df, up = df * (1 + 0.05 * Math.min(3, def.jG)); dmg = Math.max(1, Math.round(dmg * (50 + df) / (50 + up))); }   // Precious Plumage: +5% Defense per gem
  if (def.mech === "linguara") {
    if (weak && !def.jUU) { def.jUU = type; dmg = Math.max(1, Math.round(dmg * 0.65)); log(bt, o, "\u{1F30D} Universal Understanding! " + def.name + " understands the " + type + " attack and takes 35% less damage.", { sp: true, i: bt.active[o], left: Math.max(0, def.cur - dmg), max: def.hp }); }
    else if (def.jRes && def.jRes === type) dmg = Math.max(1, Math.round(dmg * 0.75));
  }
  return dmg;
}
/* After the hit (or miss) */
export function post(bt, s, o, att, def, slot, p, miss, dmg, first) {
  p = p || { mult: 1 }; const j = (att.jm || [])[slot] || {}, hit = !miss && dmg > 0;
  if (att.mech === "victorynx" && hit && slot !== 3) att.jM = Math.min(5, (att.jM || 0) + 1);
  if (att.mech === "libralion" && hit && slot !== 3) { const was = att.jCh || 1; att.jCh = Math.min(5, was + 1); if (att.jCh > was) log(bt, s, "\u{1F4D6} " + att.name + "'s story moves to Chapter " + CHAPTERS[att.jCh] + "!"); }
  if (j.stun && hit && def.cur > 0 && R() < j.stun) { def.jStun = first ? bt.round : bt.round + 1; log(bt, s, "\u{1F4AB} " + def.name + " is stunned! It can't attack for a turn."); }
  if (j.strip && hit && def.cur > 0 && R() < j.strip) { strip(def); log(bt, s, "\u{1F3AC} Plot Twist! " + def.name + " loses all its power-ups."); }
  if (j.trades) { const r = p.roll || 0; if (r === 0) defUp(att, 0.25, 2); if (r === 1) heal(att, 0.15); if (r === 3) { att.shielded = 0.4; att.shN = 1; }
    log(bt, s, "\u{1F9F0} Master of Trades: " + TRADES[r] + "!", r === 1 ? hpx(bt, s, att) : null); }
  if (j.letters) { const r = p.roll || 0; if (r === 0) dmgUp(att, 0.25, 2); if (r === 1) heal(att, 0.2); if (r === 2) defUp(att, 0.3, 2); if (r === 3) { cleanse(att); att.jImm = 3; }
    log(bt, s, "✉️ " + att.name + " delivers a " + LETTERS[r] + "!", r === 1 ? hpx(bt, s, att) : null); }
  if (j.cleanse) { cleanse(att); log(bt, s, "✨ " + att.name + " clears away every bad effect!"); }
  if (j.chroma) { const r = p.roll || 0; if (r === 0) dmgUp(att, 0.25, 2); if (r === 2) heal(att, 0.15); if (r === 3) defUp(att, 0.25, 2);
    if (r === 4 && def.cur > 0) { def.adP = 0.2; def.adT = 3; } if (r === 5) { cleanse(att); att.jImm = 3; }
    log(bt, s, "\u{1F308} Chromatic Conversation: " + COLORS[r] + "!", r === 2 ? hpx(bt, s, att) : null); }
  if (j.coin) { att.jC = Math.min(5, (att.jC || 0) + 1); log(bt, s, "\u{1FA99} " + att.name + " saves a Fortune Coin (" + att.jC + "/5)."); }
  if (j.fury) { if (p.n) log(bt, s, "\u{1FA99} Fortune's Fury spends " + p.n + " coin" + (p.n === 1 ? "" : "s") + ": +" + p.n * 10 + "% damage!"); att.jC = 0; }
  if (j.roar) { dmgUp(att, j.roar, 2); log(bt, s, "\u{1F981} Champion's Roar! " + att.name + "'s Damage goes up " + P(j.roar) + " for 2 turns."); }
  if (j.finish) { if (p.n) log(bt, s, "⚡ Finish Line Fury uses " + p.n + " Momentum: +" + p.n * 10 + "% damage!"); att.jM = 0; }
  if (j.note) { const n = att.jN || ""; if (!n.includes(j.note)) { att.jN = n + j.note; log(bt, s, "\u{1F3B5} " + att.name + " collects the " + NOTE[j.note] + "!"); } }
  if (j.symph) { const n = p.notes || ""; if (n.includes("M")) heal(att, 0.15); if (n.includes("R")) { att.shielded = 0.3; att.shN = 1; }
    log(bt, s, n ? "\u{1F3BC} Grand Symphony plays " + n.split("").map(x => NOTE[x]).join(", ") + (n.length >= 3 ? ": the FULL symphony!" : "!") : "\u{1F3BC} Grand Symphony (no notes yet).", n.includes("M") ? hpx(bt, s, att) : null); att.jN = ""; }
  if (j.star && hit) { const k = addStar(att); if (k) log(bt, s, "⭐ " + att.name + " powers up: " + STARS[k] + "!"); }
  if (j.combo) { const st = p.stars || []; if (st.includes("G")) heal(att, 0.2); if (st.includes("B")) { att.shielded = 0.4; att.shN = 1; } if (st.includes("Y")) att.evade = 1;
    log(bt, s, st.length ? "\u{1F3AE} ULTIMATE COMBO with " + st.map(k => STARS[k]).join(", ") + "!" : "\u{1F3AE} Ultimate Combo (no power-ups yet).", st.includes("G") ? hpx(bt, s, att) : null); att.jS = []; }
  if (j.chapter) { const c = p.ch || 1; if (c >= 3) heal(att, 0.15); if (c >= 4) { att.shielded = 0.3; att.shN = 1; }
    log(bt, s, "\u{1F4D6} The Final Chapter: " + CHAPTERS[c] + "!", c >= 3 ? hpx(bt, s, att) : null); att.jCh = 1; }
  if (j.letter) { const got = []; for (let i = 0; i < j.letter; i++) { const ch = addLetter(att); if (ch) got.push(ch); } if (got.length) log(bt, s, "\u{1F524} " + att.name + " makes Letter Bubbles: " + got.join(" ") + "  (" + (att.jL || []).join(" ") + ")"); }
  // 🎨 Doodleduck
  if (j.paint && hit) { const k = addPaint(att); if (k) log(bt, s, "\u{1F3A8} " + att.name + " adds " + PAINT[k] + " to its palette (" + (att.jP || "").length + "/4)."); }
  if (j.pastel) { const r = p.roll || 0; if (r === 0) heal(att, 0.15); if (r === 1) defUp(att, 0.2, 2); if (r === 2) dmgUp(att, 0.2, 2); if (r === 3) { att.shielded = 0.25; att.shN = 1; }
    log(bt, s, "\u{1F58C}\uFE0F Pastel Splash: " + PASTEL[r] + "!", r === 0 ? hpx(bt, s, att) : null); }
  if (j.master) { if ((p.n || 0) >= 4) { log(bt, s, "\u{1F5BC}\uFE0F MASTERPIECE! All 4 paint colors: +" + P(j.master) + " damage!"); att.jP = ""; } else log(bt, s, "\u{1F5BC}\uFE0F Masterpiece needs all 4 colors (" + (att.jP || "").length + "/4). Keep painting!"); }
  if (att.mech === "doodle" && miss && !att.jAcc && att.cur > 0) { att.jAcc = true; heal(att, 0.15); addPaint(att); att.uxB = { p: 0.25 };
    log(bt, s, "\u{1F308} LEGENDARY: Happy Little Accidents! The splat missed, so " + att.name + " turns it into art: heals 15%, gets a new paint color and its next hit does +25%!", Object.assign({ sp: true }, hpx(bt, s, att))); }
  // 💎 Faberwing
  if (j.gem && hit) { if (addGem(att, 1)) log(bt, s, "\u{1F48E} " + att.name + " stores a gemstone (" + att.jG + "/3): +" + att.jG * 5 + "% Defense."); }
  if (j.enamel) { defUp(att, j.enamel, 2); log(bt, s, "\u{1F6E1}\uFE0F Enamel Shield: " + att.name + "'s Defense goes up " + P(j.enamel) + " for 2 turns."); }
  // Dec 18 balance: Gilded Rebirth heals 10% + 5% per gemstone (25% with 3), twice per battle (it beat almost every Ultra before)
  if (j.rebirth && (att.jRb || 0) >= 2) { log(bt, s, "\u{1F525} Gilded Rebirth: " + att.name + "'s golden fire is used up for this battle (2 heals)."); }
  else if (j.rebirth) { const g = att.jG || 0, pc = 0.1 + 0.05 * g; heal(att, pc); att.jG = 0; att.jRb = (att.jRb || 0) + 1;
    log(bt, s, "\u{1F525} Gilded Rebirth" + (g ? " uses " + g + " gemstone" + (g === 1 ? "" : "s") : "") + ": " + att.name + " heals " + P(pc) + "!", hpx(bt, s, att)); }
  if (j.word) { const w = p.word;
    if (w) { useWord(att, w); if (w === "GEM") defUp(att, 0.3, 2); if (w === "SUN") heal(att, 0.2); if (w === "WAVE") { att.shielded = 0.3; att.shN = 2; } if (w === "MAGIC") heal(att, 0.15);
      log(bt, s, "\u{1F30A} Wordsea Wonder spells " + w + "! " + WORDS[w] + ".", w === "SUN" || w === "MAGIC" ? hpx(bt, s, att) : null); }
    else log(bt, s, "\u{1F30A} Wordsea Wonder (no word to spell yet)."); }
}
/* A hit that would knock it out (once per battle) */
export function ko(bt, s, i, f) {
  if (f.jRev || !["cinemara", "symphoria", "pixelion", "faber"].includes(f.mech)) return;
  f.jRev = true;
  if (f.mech === "cinemara") { f.cur = Math.max(1, Math.round(f.hp * 0.2)); f.uxB = { p: 0.25 }; log(bt, s, "\u{1F308} ULTRA SPECIAL: Director's Cut! The battle rewinds and " + f.name + " is back with " + f.cur + " HP. Its next attack does +25%!", { sp: true, i, left: f.cur, max: f.hp }); }
  if (f.mech === "symphoria") { f.cur = Math.max(1, Math.round(f.hp * 0.3)); cleanse(f); f.jN = "FMR"; defUp(f, 0.2, 2); log(bt, s, "\u{1F308} ULTRA SPECIAL: Eternal Encore! " + f.name + " rises again with " + f.cur + " HP, all 3 Harmony Notes and +20% Defense!", { sp: true, i, left: f.cur, max: f.hp }); }
  if (f.mech === "faber") { f.cur = Math.max(1, Math.round(f.hp * 0.2)); cleanse(f); addGem(f, 2); log(bt, s, "\u{1F95A} LEGENDARY: Golden Rebirth! " + f.name + " curls into a jeweled golden egg… it shakes… CRACK! It bursts out in pastel gems and golden flames with " + f.cur + " HP and 2 gemstones!", { sp: true, rebirth: true, i, left: f.cur, max: f.hp }); }
  if (f.mech === "pixelion") { f.cur = Math.max(1, Math.round(f.hp * 0.3)); cleanse(f); while ((f.jS || []).length < 3) addStar(f); dmgUp(f, 0.2, 2); log(bt, s, "\u{1F308} ULTRA SPECIAL: Extra Life! " + f.name + " respawns with " + f.cur + " HP, a full set of Power-Up Stars and +20% Damage!", { sp: true, i, left: f.cur, max: f.hp }); }
}
/* After it takes damage: its low-HP ability (once per battle) */
export function hurt(bt, s, i, f) {
  if (!f || f.cur <= 0) return;
  const below = x => f.cur < f.hp * x, sp = (t, h) => log(bt, s, "\u{1F308} ULTRA SPECIAL: " + t, Object.assign({ sp: true }, h ? { i, left: f.cur, max: f.hp } : {}));
  if (f.mech === "linguara" && f.jUU && !f.jRes) { f.jRes = f.jUU; heal(f, 0.15); log(bt, s, "\u{1F30D} " + f.name + " heals 15% and now takes 25% less from " + f.jRes + " attacks.", { i, left: f.cur, max: f.hp }); }
  if (f.jHalf) return;
  if (f.mech === "vocationyx" && below(0.5)) { f.jHalf = true; heal(f, 0.2); cleanse(f); defUp(f, 0.15, 3); dmgUp(f, 0.15, 3); sp("Endless Possibilities! " + f.name + "'s compass heals 20%, clears bad effects and gives +15% Defense and Damage for 3 turns!", true); }
  if (f.mech === "epistolume" && below(0.5)) { f.jHalf = true; heal(f, 0.25); cleanse(f); f.shielded = 0.25; f.shN = 2; f.uxB = { p: 0.2 }; sp("Special Delivery! " + f.name + " heals 25%, clears bad effects, the next 2 hits on it do 25% less and its next attack does +20%!", true); }
  if (f.mech === "aurumane" && below(0.5)) { f.jHalf = true; f.jC = Math.min(5, (f.jC || 0) + 2); heal(f, 0.2); sp("Golden Savings! " + f.name + " gets 2 Fortune Coins (" + f.jC + "/5) and heals 20%!", true); }
  if (f.mech === "victorynx" && below(0.3)) { f.jHalf = true; heal(f, 0.2); f.jM = Math.min(5, (f.jM || 0) + 3); dmgUp(f, 0.25, 3); f.evade = 1; sp("Never Give Up! " + f.name + " heals 20%, gets 3 Momentum, +25% Damage for 3 turns and will dodge the next attack!", true); }
  if (f.mech === "libralion" && below(0.25)) { f.jHalf = true; heal(f, 0.3); cleanse(f); f.jCh = 5; defUp(f, 0.25, 2); sp("The Story Isn't Over! " + f.name + " heals 30%, jumps to Chapter V and gets +25% Defense!", true); }
  if (f.mech === "lexicorn" && below(0.4)) { f.jHalf = true; heal(f, 0.25); cleanse(f); giveMagic(f); dmgUp(f, 0.2, 3); sp("Ocean of Words! " + f.name + " heals 25%, gets the letters for MAGIC and +20% Damage for 3 turns!", true); }
}
/* End of each round */
export function endRound(bt) {
  ["A", "B"].forEach(s => (bt.team[s] || []).forEach((f, i) => {
    if (!f || !f.mech) return;
    if (f.jDm) { f.jDm = Object.assign({}, f.jDm, { n: f.jDm.n - 1 }); if (f.jDm.n <= 0) delete f.jDm; }
    if (f.jImm > 0) { cleanse(f); f.jImm -= 1; }
    if (f.jStun && f.jStun <= bt.round) f.jStun = 0;
    if (f.mech === "aurumane" && bt.active[s] === i && f.cur > 0) { f.jT = (f.jT || 0) + 1; if (f.jT % 2 === 0 && (f.jC || 0) < 5) { f.jC = (f.jC || 0) + 1; log(bt, s, "\u{1FA99} Golden Savings: " + f.name + " earns a Fortune Coin (" + f.jC + "/5)."); } }
  }));
}

/* ---------- the battle screen ---------- */
export function meter(f) {
  if (!f || !f.mech) return "";
  const dots = (n, max) => "●".repeat(n) + "○".repeat(Math.max(0, max - n));
  const m = {
    aurumane: () => "\u{1FA99} Fortune Coins " + dots(f.jC || 0, 5) + " (" + (f.jC || 0) + "/5" + (f.jC ? " · +" + Math.min(5, f.jC) * 5 + "% Defense" : "") + ")",
    victorynx: () => "⚡ Momentum " + dots(f.jM || 0, 5) + " (" + (f.jM || 0) + "/5)",
    symphoria: () => "\u{1F3B5} Harmony Notes: " + ["F", "M", "R"].map(k => (f.jN || "").includes(k) ? NOTE[k] : "○").join("  "),
    pixelion: () => "⭐ Power-Ups (" + (f.jS || []).length + "/3): " + ((f.jS || []).map(k => STARS[k]).join(", ") || "none yet"),
    libralion: () => "\u{1F4D6} Chapter " + CHAPTERS[f.jCh || 1],
    doodle: () => "\u{1F3A8} Palette: " + Object.keys(PAINT).map(k => (f.jP || "").includes(k) ? PAINT[k] : "○").join("  ") + ((f.jP || "").length >= 4 ? " · Masterpiece ready!" : ""),
    faber: () => "\u{1F48E} Gemstones " + dots(f.jG || 0, 3) + (f.jG ? " (+" + f.jG * 5 + "% Defense)" : "") + (f.jRev ? "" : " · \u{1F95A} Golden Rebirth ready"),
    lexicorn: () => "\u{1F524} Letter Bubbles (" + (f.jL || []).length + "/6): " + ((f.jL || []).join(" ") || "none yet")
  }[f.mech];
  const extra = (f.jDm ? " · \u{1F4AA} +" + P(f.jDm.p) + " Damage" : "") + (f.jStun ? " · \u{1F4AB} stunned" : "");
  return m || extra ? '<p class="jmeter">' + (m ? m() : "") + extra + "</p>" : "";
}
const UXN = u => !u ? "" : u.fx === "double" ? P(u.ch) + " chance to hit twice" : u.fx === "defdown" ? P(u.ch) + " chance to lower Defense" : u.fx === "evade" ? P(u.ch) + " chance to dodge the next attack"
  : u.fx === "burn" ? P(u.ch) + " chance to burn" : u.fx === "daze" ? P(u.ch) + " chance to weaken their next hit" : "";
// A short note under each attack button (slot 0–3)
export function moveNote(f, slot) {
  const j = (f.jm || [])[slot] || {}, u = slot === 0 ? f.ux && f.ux.main : slot === 1 ? f.ux && f.ux.alt : ((f.more || [])[slot - 2] || {}).ux, A = slot === 1 ? f.alt : slot > 1 ? ((f.more || [])[slot - 2] || {}).alt : null, bits = [];
  const ux = UXN(u); if (ux) bits.push(ux);
  if (A && A.heal) bits.push("heals " + P(A.heal) + " HP");
  if (j.stun) bits.push(P(j.stun) + " chance to stun");
  if (j.strip) bits.push(P(j.strip) + " chance to undo their power-ups");
  if (j.finale) bits.push(f.cur < f.hp * 0.3 ? "+25% NOW (below 30% HP)!" : "+25% when below 30% HP");
  if (j.trades) bits.push("a random career power");
  if (j.letters) bits.push("a random magic letter");
  if (j.cleanse) bits.push("clears bad effects");
  if (j.chroma) bits.push("a random color power");
  if (j.coin) bits.push("+1 Fortune Coin");
  if (j.fury) bits.push((f.jC || 0) ? "spends " + f.jC + " coins: +" + f.jC * 10 + "%" : "no coins saved yet");
  if (j.roar) bits.push("+20% Damage for 2 turns");
  if (j.finish) bits.push((f.jM || 0) ? "uses " + f.jM + " Momentum: +" + f.jM * 10 + "%" : "no Momentum yet");
  if (j.note) bits.push((f.jN || "").includes(j.note) ? "note already collected" : "adds the " + NOTE[j.note]);
  if (j.symph) bits.push((f.jN || "").length ? "plays " + (f.jN || "").length + " note" + ((f.jN || "").length === 1 ? "" : "s") : "no notes yet");
  if (j.star) bits.push((f.jS || []).length >= 3 ? "inventory full" : "gets a Power-Up Star");
  if (j.combo) bits.push((f.jS || []).length ? "uses " + (f.jS || []).length + " Power-Up" + ((f.jS || []).length === 1 ? "" : "s") : "no Power-Ups yet");
  if (j.chapter) bits.push("Chapter " + (f.jCh || 1) + " powers");
  if (j.paint) bits.push((f.jP || "").length >= 4 ? "palette full" : "adds a paint color");
  if (j.pastel) bits.push("a random paint power");
  if (j.master) bits.push((f.jP || "").length >= 4 ? "+30% NOW (all 4 colors)!" : "+30% with all 4 colors (" + (f.jP || "").length + "/4)");
  if (j.gem) bits.push((f.jG || 0) >= 3 ? "gems full" : "stores a gemstone");
  if (j.enamel) bits.push("Defense +" + P(j.enamel) + " for 2 turns");
  if (j.rebirth) bits.push((f.jRb || 0) >= 2 ? "no heals left" : "heals " + P(0.1 + 0.05 * (f.jG || 0)) + ((f.jG || 0) ? " (uses " + f.jG + " gems)" : "") + " · " + (2 - (f.jRb || 0)) + " left");
  if (j.letter) bits.push("+" + j.letter + " letter" + (j.letter === 1 ? "" : "s"));
  return bits.join(" · ");
}
