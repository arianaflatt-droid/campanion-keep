// Nudge messages: short, friendly "you're close!" notes at the top of a student's page.
// Each rule returns a nudge or null; the most useful few are shown (lower pri = shown first).
import { seasonOf, dayXP, simulate, GEAR, goalXP, arr5, esc, isHaunt, battleOn, nextAttack, companionOf, bossState } from "./game.js?v=20261218a";
import { azToday, brewLegLeft, feastLegLeft, gingerLegLeft, snowLegLeft, candyLegLeft, ghostEggLeft, BOSS2_LIST, boss2EggLeft, vaultLegLeft, pickleLeft, birthdayLeft, EVENTS, eventOpen, eventUnlocked, hasEvent, eventStreak, creature, family, azNow, pullsLeft, legendaryLeft, bankXP, LEVEL_XP, PULL_XP, hasStarter, owned, MAX_LEVEL, personalBoss } from "./collect.js?v=20261218a";
import { badgeState } from "./badges.js?v=20261218a";
import { mqReady } from "./morning.js?v=20261218a";
import { unthanked } from "./kindness.js?v=20261218a";
import { pettedToday } from "./bond.js?v=20261218a";
import { mealsReady } from "./meals.js?v=20261218a";
import { passReady } from "./pass.js?v=20261218a";
import { doorsLive, goldenReady, doorName } from "./doors.js?v=20261218a";

const MAX_SHOWN = 3;
const WEEKDAY = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4 };
const plural = (n, w) => n.toLocaleString() + " " + w + (n === 1 ? "" : "s");

export function nudges(st, cls, battles, students) {
  const kindN = students ? unthanked(st, students, cls).length : 0;
  const goal = goalXP(cls), sim = simulate(st, cls), c = companionOf(st), pet = esc(st.petName || (c && c.name) || "your companion");
  const d = WEEKDAY[azNow().day];                       // today as a school-day index (undefined on weekends)
  const hasToday = d != null && (arr5(st.xp, null)[d] != null || arr5(st.lunchXp, null)[d] != null);
  const today = hasToday ? dayXP(st, d) : null;
  const out = [];
  const add = (pri, icon, html, tab, dup, art) => out.push({ pri, icon, html, tab, dup, art });   // art = { img, sil, n, of } for the picture cards (Nov 19)   // dup = the Checklist already has a step for it

  if (kindN) out.push({ pri: 0, icon: "\u{1F48C}", html: "<b>" + (kindN === 1 ? "A classmate sent you a shout-out!" : kindN + " classmates sent you shout-outs!") + "</b> Read " + (kindN === 1 ? "it" : "them") + " on the Kindness Board.", tab: "pet" });
  { const n = mealsReady(st, cls); if (n) add(0, "\u{1F525}", "<b>" + (n === 1 ? "A meal is" : "Breakfast and lunch are") + " ready to cook!</b> Cook for " + pet + " in the Campfire Kitchen for a surprise boost.", "pet", 1); }
  // ---- Season Pass rewards waiting ----
  { const n = passReady(st, cls); if (n) add(0, "\u{1F39F}\uFE0F", "<b>" + (n === 1 ? "A Season Pass reward is" : n + " Season Pass rewards are") + " ready!</b> Claim " + (n === 1 ? "it" : "them") + " on the Season Pass tab.", "pass", 1); }
  // ---- Bonding meter: a daily pet ----
  if (!pettedToday(st)) add(4, "\u{1F43E}", "<b>Pet " + pet + " today</b> to fill a friendship heart and unlock new tricks!", "pet", 1);
  // ---- Morning Quest Board ----
  { const n = mqReady(st, cls); if (n) add(0, "\u{1F305}", "<b>" + (n === 1 ? "A morning quest is" : n + " morning quests are") + " ready!</b> Catch creatures, dig for treasure and more on the Morning Quest Board.", "morning", 1); }
  // ---- presents from earlier days' doors (approved after the day ended) ----
  if (doorsLive(cls)) {
    const t = azToday(), earlier = Object.keys(st.doors || {}).filter(x => x < t);
    const n = earlier.reduce((k, x) => k + Object.keys(st.doors[x] || {}).filter(i => i !== "g" && (st.doors[x][i] || {}).st === "ok").length + (goldenReady(st, cls, x) ? 1 : 0), 0);
    if (n) add(0, "\u{1F381}", "<b>You have " + (n === 1 ? "a present" : n + " presents") + " from an earlier day\u2019s doors!</b> Open " + (n === 1 ? "it" : "them") + " in " + esc(doorName()) + ".", "doors", 1);
  }
  // ---- today's XP ----
  if (today != null && today < goal) {
    const left = goal - today, lunchOpen = !(cls && cls.lunchBonus === false) && azNow().h < 12;
    add(sim.atRisk ? 0 : 1, sim.atRisk ? "⚠️" : "\u{1F3AF}",
      "You’re <b>" + left.toLocaleString() + " XP" + "</b> from " + goal + " today" + (sim.atRisk ? " — hit it to heal " + pet + " back to full health!" : lunchOpen ? ". Hit it <b>before lunch</b> for a bonus egg! \u2600\uFE0F" : ". You’ve got this!"), null, 1);
  } else if (today != null && today >= goal) {
    const nextEgg = PULL_XP - (today % PULL_XP);
    add(3, "\u{1F389}", "You hit " + goal + " today! Just <b>" + nextEgg.toLocaleString() + " more XP" + "</b> earns " + (today >= PULL_XP ? "another" : "an") + " egg.", "collect", 0, { img: "assets/egg-common.webp", n: PULL_XP - nextEgg, of: PULL_XP });
  } else if (sim.atRisk) {
    add(0, "⚠️", pet + " is at half health. Hit <b>" + goal + " XP</b> today to heal it!");
  } else if (!sim.alive && sim.capeReady) {
    add(0, "\u{1F9B8}", "You earned a Phoenix Feather! " + pet + " is on the way back.");
  } else if (!sim.alive) {
    add(0, "\u{1F4AA}", "Hit <b>" + goal + " XP</b> to earn a Phoenix Feather and bring " + pet + " back!");
  }

  // ---- streak gear ----
  const nextGear = GEAR.filter(g => !g.ghost && !g.turkey && !g.jingle && !g.frost && !g.heart && !g.lucky && !g.spring && !g.months && !sim.unlocked.includes(g.id)).sort((a, b) => a.streak - b.streak)[0];
  if (nextGear && sim.alive) {
    const need = Math.max(1, nextGear.streak - sim.hitRun);
    if (need <= 2) add(2, "\u{1F525}", "<b>" + plural(need, "more " + goal + " XP day") + "</b> in a row unlocks the <b>" + esc(nextGear.name) + "</b>!", "pet", 0, { img: nextGear.img || "assets/emoji/gear-" + nextGear.id + ".webp", n: nextGear.streak - need, of: nextGear.streak, streak: 1 });
  }

  // ---- Creature Collector ----
  if (hasStarter(st)) {
    if (birthdayLeft(st)) add(0, "\u{1F382}", "<b>Happy birthday!</b> Ms. Ariana sent you a birthday egg. Go hatch it!", "collect", 1);
    if ((Number(st.ultraEggs) || 0) > (Number(st.ultraUsed) || 0)) add(0, "\u{1F308}", "<b>ULTRA LEGENDARY egg!</b> You earned an Ultra egg. Go hatch it!", "collect", 1);
    if ((Number(st.trapLegEggs) || 0) + (Number(st.soloTrapLeg) || 0) > (Number(st.trapLegUsed) || 0)) add(0, "\u{1F308}", "<b>Your leprechaun trap paid off!</b> You have a Prismalotl egg waiting. Go hatch it!", "collect", 1);
    if ((Number(st.eggLegEggs) || 0) + (Number(st.soloEggLeg) || 0) > (Number(st.eggLegUsed) || 0)) add(0, "\u{1F95A}", "<b>Your Giant Egg is a masterpiece!</b> You have a Faberwing egg waiting. Go hatch it!", "collect", 1);
    if (vaultLegLeft(st)) add(0, "\u{1F48E}", "<b>Treasure Vault treasure!</b> You have a Sparkle Legendary egg waiting. Go hatch it!", "collect", 1);
    BOSS2_LIST.forEach(B => { if (boss2EggLeft(st, B)) add(0, B.icon, "<b>You helped beat the " + B.boss + " a 2nd time!</b> You got a " + B.boss + " egg. Go hatch it!", "collect", 1); });
    if (candyLegLeft(st)) add(0, "\u{1F36B}", "<b>You earned a special Candivora egg!</b> Go hatch it!", "collect", 1);
    if (snowLegLeft(st)) add(0, "\u2603\uFE0F", "<b>You earned a special Snowmorrow egg!</b> Go hatch it!", "collect", 1);
    if (gingerLegLeft(st)) add(0, "\u{1F36A}", "<b>You earned a special Gingermischief egg!</b> Go hatch it!", "collect", 1);
    if (feastLegLeft(st)) add(0, "\u{1F983}", "<b>You earned a special Cornucopia egg!</b> Go hatch it!", "collect", 1);
    if (brewLegLeft(st)) add(0, "\u{1F9EA}", "<b>Your Potion Team won Haunt-O-Ween!</b> You got a special Brewraith egg. Go hatch it!", "collect", 1);
    if (pickleLeft(st)) add(0, "\u{1F952}", "<b>Thanks for coming to the event!</b> Ms. Ariana sent you a special egg. Go hatch it!", "collect", 1);
    const eggs = pullsLeft(st, cls) + legendaryLeft(st);
    if (eggs) add(2, "\u{1F95A}", "You have <b>" + plural(eggs, "egg") + "</b> waiting to hatch!", "collect", 1);
    const bank = bankXP(st, cls), canLevel = Object.values(owned(st)).some(e => (e.lvl || 1) < MAX_LEVEL);
    if (canLevel && bank >= LEVEL_XP) add(4, "⬆️", "You have enough \u2728 Sparks to level up <b>" + plural(Math.floor(bank / LEVEL_XP), "time") + "</b>!", "collect", 1);
  }

  // ---- limited events (Duckarune, Hexaduck) ----
  if (hasStarter(st)) EVENTS.forEach(ev => {
    if (!eventOpen(ev, cls) || hasEvent(ev, st)) return;
    const nm = esc(creature(family(ev.fam).forms[0]).name);
    const evImg = creature(family(ev.fam).forms[0]).img;
    if (eventUnlocked(ev, st, cls)) add(1, ev.icon, "<b>" + nm + " is unlocked!</b> Your next egg has a 95% chance to be it.", "collect", 0, { img: evImg });
    else if (personalBoss(ev, cls)) add(2, ev.icon, "\u{1F512} Beat <b>your own Grinch-a-Duck</b> to unlock the limited <b>" + nm + "</b>!", "haunt", 0, { img: evImg, sil: 1 });
    else if (ev.boss) add(2, ev.icon, "\u{1F512} Defeat the <b>" + esc(ev.bossName) + "</b> with your class to unlock the limited <b>" + nm + "</b>!", "haunt", 0, { img: evImg, sil: 1 });
    else { const need = Math.max(1, ev.streak - eventStreak(ev, st, cls).current); add(1, ev.icon, "<b>" + plural(need, "more " + goal + " XP day") + "</b> in a row unlocks the limited <b>" + nm + "</b>!", "collect", 0, { img: evImg, sil: 1, n: eventStreak(ev, st, cls).current, of: ev.streak, streak: 1 }); }
  });

  // ---- closest badge (kept a mystery: just the hint) ----
  const close = badgeState(st, battles, cls).filter(b => !b.have && b.n > 0 && b.goal - b.n > 0)
    .map(b => Object.assign(b, { pct: b.n / b.goal })).sort((a, b) => b.pct - a.pct)[0];
  if (close && close.pct >= 0.5) {
    add(3, "\u{1F3C5}", "You’re <b>" + (close.goal - close.n).toLocaleString() + " away</b> from a mystery badge! <span class=\"muted\">Hint: " + esc(close.desc) + "</span>", "badges", 0, { img: close.img, sil: 1, n: close.n, of: close.goal });
  }

  // ---- Haunt-O-Ween / Gobble-Palooza ----
  if (battleOn(cls) && !(cls && cls.gshow && cls.gshow.on) && !bossState(cls, students).defeated) {
    const atk = nextAttack(st, cls).count;
    if (atk && !(cls && (cls.brewSolo || cls.feastSolo))) add(1, "⚔️", "You have <b>" + plural(atk, "attack") + "</b> ready for the " + seasonOf(cls).boss + "!", "haunt", 1);
  }

  return out.sort((a, b) => a.pri - b.pri).slice(0, MAX_SHOWN);
}

// 🏰 Nov 19: each reminder is a little parchment scroll: a picture (a mystery silhouette for badges and creatures not
// earned yet), the words, a gold progress tube when there's a count, and the wooden Go sign
const NUDGE_PIC = { "\u26A0\uFE0F": "assets/ui/ck/hp-heart.webp", "⚠️": "assets/ui/ck/hp-heart.webp", "\u{1F9B8}": "assets/ui/phoenix-feather.webp", "\u{1F4AA}": "assets/ui/phoenix-feather.webp",
  "\u{1F48C}": "assets/ui/ck/shoutout.webp", "\u{1F95A}": "assets/egg-common.webp", "\u{1F389}": "assets/egg-common.webp" };
export function nudgeCard(st, cls, battles, students) {
  const list = nudges(st, cls, battles, students).filter(n => !n.dup);   // Nov 19: shown on the Checklist, without what its steps already say
  if (!list.length) return "";
  return '<div class="nudges ckn" aria-live="polite">' + list.map(n => { const a = n.art || {}, img = a.img || NUDGE_PIC[n.icon];
    const pic = img ? '<span class="nudge-pic' + (a.sil ? " sil" : "") + '"><img src="' + esc(img) + '" alt="" onerror="this.style.visibility=\'hidden\'">' + (a.sil ? "<b>?</b>" : "") + "</span>" : '<span class="nudge-i" aria-hidden="true">' + n.icon + "</span>";
    const bar = a.of ? '<span class="nudge-bar"><span style="width:' + Math.max(4, Math.min(100, (Number(a.n) || 0) / a.of * 100)) + '%"></span><b>' + Math.min(a.n || 0, a.of).toLocaleString() + " / " + a.of.toLocaleString() + (a.streak ? " days in a row" : "") + "</b></span>" : "";
    return '<div class="nudge">' + pic + '<span class="nudge-t">' + n.html + bar + "</span>" +
      (n.tab ? '<button class="nudge-go" data-tab="' + n.tab + '"><span>Go</span></button>' : "") + "</div>"; }).join("") + "</div>";
}
