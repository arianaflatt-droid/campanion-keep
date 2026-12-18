import { newlyEarned, badgeById, fullWeekCount, bestFullWeekRun } from "./badges.js?v=20261218c";
import { questTracker, questTeacherClick, questTeacherChange, questPrizeClick, questNeedPics, questPrizeRows, qPicOf } from "./quest-ui.js?v=20261218b";
import { onTradeClick, onTradeChange, onTradeReady, settleTrades } from "./trade-ui.js?v=20261218b";
import { cpEarnedCalc } from "./room.js?v=20261218a";
import { TEAM_EVENTS, EVENT_LIST, PER_XP, eventOn, teams as tevTeams, teamOf as tevTeamOf, teamDay, recipeChanged, brewRewards, standings as tevStandings, topTeams, brewCount, legField, topField, SUB_NAMES, subFor } from "./teams.js?v=20261218a";
import { rewardFor, vaultPrizeFor, wkGoalOf, wkShare, ringDay, hasSwap, portalDay, addDays as pdAdd, fullFloor, realDay, weekGoalAt } from "./doors.js?v=20261218a";
import { isTeacherCheck, GOAL_SUBJECTS, DOOR_DEFAULT, DOOR_GATE, DOOR_NAMES, doorsFor, doorsLive, autoDoors, FAST_RING, waitingDoors, doorXPRows, REWARD_XP, WEEK_DOOR_XP, weekKey, weekGoal, autoWeekGoal, weekTotal, histWeekTotal, mondayOf, VAULT_XP, vaultMet, subReq, subRuleOn, SUB_DAY, addDays } from "./doors.js?v=20261218a";
import { collectorTab, overlays as collectorOverlays, onClick as collectorClick, isBusy as collectorBusy, battleShowing } from "./collector-ui.js?v=20261218d";
import {
  newsHTML, boostOn, boostHTML, countdownHTML, applyDisplayNames, displayNames, firstLast, companionOf, DAYS, SHORT, ROSTER, ITEMS, GEAR, BANNER, byId, esc, arr5, five, recordedDays, goalXP,
  boss2Of, boss2Prize, simulate, wornItem, tier, boardDay, sidekickToday, keepHTML, itemArt, isHaunt, battleOn, candyOf, CANDY_FULL, weekCandy, weekCandyBefore, battleHTML, bossState, ghostUnlocked, STORE, candyLeft, storeArt, dmgOf, baseDamage,
  bucketState, bucketHTML, finalizePreview, dateOfDay, BUCKET_PER_MISS, WHEEL, PRIZES,
  checkVersion, APP_V, hitOn, carryRun, weekCut, gearInSeason, eventMode, isGobble, setSeason, SEASON, seasonOf, SEASONS, GOBBLE_FROM, GOBBLE_TO, turkeyUnlocked, isJingle, isFrost, isHeart, heartUnlocked, isLucky, luckyUnlocked, isSpring, springUnlocked, shieldMarks, SHIELD_MAX, saveProblems, yetiUnlocked, wallMarks, WALL_BLOCK, BOSS_START_HP, JINGLE_FROM, JINGLE_TO, grinchUnlocked, SIDEKICKS
} from "./game.js?v=20261218a";
import { MQ_CUTOFF } from "./morning.js?v=20261218a";
import { kindAdmin } from "./kindness.js?v=20261218a";
import { partyAdmin, partyAction, partyBanner, partyTicker, toggleMusic, partyClick, partySync, p120On, p60On } from "./party.js?v=20261218a";
import { miniAdmin, miniAction, miniBanner, miniSync } from "./mini.js?v=20261218a";
import { surpriseAdmin, surpriseAction, shoutTicker, surpriseBaseFill } from "./surprise.js?v=20261218a";
import { passAdmin } from "./pass.js?v=20261218c";
import { MOVES, pickleLeft, staleBattle, EVENTS, eventOpen, tradeOpen, birthdayLeft, teacherPlayer, teacherReward, TEACHER_XP_PER_MISS, hasStarter, duckWindow, duckOpen, azToday, azNow, xpTotal, pullsLeft, legendaryLeft, bankXP, ownedFams, seenSet, arenaOpen, ARENA_HOURS, CREATURES, family, creature, formOf, ULTRA_FAMS, CLUB_ULTRA_FAMS } from "./collect.js?v=20261218a";
import { watchSecret, secretRef, talkRef, watchTalk, weekPicFor, watchWeekPics } from "./db.js?v=20261218b";
import { WEEK_PIC_IDS, warmBgNow, nxWatch } from "./mmextra.js?v=20261218c";
import { talkCard, talkSync } from "./talk.js?v=20261218a";
import { shoutCard, shoutSync, setShoutMode } from "./shout.js?v=20261218b";
import { mxScreen, mxSetup, mxReminder, mxConsole } from "./mmextra.js?v=20261218c";
import { hasIntro, playIntro } from "./intro.js?v=20261216h";
import { catchUpTab, cuConsole } from "./catchup.js?v=20261218a";   // 📝 Dec 14: Catch-Up Notes
import { domeTeamCard, domeTeamReminder, domeConsole } from "./dome.js?v=20261218a";
import { fsSetupHTML, fsConsole } from "./fashion.js?v=20261218a";
import { brConsole, brSync } from "./bracket.js?v=20261218a";
import { dcConsole, dcShowing, dcScreen } from "./dchal.js?v=20261218a";
import { wcCard, wcConsole, wcPull, wcOn, wcPage } from "./wcup.js?v=20261218a";
import { incAdmin, incConsole, incScreen, incRevealSync, incOn, incAnn, incKey, aucSetPics, aucPic, aucLotPic, AUC_AUTO } from "./incentive.js?v=20261218c";   // 🏆 Dec 7: Weekly Incentive
import { pjScreenSync, pjCard, pjConsole, pjRkGlance, pjOn, PJ_PIC_IDS, rkNeedsLink, mgSetupCard } from "./projector.js?v=20261218b";   // 📺 Dec 4: Projector mode
import { mmState, mmStartCard, mmBar, mmScreenChip, mmNewsScreen, newsPopSync, battleKind, launchedToday, MM_NAME } from "./modes.js?v=20261218c";
import { kdDiveWatch, kdDiveTest } from "./divewatch.js?v=20261218a";
import { secretAdmin, secretClick, autoPick, secretBanner } from "./secret.js?v=20261218a";
import { watchLive, feederKeyRef, watchRewardPics, watchRewardPic, rewardPicRef, newBattleRef, newsPicRef, watchNewsPics, newsPicFor } from "./db.js?v=20261218b";
import { allNews, newsAdminHTML } from "./news.js?v=20261218a";
import { nebbleAdmin } from "./pets.js?v=20261218a";
import { mapAdmin } from "./readmap.js?v=20261218a";
import { flameAdmin } from "./streakpass.js?v=20261218i";   // 🔥 Dec 18: flame names
import { limitlessAdmin, limitlessTeacherClick, limitlessTeacherChange, lgPrizeRows, lgPicOf, lgAutoMark, monthName as lgMonthName } from "./limitless.js?v=20261218i";   // ♾️ Dec 18: monthly Limitless Goals
import { puddleAdmin } from "./puddle.js?v=20261218a";   // ☔ April: Puddle Jump
import { wheelTab, wheelClick } from "./subwheel.js?v=20261218b";
import { tbRequestsCard, tbInvite, tbToSettle, tbSetTrades } from "./teachbattle.js?v=20261218a";
import { noteDrop, takeBackPlan, dropCard, vaultTakePlan, openDrops, restoreDrop } from "./clawback.js?v=20261218a";
import { scAdmin } from "./sparkday.js?v=20261218a";
import { wheelSync, dailyPool, weeklyPool, makeSpin, WS_WEEKLY, testSpin, winnerOf, wsPicked, owedList } from "./wheel.js?v=20261218b";
import { showdownSync, openShowdown, sdState, sdLine, SD_OFF } from "./showdown.js?v=20261214x";
import { lvlSync, lvlCard } from "./lvlup.js?v=20261218a";
import { spinPrizeRef, newSpinPrizeRef, watchSpinPrizes, snapsAt } from "./db.js?v=20261218b";
import { rewardAdmin, rgWaiting, rgOf, shrinkImage, needPicList } from "./weekgoal.js?v=20261218a";
import { soloAdmin, soloCfg, soloOn, BREW as SOLO_BREW, GOAL_ING as SOLO_GOAL } from "./solobrew.js?v=20261218a";
import { feederLink } from "./feeder.js?v=20261214x";
import { glanceTab } from "./glance.js?v=20261218b";   // 👀 Dec 2: the At a glance tab
import { firebaseConfig, CLASS_ID } from "./firebase-config.js?v=20261214x";
import { watchTrades, watchBattles,
  configured, auth, classRef, studentRef, newStudentRef, isTeacherEmail, watchClass, watchStudents,
  teacherSignIn, onAuthStateChanged, signOut, setDoc, updateDoc, deleteDoc, writeBatch, db, changeBattle, battleRef, tradeRef, watchSeats, watchCards, deleteField
} from "./db.js?v=20261218b";
import { G, guardCard, guardClick, guardInput, autoSnap, personalLink, syncCards } from "./guard.js?v=20261218c";
import { lockCard, lockClick } from "./lock.js?v=20261218a";
import { revengeAdmin, revengeAction } from "./revenge.js?v=20261218a";
import { heistAdmin, heistAction } from "./heist.js?v=20261218a";
import { gshowAdmin, gshowAction, gsOn, gsBossState, gsClass, GS_OUTFIT, gsScreen, gsMsMissing, gsMsReached } from "./gshow.js?v=20261218a";
import { calendarCard, calendarEdit, autoExcuse } from "./calendar.js?v=20261218a";
import { axoAdmin } from "./axolotl.js?v=20261218a";
import { kdAdmin } from "./kingdom.js?v=20261218a";
import { clubsAdmin, clubUpload, clubPicks, pickChange } from "./clubs.js?v=20261218a";
import { planetAdmin, keepLaunchWatch, pjMinsNow, rocketSync } from "./planet.js?v=20261218b";
import { galTeacherCard, galTeacher } from "./gallery.js?v=20261218b";
import { soloScreenSync, soloScreenOpenNow, soloScreenOpen, soloScreenClose } from "./soloscreen.js?v=20261218a";
import { recessAdmin, recessAction } from "./playground.js?v=20261218a";
import { rosterAdmin, rosterPreview, okEmail } from "./roster.js?v=20261218b";
import { rosterList, rosterSave, seatsOnce, removeLinkSeats, myAccess, saveClassDir, createClass, adminList, setAdmin, isBuiltInAdmin, switchClass } from "./db.js?v=20261218b";

/* ================= state ================= */
const CONSOLE_V = "dec18j";   // Nov 19: which console update is loaded (shown under the Guide tab)
let user = null, cls = null, clsLoaded = false, students = [], studentsLoaded = false;
// 📺 Nov 16: "?screen=1" = the student screen tab (projected). It only watches and shows; the console tab does all the saving.
let lastScreenHTML = "";   // 📺 Nov 30: see screenPatch
const SCREEN = (() => { try { return new URLSearchParams(location.search).has("screen"); } catch (e) { return false; } })();
// 📺 Dec 4: "?screen=1&pjev=meter" = the event drawn inside the Projector page's big frame (no pop-ups or flyovers of its own: the projector page plays those)
const PJEV = (() => { try { return SCREEN ? new URLSearchParams(location.search).get("pjev") || "" : ""; } catch (e) { return ""; } })();
if (PJEV && typeof document !== "undefined") document.documentElement.classList.add("pjframe");
let mode = "boot";           // boot | noconfig | signin | denied | setup | guide | class | battle
let day = todayIndex();
const busy = {};
let flashMsg = null, flashTimer = null, flashOk = false;
let ctab = (() => { try { const t = localStorage.getItem("ck-ctab") || "daily"; return t === "wheel" ? "daily" : t; } catch (e) { return "daily"; } })();   // the Wheel tab was removed Nov 4
let unsub = [], battles = [], trades = [], badgeWriting = false;

function todayIndex() { const d = new Date().getDay(); return d >= 1 && d <= 5 ? d - 1 : 0; }
function blankStudent(name, order) {
  return { name, order, companionId: null, petName: "", equipped: null, sidekick: "axolotl",
    status: five(""), xp: five(null), lunchXp: five(null), early: five(false), items: [],
    candyBank: 0, attacks: five(false), attackTotal: 0 };
}
// Every student list in the console is alphabetical by first name, then last name.
function byAlpha(a, b) { return String(a.fullName || a.name).localeCompare(String(b.fullName || b.name), undefined, { sensitivity: "base" }); }
function sOf(id) { return students.find(s => s.id === id); }
// Any error while clicking in the Collector (battles, trades) shows on screen instead of failing silently.
function showErr(e) { console.error(e); flash("Something went wrong \u2014 " + ((e && (e.code || e.message)) || e) + ". Tell Ms. Ariana!"); }
// Any button that breaks shows a message instead of silently doing nothing.
addEventListener("unhandledrejection", ev => showErr(ev.reason));
addEventListener("error", ev => { if (ev.error) showErr(ev.error); });
function flash(msg) { flashMsg = msg; flashOk = /^(\u{1F504} Re-pulled|Saved|Roster saved|New week|Haunt|\u{1F983} Gobble|\u{1F384} Jingle|\u2744\uFE0F Frostbite|\u{1F498} Sweetheart|Added|Everyone in that file)/u.test(msg); render(); clearTimeout(flashTimer); flashTimer = setTimeout(() => { flashMsg = null; render(); }, 6000); }
async function patch(id, data) {
  const s = sOf(id); if (s) Object.assign(s, data);
  render();
  try { await updateDoc(studentRef(id), data); } catch (e) { flash("Couldn’t save — " + (e.code || e.message)); }
}
/* Gobble-Palooza: on from GOBBLE_FROM to GOBBLE_TO. The console turns it on (once) the first time it's opened in
   November and off once November is over. The teacher can still flip it by hand. */
let autoBusy = false;
function autoGobble() {
  if (!cls || autoBusy || !studentsLoaded || cls.frost || cls.heart || cls.lucky || cls.spring) return;   // Frostbite Festival and Sweetheart Showdown are switched by hand and wins over the others
  const t = azToday(), yr = GOBBLE_FROM.slice(0, 4), jy = JINGLE_FROM.slice(0, 4);
  // Jingle Jam: all of December, the same way.
  if (t >= JINGLE_FROM && t <= JINGLE_TO && !cls.jingle && cls.jingleAuto !== jy) { autoBusy = true; jingleOn().finally(() => { autoBusy = false; }); return; }
  if (t > JINGLE_TO && cls.jingle && cls.jingleAuto === jy) { autoBusy = true; updateDoc(classRef, { jingle: false, jingleAuto: jy + "-done" }).catch(() => {}).finally(() => { autoBusy = false; }); return; }
  if (t >= GOBBLE_FROM && t <= GOBBLE_TO && !cls.gobble && cls.gobbleAuto !== yr) { autoBusy = true; gobbleOn().finally(() => { autoBusy = false; }); }
  else if (t > GOBBLE_TO && cls.gobble && cls.gobbleAuto === yr) { autoBusy = true; updateDoc(classRef, { gobble: false, gobbleAuto: yr + "-done" }).catch(() => {}).finally(() => { autoBusy = false; }); }
}
// Whose candy is it right now? Haunt-O-Ween badge totals are only saved from Haunt-O-Ween candy.
const hauntCandy = () => isHaunt(cls) || !(cls.gobbleSince || cls.jingleSince || cls.frostSince || cls.heartSince);
// Turning Gobble-Palooza on: Haunt-O-Ween goes off, everyone's corn starts at 0, a fresh Turducken and an empty cornucopia.
// Spins, extra attacks and pies/brews they already own carry over. Haunt-O-Ween badge totals are saved first.
async function gobbleOn() {
  const b = bossState(cls, students), batch = writeBatch(db);
  batch.update(classRef, { gobble: true, haunt: false, jingle: false, frost: false, heart: false, lucky: false, spring: false, doorsOn: false, gobbleSince: azToday(), gobbleAuto: GOBBLE_FROM.slice(0, 4),
    bucketEarned: 0, bucketSpent: 0, bossHP: BOSS_START_HP, bossBase: b.total, bossBaseHits: b.totalHits, bossHealed: 0 });
  students.forEach(s => batch.update(studentRef(s.id), { candyBank: -weekCandy(s), candySpent: 0, candyBonus: 0, stolen: 0,
    candyBest: Math.max(Number(s.candyBest) || 0, hauntCandy() ? candyOf(s) : 0),
    spentBest: Math.max(Number(s.spentBest) || 0, hauntCandy() ? Number(s.candySpent) || 0 : 0),
    stolenBest: Math.max(Number(s.stolenBest) || 0, hauntCandy() ? Number(s.stolen) || 0 : 0) }));
  try { await batch.commit(); if (mode === "battle") mode = "guide"; flash("\u{1F983} Gobble-Palooza is on!"); } catch (e) { flash("Couldn’t turn on Gobble-Palooza — " + e.code); }
}
// Turning Jingle Jam on: the other modes go off, everyone's presents start at 0, a fresh Grinch-a-Duck and an empty Grinch's Sack.
// 🎄 Nov 21 (Ms. Ariana): a short month (Dec 1–11), so the Grinch-a-Duck starts with 8,000 health
async function jingleOn() {
  const b = bossState(cls, students), batch = writeBatch(db);
  batch.update(classRef, { jingle: true, gobble: false, haunt: false, frost: false, heart: false, lucky: false, spring: false, doorsOn: true, jingleSince: azToday(), jingleAuto: JINGLE_FROM.slice(0, 4),
    bucketEarned: 0, bucketSpent: 0, bossHP: 8000, bossBase: b.total, bossBaseHits: b.totalHits, bossHealed: 0 });
  students.forEach(s => batch.update(studentRef(s.id), { candyBank: -weekCandy(s), candySpent: 0, candyBonus: 0, stolen: 0,
    candyBest: Math.max(Number(s.candyBest) || 0, hauntCandy() ? candyOf(s) : 0),
    spentBest: Math.max(Number(s.spentBest) || 0, hauntCandy() ? Number(s.candySpent) || 0 : 0),
    stolenBest: Math.max(Number(s.stolenBest) || 0, hauntCandy() ? Number(s.stolen) || 0 : 0) }));
  try { await batch.commit(); if (mode === "battle") mode = "guide"; flash("\u{1F384} Jingle Jam is on!"); } catch (e) { flash("Couldn’t turn on Jingle Jam — " + e.code); }
}
// Turning Frostbite Festival on: the other modes go off, everyone's snowflakes start at 0, a fresh Abominable Snowlotl
// (12,000 health, 25 per snowball) and no snow wall yet. Frozen Doors come on too.
async function frostOn() {
  const fresh = Object.assign({}, cls, { bossDmg: 25 }), b = bossState(fresh, students), batch = writeBatch(db);
  batch.update(classRef, { frost: true, jingle: false, gobble: false, haunt: false, heart: false, lucky: false, spring: false, doorsOn: true, frostSince: azToday(),
    bossHP: BOSS_START_HP, bossDmg: 25, bucketEarned: 0, bucketSpent: 0, bossBase: b.total, bossBaseHits: b.totalHits, bossHealed: 0, wallMark: 0, wallAt: 0, wallAbs: 0 });
  students.forEach(s => batch.update(studentRef(s.id), { candyBank: -weekCandy(s), candySpent: 0, candyBonus: 0, stolen: 0,
    candyBest: Math.max(Number(s.candyBest) || 0, hauntCandy() ? candyOf(s) : 0),
    spentBest: Math.max(Number(s.spentBest) || 0, hauntCandy() ? Number(s.candySpent) || 0 : 0),
    stolenBest: Math.max(Number(s.stolenBest) || 0, hauntCandy() ? Number(s.stolen) || 0 : 0) }));
  try { await batch.commit(); if (mode === "battle") mode = "guide"; flash("\u2744\uFE0F Frostbite Festival is on!"); } catch (e) { flash("Couldn\u2019t turn on Frostbite Festival \u2014 " + e.code); }
}
// Turning Sweetheart Showdown on: the other modes go off, everyone's candy hearts start at 0, a fresh Heartbreaker-otl
// (12,000 health) and an empty candy jar. Mailbox Doors come on too.
async function heartOn() {
  const b = bossState(cls, students), batch = writeBatch(db);
  batch.update(classRef, { heart: true, lucky: false, spring: false, frost: false, jingle: false, gobble: false, haunt: false, doorsOn: true, heartSince: azToday(),
    bossHP: BOSS_START_HP, bucketEarned: 0, bucketSpent: 0, bossBase: b.total, bossBaseHits: b.totalHits, bossHealed: 0 });
  students.forEach(s => batch.update(studentRef(s.id), { candyBank: -weekCandy(s), candySpent: 0, candyBonus: 0, stolen: 0,
    candyBest: Math.max(Number(s.candyBest) || 0, hauntCandy() ? candyOf(s) : 0),
    spentBest: Math.max(Number(s.spentBest) || 0, hauntCandy() ? Number(s.candySpent) || 0 : 0),
    stolenBest: Math.max(Number(s.stolenBest) || 0, hauntCandy() ? Number(s.stolen) || 0 : 0) }));
  try { await batch.commit(); if (mode === "battle") mode = "guide"; flash("\u{1F498} Sweetheart Showdown is on!"); } catch (e) { flash("Couldn\u2019t turn on Sweetheart Showdown \u2014 " + e.code); }
}
async function toggleHeart() {
  if (!isHeart(cls)) { await heartOn(); return; }
  try { await updateDoc(classRef, { heart: false }); if (mode === "battle") mode = "guide"; flash("Saved \u2014 Sweetheart Showdown is off."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); }
}
// 🍀 Turning the Lucky Leprechaun Hunt on: the other modes go off, everyone's coins start at 0, a fresh Lepre-quack
// (12,000 health) and an empty Pot of Gold. Rainbow Doors come on too.
async function luckyOn() {
  const b = bossState(cls, students), batch = writeBatch(db);
  batch.update(classRef, { lucky: true, spring: false, heart: false, frost: false, jingle: false, gobble: false, haunt: false, doorsOn: true, luckySince: azToday(),
    bossHP: BOSS_START_HP, bucketEarned: 0, bucketSpent: 0, bossBase: b.total, bossBaseHits: b.totalHits, bossHealed: 0 });
  students.forEach(s => batch.update(studentRef(s.id), { candyBank: -weekCandy(s), candySpent: 0, candyBonus: 0, stolen: 0,
    candyBest: Math.max(Number(s.candyBest) || 0, hauntCandy() ? candyOf(s) : 0),
    spentBest: Math.max(Number(s.spentBest) || 0, hauntCandy() ? Number(s.candySpent) || 0 : 0),
    stolenBest: Math.max(Number(s.stolenBest) || 0, hauntCandy() ? Number(s.stolen) || 0 : 0) }));
  try { await batch.commit(); if (mode === "battle") mode = "guide"; flash("\u{1F340} The Lucky Leprechaun Hunt is on!"); } catch (e) { flash("Couldn\u2019t turn on the Lucky Leprechaun Hunt \u2014 " + e.code); }
}
// 🥚 April: Hoppalotl's Egg Hunt. Same as the Lucky Hunt: fresh Hoppalotl (12,000), an empty Egg Basket, no Egg Shield yet, Egg Nest Doors on.
async function springOn() {
  const b = bossState(cls, students), batch = writeBatch(db);
  batch.update(classRef, { spring: true, lucky: false, heart: false, frost: false, jingle: false, gobble: false, haunt: false, doorsOn: true, springSince: azToday(),
    bossHP: BOSS_START_HP, bucketEarned: 0, bucketSpent: 0, bossBase: b.total, bossBaseHits: b.totalHits, bossHealed: 0, shieldBuilt: 0, shieldAt: 0, shieldAbs: 0, shieldMark: 0 });
  students.forEach(s => batch.update(studentRef(s.id), { candyBank: -weekCandy(s), candySpent: 0, candyBonus: 0, stolen: 0,
    candyBest: Math.max(Number(s.candyBest) || 0, hauntCandy() ? candyOf(s) : 0),
    spentBest: Math.max(Number(s.spentBest) || 0, hauntCandy() ? Number(s.candySpent) || 0 : 0),
    stolenBest: Math.max(Number(s.stolenBest) || 0, hauntCandy() ? Number(s.stolen) || 0 : 0) }));
  try { await batch.commit(); if (mode === "battle") mode = "guide"; flash("\u{1F95A} Hoppalotl\u2019s Egg Hunt is on!"); } catch (e) { flash("Couldn\u2019t turn on Hoppalotl\u2019s Egg Hunt \u2014 " + e.code); }
}
async function toggleSpring() {
  if (!isSpring(cls)) { await springOn(); return; }
  try { await updateDoc(classRef, { spring: false }); if (mode === "battle") mode = "guide"; flash("Saved \u2014 Hoppalotl\u2019s Egg Hunt is off."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); }
}
async function toggleLucky() {
  if (!isLucky(cls)) { await luckyOn(); return; }
  try { await updateDoc(classRef, { lucky: false }); if (mode === "battle") mode = "guide"; flash("Saved \u2014 the Lucky Leprechaun Hunt is off."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); }
}
async function toggleFrost() {
  if (!isFrost(cls)) { await frostOn(); return; }
  try { await updateDoc(classRef, { frost: false }); if (mode === "battle") mode = "guide"; flash("Saved \u2014 Frostbite Festival is off."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); }
}
async function toggleJingle() {
  if (!isJingle(cls)) { await jingleOn(); return; }
  try { await updateDoc(classRef, { jingle: false }); if (mode === "battle") mode = "guide"; flash("Saved \u2014 Jingle Jam is off."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); }
}
// 🔄 Start everyone's event currency at 0 (Nov 2). Today's XP still counts; this week's earlier days, the bank, bonuses, steals and spending reset.
function resetCurHTML() {
  const S = seasonOf(cls);
  if (busy.curReset) return '<div class="banner bad" style="margin-top:10px;">Set every student\u2019s ' + esc(S.cur) + " to 0? Anything left over from the last event (and " + esc(S.cur) + " earned earlier this week) goes away. Spins and items they already bought stay. Today\u2019s XP still counts." +
    '<div class="row" style="margin-top:8px;gap:8px;"><button class="btn small danger" data-act="curResetOk">Yes, start everyone at 0</button><button class="btn ghost small" data-act="curResetNo">Cancel</button></div></div>';
  return '<div class="row" style="margin-top:10px;gap:8px;align-items:center;"><button class="btn ghost small" data-act="curReset">\u{1F504} Start everyone at 0 ' + esc(S.cur) + "</button><span class=\"muted small\">Use this if last event\u2019s " + "currency carried over into this one.</span></div>";
}
async function curReset() {
  const batch = writeBatch(db), today = azToday();
  students.forEach(s => batch.update(studentRef(s.id), { candyBank: -weekCandyBefore(s, today), candySpent: 0, candyBonus: 0, stolen: 0 }));
  try { await batch.commit(); flash("Saved \u2014 everyone\u2019s " + seasonOf(cls).cur + " starts at 0."); } catch (e) { flash("Couldn\u2019t reset \u2014 " + e.code); }
}
// 🕵️ Secret Students: pick today's 3 when the console has everything loaded (once per day; teacher-only doc)
let secretDoc = {}, secretLoaded = false, secretBusy = false;
function secretSave(up) { const d = JSON.parse(JSON.stringify(secretDoc || {})); d.days = d.days || {}; Object.keys(up).forEach(k => { if (k.startsWith("days.")) d.days[k.slice(5)] = up[k]; else d[k] = up[k]; }); return setDoc(secretRef, d); }
// 📅 School calendar: excuse everyone on this week's break days (calendar.js). Runs after loads; writes only what changed.
let excuseTimer = null, excusing = false;
function excuseSoon() { clearTimeout(excuseTimer); excuseTimer = setTimeout(runExcuse, 1500); }
async function runExcuse() {
  if (excusing || !cls || !studentsLoaded) return;
  const ups = autoExcuse(students, cls); if (!ups.length) return;
  excusing = true;
  try { const batch = writeBatch(db); ups.forEach(([id, up]) => { const d = {}; Object.keys(up).forEach(k => { d[k] = up[k] === null ? deleteField() : up[k]; }); batch.update(studentRef(id), d); }); await batch.commit(); }
  catch (e) { console.error("auto-excuse", e); } finally { excusing = false; }
}
function secretAuto() {
  if (!secretLoaded || !clsLoaded || !studentsLoaded || !cls || secretBusy) return;
  const up = autoPick(students, cls, secretDoc); if (!up) return;
  secretBusy = true;
  Promise.all([up.sec ? secretSave(up.sec) : null, up.cls ? updateDoc(classRef, up.cls) : null])
    .catch(e => flash("Couldn\u2019t pick Secret Students \u2014 " + (e.code || e.message))).finally(() => { secretBusy = false; });
}
function secretCtx() {
  return { cls, students, sec: secretDoc, cur: SEASON.cur || "corn", flash, render, updSecret: secretSave,
    updClass: up => updateDoc(classRef, up), updStudent: (id, up) => updateDoc(studentRef(id), up) };
}
async function toggleGobble() {
  if (!isGobble(cls)) { await gobbleOn(); return; }
  try { await updateDoc(classRef, { gobble: false }); if (mode === "battle") mode = "guide"; flash("Saved \u2014 Gobble-Palooza is off."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); }
}
async function toggleHaunt() {
  if (!isHaunt(cls) && students.some(s => Number(s.candyBank) > 0 || Number(s.candyBonus) > 0 || Number(s.stolen) > 0)) { busy.hauntAsk = true; render(); return; }
  if (!isHaunt(cls)) { await hauntOn(true); return; }
  try { await updateDoc(classRef, { haunt: false }); if (mode === "battle") mode = "guide"; flash("Saved \u2014 Haunt-O-Ween Mode is off."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); }
}
// Turning Haunt-O-Ween Mode on. fresh = everyone's stacked candy goes back to 0.
async function hauntOn(fresh) {
  const batch = writeBatch(db);
  const since = azToday();   // Hexaduck's streak counts from the day Haunt-O-Ween Mode is turned on
  batch.update(classRef, fresh ? { haunt: true, gobble: false, jingle: false, frost: false, heart: false, lucky: false, spring: false, doorsOn: false, hauntSince: since, bucketEarned: 0, bucketSpent: 0 } : { haunt: true, gobble: false, jingle: false, frost: false, heart: false, lucky: false, spring: false, doorsOn: false, hauntSince: since });
  if (fresh) students.forEach(s => batch.update(studentRef(s.id), { candyBank: -weekCandy(s), candySpent: 0, candyBonus: 0, stolen: 0,
    // keep each student's best totals so Haunt-O-Ween badges they earned stay earned
    candyBest: Math.max(Number(s.candyBest) || 0, candyOf(s)), spentBest: Math.max(Number(s.spentBest) || 0, Number(s.candySpent) || 0), stolenBest: Math.max(Number(s.stolenBest) || 0, Number(s.stolen) || 0) }));
  try { await batch.commit(); flash("Haunt-O-Ween Mode is on!"); } catch (e) { flash("Couldn’t change that — " + e.code); }
}
function studentLink(id) {
  const u = new URL("student.html", location.href);
  if (id) u.searchParams.set("s", id);
  if (CLASS_ID !== "my-class") u.searchParams.set("c", CLASS_ID);   // preview opens the right class
  return u.toString();
}

// Public cards: a few seconds after the class changes, bring every card up to date (only changed ones are written).
let cardT = null;
function cardSoon() { clearTimeout(cardT); cardT = setTimeout(() => { if (studentsLoaded) syncCards(students); }, 2500); }

/* ================= 🏫 school setup (Nov 6, Step B) ================= */
let ACCESS = { admin: false, classes: [] }, regTried = false;
const myDir = () => ACCESS.classes.find(c => c.id === CLASS_ID) || null;
export const teacherNameOf = () => (cls && cls.teacherName) || (myDir() && myDir().teacherName) || "";
// Admin opening a class that isn't in the class list yet (Ms. Ariana's original class): add it, with her as its teacher.
function registerClass(c) {
  if (regTried || !c || !ACCESS.admin || myDir() || !user) return; regTried = true;
  const dir = { className: c.className || CLASS_ID, teacherName: c.teacherName || (CLASS_ID === "my-class" ? "Ms. Ariana" : ""), teachers: CLASS_ID === "my-class" ? [String(user.email).toLowerCase()] : [] };
  saveClassDir(CLASS_ID, dir).then(() => { ACCESS.classes.push(Object.assign({ id: CLASS_ID }, dir)); render(); }).catch(() => {});
}
// School setup saves: wait at most 12 s, and say plainly when Firebase's rules said no (usually: rules 4.0 not published yet)
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no({ code: "timeout" }), ms || 12000))]);
const adminErr = e => (e && e.code) === "permission-denied" ? "Firebase said no (permission-denied). Publish the new rules (firestore.rules.txt, version 4.0) in Firebase console \u2192 Firestore Database \u2192 Rules, then press Ctrl + Shift + R and try again."
  : (e && e.code) === "timeout" ? "Firebase didn\u2019t answer. Check the internet connection, press Ctrl + Shift + R and try again." : "Couldn\u2019t save \u2014 " + ((e && (e.code || e.message)) || e);
function classPicker() {
  const list = ACCESS.classes; if (list.length < 2 && !(ACCESS.admin && list.length)) return "";
  return '<select id="classPick" class="classpick" title="Switch class">' + list.map(c => '<option value="' + esc(c.id) + '"' + (c.id === CLASS_ID ? " selected" : "") + ">" + esc(c.className || c.id) + (c.teacherName ? " · " + esc(c.teacherName) : "") + "</option>").join("") + "</select>";
}
// ⚙️ Settings: this class's name + the teacher name students see (used everywhere the game says "Ms. Ariana")
function myClassCard() {
  const d = myDir() || {}, tn = (cls && cls.teacherName) || d.teacherName || "";
  return '<div class="card" id="myClassCard"><div class="card-head"><h2>\u{1F469}\u200D\u{1F3EB} Your class</h2><span class="fact">' + esc(CLASS_ID) + "</span></div>" +
    '<div class="row" style="gap:8px;align-items:flex-end;flex-wrap:wrap;"><div class="field"><label for="mcName">Class name</label><input id="mcName" type="text" maxlength="48" value="' + esc((cls && cls.className) || d.className || "") + '"></div>' +
    '<div class="field"><label for="mcTeacher">Teacher name students see</label><input id="mcTeacher" type="text" maxlength="30" placeholder="Ms. Smith" value="' + esc(tn) + '"></div>' +
    '<button class="btn" data-act="mcSave">Save</button></div>' +
    '<p class="small muted" style="margin:6px 0 0;">Everywhere the game talks about the teacher (\u201cAsk Ms. Ariana\u2026\u201d, \u201cBattle Ms. Ariana\u201d), students in this class see this name.' +
    (d.teachers && d.teachers.length ? " Teachers: " + d.teachers.map(esc).join(", ") + "." : "") + "</p></div>";
}
// 🏫 Admins only: every class, who teaches it, new classes, and the admin list
function schoolAdmin() {
  const A = busy.admins;
  let h = '<div class="card" id="schoolCard"><div class="card-head"><h2>\u{1F3EB} School setup</h2><span class="fact">' + ACCESS.classes.length + " class" + (ACCESS.classes.length === 1 ? "" : "es") + " · you\u2019re an admin</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Each class is separate: its own students, events, Planet JP, battles and trades. A teacher only sees the classes they\u2019re listed on. Admins can open any class.</p>' +
    '<div class="schoollist">' + ACCESS.classes.map(c => '<div class="schoolrow' + (c.id === CLASS_ID ? " here" : "") + '"><b>' + esc(c.className || c.id) + "</b>" +
      '<span class="small muted">' + esc(c.teacherName || "") + "</span>" +
      '<input type="text" value="' + esc((c.teachers || []).join(", ")) + '" placeholder="teacher@unbound.school" data-dirteachers="' + esc(c.id) + '" title="Teacher emails (comma-separated); press Enter to save">' +
      (c.id === CLASS_ID ? '<span class="small">\u2190 open now</span>' : '<button class="btn ghost small" data-openclass="' + esc(c.id) + '">Open</button>') + "</div>").join("") + "</div>" +
    '<h3 style="margin:14px 0 6px;">\u2795 New class</h3><div class="row" style="gap:8px;align-items:flex-end;flex-wrap:wrap;">' +
    '<div class="field"><label for="ncName">Class name</label><input id="ncName" type="text" maxlength="48" placeholder="Ms. Smith\u2019s Class"></div>' +
    '<div class="field"><label for="ncTeacher">Teacher name students see</label><input id="ncTeacher" type="text" maxlength="30" placeholder="Ms. Smith"></div>' +
    '<div class="field" style="min-width:240px;"><label for="ncEmails">Teacher email(s)</label><input id="ncEmails" type="text" placeholder="smith@unbound.school"></div>' +
    '<button class="btn" data-act="ncCreate">Create class</button></div>' +
    '<h3 style="margin:14px 0 6px;">\u{1F6E1}\uFE0F Admins</h3>' + (A ? '<div class="small">' + ["ariana.flatt@unbound.school"].concat(A).map(e => "<span class=\"adminchip\">" + esc(e) + (isBuiltInAdmin(e) ? " (built in)" : ' <button class="linkbtn" data-rmadmin="' + esc(e) + '">\u2715</button>') + "</span>").join(" ") + "</div>" +
      '<div class="row" style="gap:8px;margin-top:6px;"><input id="newAdmin" type="email" placeholder="their Google email" style="min-width:240px;"><button class="btn ghost small" data-act="addAdmin">Add admin</button></div>' +
      (busy.adminMsg ? '<div class="banner ' + (busy.adminMsg.bad ? "bad" : "info") + '" style="display:block;margin-top:8px;">' + esc(busy.adminMsg.text) + "</div>" : "")
      : '<button class="btn ghost small" data-act="loadAdmins">Show admins</button>' + (busy.adminMsg ? '<div class="banner bad" style="display:block;margin-top:8px;">' + esc(busy.adminMsg.text) + "</div>" : "")) +
    '<p class="small muted" style="margin:8px 0 0;">Admins can create classes, add teachers and add other admins.</p>' +
    // 🎮 Nov 8: try everything a student can do after hitting their goals, without touching the class
    '<h3 style="margin:14px 0 6px;">\u{1F3AE} Student demo</h3><p class="small" style="margin:0 0 8px;">Opens a pretend student who hit <b>every goal today</b> (120 XP, the core subjects, Lunch Hero, a long streak), with Stardust, nets and Comfort Points to spend. It uses this class\u2019s settings and events, and Planet JP is open (the clock is set to 11:30 on a school day). <b>Nothing is saved to the class or Firebase.</b></p>' +
    '<button class="btn gold small" data-act="demoOpen">\u{1F3AE} Open the student demo</button></div>';
  return h;
}
// "Ms. Ariana" in the game's words → this class's teacher (Step C). Classes without a teacher name keep the words as they are.
function teacherize(html) {
  const t = teacherNameOf(); if (!t || t === "Ms. Ariana") return html;
  return String(html).replace(/Ms\.(?:\s|&nbsp;|\u00a0)Ariana/g, esc(t));
}

/* ================= boot ================= */
if (!configured) { mode = "noconfig"; render(); }
else onAuthStateChanged(auth, u => {
  user = u;
  unsub.forEach(f => f()); unsub = [];
  if (!u || u.isAnonymous) { mode = "signin"; render(); return; }
  mode = "boot"; render();
  // 🏫 Nov 6 (Step B): which classes this teacher has (admins: all). Wrong class on this computer → switch to theirs.
  myAccess(u.email).then(acc => {
    if (user !== u) return;
    ACCESS = acc;
    const here = acc.classes.find(c => c.id === CLASS_ID);
    if (!here && !acc.admin) { if (acc.classes.length) return switchClass(acc.classes[0].id); mode = "denied"; render(); return; }
    startConsole();
  });
});
function startConsole() {
  if (SCREEN) return startScreen();
  unsub.push(watchClass(c => { cls = c; clsLoaded = true; setSeason(c); setTimeout(secretAuto, 0); if (studentsLoaded) { autoSnap(c, students); excuseSoon(); } if (c && !c.weekStart) updateDoc(classRef, { weekStart: dateOfDay(0) }).catch(() => {}); setTimeout(() => autoNewWeek().catch(e => console.error(e)), 1200); if (c && checkVersion(c, true, v => updateDoc(classRef, { appVersion: v }).catch(() => {}))) return; autoGobble(); lockBadges();
    if (c && c.haunt && !c.hauntSince) updateDoc(classRef, { hauntSince: azToday() }).catch(() => {});   // Hexaduck streaks start today if the mode was already on
    if (c && !c.collectorStart) updateDoc(classRef, { collectorStart: (() => { const t = new Date(); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); })() }).catch(() => {}); if (!c) mode = "setup"; else if (mode === "boot" || mode === "setup") mode = "guide"; registerClass(c); detectEvents(); liveRender(); },
    e => flash("Couldn’t load the class — " + e.code)));
  unsub.push(watchBattles(l => { battles = l; G.battles = l; addIds(l, battleRef); closeStale(l); tbSettle(l); lockBadges(); if (ctab === "collector") liveRender(); }, () => {}));
  unsub.push(watchTrades(l => { trades = l; tbSetTrades(l); addIds(l, tradeRef); if (cls) settleTrades(tctx()); if (ctab === "collector") liveRender(); }, () => {}));
  unsub.push(watchStudents(list => { students = applyDisplayNames(list).sort(byAlpha); studentsLoaded = true; setTimeout(() => autoNewWeek().catch(e => console.error(e)), 1200); keepLaunchWatch(students, mode === "class" || mode === "battle"); kdDiveWatch(students, cls, mode === "class" || mode === "battle"); try { soloScreenSync(students, cls); } catch (e) {} setTimeout(secretAuto, 0); setTimeout(prizeAuto, 0); setTimeout(autoFinalize, 2500); setTimeout(wsOweFix, 0); setTimeout(() => { try { if (cls) lgAutoMark(students, cls, patch); } catch (e) {} }, 1500); autoSnap(cls, students); excuseSoon(); cardSoon(); autoGobble(); detectEvents(); lockBadges(); liveRender(); },
    e => flash("Couldn’t load students — " + e.code)));
  unsub.push(watchCards(l => { G.cards = l; cardSoon(); }, () => {}));
  unsub.push(watchSeats(l => { G.seats = l; if (ctab === "students") liveRender(); }, () => {}));
  unsub.push(watchSpinPrizes(list => { spinPrizes = list || []; if (ctab === "daily") liveRender(); }));   // 🎡 Spin to Pick prize lists
  unsub.push(watchWeekPics((PJEV ? WEEK_PIC_IDS : WEEK_PIC_IDS.concat(PJ_PIC_IDS)).concat(nxWatch() ? WEEK_PIC_IDS.map(x => "nx-" + x) : []), (m, ok) => { wpics = m || {}; if (ok) wkReady = true; if (ctab === "daily" || mode === "class") liveRender(); }));
  unsub.push(watchNewsPics(m => { npics = m || {}; npic = npics.pic || null; if (ctab === "daily" || mode === "class") liveRender(); }));
  unsub.push(watchRewardPics(m => { rpics = Object.assign(m, { "p:auction": rpics["p:auction"] }); if (ctab === "rewards" || ctab === "quest" || ctab === "limitless") liveRender(); }));
  unsub.push(watchRewardPic("auction", d => { rpics = Object.assign({}, rpics, { "p:auction": (d && d.pics) || {} }); aucSetPics(rpics["p:auction"]); if (ctab === "inc" || ctab === "events" || SCREEN) liveRender(); }));   // 🔨 Dec 15: the auction prize pictures
  unsub.push(watchTalk(d => { if (d === null && talkDoc && (talkDoc.items || talkDoc.tests || talkDoc.reasons)) return; talkDoc = d || {}; if (ctab === "daily") liveRender(); }));   // a read error never wipes the list on screen
  unsub.push(watchSecret(d => { secretDoc = d || {}; secretLoaded = true; secretAuto(); if (ctab === "daily") liveRender(); }));
  unsub.push(watchLive(d => { live = d; autoLive(); feedWarn(); if (ctab === "daily") liveRender(); }, () => {}));
}
setInterval(() => { if (!SCREEN) autoLive(); }, 60000);
// 📺 the student screen tab: class + students + announcement pictures only, and no saving jobs (the console tab runs those)
function startScreen() {
  unsub.push(watchClass(c => { cls = c; clsLoaded = true; setSeason(c); if (c && checkVersion(c, false)) return; if (mode === "boot" || mode === "setup" || mode === "guide") mode = "class"; registerClass(c); detectEvents(); liveRender(); },
    e => flash("Couldn\u2019t load the class \u2014 " + e.code)));
  unsub.push(watchStudents(list => { students = applyDisplayNames(list).sort(byAlpha); studentsLoaded = true; keepLaunchWatch(students, !PJEV); kdDiveWatch(students, cls, !PJEV); try { soloScreenSync(students, cls); } catch (e) {} detectEvents(); liveRender(); },
    e => flash("Couldn\u2019t load students \u2014 " + e.code)));
  unsub.push(watchWeekPics((PJEV ? WEEK_PIC_IDS : WEEK_PIC_IDS.concat(PJ_PIC_IDS)).concat(nxWatch() ? WEEK_PIC_IDS.map(x => "nx-" + x) : []), (m, ok) => { wpics = m || {}; if (ok) wkReady = true; if (ctab === "daily" || mode === "class") liveRender(); }));
  unsub.push(watchNewsPics(m => { npics = m || {}; npic = npics.pic || null; liveRender(); }));
  unsub.push(watchLive(d => { live = d; feedWarn(); }, () => {}));   // 📡 Dec 2: only for the "feeder stopped" warning
}
// 📺 the student screen follows the step Ms. Ariana is on (Battle Area / event screen / party / the Keep)
let scrKey = "", scrParty = "", scrSolo = "";
function screenFollow() {
  if (!SCREEN || !cls) return;
  const S = mmState(cls), key = S ? S.id + ":" + S.i + ":" + ((cls.mm && cls.mm.v) || "") : "", want = S && S.step.k === "battle" ? battleKind(cls) : "none";
  if (key !== scrKey) {
    scrKey = key;
    if (soloScreenOpen() && want !== "solo") soloScreenClose();
    if (scrParty) { scrParty = ""; partyClick({ dataset: { party: "close" } }, partyCtx()).catch(() => {}); }
    setTimeout(() => scrollTo({ top: 0 }), 0);
  }
  if (mode === "class" || mode === "battle") mode = want === "battle" ? "battle" : "class";
  if (want === "solo" && scrSolo !== key) { scrSolo = key; soloScreenSync(students, cls); soloScreenOpenNow(); }
  if (S && S.step.party) {
    const k = S.step.party, P = k === "120" ? cls.party120 : cls.party60, on = k === "120" ? p120On(cls) : p60On(cls);
    if (on && scrParty !== P.id) { scrParty = P.id; setTimeout(() => partyClick({ dataset: { party: "watch" + k } }, partyCtx()).catch(() => {}), 0); }
  }
}

/* ================= celebrations (class view) ================= */
let unlockWriting = false, lastHealed = null;
const prizeSeen = {};
let seen = null, partyQueue = [], partyShowing = false, lastBossLeft = null, battleFx = null, fxTimer = null;
function battleHit(amount) {
  battleFx = { hit: true, amount };
  clearTimeout(fxTimer); fxTimer = setTimeout(() => { battleFx = null; render(); }, 1500);
}
const popIds = {};
// Save newly earned badges for every student (they're locked in forever; the student page celebrates them next visit).
/* Phoenix Feathers give themselves out: a companion that disappeared comes back as soon as the student hits the goal again
   (no more "Award Phoenix Feather" button press needed). The student sees a big celebration on their page. */
let capeWriting = false;
async function autoCapes() {
  if (capeWriting || !cls || !studentsLoaded || !students.length) return;
  const due = students.filter(s => s.companionId && simulate(s, cls).capeReady); if (!due.length) return;
  capeWriting = true;
  const batch = writeBatch(db), at = new Date().toISOString();
  due.forEach(s => batch.update(studentRef(s.id), { items: (s.items || []).concat([{ id: "cape", at, auto: true }]), capesTotal: (Number(s.capesTotal) || 0) + 1 }));
  try { await batch.commit(); } catch (e) { flash("Couldn’t give Phoenix Feathers — " + (e.code || e.message)); }
  capeWriting = false;
}
/* One-time cleanup (Sept 2026): the Full-Health Week badge used to be given after only 3 days at the goal.
   Takes it back (and Full-Health Month) from anyone who hasn't really had a full Mon-Fri week. Runs once, then sets cls.healthWeekFixed. */
let healthFixing = false;
async function fixHealthBadges() {
  if (healthFixing || !cls || cls.healthWeekFixed || !studentsLoaded || !students.length) return;
  healthFixing = true;
  const batch = writeBatch(db); let n = 0;
  students.forEach(s => {
    const b = Object.assign({}, s.badges || {}), seen = Object.assign({}, s.badgesSeen || {}); let changed = false;
    if (b["health-week"] && fullWeekCount(s, battles, cls) < 1) { delete b["health-week"]; delete seen["health-week"]; changed = true; }
    if (b["health-month"] && bestFullWeekRun(s, battles, cls) < 4) { delete b["health-month"]; delete seen["health-month"]; changed = true; }
    if (!changed) return;
    const data = { badges: b, badgesSeen: seen };
    if (s.pinnedBadge && !b[s.pinnedBadge]) data.pinnedBadge = null;
    batch.update(studentRef(s.id), data); n++;
  });
  batch.update(classRef, { healthWeekFixed: new Date().toISOString(), healthWeekFixedCount: n });
  try { await batch.commit(); if (n) flash("Saved \u2014 took back the Full-Health Week badge from " + n + " student" + (n === 1 ? "" : "s") + " who hadn\u2019t had a full Mon\u2013Fri week yet."); }
  catch (e) { healthFixing = false; }
}
/* Comfort Points for the companion rooms: worked out from each student's XP history and saved as cpEarned
   (students can spend up to that). Counting starts on cls.roomStart (set the first time this runs). */
let cpWriting = false;
async function syncComfort() {
  if (cpWriting || !cls || !studentsLoaded || !students.length) return;
  if (!cls.roomStart) { cpWriting = true; try { await updateDoc(classRef, { roomStart: azToday() }); } catch (e) {} cpWriting = false; return; }
  const batch = writeBatch(db); let n = 0;
  students.forEach(s => { const cp = cpEarnedCalc(s, cls); if ((Number(s.cpEarned) || 0) !== cp) { batch.update(studentRef(s.id), { cpEarned: cp }); n++; } });
  if (!n) return;
  cpWriting = true; try { await batch.commit(); } catch (e) {} finally { cpWriting = false; }
}
// Excused days this week that were marked before the XP history remembered them: add the flag once.
let excusedSynced = false;
async function syncExcused() {
  if (excusedSynced || !cls || !studentsLoaded || !students.length) return;
  excusedSynced = true;
  const batch = writeBatch(db); let n = 0;
  students.forEach(s => {
    const st = arr5(s.status, ""), upd = {};
    st.forEach((v, d) => { const date = dateOfDay(d), x = (s.xpHist || {})[date] || {}; if (v === "e" && !x.e) upd["xpHist." + date + ".e"] = true; });
    if (Object.keys(upd).length) { batch.update(studentRef(s.id), upd); n++; }
  });
  if (n) try { await batch.commit(); } catch (e) { console.error(e); }
}
async function lockBadges() {
  fixHealthBadges(); syncComfort(); syncExcused(); autoCapes();
  if (badgeWriting || !cls || !students.length) return;
  const batch = writeBatch(db), at = new Date().toISOString(); let n = 0;
  students.forEach(s => {
    if (!s.companionId) return;
    const ids = newlyEarned(s, battles, cls); if (!ids.length) return;
    const data = {}; ids.forEach(id => { data["badges." + id] = at; }); batch.update(studentRef(s.id), data); n++;
  });
  if (!n) return;
  badgeWriting = true;
  try { await batch.commit(); } catch (e) {} finally { badgeWriting = false; }
}
// The latest badge anyone earned stays up on The Keep until a newer one replaces it.
function badgeShout() {
  let best = null;
  students.forEach(s => {
    if (!s.companionId) return;
    Object.entries(s.badges || {}).forEach(([id, at]) => { if (badgeById(id) && (!best || at > best.at)) best = { s, id, at }; });
  });
  if (!best) return "";
  const same = Object.entries(best.s.badges).filter(([id, at]) => at === best.at && badgeById(id)).map(([id]) => badgeById(id));
  const b = badgeById(best.id), c = companionOf(best.s), who = best.s.name;
  const when = new Date(best.at).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  return '<div class="bshout">' + (b.img ? '<img src="' + esc(b.img) + '" alt="">' : '<span style="font-size:48px;line-height:1;">' + b.emoji + "</span>") +
    '<div class="bshout-t"><span class="bshout-k">\u{1F3C5} Latest badge \u00b7 ' + esc(when) + "</span>" +
    "<b>" + esc(who) + " earned " + (same.length > 1 ? same.length + " badges, including " + esc(b.name) + "!" : "the " + esc(b.name) + " badge!") + "</b>" +
    "<span>" + esc(b.desc) + "</span></div>" + (c ? '<span class="bshout-pet">' + c.glyph + "</span>" : "") + "</div>";
}
function detectEvents() {
  if (!clsLoaded || !studentsLoaded || !cls) return;
  const bd = boardDay(cls, students);
  const now = {};
  const fresh = [];
  students.forEach(s => {
    if (!s.companionId) return;
    const sim = simulate(s, cls);
    const side = sidekickToday(s, bd);
    const capes = (s.items || []).filter(i => i.id === "cape").length;
    const gsr = gsOn(cls) && s.gs && cls.gshow && s.gs.id === cls.gshow.id ? s.gs : null;
    now[s.id] = { gpr: gsr ? Number(gsr.pr) || 0 : 0, gbeat: !!(gsr && gsr.beat), unlocked: sim.unlocked.length, side: side ? bd : -1, capes, atk: Number(s.attackTotal) || 0, dmg: dmgOf(s, cls), badges: Object.keys(s.badges || {}) };
    const was = seen && seen[s.id];
    if (!seen || !was) return;
    const c = companionOf(s), pet = s.name || s.petName || c.name, petN = s.petName || c.name;   // pop-ups use the student's (first) name
    if (now[s.id].unlocked > was.unlocked) fresh.push({ id: s.id, text: pet + " unlocked the " + byId(ITEMS, sim.unlocked[sim.unlocked.length - 1]).name + "!", sub: sim.bestRun + "-day 120 XP streak", glyph: byId(ITEMS, sim.unlocked[sim.unlocked.length - 1]).glyph, pet: c.glyph , img: byId(ITEMS, sim.unlocked[sim.unlocked.length - 1]).img || "assets/emoji/gear-" + sim.unlocked[sim.unlocked.length - 1] + ".webp"});
    if (now[s.id].side >= 0 && was.side !== now[s.id].side) fresh.push({ id: s.id, text: pet + "’s " + (side === "duck" ? "duck" : side === "axolotl" ? "axolotl" : SIDEKICKS[side] || "axolotl") + " came to lunch!", sub: "Hit 120 XP before lunch", glyph: "☀️", pet: c.glyph });
    if (gsOn(cls) && now[s.id].gbeat && !was.gbeat) fresh.push({ id: s.id, text: pet + " beat the Grinch-a-Duck!", sub: "One-on-one showdown · sticker earned", glyph: "\u{1F3C6}", pet: c.glyph });
    else if (gsOn(cls) && now[s.id].gpr > (was.gpr || 0)) { const t = gsClass(cls, students, null), n = now[s.id].gpr - (was.gpr || 0); fresh.push({ id: s.id, text: pet + " rescued " + n + " present" + (n === 1 ? "" : "s") + "!", sub: "Class: " + t.total.toLocaleString() + " / " + t.goal.toLocaleString(), glyph: "\u{1F381}", pet: c.glyph }); }
    if (now[s.id].atk > (was.atk || 0) && eventMode(cls) && !gsOn(cls)) {
      const hitFor = Math.max(0, now[s.id].dmg - (was.dmg || 0)) || baseDamage(cls);
      fresh.push({ id: s.id, text: pet + " attacked the " + SEASON.boss + "!", sub: "\u2212" + hitFor + " health", glyph: "\u2694\uFE0F", pet: c.glyph, battle: true });
      battleHit(hitFor);
    }
    const newB = now[s.id].badges.filter(id => !(was.badges || []).includes(id)).map(badgeById).filter(Boolean);
    if (newB.length) fresh.push({ id: s.id, text: pet + " earned " + (newB.length === 1 ? "the " + newB[0].name + " badge!" : newB.length + " new badges!"), sub: newB.length === 1 ? newB[0].desc : newB.map(b => b.name).slice(0, 3).join(" \u00b7 ") + (newB.length > 3 ? "\u2026" : ""), glyph: "\u{1F3C5}", pet: c.glyph , img: newB.length === 1 ? "assets/badges/" + newB[0].id + ".webp" : ""});
    if (capes > was.capes) fresh.push({ id: s.id, text: pet + "\u2019s " + petN + " is back thanks to a Phoenix Feather!", sub: "Welcome back", glyph: "\u{1F525}", pet: c.glyph });
  });
  seen = now;
  if (eventMode(cls)) {
    const S = SEASON;
    const healedNow = Number(cls.bossHealed) || 0;
    if (lastHealed !== null && healedNow > lastHealed) {
      const amt = healedNow - lastHealed;
      fresh.push({ text: "Ms. Ariana healed the " + S.boss + "!", sub: "+" + amt + " health", glyph: "\u{1F49A}", pet: S.bossIcon });
      battleFx = { heal: amt }; clearTimeout(fxTimer); fxTimer = setTimeout(() => { battleFx = null; render(); }, 1600);
    }
    lastHealed = healedNow;
    students.forEach(st => {
      const n = (st.spinLog || []).filter(e => e.id === "prize").length, was2 = prizeSeen[st.id];
      if (was2 !== undefined && n > was2) { const c = companionOf(st); fresh.push({ id: st.id, text: (st.name || st.petName || (c && c.name)) + " won a PRIZE!", sub: S.wheel, glyph: "\u{1F381}", pet: c ? c.glyph : S.icon }); }
      prizeSeen[st.id] = n;
    });
    const b = gsOn(cls) ? gsBossState(cls, students) : bossState(cls, students);   // Showdown: the class presents goal beats the Grinch-a-Duck
    if (lastBossLeft !== null && lastBossLeft > 0 && b.defeated) fresh.push({ text: "The " + S.boss + " has been defeated!", sub: "Great teamwork, everyone", glyph: "\u{1F389}", pet: S.bossIcon });
    // First defeat ever: unlock the hat, the snack and the boss sidekick for good.
    if (b.defeated && !cls[S.defeatFlag] && !unlockWriting) {
      unlockWriting = true;
      const unl = S.key === "spring"
        ? { text: "New unlocks: Bunny Ears, Chocolate Bunny & Hoppalotl pet!", sub: "Bunny Ears at a 5-day streak \u00b7 Chocolate Bunny snack at 3 \u00b7 Hoppalotl lunch sidekick", glyph: "\u{1F430}", pet: "\u{1F95A}" }
        : S.key === "lucky"
        ? { text: "New unlocks: Leprechaun Hat, Lucky Charms & Lepre-quack pet!", sub: "Leprechaun Hat at a 5-day streak \u00b7 Lucky Charms snack at 3 \u00b7 Lepre-quack lunch sidekick", glyph: "\u{1F3A9}", pet: "\u{1F340}" }
        : S.key === "heart"
        ? { text: "New unlocks: Cupid Crown, Chocolate Strawberry & Heartbreaker-otl pet!", sub: "Cupid Crown at a 5-day streak \u00b7 Chocolate Strawberry snack at 3 \u00b7 Heartbreaker-otl lunch sidekick", glyph: "\u{1F451}", pet: "\u{1F498}" }
        : S.key === "frost"
        ? { text: "New unlocks: Cozy Earmuffs, Snow Cone & Snowlotl pet!", sub: "Cozy Earmuffs at a 5-day streak \u00b7 Snow Cone snack at 3 \u00b7 Snowlotl lunch sidekick", glyph: "\u{1F3A7}", pet: "\u26C4" }
        : S.key === "jingle"
        ? { text: "New unlocks: Reindeer Antlers, Hot Cocoa & Grinch-a-Duck pet!", sub: "For everyone who beat their own Grinch-a-Duck: Reindeer Antlers at a 5-day streak \u00b7 Hot Cocoa snack at 3 \u00b7 Grinch-a-Duck lunch sidekick", glyph: "\u{1F98C}", pet: "\u{1F986}" }
        : S.key === "gobble"
        ? { text: "New unlocks: Pilgrim Hat, Pumpkin Pie & Turducken pet!", sub: "Pilgrim Hat at a 5-day streak \u00b7 Pumpkin Pie snack at 3 \u00b7 Turducken lunch sidekick", glyph: "\u{1F3A9}", pet: "\u{1F983}" }
        : { text: "New unlocks: Witch Hat, Witch\u2019s Brew & Ghost-olotl pet!", sub: "Witch Hat at a 5-day streak \u00b7 Witch\u2019s Brew snack at 3 \u00b7 Ghost-olotl lunch sidekick", glyph: "\u{1F9D9}", pet: "\u{1F47B}" };
      updateDoc(classRef, Object.assign({ [S.defeatFlag]: true, [S.defeatFlag + "At"]: new Date().toISOString() }, gsOn(cls) && !cls.gshow.goalAt ? { "gshow.goalAt": new Date().toISOString() } : {}))
        .then(() => { partyQueue.push(unl); if (!partyShowing) runParty(); })
        .catch(e => flash("Couldn’t save the " + S.boss + " unlock — " + e.code))
        .finally(() => { unlockWriting = false; });
    }
    if (gsOn(cls) && !gsMsWriting) { const nm = gsMsReached(cls, students); if (nm.length) { gsMsWriting = true; const up = {}; nm.forEach(m => { up["gshow.msAt." + m] = new Date().toISOString(); });
      updateDoc(classRef, up).catch(() => {}).finally(() => { gsMsWriting = false; }); } }   // 🎁 Dec 3: the class reached a Present Meter present (25 / 50 / 75%)
    if (gsOn(cls) && b.defeated && cls[S.defeatFlag] && !cls.gshow.goalAt && !gsGoalWriting) { gsGoalWriting = true; updateDoc(classRef, { "gshow.goalAt": new Date().toISOString() }).catch(() => {}).finally(() => { gsGoalWriting = false; }); }
    if (gsOn(cls) && lastBossLeft !== null && lastBossLeft > 0 && b.defeated) { partyQueue.push({ text: "The class rescued " + gsClass(cls, students, null).goal.toLocaleString() + " presents!", sub: "A holiday outfit for our class Duck", glyph: "\u{1F381}", pet: "\u{1F986}" }); if (!partyShowing) runParty(); }
    lastBossLeft = b.left;
  }
  if (!fresh.length) return;
  fresh.forEach(f => { popIds[f.id] = Date.now(); });
  if (fresh.length <= 3) partyQueue.push(...fresh);
  else partyQueue.push({ text: fresh.length + " companions have news!", sub: "Look for the glowing tiles", glyph: "\u{1F389}", pet: "\u{1F451}" });
  if (!partyShowing) runParty();
}
// 🖼️ Nov 30: a saved picture must fit in one database record (~1 MB), so big or detailed pictures are made smaller until they fit
async function fitPic(file, max) { let img = ""; for (const m of [max, 1400, 1200, 1000, 800, 640]) { if (m > max) continue; img = await shrinkImage(file, m); if (img.length < 900000) return img; } return img; }
let gsMsWriting = false, gsGoalWriting = false;
function runParty() {
  if (!partyQueue.length) { partyShowing = false; return; }
  partyShowing = true;
  const p = partyQueue.shift();
  if (mode !== "class" && mode !== "battle") { partyQueue = []; partyShowing = false; return; }
  const el = document.createElement("div");
  // 🖼️ Nov 30: the projector pop-up uses the gold card + burst and pictures instead of emojis (an emoji shows if a picture is missing)
  el.className = "party fancy"; el.setAttribute("role", "status");
  const PIC = { "\u2694\uFE0F": "assets/quest/gear/5-sword.webp", "\u{1F525}": "assets/ui/phoenix-feather.webp", "\u{1F3C5}": "assets/ui/ck/lv-star.webp", "\u{1F381}": "assets/xmas/ic-present.webp",
    "\u{1F49A}": "assets/ui/ck/hp-heart.webp", "\u{1F389}": "assets/ui/ck/lv-star.webp", "\u2600\uFE0F": "assets/ui/ck/lv-star.webp",
    // 🖼️ Dec 1: every pop-up uses a picture (no plain emojis on the projector)
    "\u{1F3C6}": "assets/wcup/wc-trophy.webp", "\u{1F451}": "assets/emoji/gear-crown.webp", "\u{1F9D9}": "assets/gear/witch-hat.png", "\u{1F98C}": "assets/gear/reindeer-antlers.webp",
    "\u{1F3A7}": "assets/gear/earmuffs.webp", "\u{1F32E}": "assets/gear/taco-hat.webp" };
  const HAT_POP = { spring: "assets/spring/bunny-ears.webp", lucky: "assets/gear/vip-hat.webp", heart: "assets/gear/cupid-crown.webp", gobble: "assets/gear/pilgrim-hat.webp" };
  const who = p.id && students.find(x => x.id === p.id), comp = who && companionOf(who), boss = SEASON && SEASON.bossImg;
  const L = p.img || (p.glyph === "\u{1F3A9}" ? HAT_POP[SEASON && SEASON.key] || "assets/gear/pilgrim-hat.webp" : PIC[p.glyph]) || "assets/ui/ck/lv-star.webp", R = comp && comp.img ? comp.img : (boss || "assets/ui/ck/lv-star.webp");
  const pic = (src, emo) => '<img class="pe" src="' + esc(src) + '" alt="" onerror="this.onerror=null;this.src=\'assets/ui/ck/lv-star.webp\'">';
  el.innerHTML = '<i class="pburst" aria-hidden="true"></i>' + pic(L, p.glyph) + '<span class="ptx"><span class="pt">' + esc(p.text) + '</span><span class="ps">' + esc(p.sub) + "</span></span>" + pic(R, p.pet);
  document.body.appendChild(el);
  confetti();
  setTimeout(() => { el.remove(); setTimeout(runParty, 350); }, 4200);
}
const canvas = document.getElementById("fx"); let ctx = null, raf = null;
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  canvas.hidden = false; canvas.width = innerWidth; canvas.height = innerHeight;
  ctx = ctx || canvas.getContext("2d");
  const colors = ["#377F48", "#146A73", "#A87A0C", "#AE3A2A", "#6B5CA5", "#F7B8CE", "#FFD84D"];
  const parts = Array.from({ length: 110 }, () => ({ x: canvas.width * (0.2 + Math.random() * 0.6), y: -20 - Math.random() * canvas.height * 0.3,
    vx: (Math.random() - 0.5) * 3.2, vy: 2 + Math.random() * 3.6, s: 5 + Math.random() * 7, r: Math.random() * 3, vr: (Math.random() - 0.5) * 0.24,
    c: colors[(Math.random() * colors.length) | 0] }));
  if (raf) cancelAnimationFrame(raf);
  let frames = 0;
  (function step() {
    frames++; ctx.clearRect(0, 0, canvas.width, canvas.height); let alive = 0;
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += 0.045; p.r += p.vr;
      if (p.y < canvas.height + 40) { alive++; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.62); ctx.restore(); } });
    if (alive && frames < 420) raf = requestAnimationFrame(step); else { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.hidden = true; }
  })();
}

/* ================= render ================= */
const app = document.getElementById("app");
/* ---------- the teacher's own creatures (saved on the class doc as cls.teacher) ---------- */
function tplayer() { return teacherPlayer(cls); }
async function tpatch(data, quiet) {
  const t = Object.assign({}, cls.teacher || {}), up = {};
  Object.keys(data).forEach(k => { t[k] = data[k]; up["teacher." + k] = data[k]; });
  cls.teacher = t;
  if (!quiet) render(true);
  try { await updateDoc(classRef, up); } catch (e) { flash("That didn\u2019t save \u2014 " + (e.code || e.message)); }
}
// Party screen (watch only): the teacher sees the live dance floor / VIP Lounge
function partyCtx() { return { cls, students, me: null, teacher: true, patch: async () => {}, clsPatch: up => updateDoc(classRef, up).catch(e => flash("Couldn\u2019t start it \u2014 " + (e.code || e.message))), render: () => render(), flash }; }
function tctx() {
  const me = tplayer();
  return { cls, students: students.concat([me]), battles, trades, me, patch: tpatch, render: () => render(true), flash };
}
/* ---------- Creature ideas from students (sent on days they hit 120) ---------- */
function ideaRows() {
  const rows = [];
  students.forEach(st => (st.ideas || []).forEach((x, i) => rows.push({ st, x, i })));
  return rows.sort((a, b) => (a.x.seen ? 1 : 0) - (b.x.seen ? 1 : 0) || String(b.x.at).localeCompare(String(a.x.at)));
}
/* ---------- Battles going on right now (end a stuck one) ---------- */
function viewLiveBattles() {
  const live = (battles || []).filter(b => ["invite", "team", "lead", "fight"].includes(b.status));
  if (!live.length) return "";
  const ago = b => { const m = Math.round((Date.now() - new Date(b.upd || b.created || 0).getTime()) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : Math.round(m / 60) + " hr ago"; };
  return '<div class="card"><div class="card-head"><h2>\u2694\uFE0F Battles going on</h2><span class="fact">' + live.length + "</span></div>" +
    '<p class="lede" style="font-size:13px;">A battle nobody touches for 15 minutes stops holding anyone up. You can end one here any time \u2014 it doesn\u2019t count for anyone.</p>' +
    live.map(b => '<div class="dcheck"><span class="what"><b>' + esc(b.a.name) + "</b> vs <b>" + esc(b.b.name) + '</b> <span class="muted small">' + esc(b.status === "invite" ? "challenge sent" : b.status === "team" ? "picking teams" : "battling") + " \u00b7 last move " + ago(b) +
        ' <span style="opacity:.6">[' + esc(b.status) + " \u00b7 log " + ((b.log || []).length) + " \u00b7 out " + esc(String(b.active ? b.active.A : "-")) + "/" + esc(String(b.active ? b.active.B : "-")) + " \u00b7 moves " + (b.moves ? (b.moves.A ? "A" : "-") + (b.moves.B ? "B" : "-") : "none") + " \u00b7 " + esc(b.upd ? "new code" : "no stamp") + "]</span></span></span>" +
      '<button class="btn ghost small" data-endbattle="' + b.id + '">End battle</button></div>').join("") +
    (live.length > 1 ? '<div class="row" style="margin-top:8px;"><button class="btn small" data-act="endAllBattles">End all ' + live.length + "</button></div>" : "") + "</div>";
}
async function endBattle(id) {
  try { await changeBattle(id, b => (["invite", "team", "lead", "fight"].includes(b.status) ? Object.assign(b, { status: "ended", endedBy: "teacher", upd: new Date().toISOString(), moves: { A: null, B: null } }) : null)); }
  catch (e) { flash("Couldn\u2019t end that battle \u2014 " + (e.code || e.message)); }
}
function newIdeas() { return ideaRows().filter(r => !r.x.seen).length; }
function viewIdeas() {
  const rows = ideaRows(), n = rows.filter(r => !r.x.seen).length;
  let h = '<div class="card"><div class="card-head"><h2>\u{1F4A1} Student ideas</h2><span class="fact">' + (n ? "<b>" + n + "</b> new" : rows.length + " total") + "</span></div>";
  if (!rows.length) return h + '<p class="lede">When a student hits ' + goalXP(cls) + " XP, they can send you one idea for a new creature, accessory or room decoration that day. Their ideas show up here.</p></div>";
  const card = r => '<div class="idea' + (r.x.seen ? " seen" : "") + '"><div class="ideahead">' + (r.x.kind === "gear" ? "\u{1F3A9}" : r.x.kind === "room" ? "\u{1F6CF}\uFE0F" : "\u{1F43E}") + " <b>" + esc(r.x.name) + "</b> <span class=\"fact\">" + esc(r.x.kind === "gear" ? "Accessory \u00b7 " + ({ hat: "head", eyes: "eyes", snack: "snack / held", other: "other" }[r.x.slot] || "") : r.x.kind === "room" ? "Room decor \u00b7 " + String(r.x.slot || "").replace("_", " ") : (r.x.types || []).join(" / ")) + "</span>" +
      '<label class="ideaseen"><input type="checkbox" data-ideaseen="' + r.st.id + ":" + r.i + '"' + (r.x.seen ? " checked" : "") + "> Seen</label></div>" +
      '<div class="muted small">by <b>' + esc(r.st.name) + "</b> \u00b7 " + esc(new Date(r.x.date + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })) +
      (r.x.animal ? " \u00b7 based on: " + esc(r.x.animal) : "") + "</div>" +
      (r.x.lore ? '<p class="idealore">' + esc(r.x.lore) + "</p>" : "") + "</div>";
  const fresh = rows.filter(r => !r.x.seen), seen = rows.filter(r => r.x.seen);
  const shown = busy.allIdeas ? fresh : fresh.slice(0, 8);
  h += fresh.length ? '<div class="idealist">' + shown.map(card).join("") + "</div>" : '<p class="muted small">No new ideas \u2014 you\u2019ve seen them all. \u2705</p>';
  if (fresh.length > 8) h += '<button class="btn ghost small" data-act="allIdeas">' + (busy.allIdeas ? "Show fewer" : "Show all " + fresh.length + " new") + "</button>";
  // ideas already checked as seen: one short line each, tucked away
  if (seen.length) {
    const kind = x => x.kind === "gear" ? "\u{1F3A9}" : x.kind === "room" ? "\u{1F6CF}\uFE0F" : "\u{1F43E}";
    h += '<details class="seenideas" style="margin-top:10px;"' + (busy.seenIdeas ? " open" : "") + '><summary data-act="seenIdeas"><b>\u2705 Seen ideas</b> <span class="muted small">(' + seen.length + ")</span></summary>" +
      '<div class="seenlist">' + seen.map(r => '<div class="seenrow"><span>' + kind(r.x) + " <b>" + esc(r.x.name) + '</b> <span class="muted small">by ' + esc(r.st.name) + " \u00b7 " +
        esc(new Date(r.x.date + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" })) + "</span></span>" +
        '<label class="ideaseen small"><input type="checkbox" data-ideaseen="' + r.st.id + ":" + r.i + '" checked> Seen</label></div>').join("") + "</div></details>";
  }
  return h + "</div>";
}
function teacherCollectorCard() {
  return '<div class="card"><div class="card-head"><h2>\u{1F9D1}\u200D\u{1F3EB} Your collection</h2><span class="fact">battle your students!</span></div>' +
    '<p class="lede" style="font-size:13.5px;">Your own collection. Students battle you as <b>' + esc(tplayer().name) + "</b> after they reach the weekly XP goal and ask (see Battle requests).</p>" +
    (() => { const c = (cls.teacher || {}).coll || {}, ks = Object.keys(c), low = ks.filter(k => (Number(c[k] && c[k].lvl) || 1) < 100).length;
      return ks.length ? '<div class="row" style="margin-top:8px;align-items:center;gap:10px;"><button class="btn small" data-act="teacherMax"' + (low ? "" : " disabled") + ">\u2B06\uFE0F Set all my creatures to level 100</button>" +
        '<span class="muted small">' + (low ? low + " of " + ks.length + " below level 100" : "All " + ks.length + " are level 100 \u2705") + "</span></div>" : ""; })() +
    (() => { const c = (cls.teacher || {}).coll || {}, U = ULTRA_FAMS.concat(CLUB_ULTRA_FAMS), need = U.filter(f => !c[f] || (Number(c[f].lvl) || 1) < 100).length;   // 🌈 Nov 9
      return '<div class="row" style="margin-top:8px;align-items:center;gap:10px;"><button class="btn small" data-act="teacherUltra"' + (need ? "" : " disabled") + ">\u{1F308} Give me every Ultra Legendary at level 100</button>" +
        '<span class="muted small">' + (need ? (U.length - need) + " of " + U.length + " Ultras at level 100" : "All " + U.length + " Ultras are yours at level 100 \u2705") + "</span></div>"; })() + "</div>" +
    collectorTab(tctx());
}
// While a finger/mouse is pressed, hold page redraws until it lifts. Otherwise a redraw from someone else's
// update (25 kids playing at once) swaps the button out mid-click and the click is lost.
let ptrDown = false, heldRender = null, battleScroll = null;
addEventListener("pointerdown", () => { ptrDown = true; }, true);
const ptrUp = () => setTimeout(() => { ptrDown = false; if (heldRender !== null) { const f = heldRender; heldRender = null; render(f); } }, 60);
addEventListener("pointerup", ptrUp, true); addEventListener("pointercancel", ptrUp, true);
// Live updates from the database are bundled into one redraw.
let liveTimer = null;
let liveNow = false;   // true while redrawing for a database update (typed text is kept)
/* ✏️ Dec 16 (Ms. Ariana): "when I edit tomorrow's Morning / Afternoon mode, the screen flashes every few seconds and writes over my edits".
   Every student XP update redrew the whole console. Now: while you're typing in a box (or have a menu open), the live redraw waits until you
   click out of it (at most 45 seconds), and boxes without an id keep what you typed too. */
let liveWaitSince = 0;
const typingNow = () => { const a = document.activeElement; return !!(a && app && app.contains(a) && a.matches("input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=button]), textarea, select")); };
function liveRender() { if (liveTimer) return; liveTimer = setTimeout(() => { liveTimer = null;
  if (typingNow() && !SCREEN) { if (!liveWaitSince) liveWaitSince = Date.now(); if (Date.now() - liveWaitSince < 45000) { liveTimer = setTimeout(() => { liveTimer = null; liveRender(); }, 1500); return; } }
  liveWaitSince = 0; liveNow = true; try { render(); } finally { liveNow = false; } }, 120); }
if (typeof document !== "undefined") document.addEventListener("focusout", () => { if (liveWaitSince) setTimeout(() => { if (!typingNow() && liveWaitSince) { liveWaitSince = 0; liveNow = true; try { render(); } finally { liveNow = false; } } }, 400); });
// Keep what the user typed (and where the cursor is) when the page redraws for someone else's update.
function saveFields(root) {
  const out = {}, act = document.activeElement;
  root.querySelectorAll("input, textarea, select").forEach(el => {
    if (el.type === "file") return; const key = fieldKey(el); if (!key) return;
    // 🐞 Dec 11 (Ms. Ariana): ticks were lost on a live redraw, so an unticked "Show it to students" came back ticked and the announcement saved as showing
    if (el.type === "checkbox" || el.type === "radio") { if (el.checked !== el.defaultChecked) out[key] = { c: el.checked }; return; }
    const changed = el.tagName === "SELECT" ? [...el.options].some(o => o.selected !== o.defaultSelected) : el.value !== el.defaultValue;
    if (changed || el === act) out[key] = { v: el.value, focus: el === act, s: el.selectionStart, e: el.selectionEnd };
  });
  return out;
}
// a field's address: its id, or its first data-… attribute (most Morning / Afternoon mode boxes have no id)
function fieldKey(el) { if (el.id) return "#" + el.id; const a = [...el.attributes].find(x => /^data-/.test(x.name)); return a ? "[" + a.name + '="' + String(a.value).replace(/["\\]/g, "\\$&") + '"]' : ""; }
function restoreFields(saved) {
  Object.entries(saved).forEach(([key, f]) => {
    let el = null; try { el = key[0] === "#" ? document.getElementById(key.slice(1)) : app.querySelector(key); } catch (e) {} if (!el) return;
    if ("c" in f) { el.checked = f.c; return; }
    el.value = f.v;
    if (f.focus) { el.focus(); try { el.setSelectionRange(f.s, f.e); } catch (e) {} }
  });
}
// 📺 Dec 1: the Present Meter is drawn at one fixed size (1600 × 900) and scaled to fit, so it looks the same on a half screen, a shared screen or the projector
function fitMeter() { const m = document.querySelector(".gsmeter"); if (!m) return; const top = m.parentElement.getBoundingClientRect().top + scrollY - (SCREEN ? 0 : 0);
  const w = m.parentElement.clientWidth, hgt = innerHeight - Math.max(0, m.parentElement.getBoundingClientRect().top) - 12, z = Math.max(.3, Math.min(w / 1600, hgt / 900));
  m.style.zoom = z.toFixed(3); }
if (typeof window !== "undefined") addEventListener("resize", () => { try { fitMeter(); } catch (e) {} });
function render(force) {
  if (ptrDown) { heldRender = heldRender || !!force; return; }
  if (SCREEN && !PJEV) try { screenFollow(); } catch (e) {}
  if (PJEV) mode = PJEV === "meter" || PJEV === "battle" ? "battle" : "class";   // 📺 the event inside the projector frame
  if (PJEV && (!cls || !studentsLoaded)) { app.innerHTML = ""; return; }   // 🩹 Dec 7: nothing (not the Keep) until the class has loaded
  if (SCREEN && !PJEV) try { pjScreenSync({ cls, students, pics: wpics, news: npics, show: !!cls && pjOn(cls) && !mmState(cls) && !dcShowing(cls), evUrl: pjEvUrl }); } catch (e) { console.error(e); }
  if (!SCREEN) cuConsole({ cls: () => cls, students: () => students, flash, rerender: () => render(), save: async d => { try { await updateDoc(classRef, d); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } } });
  if (!SCREEN) incConsole({ cls: () => cls, students: () => students, flash,
    // 🔨 Dec 15: an auction prize picture (shrunk, saved in rewards/auction.pics); file null = remove it
    aucPic: async (id, file) => { try { const img = file ? await shrinkImage(file, 280) : ""; await setDoc(rewardPicRef("auction"), { pics: { [id]: img } }, { merge: true });
      const P = Object.assign({}, rpics["p:auction"] || {}, { [id]: img }); rpics = Object.assign({}, rpics, { "p:auction": P }); aucSetPics(P); if (file) flash("\u{1F4F7} Prize picture saved.", true); liveRender(); } catch (e) { flash("Couldn\u2019t save the picture \u2014 " + (e.code || e.message)); } },
    save: async (d, msg) => { try { await updateDoc(classRef, d); if (msg) flash(msg, true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } } });
  if (SCREEN && !PJEV) try { incRevealSync({ cls, teacher: true }); } catch (e) {}
  if (!SCREEN) pjConsole({ cls: () => cls, students: () => students, pics: () => wpics, flash, rerender: () => render(), save: async (d, msg) => { try { await updateDoc(classRef, d); if (msg) flash(msg, true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } },
    upload: async (file, id) => { const img = await fitPic(file, 1400); await setDoc(weekPicFor(id), { img, at: new Date().toISOString() }); wpics = Object.assign({}, wpics, { [id]: img }); },
    remove: async id => { await deleteDoc(weekPicFor(id)).catch(() => {}); const w = Object.assign({}, wpics); delete w[id]; wpics = w; render(); } });
  try { rocketSync(cls, students, !PJEV && (SCREEN || mode === "class" || mode === "battle")); } catch (e) {}
  try { warmPicSync(); } catch (e) {}
  try { if (!SCREEN) brSync(cls); } catch (e) {}   // 🏆 Dec 2: start today's planned Bracket Battle
  if (!PJEV) try { const S0 = mmState(cls); newsPopSync({ cls, students, pics: npics, teacher: true, skip: mode === "guide" || (SCREEN && S0 && S0.step.k === "news"),
    close: () => updateDoc(classRef, { "newsShow.open": false }).catch(e => flash("Couldn\u2019t close it \u2014 " + (e.code || e.message))) }); } catch (e) {}
  if (!PJEV) try { wheelSync({ cls, teacher: true, students, close: () => updateDoc(classRef, { "wspin.open": false }).catch(e => flash("Couldn\u2019t close it \u2014 " + (e.code || e.message))) }); } catch (e) {}
  wcConsole({ cls: () => cls, render: () => render(), save: d => updateDoc(classRef, d) }); if (!SCREEN) { setTimeout(() => wcPull(false), 2500); setInterval(() => wcPull(false), 10 * 60e3 + 5e3); }   // 🏆 Winter Cup (Nov 30)
  dcConsole({ cls: () => cls, save: async (d, msg) => { try { await updateDoc(classRef, d); if (msg) flash(msg, true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } } });   // 🏁 Dec 2
  brConsole({ cls: () => cls, students: () => students, flash, rerender: () => render(), save: async (d, msg) => { try { await updateDoc(classRef, d); if (msg) flash(msg, true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } } });   // 🏆 Dec 2
  fsConsole({ cls: () => cls, students: () => students, save: async (d, msg) => { try { await updateDoc(classRef, d); if (msg) flash(msg, true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } } });   // 👗 Nov 30
  domeConsole({ cls, render: () => render(), save: async (d, msg) => { try { await updateDoc(classRef, d); if (msg) flash(msg, true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } } });
  galTeacher({ render: () => render() });
  mxConsole({ cls, flash, save: async (d, msg) => { try { await updateDoc(classRef, d); if (msg) flash(msg, true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } },
    upload: async (file, id, max) => { const img = await fitPic(file, max || 1600); await setDoc(newsPicFor(id), { img, at: new Date().toISOString() }); npics = Object.assign({}, npics, { [id]: img }); render(); },
    remove: id => deleteDoc(newsPicFor(id)).catch(() => {}),
    uploadWeek: async (file, id) => { const img = await fitPic(file, 1600); await setDoc(weekPicFor(id), { img, at: new Date().toISOString() }); wpics = Object.assign({}, wpics, { [id]: img }); render(); },
    removeWeek: async id => { await deleteDoc(weekPicFor(id)).catch(() => {}); const w = Object.assign({}, wpics); delete w[id]; wpics = w; render(); },
    // 📅 Dec 11: next week's plan (mmextra.js) — redraw, and move "nx-wk-…" pictures into place on Monday
    rerender: () => render(), weekIds: () => Object.keys(wpics || {}), weekReady: () => wkReady,
    copyWeek: async (from, to) => { const img = (wpics || {})[from]; if (!img) return; await setDoc(weekPicFor(to), { img, at: new Date().toISOString() }); await deleteDoc(weekPicFor(from)).catch(() => {}); const w = Object.assign({}, wpics, { [to]: img }); delete w[from]; wpics = w; } });
  // 🦆 Nov 29: the student screen (projector tab) opens the Duck Showdown on the guided modes' Duck Showdown step, or whenever "Show to students" is on
  try { if (SCREEN) { const S1 = mmState(cls), on = PJEV ? PJEV === "sd" : (S1 && S1.step.k === "sd") || !!(cls && cls.duckSD && cls.duckSD.show);
      showdownSync({ cls: on ? Object.assign({}, cls, { duckSD: Object.assign({}, (cls && cls.duckSD) || {}, { show: true }) }) : Object.assign({}, cls, { duckSD: Object.assign({}, (cls && cls.duckSD) || {}, { show: false }) }) }); }
    else showdownSync({ cls, teacher: true, save: sdSave, setShow: sdShow }); } catch (e) {}
  if (!PJEV) try { shoutSync({ cls, teacher: true, students, manual: talkDoc.shout || [], flash, rerender: () => render(),
    saveManual: async L => { talkDoc = Object.assign({}, talkDoc, { shout: L }); render(); try { await setDoc(talkRef, talkDoc); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } },
    show: async S => { try { await updateDoc(classRef, { shout: S }); cls.shout = S; flash("\u{1F4E3} Shoutouts are on every screen.", true); } catch (e) { flash("Couldn\u2019t show it \u2014 " + (e.code || e.message)); } render(); },
    close: () => updateDoc(classRef, { "shout.open": false }).catch(e => flash("Couldn\u2019t close it \u2014 " + (e.code || e.message))) }); } catch (e) {}
  if (!PJEV) try { lvlSync({ cls, teacher: true, flash, rerender: () => render(), close: () => updateDoc(classRef, { "lvlup.open": false }).catch(e => flash("Couldn\u2019t close it \u2014 " + (e.code || e.message))),
    show: d => updateDoc(classRef, { lvlup: d }).then(() => flash("\u{1F4A1} The level-up shoutout is on every screen.")).catch(e => flash("Couldn\u2019t show it \u2014 " + (e.code || e.message))) }); } catch (e) {}
  if (!force && mode === "guide" && ctab === "collector" && collectorBusy()) return;   // don't redraw mid egg-hatch or page flip
  document.getElementById("wrap").className = mode === "class" || mode === "battle" ? "wrap wide" : "wrap";
  if (SCREEN && mode === "battle" && gsOn(cls)) document.getElementById("wrap").className = "wrap wide gsfull";
  document.body.classList.toggle("gsfullon", !!(SCREEN && mode === "battle" && gsOn(cls)));   // 📺 the Present Meter fills the projector
  document.getElementById("pageTitle").textContent = mode === "class" ? "The Keep" : mode === "battle" ? (gsOn(cls) ? "Present Meter" : "Battle Area") : "Companion Keep Console";
  document.getElementById("eyebrow").textContent = mode === "class" ? ((cls && cls.weekLabel) || "This week")
    : (cls && cls.className ? cls.className + (cls.weekLabel ? "  ·  " + cls.weekLabel : "") : "Teacher console");
  document.getElementById("rulesCard").hidden = !(mode === "guide" && ctab === "settings");

  let top = "";
  if (mode === "battle" && !battleOn(cls) && !gsOn(cls)) mode = "guide";   // no Battle Area outside special modes
  if (SCREEN && mode === "guide") mode = "class";
  const bat = gsOn(cls) ? '<button class="btn small" data-act="battleView" style="background:#1F7A3E;">\u{1F381} Present Meter</button>' : battleOn(cls) ? '<button class="btn small" data-act="battleView" style="background:#5B2A86;">\u2694\uFE0F Battle Area</button>' : "";
  const sk = soloOn(cls) ? soloCfg(cls) : null;   // 📽️ Nov 7: the class screen for solo potions / feast (projector)
  const ssBtn = sk ? '<button class="btn small" data-act="soloScreen" style="background:#7A3FB0;">' + (sk.key === "haunt" ? "\u{1F9EA} Class Cauldron" : sk.key === "gobble" ? "\u{1F37D}\uFE0F Class Feast" : sk.key === "jingle" ? "\u{1F36A} Class Bakery" : sk.icon + " Class " + esc(sk.name)) + "</button>" : "";
  if (mode === "guide") top = classPicker() + '<button class="btn small" data-act="classView">Class view</button>' + bat + ssBtn + '<button class="btn ghost small" data-act="signOut">Sign out</button>';
  else if (mode === "class") top = bat + ssBtn + '<button class="btn ghost small" data-act="testParty">Test celebration</button><button class="btn ghost small" data-act="backConsole">Back to console</button>';
  else if (mode === "battle") top = ssBtn + '<button class="btn small" data-act="classView">The Keep</button><button class="btn ghost small" data-act="backConsole">Back to console</button>';
  if (SCREEN && (mode === "class" || mode === "battle")) top = "";
  document.getElementById("topActions").innerHTML = top;

  let h = flashMsg ? '<div class="banner ' + (flashOk ? "info" : "bad") + '">' + esc(flashMsg) + "</div>" : "";
  if (mode === "boot") h += '<div class="card"><p class="lede">Connecting to your class…</p></div>';
  else if (mode === "noconfig") h += '<div class="card"><h2>Almost there</h2><p class="lede" style="margin-top:8px;">Paste your Firebase settings into <code>js/firebase-config.js</code> (see README.md), then reload.</p></div>';
  else if (mode === "signin") h += '<div class="card"><div class="card-head"><h2>Teacher sign-in</h2></div><p class="lede">Sign in with your school Google account.</p><div class="row" style="margin-top:14px;"><button class="btn" data-act="signIn">Sign in with Google</button></div><p class="lede" style="margin-top:12px;font-size:13.5px;">Students: use the student link your teacher sent.</p></div>';
  else if (mode === "denied") h += '<div class="card"><h2>This console is for the teacher</h2><p class="lede" style="margin-top:8px;">' + esc(user && user.email) + ' isn’t a teacher of any class yet. Ask your school’s Companion Keep admin to add you.</p><div class="row" style="margin-top:14px;"><button class="btn ghost" data-act="signOut">Use a different account</button></div></div>';
  else if (mode === "setup") h += viewSetup();
  else if (PJEV === "solo") { setTimeout(() => { try { if (soloOn(cls) && !soloScreenOpen()) { soloScreenSync(students, cls); soloScreenOpenNow(); } soloFit(); } catch (e) {} }, 0); }   // 🍪 Dec 15: the solo event screen inside the projector frame
  else if (PJEV === "inc") h += incScreen(cls, students);   // 🏆 the Weekly Incentive inside the projector frame
  else if (PJEV === "wcup") h += '<div class="mxscreen wcscreen">' + wcPage(cls, students, { screen: true }) + "</div>";   // 📺 Dec 4: the Winter Cup inside the projector frame
  else if (PJEV && mode === "class") h += keepHTML(cls, students, popIds, badgeShout());
  else if (SCREEN && mode === "class" && mmState(cls) && mmState(cls).step.k === "news") h += mmScreenChip(cls) + mmNewsScreen(cls, students, npics);
  else if (SCREEN && mode === "class" && !mmState(cls) && dcShowing(cls)) h += mmScreenChip(cls) + dcScreen(cls, students);   // 📺 Dec 3: a challenge announced mid-day
  else if (SCREEN && mode === "class" && mmState(cls) && mxScreen(mmState(cls).step, cls, students, Object.assign({}, npics, wpics))) { { const S = mmState(cls), ik = S.step.k === "inc" ? (S.step.v !== "check" ? "inc-" + incKey(cls) : "") : S.step.k;   // 🏆 the incentive\u2019s cutscene: once a week, on its rules step
      if (ik && hasIntro(ik)) setTimeout(() => playIntro(ik, S.step.k === "inc" ? "inc:" + weekKey(cls) + ":" + incKey(cls) : S.id + ":" + S.i + ":" + S.step.k), 0); } if (screenPatch(h + mmScreenChip(cls), mmState(cls), mxScreen(mmState(cls).step, cls, students, Object.assign({}, npics, wpics)))) return; h += mmScreenChip(cls) + mxScreen(mmState(cls).step, cls, students, Object.assign({}, npics, wpics)); }   // ☀️ Nov 30: music, warm-up, slides, videos
  else if (mode === "class") h += (SCREEN ? mmScreenChip(cls) : "") + secretBanner(cls, true) + miniBanner(students, cls) + partyBanner(students, cls) + shoutTicker(students, cls) + keepHTML(cls, students, popIds, badgeShout());
  else if (mode === "battle" && gsOn(cls)) h += (SCREEN ? mmScreenChip(cls) : "") + gsScreen(cls, students);   // 🎄 the Present Meter
  else if (mode === "battle") h += (SCREEN ? mmScreenChip(cls) : "") + shoutTicker(students, cls) + battleHTML(cls, students, battleFx) + ghost2Card() + (isFrost(cls) ? "" : healControls());
  else {
    const np = prizesOpen(), nd = waitingDoors(students, cls).length;
    const tabs = [["daily", "\u{1F4C5} Daily"], ["modes", "\u{1F9ED} Morning & Afternoon"], ["notebooks", "\u{1F4D3} Notebooks"], ["inc", "\u{1F3C6} Weekly Incentive"], ["glance", "\u{1F440} At a glance"], ["catchup", "\u{1F4DD} Catch-Up Notes"], ["students", "\u{1F43E} Students"], ["clubs", "\u{1F3A8} Clubs"], ["collector", "\u{1F95A} Collector"], ["events", "\u2728 Events" + (eventMode(cls) ? " " + SEASON.icon : "") + (np + nd ? ' <span class="tbadge" aria-label="' + (np + nd) + ' to check">' + (np + nd) + "</span>" : "")], ["rewards", "\u{1F48E} Vault Rewards"], ["quest", "\u{1F5FA}\uFE0F Quest"], ["limitless", "\u267E\uFE0F Limitless Goals"], ["settings", "\u2699\uFE0F Settings"]];
    { const S = mmState(cls); if (S && S.step.k === "inc" && S.step.v !== "check" && cls.inc && !((a0 => a0 && a0.d === azToday() && (a0.m === S.k || a0.m === "am"))(incAnn(cls))) && !incAnnBusy) { incAnnBusy = true; updateDoc(classRef, { "inc.ann": { wk: weekKey(cls), d: azToday(), m: S.k } }).catch(() => {}).finally(() => { incAnnBusy = false; }); } }   // 📜 rules shown this week
    { const S = mmState(cls), key = S ? S.id + ":" + S.i : ""; if (key !== mmKey) { mmKey = key; mmScroll = !!S; mmAll = false; if (S) { ctab = MODE_CARDS.includes(S.step.card) ? "modes" : S.step.tab; if (S.step.k === "shout") setShoutMode(S.k); } } }
    if (!tabs.some(x => x[0] === ctab)) ctab = "daily";
    h += mmBar(cls, students, mmAll);
    if (nd && nd > doorHidden) h += '<div class="banner prizealert"><span>\u{1F6AA} <b>' + nd + " door" + (nd === 1 ? "" : "s") + "</b> to check" + doorNames() + '</span><span class="row" style="gap:8px;"><button class="btn small" data-act="goDoors">Check doors</button><button class="btn ghost small" data-act="hideDoors">Hide</button></span></div>';
    { const pn = portalList().filter(r => !r.sent).length; if (pn) h += '<div class="banner prizealert"><span>\u{1F4E4} <b>' + pn + " student" + (pn === 1 ? "" : "s") + "</b> on their own plan to send to the portal" + '</span><span class="row" style="gap:8px;"><button class="btn small" data-goto="daily:#portalCard">See the list</button></span></div>'; }
    // 🌽→🎁 Dec 3 (Ms. Ariana): Gobble-Palooza never switched off, so December still said corn. One button: Jingle Jam on, Gobble off,
    // and everyone KEEPS their balance (their corn becomes presents). Nothing on the students changes.
    if (cls && cls.gobble && !cls.jingle && azToday() > GOBBLE_TO && azToday() <= JINGLE_TO && !cls.frost && !cls.heart && !cls.lucky && !cls.spring) h += '<div class="banner prizealert"><span>\u{1F33D} <b>Gobble-Palooza is still on</b>, so the Keep still says corn. Switch to Jingle Jam presents: everyone keeps their balance (their corn becomes presents).</span><span class="row" style="gap:8px;"><button class="btn small gold" data-act="cornToPresents">\u{1F381} Switch to presents</button></span></div>';
    { const mm = gsMsMissing(cls, students); if (mm.length) h += '<div class="banner prizealert"><span>\u{1F381} <b>The class unlocked the ' + mm.map(m => m + "%").join(" and ") + " present" + (mm.length === 1 ? "" : "s") + "</b> on the Present Meter, but no prize is typed in yet, so the meter can\u2019t show what\u2019s inside.</span><span class=\"row\" style=\"gap:8px;\"><button class=\"btn small gold\" data-goto=\"events:#gsMs25\">Add the prizes</button></span></div>"; }   // 🎁 Dec 3
    if (rkNeedsLink(cls)) h += '<div class="banner prizealert rkremind"><span>\u{1F680} <b>Good morning! Paste today\u2019s Rocketship link.</b> It changes every day, so the student button stays off until you do.</span><span class="row" style="gap:6px;flex:1;min-width:240px;"><input id="rkLinkIn2" class="mxin" style="flex:1;min-width:180px" placeholder="Paste today\u2019s Rocketship link"><button class="btn small gold" data-act="rkLinkSave">\u{1F4BE} Save</button></span></div>';   // 🚀 Dec 8
    { const qn = questNeedPics(students, rpics); if (qn.length) h += '<div class="banner prizealert"><span>\u{1F5FA}\uFE0F\u{1F4F8} <b>' + qn.length + " Grade Level Quest prize" + (qn.length === 1 ? "" : "s") + "</b> need a picture: " + qn.map(x => esc(x.s.name) + " (" + esc(x.P.name || "prize") + (x.changed ? ", new pick" : "") + ")").join(", ") + '</span><span class="row" style="gap:8px;"><button class="btn small" data-ctab="quest">Add pictures</button></span></div>'; }   // 🗺️ Dec 2
    { const np2 = needPicList(students, cls); if (np2.length) h += '<div class="banner prizealert"><span>\u{1F4F8} <b>' + np2.length + " new vault prize" + (np2.length === 1 ? "" : "s") + "</b> picked by students: add a picture for " + np2.map(x => esc(x.name) + " (" + esc(x.reward.name || "prize") + ")").join(", ") + '</span><span class="row" style="gap:8px;"><button class="btn small" data-goto="rewards:.rgtr.needpic">Add pictures</button><button class="npx" data-act="npOk" title="The pictures already there are fine: hide this">\u00d7</button></span></div>'; }
    { const vm = vaultMissing(); if (vm.length) h += '<div class="banner prizealert vmiss"><span>\u{1F48E} <b>' + vm.length + " opened vault" + (vm.length === 1 ? "" : "s") + "</b> whose prize didn\u2019t reach your Prize winners list:</span>" +
      '<span class="vmlist">' + vm.map(r => '<span class="vmrow"><b>' + esc(r.s.name) + "</b> \u00b7 week of " + new Date(r.wk + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " \u00b7 " + esc(r.p.name || "Vault reward") +
        ' <button class="btn small" data-act="vmAdd" data-sid="' + esc(r.s.id) + '" data-wk="' + r.wk + '">\u{1F381} Add to Prize winners</button><button class="btn ghost small" data-act="vmNo" data-sid="' + esc(r.s.id) + '" data-wk="' + r.wk + '" title="There was no prize to order for this one">No prize</button></span>').join("") + "</span></div>"; }   // 🩹 Dec 3
    if (np && np > prizeHidden) h += '<div class="banner prizealert"><span>\u{1F381} <b>' + np + " prize" + (np === 1 ? "" : "s") + "</b> to order or give" + prizeNames() + '</span><span class="row" style="gap:8px;"><button class="btn small" data-goto="events:#prizeCard">View prizes</button><button class="btn ghost small" data-act="hidePrizes">Hide</button></span></div>';
    h += '<div class="tabs ctabs" role="tablist">' + tabs.map(([k, l]) => '<button role="tab" class="tab' + (ctab === k ? " on" : "") + '" data-ctab="' + k + '" aria-selected="' + (ctab === k) + '">' + l + "</button>").join("") + "</div>";
    if (ctab === "daily") h += pjCard(cls, pjEvs()) + wcCard(cls) + domeTeamReminder(cls) + domeTeamCard(cls, students) + dropCard(students, cls) + talkHTML() + viewDaily() + secretAdmin(students, cls, secretDoc) + lvlCard(cls, students, busy) + vaultWeekCard() + portalCard() + spinCard() + showdownCard() + planetAdmin(students, cls) + galTeacherCard(students) + countdownAdmin() + scAdmin(cls, students) + boostAdmin() + miniAdmin(students, cls) + puddleAdmin(students, cls) + partyAdmin(students, cls) + recessAdmin(students, cls) + surpriseAdmin(students, cls) + viewWeekDoor() + viewRewards() + nebbleAdmin(students, cls);   // Nov 13: Nebbles at the bottom, Secret Students under the students
    else if (ctab === "students") h += viewAssign() + minCard("viewas", viewAsCard(), true) + minCard("standings", viewStandings(), true) + minCard("roster", rosterAdmin(students, busy)) + minCard("lock", lockCard(students, cls)) + minCard("pass", passAdmin(students, cls)) + minCard("flames", '<div class="card"><div class="card-head"><h2>\u{1F525} Flame names</h2></div>' + flameAdmin(students) + "</div>") +
      minCard("losses", viewLosses()) + minCard("subswap", subSwapCard()) + minCard("wkgoal", wkGoalCard()) + minCard("axo", axoAdmin(students, cls, busy, esc)) + minCard("kd", kdAdmin(students, cls));   // Nov 6: personal-link cards removed (Google sign-in), clubs got their own tab
    else if (ctab === "clubs") h += clubsAdmin(students, cls, busy);
    else if (ctab === "modes") h += mxReminder(cls) + mmStartCard(cls) + mxSetup(cls, students, Object.assign({}, npics, wpics), mmState(cls)).replace(/<\/details>$/, fsSetupHTML(cls, students) + "</details>") + mgSetupCard(cls) +
      shoutCard(students, cls, talkDoc.shout || []) + newsAdminHTML(cls, students, npics, newsEditing);   // 🧭 Dec 7 (Ms. Ariana): Morning / Afternoon mode and everything to prep them
    else if (ctab === "notebooks") h += notebooksTab();   // 📓 Dec 7
    else if (ctab === "inc") h += incAdmin(students, cls);   // 🏆 Dec 7: its own tab
    else if (ctab === "catchup") h += catchUpTab(students, cls);   // 📝 Dec 14
    else if (ctab === "glance") h += pjRkGlance(cls, students) + glanceTab(students, cls, busy.glBack, busy.glSub);
    else if (ctab === "collector") h += viewLiveBattles() + tbRequestsCard(students, cls, battles, teacherBusy()) + teacherCollectorCard() + viewCollector();
    else if (ctab === "rewards") h += rewardAdmin(students, cls, rpics, busy);   // Subject swaps live on the Students tab only (Nov 4); the vault reads the same setting
    else if (ctab === "quest") h += questTracker(students, rpics);
    else if (ctab === "limitless") h += limitlessAdmin(students, cls, rpics, busy);   // ♾️ Dec 18
    else if (ctab === "events") h += gshowAdmin(students, cls) + heistAdmin(students, cls) + revengeAdmin(students, cls) + (isHaunt(cls) || isGobble(cls) || isJingle(cls) || isFrost(cls) || isHeart(cls) || isLucky(cls) || isSpring(cls) ? soloAdmin(students, cls, azToday()) : "") + ghost2Card() + prize2Card() + viewModes() + viewSaveCheck() + viewBossHits() + (eventMode(cls) || waitingDoors(students, cls).length ? viewDoors() : "") + duckAdmin() + (eventMode(cls) ? viewBucket() + viewPrizes() + viewShop() : prizeRows().length ? viewPrizes() : "");
    else h += myClassCard() + (ACCESS.admin ? schoolAdmin() : "") + calendarCard(cls, busy) + viewClassSettings();
  }

  const active = document.activeElement, keep = active && active.id && active.matches("input, textarea") ? { id: active.id, v: active.value, pos: active.selectionStart } : null;
  const fields = liveNow ? saveFields(app) : {};
  // Battle on screen: draw only the battle (the console under it has hundreds of creature pictures; redrawing them every replay step made battles lag)
  if (mode === "guide" && ctab === "collector" && cls && battleShowing()) { if (battleScroll == null) battleScroll = scrollY; app.innerHTML = collectorOverlays(tctx()); return; }
  h = teacherize(h);
  if (SCREEN) { if (h === lastScreenHTML && app.innerHTML) return; lastScreenHTML = h; app.dataset.scr = ""; }   // 📺 Nov 30: the student screen only redraws when something on it changed (it was flashing + closing videos)
  { const full = h + (mode === "guide" ? '<p class="muted small" style="text-align:center;margin:18px 0 6px;opacity:.6;">Version ' + APP_V + " \u00b7 console " + CONSOLE_V + "</p>" : "") + (mode === "guide" && ctab === "collector" && cls ? collectorOverlays(tctx()) : "");
    if (SCREEN && app.firstChild) morphInto(app, full); else app.innerHTML = full; }   // 📺 Dec 15: the projector screens only change what changed (no flashing on every XP update)
  fitMeter();
  if (mode === "guide") try { foldAll(app); } catch (e) {}
  if (mode === "guide") try { mmFocus(); } catch (e) {} else document.body.classList.remove("mmsolo");
  if (battleScroll != null) { scrollTo(0, battleScroll); battleScroll = null; }
  if (cls && !PJEV) partySync(partyCtx());
  miniSync(cls);
  restoreFields(fields);
  if (keep) { const n = document.getElementById(keep.id); if (n) { n.value = keep.v; n.focus(); try { n.setSelectionRange(keep.pos, keep.pos); } catch (e) {} } }
  renderRules();
  if (!baseTitle) baseTitle = document.title;
  const np = cls && mode === "guide" ? prizesOpen() : 0;
  document.title = (np ? "(" + np + " \u{1F381}) " : "") + baseTitle;   // shows on the browser tab too
}
let baseTitle = "";

function renderRules() {
  const tb = document.querySelector("#itemTable tbody");
  if (tb && !tb.innerHTML) tb.innerHTML = ITEMS.map(it => "<tr><td>" + itemArt(it, "gimg") + " " + esc(it.name) + '</td><td class="eff">' +
    (it.streak ? it.streak + "-day 120 XP streak" : "You award it after a pet disappears and the student hits 120 again") + "</td></tr>").join("");
}

function viewSetup() {
  return '<div class="card"><div class="card-head"><h2>Set up your class</h2></div><div class="row">' +
    '<div class="field" style="flex:1;min-width:210px;"><label for="setClass">Class name</label><input id="setClass" type="text" maxlength="48" placeholder="Ms. Ariana’s Class"></div>' +
    '<div class="field" style="flex:1;min-width:160px;"><label for="setWeek">Week label</label><input id="setWeek" type="text" maxlength="32" placeholder="Week of Sept 28"></div>' +
    '<div class="field" style="width:130px;"><label for="setGoal">Daily XP goal</label><input id="setGoal" type="number" min="10" max="2000" step="10" value="120"></div>' +
    '<button class="btn" data-act="saveSetup">Create the class</button></div></div>';
}

/* ---------- daily XP ---------- */
function finalizeBox() {
  if (busy.finalize !== day) return "";
  const f = finalizePreview(cls, students, day);
  // No end-of-day XP uploaded yet: everyone would count as missed (and fill the bucket), so warn first.
  const team = students.filter(x => x.companionId), noData = team.filter(x => arr5(x.xp, null)[day] == null && arr5(x.status, "")[day] !== "c" && arr5(x.status, "")[day] !== "e");
  if (team.length && noData.length === team.length && busy.finalizeAnyway !== day)
    return '<div class="banner warn" style="margin-bottom:12px;"><b>\u26A0\uFE0F ' + DAYS[day] + "\u2019s end-of-day XP isn\u2019t uploaded yet.</b> If you finalize now, every student counts as missing " + goalXP(cls) + " XP" +
      (eventMode(cls) ? " and the " + esc(SEASON.bucket) + " would get <b>+" + f.candy + "</b> " + SEASON.cur : "") + ". Upload the day\u2019s XP first, then finalize." +
      '<div class="row" style="margin-top:8px;"><button class="btn ghost small" data-act="finalizeCancel">OK, I\u2019ll upload first</button><button class="btn ghost small" data-act="finalizeAnyway">Finalize anyway</button></div></div>';
  return '<div class="banner warn" style="margin-bottom:12px;"><b>Finalize ' + DAYS[day] + "?</b> This locks in the day and counts it toward health." +
    (noData.length ? "<br>\u26A0\uFE0F No end-of-day XP yet for: " + noData.map(x => esc(x.name)).join(", ") + " (they count as missed)." : "") +
    "<br>" + f.missed.length + " student" + (f.missed.length === 1 ? "" : "s") + " missed " + goalXP(cls) + " XP" + (f.missed.length ? ": " + f.missed.map(x => esc(x.name)).join(", ") : "") + "." +
    (eventMode(cls) ? "<br>" + SEASON.coin + " " + SEASON.bucket + " gets <b>+" + f.candy + "</b> " + SEASON.cur + "." : "") +
    "<br>\u2B50 Full health: <b>" + f.full.length + "</b> student" + (f.full.length === 1 ? "" : "s") + " (they go on your reward list)." +
    (f.died.length ? "<br>\u{1F480} Disappears: " + f.died.map(x => esc(x.name)).join(", ") + " (added to the losses log)." : "") +
    (() => { const tr = teacherReward(students, day); return "<br>\u{1F9D1}\u200D\u{1F3EB} Your creatures: <b>+" + tr.eggs + " egg" + (tr.eggs === 1 ? "" : "s") + "</b>."; })() +
    '<div class="row" style="margin-top:8px;"><button class="btn small" data-act="finalizeOk">Yes, finalize</button><button class="btn ghost small" data-act="finalizeCancel">Cancel</button></div></div>';
}

/* ---------- 📣 Announcement (top of every student's page) ---------- */
function newsAdmin() {
  const n = cls.news || {};
  return '<div class="card newsadmin"><div class="card-head"><h2>\u{1F4E3} Announcement</h2><span class="fact">' + (n.on ? "showing on every page" : "hidden") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Shows at the top of every student\u2019s page, like who\u2019s winning the duck race this week. Change it any time.</p>' +
    '<label class="modebox" style="margin:6px 0;"><input type="checkbox" id="newsOn"' + (n.on ? " checked" : "") + "><span><b>Show the announcement</b></span></label>" +
    '<div class="field"><label for="newsTitle">Title</label><input id="newsTitle" maxlength="80" placeholder="\u{1F986} Weekly Duck Race" value="' + esc(n.title || "") + '"></div>' +
    '<div class="field"><label for="newsText">Message</label><textarea id="newsText" rows="3" maxlength="400" placeholder="Ms. Ariana\u2019s class is in the lead! Keep earning XP!">' + esc(n.text || "") + "</textarea></div>" +
    '<div class="row" style="gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap;">' +
      (npic && n.pic ? '<img src="' + esc(npic) + '" alt="" style="height:64px;border-radius:8px;">' : "") +
      '<label class="btn ghost small">\u{1F4F7} ' + (npic && n.pic ? "Change picture" : "Add a picture") + '<input type="file" id="newsPicFile" accept="image/*" style="display:none;"></label>' +
      (npic && n.pic ? '<button class="btn ghost small" data-act="newsPicOff">Remove picture</button>' : "") +
      '<button class="btn small" data-act="newsSave">Save announcement</button></div>' +
    (n.on ? '<div style="margin-top:10px;"><p class="muted small">Preview:</p>' + newsHTML(cls, npic) + "</div>" : "") + "</div>";
}
/* ---------- ⏳ Countdown on every student's page ---------- */
function countdownAdmin() {
  const c = cls.countdown || {}, at = c.at ? new Date(c.at) : null;
  const local = at ? at.getFullYear() + "-" + String(at.getMonth() + 1).padStart(2, "0") + "-" + String(at.getDate()).padStart(2, "0") + "T" + String(at.getHours()).padStart(2, "0") + ":" + String(at.getMinutes()).padStart(2, "0") : "2026-10-28T08:00";
  return '<div class="card cdadmin"><div class="card-head"><h2>\u23F3 Countdown</h2><span class="fact">' + (c.on && countdownHTML(cls) ? "showing" : "hidden") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Counts down to an event at the top of every student\u2019s page, then hides itself when the time comes. (Start the mini event yourself at that time.)</p>' +
    '<label class="modebox" style="margin:6px 0;"><input type="checkbox" id="cdOn"' + (c.on ? " checked" : "") + "><span><b>Show the countdown</b></span></label>" +
    '<div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end;"><div class="field" style="flex:1;min-width:200px;"><label for="cdTitle">What\u2019s coming</label><input id="cdTitle" maxlength="60" value="' + esc(c.title || "\u{1F383} Trick-or-Treat Night") + '"></div>' +
    '<div class="field"><label for="cdAt">Starts (Arizona time)</label><input id="cdAt" type="datetime-local" value="' + local + '"></div>' +
    '<button class="btn small" data-act="cdSave">Save countdown</button></div>' +
    (countdownHTML(cls) ? '<div style="margin-top:10px;"><p class="muted small">Students see:</p>' + countdownHTML(cls) + "</div>" : "") + "</div>";
}
async function cdSave(more) {
  const v = id => (document.getElementById(id) || {}).value || "";
  const raw = v("cdAt"); let at = cls.countdown && cls.countdown.at;
  if (raw) at = new Date(raw + ":00-07:00").toISOString();   // Arizona is always UTC−7
  const c = Object.assign({}, cls.countdown || {}, { title: v("cdTitle").trim() || "Something fun", at }, more || {});
  try { await updateDoc(classRef, { countdown: c }); cls.countdown = c; flash("Saved \u2014 countdown " + (c.on ? "is showing." : "is hidden."), true); render(); }
  catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
}
/* ---------- ⚡ Subject Boost (one week; game.js boostMult) ---------- */
const BOOST_SUBS = [["r", "Reading"], ["m", "Math"], ["l", "Language"], ["f", "Fast Math"], ["w", "Writing"], ["v", "Vocabulary"], ["sc", "Science"], ["ss", "Social Studies"]];
function boostAdmin() {
  const on = boostOn(cls), cur = on ? cls.boost.subs : {};
  return '<div class="card boostadmin"><div class="card-head"><h2>\u26A1 Subject Boost</h2><span class="fact">' + (on ? "on this week" : "off") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Make a subject worth \u00d72 or \u00d73 this week. The extra goes to <b>' + esc(SEASON.cur || "candy") + "</b>, <b>mini event tickets</b> and <b>event progress</b> (potion ingredients, Reading Map). Real XP is never changed: the daily goal, Treasure Vault, core subjects, Season Pass, records and badges all use real XP. It turns off by itself when you start a new week.</p>" +
    '<div class="boostgrid">' + BOOST_SUBS.map(([k, n]) => '<label class="small"><b>' + n + '</b><select id="boost-' + k + '">' + [1, 2, 3].map(v => '<option value="' + v + '"' + ((Number(cur[k]) || 1) === v ? " selected" : "") + ">" + (v === 1 ? "normal" : "\u00d7" + v) + "</option>").join("") + "</select></label>").join("") + "</div>" +
    '<div class="row" style="gap:8px;margin-top:10px;"><button class="btn small" data-act="boostSave">Save for this week</button>' + (on ? '<button class="btn ghost small" data-act="boostOff">Turn off</button>' : "") + "</div>" +
    (on ? '<div style="margin-top:10px;"><p class="muted small">Students see:</p>' + boostHTML(cls) + "</div>" : "") + "</div>";
}
async function boostSave(off) {
  const subs = {}; if (!off) BOOST_SUBS.forEach(([k]) => { const v = Number((document.getElementById("boost-" + k) || {}).value) || 1; if (v > 1) subs[k] = v; });
  const b = { week: weekKey(cls), subs, at: new Date().toISOString() };
  try { await updateDoc(classRef, { boost: b }); cls.boost = b; flash(Object.keys(subs).length ? "\u26A1 Subject Boost is on for this week!" : "Subject Boost is off.", true); render(); }
  catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
}
async function newsSave(more) {
  const val = id => { const e = document.getElementById(id); return e ? e.value.trim() : ""; };
  const n = Object.assign({}, cls.news || {}, { title: val("newsTitle"), text: val("newsText"), at: new Date().toISOString() }, more || {});
  try { await updateDoc(classRef, { news: n }); cls.news = n; flash("Saved \u2014 announcement " + (n.on ? "is showing on every student\u2019s page." : "is hidden."), true); render(); }
  catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
}
/* ▾ Nov 13 (Ms. Ariana): fold cards on the Daily tab. Remembered on this computer (ck-fold:<key>), in memory if storage is blocked. */
const foldMem = {};
function folded(k) { try { const v = localStorage.getItem("ck-fold:" + k); if (v != null) return v === "1"; } catch (e) {} return !!foldMem[k]; }
function foldBtn(k, label) { const f = folded(k); return '<button class="foldbtn" data-act="fold" data-k="' + k + '" aria-expanded="' + !f + '" title="' + (f ? "Show" : "Hide") + '">' + (label ? label + " " : "") + (f ? "\u25B8 Show" : "\u25BE Hide") + "</button>"; }
// ▾ every card in the console can fold: a Hide/Show button goes on each card head after every redraw
const slug = t => String(t || "").toLowerCase().replace(/[0-9]+/g, "").replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
// hide/show a card's insides from here too (so it works even if an older style.css is still cached)
function applyFold(c, f) {
  c.classList.toggle("folded", f);
  [...c.children].forEach(ch => { if (ch.classList.contains("card-head")) return;
    if (f) { if (!("fd" in ch.dataset)) ch.dataset.fd = ch.style.display || ""; ch.style.display = "none"; }
    else if ("fd" in ch.dataset) { ch.style.display = ch.dataset.fd; delete ch.dataset.fd; } });
}
function foldAll(root) {
  if (!root) return;
  root.querySelectorAll(".card").forEach(c => {
    const head = c.querySelector(":scope > .card-head"); if (!head || head.querySelector(":scope > .foldbtn, :scope > .mincardbtn")) return;   // cards with their own Minimize keep just that one
    const h2 = head.querySelector("h2"), k = (mode || "") + ":" + (ctab || "") + ":" + (c.id || slug(h2 && h2.textContent)); if (!c.id && !(h2 && slug(h2.textContent))) return;
    const f = folded(k); applyFold(c, f);
    const b = document.createElement("button"); b.className = "foldbtn"; b.dataset.foldcard = k; b.setAttribute("aria-expanded", String(!f)); b.textContent = f ? "\u25B8 Show" : "\u25BE Hide";
    head.appendChild(b);
  });
}
document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-foldcard]"); if (!b) return;
  ev.preventDefault(); ev.stopPropagation();
  const k = b.dataset.foldcard, v = !folded(k), c = b.closest(".card"); foldMem[k] = v; try { localStorage.setItem("ck-fold:" + k, v ? "1" : "0"); } catch (e) {}
  if (c) applyFold(c, v); b.textContent = v ? "\u25B8 Show" : "\u25BE Hide"; b.setAttribute("aria-expanded", String(!v));
}, true);
function viewDaily() {
  const rec = recordedDays(cls), goal = goalXP(cls);
  let h = '<div class="card"><div class="card-head"><h2>Daily XP</h2><span class="fact">Goal: <b>' + goal + " XP</b> a day</span></div>";
  h += '<div class="daynav">' + DAYS.map((d, i) => '<button class="daytab" data-day="' + i + '" aria-pressed="' + (i === day) + '">' + d +
    '<span class="dot' + (rec[i] ? " on" : "") + '"></span>' + (arr5(cls.finalized, false)[i] ? '<span class="fin" title="Finalized">\u{1F512}</span>' : "") + "</button>").join("") + "</div>";

  h += '<div class="row" style="margin-bottom:10px;align-items:center;">' +
    '<label class="btn" style="background:var(--warn);color:#fff;" for="upLunch">☀️ Upload lunch spreadsheet</label><input id="upLunch" type="file" accept=".csv,.xlsx,.xls" hidden>' +
    '<label class="btn" for="upDay">Upload end-of-day spreadsheet</label><input id="upDay" type="file" accept=".csv,.xlsx,.xls" hidden>' +
    '<button class="btn ghost" data-act="pasteOpen">\u{1F4CB} Paste data</button>' +
    '<button class="btn ghost" data-act="toggleRecorded">' + (rec[day] ? "✓ " + DAYS[day] + " is counting" : "Count " + DAYS[day] + " toward health") + "</button>" +
    '<button class="btn ghost" data-act="clearDay">Clear ' + SHORT[day] + "</button>" +
    (arr5(cls.finalized, false)[day]
      ? '<button class="btn ghost" data-act="unfinalize">\u{1F512} ' + SHORT[day] + " finalized \u00b7 undo</button>"
      : '<button class="btn" data-act="finalize" style="background:var(--good);">\u2705 Finalize ' + DAYS[day] + "</button>") +
    '<button class="btn ghost small" data-act="autoFinToggle" title="Each school morning, once yesterday\u2019s XP has come in from the live feed, earlier days this week finalize by themselves.">\u{1F916} Auto-finalize: ' + (cls.autoFinOff ? "Off" : "On") + "</button></div>" + lunchLateBox() + pasteBox() + finalizeBox() +
    liveCard() + xpCheckCard() +
    '<p class="lede" style="font-size:13px;margin-bottom:12px;">CSV or XLSX with <b>name</b> and <b>completed</b> columns. The <b>lunch</b> file marks who already hit ' + goal +
    ' (their sidekick joins them today). The <b>end-of-day</b> file decides health and turns the day on.</p>';

  const up = busy.upReport;
  if (up && (up.day === day || up.day < 0 || up.day > 4)) {
    h += '<div class="banner ' + (up.unmatched.length || up.missing.length ? "warn" : "info") + '"><b>' + (PASTE_NAME[up.day] ? cap(PASTE_NAME[up.day]) + " \u00b7 " : "") + (up.kind === "lunch" ? "Lunch" : "End of day") + " · " + esc(up.file) + ":</b> matched " +
      up.matched + " students · " + up.hit + " at " + goal + "+ XP.";
    if (up.missing.length) h += "<br>Not in this file (their earlier " + (up.kind === "lunch" ? "lunch" : "end-of-day") + " number was kept): " + up.missing.map(esc).join(", ");
    if (up.unmatched.length) h += "<br>In the file but not on your roster: " + up.unmatched.map(u => esc(u.name)).join(", ") +
      '<div style="margin-top:8px;"><button class="btn small" data-act="addUnmatched">Add ' + up.unmatched.length + " to roster</button></div>";
    h += "</div>";
  }
  if (!students.length) return h + '<p class="lede">Add your roster in Class settings below.</p></div>';

  h += '<div class="foldhead"><b>Students</b><span class="muted small">' + students.filter(x => arr5(x.status, "")[day] === "c").length + " of " + students.length + " hit " + goal + " XP on " + DAYS[day] + "</span>" + (() => { const kids0 = students.filter(x => x.companionId && !x.isTeacher), dt = dateOfDay(day), allX = kids0.length && kids0.every(x => { const hx = ((x.xpHist || {})[dt]) || {}; return hx.full || RINGK.every(k => (hx.fix || []).includes(k)); });
    return kids0.length ? ' <button class="btn small ' + (allX ? "gold" : "ghost") + '" data-act="ringAllClass" data-on="' + (allX ? "" : "1") + '" title="' + (allX ? "Everyone\u2019s rings are excused for " + DAYS[day] + ". Click to take it back." : "A tech problem with the rings for the whole class? Excuse everyone\u2019s 3 rings for " + DAYS[day] + ". They still need " + goal + " XP.") + '">\u{1F48D} ' + (allX ? "Everyone\u2019s rings excused \u2713" : "Excuse everyone\u2019s rings") + "</button>" : ""; })() + foldBtn("dailyStudents") + "</div>";
  if (folded("dailyStudents")) return h + "</div>";
  h += '<div class="scroll-x"><table class="checkin"><thead><tr><th>Student</th><th>By lunch</th><th>XP</th><th class="heavy">' + goal + " XP</th><th>Tech issue</th></tr></thead><tbody>";
  students.forEach(s => {
    const c = companionOf(s);
    const v = arr5(s.status, "")[day], early = arr5(s.early, false)[day];
    const hd0 = ((s.xpHist || {})[dateOfDay(day)]) || {}, xp = arr5(s.xp, null)[day], lx = arr5(s.lunchXp, null)[day], full = !!hd0.full, fixL = hd0.fix || [], rd = ringDay(s, cls);
    const cls2 = v === "c" ? "c" : v === "e" ? "e" : rec[day] ? "m" : "";
    const sym = v === "c" ? "✓" : v === "e" ? "–" : rec[day] ? "✕" : "·";
    h += '<tr><td class="nm">' + esc(s.name) + "<small>" + (c ? c.glyph + " " + esc(s.petName || c.name) : "no companion yet") + "</small></td>" +
      '<td><button class="lunchbtn' + (early ? " on" : "") + '" data-lunch="' + s.id + '" aria-label="' + esc(s.name) + " hit goal by lunch: " + (early ? "yes" : "no") + '">' + (early ? "☀️" : "·") + "</button>" +
        (lx != null ? '<small class="muted" style="display:block;">' + lx + "</small>" : "") + "</td>" +
      '<td style="font-family:var(--mono);">' + (xp == null ? '<span class="muted">—</span>' : xp) + "</td>" +
      '<td class="heavy"><button class="ring ' + cls2 + '" data-ring="' + s.id + '" aria-label="' + esc(s.name) + " " + (v === "c" ? "hit" : v === "e" ? "excused" : "missed") + '">' + sym + "</button></td>" +
      '<td><button class="btn ghost small" data-excuse="' + s.id + '">Excuse day</button>' +
        // 💍 one ring at a time: green = closed by the XP, gold = closed by you (click to undo), grey = not closed yet (click to close it)
        ' <span class="ringfix">' + RINGK.map(k => { const src = subFor(cls, s, k), have = Number(((hd0.sub) || {})[src]) || 0, fx = fixL.includes(k), swk = (hd0.sw || {})[k],
            realSub = ((hd0.real || {}).sub) || (marked(hd0) ? {} : hd0.sub) || {}, realHave = Number(realSub[src]) || 0;
          const st = fx || swk ? "fx" : full ? "full" : have >= rd ? "ok" : "", open = ringMenu === s.id + ":" + k;
          return '<button class="rfx ' + st + (open ? " open" : "") + '" data-ringfix="' + s.id + ":" + k + '"' + (full || (st === "ok") ? " disabled" : "") + ' title="' + RNAME[k] + " ring" + (SUB_NAMES[src] && src !== k ? " (" + SUB_NAMES[src] + ")" : "") + ": " +
            (swk ? "uses " + SUB_NAMES[swk] + " XP today (real " + RNAME[k] + ": " + realHave + "). Click to take it back." : fx ? "closed by you (real: " + realHave + "). Click to take it back." : full ? "closed by Full day" : have >= rd ? "closed (" + have + " XP)" : have + " of " + rd + " XP. Click to fix it for " + DAYS[day] + ".") + '">' + (swk ? (SUB_NAMES[swk] || "?")[0] : RNAME[k][0]) + "</button>"; }).join("") + "</span>" +
        // the little menu for one ring: close it, or count another subject's XP for that ring (just this day)
        (ringMenu.startsWith(s.id + ":") ? (() => { const k = ringMenu.split(":")[1], src = subFor(cls, s, k), sub = (marked(hd0) ? ((hd0.real || {}).sub) : hd0.sub) || {};
          const ringSubs = RINGK.filter(r => r !== k).map(r => subFor(cls, s, r)), need = Math.max(0, rd - (Number(sub[src]) || 0));
          const alts = Object.keys(SUB_NAMES).filter(x => x !== src).map(x => { const n = Number(sub[x]) || 0, spare = ringSubs.includes(x) ? n - rd : n; return [x, n, spare]; }).sort((a, b) => b[2] - a[2]);
          return '<div class="ringmenu"><b>' + RNAME[k] + " ring on " + DAYS[day] + ':</b> <button class="btn small" data-ringfix="' + s.id + ":" + k + ':fix">\u2714\uFE0F Close it (count ' + rd + ")</button> <span class=\"muted small\">or count another subject:</span> " +
            alts.map(([x, n, spare]) => '<button class="btn ghost small' + (spare >= need ? " rmok" : "") + '" data-ringfix="' + s.id + ":" + k + ":sw:" + x + '" title="' + (ringSubs.includes(x) ? SUB_NAMES[x] + " keeps " + rd + " for its own ring, so it has " + Math.max(0, spare) + " to give" : SUB_NAMES[x] + " has " + n + " XP that day") + " (" + RNAME[k] + " needs " + need + " more)" + '">' + SUB_NAMES[x] + " (" + n + (ringSubs.includes(x) ? ", " + Math.max(0, spare) + " spare" : "") + ")</button>").join(" ") +
            ' <button class="btn ghost small" data-ringfix="' + s.id + ":" + k + ':x">Cancel</button></div>'; })() : "") +
        // 💍 Dec 14 (Ms. Ariana): tech trouble with the rings → excuse all 3 rings for the day in one click (they still need the XP goal)
        (full ? "" : RINGK.every(k => fixL.includes(k)) ? ' <button class="btn small fullon" data-ringall="' + s.id + '" title="All 3 rings are excused for ' + DAYS[day] + '. They still need ' + goal + ' XP. Click to take it back.">\u{1F48D} Rings excused \u2713</button>'
          : ' <button class="btn ghost small" data-ringall="' + s.id + '" title="Tech trouble with the rings? Excuse all 3 rings for ' + DAYS[day] + '. They still need ' + goal + ' XP.">\u{1F48D} Excuse rings</button>') +
        (full ? ' <button class="btn small fullon" data-fullday="' + s.id + '" title="Counted as a full ' + goal + ' XP day with all 3 rings. Click to take it back.">\u2B50 Full day \u2713</button>'
          : ' <button class="btn ghost small" data-fullday="' + s.id + '" title="The XP or a ring didn\u2019t record? Count this day as a full ' + goal + ' XP day with all 3 rings closed.">\u2B50 Full day</button>') + "</td></tr>";
  });
  return h + "</tbody></table></div></div>";
}

// 💍 Nov 19: closing a single ring for one day (xpHist[date].fix = ["l", ...], the uploads' real numbers kept in .real)
const RINGK = ["m", "r", "l"], RNAME = { m: "Math", r: "Reading", l: "Language" };
// 🔁 a ring can also take another subject's XP for just that day (xpHist[date].sw = { l: "w" }: Writing counts as Language)
let ringMenu = "";   // "sid:k" while the little menu for that ring is open
const marked = d => !!(d && (d.full || d.fix || d.sw));
// The other subject's XP MOVES to the ring (it isn't copied), so nothing counts twice: Reading standing in for Language
// keeps 25 for its own Reading ring first, so it needs 50 (all three rings from one subject = 75).
function swFloor(day, s, sw) {
  const sub = Object.assign({}, day.sub || {}), rd = ringDay(s, cls), own = {}; RINGK.forEach(r => { own[subFor(cls, s, r)] = r; });
  RINGK.filter(k => sw && sw[k]).forEach(k => { const x = sw[k], src = subFor(cls, s, k); if (x === src) return;
    const keep = own[x] && !(sw[own[x]]) ? rd : 0;   // x is another ring's subject (and that ring isn't swapped away): it keeps its own 25
    const need = Math.max(0, rd - (Number(sub[src]) || 0)), give = Math.min(need, Math.max(0, (Number(sub[x]) || 0) - keep));
    if (give > 0) { sub[x] = (Number(sub[x]) || 0) - give; sub[src] = (Number(sub[src]) || 0) + give; } });
  day.sub = sub; return day; }
function realDay2(day) { if (!marked(day)) return day; const r = day.real || {}, o = Object.assign({}, day); delete o.real; delete o.full; delete o.fix; delete o.sw; if (day.full) delete o.h;
  if (r.d != null) o.d = r.d; else if (day.full) delete o.d; if (r.sub) o.sub = Object.assign({}, r.sub); else delete o.sub; return o; }
// 💍 Dec 14: all 3 rings excused for one day = the same "closed by you" mark on every ring (xpHist[date].fix), real numbers kept in .real
function ringAllData(s, date, on) {
  const hist = Object.assign({}, s.xpHist || {}), cur = hist[date] || {}, sw = Object.assign({}, cur.sw || {});
  const fix2 = on ? RINGK.slice() : []; if (on) RINGK.forEach(k => delete sw[k]);
  const real = marked(cur) ? Object.assign({}, cur.real || {}) : (() => { const r = {}; if (cur.d != null) r.d = cur.d; if (cur.sub) r.sub = Object.assign({}, cur.sub); return r; })();
  const hd = realDay2(cur);
  if (cur.full || fix2.length || Object.keys(sw).length) { hd.real = real; if (cur.full) { hd.full = true; fullFloor(hd, s, cls, goalXP(cls)); } if (Object.keys(sw).length) { hd.sw = sw; swFloor(hd, s, sw); } if (fix2.length) { hd.fix = fix2; fixFloor(hd, s, fix2); } }
  if (Object.keys(hd).length) hist[date] = hd; else delete hist[date];
  const data = { xpHist: hist }, s2 = Object.assign({}, s, data), wk = weekKey(cls);
  if (on && s.companionId) {
    if (weekTotal(s2, cls) >= wkGoalOf(s2, cls) && subReq(s2, cls, wk).ok && !(s.weekDoor || {})[wk]) data.weekDoor = Object.assign({}, s.weekDoor || {}, { [wk]: "ready" });
    if (vaultMet(s2, cls, wk) && !(s.vault || {})[wk]) data.vault = Object.assign({}, s.vault || {}, { [wk]: "ready" });
  }
  return data;
}
function fixFloor(day, s, keys) { const sub = Object.assign({}, day.sub || {}), rd = ringDay(s, cls), n = {}; keys.forEach(k => { const src = subFor(cls, s, k); n[src] = (n[src] || 0) + 1; }); Object.keys(n).forEach(src => { sub[src] = Math.max(Number(sub[src]) || 0, rd * n[src]); }); day.sub = sub; return day; }   // 🩹 Dec 15: two rings on one replacement subject need 2 × 25
/* ---------- standings ---------- */
// Hover text for a day dot: what the game has saved for that day (helps check excused / streak questions).
function dotTip(s, d, v, eh) {
  const xp = arr5(s.xp, null)[d], lx = arr5(s.lunchXp, null)[d];
  return DAYS[d] + ": " + (xp != null ? xp + " XP" : "no end-of-day XP") + (lx != null ? " (lunch " + lx + ")" : "") +
    (eh ? " \u2014 excused, but hit " + goalXP(cls) + " (counts!)" : v === "e" ? " \u2014 excused (skipped)" : v === "c" ? " \u2014 hit" : "");
}
function viewStandings() {
  const rec = recordedDays(cls);
  let h = '<div class="card"><div class="card-head"><h2>Full standings</h2><span class="fact"><b>two 120 XP misses in a row → disappears</b></span></div>';
  if (!students.length) return h + '<p class="lede">No students yet.</p></div>';
  const rows = students.map(s => ({ s, sim: s.companionId ? simulate(s, cls) : null }))
    .sort((a, b) => byAlpha(a.s, b.s));
  h += '<div class="scroll-x"><table class="grid"><thead><tr><th>Student</th><th>Companion</th><th>Mon–Fri</th><th>Days hit</th><th>Health</th><th>Standing</th>' + (eventMode(cls) ? "<th>" + SEASON.coin + " " + SEASON.Cur + " left</th>" : "") + '<th>Gear</th></tr></thead><tbody>';
  rows.forEach(({ s, sim }) => {
    const c = companionOf(s);
    h += '<tr><td class="who">' + esc(s.name) + '<span class="pet"><button class="btn ghost small" data-viewas="' + s.id + '" style="margin-top:4px;padding:3px 8px;" title="See this student\u2019s page (read-only)">\u{1F440} View as</button></span></td>';
    h += "<td>" + (c ? c.glyph + " <b>" + esc(s.petName || c.name) + '</b><span class="pet">' + esc(c.name) + "</span>" : '<span class="muted">not chosen</span>') +
      ' <button class="btn ghost small" data-assign="' + s.id + '" style="margin-left:6px;">' + (c ? "Change" : "Set") + "</button></td>";
    if (!sim) { h += '<td colspan="' + (eventMode(cls) ? 6 : 5) + '" class="muted">waiting for this student to choose</td></tr>'; return; }
    h += '<td><span class="dots">' + [0, 1, 2, 3, 4].map(d => {
      const v = arr5(s.status, "")[d], eh = v === "e" && hitOn(s, d, cls), k = v === "c" ? "c" : eh ? "c eh" : v === "e" ? "e" : rec[d] ? "m" : "";
      return '<span class="dcol"><span class="dot3 ' + k + '" title="' + esc(dotTip(s, d, v, eh)) + '"></span>' + (arr5(s.early, false)[d] ? '<span style="font-size:10px;line-height:1;">☀️</span>' : "") + "</span>";
    }).join("") + "</span></td>";
    h += '<td><span class="ovtag ' + (!sim.alive ? "bad" : sim.atRisk ? "warn" : "good") + '">' + sim.ovMet + " / " + sim.ovCounted + "</span>" +
      (sim.atRisk ? '<span class="pet">miss tomorrow = gone</span>' : "") + "</td>";
    const t = tier(sim);
    h += '<td><span class="hp t-' + t.key + '"><span class="track"><span class="bar" style="width:' + Math.max(0, Math.min(100, sim.health / sim.max * 100)) + '%"></span></span><span class="n">' + sim.health + "</span></span></td>";
    h += '<td style="color:' + (!sim.alive ? "var(--bad)" : "var(--ink-2)") + '">' + t.label + (sim.capeSaved ? '<span class="pet">saved by the cape</span>' : "") +
      (sim.capeReady ? ' <button class="btn small" data-givecape="' + s.id + '" style="margin-top:4px;">\u{1F525} Award Phoenix Feather</button>' : "") + "</td>";
    if (eventMode(cls)) { const cd = candyLeft(s), ce = candyOf(s); h += '<td style="font-family:var(--mono);color:#E8740C;">' + cd.toLocaleString() + '<span class="pet">earned ' + ce.toLocaleString() + "</span></td>"; }
    const worn = wornItem(s, sim);
    h += '<td><div class="eqrow">' + GEAR.filter(g => gearInSeason(g)).map(g => {
      const ok = sim.unlocked.includes(g.id);
      return '<button class="eq' + (worn && worn.id === g.id ? " on" : "") + '" data-equip="' + s.id + ":" + g.id + '"' + (ok ? "" : " disabled") +
        ' title="' + esc(g.name) + (ok ? "" : " — unlocks at a " + g.streak + "-day streak") + '">' + itemArt(g, "gimg") + "</button>";
    }).join("") + '</div><span class="pet">streak ' + sim.hitRun + " · best " + sim.bestRun + ' <button class="linkbtn" data-setstreak="' + s.id + '" title="Fix this student\u2019s streak">\u270F\uFE0F</button></span>';
    (s.items || []).forEach((it, idx) => { const d4 = byId(ITEMS, it.id); if (d4) h += '<button class="x" title="Remove ' + esc(d4.name) + '" data-unaward="' + s.id + ":" + idx + '">' + d4.glyph + "</button>"; });
    h += "</td></tr>";
  });
  return h + "</tbody></table></div></div>";
}

function healControls() {
  const k = bucketState(cls, students), b = bossState(cls, students);
  const S = SEASON;
  return '<div class="card" style="margin-top:14px;"><div class="card-head"><h2>' + S.coin + " Heal the " + S.boss + '</h2><span class="fact">' + (S.key === "gobble" ? "Cornucopia" : S.key === "jingle" ? "Sack" : S.key === "heart" ? "Candy jar" : S.key === "lucky" ? "Pot of Gold" : S.key === "spring" ? "Egg Basket" : "Bucket") + ": <b>" + k.left.toLocaleString() + "</b> " + S.cur + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Each ' + (S.key === "gobble" ? "piece of corn" : S.key === "jingle" ? "present" : S.key === "heart" ? "candy heart" : S.key === "lucky" ? "gold coin" : S.key === "spring" ? "painted egg" : "candy") + " heals <b>" + k.rate + "</b> health. The " + S.boss + " can\u2019t heal past " + b.max.toLocaleString() + ".</p>" +
    '<div class="healrow" style="justify-content:flex-start;"><div class="field"><label for="healCandy">' + S.Cur + ' to spend</label><input id="healCandy" type="number" min="1" step="1" placeholder="50"></div>' +
    '<button class="btn" data-act="heal" style="background:#2E9E5B;"' + (k.left && !b.defeated ? "" : " disabled") + ">\u{1F49A} Heal</button>" +
    '<div class="field"><label for="healRate">Health per ' + (SEASON.key === "gobble" ? "corn" : SEASON.key === "jingle" ? "present" : SEASON.key === "heart" ? "heart" : SEASON.key === "lucky" ? "coin" : SEASON.key === "spring" ? "egg" : "candy") + '</label><input id="healRate" type="number" min="1" step="1" value="' + k.rate + '"></div>' +
    '<button class="btn ghost" data-act="saveRate">Save rate</button></div>' + (S.shield ? shieldControls(k, b) : "") + "</div>";
}
// 🥚 April: spend painted eggs on an Egg Shield instead (1 egg = 1 point, up to SHIELD_MAX, one shield at a time). Attacks crack it before they hit Hoppalotl.
function shieldControls(k, b) {
  const sh = b.shield || { left: 0 }, up = sh.left > 0;
  return '<div class="healrow" style="justify-content:flex-start;margin-top:10px;border-top:1px dashed #e3c6e6;padding-top:10px;">' +
    '<div class="field"><label for="shieldEggs">\u{1F95A} Eggs for an Egg Shield (max ' + SHIELD_MAX.toLocaleString() + ')</label><input id="shieldEggs" type="number" min="1" max="' + SHIELD_MAX + '" step="1" placeholder="500"' + (up ? " disabled" : "") + '></div>' +
    '<button class="btn" data-act="buildShield" style="background:#B35FC2;"' + (k.left && !b.defeated && !up ? "" : " disabled") + '>\u{1F6E1}\uFE0F Build the Egg Shield</button>' +
    '<span class="muted small" style="align-self:center;">' + (up ? "A shield is standing (" + sh.left.toLocaleString() + " left). Build the next one after the class cracks it." : "Each egg = 1 shield point. Attacks crack the shield before they hit Hoppalotl, and whoever cracks it wins 25 painted eggs.") + "</span></div>";
}
function viewBucket() {
  if (isFrost(cls)) {   // the Snowlotl's snow wall instead of a bucket; no healing
    const w = bossState(cls, students).wall || { left: 0, built: 0, absorbed: 0 };
    return '<div class="card"><div class="card-head"><h2>\u{1F9CA} ' + SEASON.bucket + '</h2><span class="fact"><b>' + w.left.toLocaleString() + "</b> HP standing</span></div>" +
      '<p class="lede" style="font-size:13.5px;">Finalizing a day adds a ' + WALL_BLOCK + " HP snow block for every student who missed " + goalXP(cls) + " XP. Snowballs knock the wall down first, then hit the Snowlotl. " +
      "Built " + w.built.toLocaleString() + " \u00b7 knocked down " + w.absorbed.toLocaleString() + ".</p></div>";
  }
  const k = bucketState(cls, students);
  return '<div class="card"><div class="card-head"><h2>' + SEASON.icon + " " + SEASON.bucket + '</h2><span class="fact"><b>' + k.left.toLocaleString() + "</b> " + SEASON.cur + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Finalizing a day adds ' + BUCKET_PER_MISS + " for every student who missed " + goalXP(cls) + " XP. Earned " + k.earned.toLocaleString() +
    " \u00b7 stolen on the wheel " + k.stolen.toLocaleString() + " \u00b7 spent healing " + k.spent.toLocaleString() + ".</p>" + healControls().replace('<div class="card" style="margin-top:14px;">', '<div style="margin-top:6px;">') + "</div>";
}
// Every prize any student has won, in any event. Unchecked ones show as a red number on the Events tab
// and a banner at the top of the console until Ms. Ariana ticks "Done".
let prizeHidden = 0;   // "Hide" on the banner hides it until another prize comes in
function prizeRows() {
  const rows = [];
  students.forEach(s => (s.spinLog || []).forEach((e, idx) => { if (e.id === "prize" && !(Number(e.xp) > 0)) rows.push({ s, e, idx }); }));
  // 🗺️ Dec 8: unlocked Grade Level Quest prizes (they leave the list when she checks them off: qPrize[g].given)
  // 🔨 Dec 15: Auction House winners (her own prizes) come straight from the results: picture + link, checked off in cls.aucDone
  Object.entries((cls && cls.incHist) || {}).forEach(([wk, H]) => { if (!H || H.k !== "auction" || !H.v2) return; (H.lots || []).forEach(l => { if (!l.sid) return; const s = students.find(x => x.id === l.sid); if (!s) return;
    const key = wk + ":" + l.id; rows.push({ s, auc: key, lot: l, e: { ordered: !!((cls.aucDone || {})[key]) || !!l.charm || AUC_AUTO.includes(l.t), at: H.at || wk + "T12:00:00", prizeName: "\u{1F528} " + (l.big ? "BIG PRIZE: " : "") + l.name + " (Auction House, " + l.paid + " coins)" + (l.charm || AUC_AUTO.includes(l.t) ? " \u2014 given automatically" : ""), link: l.link || "" } }); }); });
  lgPrizeRows(students).forEach(q => rows.push({ s: q.s, lg: q.m, e: { ordered: q.ordered, at: q.at ? q.at + "T15:00:00" : "", prizeName: lgMonthName(q.m) + " Limitless Goal prize" + (q.P.name ? ": " + q.P.name : " (no prize picked yet)"), link: q.P.link || "" } }));   // ♾️ Dec 18
  questPrizeRows(students).forEach(q => rows.push({ s: q.s, quest: q.g, e: { ordered: false, at: q.P.setAt || q.P.at || (q.s.qPrizeReq && q.s.qPrizeReq.at) || "", prizeName: q.name + " prize" + (q.P.name ? ": " + q.P.name : " (no prize picked yet)"), link: q.P.link || "" } }));   // XP prizes go straight into their XP: nothing to order
  // XP from Daily Doors presents is already in their XP, so it isn't listed either
  if (false) doorXPRows(students).forEach(r => rows.push({ s: r.s, door: r.date + "/" + r.k, e: { ordered: !!r.e.ordered, at: r.e.openedAt || r.e.at, xp: REWARD_XP[r.e.r.id], prizeName: "+" + REWARD_XP[r.e.r.id] + " XP (" + (r.k === "g" ? "Golden Present" : "door " + (Number(r.k) + 1)) + ")", doorXP: true } }));
  return rows;
}
const gsOutfitOpen = () => !!(cls && cls.gshow && cls.gshow.goalAt && !cls.gshow.outfitDone);
function prizesOpen() { return prizeRows().filter(r => !r.e.ordered).length + (gsOutfitOpen() ? 1 : 0); }
function prizeNames() {
  const o = prizeRows().filter(r => !r.e.ordered).map(r => esc(r.s.name || "?"));
  return o.length ? ": " + (o.length > 4 ? o.slice(0, 4).join(", ") + " + " + (o.length - 4) + " more" : o.join(", ")) : "";
}
function prizeInfo(e) {
  if (e.doorXP) return { name: e.prizeName, icon: "\u2B50", img: "", link: "", xp: e.xp };
  const list = (SEASONS[e.s || "haunt"] || SEASONS.haunt).prizes;
  return list[e.prize] || { name: e.prizeName || "Prize", icon: "\u{1F381}", img: "", link: "" };
}
/* ---------- Boss hits per student, for each event ----------
   Every attack counts once (a 120 XP day, a bought attack or a Free Attack from the wheel).
   Turducken hits are saved as turkeyAtk, Grinch-a-Duck hits as grinchAtk; the rest of attackTotal are Ghost-olotl hits. */
function rawHits(st) { const all = Number(st.attackTotal) || 0, t = Number(st.turkeyAtk) || 0, g = Number(st.grinchAtk) || 0, y = Number(st.yetiAtk) || 0, hb = Number(st.heartAtk) || 0, lk = Number(st.luckyAtk) || 0, sp = Number(st.springAtk) || 0; return { haunt: Math.max(0, all - t - g - y - hb - lk - sp), gobble: t, jingle: g, frost: y, heart: hb, lucky: lk, spring: sp }; }
// cls.hitBase = { haunt: { studentId: hits when the count was restarted }, gobble: {...}, jingle: {...} }, cls.hitReset = { haunt: ISO date, ... }
// Students whose saved data is in a shape Firebase's save rules can't read (their saves get "permission-denied").
/* 2nd boss wins (BOSS2 in collect.js): once this event's boss has been beaten before and a newer one is beaten too,
   Ms. Ariana gives the 2nd-win rewards to the students who attacked it: that boss as a Legendary egg (B.eggs), the "II"
   badge and the special move (B.stu). The class gets the Sparkle sidekick and the boss joins the Legendary pool (B.flag). */
function ghost2Pending() {
  const B = boss2Of(cls);
  if (!B || !cls[B.defeat] || cls[B.flag]) return null;
  if (!bossState(cls, students).defeated) return null;
  // Is this a new boss (summoned after the 1st one fell)? Summons save bossSummonedAt; for one summoned before
  // that was added, attacks on it (B.atk) show it's the 2nd one.
  const at = cls[B.defeat + "At"];
  if (cls.bossSummonedAt) return !at || cls.bossSummonedAt > at ? B : null;
  return students.some(s => (Number(s[B.atk]) || 0) > 0) ? B : null;
}
function ghost2Attacked(s, B) {
  if ((Number(s[B.atk]) || 0) > 0) return true;
  const base = cls.bossStartAtk; return !!(base && (Number(s.attackTotal) || 0) > (Number(base[s.id]) || 0));
}
// While the 2nd boss is up: what the banner promises (Ms. Ariana can change it)
function prize2Card() {   // 🗑️ Dec 18 (Ms. Ariana): no class banner prizes for 2nd boss wins any more
  return "";
  const B = boss2Of(cls); if (!B || !cls[B.defeat] || cls[B.flag]) return "";
  return '<div class="card"><div class="card-head"><h2>' + B.icon + " 2nd " + esc(B.boss) + ' prize</h2><span class="fact">on the banner</span></div>' +
    '<p class="small" style="margin-bottom:6px;">The banner says: <b>\u201cDefeat the ' + esc(B.boss) + " again and you get to " + esc(boss2Prize(cls, B)) + "!\u201d</b></p>" +
    '<div class="row"><div class="field" style="flex:1;"><label for="prize2">They get to\u2026</label><input id="prize2" type="text" maxlength="80" value="' + esc(boss2Prize(cls, B)) + '"></div>' +
    '<button class="btn ghost" data-act="savePrize2">Save</button></div></div>';
}
function ghost2Card() {
  const B = ghost2Pending(); if (!B) return "";
  const kids = students.filter(s => s.companionId);
  if (!busy.g2pick || busy.g2key !== B.key) { busy.g2pick = {}; busy.g2key = B.key; kids.forEach(s => { if (ghost2Attacked(s, B)) busy.g2pick[s.id] = true; }); }
  const n = kids.filter(s => busy.g2pick[s.id]).length, M = MOVES[B.mv];
  return '<div class="card" style="border:2px solid #5FD3A6;"><div class="card-head"><h2>' + B.icon + " The " + esc(B.boss) + ' is beaten again!</h2><span class="fact">2nd-win rewards</span></div>' +
    '<p class="lede" style="font-size:13.5px;">Only press this after the <b>2nd</b> ' + esc(B.boss) + " falls. Every ticked student gets a <b>" + esc(B.boss) + " egg</b>, the <b>" + esc(B.badgeName) + "</b> badge and the <b>" + M.name + "</b> move for one companion. " +
    "The class unlocks the <b>Sparkle " + esc(B.boss) + "</b> lunch sidekick, and the " + esc(B.boss) + " joins the Legendary egg pool for good.</p>" +
    '<p class="small muted" style="margin:6px 0;">Ticked = attacked this ' + esc(B.boss) + ". Add or remove anyone before you give the rewards.</p>" +
    '<div class="row" style="flex-wrap:wrap;gap:6px;margin:8px 0;">' + kids.map(s => '<label class="modebox" style="margin:0;padding:6px 10px;"><input type="checkbox" data-g2="' + s.id + '"' + (busy.g2pick[s.id] ? " checked" : "") + "><span><b>" + esc(s.name) + "</b></span></label>").join("") + "</div>" +
    (busy.g2confirm ? '<div class="row"><button class="btn" data-act="ghost2Give" style="background:#2E9E5B;">Yes \u2014 give rewards to ' + n + " student" + (n === 1 ? "" : "s") + '</button><button class="btn ghost" data-act="ghost2No">Cancel</button></div>'
      : '<button class="btn" data-act="ghost2Ask"' + (n ? "" : " disabled") + ">" + B.icon + " Give the 2nd-win rewards (" + n + ")</button>") + "</div>";
}
function viewSaveCheck() {
  const bad = students.map(st => ({ st, r: saveProblems(st, cls) })).filter(x => x.r.problems.length);
  if (!bad.length) return "";
  return '<div class="card"><div class="card-head"><h2>\u{1F527} Save data check</h2><span class="fact"><b>' + bad.length + "</b> student" + (bad.length === 1 ? "" : "s") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">These students have saved data Firebase can\u2019t read, so some of their saves (attacks, the shop) can be refused. Repair fixes the format only \u2014 nothing is taken away.</p><ul class="small">' +
    bad.map(x => "<li><b>" + esc(x.st.name || x.st.id) + "</b>: " + esc(x.r.problems.join("; ")) + "</li>").join("") + "</ul>" +
    '<button class="btn small" data-act="repairSaves">\u{1F527} Repair ' + bad.length + " save" + (bad.length === 1 ? "" : "s") + "</button></div>";
}
let hitsMin = (() => { try { return localStorage.getItem("ck-hitsmin") === "1"; } catch (e) { return false; } })();
const HIT_MONTH = { "10": "haunt", "11": "gobble", "12": "jingle", "01": "frost", "02": "heart", "03": "lucky", "04": "spring" };
function viewBossHits() {
  const team = students.filter(x => x.companionId), base = cls.hitBase || {}, when = cls.hitReset || {};
  const rows = team.map(st => { const r = rawHits(st), o = { st };
    ["haunt", "gobble", "jingle", "frost", "heart", "lucky", "spring"].forEach(k => { o[k] = Math.max(0, r[k] - (Number((base[k] || {})[st.id]) || 0)); }); o.all = o.haunt + o.gobble + o.jingle + o.frost + o.heart + o.lucky + o.spring; return o; });
  if (!team.some(st => Number(st.attackTotal) > 0)) return "";
  let cur = SEASON.key, cols = [["haunt", "\u{1F383} Haunt-O-Ween", "Ghost-olotl"], ["gobble", "\u{1F983} Gobble-Palooza", "Turducken"], ["jingle", "\u{1F384} Jingle Jam", "Grinch-a-Duck"], ["frost", "\u2744\uFE0F Frostbite", "Snowlotl"], ["heart", "\u{1F498} Sweetheart", "Heartbreaker-otl"], ["lucky", "\u{1F340} Lucky Hunt", "Lepre-quack"], ["spring", "\u{1F95A} Egg Hunt", "Hoppalotl"]];
  const now = eventMode(cls) ? cur : HIT_MONTH[azToday().slice(5, 7)], allCols = cols;
  // only this month's event shows (tap "Show all events" for the rest)
  if (!busy.hitsAll && now && cols.some(c => c[0] === now)) cols = cols.filter(c => c[0] === now);
  const one = cols.length === 1;
  const key = busy.hitSort && (busy.hitSort === "all" ? !one : cols.some(c => c[0] === busy.hitSort)) ? busy.hitSort : one ? cols[0][0] : (eventMode(cls) ? cur : "all");
  rows.sort((a, b) => b[key] - a[key] || String(a.st.name).localeCompare(String(b.st.name)));
  const tot = k => rows.reduce((n, r) => n + r[k], 0);
  const md = d => new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const th = (k, l, sub) => '<th><button class="linkbtn" data-hitsort="' + k + '">' + l + (key === k ? " \u25BC" : "") + "</button>" + (sub ? '<div style="text-transform:none;letter-spacing:0;font-weight:400;">' + sub + "</div>" : "") + "</th>";
  const minBtn = '<button class="btn ghost small" data-act="hitsMin" style="margin-left:8px;">' + (hitsMin ? "\u2795 Show" : "\u2796 Minimize") + "</button>";
  const totK = one ? cols[0][0] : "all", totTxt = tot(totK).toLocaleString() + (one ? " " + cols[0][2] + " hits" : " hits total");
  if (hitsMin) return '<div class="card"><div class="card-head"><h2>\u2694\uFE0F Boss hits</h2><span class="fact">' + totTxt + minBtn + "</span></div></div>";
  return '<div class="card"><div class="card-head"><h2>\u2694\uFE0F Boss hits</h2><span class="fact">' + totTxt + minBtn + "</span></div>" +
    '<p class="lede" style="font-size:13px;">How many times each student hit each event\u2019s boss. Click a column to sort. <b>Restart</b> sets that event\u2019s count back to 0 for everyone (for a new boss or a new year). ' +
    (allCols.length > cols.length || busy.hitsAll ? '<button class="linkbtn" data-act="hitsAll">' + (busy.hitsAll ? "Show this month only" : "Show all events") + "</button>" : "") + "</p>" +
    '<div class="scroll-x"><table class="tbl"><thead><tr><th>Student</th>' + cols.map(([k, l, b]) => th(k, l, b + (when[k] ? " \u00b7 since " + md(when[k]) : ""))).join("") + (one ? "" : th("all", "Total")) + "</tr></thead><tbody>" +
    rows.map(r => "<tr><td><b>" + esc(r.st.name) + "</b></td>" + cols.map(([k]) => '<td class="eff"' + (k === cur && eventMode(cls) ? ' style="font-weight:800;"' : "") + ">" + r[k] + "</td>").join("") + (one ? "" : '<td class="eff"><b>' + r.all + "</b></td>") + "</tr>").join("") +
    '<tr style="border-top:2px solid var(--line);"><td><b>Class</b></td>' + cols.map(([k]) => '<td class="eff"><b>' + tot(k) + "</b></td>").join("") + (one ? "" : '<td class="eff"><b>' + tot("all") + "</b></td>") + "</tr>" +
    '<tr><td></td>' + cols.map(([k, l]) => "<td>" + (busy.hitReset === k ? '<button class="btn small danger" data-hitreset="' + k + '">Yes, restart</button> <button class="btn ghost small" data-hitreset="">No</button>'
      : '<button class="btn ghost small" data-hitreset="' + k + '" data-ask="1">\u21BA Restart</button>') + "</td>").join("") + (one ? "" : "<td></td>") + "</tr>" +
    "</tbody></table></div></div>";
}

/* ---------- Daily Doors (teacher side) ---------- */
let doorHidden = 0;
function doorNames() {
  const o = [...new Set(waitingDoors(students, cls).map(r => r.s.name || "?"))].map(esc);
  return o.length ? ": " + (o.length > 4 ? o.slice(0, 4).join(", ") + " + " + (o.length - 4) + " more" : o.join(", ")) : "";
}
// 📓 Dec 7 (Ms. Ariana): the quick check (doors she checks herself, like "Show Ms. Ariana your notebook"), used on the Doors card AND the Notebooks tab.
// One tap per student approves that door, exactly the same either place.
let incAnnBusy = false;
const MODE_CARDS = ["mxMusicCard", "mxWarmCard", "mxSlideCard", "mxVideoCard", "dcCard", "brCard", "fsSetupCard", "shoutCard", "newsCard"];   // 🧭 on the Morning & Afternoon tab
function quickChecks(today) {
  let h = "";
  // Quick check: doors Ms. Ariana checks herself ("Show Ms. Ariana ..."), one tap per student, no "I did it!" needed
  doorsFor(cls, today).forEach((task, i) => {
    if (!isTeacherCheck(task)) return;
    const team = students.filter(x => x.companionId).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
    const stOf = x => ((((x.doors || {})[today] || {})[String(i)]) || {}).st || "";
    const n = team.filter(x => ["ok", "open"].includes(stOf(x))).length;
    h += '<div class="qcheck"><h3 style="margin-top:12px;">\u{1F4D3} Quick check: Door ' + (i + 1) + '</h3><p class="muted small" style="margin:2px 0 6px;">' + esc(task.replace(/^!\s*/, "")) + " \u00b7 tap a name when they show you. Their present appears right away. <b>" + n + "/" + team.length + "</b> checked</p>" +
      '<div class="qgrid">' + team.map(x => { const v = stOf(x), done = v === "ok" || v === "open";
        return '<button class="btn small' + (done ? "" : " ghost") + '" data-qdoor="' + x.id + ":" + today + ":" + i + '"' + (v === "open" ? " disabled" : "") + ">" + (done ? "\u2705 " : "") + esc(x.name) + (v === "open" ? " \u{1F381}" : "") + "</button>"; }).join("") + "</div></div>";
  });
  return h;
}
function notebooksTab() {
  const today = azToday(), on = doorsLive(cls), qc = on ? quickChecks(today) : "";
  let h = '<div class="card" id="nbCard"><div class="card-head"><h2>\u{1F4D3} Notebooks</h2><span class="fact">' + new Date(today + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) + "</span></div>" +
    '<p class="small muted" style="margin:0 0 6px;">Tap a name when a student shows you their notebook. It checks off that door too (the same as the Quick check on the Doors card), and their present shows up right away.</p>';
  if (!on) h += '<p class="small">\u{1F6AA} Doors are off right now, so there\u2019s nothing to check here. Turn them on in \u2728 Events \u2192 Doors.</p>';
  else if (!qc) h += '<p class="small">No door today is one you check yourself. Add a door that starts with <b>Show Ms. Ariana</b> (like \u201cShow Ms. Ariana your notebook\u201d) in \u2728 Events \u2192 Doors \u2192 \u270F\uFE0F Edit the doors.</p>';
  return h + qc + "</div>";
}
function viewDoors() {
  const S = SEASON, name = DOOR_NAMES[S.key] || "Daily Doors", on = doorsLive(cls), wait = waitingDoors(students, cls), today = azToday();
  const md = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  let h = '<div class="card" id="doorCard"><div class="card-head"><h2>\u{1F6AA} ' + esc(name) + '</h2><span class="fact">' + (on ? "<b>ON</b>" : "off") + (wait.length ? " \u00b7 <b>" + wait.length + "</b> to check" : "") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Every day students get the same doors (tasks). They tap <b>I did it!</b>, you approve it here, and a present shows up on their screen to open. ' +
    "The first " + DOOR_GATE + " doors have to be approved before the rest unlock (a door that starts with <b>!</b> is always open). All of a day\u2019s doors approved = a \u2728 Golden Present. Doors reset every day.</p>" +
    '<div class="row" style="margin:10px 0;"><button class="btn' + (on ? " ghost" : "") + '" data-act="doorsToggle">' + (on ? "Turn " + esc(name) + " off" : "\u{1F6AA} Turn " + esc(name) + " on") + "</button>" +
    (eventMode(cls) ? "" : '<span class="muted small">Only works while an event mode is on.</span>') + "</div>";
  if (wait.length) {
    h += '<h3 style="margin-top:8px;">To check</h3><div class="row" style="margin:6px 0;"><button class="btn small" data-act="doorApproveAll">\u2705 Approve all ' + wait.length + "</button></div>" +
      wait.map(r => '<div class="dcheck"><span class="who">' + esc(r.s.name) + '</span><span class="what"><b>Door ' + (r.i + 1) + ":</b> " + esc(r.task) + (r.date !== today ? ' <span class="muted small">(' + md(r.date) + ")</span>" : "") + "</span>" +
        '<button class="btn small" data-doorok="' + r.s.id + ":" + r.date + ":" + r.i + '">\u2705 Approve</button><button class="btn ghost small" data-doorno="' + r.s.id + ":" + r.date + ":" + r.i + '">\u21A9\uFE0F Not yet</button></div>').join("");
  } else if (on) h += '<p class="muted small">Nothing to check right now.</p>';
  if (on) h += quickChecks(today);
  // today's progress
  if (on) {
    const list = doorsFor(cls, today), team = students.filter(x => x.companionId);
    const done = st => list.filter((_, i) => ["ok", "open"].includes((((st.doors || {})[today] || {})[String(i)] || {}).st)).length;
    h += '<details style="margin-top:10px;"><summary><b>Today\u2019s progress</b></summary><div class="inv" style="margin-top:8px;">' +
      team.map(st => "<span>" + esc(st.name) + " " + done(st) + "/" + list.length + (done(st) === list.length ? " \u2728" : "") + "</span>").join("") + "</div></details>";
  }
  // editor
  const list = doorsFor(cls, null);
  const dd = busy.doorDay || today, dayList = (cls.doorDays || {})[dd];
  h += '<details style="margin-top:12px;"' + (busy.doorEdit ? " open" : "") + '><summary><b>\u270F\uFE0F Edit the doors</b></summary>' +
    '<div class="field" style="margin-top:10px;"><label for="doorList">Every day\u2019s doors (one per line, in order \u2014 start a line with ! to keep that door always open)</label><textarea id="doorList" rows="10">' + esc(list.join("\n")) + "</textarea></div>" +
    '<div class="row" style="margin-top:8px;"><button class="btn small" data-act="saveDoorList">Save doors</button><button class="btn ghost small" data-act="resetDoorList">Back to the starting doors</button></div>' +
    '<div style="margin-top:14px;border-top:1px solid var(--line-2);padding-top:12px;"><b>Different doors for one day</b>' +
    '<div class="row" style="margin-top:8px;align-items:flex-end;"><div class="field"><label for="doorDay">Day</label><input id="doorDay" type="date" value="' + esc(dd) + '"></div>' +
    '<span class="muted small">' + (dayList ? "\u2705 This day has its own doors." : "This day uses the every-day doors.") + "</span></div>" +
    '<div class="field" style="margin-top:8px;"><label for="doorDayList">Doors for ' + esc(md(dd)) + '</label><textarea id="doorDayList" rows="8">' + esc((dayList || list).join("\n")) + "</textarea></div>" +
    '<div class="row" style="margin-top:8px;"><button class="btn small" data-act="saveDoorDay">Save for ' + esc(md(dd)) + '</button>' + (dayList ? '<button class="btn ghost small" data-act="clearDoorDay">Use the every-day doors</button>' : "") + "</div>" +
    '<p class="muted small" style="margin-top:6px;">Changing a day\u2019s doors after students have started can move their check marks to a different task, so it\u2019s best to set days ahead.</p></div></details>';
  h += '<div class="row" style="margin-top:12px;gap:8px;align-items:flex-end;"><div class="field"><label for="fastRing">\u26A1 FastMath XP that closes the Fast Math Ring</label><input id="fastRing" type="number" min="1" style="width:90px;" value="' + (Number(cls.fastRing) || FAST_RING) + '"></div><button class="btn ghost small" data-act="saveFastRing">Save</button>' +
    '<span class="muted small">When you paste data with subject columns, doors are approved automatically (you can still approve by hand).</span></div>';
  // Goal subjects: "your Goal Subject" in a door shows each student's own subject
  const team = students.filter(x => x.companionId), unset = team.filter(x => !x.goalSubject).length;
  h += '<details class="goalsubs" style="margin-top:14px;"' + (busy.goalOpen ? " open" : "") + '><summary data-act="goalOpen"><b>\u{1F3AF} Goal subjects</b> <span class="muted small">' + (unset ? unset + " not set yet" : "all set") + "</span></summary>" +
    '<p class="muted small" style="margin:6px 0;">A door that says <b>your Goal Subject</b> shows each student\u2019s own subject (e.g. \u201cEarn 50 XP in Math\u201d).</p>' +
    '<div class="row" style="margin-bottom:8px;gap:6px;align-items:center;"><span class="small">Set everyone to:</span><select id="goalAll"><option value="">Choose\u2026</option>' + GOAL_SUBJECTS.map(g => "<option>" + esc(g) + "</option>").join("") + '</select><span class="muted small">(only students with no subject yet)</span></div>' +
    '<div class="goalgrid">' + team.map(x => '<label class="goalrow"><span>' + esc(x.name) + '</span><select data-goalsub="' + x.id + '"><option value="">\u2014</option>' +
      GOAL_SUBJECTS.map(g => '<option' + (x.goalSubject === g ? " selected" : "") + ">" + esc(g) + "</option>").join("") + "</select></label>").join("") + "</div></details>";
  return h + "</div>";
}
/* 🔓 Nov 16 (Ms. Ariana): open LAST week's vault by hand for a student it didn't open for. Saved on the class
   (cls.vaultGift[lastWeek][studentId] = true); the student then sees "Open last week's Treasure Vault!" and opens it as usual. */
function vaultGiftHTML(kids, wkIn, now) {
  const lw = wkIn || addDays(weekKey(cls), -7), g = (cls.vaultGift || {})[lw] || {}, wn = now ? "this" : "last", Wn = now ? "This" : "Last";
  const given = kids.filter(x => g[x.id] && ((x.vault || {})[lw]) !== "open"), done = kids.filter(x => g[x.id] && ((x.vault || {})[lw]) === "open");
  const left = kids.filter(x => !g[x.id] && ((x.vault || {})[lw]) !== "open");
  return '<div style="margin-top:10px;border-top:1px solid var(--line-2);padding-top:10px;"><b>\u{1F513} Open ' + wn + ' week’s vault by hand</b> <span class="muted small">(week of ' + new Date(lw + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ")</span>" +
    '<p class="small muted" style="margin:2px 0 6px;">For a student who earned it but whose vault didn’t open. They’ll see ' + (now ? "their Treasure Vault ready to open" : "“Open last week’s Treasure Vault!”") + ' and get everything inside, like normal.</p>' +
    (given.length || done.length ? '<div class="inv">' + given.map(x => "<span>\u{1F513} " + esc(x.name) + ' (waiting) <button class="wsx" data-act="vaultGift" data-sid="' + esc(x.id) + '" data-wk="' + lw + '" data-on="0" title="Take it back">×</button></span>').join("") +
      done.map(x => "<span>✅ " + esc(x.name) + " opened it</span>").join("") + "</div>" : "") +
    (left.length ? '<div class="row" style="gap:6px;align-items:center;margin-top:6px;"><select id="vaultGiftPick"><option value="">Pick a student…</option>' + left.map(x => '<option value="' + esc(x.id) + '">' + esc(x.name) + " (" + (now ? weekTotal(x, cls) : histWeekTotal(x, lw)).toLocaleString() + " XP)</option>").join("") +
      '</select><button class="btn small" data-act="vaultGift" data-on="1" data-wk="' + lw + '">\u{1F513} Let them open it</button></div>' : "") + "</div>";
}
/* ---------- Weekly Door ---------- */
function viewWeekDoor() {
  const wk = weekKey(cls), goal = weekGoal(cls), kids = students.filter(x => x.companionId);
  const st = x => ((x.weekDoor || {})[wk]) || (weekTotal(x, cls) >= wkGoalOf(x, cls) && subReq(x, cls).ok ? "ready" : "");
  const opened = kids.filter(x => st(x) === "open"), ready = kids.filter(x => st(x) === "ready");
  const custom = goal !== WEEK_DOOR_XP;
  let h = '<div class="card" id="weekDoorCard"><div class="card-head"><h2>\u{1F5D3}\uFE0F This Week\u2019s Goal</h2><span class="fact">' + opened.length + " opened \u00b7 " + ready.length + " ready</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Students who reach <b>' + goal.toLocaleString() + " XP this week</b> (all their days added up) earn a battle with you. The old Weekly Door\u2019s Golden Present is now inside the <b>Treasure Vault</b>.</p>" +
    '<div class="row" style="gap:8px;align-items:flex-end;margin-top:8px;"><div class="field"><label for="weekGoalBox">XP goal for this week' + (custom ? " (normal is " + WEEK_DOOR_XP + (autoWeekGoal(cls, wk) < WEEK_DOOR_XP ? "; " + autoWeekGoal(cls, wk) + " with the day" + (autoWeekGoal(cls, wk) === WEEK_DOOR_XP - 120 ? "" : "s") + " off" : "") + ")" : "") + '</label><input id="weekGoalBox" type="number" min="1" step="10" style="width:110px;" value="' + goal + '"></div>' +
    '<button class="btn small" data-act="saveWeekGoal">Save for this week</button>' + (custom ? '<button class="btn ghost small" data-act="resetWeekGoal">Back to ' + WEEK_DOOR_XP + "</button>" : "") +
    '<button class="btn ghost small" data-act="weekCheck">\u{1F504} Unlock for everyone who made it</button></div>' +
    '<p class="muted small" style="margin-top:6px;">A short-week goal only lasts this week \u2014 starting a new week goes back to ' + WEEK_DOOR_XP + ".</p>";
  const vst = x => ((x.vault || {})[wk]) || (vaultMet(x, cls) ? "ready" : ""), vOpen = kids.filter(x => vst(x) === "open"), vReady = kids.filter(x => vst(x) === "ready");
  h += '<p class="small" style="margin-top:10px;">\u{1F48E} <b>Treasure Vault</b> (each student\u2019s Rewards goal, or this week\u2019s ' + goal.toLocaleString() + " XP goal, plus the rings): " + vOpen.length + " opened · " + vReady.length + " ready" +
    (vOpen.length || vReady.length ? " — " + vOpen.map(x => "✅ " + esc(x.name)).concat(vReady.map(x => "\u{1F48E} " + esc(x.name))).join(", ") : "") + "</p>";
  if (opened.length || ready.length) h += '<div class="inv" style="margin-top:8px;">' +
    opened.map(x => "<span>\u2705 " + esc(x.name) + "</span>").join("") + ready.map(x => "<span>\u{1F31F} " + esc(x.name) + " (ready)</span>").join("") +
    "</div>";
  return h + subRuleCard(kids, wk) + "</div>";
}
// 🔁 Subject swaps, always available (Nov 2): Students tab (Nov 4: no longer repeated on the Vault Rewards tab), whatever event is on.
// Same setting as the potion card and the Core subjects table (cls.subSwap[studentId][m|r|l] = replacement subject).
// 🎯 Personal weekly goals (Nov 7): lower the weekly goal for one or two students. Their subject rings shrink the same way
// (480 of 600 = 20 a day, 100 a week, in each subject). Saved on the student as wkGoal; stays until it's cleared.
function wkGoalCard() {
  const cg = weekGoal(cls), kids = students.filter(x => !x.isTeacher).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
  const set = kids.filter(x => Number(x.wkGoal) > 0);
  return '<div class="card" id="wkGoalCard"><div class="card-head"><h2>\u{1F3AF} Personal weekly goals</h2><span class="fact">' + (set.length ? set.length + " set" : "class goal for everyone") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Lower the weekly goal for a student who needs it. Their <b>subject rings shrink by the same share</b> (for example ' + Math.round(cg * 0.8) + " of " + cg + " = " + Math.round(25 * 0.8) + " a day, " + Math.round(125 * 0.8) + " a week in each subject). It changes their Treasure Vault, Weekly Door, checklist, Planet JP fuel tanks and Bubble\u2019s Baby. It stays until you set them back.</p>" +
    (set.length ? '<div class="wkgrows">' + set.map(x => '<div class="wkgrow"><b>' + esc(x.name) + "</b><span>" + wkGoalOf(x, cls) + " XP a week \u00b7 rings " + ringDay(x, cls) + " a day (" + ringDay(x, cls) * 5 + " a week)</span>" +
      '<button class="btn ghost small" data-wkgclear="' + x.id + '">Back to ' + cg + "</button></div>").join("") + "</div>" : "") +
    '<div class="row" style="gap:8px;align-items:flex-end;flex-wrap:wrap;margin-top:8px;"><div class="field"><label for="wkgWho">Student</label><select id="wkgWho"><option value="">Pick a student\u2026</option>' +
      kids.map(x => '<option value="' + x.id + '">' + esc(x.name) + "</option>").join("") + "</select></div>" +
    '<div class="field" style="width:130px;"><label for="wkgXp">Weekly goal (XP)</label><input id="wkgXp" type="number" min="30" max="' + cg + '" step="10" placeholder="' + Math.round(cg * 0.8) + '"></div>' +
    '<button class="btn" data-act="wkgSave">Save</button></div></div>';
}
function subSwapCard() {
  const kids = students.filter(x => x.companionId).slice().sort((a, b) => String(a.name).localeCompare(String(b.name))), wk = weekKey(cls), sw = cls.subSwap || {}, on = subRuleOn(cls);
  const SUBS = { m: "Math", f: "Fast Math", r: "Reading", w: "Writing", l: "Language", v: "Vocabulary", sc: "Science", ss: "Social Studies" };
  const nSw = kids.filter(x => Object.keys(sw[x.id] || {}).some(k => (sw[x.id] || {})[k])).length;
  return '<div class="card"><div class="card-head"><h2>\u{1F501} Subject swaps</h2><span class="fact">' + (nSw ? nSw + " student" + (nSw === 1 ? "" : "s") + " swapped" : "no swaps") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">For students on their own plan: pick the subject that replaces Math, Reading or Language. It changes their core subjects (Treasure Vault and Treasure Vault), their daily goal doors and any potion / feast ingredients. Saves right away.</p>' +
    '<div style="overflow-x:auto;"><table class="mini"><thead><tr><th>Student</th><th>Math</th><th>Reading</th><th>Language</th></tr></thead><tbody>' +
    kids.map(x => { const q = on ? subReq(x, cls, wk) : null;
      const lg = ((cls.subSwapLog || {})[x.id] || []).filter(e => e.at !== "0000-00-00"), last = lg[lg.length - 1];
      const extra = q ? q.rows.filter(r => !q.cells.some(c => c.src === r.src) && r.need > 0) : [];   // a subject from an earlier swap this week
      return "<tr><td><b>" + esc(x.name) + "</b>" + (last ? '<br><small class="muted">changed ' + esc(new Date(last.at + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })) + "</small>" : "") +
        extra.map(r => '<br><small class="' + (r.have >= r.need ? "good" : "bad") + '">+ ' + esc(r.name) + " " + r.have + " / " + r.need + " (before the change)</small>").join("") + "</td>" + ["m", "r", "l"].map(k => { const cur = (sw[x.id] || {})[k] || "", cell = q && q.cells.find(c => c.k === k);
        return "<td>" + '<select class="small" data-subswap="' + x.id + ":" + k + '"><option value="">' + SUBS[k] + "</option>" +
          Object.entries(SUBS).filter(([kk]) => kk !== k).map(([kk, n]) => '<option value="' + kk + '"' + (cur === kk ? " selected" : "") + ">\u2192 " + n + "</option>").join("") + "</select>" +
          (cell ? ' <span class="small ' + (cell.have >= cell.need ? "good" : "bad") + '">' + cell.have + " / " + cell.need + "</span>" : "") + "</td>"; }).join("") + "</tr>"; }).join("") +
    "</tbody></table></div></div>";
}
// 📚 25 Math / 25 Reading / 25 Language a day, added up for the week (doors.js subReq)
function subRuleCard(kids, wk) {
  const on = subRuleOn(cls), off = cls.offDays || {}, sw = cls.subSwap || {};
  const SUBS = { m: "Math", f: "Fast Math", r: "Reading", w: "Writing", l: "Language", v: "Vocabulary", sc: "Science", ss: "Social Studies" };
  const rows = kids.map(x => ({ x, q: subReq(x, cls, wk) })), shortN = rows.filter(r => !r.q.ok).length;
  let h = '<details class="subrule" style="margin-top:12px;border-top:1px solid var(--line-2);padding-top:10px;"' + (busy.subRuleOpen ? " open" : "") + '><summary data-act="subRuleOpen"><b>\u{1F4DA} Core subjects: 25 Math, 25 Reading, 25 Language a day</b> <span class="muted small">' +
    (on ? (shortN ? shortN + " still short this week" : "everyone is on track") : "turned off") + "</span></summary>" +
    '<p class="small" style="margin:6px 0;">The Treasure Vault also needs <b>' + SUB_DAY + " XP in each subject for every school day</b>, added up for the week (5 days = " + 5 * SUB_DAY + " each). Weekend work counts, so a missed day can be made up. " +
    "Excused days still have to be made up; only a no-school day for everyone lowers it. Students with their own plan: pick the subject that replaces Math, Reading or Language (their daily doors switch too).</p>" +
    '<label class="modebox" style="margin:6px 0;"><input type="checkbox" id="subRuleBox"' + (on ? " checked" : "") + "><span><b>Use the core subjects rule</b></span></label>" +
    '<div class="row" style="gap:10px;flex-wrap:wrap;margin:6px 0;"><span class="small"><b>No school (everyone):</b></span>' +
      ["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => { const date = addDays(wk, i); return '<label class="small"><input type="checkbox" data-offday="' + date + '"' + (off[date] ? " checked" : "") + "> " + d + "</label>"; }).join("") + "</div>";
  if (on) h += '<div style="overflow-x:auto;"><table class="mini"><thead><tr><th>Student</th><th>Math</th><th>Reading</th><th>Language</th><th>Rings changed this week?</th></tr></thead><tbody>' +
    rows.map(({ x, q }) => "<tr><td><b>" + esc(x.name) + "</b>" + (q.days < 5 ? ' <span class="muted small">(' + q.days + " days)</span>" : "") + "</td>" + q.cells.map(r => {
      const cur = (sw[x.id] || {})[r.k] || "";
      return '<td><span class="' + (r.have >= r.need ? "good" : "bad") + '" style="font-weight:700;">' + r.have + " / " + r.need + "</span>" + (r.ks.length > 1 ? ' <span class="muted small">(' + esc(r.name) + " \u00d7" + r.ks.length + " combined)</span>" : "") + "<br>" +
        '<select class="small" data-subswap="' + x.id + ":" + r.k + '"><option value="">' + SUBS[r.k] + "</option>" +
        Object.entries(SUBS).filter(([k]) => k !== r.k).map(([k, n]) => '<option value="' + k + '"' + (cur === k ? " selected" : "") + ">\u2192 " + n + "</option>").join("") + "</select></td>"; }).join("") +
      // 🔁 Nov 13: let this student skip this week's rings (the vault and the Kingdom then only need their XP goal)
      "<td>" + (((cls.ringPass || {})[wk] || {})[x.id] ? '<span class="good" style="font-weight:700;">\u2705 Rings skipped</span><br><button class="btn ghost small" data-act="ringPass" data-sid="' + x.id + '" data-on="0">Undo</button>'
        : q.ok ? '<span class="muted small">rings closed</span>' : '<button class="btn small" data-act="ringPass" data-sid="' + x.id + '" data-on="1">\u{1F48E} Skip rings this week</button>') + "</td></tr>").join("") +
    "</tbody></table></div>";
  return h + "</details>";
}
/* 🎡 Nov 13: Spin to Pick (see js/wheel.js). busy.ws = { kind: "daily" | "weekly", day: "prev" | "today", wk: "last" | "this",
   challenge, duck, set (which prize list the editor shows) }. Prize pictures are shrunk to 300px before saving. */
let spinPrizes = [], wsPic = null;
function wsState() { busy.ws = Object.assign({ kind: "daily", day: "prev", wk: "last", challenge: false, duck: false, set: "daily" }, busy.ws || {}); return busy.ws; }
// "Last week" = the week that just ended. On a Monday before "Start a new week" is pressed, that's still the console's week.
function wsWeek(o) { if (o.wk === "this") return weekKey(cls); return mondayOf(azToday()) > weekKey(cls) ? weekKey(cls) : pdAdd(weekKey(cls), -7); }
function wsPool() {
  const o = wsState(), dates = portalDates(), t = azToday();
  if (o.kind === "daily") { const date = o.day === "today" ? t : (dates[1] || pdAdd(t, -1));
    return { pool: dailyPool(students, cls, date), label: (date === t ? "Today" : new Date(date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })) + " \u00b7 " + ((Number(cls.goal)) || 120) + " XP + rings closed" }; }
  // Nov 16 fix: the weekly spin uses THAT week's XP goal (a short week's 480), not one fixed number for every week.
  // Her own number for a week's spin (the box below) wins; then the week's goal from the Weekly Door card; then 600.
  const wk = wsWeek(o);
  const goal = Number((cls.wsGoals || {})[wk]) || Number((cls.weekGoals || {})[wk]) || (wk === weekKey(cls) ? weekGoal(cls) : WS_WEEKLY);
  return { pool: weeklyPool(students, cls, wk, goal), label: "Week of " + new Date(wk + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " \u00b7 " + goal + " XP + rings closed", goal };
}
/* 🦆 Weekly Duck Showdown (Nov 13): her White Ducks vs. Teal Ducks board. The uploads, results and showdown run in its own
   window (js/showdown.js). Saved on the class: cls.duckSD = { state, show, playAt }. One save per upload, run or toggle. */
function sdSave(state, playAt) {
  const d = { "duckSD.state": state }; if (playAt) d["duckSD.playAt"] = playAt;
  updateDoc(classRef, d).catch(e => flash("Couldn\u2019t save the showdown \u2014 " + (e.code || e.message)));
}
function sdShow(on) {
  updateDoc(classRef, { "duckSD.show": !!on }).then(() => flash(on ? "\u{1F4FA} The Duck Showdown is on every student\u2019s screen." : "Students have their screens back.")).catch(e => flash("Couldn\u2019t change it \u2014 " + (e.code || e.message)));
}
function showdownCard() {
  if (!cls || SD_OFF) return "";
  const st = sdState(cls), on = !!(cls.duckSD && cls.duckSD.show);
  return '<div class="card" id="sdCard"><div class="card-head"><h2>\u{1F986} Weekly Duck Showdown</h2><span class="fact">' + (st ? sdLine(st) : "Not started yet") + "</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">White Ducks vs. Teal Ducks. Upload each day\u2019s two-tab file, then run the showdown on Friday. Students can look any time from the \u{1F986} button at the top of their page.' +
    (on ? "" : " Turn on <b>Show to students</b> before you run it, and it plays on every screen.") + "</p>" +
    '<div class="row" style="gap:8px;flex-wrap:wrap;"><button class="btn gold" data-act="sdOpen">\u{1F986} Open the Duck Showdown</button>' +
    '<button class="btn' + (on ? " danger" : "") + '" data-act="sdShow">' + (on ? "\u{1F4FA} Showing on students\u2019 screens \u00b7 Turn off" : "\u{1F4FA} Show to students") + "</button></div></div>";
}
function spinCard() {
  if (!cls) return "";
  const o = wsState(), { pool, label, goal } = wsPool(), open = !!(cls.wspin && cls.wspin.open), tot = pool.reduce((a, r) => a + r.xp, 0);
  const tb = (k, v, l) => '<button class="btn small' + (o[k] === v ? " gold" : " ghost") + '" data-act="wsSet" data-k="' + k + '" data-v="' + v + '">' + l + "</button>";
  let h = '<div class="card" id="spinCard"><div class="card-head"><h2>\u{1F3A1} Spin to Pick</h2><span class="fact">' + pool.length + " on the wheel</span></div>" +
    '<div class="row" style="gap:6px;flex-wrap:wrap;">' + tb("kind", "daily", "\u{1F381} 120 XP spin") + tb("kind", "weekly", "\u{1F3C6} Weekly spin") + "</div>" +
    '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center;">' +
    (o.kind === "daily" ? tb("day", "prev", "Last school day") + tb("day", "today", "Today") + '<label class="small"><input type="checkbox" data-act="wsTog" data-k="challenge"' + (o.challenge ? " checked" : "") + "> Challenge Mode (1 more slice per 10 XP over 120)</label>"
      : tb("wk", "last", "Last week") + tb("wk", "this", "This week") + '<label class="small">Weekly goal <input id="wsGoalBox" type="number" min="1" step="10" value="' + goal + '" style="width:80px"></label><button class="btn ghost small" data-act="wsGoal">Save</button>') +
    '<label class="small"><input type="checkbox" data-act="wsTog" data-k="duck"' + (o.duck ? " checked" : "") + "> \u{1F986} Dress the duck (no prize)</label></div>" +
    '<p class="small muted" style="margin:8px 0 4px;">' + esc(label) + (pool.length ? " \u00b7 " + tot.toLocaleString() + " XP earned together" : "") + "</p>" +
    '<div class="inv">' + (pool.length ? pool.map(r => "<span>" + esc(r.x.name) + " <b>" + r.xp + "</b></span>").join("") : '<span class="muted">Nobody yet.</span>') + "</div>" +
    '<div class="row" style="gap:8px;margin-top:10px;">' + (open ? '<span class="small">\u{1F3A1} A spin is on everyone\u2019s screen now.</span><button class="btn small" data-act="wsClose">\u2716 Close it</button>'
      : '<button class="btn gold" data-act="wsSpin"' + (pool.length ? "" : " disabled") + ">\u{1F3A1} Spin on everyone\u2019s screen</button>") +
    '<button class="btn ghost" data-act="wsTest"' + (pool.length ? "" : " disabled") + ' title="Only on your screen. Nothing is saved.">\u{1F9EA} Test spin (only me)</button>' + "</div>";
  // 🎁 Nov 17: winners who still have to pick (the prize list stays on their screen until they do)
  { const ow = owedList(cls, students).filter(x => x.st && !wsPicked(x.st, x.id)), kids = students.filter(x => x.companionId && !x.isTeacher).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
    h += '<div class="wsowe" style="margin-top:10px;border-top:1px solid var(--line-2);padding-top:8px;"><b>\u{1F381} Still picking a prize</b> ' +
      (ow.length ? ow.map(x => '<span class="tk-chip">' + esc(x.st.name || x.n) + ' <small>(' + (x.kind === "weekly" ? "weekly" : "120 XP") + ')</small> <button class="tk-x" data-act="wsOweDel" data-id="' + esc(x.id) + '" title="Take it off">×</button></span>').join(" ") : '<span class="small muted">Nobody. Winners pick right away, or the prize list waits on their screen.</span>') +
      '<div class="row" style="gap:6px;margin-top:6px;align-items:center;flex-wrap:wrap;"><span class="small">Let a student pick a prize:</span><select id="wsOweWho"><option value="">Student…</option>' + kids.map(x => '<option value="' + esc(x.id) + '">' + esc(x.name) + "</option>").join("") + "</select>" +
      '<select id="wsOweKind"><option value="daily">\u{1F381} 120 XP prize</option><option value="weekly">\u{1F3C6} Weekly prize</option></select><button class="btn small" data-act="wsOweAdd">+ Add</button></div></div>'; }
  // the prize lists
  const list = spinPrizes.filter(p => (p.set || "daily") === o.set);
  h += '<details style="margin-top:12px;border-top:1px solid var(--line-2);padding-top:10px;"' + (busy.wsPrizesOpen ? " open" : "") + '><summary data-act="wsPrizesOpen"><b>\u{1F381} Prize lists</b> <span class="muted small">' +
      spinPrizes.filter(p => (p.set || "daily") === "daily").length + " for the 120 XP spin \u00b7 " + spinPrizes.filter(p => p.set === "weekly").length + " for the weekly spin</span></summary>" +
    '<div class="row" style="gap:6px;margin:8px 0;">' + tb("set", "daily", "\u{1F381} 120 XP prizes") + tb("set", "weekly", "\u{1F3C6} Weekly prizes") + "</div>" +
    '<div class="row" style="gap:6px;flex-wrap:wrap;align-items:center;"><input id="wsPName" type="text" maxlength="40" placeholder="Prize name (optional)" style="width:170px"><input id="wsPLink" type="url" maxlength="500" placeholder="\u{1F517} Product link" style="flex:1;min-width:200px">' +
    '<label class="btn ghost small" style="cursor:pointer;">\u{1F4F7} ' + (wsPic ? "Photo ready \u2705" : "Add photo") + '<input type="file" accept="image/*" hidden data-wspic="1"></label>' +
    '<button class="btn small" data-act="wsAddPrize">Add to the ' + (o.set === "weekly" ? "weekly" : "120 XP") + " list</button></div>" +
    '<div class="row" style="gap:6px;align-items:center;margin-top:6px;"><span class="small">\u270F\uFE0F Has choices?</span><input id="wsPChoice" type="text" maxlength="60" placeholder="What should they tell you? e.g. Which color? (leave empty if no choice)" style="flex:1;min-width:260px"></div>' +
    '<div class="wsgrid">' + (list.length ? list.map(p => '<div class="wscell">' + (p.img ? '<a href="' + esc(/^https?:/i.test(p.link || "") ? p.link : "#") + '" target="_blank" rel="noopener"><img src="' + esc(p.img) + '" alt=""></a>' : "\u{1F381}") +
      (p.name ? "<b>" + esc(p.name) + "</b>" : "") + (p.choice ? '<small class="wsask">\u270F\uFE0F ' + esc(p.choice) + "</small>" : "") +
      '<button class="btn ghost small wschoice" data-act="wsChoice" data-id="' + esc(p.id) + '">' + (p.choice ? "Change question" : "\u270F\uFE0F Has choices") + "</button>" +
      '<button class="wsx" data-act="wsDelPrize" data-id="' + esc(p.id) + '" title="Remove">\u00d7</button></div>').join("") : '<p class="muted small">No prizes on this list yet.</p>') + "</div></details>";
  return h + "</div>";
}
/* 📤 Nov 13 (Ms. Ariana): "send XP to the portal" reminder. Students with a subject swap whose day hit the daily goal
   AND closed their required rings (their swapped subjects) for today and the school day before. "Sent" is saved on the class:
   cls.portalSent[date][studentId] = true (days older than 2 weeks are cleaned up on the next save). */
/* 🗓️ Dec 2 (Ms. Ariana): Monday's names disappeared on Wednesday. Now a student stays on the list until she taps Sent,
   for every school day of the last 2 weeks (starting Nov 30, so older days don't flood in). Already-sent rows only show
   for today and the last school day, so the list doesn't grow. Reads nothing new (it uses the students' saved XP days). */
const PORTAL_FROM = "2026-11-30";
function portalDates() {
  const off = cls.offDays || {}, t = azToday(), out = [t]; let d = t;
  for (let i = 0; i < 14; i++) { d = pdAdd(d, -1); if (d < PORTAL_FROM) break; const wd = new Date(d + "T12:00:00").getDay(); if (wd !== 0 && wd !== 6 && !off[d]) out.push(d); }
  return out;
}
function portalList() {
  if (!cls) return [];
  const sent = cls.portalSent || {}, rows = [], ds = portalDates(), recent = ds.slice(0, 2);
  ds.forEach(date => students.filter(x => !x.isTeacher && hasSwap(x, cls)).forEach(x => {
    const p = portalDay(x, cls, date), done = !!(sent[date] || {})[x.id];
    if (p.ok && (!done || recent.includes(date))) rows.push({ x, date, p, sent: done }); }));
  return rows;
}
/* 💎 Nov 15 (Ms. Ariana): who opened their Treasure Vault last week (◀ ▶ for earlier weeks). Reads nothing new.
   Opened = s.vault[week] === "open". Earned, not opened yet = reached it (still openable for the week right after). */
// 📝 Nov 16: her own checklist (js/talk.js), saved in private/talk
let talkDoc = {}, talkOpen = {};
function talkHTML() {
  talkSync({ doc: talkDoc, students, open: talkOpen, flash, rerender: () => render(),
    save: async d => { talkDoc = d; render(true); try { await setDoc(talkRef, d); } catch (e) { flash("Couldn\u2019t save the checklist \u2014 " + (e.code || e.message)); } } });
  return talkCard(students, talkDoc, talkOpen);
}
function vaultWeekCard() {
  if (!cls) return "";
  const back = busy.vwBack == null ? 1 : Number(busy.vwBack), wk = addDays(weekKey(cls), -7 * back), kids = students.filter(x => x.companionId && !x.isTeacher);
  const nm = x => esc(x.fullName || x.name);
  const open = kids.filter(x => (x.vault || {})[wk] === "open"), taken = kids.filter(x => (x.vault || {})[wk] === "taken"),
    earned = kids.filter(x => !["open", "taken"].includes((x.vault || {})[wk]) && ((x.vault || {})[wk] === "ready" || vaultMet(x, cls, wk) || ((cls.vaultGift || {})[wk] || {})[x.id])), rest = kids.filter(x => !open.includes(x) && !earned.includes(x) && !taken.includes(x));
  const label = new Date(wk + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " \u2013 " + new Date(addDays(wk, 6) + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const list = (L, ic) => L.length ? '<div class="inv">' + L.map(x => "<span>" + ic + " " + nm(x) + "</span>").join("") + "</div>" : '<p class="muted small" style="margin:2px 0;">Nobody.</p>';
  return '<div class="card" id="vaultWeekCard"><div class="card-head"><h2>\u{1F48E} Vaults opened</h2><span class="fact">' + open.length + " of " + kids.length + "</span></div>" +
    '<div class="row" style="gap:8px;align-items:center;margin-bottom:8px;"><button class="btn ghost small" data-act="vwWeek" data-d="1">\u25C0</button><b>' + (back === 0 ? "This week" : back === 1 ? "Last week" : back + " weeks ago") + " \u00b7 " + label + '</b>' +
    (back > 0 ? '<button class="btn ghost small" data-act="vwWeek" data-d="-1" title="' + (back === 1 ? "This week" : "A newer week") + '">\u25B6</button>' : "") +
    (open.length ? '<button class="btn small" data-act="vwCopy" style="margin-left:auto;">\u{1F4CB} Copy names</button>' : "") + "</div>" +
    "<p style=\"margin:6px 0 2px;\"><b>\u2705 Opened their vault (" + open.length + ")</b>" + (open.length ? ' <span class="muted small">\u21A9\uFE0F Take back = close it again</span>' : "") + "</p>" +
    (open.length ? '<div class="inv">' + open.map(x => "<span>\u2705 " + nm(x) + ' <button class="btn small vtake" data-act="vaultTake" data-sid="' + esc(x.id) + '" data-wk="' + wk + '" title="Take back this vault (you\u2019ll see what comes off first)">\u21A9\uFE0F Take back</button></span>').join("") + "</div>" : '<p class="muted small" style="margin:2px 0;">Nobody.</p>') +
    (earned.length ? "<p style=\"margin:10px 0 2px;\"><b>\u{1F31F} Earned it but haven\u2019t opened it yet (" + earned.length + ")</b>" + (back === 1 ? ' <span class="muted small">they can still open it this week</span>' : back === 0 ? ' <span class="muted small">it\u2019s ready on their Doors tab</span>' : "") + "</p>" +
      '<div class="inv">' + earned.map(x => "<span>\u{1F31F} " + nm(x) + ' <button class="btn small vtake" data-act="vaultStop" data-sid="' + esc(x.id) + '" data-wk="' + wk + '" title="Stop this vault from opening">\u21A9\uFE0F Undo</button></span>').join("") + "</div>" : "") +
    (taken.length ? "<p style=\"margin:10px 0 2px;\"><b>\u21A9\uFE0F Taken back (" + taken.length + ")</b> <span class=\"muted small\">their vault stays shut for this week</span></p>" +
      '<div class="inv">' + taken.map(x => "<span>\u21A9\uFE0F " + nm(x) + ' <button class="btn ghost small" data-act="vaultUnstop" data-sid="' + esc(x.id) + '" data-wk="' + wk + '" title="Let the vault open again if they earned it">Give it back</button></span>').join("") + "</div>" : "") +
    '<details style="margin-top:8px;"' + (back <= 1 ? " open" : "") + '><summary class="muted small">' + (back === 0 ? "Haven\u2019t reached it yet" : "Didn\u2019t reach it") + " (" + rest.length + ")</summary>" +
    (back <= 1 && rest.length ? '<div class="inv">' + rest.map(x => "<span>\u2022 " + nm(x) + ' <button class="btn small" data-act="vaultGift" data-on="1" data-sid="' + esc(x.id) + '" data-wk="' + wk + '" title="Let them open ' + (back === 0 ? "this" : "last") + ' week\u2019s vault">\u{1F513} Open it</button></span>').join("") + "</div>" : list(rest, "\u2022")) + "</details>" +
    (back <= 1 ? vaultGiftHTML(kids, wk, back === 0) : "") + "</div>";
}
function portalCard() {
  if (!cls || !students.some(x => !x.isTeacher && hasSwap(x, cls))) return "";
  const rows = portalList(), t = azToday(), day = d => d === t ? "Today" : new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  let h = '<div class="card" id="portalCard"><div class="card-head"><h2>\u{1F4E4} Send XP to the portal</h2><span class="fact">' + rows.filter(r => !r.sent).length + " to send</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Students on their own plan (a replacement subject) who reached <b>' + ((Number(cls.goal)) || 120) + " XP</b> and closed their required rings. Send each one\u2019s XP to the portal, then tap <b>Sent</b>.</p>";
  if (!rows.length) return h + '<p class="muted small">Nobody to send right now.</p></div>';
  portalDates().forEach(date => { const list = rows.filter(r => r.date === date); if (!list.length) return;
    h += '<h3 style="margin:10px 0 4px;">' + esc(day(date)) + "</h3>" + list.map(r => '<div class="row" style="gap:10px;align-items:center;padding:6px 0;border-top:1px solid var(--line-2);' + (r.sent ? "opacity:.55;" : "") + '">' +
      '<b style="min-width:120px;">' + esc(r.x.fullName || r.x.name) + '</b><span class="pill" style="font-weight:800;">' + r.p.total + " XP</span>" +
      '<span class="small muted" style="flex:1;">' + r.p.rings.map(g => esc(g.name) + " " + g.have + "/" + g.need + " \u2705").join(" \u00b7 ") + "</span>" +
      (r.sent ? '<button class="btn ghost small" data-act="portalSent" data-sid="' + r.x.id + '" data-date="' + date + '" data-on="0">\u2705 Sent (undo)</button>'
        : '<button class="btn small" data-act="portalSent" data-sid="' + r.x.id + '" data-date="' + date + '" data-on="1">Sent \u2713</button>') + "</div>").join(""); });
  return h + "</div>";
}
/* 📬 Nov 13: a student's prize pick (prizeReq, saved by the student) goes into their vault reward when its week comes:
   their name + link, keeping the subject + XP Ms. Ariana set (this week's, or their last one; otherwise the class weekly goal).
   needPic = true shows the "add a picture" banner until she uploads one. One batch save, at most once per pick (prizeReq.used). */
// 🩹 Dec 3: the prize a week had, kept (inside the private reward field, reward.hist[week]) when it moves on to a new week,
// so that week's vault still has it if it's opened late. Last 5 weeks only.
function keepHist(o, wk) { const h = {}; Object.entries((o && o.hist) || {}).forEach(([w, v]) => { if (w >= addDays(wk, -35)) h[w] = v; });
  if (o && o.week) { const c = Object.assign({}, o); delete c.hist; h[o.week] = c; } return h; }
/* 🩹 Dec 3 (Ms. Ariana): vaults that were opened but whose prize never reached her Prize winners list (an earlier week's vault
   opened after the console had moved the prize on to the new week). Last 5 weeks. She adds it to the list or says "No prize". */
function vaultMissing() {
  if (!cls) return []; const wk0 = addDays(weekKey(cls), -35), out = [], no = cls.vaultNoPrize || {};
  students.filter(x => x.companionId && !x.isTeacher).forEach(x => {
    const wks = Object.keys(x.vault || {}).filter(w => (x.vault || {})[w] === "open" && w >= wk0 && w >= "2026-11-09").sort();
    if (!wks.length) return;
    const ents = (x.spinLog || []).filter(e => e.src === "reward").map(e => ({ wk: e.wk || "", at: String(e.at || "").slice(0, 10) }));
    const left = ents.filter(e => !e.wk).sort((a, b) => a.at.localeCompare(b.at));
    wks.forEach(w => {
      if (ents.some(e => e.wk === w)) return;
      const i = left.findIndex(e => e.at >= w); if (i >= 0) { left.splice(i, 1); return; }   // an older entry (no week saved) that fits this vault
      if (no[x.id + "_" + w]) return;
      const p = vaultPrizeFor(x, cls, w); if (!p) return;   // no prize was set for them: nothing to order
      out.push({ s: x, wk: w, p });
    });
  });
  return out;
}
let prizeBusy = false;
async function prizeAuto() {
  if (prizeBusy || !cls || !students.length) return;
  const wk = weekKey(cls), todo = students.filter(x => !x.isTeacher && x.prizeReq && x.prizeReq.wk === wk && !x.prizeReq.used && /^https:\/\/[^\s"'<>]+$/i.test(String(x.prizeReq.link || "")));   // only plain https links (a student writes this field)
  // 🔁 Nov 16 (Ms. Ariana): a student who didn't pick a new prize keeps LAST week's prize (name + link + her subject),
  // copied into the new week once. A total-XP goal follows this week's goal (a short week's 480).
  // 🗓️ Dec 16: prizes she set up ahead (reward.next) move in when their week starts (they win over a carried prize)
  const promo = students.filter(x => !x.isTeacher && x.reward && x.reward.next && x.reward.next.week === wk && !(x.reward.week === wk && Number(x.reward.xp) > 0));
  const carry = students.filter(x => !x.isTeacher && !promo.includes(x) && x.reward && x.reward.week && x.reward.week < wk && x.reward.sub && Number(x.reward.xp) > 0 && (x.reward.link || x.reward.name) &&
    !rewardFor(x, cls) && !(x.prizeReq && x.prizeReq.wk === wk && !x.prizeReq.used));
  if (!todo.length && !carry.length && !promo.length) return;
  prizeBusy = true; const batch = writeBatch(db), done = [];
  promo.forEach(x => { const o = x.reward, nx = o.next, nw = { week: wk, sub: nx.sub, xp: nx.sub === "all" && (nx.xpAuto || !Number(nx.xp)) ? wkGoalOf(x, cls) : Number(nx.xp), name: nx.name || "", given: false }; if (nx.sub === "all" && nx.xpAuto) nw.xpAuto = true;
    if (nx.link) nw.link = nx.link; if (nx.setAt) nw.setAt = nx.setAt; nw.hist = keepHist(o.week ? o : { hist: o.hist }, wk);
    batch.update(studentRef(x.id), { reward: nw }); done.push([x, nw]);
    const img = (rpics["w:" + x.id] || {})[wk]; if (img) setDoc(rewardPicRef(x.id), { img, at: new Date().toISOString() }, { merge: true }).catch(() => {}); });
  carry.forEach(x => {
    const o = x.reward, hand = o.sub === "all" && !o.xpAuto && Number(o.xp) !== weekGoalAt(cls, o.week) && Number(o.xp) !== wkGoalOf(x, cls), nw = { week: wk, sub: o.sub, xp: o.sub === "all" && !hand ? wkGoalOf(x, cls) : Number(o.xp), name: o.name || "", given: false, carried: true }; if (o.sub === "all" && !hand) nw.xpAuto = true;
    if (o.link) nw.link = o.link; if (o.setAt) nw.setAt = o.setAt; if (o.needPic) nw.needPic = true;
    nw.hist = keepHist(o, wk); batch.update(studentRef(x.id), { reward: nw }); done.push([x, nw]);
  });
  todo.forEach(x => {
    const q = x.prizeReq, cur = x.reward && x.reward.week === wk ? x.reward : null, base = cur && Number(cur.xp) > 0 ? cur : x.reward && Number(x.reward.xp) > 0 && x.reward.sub ? x.reward : null;
    const up = { "prizeReq.used": true };
    if (!(cur && (cur.given || (cur.setAt && String(cur.setAt) > String(q.at || ""))))) {   // the LAST one set wins: a prize Ms. Ariana set after this pick stays
      up.reward = { week: wk, sub: base ? base.sub : "all", xp: base ? Number(base.xp) : weekGoal(cls), name: String(q.name || "My prize").slice(0, 40), link: String(q.link).slice(0, 500), given: false, needPic: true };
      if (up.reward && x.reward && x.reward.next && x.reward.next.week > wk) up.reward.next = x.reward.next;   // 🗓️ keep next week's prize
      if (x.reward && x.reward.week && x.reward.week < wk) up.reward.hist = keepHist(x.reward, wk);
      done.push([x, up.reward]);
    }
    batch.update(studentRef(x.id), up);
  });
  // 🩹 Dec 3 (Ms. Ariana): keep each week's prize PICTURE too (rewards/<id>.w[week]), so a late vault shows that week's picture, not the new one
  done.forEach(([x]) => { const o = x.reward, img = rpics[x.id]; if (!o || !o.week || o.week >= wk || !img || ((rpics["w:" + x.id] || {})[o.week])) return;
    const w = {}; Object.entries(rpics["w:" + x.id] || {}).forEach(([k, v]) => { if (k >= addDays(wk, -35)) w[k] = v; }); w[o.week] = img;
    batch.set(rewardPicRef(x.id), { w }, { merge: true }); rpics = Object.assign({}, rpics, { ["w:" + x.id]: w }); });
  try { await batch.commit(); todo.forEach(x => { x.prizeReq = Object.assign({}, x.prizeReq, { used: true }); });
    done.forEach(([x, r]) => { x.reward = r; });
    const picks = done.filter(([x, r]) => !r.carried), kept = done.filter(([x, r]) => r.carried);
    if (picks.length) flash("\u{1F4EC} Added " + picks.length + " student prize pick" + (picks.length === 1 ? "" : "s") + " to this week\u2019s vault: " + picks.map(([x]) => x.name).join(", ") + ". Add their pictures on the Rewards tab.", true);
    else if (kept.length) flash("\u{1F501} Kept last week\u2019s vault prize for " + kept.length + " student" + (kept.length === 1 ? "" : "s") + " who didn\u2019t pick a new one.", true);
  } catch (e) { flash("Couldn\u2019t add the students\u2019 prize picks \u2014 " + (e.code || e.message)); }
  prizeBusy = false; render();
}
async function weekCheck(goalNow) {
  const wk = weekKey(cls), goal = goalNow || weekGoal(cls), batch = writeBatch(db); let n = 0;
  students.forEach(x => { if (!x.companionId) return; const t = weekTotal(x, cls), up = {};
    if (t >= (Number(x.wkGoal) > 0 ? wkGoalOf(x, cls) : goal) && subReq(x, cls, wk).ok && !(x.weekDoor || {})[wk]) { up.weekDoor = Object.assign({}, x.weekDoor || {}, { [wk]: "ready" }); n++; }
    if (vaultMet(x, cls) && !(x.vault || {})[wk]) up.vault = Object.assign({}, x.vault || {}, { [wk]: "ready" });
    if (Object.keys(up).length) batch.update(studentRef(x.id), up); });
  if (n) await batch.commit();
  return n;
}
/* ---------- Team events (Potion Brewing Teams, Feast Table Teams) ---------- */
const TEV_BLURB = {
  potion: "Teams fill a cauldron every day. When you paste the day’s XP, every team with the whole recipe brews its potion",
  feast: "Teams cook one dish a day (cranberry sauce first, the turkey last), using that dish\u2019s real ingredients. When you paste the day\u2019s XP, every team with all of them adds the dish to its Thanksgiving table",
  ginger: "Teams build one step of a gingerbread house a day (10 steps, from an empty iced base to a finished house), using that step\u2019s ingredients. When you paste the day\u2019s XP, every team with all of them adds the step to its house",
  candybox: "Teams make one chocolate a day (10 chocolates, strawberry heart first, the golden bonbon last), using that chocolate\u2019s ingredients. When you paste the day\u2019s XP, every team with all of them puts the chocolate in its slot in the candy box",
  trap: "Teams build one piece of a leprechaun trap a day (10 pieces, from the wooden box to the golden bell alarm), using that piece\u2019s ingredients. When you paste the day\u2019s XP, every team with all of them adds the piece to its trap and every teammate gets +30 coins, +50 XP and an egg. The team with the most pieces at the end gets the Prismalotl egg.",
  snowman: "Teams build one step of a snowman a day (10 steps, from a snow pile to a finished snowman), using that step\u2019s ingredients. When you paste the day\u2019s XP, every team with all of them adds the step to its snowman"
};
function viewTeamEvent(E) {
  const on = eventOn(E, cls), list = tevTeams(E, cls), today = azToday(), kids = students.filter(x => x.companionId), k = E.key;
  let h = '<div class="card" id="tev-' + k + '"><div class="card-head"><h2>' + E.icon + " " + E.title + '</h2><span class="fact">' + (on ? "<b>ON</b>" : "off") + " · " + list.length + " team" + (list.length === 1 ? "" : "s") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">' + TEV_BLURB[k] + " (every " + PER_XP + " XP in a subject = 1 ingredient" + (E.steps ? ": Math, Reading and Language each give one of the " + E.stepWord + "\u2019s ingredients" : ": " + E.ing.map(g => g.subject + " " + g.icon).join(", ")) + "). " +
    "Each teammate gets +" + E.cur + " " + E.curName + ", +" + E.xp + " XP and an egg" + (E.fx ? " and a one-day glow" : "") + ". " + E.badgeN + " " + E.many + " = " + E.badge + " badge.</p>" +
    '<div class="row" style="margin:10px 0;"><button class="btn' + (on ? " ghost" : "") + '" data-act="tevToggle" data-ev="' + k + '">' + (on ? "Turn " + E.title + " off" : E.icon + " Turn " + E.title + " on") + "</button>" +
    (E.season(cls) ? "" : '<span class="muted small">Only works while ' + E.seasonName + " is on.</span>") +
    (on && list.length ? '<button class="btn ghost small" data-act="tevCheck" data-ev="' + k + '">\u{1F504} Check teams now</button>' : "") + "</div>";
  h += "<h3>Teams</h3>";
  list.forEach(t => {
    const c = teamDay(E, cls, t, students, today), changed = recipeChanged(E, cls, t, today), id = k + ":" + t.id;
    h += '<div class="pteamrow"><div class="row" style="gap:8px;align-items:center;justify-content:space-between;"><input data-ptname="' + id + '" value="' + esc(t.name) + '" style="font-weight:700;max-width:220px;" aria-label="Team name">' +
      '<span class="small">' + (t.members || []).length + " students · <b>" + brewCount(E, cls, t.id) + "</b> " + E.many + (c.brewed ? " · ✨ done today" : c.ready ? " · ready!" : "") + "</span>" +
      '<button class="btn ghost small" data-ptdel="' + id + '">Delete team</button></div>' +
      '<div class="row pneed" style="gap:10px;margin-top:8px;align-items:center;flex-wrap:wrap;"><span class="small"><b>Today:</b></span>' +
      (c.dish ? '<span class="small">' + esc(c.dish.name) + ":</span>" : "") + c.ing.map(g => '<label class="small" title="' + esc(g.name) + '">' + g.icon + " " + c.have[g.k] + ' / <input type="number" min="0" data-pneed="' + id + ":" + g.k + '" value="' + c.need[g.k] + '"></label>').join("") +
      '<button class="btn small" data-ptrecipe="' + id + '">Save ' + E.recipe + "</button>" + (changed ? '<button class="btn ghost small" data-ptreset="' + id + '">Use the game’s ' + E.recipe + "</button>" : '<span class="muted small">(picked by the game)</span>') + "</div>" +
      // Add ingredients by hand: for students who worked on other subjects (Science, Social Studies, Fast Math...)
      '<div class="row pextra" style="gap:8px;margin-top:6px;align-items:center;flex-wrap:wrap;"><span class="small"><b>➕ Add ingredients:</b></span>' +
      c.ing.map(g => '<span class="small pexg">' + g.icon + ' <button class="btn ghost small" data-ptextra="' + id + ":" + g.k + ':-1"' + (c.extra[g.k] ? "" : " disabled") + ' aria-label="One less ' + esc(g.name) + '">−</button><b>' + c.extra[g.k] + '</b><button class="btn ghost small" data-ptextra="' + id + ":" + g.k + ':1" aria-label="One more ' + esc(g.name) + '">+</button></span>').join("") +
      '<span class="muted small">for work in other subjects — counts toward today and finishes the ' + (E.stepWord || E.one) + " if it’s enough</span>" +
      "</div></div>";
  });
  h += '<div class="row" style="margin-top:8px;"><button class="btn small" data-act="tevAddTeam" data-ev="' + k + '">➕ Add a team</button></div>';
  if (list.length) {
    const none = kids.filter(x => !tevTeamOf(E, cls, x.id)).length;
    h += '<details style="margin-top:12px;"' + (busy["tevOpen" + k] ? " open" : "") + '><summary data-act="tevOpen" data-ev="' + k + '"><b>\u{1F465} Put students on teams</b> <span class="muted small">' + (none ? none + " not on a team" : "everyone is on a team") + "</span></summary>" +
      '<div class="ptgrid">' + kids.map(x => { const tm = tevTeamOf(E, cls, x.id); return '<label><span>' + esc(x.name) + '</span><select data-ptmember="' + k + ":" + x.id + '"><option value="">—</option>' +
        list.map(t => '<option value="' + t.id + '"' + (tm && tm.id === t.id ? " selected" : "") + ">" + esc(t.name) + "</option>").join("") + "</select></label>"; }).join("") + "</div></details>";
    // Swap subjects: a student's ingredient can come from a different subject (shared by every team event)
    const sw = cls.subSwap || {}, onTeam = kids.filter(x => tevTeamOf(E, cls, x.id)), nSw = onTeam.filter(x => Object.keys(sw[x.id] || {}).length).length;
    h += '<details style="margin-top:8px;"' + (busy["tevSwap" + k] ? " open" : "") + '><summary data-act="tevSwap" data-ev="' + k + '"><b>\u{1F501} Swap subjects for a student</b> <span class="muted small">' + (nSw ? nSw + " student" + (nSw === 1 ? "" : "s") + " with swaps" : "for students working on other subjects") + "</span></summary>" +
      '<p class="muted small" style="margin:6px 0;">Pick a different subject for any ingredient — that student’s XP in that subject counts instead. Works for every team event.</p>' +
      '<div class="ptgrid pswap">' + onTeam.map(x => '<div class="pswaprow"><span><b>' + esc(x.name) + "</b></span>" +
        E.ing.map(g => { const cur = (sw[x.id] || {})[g.sub] || ""; return '<label class="small">' + g.icon + " " + g.subject + ' → <select data-subswap="' + x.id + ":" + g.sub + '"><option value="">' + g.subject + "</option>" +
          Object.keys(SUB_NAMES).filter(c => c !== g.sub).map(c => '<option value="' + c + '"' + (cur === c ? " selected" : "") + ">" + SUB_NAMES[c] + "</option>").join("") + "</select></label>"; }).join("") + "</div>").join("") +
      (onTeam.length ? "" : '<p class="muted small">Put students on teams first.</p>') + "</div></details>";
    const st = tevStandings(E, cls), top = topTeams(E, cls), given = cls[topField(E)];
    h += '<h3 style="margin-top:14px;">\u{1F3C6} Standings</h3><ol class="pstand">' + st.map(x => "<li>" + esc(x.t.name) + " — <b>" + x.n + "</b> " + (x.n === 1 ? E.one : E.many) + "</li>").join("") + "</ol>";
    if (given) h += '<p class="small">✅ Special Legendary eggs given to ' + esc((given.teams || []).map(id => (list.find(t => t.id === id) || { name: "a team" }).name).join(" & ")) + ".</p>";
    else if (!E.leg) h += '<p class="muted small">At the end of ' + E.seasonName + " the top team (ties all win) gets a special Legendary egg. The button shows up here once the creature is added.</p>";
    else h += '<div class="row" style="margin-top:6px;"><button class="btn small" data-act="tevAward" data-ev="' + k + '"' + (top.length ? "" : " disabled") + ">\u{1F3C6} Give the " + esc(E.legName) + " egg to " + (top.length ? esc(top.map(t => t.name).join(" & ")) : "the top team") + "</button></div>";
  }
  return h + "</div>";
}
async function saveTevTeams(E, list, msg) { try { await updateDoc(classRef, { [E.p + "Teams"]: list }); if (msg) flash(msg); } catch (e) { flash("Couldn’t save — " + (e.code || e.message)); } }
async function tevCheckNow(E) {
  const date = azToday(), pot = brewRewards(E, cls, students, date); if (!pot) return;
  if (!pot.updates.length && !pot.classData) { flash("No team has finished yet today."); return; }
  const batch = writeBatch(db); pot.updates.forEach(u => batch.update(studentRef(u.st.id), u.data)); if (pot.classData) batch.update(classRef, pot.classData);
  try { await batch.commit(); flash(E.icon + " " + E.done + " " + (pot.newTeams.map(t => t.name).join(", ") || "rewards caught up")); } catch (e) { flash("Couldn’t save — " + (e.code || e.message)); }
}
const tevOf = v => { const [k, ...rest] = String(v || "").split(":"); return { E: TEAM_EVENTS[k], rest }; };
async function setDoor(sid, date, i, st) {
  try { await updateDoc(studentRef(sid), { ["doors." + date + "." + i + ".st"]: st, ["doors." + date + "." + i + ".checked"]: new Date().toISOString() }); }
  catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
}
// 🩹 Dec 3: a vault prize entry's week, link and picture: that week's saved picture (rewards/<id>.w), or the current one only when
// the entry is from the current prize's week (or it's the same prize carried over). An old entry never borrows a newer week's.
function rewardWeekPic(r) {
  const e = r.e, s = r.s, cur = s.reward || {}, wk = e.wk || mondayOf(String(e.at || "").slice(0, 10)), wpic = (rpics["w:" + s.id] || {})[wk];
  const same = !e.late && (!cur.week || wk >= mondayOf(cur.week) || (cur.name && String(e.prizeName || "").indexOf(cur.name) >= 0 && (!e.link || e.link === cur.link)));
  const L = e.link || (same ? cur.link : "") || "";
  return { wk, img: wpic || (same ? rpics[s.id] || "" : ""), link: /^https?:\/\//i.test(L) ? L : "" };
}
let prizeUndo = [];   // check-offs this session, newest last: the checkbox attribute + value to flip back
function viewPrizes() {
  const rows = prizeRows();
  rows.sort((a, b) => (a.e.ordered ? 1 : 0) - (b.e.ordered ? 1 : 0) || String(b.e.at).localeCompare(String(a.e.at)));
  const open = rows.filter(r => !r.e.ordered).length, done = rows.length - open;
  let h = '<div class="card" id="prizeCard"><div class="card-head"><h2>\u{1F381} Prize winners</h2><span class="fact">' + (open ? "<b>" + open + "</b> to order or give" : "all done") + "</span></div>";
  if (gsOutfitOpen()) h += '<div class="banner" style="margin-bottom:8px;"><span>\u{1F384} <b>Class prize:</b> ' + GS_OUTFIT + " — the class rescued " + gsClass(cls, students, null).total.toLocaleString() + ' presents!</span><button class="btn small gold" data-act="gsOutfitDone">Done ✔</button></div>';
  if (!rows.length) return h + '<p class="lede">Nobody has won a prize yet. Prize! is a 5% slice on the ' + SEASON.wheel + ', and it opens the Prize Wheel.</p></div>';
  // Checked-off prizes drop out of the list. Undo puts back the last one; "Show done" lists them all (untick to put one back).
  if (prizeUndo.length || done) h += '<div class="row" style="margin-bottom:8px;gap:8px;">' +
    (prizeUndo.length ? '<button class="btn small" data-act="prizeUndo">\u21A9\uFE0F Undo last check-off</button>' : "") +
    (done ? '<button class="btn ghost small" data-act="prizeDone">' + (busy.prizeDone ? "Hide done" : "Show done (" + done + ")") + "</button>" : "") + "</div>";
  const shown = rows.filter(r => !r.e.ordered || busy.prizeDone);
  if (!shown.length) return h + '<p class="lede">All prizes are checked off. \u{1F389}</p></div>';
  h += '<div class="scroll-x"><table class="tbl"><thead><tr><th>Done</th><th>Student</th><th>Prize</th><th>Link</th><th>When</th></tr></thead><tbody>';
  shown.forEach(r => {
    const p = Object.assign({}, prizeInfo(r.e));
    const rw = r.e.src === "reward" ? rewardWeekPic(r) : null;   // 🩹 Dec 3: that week's link + picture, never a newer week's
    if (rw) p.link = rw.link;
    if (r.e.src === "wheel") { const sp = spinPrizes.find(x => x.id === r.e.wp); p.link = /^https?:\/\//i.test(String(r.e.link || "")) ? r.e.link : ""; if (sp && sp.img) p.img = sp.img; p.icon = "\u{1F3A1}"; }   // 🎡 Spin to Pick
    if (r.e.src === "inc") { p.link = /^https?:\/\//i.test(String(r.e.link || "")) ? r.e.link : ""; }   // 🏆 Dec 14 (Ms. Ariana): the Weekly Incentive winner's own link
    if (r.auc) { p.link = /^https?:\/\//i.test(String(r.e.link || "")) ? r.e.link : ""; p.icon = ""; p.img = aucLotPic(r.lot); if (!p.link) p.give = 1; }
    if (r.lg) { p.link = /^https?:\/\//i.test(String(r.e.link || "")) ? r.e.link : ""; p.icon = "\u267E\uFE0F"; const lp = lgPicOf(rpics, r.s.id, r.lg); if (lp && lp.img) p.img = lp.img; }
    if (r.quest != null) { p.link = r.e.link; p.icon = "\u{1F5FA}\uFE0F"; const qp = qPicOf(rpics, r.s.id, r.quest); if (qp && qp.img) p.img = qp.img; }
    const pimg = rw ? rw.img : p.img;
    const art = pimg ? '<img src="' + esc(pimg) + '" alt="" style="height:28px;vertical-align:middle;border-radius:6px;">' : p.icon;
    h += "<tr" + (r.e.ordered ? ' style="opacity:.55"' : "") + '><td><input type="checkbox" ' + (r.auc ? 'data-aucdone="' + esc(r.auc) + '"' : r.lg ? 'data-lgt="' + r.s.id + ":" + r.lg + ":" + (r.e.ordered ? "undo" : "given") + '"' : r.quest != null ? 'data-qprize="' + r.s.id + ":" + r.quest + ':given"' : r.door ? 'data-doordone="' + r.s.id + ":" + r.door + '"' : 'data-ordered="' + r.s.id + ":" + r.idx + '"') + '' + (r.e.ordered ? " checked" : "") +
      ' aria-label="Ordered" style="width:20px;height:20px;"></td><td><b>' + esc(r.s.name) + "</b></td><td>" + art + " " + esc(r.e.prizeName || p.name) +
      (r.e.src === "inc" && r.idx != null ? ' <button class="btn ghost small" data-act="pzEdit" data-sid="' + esc(r.s.id) + '" data-i="' + r.idx + '" title="Add or change the link for this prize">\u270F\uFE0F</button>' : "") +
      (rw ? ' <span class="pzfix"><button class="btn ghost small" data-act="pzEdit" data-sid="' + esc(r.s.id) + '" data-i="' + r.idx + '" title="Change the prize name or link for this one">\u270F\uFE0F</button>' +
        '<label class="btn small ' + (rw.img ? "ghost" : "gold") + '" title="The picture for this week\u2019s prize">\u{1F4F7}' + (rw.img ? "" : " Add pic") + '<input type="file" accept="image/*" data-pzpic="' + esc(r.s.id) + ":" + rw.wk + '" hidden></label>' +
        (rw.wk ? '<small class="muted"> week of ' + new Date(rw.wk + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }) + "</small>" : "") + "</span>" : "") + "</td><td>" +
      (p.link && /^https?:\/\//i.test(String(p.link)) ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">Open link</a>' : p.give ? '<span class="muted">\u{1F39F}\uFE0F give in class</span>' : p.xp ? (r.e.xp || r.e.doorXP ? '<span class="muted">\u2705 added to their XP</span>' : '<span class="muted">give ' + p.xp + " XP</span>") : '<span class="muted">\u2014</span>') + '</td><td class="eff">' +
      esc(new Date(r.e.at).toLocaleString([], { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })) + "</td></tr>";
  });
  return h + "</tbody></table></div></div>";
}
// Limited events: Duckarune (start date, on/off), Hexaduck and the mode Legendaries (run with their mode), Thanksolotl / Jinglotl (run by date).
// Nov 4: only the ones live now (or in this month) show; the rest fold under "Other months".
function duckAdmin() {
  const w = duckWindow(cls), live = duckOpen(cls), nice = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  const now = azToday().slice(5, 7), md = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const tag = t => ' <span class="fact">' + t + "</span>";
  const rows = [];
  rows.push({ on: live, m: ["09", "10"].includes(now) && !cls.duckOff && azToday() <= w.end, h: '<div class="row" style="align-items:flex-end;gap:10px;margin-top:8px;"><div><b>\u{1F986} Duckarune event</b>' + tag(cls.duckOff ? "turned off" : live ? "LIVE" : azToday() < w.start ? "starts soon" : "ended") +
    '<div class="muted small">' + nice(w.start) + " – " + nice(w.end) + " (10 school days). 5-day 120 XP streak unlocks it: 95% per egg until caught, then 1% (even after the event ends).</div></div>" +
    '<div class="field"><label for="duckStart">Event starts</label><input id="duckStart" type="date" value="' + esc(w.start) + '"></div>' +
    '<button class="btn ghost small" data-act="saveDuck">Save</button>' +
    '<button class="btn ghost small" data-act="toggleDuck">' + (cls.duckOff ? "Turn event on" : "Turn event off") + "</button></div>" });
  // the Legendaries that run while their Special mode is on
  [["10", isHaunt(cls), "\u{1F383}", "Hexaduck", "Haunt-O-Ween Mode", "Ghost-olotl"], ["01", isFrost(cls), "\u{1F386}", "Midniduck", "Frostbite Festival", "Abominable Snowlotl"],
   ["02", isHeart(cls), "\u{1F498}", "Amorduck", "Sweetheart Showdown", "Heartbreaker-otl"], ["03", isLucky(cls), "\u{1F340}", "Cloverduck", "Lucky Leprechaun Hunt", "Lepre-quack"], ["04", isSpring(cls), "\u{1F3A8}", "Doodleduck", "Hoppalotl\u2019s Egg Hunt", "Hoppalotl"]].forEach(([m, on, ic, nm, mode, boss]) => {
    rows.push({ on, m: m === now, h: '<p class="small" style="margin-top:8px;"><b>' + ic + " " + nm + "</b>" + tag(on ? "LIVE" : "off") + " runs whenever " + mode + " is on. " +
      "Defeating the " + boss + " unlocks it for the whole class: 95% per egg until caught, then 1% (even after the event ends). Turn it on with " + mode + " in Special modes.</p>" });
  });
  // the ones that run by date
  [["thanks", "11", "\u{1F983}", "Thanksolotl", "Gobble-Palooza", "Turducken"], ["jingle", "12", "\u{1F384}", "Jinglotl", "Jingle Jam", "Grinch-a-Duck"]].forEach(([key, m, ic, nm, ev, boss]) => {
    const th = EVENTS.find(e => e.key === key); if (!th) return; const on = eventOpen(th, cls);
    rows.push({ on, m: m === now, h: '<p class="small" style="margin-top:8px;"><b>' + ic + " " + nm + "</b>" + tag(on ? "LIVE" : azToday() > th.to ? "ended" : "starts " + md(th.from)) + " runs by itself " +
      md(th.from) + " – " + md(th.to) + " (" + ev + "). Defeating the " + boss + " unlocks it for the whole class: 95% per egg until caught, then 1% after. " +
      '<button class="btn ghost small" data-evtoggle="' + key + '">' + (cls[key + "Off"] ? "Turn event back on" : "Turn event off") + "</button></p>" });
  });
  // calendar order: Sep/Oct first, then Nov, Dec, Jan, Feb, Mar
  const order = ["Duckarune", "Hexaduck", "Thanksolotl", "Jinglotl", "Midniduck", "Amorduck", "Cloverduck"];
  rows.sort((a, b) => order.findIndex(n => a.h.includes(n)) - order.findIndex(n => b.h.includes(n)));
  const shown = rows.filter(r => r.on || r.m), rest = rows.filter(r => !shown.includes(r));
  return '<div class="card"><div class="card-head"><h2>\u{1F31F} Limited event Legendaries</h2><span class="fact">' + (shown.filter(r => r.on).length ? shown.filter(r => r.on).length + " live" : "none live") + "</span></div>" +
    '<div class="duckadmin">' + (shown.length ? shown.map(r => r.h).join("") : '<p class="muted small" style="margin:0;">None this month.</p>') +
    (rest.length ? '<details style="margin-top:12px;"' + (busy.duckMore ? " open" : "") + '><summary class="muted" data-act="duckMore"><b>Other months</b> (' + rest.length + ")</summary>" + rest.map(r => r.h).join("") + "</details>" : "") + "</div></div>";
}
function viewCollector() {
  const open = arenaOpen(cls), ov = cls.arenaOverride || "auto";
  const tOpen = tradeOpen(cls), tov = cls.tradeOff ? "closed" : cls.tradeOverride || "auto";
  const opt = (v, t) => '<option value="' + v + '"' + (ov === v ? " selected" : "") + ">" + t + "</option>";
  const topt = (v, t) => '<option value="' + v + '"' + (tov === v ? " selected" : "") + ">" + t + "</option>";
  let h = '<div class="card"><div class="card-head"><h2>\u{1F95A} Creature Collector</h2><button class="btn small ' + (open ? "" : "ghost") + '" data-act="arenaToggle" title="Click to ' + (open ? "close" : "open") + ' the arena">\u2694\uFE0F Arena ' + (open ? "OPEN \u00b7 click to close" : "closed \u00b7 click to open") + "</button>" +
    '<button class="btn small ' + (tOpen ? "" : "ghost") + '" data-act="tradeToggle" title="Click to ' + (tOpen ? "close" : "open") + ' trading">\u{1F504} Trading ' + (tOpen ? "OPEN \u00b7 click to close" : "closed \u00b7 click to open") + "</button></div>" +
    '<div class="row" style="margin-bottom:12px;"><div class="field"><label for="collStart">Counting XP since</label><input id="collStart" type="date" value="' + esc(cls.collectorStart || "") + '"></div>' +
    '<button class="btn ghost" data-act="saveCollStart">Save</button>' +
    '<div class="field"><label for="roomStart">\u{1F6CF}\uFE0F Comfort Points since</label><input id="roomStart" type="date" value="' + esc(cls.roomStart || "") + '"></div><button class="btn ghost" data-act="saveRoomStart">Save</button>' +
    '<div class="field"><label for="arenaOv">Battle arena</label><select id="arenaOv">' + opt("auto", "On schedule") + opt("open", "Open now (all day)") + opt("closed", "Closed") + "</select></div>" +
    '<label class="modebox" style="margin:0;padding:8px 12px;"><input type="checkbox" id="lunchArenaBox"' + (cls.lunchArena === false ? "" : " checked") + '><span><b>\u2600\uFE0F Lunch arena</b><small>Weekdays 12\u20131 pm for students who already hit 120 XP today</small></span></label>' +
    '<label class="modebox" style="margin:0;padding:8px 12px;"><input type="checkbox" id="goalArenaBox"' + (cls.goalArena ? " checked" : "") + '><span><b>\u2B50 120 XP battlers</b><small>Any weekday, any time: students who hit 120 XP today can battle each other</small></span></label>' +
    '<label class="modebox" style="margin:0;padding:8px 12px;"><input type="checkbox" id="lunchBonusBox"' + (cls.lunchBonus === false ? "" : " checked") + '><span><b>\u2600\uFE0F Lunch Hero bonus egg</b><small>+1 egg every day a student is Lunch Hero (lunch data at 120+ XP, or marked by hand with the \u2600\uFE0F button)</small></span></label></div>' +
    '<div class="row" style="margin-bottom:12px;"><div class="field"><label for="tradeOv">\u{1F504} Trading</label><select id="tradeOv">' + topt("auto", "On schedule") + topt("open", "Open now (all day)") + topt("closed", "Closed") + "</select></div>" +
    '<label class="modebox" style="margin:0;padding:8px 12px;"><input type="checkbox" id="lunchTradeBox"' + (cls.lunchTrade === false ? "" : " checked") + '><span><b>\u2600\uFE0F Lunch trading</b><small>Weekdays 12\u20131 pm for students who already hit 120 XP today</small></span></label>' +
    '<label class="modebox" style="margin:0;padding:8px 12px;"><input type="checkbox" id="goalTradeBox"' + (cls.goalTrade ? " checked" : "") + '><span><b>\u2B50 120 XP traders</b><small>Any weekday, any time: students who hit 120 XP today can trade with each other</small></span></label></div>' +
    '<p class="lede" style="font-size:12.5px;margin-bottom:10px;">Trading uses the same hours as the arena. Students have to tick \u201cI\u2019m ready to trade\u201d before anyone can send them an offer. Offers can always be declined or cancelled, but only accepted while trading is open.</p>' +
    '<p class="lede" style="font-size:12.5px;margin-bottom:10px;">Each day since that date: 120+ XP = 1 egg, plus 1 more for every extra 120 that day (under 120 = no egg). All XP also stays in each student\u2019s bank for levels. Arena schedule: ' + esc(ARENA_HOURS) + ".</p>";
  const rows = students.filter(x => x.companionId);
  if (!rows.length) return h + '<p class="lede">No students yet.</p></div>';
  h += '<div class="row" style="margin-bottom:10px;align-items:center;"><button class="btn" data-act="eggAll">' + (busy.eggAll ? "Yes \u2014 give all " + rows.length + " students a free egg" : "\u{1F95A} Free egg for everyone") + "</button>" +
    (busy.eggAll ? '<button class="btn ghost small" data-act="eggAllCancel">Cancel</button>' : '<span class="muted small">Free eggs use the normal odds (Common 70% \u00b7 Uncommon 20% \u00b7 Rare 8% \u00b7 Super Rare 2%).</span>') + "</div>";
  h += '<div class="scroll-x"><table class="tbl"><thead><tr><th>Student</th><th>Creatures</th><th>Lorebook</th><th>Eggs ready</th><th>XP bank</th><th>Legendary</th><th></th></tr></thead><tbody>';
  rows.forEach(x => {
    const fams = ownedFams(x), top = fams.map(f => formOf(f, (x.coll[f] || {}).lvl || 1)).sort((a, b) => ((x.coll[b.fam] || {}).lvl || 1) - ((x.coll[a.fam] || {}).lvl || 1))[0];
    h += "<tr><td><b>" + esc(x.name) + "</b></td><td>" + fams.length + (top ? ' <span class="muted">best: ' + esc(top.name) + " Lv " + ((x.coll[top.fam] || {}).lvl || 1) + "</span>" : fams.length ? "" : ' <span class="muted">no starter yet</span>') +
      (Object.values(x.coll || {}).some(e => e.sparkle) ? ' <span title="Sparkle creatures">\u2728\u00d7' + Object.values(x.coll || {}).filter(e => e.sparkle).length + "</span>" : "") +
      "</td><td>" + seenSet(x).size + " / " + CREATURES.length + "</td><td>" + pullsLeft(x, cls) + "</td><td>" + bankXP(x, cls).toLocaleString() + "</td><td>" + legendaryLeft(x) + " waiting" + (birthdayLeft(x) ? ' <span title="Birthday egg waiting">\u{1F382}</span>' : "") + '</td><td><div class="row" style="gap:6px;flex-wrap:nowrap;">' +
      '<button class="btn small" data-legend="' + x.id + '" style="background:#E9A91C;color:#3a2500;">\u{1F31F} Send legendary egg</button>' +
      '<button class="btn small" data-bonuspull="' + x.id + '">\u{1F95A} Send free egg</button>' +
      '<button class="btn small bday" data-bday="' + x.id + '" title="Sends a birthday egg that always hatches Wisholotl">\u{1F382} Birthday egg</button>' +
      '<button class="btn small ghost" data-pickle="' + x.id + '" title="For students who came to the real-life event: an egg that always hatches Cluckledill">\u{1F952} Cluckledill egg' + ((Number(x.pickleEggs) || 0) ? " (" + x.pickleEggs + " given)" : "") + "</button>" +
      (pickleLeft(x) ? '<button class="btn ghost small" data-unpickle="' + x.id + '" title="Take back a Cluckledill egg that hasn\u2019t been hatched">\u21A9</button>' : "") +
      ((Number(x.bonusPulls) || 0) > 0 && pullsLeft(x, cls) > 0 ? '<button class="btn ghost small" data-unbonus="' + x.id + '" title="Take back a free egg that hasn\u2019t been hatched">\u21A9 Take one back</button>' : "") + "</div></td></tr>";
  });
  return h + "</tbody></table></div></div>";
}

function viewRewards() {
  // Only today's finalized day shows, and it disappears once everyone is rewarded. Older days are hidden.
  const today = azToday(), log = cls.rewardLog || [];
  const i = log.findIndex(r => r.date === today && r.students.length && !r.students.every(x => (r.rewarded || []).includes(x.id)));
  if (i < 0) return "";
  const r = log[i], done = r.rewarded || [], left = r.students.filter(x => !done.includes(x.id)).length;
  let h = '<div class="card"><div class="card-head"><h2>\u2B50 Full health today</h2><span class="fact">' + left + " to reward</span></div>" +
    '<p class="lede" style="font-size:13px;margin-bottom:10px;">These companions were still at full health when you finalized today \u2014 give a small reward if you like. Tap <b>Reward all</b> (or tick each name) and this goes away.</p>' +
    '<div class="row" style="margin-bottom:8px;gap:6px;"><button class="btn small" data-rewardall="' + i + '">\u2705 Reward all</button><button class="btn ghost small" data-copyreward="' + i + '">Copy names</button></div>';
  h += '<div class="inv">' + r.students.slice().sort((a, b) => byAlpha(sOf(a.id) || a, sOf(b.id) || b)).map(x => {
    const on = done.includes(x.id), st = sOf(x.id), c = st && companionOf(st);
    return '<label style="display:inline-flex;align-items:center;gap:6px;background:var(--panel-2);border:1px solid var(--line);border-radius:10px;padding:5px 10px;cursor:pointer;' + (on ? "opacity:.55;" : "") + '">' +
      '<input type="checkbox" data-rewarded="' + i + ":" + x.id + '"' + (on ? " checked" : "") + ' style="width:18px;height:18px;">' +
      (c ? c.glyph + " " : "") + "<b>" + esc(x.name) + "</b>" + (on ? ' <small class="muted">rewarded \u2713</small>' : "") + "</label>";
  }).join("") + "</div>";
  return h + "</div>";
}

function viewLosses() {
  const range = busy.lossRange || "week";
  const today = new Date(), iso = x => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  let from = "0000-00-00", to = "9999-99-99";
  if (range === "week") { from = dateOfDay(0); to = dateOfDay(4); }
  if (range === "30") from = iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 30));
  if (range === "custom") { from = busy.lossFrom || "0000-00-00"; to = busy.lossTo || "9999-99-99"; }
  const rows = students.map(s => ({ s, list: (s.deaths || []).filter(x => x.date >= from && x.date <= to) }))
    .filter(r => r.list.length).sort((a, b) => byAlpha(a.s, b.s));
  const total = rows.reduce((n, r) => n + r.list.length, 0);
  const opt = (v, t) => '<option value="' + v + '"' + (range === v ? " selected" : "") + ">" + t + "</option>";
  let h = '<div class="card"><div class="card-head"><h2>\u{1F480} Companion losses</h2><span class="fact"><b>' + total + "</b> in this period</span></div>" +
    '<div class="row" style="margin-bottom:10px;"><div class="field"><label for="lossRange">Period</label><select id="lossRange">' +
    opt("week", "This week") + opt("30", "Last 30 days") + opt("all", "All time") + opt("custom", "Custom dates") + "</select></div>" +
    (range === "custom" ? '<div class="field"><label for="lossFrom">From</label><input id="lossFrom" type="date" value="' + esc(busy.lossFrom || "") + '"></div>' +
      '<div class="field"><label for="lossTo">To</label><input id="lossTo" type="date" value="' + esc(busy.lossTo || "") + '"></div>' : "") + "</div>";
  if (!rows.length) return h + '<p class="lede">No companions disappeared in this period. \u{1F389}</p><p class="lede" style="font-size:12.5px;margin-top:6px;">Losses are recorded when you finalize a day.</p></div>';
  h += '<div class="scroll-x"><table class="tbl"><thead><tr><th>Student</th><th>Times lost</th><th>Dates</th></tr></thead><tbody>';
  rows.forEach(r => {
    h += "<tr><td><b>" + esc(r.s.name) + "</b></td><td>" + r.list.length + '</td><td class="eff">' +
      r.list.map(x => new Date(x.date + "T12:00:00").toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })).join(", ") + "</td></tr>";
  });
  return h + '</tbody></table></div><p class="lede" style="font-size:12.5px;margin-top:8px;">Recorded when you finalize a day. A Phoenix Feather brings a companion back but the loss still counts here.</p></div>';
}

let shopMin = (() => { try { return localStorage.getItem("ck-shopmin") === "1"; } catch (e) { return false; } })();
function viewShop() {
  const rows = [];
  students.forEach(s => (s.purchases || []).forEach((p, idx) => rows.push({ s, p, idx })));
  rows.sort((a, b) => String(b.p.at).localeCompare(String(a.p.at)));
  const S = SEASON, anyItem = id => byId(S.store, id) || byId(SEASONS.haunt.store, id) || byId(SEASONS.gobble.store, id) || byId(SEASONS.jingle.store, id) || byId(SEASONS.frost.store, id) || byId(SEASONS.heart.store, id) || byId(SEASONS.lucky.store, id) || byId(SEASONS.spring.store, id);
  const minBtn = '<button class="btn ghost small" data-act="shopMin" style="margin-left:8px;">' + (shopMin ? "\u2795 Show" : "\u2796 Minimize") + "</button>";
  if (shopMin) return '<div class="card"><div class="card-head"><h2>' + S.coin + " " + S.shop + ' purchases</h2><span class="fact">' + rows.length + " total" + minBtn + "</span></div></div>";
  let h = '<div class="card"><div class="card-head"><h2>' + S.coin + " " + S.shop + ' purchases</h2><span class="fact">' + rows.length + " total" + minBtn + "</span></div>" +
    '<p class="lede" style="font-size:13px;margin-bottom:10px;">In the shop now: ' + S.store.map(it => storeArt(it, "gimg") + " " + esc(it.name) + " (" + it.cost + ")").join(" \u00b7 ") + "</p>";
  if (!rows.length) return h + '<p class="lede">No purchases yet.</p></div>';
  h += '<div class="scroll-x"><table class="tbl"><thead><tr><th>When</th><th>Student</th><th>Item</th><th>Cost</th><th></th></tr></thead><tbody>';
  const SHOP_SHOW = 5, list = busy.shopAll ? rows.slice(0, 60) : rows.slice(0, SHOP_SHOW);
  list.forEach(r => {
    const it = anyItem(r.p.id);
    const when = r.p.at ? new Date(r.p.at).toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" }) : "";
    h += "<tr><td>" + esc(when) + "</td><td>" + esc(r.s.name) + "</td><td>" + (it ? storeArt(it, "gimg") + " " + esc(it.name) : esc(r.p.id)) + "</td><td>" + (r.p.cost || 0) +
      '</td><td><button class="btn ghost small" data-refund="' + r.s.id + ":" + r.idx + '">Refund</button></td></tr>';
  });
  h += "</tbody></table></div>";
  if (rows.length > SHOP_SHOW) h += '<div class="row" style="margin-top:8px;"><button class="btn ghost small" data-act="shopAll">' + (busy.shopAll ? "Show fewer" : "Show all " + rows.length + " purchases") + "</button></div>";
  return h + "</div>";
}

// 🔑 roster errors, in words (shown inside the Google sign-in card)
const rosErr = (e, what) => e && e.code === "permission-denied"
  ? "Couldn\u2019t " + what + ": Firebase said no. Publish the new Firebase rules first (firestore.rules.txt \u2192 Firestore Database \u2192 Rules \u2192 Publish), then try again."
  : "Couldn\u2019t " + what + " \u2014 " + ((e && (e.code || e.message)) || "unknown error");
/* Minimizable cards (Nov 6): the card's header stays, with a ▸ Show / ▾ Minimize button; remembered on this computer.
   open = shown unless the teacher minimized it; otherwise minimized until she opens it. */
// 👀 View a student's page (Nov 9): one button per student at the top of the Students tab. Opens student.html?s=ID&preview=1 in a new tab (read-only, nothing is saved).
function viewAsCard() {
  const kids = students.slice().sort((a, b) => String(a.fullName || a.name).localeCompare(String(b.fullName || b.name)));
  return '<div class="card"><div class="card-head"><h2>\u{1F440} View a student\u2019s page</h2><span class="fact">read-only</span></div>' +
    '<p class="lede" style="margin-bottom:10px;font-size:14px;">Tap a name to open that student\u2019s page in a new tab, just as they see it. Nothing you tap there is saved, and the bar at the top lets you switch to another student.</p>' +
    '<div class="row" style="flex-wrap:wrap;gap:8px;">' + (kids.length ? kids.map(s => '<button class="btn ghost small" data-viewas="' + s.id + '">\u{1F440} ' + esc(s.name) + "</button>").join("") : '<span class="muted">No students yet.</span>') + "</div></div>";
}
function minCard(key, html, open) {
  if (!html) return "";
  let min; try { const v = localStorage.getItem("ck-min-" + key); min = v == null ? !open : v === "1"; } catch (e) { min = !open; }
  const i = html.indexOf('<div class="card-head">'); if (i < 0) return html;
  const j = html.indexOf("</div>", i); if (j < 0) return html;
  const btn = '<button class="btn ghost small mincardbtn" data-mincard="' + key + '">' + (min ? "▸ Show" : "▾ Minimize") + "</button>";
  return min ? html.slice(0, j) + btn + "</div></div>" : html.slice(0, j) + btn + html.slice(j);
}
function viewAssign() {
  if (!busy.assign) return "";
  const s = sOf(busy.assign); if (!s) return "";
  return '<div class="card"><div class="card-head"><h2>Companion for ' + esc(s.name) + '</h2></div><div class="row">' +
    '<div class="field" style="flex:1;min-width:260px;"><label for="assignComp">Companion</label><select id="assignComp"><option value="">— none (student chooses) —</option>' +
    ROSTER.map(c => '<option value="' + c.id + '"' + (s.companionId === c.id ? " selected" : "") + ">" + c.glyph + "  " + esc(c.name) + "</option>").join("") + "</select></div>" +
    '<div class="field" style="flex:1;min-width:180px;"><label for="assignName">Companion name</label><input id="assignName" type="text" maxlength="22" value="' + esc(s.petName || "") + '"></div>' +
    '<button class="btn" data-act="doAssign">Save</button><button class="btn ghost" data-act="cancelAssign">Cancel</button></div>' +
    '<p class="lede" style="margin-top:10px;font-size:13px;">Choosing “none” lets the student pick a new companion from their page.</p></div>';
}

function viewLinks() {
  return '<div class="card"><div class="card-head"><h2>Student link</h2></div>' +
    (cls.linksRequired ? '<p class="lede">\u{1F512} Personal links are required, so this shared link only shows \u201cOpen your personal link\u201d. Use the personal links below.</p>' : '<p class="lede">Send this one link to the whole class. Students tap their name, choose a companion, name it and pick their gear.</p>') +
    '<div class="row" style="margin-top:12px;"><input type="text" readonly value="' + esc(studentLink()) + '" style="flex:1;min-width:260px;font-family:var(--mono);font-size:13px;">' +
    '<button class="btn" data-copylink="">Copy link</button></div>' +
    '<p class="lede" style="margin-top:10px;font-size:13px;">Each student also has a personal link (Copy link in Full standings) that skips the name list.</p></div>';
}

function ghostSettings() {
  // 🎄 Dec 1: while the Grinch-a-Duck Showdown is on there is no class boss; each student fights their own
  if (gsOn(cls)) { const c = gsClass(cls, students, null);
    return '<div style="margin-top:16px;border-top:1px solid var(--line-2);padding-top:14px;"><h3>\u{1F384} Grinch-a-Duck Showdown is on</h3>' +
      '<p class="lede" style="font-size:13.5px;margin:4px 0 8px;">There\u2019s no class Grinch-a-Duck battle right now. Each student fights their <b>own</b> Grinch-a-Duck in the Jingle Jam tab. Class presents rescued: <b>' + c.total.toLocaleString() + " / " + c.goal.toLocaleString() + "</b> \u00b7 " + c.beat + " of " + c.n + " have beaten theirs." +
      " When the class reaches the goal, the Reindeer Antlers, Hot Cocoa and the Grinch-a-Duck sidekick unlock. Settings are on the Events tab (\u{1F384} Grinch-a-Duck Showdown). Turn the Showdown off to bring the class battle back.</p></div>"; }
  const b = bossState(cls, students), S = SEASON, g = S.key === "gobble", j = S.key === "jingle";
  return '<div style="margin-top:16px;border-top:1px solid var(--line-2);padding-top:14px;"><h3>' + S.bossIcon + " " + S.boss + "</h3>" +
    '<p class="lede" style="font-size:13.5px;margin:4px 0 10px;">Each day a student hits ' + goalXP(cls) + ' XP earns one attack. Right now: <b>' + b.left.toLocaleString() + " / " + b.max.toLocaleString() +
    "</b> health, " + b.hits + " attack" + (b.hits === 1 ? "" : "s") + " landed.</p>" +
    '<div class="row"><div class="field" style="width:150px;"><label for="gBossHP">' + S.boss + ' health</label><input id="gBossHP" type="number" min="10" max="100000" step="10" value="' + b.max + '"></div>' +
    '<div class="field" style="width:150px;"><label for="gBossDmg">Base attack damage</label><input id="gBossDmg" type="number" min="1" max="10000" step="1" value="' + b.dmg + '"></div>' +
    '<button class="btn ghost" data-act="saveBoss">Save</button>' +
    '<button class="btn ghost" data-act="newBoss">' + (busy.confirmBoss ? "Yes \u2014 summon a new one" : "Summon a new " + S.boss) + "</button></div>" +
    '<p class="lede" style="font-size:12.5px;margin-top:8px;">A new ' + S.boss + " starts at full health. Past attacks don\u2019t count against it.</p>" +
    '<p class="lede" style="font-size:13px;margin-top:8px;">' + (S.key === "spring"
      ? (springUnlocked(cls)
        ? "\u2705 <b>Unlocked for good:</b> the Bunny Ears (5-day streak), the Chocolate Bunny snack (3-day streak) and the Hoppalotl lunch sidekick."
        : "\u{1F512} Defeat the first Hoppalotl to unlock the <b>Bunny Ears</b> (5-day streak), the <b>Chocolate Bunny</b> snack (3-day streak) and the <b>Hoppalotl</b> lunch sidekick. They stay unlocked after the Egg Hunt.")
      : S.key === "lucky"
      ? (luckyUnlocked(cls)
        ? "\u2705 <b>Unlocked for good:</b> the Leprechaun Hat (5-day streak), the Lucky Charms snack (3-day streak) and the Lepre-quack lunch sidekick."
        : "\u{1F512} Defeat the first Lepre-quack to unlock the <b>Leprechaun Hat</b> (5-day streak), the <b>Lucky Charms</b> snack (3-day streak) and the <b>Lepre-quack</b> lunch sidekick. They stay unlocked after the Lucky Leprechaun Hunt.")
      : S.key === "heart"
      ? (heartUnlocked(cls)
        ? "\u2705 <b>Unlocked for good:</b> the Cupid Crown (5-day streak), the Chocolate Strawberry snack (3-day streak) and the Heartbreaker-otl lunch sidekick."
        : "\u{1F512} Defeat the first Heartbreaker-otl to unlock the <b>Cupid Crown</b> (5-day streak), the <b>Chocolate Strawberry</b> snack (3-day streak) and the <b>Heartbreaker-otl</b> lunch sidekick. They stay unlocked after Sweetheart Showdown.")
      : S.key === "frost"
      ? (yetiUnlocked(cls)
        ? "\u2705 <b>Unlocked for good:</b> the Cozy Earmuffs (5-day streak), the Snow Cone snack (3-day streak) and the Snowlotl lunch sidekick."
        : "\u{1F512} Defeat the first Abominable Snowlotl to unlock the <b>Cozy Earmuffs</b> (5-day streak), the <b>Snow Cone</b> snack (3-day streak) and the <b>Snowlotl</b> lunch sidekick. They stay unlocked after Frostbite Festival.")
      : j
      ? (grinchUnlocked(cls)
        ? "\u2705 <b>Unlocked for good:</b> the Reindeer Antlers (5-day streak), the Hot Cocoa snack (3-day streak) and the Grinch-a-Duck lunch sidekick."
        : "\u{1F512} Defeat the first Grinch-a-Duck to unlock the <b>Reindeer Antlers</b> (5-day streak), the <b>Hot Cocoa</b> snack (3-day streak) and the <b>Grinch-a-Duck</b> lunch sidekick. They stay unlocked after Jingle Jam.")
      : g
      ? (turkeyUnlocked(cls)
        ? "\u2705 <b>Unlocked for good:</b> the Pilgrim Hat (5-day streak), the Pumpkin Pie snack (3-day streak) and the Turducken lunch sidekick. \u{1F381} Don\u2019t forget the real prizes: an \u201cI Beat the Turducken\u201d sticker for every student and a Thanksgiving outfit for the class Duck!"
        : "\u{1F512} Defeat the first Turducken to unlock the <b>Pilgrim Hat</b> (5-day streak), the <b>Pumpkin Pie</b> snack (3-day streak) and the <b>Turducken</b> lunch sidekick. They stay unlocked after Gobble-Palooza. Real prizes too: an <b>\u201cI Beat the Turducken\u201d sticker</b> for every student and a <b>Thanksgiving outfit</b> for the class Duck.")
      : (ghostUnlocked(cls)
        ? "\u2705 <b>Unlocked for good:</b> the Witch Hat (5-day streak), the Witch\u2019s Brew snack (3-day streak) and the Ghost-olotl lunch sidekick."
        : "\u{1F512} Defeat the first Ghost-olotl to unlock the <b>Witch Hat</b> (5-day streak), the <b>Witch\u2019s Brew</b> snack (3-day streak) and the <b>Ghost-olotl</b> lunch sidekick. They stay unlocked after Haunt-O-Ween.")) + "</p></div>";
}

function viewModes() {
  const on = isHaunt(cls), gob = isGobble(cls), jin = isJingle(cls), fro = isFrost(cls), hrt = isHeart(cls), lky = isLucky(cls), spr = isSpring(cls);
  const md = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { month: "long", day: "numeric" });
  const now = azToday().slice(5, 7);   // only this month's mode (and any that is on) shows open; the rest fold away
  const modes = [
    { m: "10", on: on, h: () => '<label class="modebox" style="margin-top:12px;"><input type="checkbox" id="hauntBox"' + (on ? " checked" : "") + (busy.hauntAsk ? " disabled" : "") + '><span><b>\u{1F383} Haunt-O-Ween Mode</b>' +
    '<small>Adds candy baskets, the Candy Shop, the Trick or Treat Wheel, Ms. Ariana\u2019s bucket and the \u2694\uFE0F Battle Area with the Ghost-olotl. All the normal rules keep working. ' +
    "Turn it off and all of that is hidden from you and your students.</small></span></label>" +
    (busy.hauntAsk ? '<div class="banner warn" style="margin-top:12px;">Students still have candy from last time. Keep adding to it, or start everyone at 0?' +
      '<div class="row" style="margin-top:8px;"><button class="btn small" data-act="hauntKeep">Keep their candy</button><button class="btn small danger" data-act="hauntFresh">Start fresh at 0</button>' +
      '<button class="btn ghost small" data-act="hauntCancel">Cancel</button></div></div>' : "") +
    (on ? ghostSettings() : "") },
    { m: "11", on: gob, h: () => '<label class="modebox" style="margin-top:12px;"><input type="checkbox" id="gobbleBox"' + (gob ? " checked" : "") + '><span><b>\u{1F983} Gobble-Palooza</b>' +
    "<small>Corn cornucopias, the Gobble Shop, the Pie Wheel, Ms. Ariana\u2019s Cornucopia and the \u2694\uFE0F Battle Area with the Turducken. " +
    "It turns itself on the first time you open this console on or after " + new Date(GOBBLE_FROM + "T12:00:00").toLocaleDateString(undefined, { month: "long", day: "numeric" }) +
    " and off after " + new Date(GOBBLE_TO + "T12:00:00").toLocaleDateString(undefined, { month: "long", day: "numeric" }) + ". Turning it on turns Haunt-O-Ween off and starts everyone\u2019s corn at 0 " +
    "(spins, extra attacks and brews they already have carry over).</small></span></label>" +
    (gob ? ghostSettings() : "") },
    { m: "12", on: jin, h: () => '<label class="modebox" style="margin-top:12px;"><input type="checkbox" id="jingleBox"' + (jin ? " checked" : "") + '><span><b>\u{1F384} Jingle Jam</b>' +
    "<small>Presents under a mini tree, the Jingle Shop, the Present Wheel, the Grinch\u2019s Sack and " + (gsOn(cls) ? "the \u{1F384} Grinch-a-Duck Showdown (each student fights their own). " : "the \u2694\uFE0F Battle Area with the Grinch-a-Duck. ") +
    "It turns itself on the first time you open this console on or after " + md(JINGLE_FROM) + " and off after " + md(JINGLE_TO) +
    ". Turning it on turns the other modes off and starts everyone\u2019s presents at 0 (spins, extra attacks and cocoas/pies/brews they already have carry over).</small></span></label>" +
    (jin ? ghostSettings() : "") },
    { m: "01", on: fro, h: () => '<label class="modebox" style="margin-top:12px;"><input type="checkbox" id="frostBox"' + (fro ? " checked" : "") + '><span><b>\u2744\uFE0F Frostbite Festival</b>' +
    "<small>Snowflakes in a snow globe, the Snow Shop, the Blizzard Wheel, Frozen Doors and the \u2694\uFE0F Battle Area with the Abominable Snowlotl. " +
    "Each 120 XP day packs a snowball; every student who misses adds a snow block to the Snowlotl\u2019s wall. You turn it on and off yourself (it isn\u2019t automatic). " +
    "Turning it on turns the other modes off and starts everyone\u2019s snowflakes at 0.</small></span></label>" +
    (fro ? ghostSettings() : "") },
    { m: "02", on: hrt, h: () => '<label class="modebox" style="margin-top:12px;"><input type="checkbox" id="heartBox"' + (hrt ? " checked" : "") + '><span><b>\u{1F498} Sweetheart Showdown</b>' +
    "<small>Candy hearts in a candy jar, the Sweet Shop, the Sweetheart Spinner, Mailbox Doors, Ms. Ariana\u2019s Candy Jar and the \u2694\uFE0F Battle Area with the Heartbreaker-otl. " +
    "Every XP over 120 is a candy heart; every student who misses adds 50 hearts to your jar, which you can spend to heal the Heartbreaker-otl. You turn it on and off yourself (it isn\u2019t automatic). " +
    "Turning it on turns the other modes off and starts everyone\u2019s hearts at 0.</small></span></label>" +
    (hrt ? ghostSettings() : "") },
    { m: "03", on: lky, h: () => '<label class="modebox" style="margin-top:12px;"><input type="checkbox" id="luckyBox"' + (lky ? " checked" : "") + '><span><b>\u{1F340} Lucky Leprechaun Hunt</b>' +
    "<small>Gold coins in a pot of gold, the Lucky Shop, the Rainbow Wheel, Rainbow Doors, Ms. Ariana\u2019s Pot of Gold and the \u2694\uFE0F Battle Area with Lepre-quack. " +
    "Every XP over 120 is a gold coin; every student who misses adds 50 coins to your Pot of Gold, which you can spend to heal Lepre-quack. You turn it on and off yourself (it isn\u2019t automatic). " +
    "Turning it on turns the other modes off and starts everyone\u2019s coins at 0. Set up Leprechaun Trap teams in the Events tab.</small></span></label>" +
    (lky ? ghostSettings() : "") },
    { m: "04", on: spr, h: () => '<label class="modebox" style="margin-top:12px;"><input type="checkbox" id="springBox"' + (spr ? " checked" : "") + '><span><b>\u{1F95A} Hoppalotl\u2019s Egg Hunt</b>' +
    "<small>Painted eggs in an egg basket, the Bunny Shop, the Egg Hunt Wheel, Egg Nest Doors, Ms. Ariana\u2019s Egg Basket and the \u2694\uFE0F Battle Area with Hoppalotl. " +
    "Every XP over 120 is a painted egg; every student who misses adds 50 eggs to your basket. Spend them to heal Hoppalotl or to build her an Egg Shield (up to " + SHIELD_MAX.toLocaleString() + "). You turn it on and off yourself (it isn\u2019t automatic). " +
    "Turning it on turns the other modes off and starts everyone\u2019s painted eggs at 0. Set up Giant Egg teams in the Events tab.</small></span></label>" +
    (spr ? ghostSettings() : "") }
  ];
  const shown = modes.filter(x => x.on || x.m === now), rest = modes.filter(x => !shown.includes(x));
  return '<div class="card"><div class="card-head"><h2>\u2728 Special modes</h2><span class="fact">' + (on ? "<b>Haunt-O-Ween is on</b>" : gob ? "<b>Gobble-Palooza is on</b>" : jin ? "<b>Jingle Jam is on</b>" : fro ? "<b>Frostbite Festival is on</b>" : hrt ? "<b>Sweetheart Showdown is on</b>" : lky ? "<b>Lucky Leprechaun Hunt is on</b>" : spr ? "<b>Hoppalotl\u2019s Egg Hunt is on</b>" : "none on") + "</span></div>" +
    shown.map(x => x.h()).join("") + (eventMode(cls) ? resetCurHTML() : "") +
    (rest.length ? '<details class="othermodes" style="margin-top:14px;"><summary class="muted"><b>Other months\u2019 modes</b> (' + rest.length + ")</summary>" + rest.map(x => x.h()).join("") + "</details>" : "") + "</div>";
}
function viewClassSettings() {
  return '<div class="card"><div class="card-head"><h2>Class settings</h2></div><div class="row">' +
    '<div class="field" style="flex:1;min-width:180px;"><label for="gClass">Class name</label><input id="gClass" type="text" maxlength="48" value="' + esc(cls.className || "") + '"></div>' +
    '<div class="field" style="flex:1;min-width:150px;"><label for="gWeek">Week label</label><input id="gWeek" type="text" maxlength="32" value="' + esc(cls.weekLabel || "") + '"></div>' +
    '<div class="field" style="width:130px;"><label for="gGoal">Daily XP goal</label><input id="gGoal" type="number" min="10" max="2000" step="10" value="' + goalXP(cls) + '"></div>' +
    '<div class="field" style="width:150px;"><label for="gLunch">Lunch cutoff (AZ)</label><input id="gLunch" type="time" value="' + esc(lunchCutoff()) + '"></div>' +
    '<button class="btn ghost" data-act="saveClass">Save</button></div>' +
    '<p class="muted small" style="margin-top:6px;">Lunch data for today can only be used before the lunch cutoff, so students who reach ' + goalXP(cls) + " after lunch don\u2019t become Lunch Heroes.</p>" +
    '<div class="row" style="margin-top:18px;border-top:1px solid var(--line-2);padding-top:16px;"><button class="btn danger" data-act="newWeek">' +
    (busy.confirmNewWeek ? "Yes — clear the whole week" : "Start a new week") + '</button><span class="lede" style="font-size:13px;">' +
    (busy.confirmNewWeek ? "Clears every day, lunch mark, gear and cape for all " + students.length + " students." + (eventMode(cls) ? " " + SEASON.Cur + " carries over." : "") : "Students keep their companions and names.") + "</span></div></div>" +
    rosterCard();
}

/* ================= class roster ================= */
function rosterCard() {
  const draft = busy.rosterDraft != null ? busy.rosterDraft : students.map(s => s.fullName).join("\n");
  const names = draft.split("\n").map(x => x.trim()).filter(Boolean);
  const shown = displayNames(names.map((n, i) => ({ id: i, name: n })));
  return '<div class="card"><div class="card-head"><h2>\u{1F465} Class roster</h2><span class="fact">' + students.length + " student" + (students.length === 1 ? "" : "s") + "</span></div>" +
    '<p class="lede" style="margin-bottom:10px;">One student per line. A <b>first name</b> is enough; add a <b>last initial</b> (\u201cAva S\u201d) when two students share a first name. Uploads and the live feed still match the full names in your spreadsheets. ' +
    "Changing \u201cAva Smith\u201d to \u201cAva\u201d keeps her account: only the name changes. Everywhere a name is shown, only the first name is used, and the last initial is added when two students share a first name.</p>" +
    '<div class="field"><label for="rosterBox">One student per line (First, First L, or First Last)</label><textarea id="rosterBox" rows="10">' + esc(draft) + "</textarea></div>" +
    '<div class="row" style="margin-top:9px;align-items:center;"><button class="btn" data-act="saveRoster">Save roster</button>' +
    '<label class="btn ghost" style="cursor:pointer;">\u{1F4C4} Add names from a spreadsheet<input id="rosterFile" type="file" accept=".csv,.xlsx,.xls" hidden></label>' +
    '<span class="lede" style="font-size:13px;">Removing a name deletes that student\u2019s companion and progress.</span></div>' +
    (busy.rosterGone && busy.rosterGone.length ? '<div class="banner warn" style="margin-top:10px;">\u26A0\uFE0F These students aren\u2019t on your new list, so saving <b>deletes their companion and progress</b>: <b>' + busy.rosterGone.map(esc).join(", ") + "</b>." +
      '<div class="row" style="margin-top:8px;"><button class="btn small danger" data-act="saveRosterOk">Yes, delete them and save</button><button class="btn ghost small" data-act="saveRosterNo">Go back</button></div></div>' : "") +
    (names.length ? '<div class="rosterprev"><span class="muted small">Shown to students as:</span> ' + names.map((n, i) => '<span class="chip">' + esc(shown[i]) + "</span>").join("") + "</div>" : "") +
    "</div>";
}

/* ================= spreadsheet upload ================= */
const normKey = k => String(k || "").trim().toLowerCase().replace(/[\s_]+/g, " ");
const NAME_KEYS = ["name", "student", "student name", "full name", "learner"];
const XP_KEYS = ["completed", "xp", "total xp", "xp earned", "daily xp"];
const pickKey = (keys, wanted) => wanted.find(w => keys.includes(w)) || null;

function parseCSV(text) {
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
    else cur += ch;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  const clean = rows.filter(r => r.some(c => String(c).trim() !== ""));
  if (!clean.length) return [];
  const head = clean[0].map(normKey);
  return clean.slice(1).map(r => { const o = {}; head.forEach((k, i) => { o[k] = r[i] == null ? "" : r[i]; }); return o; });
}
async function readRows(file) {
  if (/\.csv$/i.test(file.name)) return parseCSV(await file.text());
  if (!window.XLSX) throw new Error("The spreadsheet reader didn’t load. Try saving the file as CSV.");
  const wb = XLSX.read(await file.arrayBuffer(), { type: "array" });
  for (const name of wb.SheetNames) {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: "" }).map(r => { const o = {}; Object.keys(r).forEach(k => { o[normKey(k)] = r[k]; }); return o; });
    if (rows.length) { const keys = Object.keys(rows[0]); if (pickKey(keys, NAME_KEYS) && pickKey(keys, XP_KEYS)) return rows; }
  }
  return [];
}
// Matches a spreadsheet name to the roster. Tries, in order: the exact full name; the same first and last name
// (middle names ignored, "Last, First" allowed); a roster "First L" initial; a first name that is unique on the roster.
const normName = x => firstLast(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 '\-]/g, "").replace(/\s+/g, " ").trim();
function matchClubStudent(name, k) { const pool = students.filter(s => clubPicks(s).includes(k)); return (pool.length && matchStudent(name, pool)) || matchStudent(name); }
function matchStudent(fileName, pool) {
  const f = normName(fileName), ft = f.split(" "), fFirst = ft[0], fLast = ft.length > 1 ? ft[ft.length - 1].replace(/\.$/, "") : "";
  if (!f) return null;
  { const al = (cls && cls.nameLinks || {})[f.replace(/[.#$\/\[\]]/g, "")]; if (al === "__gone") return null; if (al) { const st = students.find(x => x.id === al); if (st) return st; } }   // names you linked by hand (or hid: "__gone")
  const R = (pool || students).map(s => { const n = normName(s.fullName || s.name), t = n.split(" "); return { s, n, first: t[0], last: t.length > 1 ? t[t.length - 1] : "" }; });
  const tiers = [
    r => r.n === f,
    r => fLast && r.last && r.first === fFirst && r.last === fLast,
    r => fLast && r.last.length === 1 && r.first === fFirst && fLast[0] === r.last,
    r => fLast.length === 1 && r.last && r.first === fFirst && r.last[0] === fLast,   // sheet "Jamie R." = roster "Jamie Rodriguez"
    r => !r.last && r.first === fFirst && R.filter(x => x.first === fFirst).length === 1,
    r => fLast.length === 1 && r.first === fFirst && r.n.split(" ").slice(1).some(t => t[0] === fLast),   // "Lynzy R." = "Lynzy Rae Smith" or "Lynzy Smith-Ruiz"
    r => fLast.length === 1 && r.first === fFirst && R.filter(x => x.first === fFirst).length === 1,   // the only Lynzy on the roster
    r => !fLast && r.first === fFirst && R.filter(x => x.first === fFirst).length === 1,   // sheet just "Ava" = the only Ava (in that club, for club uploads)
  ];
  for (const test of tiers) { const m = R.filter(test); if (m.length === 1) return m[0].s; if (m.length > 1) return null; }
  return null;
}

// Pull student names out of any spreadsheet (a name column, or first name + last name columns) into the roster box.
async function addRosterFromFile(file) {
  let rows = [];
  try {
    if (/\.csv$/i.test(file.name)) rows = parseCSV(await file.text());
    else {
      if (!window.XLSX) throw new Error("The spreadsheet reader didn\u2019t load. Try saving the file as CSV.");
      const wb = XLSX.read(await file.arrayBuffer(), { type: "array" });
      for (const nm of wb.SheetNames) {
        const r = XLSX.utils.sheet_to_json(wb.Sheets[nm], { defval: "" }).map(x => { const o = {}; Object.keys(x).forEach(k => { o[normKey(k)] = x[k]; }); return o; });
        if (r.length) { rows = r; break; }
      }
    }
  } catch (e) { flash("Couldn\u2019t read that file \u2014 " + e.message); return; }
  if (!rows.length) { flash("That file looks empty."); return; }
  const keys = Object.keys(rows[0]), nk = pickKey(keys, NAME_KEYS), fk = pickKey(keys, ["first name", "first", "firstname", "given name"]), lk = pickKey(keys, ["last name", "last", "lastname", "surname", "family name"]);
  if (!nk && !fk) { flash("Couldn\u2019t find a name column (or first name and last name columns) in that file."); return; }
  let list = rows.map(r => ({ name: (fk ? (String(r[fk] || "").trim() + " " + (lk ? String(r[lk] || "").trim() : "")).trim() : String(r[nk] || "").trim()), guide: keys.includes("guide") ? String(r.guide || "").trim() : "" })).filter(x => x.name);
  // mixed-class files: keep only the guide most of your current students belong to
  if (keys.includes("guide") && students.length) {
    const tally = {}; list.forEach(x => { if (matchStudent(x.name)) tally[x.guide] = (tally[x.guide] || 0) + 1; });
    const top = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0]; if (top != null) list = list.filter(x => x.guide === top);
  }
  const box = document.getElementById("rosterBox"), cur = (box ? box.value : students.map(s => s.fullName).join("\n")).split("\n").map(x => x.trim()).filter(Boolean);
  const have = new Set(cur.map(normName)); let added = 0;
  list.forEach(x => { const k = normName(x.name); if (!have.has(k)) { have.add(k); cur.push(x.name); added++; } });
  busy.rosterDraft = cur.join("\n"); render();
  flash(added ? "Added " + added + " name" + (added === 1 ? "" : "s") + " to the roster box. Check them, then click Save roster." : "Everyone in that file is already on your roster.", true);
}

/* ---------- copy & paste ----------
   Paste straight from the XP page. For each student, the name is the line just before a "291 / 120" number,
   and only the number before the slash is used. Header text stuck to the first name ("Social StudiesJenesis") is removed. */
const PASTE_HEADERS = ["Social Studies", "Science", "Vocabulary", "Language", "Writing", "Reading", "FastMath", "Math", "Total", "Student"];
const SUB_ORDER = ["m", "f", "r", "w", "l", "v", "sc", "ss"];
const SUB_HEAD = { "math": "m", "fastmath": "f", "fast math": "f", "reading": "r", "writing": "w", "language": "l", "vocabulary": "v", "science": "sc", "social studies": "ss" };
export function parsePasted(text) {
  const lines = String(text || "").replace(/\r/g, "").split(/[\n\t]/).map(x => x.replace(/\u00a0/g, " ").replace(/[\u2195\u21C5\u2191\u2193\u25B2\u25BC\u2303\u2304]/g, "").trim());
  const out = [];
  const totals = []; lines.forEach((ln, i) => { if (/^(\d[\d,]*)\s*\/\s*\d/.test(ln)) totals.push(i); });
  // column order from the header row (Math, FastMath, Reading, ...), if it was copied too
  const head = []; for (let i = 0; i < (totals[0] || 0); i++) { const k = SUB_HEAD[lines[i].toLowerCase()]; if (k && !head.includes(k)) head.push(k); }
  const order = head.length >= 3 ? head : SUB_ORDER;
  lines.forEach((ln, i) => {
    const m = ln.match(/^(\d[\d,]*)\s*\/\s*\d/);          // "291 / 120101" -> 291
    if (!m) return;
    // subject numbers: the cells after the total, up to the next student's total ("—" = blank; notes like "6d ago" are skipped)
    const end = totals[totals.indexOf(i) + 1] ?? lines.length, vals = [];
    for (let k = i + 1; k < end && vals.length < order.length; k++) { const c = lines[k]; if (/^\d[\d,]*$/.test(c)) vals.push(Number(c.replace(/,/g, ""))); else if (/^[\u2014\u2013-]$/.test(c)) vals.push(0); }
    const sub = vals.length >= 3 ? Object.fromEntries(order.map((k, n) => [k, vals[n] || 0])) : null;
    let j = i - 1; while (j >= 0 && !/[A-Za-z]/.test(lines[j])) j--;   // the nearest line above with letters
    if (j < 0) return;
    let name = lines[j];
    PASTE_HEADERS.forEach(hd => { const k = name.lastIndexOf(hd); if (k >= 0 && /^[A-Z]/.test(name.slice(k + hd.length))) name = name.slice(k + hd.length); });
    name = name.replace(/\s+/g, " ").trim();
    if (name && !/^\d/.test(name)) out.push(Object.assign({ name, completed: Number(m[1].replace(/,/g, "")) }, sub ? { sub } : {}));
  });
  return out;
}
// Before noon on a school day, end-of-day data is almost always the day before's, so the paste box starts on the
// previous school day (Friday on a Monday). Ms. Ariana can still tap any day. Lunch data stays on today unless she picks.
function morningPasteDay() {
  const wd = new Date().getDay(); if (wd === 0 || wd === 6 || azNow().h >= 12) return null;
  return wd === 1 ? -3 : todayIndex() - 1;
}
function pasteBox() {
  if (!busy.paste) return "";
  const rows = parsePasted(busy.pasteText || ""), matched = rows.filter(r => matchStudent(r.name));
  // Which day this data is for. Picked here on purpose: a new day's console opens on today, and yesterday's file pasted
  // onto today would be overwritten by today's real numbers later (and yesterday's eggs would never count).
  const mpd = morningPasteDay(), pd = busy.pasteDay != null ? busy.pasteDay : mpd != null ? mpd : day, ti = todayIndex(), wd = new Date().getDay(), monday = wd === 1;
  // Weekend buttons are always there: on the weekend = this Sat/Sun; Mon-Fri = last weekend (+ last Friday on Monday)
  const wkend = wd === 0 || wd === 6, extra = monday ? [-3, -2, -1] : wkend ? [5, 6] : [-2, -1];
  const prev = monday ? -3 : ti - 1, nm = i => PASTE_NAME[i] || DAYS[i];
  const kids = students.filter(x => x.companionId), noDay = i => kids.filter(x => !((x.xpHist || {})[pasteDate(i)] || {}).hasOwnProperty("d")).length;
  const warnPrev = wd >= 1 && wd <= 5 && pd === ti && kids.length && noDay(prev) > kids.length / 2;
  return '<div class="pastebox"><div class="row" style="justify-content:space-between;align-items:center;"><b>\u{1F4CB} Paste XP</b><button class="btn ghost small" data-act="pasteClose">Close</button></div>' +
    '<div class="row" style="gap:6px;align-items:center;margin:6px 0;"><span class="small"><b>This data is for:</b></span>' +
    (!wkend ? extra.map(i => '<button class="btn small' + (pd === i ? "" : " ghost") + '" data-pday="' + i + '">' + PASTE_CHIP[i] + "</button>").join("") : "") +
    DAYS.map((n, i) => '<button class="btn small' + (i === pd ? "" : " ghost") + '" data-pday="' + i + '">' + n + (i === ti && wd >= 1 && wd <= 5 ? " (today)" : "") + "</button>").join("") +
    (wkend ? extra.map(i => '<button class="btn small' + (pd === i ? "" : " ghost") + '" data-pday="' + i + '">' + PASTE_CHIP[i] + "</button>").join("") : "") + "</div>" +
    (busy.pasteDay == null && mpd != null ? '<p class="small" style="margin:-2px 0 6px;color:var(--accent);"><b>\u{1F305} It\u2019s morning, so end-of-day data goes on ' + (PASTE_NAME[mpd] || DAYS[mpd]) + ".</b> Tap a different day if this file is for another day.</p>" : "") +
    (extra.length ? '<p class="muted small" style="margin:-2px 0 6px;">\u{1F4C5} Weekend work counts toward the week it finished (Treasure Vault), and for eggs and creature XP.</p>' : "") +
    (warnPrev ? '<div class="banner warn" style="margin:6px 0;">\u26A0\uFE0F <b>' + cap(nm(prev)) + " doesn\u2019t have end-of-day XP yet.</b> If this file is " + nm(prev) + "\u2019s data, pick <b>" + (PASTE_CHIP[prev] || DAYS[prev]) +
      '</b> above \u2014 saving it on today would get replaced by today\u2019s numbers later, and ' + nm(prev) + "\u2019s eggs wouldn\u2019t count.</div>" : "") +
    '<p class="muted small" style="margin:4px 0 8px;">Select the whole table on the XP page, copy it, and paste it here. Only the first number before the slash (like <b>291</b> in \u201c291 / 120\u201d) is used for each student.</p>' +
    '<textarea id="pasteBox" rows="8" placeholder="Paste here\u2026">' + esc(busy.pasteText || "") + "</textarea>" +
    (rows.length ? '<div class="pasteprev"><span class="muted small">Found ' + rows.length + " student" + (rows.length === 1 ? "" : "s") + " \u00b7 " + matched.length + " on your roster:</span> " +
      rows.map(r => '<span class="chip' + (matchStudent(r.name) ? "" : " off") + '">' + esc(r.name) + " <b>" + r.completed + "</b></span>").join("") + "</div>"
      : busy.pasteText ? '<p class="small" style="color:var(--bad);margin-top:6px;">Couldn\u2019t find any \u201cnumber / 120\u201d totals in that text.</p>' : "") +
    '<div class="row" style="margin-top:10px;"><button class="btn" style="background:#E8873A;color:#fff;" data-act="pasteMorning"' + (rows.length ? "" : " disabled") + ' title="Before ' + MQ_CUTOFF + ' am \u2014 opens the Morning Quest Board">\u{1F305} Use as morning data</button>' +
    '<button class="btn" style="background:var(--warn);color:#fff;" data-act="pasteLunch"' + (rows.length ? "" : " disabled") + ">\u2600\uFE0F Use as lunch data</button>" +
    '<button class="btn" data-act="pasteDay"' + (rows.length ? "" : " disabled") + ">Use as end-of-day data</button></div></div>";
}

// Names from Timeback that left the class (Nov 7): saved in nameLinks as "__gone", so "Who is this?" stops asking about them
const linkKey = n => normName(n).replace(/[.#$\/\[\]]/g, "");
const isGoneName = n => ((cls && cls.nameLinks) || {})[linkKey(n)] === "__gone";
const goneNames = () => Object.entries((cls && cls.nameLinks) || {}).filter(([, v]) => v === "__gone").map(([k]) => k);
// Lunch cutoff: lunch data for TODAY is only accepted before this time (Arizona). Default 12:00 (was 12:30 until Nov 7).
function lunchCutoff() { return (cls && cls.lunchCutoff) || "12:00"; }
function pastLunchCutoff(d) {
  if (dateOfDay(d) !== azToday()) return false;          // an earlier day's lunch file is fine (catching up)
  const t = azNow(), [h, m] = lunchCutoff().split(":").map(Number);
  return t.h * 60 + t.m >= h * 60 + (m || 0);
}
const fmtCut = () => { const [h, m] = lunchCutoff().split(":").map(Number); return ((h % 12) || 12) + ":" + String(m || 0).padStart(2, "0") + (h >= 12 ? " pm" : " am"); };
// Everything uploaded or pasted goes through here: late lunch data is stopped so it can't create Lunch Heroes.
async function sendUpload(up) {
  if (up.kind === "lunch" && pastLunchCutoff(up.day)) { busy.lunchLate = up; render(); scrollTo({ top: 0 }); return; }
  busy.lunchLate = null;
  await applyUpload(up);
}
function lunchLateBox() {
  const up = busy.lunchLate; if (!up) return "";
  return '<div class="banner warn" style="margin-bottom:12px;"><b>\u23F0 It\u2019s after the lunch cutoff (' + esc(fmtCut()) + ").</b> Today\u2019s lunch data has to come from before lunch, or students who hit " + goalXP(cls) +
    " later in the day would become Lunch Heroes. This data wasn\u2019t saved." +
    '<div class="row" style="margin-top:8px;"><button class="btn small" data-act="lateAsDay">Use it as end-of-day data instead</button>' +
    '<button class="btn ghost small" data-act="lateCancel">Cancel</button></div></div>';
}

// The date a pasted/uploaded file is saved on. Day -1 = last Friday (for pasting Friday's data on Monday).
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
// d = 0-4 Mon-Fri of this week, 5/6 = its Saturday/Sunday (pasting on the weekend), -3/-2/-1 = last Fri/Sat/Sun (pasting on Monday)
function pasteDate(d) { return dateOfDay(d); }
const PASTE_NAME = { "-3": "last Friday", "-2": "last Saturday", "-1": "last Sunday", 5: "Saturday", 6: "Sunday" };
const PASTE_CHIP = { "-3": "Last Fri", "-2": "Last Sat", "-1": "Last Sun", 5: "Sat", 6: "Sun" };
async function applyUpload(up) {
  const goal = goalXP(cls), d = up.day;
  const best = {}, subs = {}; let unmatched = [];
  const subOf = r => { if (r.sub) return r.sub; const o = {}; let any = false;   // spreadsheet columns named Math, Reading, ...
    Object.keys(r).forEach(k => { const c = SUB_HEAD[String(k).toLowerCase()]; if (c) { o[c] = Number(String(r[k]).replace(/[^0-9.]/g, "")) || 0; any = true; } }); return any ? o : null; };
  up.rows.forEach(r => {
    const nm = String(r[up.nameKey] || "").trim(); if (!nm) return;
    const xp = Number(String(r[up.xpKey]).replace(/[^0-9.\-]/g, "")) || 0;
    const st = matchStudent(nm);
    if (st) { if (!best[st.id] || xp > best[st.id]) { best[st.id] = xp; const sb = subOf(r); if (sb) subs[st.id] = sb; } }
    else unmatched.push({ name: nm, guide: up.guideKey ? String(r[up.guideKey] || "").trim() : "" });
  });
  if (up.guideKey && unmatched.length) {   // mixed-class files: only offer this class's guide
    const tally = {};
    up.rows.forEach(r => { const nm = String(r[up.nameKey] || "").trim(); if (nm && matchStudent(nm)) { const g = String(r[up.guideKey] || "").trim(); tally[g] = (tally[g] || 0) + 1; } });
    const topG = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0];
    if (topG) unmatched = unmatched.filter(u => u.guide === topG);
  }
  const seenN = {}; unmatched = unmatched.filter(u => { const k = u.name.toLowerCase(); if (seenN[k]) return false; seenN[k] = 1; return true; });

  const batch = writeBatch(db); let hit = 0, matched = 0, autoN = 0, weekN = 0, vaultN = 0; const missing = [];
  // A re-upload fully replaces the earlier file of the same kind (lunch or end-of-day) for that day:
  // anyone not in the new file has that day's number cleared. The other kind is left alone.
  // Exception: a student who isn't in the new file keeps the number they already had, so a short or partial
  // file can never take away eggs that day already earned.
  const date = pasteDate(d), key = up.kind === "lunch" ? "l" : "d", lastWk = d < 0 || d > 4;   // weekend / last week: history only
  let wrote = 0;
  const FIELDS = ["xp", "lunchXp", "early", "status", "xpHist", "doors", "weekDoor", "vault", "xpDrop"];
  students.forEach(s => {
    const has = s.id in best, xp = has ? best[s.id] : null, ok = has && xp >= goal;
    if (up.auto && !has) return;   // live data: a student who isn't in the sheet is left exactly as they are
    const before = up.auto ? Object.fromEntries(FIELDS.map(k => [k, JSON.stringify(s[k] == null ? null : s[k])])) : null;
    if (has) { matched++; if (ok) hit++; } else missing.push(s.name);
    const status = arr5(s.status, ""), early = arr5(s.early, false);
    // ⭐ a "full day" keeps the uploads' real numbers in .real: merge into those, then put the floor back on (below)
    const wasFull = !!(hist0 => hist0 && hist0.full)((s.xpHist || {})[date]), wasFix = (((s.xpHist || {})[date]) || {}).fix || null, wasSw = (((s.xpHist || {})[date]) || {}).sw || null;
    const hist = Object.assign({}, s.xpHist || {}), day = Object.assign({}, realDay2(hist[date] || {})), dayWas = hist[date] ? JSON.parse(JSON.stringify(realDay2(hist[date]))) : null;
    const keep = !!(dayWas && dayWas.keep);   // 🔄 Dec 15: a day whose XP was put back only ever goes UP from the feed
    if (has) day[key] = keep ? Math.max(Number(day[key]) || 0, xp) : xp;
    // ⚠️ Nov 16 (Ms. Ariana): live data from Timeback can LOWER subject numbers too (XP taken away), but ONLY when the day's
    // total went down too. The feeder doesn't always split subjects the same way as a pasted file (Writing / Vocabulary can
    // read 0 while the total is the same), so a subject alone dropping is not XP taken away. A pasted file only raises them.
    const totWas = dayWas ? Math.max(Number(dayWas.d) || 0, Number(dayWas.l) || 0) : 0, totDown = up.auto && has && dayWas && !keep && totWas - xp >= 3;
    if (subs[s.id]) { const old = day.sub || {}, nw = {}; Object.keys(Object.assign({}, old, subs[s.id])).forEach(k => { const n = subs[s.id][k];
      nw[k] = totDown && n != null ? Number(n) || 0 : Math.max(Number(old[k]) || 0, Number(n) || 0); }); day.sub = nw; }
    const drop = totDown ? noteDrop(s, date, dayWas, day) : null;
    if (up.kind === "lunch" && !up.auto) delete day.lh;   // a lunch upload replaces any hand-marked Lunch Hero for that day (live data never does)
    if (wasFull || wasFix || wasSw) { const real = {}; if (day.d != null) real.d = day.d; if (day.sub) real.sub = Object.assign({}, day.sub); day.real = real;
      if (wasFull) { day.full = true; fullFloor(day, s, cls, goal); delete day.e; }
      if (wasSw) { day.sw = Object.assign({}, wasSw); swFloor(day, s, day.sw); }
      if (wasFix) { day.fix = wasFix.slice(); fixFloor(day, s, day.fix); } }
    if (Object.keys(day).length) hist[date] = day; else delete hist[date];
    let data;
    if (lastWk) data = { xpHist: hist };   // last week's numbers only go into the history (eggs + doors); this week's boxes stay as they are
    else if (up.kind === "lunch") {
      const lunchXp = arr5(s.lunchXp, null); lunchXp[d] = xp; early[d] = ok;
      if (status[d] !== "e" && arr5(s.xp, null)[d] == null) status[d] = ok ? "c" : "";
      if (wasFull) status[d] = "c";
      data = { lunchXp, early, status, xpHist: hist };
    } else {
      const xps = arr5(s.xp, null); xps[d] = xp;
      if (status[d] !== "e") status[d] = has ? (ok ? "c" : "") : (early[d] ? "c" : "");
      if (wasFull) { xps[d] = Math.max(Number(xps[d]) || 0, goal); status[d] = "c"; }
      data = { xp: xps, status, xpHist: hist };
    }
    // Daily Doors: approve every door the subject numbers show as done
    if (subs[s.id] && doorsLive(cls)) { const a = autoDoors(s, cls, date, day.sub, Math.max(Number(day.d) || 0, Number(day.l) || 0)); if (a) { data.doors = a.doors; autoN += a.n; } }
    if (drop) data.xpDrop = drop;
    Object.assign(s, data);
    // Weekly Door + Treasure Vault: unlock them once the week's XP (weekend included) reaches the goal.
    // Weekend work pasted on Monday belongs to the week it finished, so that (older) week's door can unlock late.
    const wk = mondayOf(date), cur = wk === weekKey(cls), tot = cur ? weekTotal(s, cls) : histWeekTotal(s, wk);
    if (s.companionId && tot >= (cur ? wkGoalOf(s, cls) : Math.round(WEEK_DOOR_XP * wkShare(s, cls))) && subReq(s, cls, wk).ok && !(s.weekDoor || {})[wk]) { s.weekDoor = Object.assign({}, s.weekDoor || {}, { [wk]: "ready" }); data.weekDoor = s.weekDoor; weekN++; }
    if (s.companionId && vaultMet(s, cls, wk) && !(s.vault || {})[wk]) { s.vault = Object.assign({}, s.vault || {}, { [wk]: "ready" }); data.vault = s.vault; vaultN++; }
    if (before && Object.keys(data).every(k => JSON.stringify(data[k] == null ? null : data[k]) === before[k])) return;   // nothing new: no write
    batch.update(studentRef(s.id), data); wrote++;
  });
  if (up.kind === "day" && !lastWk && !up.noRecord) { const rec = recordedDays(cls); if (!rec[d]) { rec[d] = true; batch.update(classRef, { recorded: rec }); wrote++; } }
  // Team events (Potions, Feast Table): every team that now has the whole recipe/menu is done for the day
  const pots = Object.keys(subs).length ? EVENT_LIST.map(E => ({ E, r: brewRewards(E, cls, students, date) })).filter(x => x.r) : [];
  pots.forEach(({ r }) => { r.updates.forEach(u => batch.update(studentRef(u.st.id), u.data)); if (r.classData) batch.update(classRef, r.classData); });
  if (up.auto) { const um = unmatched.map(u => u.name).filter(n => !isGoneName(n)), was = JSON.stringify(busy.liveUnmatched || []); busy.liveUnmatched = um; if (JSON.stringify(um) !== was) liveRender(); }
  if (up.auto && !wrote && !pots.length) return 0;
  try { await batch.commit(); } catch (e) { flash("Upload didn’t save — " + (e.code || e.message)); return 0; }
  { const fill = surpriseBaseFill(students, cls); if (fill) try { await updateDoc(classRef, fill); } catch (e) {} }   // Snack Drop / Secret Target starting points
  if (!up.auto) busy.upReport = { kind: up.kind, day: d, file: up.file, matched, hit, missing, unmatched, autoN };
  const weekMsg = (weekN ? " \u{1F6AA} " + weekN + " student" + (weekN === 1 ? "" : "s") + " reached 600 XP this week!" : "") + (vaultN ? " \u{1F48E} " + vaultN + " student" + (vaultN === 1 ? "" : "s") + " unlocked the TREASURE VAULT!" : "");
  const potMsg = pots.filter(x => x.r.newTeams.length).map(x => " " + x.E.icon + " " + x.E.done + " " + x.r.newTeams.map(t => t.name).join(", ")).join("") + weekMsg;
  if (autoN || potMsg) flash((autoN ? "\u{1F6AA} Auto-approved " + autoN + " door" + (autoN === 1 ? "" : "s") + " from the subject XP." : "") + potMsg);
  render();
  return wrote;
}

/* ================= 📡 Live XP from Timeback =================
   The Class XP sheet (filled by the Timeback feeder) has a small Apps Script (CompanionKeep.gs) that copies the last
   week of rows into classes/{CLASS_ID}/live/xp every 5 minutes, only when a number changed. While this console is open,
   those numbers are saved for you, writing only the students whose numbers changed:
     school day, before 8:15 AZ   -> morning XP (Morning Quest Board)
     before the lunch cutoff      -> lunch numbers (Lunch Heroes, sidekicks)
     after the lunch cutoff       -> end-of-day numbers; the day counts toward health from LIVE_COUNT_AT
     earlier days this week (and last Fri-Sun) -> end-of-day numbers, so a day the console was closed for still fills in
   Finalized days are never touched. Upload and paste still work as a backup. Pause: cls.liveOff. */
// A change in the Vault Rewards table: kept as a draft until Save. Matching what's saved = no draft (no "unsaved" warning).
function rgDraftSet(id, f, v) {
  busy.rgDraft = busy.rgDraft || {};
  const x = students.find(y => y.id === id), g = x ? rewardFor(x, cls) : null, saved = { name: g ? g.name || "" : "", sub: g ? g.sub : "", xp: g ? String(g.xp) : "", link: g ? g.link || "" : (x && x.reward && x.reward.link) || "" };
  const d = Object.assign({}, busy.rgDraft[id] || {}, { [f]: v });
  if (Object.keys(d).every(k => String(d[k]) === String(saved[k]))) delete busy.rgDraft[id]; else busy.rgDraft[id] = d;
  const w = document.getElementById("rgUnsaved"); if (w) w.style.display = Object.keys(busy.rgDraft).length ? "" : "none";
}
let npic = null, npics = {}, newsEditing = null;
let wpics = {}, wkReady = false;   // 📅 Nov 30: the week’s warm-up pictures (teacher-only) · Dec 11: wkReady = all of them have loaded
// 📣 Nov 9: the announcement list (the old single announcement becomes the first item on the first save)
async function newsListSave(fn, msg) {
  const l = JSON.parse(JSON.stringify(allNews(cls))); if (fn(l) === false) return;
  const up = { newsList: l }; if (cls.news && cls.news.on) up["news.on"] = false;
  try { await updateDoc(classRef, up); cls.newsList = l; if (up["news.on"] === false) cls.news = Object.assign({}, cls.news, { on: false }); if (msg) flash(msg, true); render(); }
  catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
}
let live = null, liveBusy = false, liveSaved = null, rpics = {}, rgHidden = 0;
const LIVE_COUNT_AT = "15:00", LIVE_MORNING_END = "08:15";
const hm = x => { const [h, m] = String(x).split(":").map(Number); return h * 60 + (m || 0); };
function liveData() { if (!live || !live.json) return null; try { return JSON.parse(live.json); } catch (e) { return null; } }
// 📡 Dec 2: no new numbers from the CK Feeder for 40+ min during the school day (and live XP isn't paused)
function feedStale() {
  if (!live || (cls && cls.liveOff)) return false;
  const at = liveAt(), mins = at ? Math.round((Date.now() - at) / 60000) : null, t = azNow(), now = t.h * 60 + t.m, wd = new Date().getDay();
  return wd >= 1 && wd <= 5 && now >= hm("07:00") && now < hm("15:30") && mins != null && mins > 40 ? mins : false;
}
// ⚠️ a small warning in the corner of the projector (and the console) so Ms. Ariana can go fix the feeder tab
function feedWarn() {
  let el = document.getElementById("feedwarn");
  const m = feedStale();
  if (!m) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement("div"); el.id = "feedwarn"; document.body.appendChild(el); }
  const h = "\u{1F4E1} <b>The CK Feeder stopped</b> \u00B7 no new XP for " + (m < 90 ? m + " min" : Math.round(m / 60) + " hr") + "<small>Go to the feeder tab: if it asks \u201CLeave site?\u201D click Cancel, or click CK Feeder again.</small>";
  if (el.innerHTML !== h) el.innerHTML = h;
}
setInterval(() => { try { feedWarn(); } catch (e) {} }, 60000);
function liveAt() { const a = live && live.at; return a ? (a.toDate ? a.toDate() : new Date(a)) : null; }
// Rows for one date: [name, total, goal, ...subjects] with the sheet's header row in P.h ("Student", "Total XP", "Goal", "Math", ...)
function liveRows(P, date) {
  const head = (P.h || []).map(x => String(x).trim().toLowerCase());
  return (P.days[date] || []).map(r => {
    const sub = {}; let any = false;
    head.forEach((k, i) => { const c = SUB_HEAD[k] || SUB_HEAD[k.replace(/ xp$/, "")]; if (c && i > 2) { sub[c] = Number(r[i]) || 0; any = true; } });
    return Object.assign({ name: String(r[0] || "").trim(), completed: Number(r[1]) || 0 }, any ? { sub } : {});
  }).filter(r => r.name);
}
// 🩹 Nov 16 repair: the first version lowered subject numbers even when the day's total was the same (the feeder reads
// Writing / Vocabulary differently from a pasted file). Put those subject numbers back and clear the false "XP went down" notes.
let dropFixed = false;
async function fixFalseDrops() {
  if (dropFixed || !studentsLoaded) return; dropFixed = true;
  const batch = writeBatch(db); let k = 0;
  students.forEach(st => Object.entries(st.xpDrop || {}).forEach(([date, o]) => {
    const h = ((st.xpHist || {})[date]) || {}, now = Math.max(Number(h.d) || 0, Number(h.l) || 0);
    if ((Number(o.d) || 0) - now >= 3) return;   // a real drop: leave it for the card
    const sub = Object.assign({}, h.sub || {}); Object.entries(o.sub || {}).forEach(([kk, v]) => { sub[kk] = Math.max(Number(sub[kk]) || 0, Number(v) || 0); });
    batch.update(studentRef(st.id), { ["xpHist." + date + ".sub"]: sub, ["xpDrop." + date]: deleteField() }); k++;
    st.xpHist = Object.assign({}, st.xpHist); st.xpHist[date] = Object.assign({}, h, { sub }); st.xpDrop = Object.assign({}, st.xpDrop); delete st.xpDrop[date];
  }));
  if (k) { try { await batch.commit(); flash("\u{1F9E9} Fixed " + k + " day" + (k === 1 ? "" : "s") + " where subject XP was lowered by mistake (the totals were the same).", true); } catch (e) { dropFixed = false; } }
  await fixFromBackup();
}
// 🩹 Nov 16: notes that were Ignored lost their "before" numbers, so the subject XP comes back from the daily backups
// (the console saves a copy of every student once a day). Runs ONCE (cls.subFix). For the last 14 days, each subject goes
// back up to the highest number in the 2 newest backups; it never lowers anything, and skips a day whose TOTAL really went down.
async function fixFromBackup() {
  if (!cls || cls.subFix === "n16" || !(cls.snapStamps || []).length) return;
  const stamps = (cls.snapStamps || []).filter(x => /^\d{4}-\d\d-\d\d$/.test(x)).sort().slice(-2), since = addDays(azToday(), -14);
  const best = {};   // sid -> date -> { tot, sub }
  try {
    for (const stp of stamps) (await snapsAt(stp)).forEach(sn => { let o; try { o = JSON.parse(sn.json); } catch (e) { return; }
      Object.entries((o && o.xpHist) || {}).forEach(([date, h]) => { if (date < since) return; const b = (best[sn.sid] = best[sn.sid] || {})[date] = (best[sn.sid] || {})[date] || { tot: 0, sub: {} };
        b.tot = Math.max(b.tot, Number(h.d) || 0, Number(h.l) || 0); Object.entries(h.sub || {}).forEach(([k, v]) => { b.sub[k] = Math.max(Number(b.sub[k]) || 0, Number(v) || 0); }); }); });
  } catch (e) { return; }
  const batch = writeBatch(db); let k = 0, who = 0;
  students.forEach(st => { let any = false;
    Object.entries(best[st.id] || {}).forEach(([date, b]) => {
      const h = ((st.xpHist || {})[date]) || {}, now = Math.max(Number(h.d) || 0, Number(h.l) || 0); if (!h.sub) return;
      if (b.tot - now >= 3) return;   // the total really went down: leave it (that's the "XP went down" card)
      const sub = Object.assign({}, h.sub); let ch = false;
      Object.entries(b.sub).forEach(([kk, v]) => { if (v > (Number(sub[kk]) || 0)) { sub[kk] = v; ch = true; } });
      if (!ch) return;
      batch.update(studentRef(st.id), { ["xpHist." + date + ".sub"]: sub }); k++; any = true;
      st.xpHist = Object.assign({}, st.xpHist); st.xpHist[date] = Object.assign({}, h, { sub }); });
    if (any) who++; });
  batch.update(classRef, { subFix: "n16" });
  try { await batch.commit(); cls.subFix = "n16"; if (k) flash("\u{1F9E9} Put back subject XP from the backup for " + who + " student" + (who === 1 ? "" : "s") + " (" + k + " days).", true); } catch (e) {}
}
// 🩹 Dec 10: after late XP lands on a finalized day, a student who now made that day keeps their pet (the day's "died" mark comes off).
async function lateFinalFix(d, list) {
  const date = dateOfDay(d), died = arr5(cls.finalDied, null).map(x => Array.isArray(x) ? x : String(x || "").split(",").filter(Boolean)), batch = writeBatch(db); let k = 0;
  list.forEach(st => { if (arr5(st.status, "")[d] !== "c") return;
    const D = (st.deaths || []).filter(x => !(x && x.date === date && x.day === d)); if (D.length !== (st.deaths || []).length) { batch.update(studentRef(st.id), { deaths: D }); st.deaths = D; k++; }
    if (died[d].includes(st.id)) { died[d] = died[d].filter(x => x !== st.id); k++; } });
  if (!k) return; batch.update(classRef, { finalDied: died.map(x => x.join(",")) });
  try { await batch.commit(); flash("\u{1F4E1} Late XP from the feeder came in for " + DAYS[d] + ": updated.", true); } catch (e) { console.error(e); }
}
// 🔄 Dec 15 (Ms. Ariana): "re-pull yesterday and today": those dates take the live feed's numbers again, even on a finalized day
let livePullForce = null;
async function autoLive() {
  await fixFalseDrops();
  if (liveBusy || !live || !cls || !clsLoaded || !studentsLoaded || cls.liveOff || mode !== "guide" && mode !== "class") return;
  const P = liveData(); if (!P || !P.days) return;
  liveBusy = true;
  try {
    const t = azNow(), now = t.h * 60 + t.m, wd = new Date().getDay(), school = wd >= 1 && wd <= 5, today = azToday();
    const fin = arr5(cls.finalized, false), idx = {};
    for (let d = -3; d <= 6; d++) idx[dateOfDay(d)] = d;
    let n = 0;
    for (const date of Object.keys(P.days).sort()) {
      const d = idx[date]; if (d == null || date > today) continue;
      let rows = liveRows(P, date); if (!rows.length) continue;
      // 🩹 Dec 10 (Ms. Ariana): "2 students closed all rings and got 120 yesterday and it didn't update the previous day".
      // A finalized day used to ignore the feeder completely, so XP that Timeback reported late (after the morning auto-finalize)
      // was never saved. Now a finalized day still takes LATE XP, but only to RAISE numbers (never lower them).
      if (d >= 0 && d <= 4 && fin[d]) {
        rows = rows.filter(r => { const st = matchStudent(r.name); if (!st) return false; const h = realDay2(((st.xpHist || {})[date]) || {}), was = Math.max(Number(h.d) || 0, Number(h.l) || 0);
          if (r.completed > was) return true; if (r.completed < was) return false;
          return !!(r.sub && Object.keys(r.sub).some(k => (Number(r.sub[k]) || 0) > (Number((h.sub || {})[k]) || 0))); });
        if (!rows.length) continue;
        const k0 = await applyUpload({ kind: "day", day: d, file: "Live XP (late)", rows, nameKey: "name", xpKey: "completed", guideKey: null, auto: true }) || 0;
        n += k0; if (k0) await lateFinalFix(d, rows.map(r => matchStudent(r.name)).filter(Boolean));
        continue;
      }
      if (date === today && school) {
        if (now < hm(LIVE_MORNING_END)) {   // morning XP for the Morning Quest Board
          const batch = writeBatch(db); let k = 0;
          rows.forEach(r => { const st = matchStudent(r.name); if (!st) return; const h = (st.xpHist || {})[date] || {};
            if (Number(h.mo) === r.completed) return;
            batch.update(studentRef(st.id), { ["xpHist." + date + ".mo"]: r.completed }); k++;
            st.xpHist = Object.assign({}, st.xpHist || {}); st.xpHist[date] = Object.assign({}, h, { mo: r.completed }); });
          if (k) { await batch.commit(); n += k; const fill = surpriseBaseFill(students, cls); if (fill) try { await updateDoc(classRef, fill); } catch (e) {} }
        }
        const lunch = now < hm(lunchCutoff());
        n += await applyUpload({ kind: lunch ? "lunch" : "day", day: d, file: "Live XP", rows, nameKey: "name", xpKey: "completed", guideKey: null, auto: true, noRecord: now < hm(LIVE_COUNT_AT) }) || 0;
      } else {
        n += await applyUpload({ kind: "day", day: d, file: "Live XP", rows, nameKey: "name", xpKey: "completed", guideKey: null, auto: true }) || 0;
      }
    }
    n += await applyTestXp(P);
    if (n) liveSaved = { at: new Date(), n };
    setTimeout(() => autoFinalize().catch(e => console.error(e)), 1500);
  } catch (e) { busy.liveErr = e.code || e.message; }
  finally { liveBusy = false; }
}
/* 🎯 XP left in the Goal Subject course (Nov 10). The feeder sends tx = { name: { subject: [left, total, course, date] } } for every subject;
   only the student's own Goal Subject is saved, as testXp = { sub, left, tot, t: course, at: date Timeback last updated it }.
   One write per student, and only when it changed. */
const txKey = g => { const k = String(g || "").toLowerCase().replace(/\s+/g, ""); return k === "vocab" ? "vocabulary" : k; };
async function applyTestXp(P) {
  if (!P || !P.tx) return 0;
  const batch = writeBatch(db); let k = 0;
  Object.entries(P.tx).forEach(([name, subs]) => {
    const st = matchStudent(name); if (!st || !st.goalSubject) return;
    const c = (subs || {})[txKey(st.goalSubject)], old = st.testXp || null;
    const next = c ? { sub: st.goalSubject, left: Number(c[0]) || 0, tot: Number(c[1]) || 0, t: String(c[2] || ""), at: String(c[3] || "") } : null;
    if (JSON.stringify(next) === JSON.stringify(old)) return;
    batch.update(studentRef(st.id), { testXp: next }); st.testXp = next; k++;
  });
  if (k) await batch.commit();
  return k;
}
function feederBox() {
  if (!busy.feeder) return '<button class="btn small' + (live ? " ghost" : "") + '" data-act="feederMake">\u{1F4F2} ' + (live ? "Make a new feeder button" : "Set up live XP: make my feeder button") + "</button>";
  return '<div class="pastebox" style="margin-top:8px;"><b>\u{1F4F2} Your feeder button is ready.</b> <span class="muted small">(feeder version Dec 1b)</span><ol style="margin:6px 0 6px 18px;padding:0;">' +
    "<li>Show your bookmarks bar (<code>Ctrl + Shift + B</code>). If you have an older \u{1F4E1} CK Feeder bookmark, delete it.</li>" +
    '<li><b>Drag this button up to the bookmarks bar:</b> <a class="btn gold small" data-feeder="1" href="' + busy.feeder + '">\u{1F4E1} CK Feeder</a></li>' +
    "<li>Each school morning: Timeback \u2192 <b>Learning Metrics</b> \u2192 <b>My Class</b> \u2192 click <b>CK Feeder</b> once. A dark card shows up in the corner and says <b>Feeder running</b>. Leave that tab open on that page (don\u2019t click to other pages in it).</li></ol>" +
    '<p class="muted small" style="margin:0;">Making a new button turns the old one off. The feeder only reads from Timeback, and can only drop off XP numbers here.</p><button class="btn ghost small" data-act="feederHide">Done</button></div>';
}

/* 🔍 Dec 17 (Ms. Ariana): "XP for the week looks off for a bunch of students: Timeback shows different numbers than their Keep."
   Compares every day of THIS week (Mon–Sun) in the live feed with what the Keep counts, says why each one is different,
   and can copy Timeback's numbers over (one write per student, only when she taps it). Days she set on purpose
   (full-credit, excused-ring fix or subject swap) are shown but never changed. */
const XC_DAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function keepDayXP(st, i, date) {
  if (i < 5) { const b = arr5(st.xp, null)[i], l = arr5(st.lunchXp, null)[i]; return Number(b != null ? b : l != null ? l : 0) || 0; }
  const h = ((st.xpHist || {})[date]) || {}; return Number(h.d != null ? h.d : h.l != null ? h.l : 0) || 0;
}
function xpCheck() {
  const P = liveData(); if (!P || !P.days) return null;
  const today = azToday(), fin = arr5(cls.finalized, false), out = {}, multi = {};
  for (let i = 0; i < 7; i++) {
    const date = dateOfDay(i); if (date > today || !P.days[date]) continue;
    const byStu = {};
    liveRows(P, date).forEach(r => { const st = matchStudent(r.name); if (!st) return; (byStu[st.id] = byStu[st.id] || []).push(r); });
    Object.entries(byStu).forEach(([sid, rs]) => {
      const st = students.find(x => x.id === sid); if (!st || !st.companionId) return;
      if (rs.length > 1) multi[sid] = rs.map(r => r.name);
      const r = rs.slice().sort((a, b) => b.completed - a.completed)[0], tb = Math.round(Number(r.completed) || 0);
      const h = ((st.xpHist || {})[date]) || {}, real = realDay2(h), kp = Math.round(keepDayXP(st, i, date)), hx = Math.round(Math.max(Number(real.d) || 0, Number(real.l) || 0));
      if (kp === tb && hx === tb) return;
      const why = [];
      if (h.full) why.push("full-credit day you set (stays)");
      if (h.keep) why.push("XP was put back after a drop (stays high)");
      if (date === today && arr5(st.xp, null)[i] == null) why.push("today: lunch number until the end-of-day save");
      if (i < 5 && fin[i] && kp > tb) why.push("finalized day (only goes up)");
      if (kp !== hx && !h.full) why.push("week box (" + kp + ") \u2260 history (" + hx + ")");
      if (multi[sid]) why.push("2 Timeback names match this student: " + multi[sid].join(", "));
      if (!why.length) why.push(kp < tb ? "Timeback added XP later" : "Timeback lowered it later");
      (out[sid] = out[sid] || []).push({ i, date, kp, tb, why, lock: !!h.full || (date === today && arr5(st.xp, null)[i] == null), sub: r.sub || null });
    });
  }
  return Object.entries(out).map(([sid, days]) => ({ st: students.find(x => x.id === sid), days })).sort((a, b) => String(a.st.name).localeCompare(String(b.st.name)));
}
function xpCheckCard() {
  if (!busy.xpChk) return "";
  const L = xpCheck();
  if (!L) return '<div class="card" id="xpChkCard"><h2>\u{1F50D} Keep vs Timeback</h2><p class="lede">The live feed has no numbers right now. Open the CK Feeder tab on Timeback, then check again.</p></div>';
  const fixable = L.filter(x => x.days.some(d => !d.lock)).length;
  return '<div class="card" id="xpChkCard"><div class="card-head"><h2>\u{1F50D} This week: Keep vs Timeback</h2><span class="fact">' + L.length + " student" + (L.length === 1 ? " differs" : "s differ") + "</span></div>" +
    '<p class="lede" style="font-size:13.5px;">Every day of this week that Timeback has, next to what the Keep counts. <b>Use Timeback\u2019s numbers</b> copies them over. Excused rings and subject swaps stay excused (they only change the rings, never the XP). Full-credit days and today\u2019s lunch number are left alone.</p>' +
    (L.length ? '<table class="xctab"><tr><th>Student</th><th>Day</th><th>Keep</th><th>Timeback</th><th>Why</th><th></th></tr>' + L.map(x => x.days.map((d, j) => "<tr" + (d.lock ? ' class="muted"' : "") + ">" +
      (j ? "<td></td>" : "<td><b>" + esc(x.st.name) + "</b></td>") + "<td>" + XC_DAY[d.i] + "</td><td>" + d.kp + "</td><td><b>" + d.tb + "</b> " + (d.tb > d.kp ? '<span class="xcup">+' + (d.tb - d.kp) + "</span>" : '<span class="xcdn">' + (d.tb - d.kp) + "</span>") + "</td><td class=\"small\">" + d.why.map(esc).join("; ") + "</td>" +
      (j ? "<td></td>" : "<td>" + (x.days.some(q => !q.lock) ? '<button class="btn small" data-act="xpSync" data-sid="' + x.st.id + '">Use Timeback\u2019s numbers</button>' : "") + "</td>") + "</tr>").join("")).join("") + "</table>" : '<p class="lede">\u2705 Every student matches Timeback for this week.</p>') +
    '<div class="row" style="margin-top:10px;gap:8px;">' + (fixable > 1 ? '<button class="btn gold" data-act="xpSyncAll">Use Timeback\u2019s numbers for all ' + fixable + "</button>" : "") + '<button class="btn ghost small" data-act="xpChk">Close</button></div></div>';
}
async function xpSync(list) {
  const batch = writeBatch(db); let n = 0;
  list.forEach(({ st, days }) => {
    const todo = days.filter(d => !d.lock); if (!todo.length) return;
    const hist = Object.assign({}, st.xpHist || {}), xps = arr5(st.xp, null), data = {};
    todo.forEach(d => { const h0 = hist[d.date] || {}, day = Object.assign({}, realDay2(h0)); day.d = d.tb; delete day.keep;
      if (d.sub) day.sub = Object.assign({}, d.sub);
      // 💍 excused rings / subject swaps only change the RINGS, never the XP: keep the marks, real numbers = Timeback's
      if (h0.fix || h0.sw) { day.real = { d: d.tb }; if (day.sub) day.real.sub = Object.assign({}, day.sub);
        if (h0.sw) { day.sw = Object.assign({}, h0.sw); swFloor(day, st, day.sw); } if (h0.fix) { day.fix = h0.fix.slice(); fixFloor(day, st, day.fix); } }
      hist[d.date] = day; if (d.i < 5) { xps[d.i] = d.tb; data.xp = xps; } });
    data.xpHist = hist;
    if (st.xpDrop && todo.some(d => st.xpDrop[d.date])) { const dr = Object.assign({}, st.xpDrop); todo.forEach(d => delete dr[d.date]); data.xpDrop = Object.keys(dr).length ? dr : null; }
    batch.update(studentRef(st.id), data); Object.assign(st, data); n++;
  });
  if (!n) return flash("Nothing to change.");
  try { await batch.commit(); flash("\u2705 Copied Timeback\u2019s numbers for " + n + " student" + (n === 1 ? "" : "s") + ".", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
  render();
}
function liveCard() {
  if (!live) return '<div class="banner info" style="margin-bottom:12px;">\u{1F4E1} <b>Live XP from Timeback isn\u2019t connected yet.</b> Uploads and paste work as usual.<div style="margin-top:6px;">' + feederBox() + "</div></div>";
  const at = liveAt(), mins = at ? Math.round((Date.now() - at) / 60000) : null, t = azNow(), now = t.h * 60 + t.m, wd = new Date().getDay(), school = wd >= 1 && wd <= 5;
  const stale = feedStale();
  const when = mins == null ? "never" : mins < 1 ? "just now" : mins < 60 ? mins + " min ago" : at.toLocaleString("en-US", { timeZone: "America/Phoenix", weekday: "short", hour: "numeric", minute: "2-digit" });
  const phase = !school ? "Weekend: numbers go into the week’s history." : now < hm(LIVE_MORNING_END) ? "\u{1F305} Saving <b>morning XP</b> until 8:15, and lunch numbers." : now < hm(lunchCutoff()) ? "☀️ Saving <b>lunch numbers</b> until " + fmtCut() + "." : now < hm(LIVE_COUNT_AT) ? "Saving <b>end-of-day numbers</b>. Today counts for health at 3:00." : "Saving <b>end-of-day numbers</b>. Today is counting for health.";
  const um = (busy.liveUnmatched || []).filter(Boolean);
  return '<div class="banner ' + (cls.liveOff || stale || busy.liveErr ? "warn" : "info") + '" style="margin-bottom:12px;">' +
    (cls.liveOff ? "⏸️ <b>Live XP is paused.</b> Numbers aren’t being saved." : "\u{1F4E1} <b>Live XP from Timeback is on.</b> Last update: " + when + ". " + phase) +
    (liveSaved ? ' <span class="muted small">Saved ' + liveSaved.n + " change" + (liveSaved.n === 1 ? "" : "s") + " at " + liveSaved.at.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) + ".</span>" : "") +
    (stale && !cls.liveOff ? "<br>⚠️ No new numbers for a while. Check that the CK Feeder tab on Timeback is still open (on Learning Metrics \u2192 My Class, click CK Feeder once)." : "") +
    (busy.liveErr ? "<br>⚠️ Last save failed: " + esc(busy.liveErr) : "") +
        (um.length ? '<div class="small" style="margin-top:6px;"><b>Who is this?</b> These names from Timeback didn\u2019t match your roster. Pick the student once and Companion Keep remembers.' +
      um.map(n => '<div class="row" style="gap:6px;align-items:center;margin-top:4px;"><span class="chip">' + esc(n) + '</span> = <select class="linkpick" data-link="' + esc(n) + '"><option value="">Pick a student\u2026</option><option value="__gone">\u{1F6AB} Not in my class anymore (hide this name)</option>' +
        students.slice().sort((a, b) => String(a.fullName || a.name).localeCompare(String(b.fullName || b.name))).map(x => '<option value="' + x.id + '">' + esc(x.fullName || x.name) + "</option>").join("") + "</select></div>").join("") + "</div>" : "") +
    (goneNames().length ? '<div class="small muted" style="margin-top:6px;">\u{1F6AB} Hidden (not in your class): ' + goneNames().map(k => esc(k) + ' <button class="linkbtn" data-unhide="' + esc(k) + '" title="Show this name again">\u21A9</button>').join(", ") + "</div>" : "") +
    '<div class="row" style="margin-top:6px;"><button class="btn ghost small" data-act="livePull" title="Checks the live feed for the last school day and today right now and saves anything higher (it never lowers a finished day). Excused rings and full-credit days stay.">\u{1F504} Re-pull yesterday + today</button><button class="btn ghost small" data-act="xpChk">\u{1F50D} Check this week vs Timeback</button><button class="btn ghost small" data-act="liveToggle">' + (cls.liveOff ? "▶️ Turn live XP back on" : "⏸️ Pause live XP") + "</button>" + feederBox() + "</div></div>";
}

document.addEventListener("input", ev => {
  if (ev.target.dataset && ev.target.dataset.rgf) { const id = ev.target.id.replace(/^rg(Sub|Xp|Lib|Name|Link)-/, ""); busy.rgDraft = busy.rgDraft || {}; rgDraftSet(id, ev.target.dataset.rgf, ev.target.value); return; }
  if (ev.target.id === "rosterBox") busy.rosterDraft = ev.target.value;
  if (ev.target.id === "pasteBox") { busy.pasteText = ev.target.value; clearTimeout(busy.pasteT); busy.pasteT = setTimeout(render, 250); }
});
document.addEventListener("change", async ev => {
  if (guardInput(ev.target)) return;
  // 🔗 Vault reward links save by themselves the moment you leave the box (Nov 5: typing several and pressing Save only kept one)
  if (ev.target.id && ev.target.id.startsWith("rgLink-")) {
    const sid = ev.target.id.slice(7), x = students.find(y => y.id === sid); if (!x) return;
    let link = ev.target.value.trim().slice(0, 500);
    if (link && !/^https?:\/\//i.test(link)) { link = "https://" + link.replace(/^\/+/, ""); ev.target.value = link; }
    const g = rewardFor(x, cls);
    if (!g) { flash("Set " + x.name + "\u2019s reward (subject + XP) and press Save first \u2014 then the link can be added."); return; }
    if ((g.link || "") === link) return;
    try { await updateDoc(studentRef(sid), { "reward.link": link || deleteField() }); x.reward = Object.assign({}, x.reward, { link: link || undefined }); if (!link) delete x.reward.link;
      if (busy.rgDraft && busy.rgDraft[sid]) { delete busy.rgDraft[sid].link; if (!Object.keys(busy.rgDraft[sid]).length) delete busy.rgDraft[sid]; }
      flash("\u{1F517} Saved " + x.name + "\u2019s link.", true); } catch (e) { flash("Couldn\u2019t save the link \u2014 " + (e.code || e.message)); }
    return;
  }
  if (ev.target.dataset && ev.target.dataset.sec === "swap") { if (cls) await secretClick(ev.target, secretCtx()).catch(e => showErr(e)); return; }
  if (ev.target.dataset && ev.target.dataset.rgf) { const id = ev.target.id.replace(/^rg(Sub|Xp|Lib|Name|Link)-/, ""); busy.rgDraft = busy.rgDraft || {}; rgDraftSet(id, ev.target.dataset.rgf, ev.target.value); return; }
  if (ev.target.id === "newsOn") { await newsSave({ on: ev.target.checked }); return; }
  if (ev.target.id === "nPicFile" && ev.target.files && ev.target.files[0]) {   // 📣 a picture for one announcement
    const id = ev.target.dataset.nid, pid = id === "legacy" ? "pic" : id;
    try { const img = await shrinkImage(ev.target.files[0], 1200); await setDoc(newsPicFor(pid), { img, at: new Date().toISOString() }); npics = Object.assign({}, npics, { [pid]: img });
      await newsListSave(l => { const n = l.find(x => x.id === id); if (!n) return false; n.pic = pid; }, "\u{1F4F7} Picture saved."); }
    catch (e) { flash("Couldn\u2019t save that picture \u2014 " + (e.code || e.message)); }
    ev.target.value = ""; return;
  }
  if (ev.target.id === "newsPicFile" && ev.target.files && ev.target.files[0]) {
    try { const img = await shrinkImage(ev.target.files[0], 640); await setDoc(newsPicRef, { img, at: new Date().toISOString() }); npic = img; await newsSave({ pic: new Date().toISOString() }); }
    catch (e) { flash("Couldn\u2019t save that picture \u2014 " + (e.code || e.message)); }
    ev.target.value = ""; return;
  }
  if (ev.target.dataset && ev.target.dataset.wspic && ev.target.files && ev.target.files[0]) {   // 🎡 a Spin to Pick prize photo
    const kn = (document.getElementById("wsPName") || {}).value || "", kl = (document.getElementById("wsPLink") || {}).value || "", kc = (document.getElementById("wsPChoice") || {}).value || "";   // keep what was typed
    try { wsPic = await shrinkImage(ev.target.files[0], 300); render(); const a = document.getElementById("wsPName"), b = document.getElementById("wsPLink"); if (a) a.value = kn; if (b) b.value = kl; const c = document.getElementById("wsPChoice"); if (c) c.value = kc; } catch (e) { flash("Couldn\u2019t read that picture \u2014 " + (e.message || e)); }
    ev.target.value = ""; return;
  }
  if (ev.target.dataset && ev.target.dataset.pzpic && ev.target.files && ev.target.files[0]) {   // 🩹 Dec 3: the picture for one week's vault prize
    const [sid, wk] = ev.target.dataset.pzpic.split(":"), st = students.find(x => x.id === sid);
    try { const img = await shrinkImage(ev.target.files[0]); await setDoc(rewardPicRef(sid), { w: { [wk]: img } }, { merge: true });
      rpics = Object.assign({}, rpics, { ["w:" + sid]: Object.assign({}, rpics["w:" + sid] || {}, { [wk]: img }) });
      flash("\u{1F4F7} Picture saved for " + (st ? st.name : "that student") + "\u2019s prize (week of " + wk + ").", true); render(); }
    catch (e) { flash("Couldn\u2019t save the picture \u2014 " + (e.code || e.message)); }
    ev.target.value = ""; return;
  }
  if (ev.target.dataset && ev.target.dataset.qpic && ev.target.files && ev.target.files[0]) {   // 🗺️ Dec 2: a Grade Level Quest prize picture
    const [sid, g] = ev.target.dataset.qpic.split(":"), st = students.find(x => x.id === sid);
    try { const img = await shrinkImage(ev.target.files[0]), at = new Date().toISOString(); await setDoc(rewardPicRef(sid), { q: { [g]: { img, at } } }, { merge: true });
      rpics = Object.assign({}, rpics, { ["q:" + sid]: Object.assign({}, rpics["q:" + sid] || {}, { [g]: { img, at } }) });
      flash("\u{1F4F7} Quest prize picture saved for " + (st ? st.name : "that student") + ".", true); render(); }
    catch (e) { flash("Couldn\u2019t save the picture \u2014 " + (e.code || e.message)); }
    ev.target.value = ""; return;
  }
  if (ev.target.dataset && ev.target.dataset.rgpic && ev.target.files && ev.target.files[0]) {
    const sid = ev.target.dataset.rgpic, st = students.find(x => x.id === sid);
    if (busy.rgNext) { const nwk = addDays(weekKey(cls), 7);   // 🗓️ Dec 16: next week's picture waits in that week's picture slot
      try { const img = await shrinkImage(ev.target.files[0]); await setDoc(rewardPicRef(sid), { w: { [nwk]: img } }, { merge: true }); rpics = Object.assign({}, rpics, { ["w:" + sid]: Object.assign({}, rpics["w:" + sid] || {}, { [nwk]: img }) });
        flash("\u{1F4F7} Next week\u2019s picture saved for " + (st ? st.name : "that student") + ".", true); render(); } catch (e) { flash("Couldn\u2019t save the picture \u2014 " + (e.code || e.message)); }
      ev.target.value = ""; return; }
    try { const img = await shrinkImage(ev.target.files[0]); await setDoc(rewardPicRef(sid), { img, at: new Date().toISOString() }, { merge: true });   // Dec 2: merge, so the Quest prize pictures in the same doc stay rpics = Object.assign({}, rpics, { [sid]: img });
      if (st && st.reward && st.reward.needPic) { await updateDoc(studentRef(sid), { "reward.needPic": deleteField() }); st.reward = Object.assign({}, st.reward); delete st.reward.needPic; }   // 📸 the reminder is done
      flash("\u{1F4F7} Picture saved for " + (st ? st.name : "that student") + ".", true); render(); }
    catch (e) { flash("Couldn\u2019t save the picture \u2014 " + (e.code || e.message)); }
    ev.target.value = ""; return;
  }
  if (ev.target.classList && ev.target.classList.contains("linkpick") && ev.target.value) {
    const name = ev.target.dataset.link, k = normName(name).replace(/[.#$\/\[\]]/g, "");
    if (k && ev.target.value === "__gone") {
      try { await updateDoc(classRef, { ["nameLinks." + k]: "__gone" }); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); return; }
      cls.nameLinks = Object.assign({}, cls.nameLinks || {}, { [k]: "__gone" });
      busy.liveUnmatched = (busy.liveUnmatched || []).filter(n => n !== name);
      flash("Saved \u2014 " + name + " is hidden. Their Timeback numbers are skipped.", true); render(); return;
    }
    const st = students.find(x => x.id === ev.target.value); if (!k || !st) return;
    try { await updateDoc(classRef, { nameLinks: Object.assign({}, cls.nameLinks || {}, { [k]: st.id }) }); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); return; }
    cls.nameLinks = Object.assign({}, cls.nameLinks || {}, { [k]: st.id });
    busy.liveUnmatched = (busy.liveUnmatched || []).filter(n => n !== name);
    flash("Linked " + name + " to " + (st.fullName || st.name) + ". Their live XP saves now.", true); render(); setTimeout(autoLive, 300); return;
  }
  if (ev.target.id === "cdOn") { await cdSave({ on: ev.target.checked }); return; }
  if (ev.target.id === "puddleBox") { const on = ev.target.checked; try { await updateDoc(classRef, { puddleOn: on }); cls.puddleOn = on; flash("Saved \u2014 Puddle Jump is " + (on ? "on! Students see \u2614 Puddle Jump under Adventures." : "off."), true); render(); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (ev.target.id === "readMapBox") { const on = ev.target.checked; try { await updateDoc(classRef, { readMap: on }); cls.readMap = on; flash("Saved \u2014 the Reading Map is " + (on ? "on! Students see a \u{1F4DA} Reading Map tab." : "off."), true); render(); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (ev.target.id === "subRuleBox") { const on = ev.target.checked; try { await updateDoc(classRef, { subRule: on }); cls.subRule = on; flash("Saved \u2014 the core subjects rule is " + (on ? "on." : "off."), true); render(); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (ev.target.id === "classPick") { switchClass(ev.target.value); return; }
  if (ev.target.id === "rosAddNew" && busy.rosterPreview) { busy.rosterPreview.addNew = ev.target.checked; render(); return; }
  if (ev.target.dataset && ev.target.dataset.dirteachers) {   // 🏫 who teaches a class (admins)
    const id = ev.target.dataset.dirteachers, list = [...new Set(ev.target.value.split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(Boolean))];
    const bad = list.filter(e => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
    if (bad.length) { flash("That doesn\u2019t look like an email: " + bad.join(", ")); return; }
    try { await saveClassDir(id, { teachers: list }); const c = ACCESS.classes.find(x => x.id === id); if (c) c.teachers = list; flash("Saved \u2014 " + (list.length ? list.join(", ") + (list.length === 1 ? " teaches" : " teach") + " that class." : "that class has no teachers now."), true); }
    catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return; }
  if (ev.target.dataset && ev.target.dataset.rosemail) {   // 🔑 one student's school email typed in
    const sid = ev.target.dataset.rosemail, st = students.find(x => x.id === sid), v = ev.target.value.trim().toLowerCase(), R = busy.roster || { list: [], seats: [] };
    const old = R.list.find(x => x.sid === sid);
    if (v && !okEmail(v)) { flash("That needs to be an @unbound.school email."); return; }
    if (v && R.list.some(x => x.email === v && x.sid !== sid)) { flash("That email is already set for another student."); return; }
    if ((old ? old.email : "") === v) return;
    try { await rosterSave(v ? [[sid, v, st ? st.name : ""]] : [], old ? [old.email] : []);
      R.list = R.list.filter(x => x.sid !== sid).concat(v ? [{ email: v, sid, classId: "", name: st ? st.name : "" }] : []); busy.roster = R;
      busy.rosterMsg = { text: v ? "\u2705 Saved \u2014 " + (st ? st.name : "that student") + " can sign in with " + v + "." : "Removed that email." }; } catch (e) { busy.rosterMsg = { bad: true, text: rosErr(e, "save that email") }; }
    render(); return; }
  if (ev.target.dataset && ev.target.dataset.clubpick) { const [sid, i] = ev.target.dataset.clubpick.split(":"), st = students.find(x => x.id === sid); if (!st) return;
    const p = pickChange(st, Number(i), ev.target.value);
    try { await updateDoc(studentRef(sid), { clubPick: p }); flash("Saved \u2014 " + st.name + ": " + (p.length ? p.length + " club" + (p.length === 1 ? "" : "s") : "no clubs") + ".", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return; }
  if (ev.target.dataset && ev.target.dataset.clubsteps) { const k = ev.target.dataset.clubsteps, n = Math.max(1, Math.min(40, Math.round(Number(ev.target.value) || 6)));
    try { await updateDoc(classRef, { ["clubSteps." + k]: n }); flash("Saved \u2014 that club has " + n + " steps.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return; }
  if (ev.target.dataset && ev.target.dataset.offday) { const d = ev.target.dataset.offday, o = Object.assign({}, cls.offDays || {}); if (ev.target.checked) o[d] = true; else delete o[d];
    try { await updateDoc(classRef, { offDays: o }); cls.offDays = o; flash("Saved \u2014 " + d + (ev.target.checked ? " is a day off: nobody needs core subjects that day." : " is a school day again."), true); render(); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (ev.target.dataset && ev.target.dataset.subswap) {
    const [sid, sub] = ev.target.dataset.subswap.split(":"), v = ev.target.value, cur = Object.assign({}, (cls.subSwap || {})[sid] || {});
    const before = Object.assign({}, (cls.subSwap || {})[sid] || {}), today = azToday();
    // 🗓️ Dec 17 (Ms. Ariana): a change starts on a day, so the days before it keep the old swap (no whole week of the new subject)
    const at = (prompt("Which day does this change start? (year-month-day)\nDays before it keep the old setting.", today) || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(at)) { ev.target.value = before[sub] || ""; return flash("Not saved \u2014 the date needs to look like " + today + "."); }
    if (v) cur[sub] = v; else delete cur[sub];
    const log0 = (((cls.subSwapLog || {})[sid]) || []).slice(), log = log0.length ? log0 : [{ at: "0000-00-00", map: before }];
    const kept = log.filter(e => String(e.at) < at); kept.push({ at, map: Object.assign({}, cur) });
    try { await updateDoc(classRef, { ["subSwap." + sid]: cur, ["subSwapLog." + sid]: kept }); cls.subSwapLog = Object.assign({}, cls.subSwapLog || {}, { [sid]: kept }); flash("Saved — " + (v ? SUB_NAMES[sub] + " now comes from " + SUB_NAMES[v] + " for this student." : "back to " + SUB_NAMES[sub] + ".")); } catch (e) { flash("Couldn’t save — " + (e.code || e.message)); }
    return;
  }
  if (ev.target.dataset && ev.target.dataset.g2) { busy.g2pick = busy.g2pick || {}; busy.g2pick[ev.target.dataset.g2] = ev.target.checked; render(); return; }
  if (ev.target.dataset && (ev.target.dataset.qstart || ev.target.dataset.ugrade)) { await questTeacherChange(ev.target, { patch }); return; }
  if (ev.target.id === "lgCap" || ev.target.id === "lgOn" || (ev.target.dataset && (ev.target.dataset.lggoal || ev.target.dataset.lgtype || ev.target.dataset.lgn || ev.target.dataset.lgsub || ev.target.dataset.lgw || ev.target.dataset.lgfrom))) { await limitlessTeacherChange(ev.target, { students, patch, flash, saveClass: d => updateDoc(classRef, d).then(() => Object.assign(cls, d)).catch(e => flash("Couldn\u2019t save \u2014 " + e.code)) }); return; }
  if (ev.target.dataset && ev.target.dataset.lgpic && ev.target.files && ev.target.files[0]) {   // ♾️ a Limitless Goal prize picture
    const [sid, m] = ev.target.dataset.lgpic.split(":"), st = students.find(x => x.id === sid);
    try { const img = await shrinkImage(ev.target.files[0]), at = new Date().toISOString(); await setDoc(rewardPicRef(sid), { lg: { [m]: { img, at } } }, { merge: true });
      rpics = Object.assign({}, rpics, { ["lg:" + sid]: Object.assign({}, rpics["lg:" + sid] || {}, { [m]: { img, at } }) });
      flash("\u{1F4F7} Prize picture saved for " + (st ? st.name : "that student") + ".", true); render(); }
    catch (e) { flash("Couldn\u2019t save the picture \u2014 " + (e.code || e.message)); }
    ev.target.value = ""; return;
  }
  if (ev.target.dataset && ev.target.dataset.ptmember) {
    const { E, rest } = tevOf(ev.target.dataset.ptmember); if (!E) return; busy["tevOpen" + E.key] = true;
    const sid = rest[0], to = ev.target.value;
    await saveTevTeams(E, tevTeams(E, cls).map(t => Object.assign({}, t, { members: (t.members || []).filter(id => id !== sid).concat(t.id === to ? [sid] : []) }))); return;
  }
  if (ev.target.dataset && ev.target.dataset.ptname) {
    const { E, rest } = tevOf(ev.target.dataset.ptname), nm = ev.target.value.trim().slice(0, 40); if (!E || !nm) return;
    await saveTevTeams(E, tevTeams(E, cls).map(t => t.id === rest[0] ? Object.assign({}, t, { name: nm }) : t), "Saved \u2014 team name."); return;
  }
  if (ev.target.dataset && ev.target.dataset.goalsub) { busy.goalOpen = true; await patch(ev.target.dataset.goalsub, { goalSubject: ev.target.value || null }); return; }
  if (ev.target.id === "goalAll" && ev.target.value) {
    const g = ev.target.value, todo = students.filter(x => x.companionId && !x.goalSubject); busy.goalOpen = true;
    if (!todo.length) { flash("Everyone already has a goal subject."); render(); return; }
    const batch = writeBatch(db); todo.forEach(x => batch.update(studentRef(x.id), { goalSubject: g }));
    try { await batch.commit(); flash("Set " + todo.length + " student" + (todo.length === 1 ? "" : "s") + " to " + g + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (ev.target.id === "doorDay") { busy.doorDay = ev.target.value || null; busy.doorEdit = true; render(); return; }
  const id = ev.target.id;
  if (id === "hauntBox") { await toggleHaunt(); return; }
  if (id === "gobbleBox") { await toggleGobble(); return; }
  if (id === "jingleBox") { await toggleJingle(); return; }
  if (id === "frostBox") { await toggleFrost(); return; }
  if (id === "heartBox") { await toggleHeart(); return; }
  if (id === "luckyBox") { await toggleLucky(); return; }
  if (id === "springBox") { await toggleSpring(); return; }
  if (ev.target.dataset && ev.target.dataset.trready) { if (cls) onTradeReady(ev.target, tctx()); return; }
  if (ev.target.dataset && ev.target.dataset.trsel) { if (cls) onTradeChange(ev.target, tctx()); return; }
  if (id === "lunchBonusBox") { const on = ev.target.checked; try { await updateDoc(classRef, { lunchBonus: on }); flash("Saved \u2014 Lunch Hero bonus egg " + (on ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (id === "tradeBox") { const on = ev.target.checked; try { await updateDoc(classRef, { tradeOff: !on }); flash("Saved \u2014 trading " + (on ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (id === "goalArenaBox") { const on = ev.target.checked; try { await updateDoc(classRef, { goalArena: on }); flash("Saved \u2014 120 XP battlers " + (on ? "can battle any time on weekdays" : "follow the normal schedule") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (id === "lunchArenaBox") { const on = ev.target.checked; try { await updateDoc(classRef, { lunchArena: on }); flash("Saved \u2014 lunch arena " + (on ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (id === "tradeOv") { const v = ev.target.value; try { await updateDoc(classRef, { tradeOverride: v === "auto" ? null : v, tradeOff: false }); flash("Saved \u2014 trading " + (v === "auto" ? "on its schedule" : v) + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (id === "lunchTradeBox") { const on = ev.target.checked; try { await updateDoc(classRef, { lunchTrade: on }); flash("Saved \u2014 lunch trading " + (on ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (id === "goalTradeBox") { const on = ev.target.checked; try { await updateDoc(classRef, { goalTrade: on }); flash("Saved \u2014 120 XP traders " + (on ? "can trade any time on weekdays" : "follow the normal schedule") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (id === "arenaOv") { const v = ev.target.value; try { await updateDoc(classRef, { arenaOverride: v === "auto" ? null : v }); flash("Saved \u2014 arena " + (v === "auto" ? "on its schedule" : v) + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (id === "lossRange") { busy.lossRange = ev.target.value; render(); return; }
  if (id === "lossFrom") { busy.lossFrom = ev.target.value; render(); return; }
  if (id === "lossTo") { busy.lossTo = ev.target.value; render(); return; }
  if (id === "clubFile" && ev.target.files[0]) {   // 🎨 Electives: club progress spreadsheet
    const file = ev.target.files[0]; ev.target.value = "";
    try {
      let rows = [];
      if (/\.csv$/i.test(file.name)) rows = parseCSV(await file.text());
      else { if (!window.XLSX) throw new Error("The spreadsheet reader didn\u2019t load. Try saving the file as CSV.");
        const wb = XLSX.read(await file.arrayBuffer(), { type: "array" });
        for (const nm of wb.SheetNames) { const r = XLSX.utils.sheet_to_json(wb.Sheets[nm], { defval: "" }).map(x => { const o = {}; Object.keys(x).forEach(k => { o[normKey(k)] = x[k]; }); return o; }); if (r.length) { rows = r; break; } } }
      if (!rows.length || !("student name" in rows[0]) || !("club name" in rows[0])) { flash("That file needs student_name, club_name, step_name and status columns."); return; }
      busy.clubPreview = clubUpload(rows, students, cls, matchClubStudent); render();
    } catch (e) { flash("Couldn\u2019t read that file \u2014 " + e.message); }
    return;
  }
  if (id === "rosterEmailFile" && ev.target.files[0]) {   // 🔑 a spreadsheet of names + school emails
    const file = ev.target.files[0]; ev.target.value = "";
    try {
      let rows = [];
      if (/\.csv$/i.test(file.name)) rows = parseCSV(await file.text());
      else { if (!window.XLSX) throw new Error("The spreadsheet reader didn\u2019t load. Try saving the file as CSV.");
        const wb = XLSX.read(await file.arrayBuffer(), { type: "array" });
        for (const nm of wb.SheetNames) { const r = XLSX.utils.sheet_to_json(wb.Sheets[nm], { defval: "" }).map(x => { const o = {}; Object.keys(x).forEach(k => { o[normKey(k)] = x[k]; }); return o; }); if (r.length) { rows = r; break; } } }
      busy.rosterMsg = null; busy.rosterPreview = rosterPreview(rows, students, matchStudent); render();
    } catch (e) { flash("Couldn\u2019t read that file \u2014 " + e.message); }
    return;
  }
  if (id === "rosterFile" && ev.target.files[0]) { await addRosterFromFile(ev.target.files[0]); ev.target.value = ""; return; }
  if ((id !== "upDay" && id !== "upLunch") || !ev.target.files[0]) return;
  const file = ev.target.files[0];
  try {
    const rows = await readRows(file);
    if (!rows.length) { flash("Couldn’t find a sheet with a name column and a completed (XP) column."); return; }
    const keys = Object.keys(rows[0]);
    const up = { kind: id === "upLunch" ? "lunch" : "day", day, file: file.name, rows,
      nameKey: pickKey(keys, NAME_KEYS), xpKey: pickKey(keys, XP_KEYS), guideKey: keys.includes("guide") ? "guide" : null };
    busy.lastUpload = up;
    await sendUpload(up);
  } catch (e) { flash(e.message || "Couldn’t read that file."); }
  ev.target.value = "";
});

// Older battles/trades were saved without ids:[a,b]. Students' pages only load their own (by ids), so add them once.
const idsDone = new Set();
// Battles nobody touched for 15+ minutes are closed for good, so the "going on now" list students load stays small.
const staleDone = new Set();
/* ---------- Battle Ms. Ariana requests ---------- */
const LIVE_B = ["invite", "team", "lead", "fight"];
function teacherBusy() { return (battles || []).some(b => LIVE_B.includes(b.status) && !staleBattle(b) && (b.ids || []).includes(tplayer().id)); }
const tbSaving = new Set();
// A finished battle with Ms. Ariana uses up that week's battle (students can't change tbUsed themselves)
async function tbSettle(list) {
  for (const { st, wk } of tbToSettle(students, list)) {
    const k = st.id + "/" + wk; if (tbSaving.has(k)) continue; tbSaving.add(k);
    try { await updateDoc(studentRef(st.id), { tbUsed: (st.tbUsed || []).concat([wk]) }); } catch (e) { console.error(e); tbSaving.delete(k); }
  }
}
async function tbStart(id) {
  const st = students.find(x => x.id === id); if (!st) return;
  if (teacherBusy()) return flash("Finish your battle first!");
  const d = tbInvite(tplayer(), st, cls, battles); if (!d) return flash(st.name + " doesn\u2019t have a battle left.");
  try { await setDoc(newBattleRef(), d); await updateDoc(studentRef(id), { tbAsk: "" }); flash("\u2694\uFE0F Challenge sent to " + st.name + "! It shows on their page.", true); }
  catch (e) { flash("Couldn\u2019t start that battle \u2014 " + (e.code || e.message)); }
}
async function closeStale(list) {
  for (const b of list.filter(x => staleBattle(x) && !staleDone.has(x.id)).slice(0, 50)) {
    staleDone.add(b.id);
    try { await changeBattle(b.id, d => (staleBattle(d) ? Object.assign(d, { status: "ended", endedBy: "time", moves: { A: null, B: null }, ["seen_" + d.a.id]: true, ["seen_" + d.b.id]: true }) : null)); } catch (e) { console.error(e); }
  }
}
async function addIds(list, ref) {
  const todo = list.filter(d => !Array.isArray(d.ids) && d.a && d.b && !idsDone.has(d.id));
  for (let i = 0; i < todo.length; i += 400) {
    const batch = writeBatch(db);
    todo.slice(i, i + 400).forEach(d => { idsDone.add(d.id); batch.update(ref(d.id), { ids: [d.a.id, d.b.id] }); });
    try { await batch.commit(); } catch (e) { console.error(e); }
  }
}

/* ================= clicks ================= */
document.addEventListener("click", async ev => {
  { const mb = ev.target.closest && ev.target.closest("[data-mincard]"); if (mb) { const k = mb.dataset.mincard, nowMin = mb.textContent.includes("Minimize");
    try { localStorage.setItem("ck-min-" + k, nowMin ? "1" : "0"); } catch (e) {} render(); return; } }
  { const oc = ev.target.closest && ev.target.closest("[data-openclass]"); if (oc) { switchClass(oc.dataset.openclass); return; } }
  { const wc = ev.target.closest && ev.target.closest("[data-wkgclear]"); if (wc) { const id = wc.dataset.wkgclear; await patch(id, { wkGoal: deleteField() }); const x = sOf(id); if (x) delete x.wkGoal; flash("Saved \u2014 " + esc((x || {}).name || "") + " is back on the class goal.", true); render(); return; } }
  { const pg = ev.target.closest && ev.target.closest("[data-pjgo]"); if (pg) { const id = pg.dataset.pjgo, on = pg.dataset.on === "1"; await patch(id, { pjGo: on ? azToday() : deleteField() }); const x = sOf(id); if (x) { if (on) x.pjGo = azToday(); else delete x.pjGo; } flash(on ? "Saved \u2014 " + esc((x || {}).name || "") + " can launch to Planet JP today." : "Saved \u2014 manual launch taken back.", true); render(); return; } }
  { const uh = ev.target.closest && ev.target.closest("[data-unhide]"); if (uh) { const k = uh.dataset.unhide;
    try { await updateDoc(classRef, { ["nameLinks." + k]: deleteField() }); const m = Object.assign({}, cls.nameLinks || {}); delete m[k]; cls.nameLinks = m; flash("Saved \u2014 " + k + " shows again.", true); setTimeout(autoLive, 300); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } render(); return; } }
  { const ra = ev.target.closest && ev.target.closest("[data-rmadmin]"); if (ra) { const em = ra.dataset.rmadmin;
    try { await withTimeout(setAdmin(em, false)); busy.admins = await adminList(); busy.adminMsg = { text: "Removed " + em + " as an admin." }; } catch (e) { busy.adminMsg = { bad: true, text: adminErr(e) }; } render(); return; } }
  if (ev.target.closest("[data-feeder]")) { ev.preventDefault(); flash("Drag this button up to your bookmarks bar (don\u2019t click it here)."); return; }
  { const pb = ev.target.closest && ev.target.closest('[data-party="music"]'); if (pb) { toggleMusic(); render(); return; } }
  { const pb = ev.target.closest && ev.target.closest("[data-party]"); if (pb) { if (cls) await partyClick(pb, partyCtx()).catch(e => showErr(e)); return; } }
  let el;
  if ((el = ev.target.closest("[data-tr]"))) { if (cls) await onTradeClick(el, tctx()).catch(e => showErr(e)); return; }
  if ((el = ev.target.closest("[data-wh]"))) { if (cls) await wheelClick(el, { get: () => ({ cls, students }), flash, render }).catch(e => showErr(e)); return; }
  if ((el = ev.target.closest("[data-sec]")) && el.tagName !== "SELECT") { if (cls) await secretClick(el, secretCtx()).catch(e => showErr(e)); return; }
  if ((el = ev.target.closest("[data-lock]"))) { if (cls) await lockClick(el, { cls, flash, render, update: async up => { try { await updateDoc(classRef, up); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); throw e; } } }).catch(() => {}); return; }
  if ((el = ev.target.closest("[data-cc]"))) { if (cls) await collectorClick(el, tctx()).catch(e => showErr(e)); return; }
  if ((el = ev.target.closest("[data-day]"))) { day = Number(el.dataset.day); render(); return; }
  if ((el = ev.target.closest("[data-setstreak]"))) {
    const s = sOf(el.dataset.setstreak); if (!s) return;
    const cur = carryRun(s, cls), v = prompt("How many 120 XP days in a row did " + s.name + " have going into this week?", String(cur));
    if (v == null) return;
    const n = Math.max(0, Math.min(200, Math.floor(Number(v)) || 0));
    await patch(s.id, { streakCarry: n, streakWeek: weekCut(cls) }); flash("Saved \u2014 " + s.name + "\u2019s streak going into this week is " + n + ".");
    return;
  }
  if ((el = ev.target.closest("[data-ring]"))) {
    const s = sOf(el.dataset.ring), st = arr5(s.status, "");
    st[day] = st[day] === "" ? "c" : st[day] === "c" ? "e" : "";
    // remember hand-marked hits / excused days in the XP history too, so streaks carry over to next week
    const date = dateOfDay(day), hist = Object.assign({}, s.xpHist || {}), hd = Object.assign({}, hist[date] || {});
    if (st[day] === "c") hd.h = true; else delete hd.h;
    if (st[day] === "e") hd.e = true; else delete hd.e;
    if (Object.keys(hd).length) hist[date] = hd; else delete hist[date];
    return patch(s.id, { status: st, xpHist: hist });
  }
  if ((el = ev.target.closest("[data-lunch]"))) {
    const s = sOf(el.dataset.lunch), early = arr5(s.early, false), st = arr5(s.status, "");
    early[day] = !early[day];
    if (early[day] && st[day] !== "e") st[day] = "c";
    // remember a hand-marked Lunch Hero in the XP history too, so it earns the Lunch Hero bonus egg
    const date = dateOfDay(day), hist = Object.assign({}, s.xpHist || {}), h = Object.assign({}, hist[date] || {});
    if (early[day]) h.lh = true; else delete h.lh;
    if (Object.keys(h).length) hist[date] = h; else delete hist[date];
    return patch(s.id, { early, status: st, xpHist: hist });
  }
  // 💍 Dec 14: excuse all 3 rings for one student (data-ringall) or the whole class (ringAllClass) for the day shown
  if ((el = ev.target.closest("[data-ringall]"))) {
    const s = sOf(el.dataset.ringall); if (!s) return; const date = dateOfDay(day), cur = ((s.xpHist || {})[date]) || {}, on = !RINGK.every(k => (cur.fix || []).includes(k));
    const data = ringAllData(s, date, on); await patch(s.id, data);
    flash(on ? "\u{1F48D} " + s.name + "\u2019s rings are excused for " + DAYS[day] + ". They still need " + goalXP(cls) + " XP." + (data.vault ? " Their Treasure Vault is ready!" : "") : "Took back " + s.name + "\u2019s excused rings for " + DAYS[day] + ".");
    return;
  }
  if ((el = ev.target.closest('[data-act="ringAllClass"]'))) {
    const on = !!el.dataset.on, date = dateOfDay(day), kids0 = students.filter(x => x.companionId && !x.isTeacher && !(((x.xpHist || {})[date]) || {}).full);
    const todo = kids0.filter(x => { const f = ((((x.xpHist || {})[date]) || {}).fix) || []; return on ? !RINGK.every(k => f.includes(k)) : RINGK.every(k => f.includes(k)); });
    if (!todo.length) return;
    if (!confirm(on ? "Excuse all 3 rings for " + todo.length + " student" + (todo.length === 1 ? "" : "s") + " on " + DAYS[day] + "? They still need " + goalXP(cls) + " XP." : "Take back the excused rings for " + todo.length + " student" + (todo.length === 1 ? "" : "s") + " on " + DAYS[day] + "?")) return;
    try { const batch = writeBatch(db); todo.forEach(x => batch.update(studentRef(x.id), ringAllData(x, date, on))); await batch.commit();
      flash(on ? "\u{1F48D} Everyone\u2019s rings are excused for " + DAYS[day] + " (" + todo.length + " students). They still need " + goalXP(cls) + " XP." : "Took back everyone\u2019s excused rings for " + DAYS[day] + ".", true);
    } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return;
  }
  // 💍 Nov 19: one ring for one day. A grey ring opens a little menu: close it (counts as 25) or use another subject's XP that day.
  // A gold ring (closed by you) takes it back. data-ringfix = "sid:k" (open/close the menu or undo) | "sid:k:fix" | "sid:k:sw:<subject>"
  if ((el = ev.target.closest("[data-ringfix]"))) {
    const [sid, k, how, sub] = el.dataset.ringfix.split(":"), s = sOf(sid); if (!s || !RINGK.includes(k)) return;
    const date = dateOfDay(day), hist = Object.assign({}, s.xpHist || {}), cur = hist[date] || {}, fixL = (cur.fix || []).slice(), sw = Object.assign({}, cur.sw || {});
    const mine = fixL.includes(k) || sw[k] != null;
    if (!how && !mine) { ringMenu = ringMenu === sid + ":" + k ? "" : sid + ":" + k; return render(); }
    if (how === "x") { ringMenu = ""; return render(); }
    ringMenu = "";
    const on = !mine;
    const fix2 = fixL.filter(x => x !== k); delete sw[k];
    if (on && how === "fix") fix2.push(k);
    if (on && how === "sw" && SUB_NAMES[sub]) sw[k] = sub;
    const real = marked(cur) ? Object.assign({}, cur.real || {}) : (() => { const r = {}; if (cur.d != null) r.d = cur.d; if (cur.sub) r.sub = Object.assign({}, cur.sub); return r; })();
    let hd = realDay2(cur);
    const any = cur.full || fix2.length || Object.keys(sw).length;
    if (any) { hd.real = real; if (cur.full) { hd.full = true; fullFloor(hd, s, cls, goalXP(cls)); } if (Object.keys(sw).length) { hd.sw = sw; swFloor(hd, s, sw); } if (fix2.length) { hd.fix = fix2; fixFloor(hd, s, fix2); } }
    if (Object.keys(hd).length) hist[date] = hd; else delete hist[date];
    const data = { xpHist: hist }, s2 = Object.assign({}, s, data), wk = weekKey(cls);
    if (on && s.companionId) {
      if (weekTotal(s2, cls) >= wkGoalOf(s2, cls) && subReq(s2, cls, wk).ok && !(s.weekDoor || {})[wk]) data.weekDoor = Object.assign({}, s.weekDoor || {}, { [wk]: "ready" });
      if (vaultMet(s2, cls, wk) && !(s.vault || {})[wk]) data.vault = Object.assign({}, s.vault || {}, { [wk]: "ready" });
    }
    await patch(s.id, data);
    const got = Number(((hd.sub) || {})[subFor(cls, s, k)]) || 0, rdn = ringDay(s, cls);
    if (on && how === "sw" && got < rdn) { flash("\u26A0\uFE0F " + SUB_NAMES[sub] + " didn\u2019t have enough spare XP: " + s.name + "\u2019s " + RNAME[k] + " ring is at " + got + " of " + rdn + " for " + DAYS[day] + ". (A ring subject keeps " + rdn + " for its own ring first.)"); return; }
    flash(!on ? "Took back " + s.name + "\u2019s " + RNAME[k] + " ring for " + DAYS[day] + "."
      : "\u{1F48D} " + s.name + "\u2019s " + RNAME[k] + " ring " + (how === "sw" ? "uses " + SUB_NAMES[sub] + " XP" : "is closed") + " for " + DAYS[day] + (data.vault ? " \u2014 and their Treasure Vault is ready!" : "."));
    return;
  }
  // ⭐ Nov 19: count a day as a full 120 XP day with all 3 rings (the XP or a ring didn't record). Click again to take it back.
  if ((el = ev.target.closest("[data-fullday]"))) {
    const s = sOf(el.dataset.fullday); if (!s) return;
    const date = dateOfDay(day), g = goalXP(cls), hist = Object.assign({}, s.xpHist || {}), cur = hist[date] || {}, st = arr5(s.status, ""), xps = arr5(s.xp, null);
    let hd;
    if (!cur.full) {
      if (!confirm("Count " + s.name + "\u2019s " + DAYS[day] + " as a full " + g + " XP day with all 3 rings closed?\n\nUse it when the XP or a ring didn\u2019t record. It gives everything a " + g + " XP day gives: full health, the egg, Comfort Points, the level bar, the rings and the Treasure Vault progress. Later uploads still save the real numbers underneath, and you can click it again to take it back.")) return;
      const real = marked(cur) ? Object.assign({}, cur.real || {}) : {}; if (!marked(cur)) { if (cur.d != null) real.d = cur.d; if (cur.sub) real.sub = Object.assign({}, cur.sub); }
      hd = fullFloor(Object.assign({}, cur, { full: true, real }), s, cls, g); delete hd.e;
      xps[day] = Math.max(Number(xps[day]) || 0, g); st[day] = "c";
    } else {
      if (!confirm("Take back " + s.name + "\u2019s full day on " + DAYS[day] + "? The day goes back to the real numbers.")) return;
      hd = realDay2(cur); const r = cur.real || {}; if (cur.fix || cur.sw) { hd.real = Object.assign({}, r); if (cur.sw) { hd.sw = Object.assign({}, cur.sw); swFloor(hd, s, hd.sw); } if (cur.fix) { hd.fix = cur.fix.slice(); fixFloor(hd, s, hd.fix); } }
      xps[day] = r.d != null ? r.d : null;
      st[day] = st[day] === "e" ? "e" : (Number(r.d) || 0) >= g || arr5(s.early, false)[day] ? "c" : "";
      if (st[day] === "c" && (Number(r.d) || 0) < g) hd.h = true;
    }
    if (Object.keys(hd).length) hist[date] = hd; else delete hist[date];
    const data = { status: st, xp: xps, xpHist: hist }, s2 = Object.assign({}, s, data), wk = weekKey(cls);
    // the Weekly Door + Treasure Vault open the same way an upload opens them
    if (cur.full !== true && s.companionId) {
      if (weekTotal(s2, cls) >= wkGoalOf(s2, cls) && subReq(s2, cls, wk).ok && !(s.weekDoor || {})[wk]) data.weekDoor = Object.assign({}, s.weekDoor || {}, { [wk]: "ready" });
      if (vaultMet(s2, cls, wk) && !(s.vault || {})[wk]) data.vault = Object.assign({}, s.vault || {}, { [wk]: "ready" });
    }
    await patch(s.id, data);
    flash(cur.full ? "Took back " + s.name + "\u2019s full day." : "\u2B50 " + s.name + "\u2019s " + DAYS[day] + " counts as a full " + g + " XP day" + (data.vault ? " \u2014 and their Treasure Vault is ready!" : "."));
    return;
  }
  if ((el = ev.target.closest("[data-excuse]"))) {
    const s = sOf(el.dataset.excuse), st = arr5(s.status, "");
    st[day] = st[day] === "e" ? "" : "e";
    // remember it in the XP history too, so longer streaks (badges, event Legendaries, Comfort Points) skip it
    const date = dateOfDay(day), hist = Object.assign({}, s.xpHist || {}), hd = Object.assign({}, hist[date] || {});
    if (st[day] === "e") hd.e = true; else delete hd.e;
    if (Object.keys(hd).length) hist[date] = hd; else delete hist[date];
    return patch(s.id, { status: st, xpHist: hist });
  }
  if ((el = ev.target.closest("[data-equip]"))) {
    const [sid, gid] = el.dataset.equip.split(":"); const s = sOf(sid);
    const worn = wornItem(s, simulate(s, cls));
    return patch(sid, { equipped: worn && worn.id === gid ? "" : gid });
  }
  if ((el = ev.target.closest("[data-givecape]"))) {
    const s = sOf(el.dataset.givecape);
    if (!simulate(s, cls).capeReady) return;
    return patch(s.id, { items: (s.items || []).concat([{ id: "cape", at: new Date().toISOString() }]), capesTotal: (Number(s.capesTotal) || 0) + 1 });
  }
  if ((el = ev.target.closest("[data-unaward]"))) {
    const [sid, idx] = el.dataset.unaward.split(":"); const s = sOf(sid);
    const items = (s.items || []).slice(), gone = items.splice(Number(idx), 1)[0];
    const data = { items }; if (gone && gone.id === "cape") data.capesTotal = Math.max(0, (Number(s.capesTotal) || 0) - 1);
    return patch(sid, data);
  }
  if ((el = ev.target.closest("[data-legend]"))) {
    const x = sOf(el.dataset.legend); await patch(x.id, { legendaryPulls: (Number(x.legendaryPulls) || 0) + 1 });
    flash("Saved \u2014 " + x.name + " has a legendary egg to hatch!"); return;
  }
  if ((el = ev.target.closest("[data-bonuspull]"))) {
    const x = sOf(el.dataset.bonuspull); await patch(x.id, { bonusPulls: (Number(x.bonusPulls) || 0) + 1 });
    flash("Saved \u2014 sent " + x.name + " a free egg!"); return;
  }
  if ((el = ev.target.closest("[data-pickle]"))) {
    const x = sOf(el.dataset.pickle); if (!x) return;
    try { await updateDoc(studentRef(x.id), { pickleEggs: (Number(x.pickleEggs) || 0) + 1 }); flash("Saved \u2014 sent " + x.name + " a Cluckledill egg! \u{1F952}"); } catch (e) { flash("Couldn\u2019t send it \u2014 " + e.code); }
    return;
  }
  if ((el = ev.target.closest("[data-unpickle]"))) {
    const x = sOf(el.dataset.unpickle); if (!x || !pickleLeft(x)) return;
    try { await updateDoc(studentRef(x.id), { pickleEggs: Math.max(0, (Number(x.pickleEggs) || 0) - 1) }); flash("Saved \u2014 took back an unhatched Cluckledill egg from " + x.name + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if ((el = ev.target.closest("[data-bday]"))) {
    const x = sOf(el.dataset.bday); if (!x) return;
    const batch = writeBatch(db);
    batch.update(studentRef(x.id), { birthdayEggs: (Number(x.birthdayEggs) || 0) + 1 });
    if (!cls.wishInPool) batch.update(classRef, { wishInPool: true });   // from now on Wisholotl can come from legendary eggs too
    try { await batch.commit(); flash("Saved \u2014 sent " + x.name + " a birthday egg! \u{1F382}"); } catch (e) { flash("Couldn\u2019t send it \u2014 " + e.code); }
    return;
  }
  if ((el = ev.target.closest("[data-unbonus]"))) {
    const x = sOf(el.dataset.unbonus); if (!((Number(x.bonusPulls) || 0) > 0 && pullsLeft(x, cls) > 0)) return;
    await patch(x.id, { bonusPulls: (Number(x.bonusPulls) || 0) - 1 });
    flash("Saved \u2014 took back one free egg from " + x.name + "."); return;
  }
  if ((el = ev.target.closest("[data-rewardall]"))) {
    const i = Number(el.dataset.rewardall), log = (cls.rewardLog || []).map(r => Object.assign({}, r, { rewarded: (r.rewarded || []).slice() }));
    if (!log[i]) return; log[i].rewarded = log[i].students.map(x => x.id);
    try { await updateDoc(classRef, { rewardLog: log }); flash("Everyone is rewarded for today."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if ((el = ev.target.closest("[data-rewarded]"))) {
    const [i, sid] = el.dataset.rewarded.split(":");
    const log = (cls.rewardLog || []).map(r => Object.assign({}, r, { rewarded: (r.rewarded || []).slice() }));
    const r = log[Number(i)]; if (!r) return;
    r.rewarded = r.rewarded.includes(sid) ? r.rewarded.filter(x => x !== sid) : r.rewarded.concat([sid]);
    try { await updateDoc(classRef, { rewardLog: log }); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if ((el = ev.target.closest("[data-copyreward]"))) {
    const r = (cls.rewardLog || [])[Number(el.dataset.copyreward)]; if (!r) return;
    const txt = r.students.slice().sort((a, b) => byAlpha(sOf(a.id) || a, sOf(b.id) || b)).map(x => x.name).join("\n");
    try { await navigator.clipboard.writeText(txt); el.textContent = "Copied!"; setTimeout(render, 1400); } catch (e) { prompt("Copy these names:", txt); }
    return;
  }
  if ((el = ev.target.closest("[data-qdoor]"))) { const [sid, d, i] = el.dataset.qdoor.split(":"), x = sOf(sid), cur = (((((x && x.doors) || {})[d] || {})[i]) || {}).st || "";
    if (cur === "open") return; await setDoor(sid, d, i, cur === "ok" ? "" : "ok"); return; }
  if ((el = ev.target.closest("[data-doorok]"))) { const [sid, d, i] = el.dataset.doorok.split(":"); await setDoor(sid, d, i, "ok"); return; }
  if ((el = ev.target.closest("[data-doorno]"))) { const [sid, d, i] = el.dataset.doorno.split(":"); await setDoor(sid, d, i, "no"); return; }
  if ((el = ev.target.closest("[data-evtoggle]"))) {
    const key = el.dataset.evtoggle, nm = key === "jingle" ? "Jinglotl" : "Thanksolotl", f = key + "Off";
    try { await updateDoc(classRef, { [f]: !cls[f] }); flash("Saved \u2014 " + nm + " is " + (cls[f] ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); }
    return;
  }
  if ((el = ev.target.closest("[data-hitreset]"))) {
    const k = el.dataset.hitreset;
    if (!k || el.dataset.ask) { busy.hitReset = k || null; render(); return; }
    busy.hitReset = null;
    const snap = {}; students.forEach(st => { snap[st.id] = rawHits(st)[k]; });
    try { await updateDoc(classRef, { ["hitBase." + k]: snap, ["hitReset." + k]: new Date().toISOString() }); flash("Saved \u2014 the " + ({ haunt: "Haunt-O-Ween", gobble: "Gobble-Palooza", jingle: "Jingle Jam", frost: "Frostbite Festival", heart: "Sweetheart Showdown", lucky: "Lucky Leprechaun Hunt", spring: "Hoppalotl\u2019s Egg Hunt" }[k]) + " hit count starts over from 0."); }
    catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if ((el = ev.target.closest("[data-ptdel]"))) {
    const { E, rest } = tevOf(el.dataset.ptdel), t = E && tevTeams(E, cls).find(x => x.id === rest[0]); if (!t) return;
    if (!confirm("Delete " + t.name + "? Its students go back to no team (what they already finished stays).")) return;
    await saveTevTeams(E, tevTeams(E, cls).filter(x => x.id !== t.id), "Deleted " + t.name + "."); return;
  }
  if ((el = ev.target.closest("[data-ptrecipe]"))) {
    const { E, rest } = tevOf(el.dataset.ptrecipe); if (!E) return; const tid = rest[0], r = {}, date = azToday();
    E.ing.forEach(g => { const n = document.querySelector('[data-pneed="' + E.key + ":" + tid + ":" + g.k + '"]'); r[g.k] = Math.max(0, Math.floor(Number(n && n.value) || 0)); });
    try { await updateDoc(classRef, { [E.p + "Recipe." + date + "." + tid]: r }); flash("Saved today\u2019s " + E.recipe + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return;
  }
  if ((el = ev.target.closest("[data-khide]"))) { try { await updateDoc(classRef, { ["kindHide." + el.dataset.khide]: true }); flash("Hidden."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if ((el = ev.target.closest("[data-ptextra]"))) {
    const { E, rest } = tevOf(el.dataset.ptextra); if (!E) return; const [tid, k, d] = rest, date = azToday();
    const t = tevTeams(E, cls).find(x => x.id === tid); if (!t) return;
    const cur = Object.assign({}, (((cls[E.p + "Extra"] || {})[date] || {})[tid]) || {}); cur[k] = Math.max(0, (Number(cur[k]) || 0) + Number(d));
    try { await updateDoc(classRef, { [E.p + "Extra." + date + "." + tid]: cur }); cls[E.p + "Extra"] = Object.assign({}, cls[E.p + "Extra"] || {}, { [date]: Object.assign({}, (cls[E.p + "Extra"] || {})[date] || {}, { [tid]: cur }) }); }
    catch (e) { flash("Couldn’t save — " + (e.code || e.message)); return; }
    if (teamDay(E, cls, t, students, date).ready) await tevCheckNow(E);   // enough now: finish it and give the rewards
    else render();
    return;
  }
  if ((el = ev.target.closest("[data-ptreset]"))) {
    const { E, rest } = tevOf(el.dataset.ptreset); if (!E) return;
    const date = azToday(), day = Object.assign({}, (cls[E.p + "Recipe"] || {})[date] || {}); delete day[rest[0]];
    try { await updateDoc(classRef, { [E.p + "Recipe." + date]: day }); flash("Back to the game\u2019s " + E.recipe + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return;
  }
  if ((el = ev.target.closest("[data-calmonth]"))) { busy.calMonth = el.dataset.calmonth; render(); return; }
  if ((el = ev.target.closest("[data-calday]")) || (el = ev.target.closest("[data-calrm]"))) {
    const o = calendarEdit(el.dataset.calday ? "day" : "rm", el, cls); if (!o) return;
    try { await updateDoc(classRef, { offDays: o }); cls.offDays = o; flash("Saved the school calendar.", true); excuseSoon(); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if ((el = ev.target.closest("[data-axoask]"))) { busy.axoAsk = el.dataset.axoask; busy.axoList = true; render(); return; }
  if ((el = ev.target.closest("[data-axoreset]"))) {
    const id = el.dataset.axoreset; busy.axoAsk = null;
    if (id) { try { await updateDoc(studentRef(id), { axoReset: Date.now() }); flash("Saved \u2014 they\u2019ll get a brand-new baby axolotl.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } }
    render(); return;
  }
  if ((el = ev.target.closest("[data-hitsort]"))) { busy.hitSort = el.dataset.hitsort; render(); return; }
  if ((el = ev.target.closest("[data-tbstart]"))) { await tbStart(el.dataset.tbstart); return; }
  if ((el = ev.target.closest("[data-tbskip]"))) { try { await updateDoc(studentRef(el.dataset.tbskip), { tbAsk: "" }); flash("Okay \u2014 they can ask again later."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if ((el = ev.target.closest("[data-endbattle]"))) { await endBattle(el.dataset.endbattle); flash("Saved \u2014 battle ended."); return; }
  if ((el = ev.target.closest("[data-ideaseen]"))) {
    const [sid, i] = el.dataset.ideaseen.split(":"), st = sOf(sid); if (!st) return;
    const ideas = (st.ideas || []).map(x => Object.assign({}, x)); if (!ideas[i]) return;
    ideas[i].seen = !ideas[i].seen; return patch(sid, { ideas });
  }
  if ((el = ev.target.closest("[data-qpass]"))) { await questTeacherClick(el, { students, patch, flash }); return; }
  if ((el = ev.target.closest("[data-aucdone]"))) { const k = el.dataset.aucdone; try { await updateDoc(classRef, { ["aucDone." + k]: !!el.checked }); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return; }
  if ((el = ev.target.closest("[data-qprize]"))) { await questPrizeClick(el, { students, patch, flash }); return; }
  if ((el = ev.target.closest("[data-flclear]"))) { const st = students.find(x => x.id === el.dataset.flclear); if (st) { await patch(st.id, { flame: Object.assign({}, st.flame || {}, { n: "", clearedAt: new Date().toISOString() }) }); flash("Flame name cleared.", true); } return; }
  if ((el = ev.target.closest("[data-lgt]"))) { await limitlessTeacherClick(el, { students, patch, flash, busy, render }); return; }
  if ((el = ev.target.closest("[data-doordone]"))) {
    const [sid, path] = el.dataset.doordone.split(":"); const [d, k] = path.split("/"); const s = sOf(sid);
    const cur = !!((((s.doors || {})[d] || {})[k]) || {}).ordered;
    if (!cur && !el.dataset.undo) prizeUndo.push(["doordone", el.dataset.doordone]);
    return patch(sid, { ["doors." + d + "." + k + ".ordered"]: !cur });
  }
  if ((el = ev.target.closest("[data-ordered]"))) {
    const [sid, idx] = el.dataset.ordered.split(":"); const s = sOf(sid);
    const log = (s.spinLog || []).map(x => Object.assign({}, x)); if (!log[idx]) return;
    log[idx].ordered = !log[idx].ordered;
    if (log[idx].ordered && !el.dataset.undo) prizeUndo.push(["ordered", el.dataset.ordered]);
    return patch(sid, { spinLog: log });
  }
  if ((el = ev.target.closest("[data-refund]"))) {
    const [sid, idx] = el.dataset.refund.split(":"); const s = sOf(sid);
    const purchases = (s.purchases || []).slice(); const [p] = purchases.splice(Number(idx), 1);
    if (!p) return;
    const data = { purchases, candySpent: Math.max(0, (Number(s.candySpent) || 0) - (p.cost || 0)) };
    const dec = k => Math.max(0, (Number(s[k]) || 0) - 1);
    if (p.id === "witchhat") { data.witchHat = false; if (s.equipped === "witch") data.equipped = null; }
    if (p.id === "pilgrimhat") { data.pilgrimHat = false; if (s.equipped === "pilgrim") data.equipped = null; }
    if (p.id === "antlers") { data.antlersHat = false; if (s.equipped === "antlers") data.equipped = null; }
    if (p.id === "earmuffs") { data.earmuffsHat = false; if (s.equipped === "earmuffs") data.equipped = null; }
    if (p.id === "cupidcrown") { data.crownHat = false; if (s.equipped === "cupidcrown") data.equipped = null; }
    if (p.id === "luckyhat") { data.luckyHat = false; if (s.equipped === "luckyhat") data.equipped = null; }
    if (p.id === "bunnyears") { data.bunnyHat = false; if (s.equipped === "bunnyears") data.equipped = null; }
    if (p.id === "brew" || p.id === "pie" || p.id === "cocoa" || p.id === "strawberry" || p.id === "charms" || p.id === "chocbunny") data.brews = dec("brews");
    if (p.id === "attack" || p.id === "snowball") data.extraAttacks = dec("extraAttacks");
    if (p.id === "spin") data.spins = dec("spins");
    return patch(sid, data);
  }
  if ((el = ev.target.closest("[data-assign]"))) { busy.assign = el.dataset.assign; render(); return; }
  // 🔔 Nov 18 (Ms. Ariana): an alert's button opens the right tab, un-hides / un-minimizes the card, then scrolls to it and flashes it
  if ((el = ev.target.closest("[data-goto]"))) { const [t, sel] = el.dataset.goto.split(/:(.*)/s); ctab = t; try { localStorage.setItem("ck-ctab", ctab); } catch (e) {} render();
    const find = () => document.querySelector(sel), card = () => { const x = find(); return x && (x.closest(".card") || x); };
    let c = card(); if (c) { const mb = c.querySelector(":scope > .card-head .mincardbtn"); if (mb && mb.textContent.includes("Show")) { mb.click(); c = card(); }
      const fb = c && c.querySelector(":scope > .card-head .foldbtn"); if (fb && fb.getAttribute("aria-expanded") === "false") fb.click(); }
    setTimeout(() => { const x = find(), cc = card(); if (!x) { scrollTo({ top: 0 }); return; } x.scrollIntoView({ behavior: "smooth", block: x === cc ? "start" : "center" });
      if (cc) { cc.classList.add("goflash"); setTimeout(() => cc.classList.remove("goflash"), 2400); } }, 60);
    return; }
  if ((el = ev.target.closest("[data-ctab]"))) { ctab = el.dataset.ctab; try { localStorage.setItem("ck-ctab", ctab); } catch (e) {} render(); scrollTo({ top: 0 }); return; }
  if ((el = ev.target.closest("[data-viewas]"))) { const u = new URL(studentLink(el.dataset.viewas)); u.searchParams.set("preview", "1"); window.open(u.toString(), "_blank"); return; }
  if ((el = ev.target.closest("[data-copylink]"))) {
    const link = el.dataset.copylink && G.keys && G.keys[el.dataset.copylink] ? personalLink(el.dataset.copylink) : studentLink(el.dataset.copylink || null);
    try { await navigator.clipboard.writeText(link); el.textContent = "Copied!"; setTimeout(render, 1400); } catch (e) { prompt("Copy this link:", link); }
    return;
  }
  if ((el = ev.target.closest("[data-nedit]"))) { newsEditing = newsEditing === el.dataset.nedit ? null : el.dataset.nedit; render(); return; }
  if ((el = ev.target.closest("[data-pday]"))) { busy.pasteText = (document.getElementById("pasteBox") || {}).value || busy.pasteText; busy.pasteDay = Number(el.dataset.pday); render(); return; }
  if ((el = ev.target.closest("[data-g]")) && (el.tagName !== "SELECT")) { await guardClick(el, { students, cls, flash, render }); return; }
  if (!(el = ev.target.closest("[data-act]"))) return;
  const act = el.dataset.act;
  if (act === "rkLinkSave") { const v = String((el.closest(".banner") ? document.getElementById("rkLinkIn2") : document.getElementById("rkLinkIn") || document.getElementById("rkLinkIn2") || {}).value || "").trim(); if (v && !/^https?:\/\//i.test(v)) return flash("That link needs to start with https://");
    try { await updateDoc(classRef, { rkLink: v.slice(0, 500), rkLinkD: azToday() }); flash(v ? "\u{1F680} Today\u2019s Rocketship link is saved." : "Rocketship link removed.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return render(); }
  if (act === "pjWheel") { busy.ws = Object.assign(wsState(), { kind: "daily", day: "today", challenge: true, duck: false }); ctab = "daily"; render(); setTimeout(() => { const c = document.getElementById("spinCard"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); return; }

  if (act === "newsSave") { await newsSave(); return; }
  if (act === "newsAdd") { const id = "n" + Date.now().toString(36); newsEditing = id;
    await newsListSave(l => { l.unshift({ id, title: "", text: "", on: true, end: "", at: new Date().toISOString(), pic: "" }); }); return; }
  if (act === "newsItemSave" || act === "newsItemDel" || act === "newsPin" || act === "newsPicDel") {
    const id = el.dataset.nid, v = x => { const e = document.getElementById(x); return e ? (e.type === "checkbox" ? e.checked : e.value.trim()) : null; };
    if (act === "newsItemDel") { if (!confirm("Delete this announcement?")) return; const n = allNews(cls).find(x => x.id === id);
      if (n && n.pic) { try { await deleteDoc(newsPicFor(n.pic)); } catch (e) {} } newsEditing = null; return newsListSave(l => { const i = l.findIndex(x => x.id === id); if (i < 0) return false; l.splice(i, 1); }, "Announcement deleted."); }
    if (act === "newsPin") return newsListSave(l => { const n = l.find(x => x.id === id); if (!n) return false; const on = !n.pin; l.forEach(x => { delete x.pin; }); if (on) { n.pin = true; n.on = true; } }, "\u2B50 Saved.");
    if (act === "newsPicDel") { const n = allNews(cls).find(x => x.id === id); if (n && n.pic) { try { await deleteDoc(newsPicFor(n.pic)); } catch (e) {} } return newsListSave(l => { const m = l.find(x => x.id === id); if (!m) return false; m.pic = ""; }, "Picture removed."); }
    const title = v("nTitle") || "", text = v("nText") || "", on = !!v("nOn"), end = v("nEnd") || "", start = v("nStart") || "";
    if (!title && !text) return flash("Write a title or a message first.");
    newsEditing = null;
    return newsListSave(l => { const n = l.find(x => x.id === id); if (!n) return false; const changed = n.title !== title || n.text !== text; Object.assign(n, { title, text, on, end, start }); if (changed) n.at = new Date().toISOString(); }, "Saved \u2014 " + (on && start && start > azToday() ? "it shows up on " + start + " (and stays until you hide it)." : on ? "students can see it." : "it\u2019s hidden."));
  }
  if (act === "teacherUltra") {   // 🌈 Nov 9: every Ultra Legendary in Ms. Ariana's own collection, at level 100 (the class doc only)
    const c = (cls.teacher || {}).coll || {}, coll = Object.assign({}, c), U = ULTRA_FAMS.concat(CLUB_ULTRA_FAMS); let n = 0;
    U.forEach(f => { if (!coll[f] || (Number(coll[f].lvl) || 1) < 100) { n++; coll[f] = Object.assign({ at: new Date().toISOString() }, coll[f] || {}, { lvl: 100 }); } });
    if (!n || !confirm("Add every Ultra Legendary (" + U.length + ") to your collection at level 100?")) return;
    await tpatch({ coll }); flash("Saved \u2014 " + n + " Ultra Legendar" + (n === 1 ? "y" : "ies") + " at level 100 in your collection."); return;
  }
  if (act === "teacherMax") {   // Oct 26: Ms. Ariana's creatures all at the top level (the class doc only; students' saves aren't touched)
    const c = (cls.teacher || {}).coll || {}, coll = {}; let n = 0;
    Object.keys(c).forEach(k => { const lv = Number(c[k] && c[k].lvl) || 1; if (lv < 100) n++; coll[k] = Object.assign({}, c[k], { lvl: 100 }); });
    if (!n || !confirm("Set all " + Object.keys(coll).length + " of your creatures to level 100?")) return;
    await tpatch({ coll }); flash("Saved \u2014 " + n + " creature" + (n === 1 ? "" : "s") + " moved up to level 100."); return;
  }
  if (act === "boostSave") { await boostSave(); return; }
  if (act === "cdSave") { await cdSave(); return; }
  if (act === "boostOff") { await boostSave(true); return; }
  if (act === "newsPicOff") { try { await deleteDoc(newsPicRef); npic = null; await newsSave({ pic: "" }); } catch (e) { flash("Couldn\u2019t remove it \u2014 " + (e.code || e.message)); } return; }
  if (act === "signIn") { try { await teacherSignIn(); } catch (e) { flash("Sign-in didn’t finish — " + (e.code || e.message)); } return; }
  if (act === "goPrizes") { ctab = "events"; try { localStorage.setItem("ck-ctab", ctab); } catch (e) {} render(); const c = document.getElementById("prizeCard"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  if (act === "endAllBattles") { const ids = (battles || []).filter(b => ["invite", "team", "lead", "fight"].includes(b.status)).map(b => b.id); for (const id of ids) await endBattle(id); flash("Saved \u2014 ended " + ids.length + " battles."); return; }
  if (act === "allIdeas") { busy.allIdeas = !busy.allIdeas; render(); return; }
  if (act === "goDoors") { ctab = "events"; try { localStorage.setItem("ck-ctab", ctab); } catch (e) {} render(); const c = document.getElementById("doorCard"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  if (act === "hideDoors") { doorHidden = waitingDoors(students, cls).length; render(); return; }
  if (act === "wsSet") { wsState()[el.dataset.k] = el.dataset.v; return render(); }
  if (act === "wsTog") { const o = wsState(); o[el.dataset.k] = !o[el.dataset.k]; return render(); }
  if (act === "wsPrizesOpen") { busy.wsPrizesOpen = !busy.wsPrizesOpen; return; }
  if (act === "wsGoal") { const v = Math.max(1, Math.round(Number((document.getElementById("wsGoalBox") || {}).value) || 0)); if (!v) return;
    const o = wsState(), wk = wsWeek(o);
    try { await updateDoc(classRef, { ["wsGoals." + wk]: v }); cls.wsGoals = Object.assign({}, cls.wsGoals || {}, { [wk]: v }); flash("Saved \u2014 that week\u2019s spin goal is " + v + " XP."); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return render(); }
  if (act === "wsTest") {   // 🧪 Nov 16: a spin only on her screen; no save, no student sees it
    const o = wsState(), { pool, label } = wsPool(); if (!pool.length) return;
    testSpin(makeSpin(pool, { kind: o.kind, challenge: o.challenge, duck: o.duck, label: "\u{1F9EA} TEST \u00b7 " + label })); return; }
  if (act === "wsSpin") {
    const o = wsState(), { pool, label } = wsPool(); if (!pool.length) return;
    const w = makeSpin(pool, { kind: o.kind, challenge: o.challenge, duck: o.duck, label }), win = winnerOf(w), up = { wspin: w };
    if (!w.duck && win) { const O = wsOweClean(); O[w.id] = { sid: win.i, n: win.n, kind: w.kind, at: w.at }; up.wsOwed = O; }   // 🎁 their pick waits until they make it
    try { await updateDoc(classRef, up); cls.wspin = w; if (up.wsOwed) cls.wsOwed = up.wsOwed; } catch (e) { flash("Couldn\u2019t start the spin \u2014 " + (e.code || e.message)); }
    return render(); }
  // 📸 Nov 13: "the picture that's there still works" — clears the add-a-picture reminder (one student, or everyone listed)
  if (act === "npOk") {
    const L = el.dataset.sid ? students.filter(x => x.id === el.dataset.sid && x.reward && x.reward.needPic) : needPicList(students, cls);
    if (!L.length) return;
    try { const bt = writeBatch(db); L.forEach(x => bt.update(studentRef(x.id), { "reward.needPic": deleteField() })); await bt.commit();
      L.forEach(x => { x.reward = Object.assign({}, x.reward); delete x.reward.needPic; }); flash(L.length === 1 ? "Okay, keeping the picture that\u2019s there." : "Okay, keeping the pictures that are there."); }
    catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
    return render();
  }
  if (act === "fold") { const k = el.dataset.k, v = !folded(k); foldMem[k] = v; try { localStorage.setItem("ck-fold:" + k, v ? "1" : "0"); } catch (e) {} return render(); }
  if (act === "sdOpen") { openShowdown(); return; }
  if (act === "sdShow") { sdShow(!(cls.duckSD && cls.duckSD.show)); return; }
  if (act === "wsOweAdd") {
    const sid = (document.getElementById("wsOweWho") || {}).value, kind = (document.getElementById("wsOweKind") || {}).value === "weekly" ? "weekly" : "daily", st = students.find(x => x.id === sid);
    if (!st) { flash("Pick a student first."); return; }
    const O = wsOweClean(), id = "wm" + Date.now().toString(36); O[id] = { sid, n: String(st.name || "").slice(0, 24), kind, at: new Date().toISOString() };
    try { await updateDoc(classRef, { wsOwed: O }); cls.wsOwed = O; flash("\u{1F381} " + st.name + " will see the prize list on their screen until they pick."); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return render(); }
  if (act === "wsOweDel") { const O = wsOweClean(); delete O[el.dataset.id];
    try { await updateDoc(classRef, { wsOwed: O }); cls.wsOwed = O; } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return render(); }
  if (act === "wsClose") { try { await updateDoc(classRef, { "wspin.open": false }); } catch (e) { flash("Couldn\u2019t close it \u2014 " + (e.code || e.message)); } return render(); }
  if (act === "wsAddPrize") {
    const o = wsState(), name = ((document.getElementById("wsPName") || {}).value || "").trim().slice(0, 40); let link = ((document.getElementById("wsPLink") || {}).value || "").trim().slice(0, 500);
    if (!link) { flash("Paste the prize\u2019s product link first."); return; }
    if (!/^https?:\/\//i.test(link)) link = "https://" + link.replace(/^\/+/, "");
    if (!wsPic) { flash("Add a photo of the prize first."); return; }
    const choice = ((document.getElementById("wsPChoice") || {}).value || "").trim().slice(0, 60);
    try { await setDoc(newSpinPrizeRef(), Object.assign({ set: o.set, name, link, img: wsPic, at: new Date().toISOString() }, choice ? { choice } : {})); wsPic = null; ["wsPName", "wsPLink", "wsPChoice"].forEach(id => { const x = document.getElementById(id); if (x) x.value = ""; }); flash("Saved \u2014 added to the " + (o.set === "weekly" ? "weekly" : "120 XP") + " prize list."); }
    catch (e) { flash("Couldn\u2019t save the prize \u2014 " + (e.code || e.message)); }
    return render(); }
  // ✏️ Nov 13: a prize with choices (colors, kinds): the winner has to type which one they want, saved with their pick
  if (act === "wsChoice") { const p = spinPrizes.find(x => x.id === el.dataset.id); if (!p) return;
    const q = prompt("What should the winner tell you? (e.g. Which color? or Which one?)\nLeave it empty if there's no choice.", p.choice || "Which one do you want?"); if (q === null) return;
    const v = q.trim().slice(0, 60);
    try { await updateDoc(spinPrizeRef(p.id), { choice: v ? v : deleteField() }); p.choice = v || undefined; flash(v ? "Winners will type their answer: \u201C" + v + "\u201D" : "No choice for this prize now."); }
    catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); } return render(); }
  if (act === "wsDelPrize") { if (!confirm("Remove this prize from the list?")) return;
    try { await deleteDoc(spinPrizeRef(el.dataset.id)); spinPrizes = spinPrizes.filter(p => p.id !== el.dataset.id); } catch (e) { flash("Couldn\u2019t remove it \u2014 " + (e.code || e.message)); } return render(); }
  if (act === "glSub") { busy.glSub = el.dataset.k || ""; render(); return; }   // 👀 At a glance: one subject only
  if (act === "glDay") { busy.glBack = Math.max(0, (Number(busy.glBack) || 0) + Number(el.dataset.d || 0)); render(); return; }   // 👀 At a glance: ◀ ▶ days
  if (act === "portalSent") {   // 📤 Nov 13: mark a student's XP as sent to the portal for that day (undo with data-on="0")
    const date = el.dataset.date, sid = el.dataset.sid, on = el.dataset.on === "1", up = { ["portalSent." + date + "." + sid]: on ? true : deleteField() };
    Object.keys(cls.portalSent || {}).forEach(d => { if (d < pdAdd(azToday(), -14)) up["portalSent." + d] = deleteField(); });
    try { await updateDoc(classRef, up); cls.portalSent = Object.assign({}, cls.portalSent || {}); cls.portalSent[date] = Object.assign({}, cls.portalSent[date] || {}); if (on) cls.portalSent[date][sid] = true; else delete cls.portalSent[date][sid]; }
    catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
    return render(); }
  // ⚠️ Nov 16: XP went down → take back what they wouldn't have earned (one save), and show the student the notice
  if (act === "scToday" || act === "scAdd" || act === "scDel") {   // ✨ Dec 15: Sparkle Charm Days
    const d = act === "scToday" ? azToday() : act === "scDel" ? el.dataset.d : ((document.getElementById("scDate") || {}).value || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return flash("Pick a day first.");
    const on = act === "scDel" ? false : act === "scToday" ? !((cls.scDays || {})[d]) : true;
    try { await updateDoc(classRef, { ["scDays." + d]: on ? true : deleteField() }); flash(on ? "Saved \u2014 \u2728 " + (d === azToday() ? "today is" : new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) + " is") + " a Sparkle Charm Day!" : "Saved \u2014 that Sparkle Charm Day is off."); }
    catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return render(); }
  if (act === "dropUndo" || act === "dropUndoAll") {   // 🔄 Dec 15: put the old numbers back
    const list = act === "dropUndo" ? [[sOf(el.dataset.sid), el.dataset.date]] : [];
    if (act === "dropUndoAll") students.filter(x => !x.isTeacher).forEach(x => openDrops(x).forEach(o => list.push([x, o.date])));
    const batch = writeBatch(db); let k = 0;
    list.forEach(([st, date]) => { if (!st || !date) return; const r = restoreDrop(st, date); if (!r) return;
      const data = { ["xpHist." + date]: r.xpHist[date], ["xpDrop." + date]: deleteField() };
      const di = (st.xpHist && date >= weekKey(cls) && date <= addDays(weekKey(cls), 4)) ? Math.round((new Date(date + "T12:00:00") - new Date(weekKey(cls) + "T12:00:00")) / 864e5) : -1;
      if (di >= 0 && di <= 4) { const xps = arr5(st.xp, null); xps[di] = Math.max(Number(xps[di]) || 0, r.d); data.xp = xps; const stt = arr5(st.status, ""); if (stt[di] !== "e" && r.d >= goalXP(cls)) { stt[di] = "c"; data.status = stt; } }
      batch.update(studentRef(st.id), data); k++;
      st.xpHist = r.xpHist; st.xpDrop = r.xpDrop; if (data.xp) st.xp = data.xp; if (data.status) st.status = data.status; });
    if (!k) return flash("Nothing to put back.");
    try { await batch.commit(); flash("Saved \u2014 \u{1F504} put the XP back for " + k + " student" + (k === 1 ? "" : "s") + ". The feed can only raise those days now."); }
    catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
    return render(); }
  if (act === "dropTake" || act === "dropIgnore") {
    const st = sOf(el.dataset.sid), date = el.dataset.date; if (!st || !date) return;
    const plan = act === "dropTake" ? takeBackPlan(st, cls, date) : { say: [], data: {} };
    if (act === "dropTake" && plan.say.length && typeof confirm === "function" && !confirm("Take back from " + st.name + ":\n\n\u2022 " + plan.say.join("\n\u2022 ") + "\n\nThey will see a message about it next time they open the Keep.")) return;
    const data = Object.assign({}, plan.data, { ["xpDrop." + date]: deleteField() });
    if (act === "dropTake" && plan.say.length) data.xpRemoved = { id: "xr" + Date.now().toString(36), at: new Date().toISOString(), date };
    try { await updateDoc(studentRef(st.id), data); Object.assign(st, plan.data); if (st.xpDrop) { st.xpDrop = Object.assign({}, st.xpDrop); delete st.xpDrop[date]; } if (data.xpRemoved) st.xpRemoved = data.xpRemoved;
      flash(act === "dropIgnore" ? "Okay, ignored." : plan.say.length ? "\u21A9\uFE0F Taken back from " + st.name + "." : "Okay, nothing needed to be taken back.");
    } catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
    return render(); }
  // 💎 Nov 19: take back an opened vault (it shouldn't have opened): shows exactly what comes off, then one save
  // ↩️ Nov 19: stop a vault that's earned (or given by hand) but not opened yet / give that back
  if (act === "vaultStop" || act === "vaultUnstop") {
    const st = sOf(el.dataset.sid), wk = el.dataset.wk; if (!st || !wk) return;
    const stop = act === "vaultStop";
    if (stop && !confirm("Undo " + st.name + "\u2019s Treasure Vault for the week of " + wk + "? It won\u2019t open for them (nothing was opened yet, so nothing else changes).")) return;
    const v = Object.assign({}, st.vault || {}); if (stop) v[wk] = "taken"; else delete v[wk];
    try { await updateDoc(studentRef(st.id), { vault: v }); st.vault = v;
      if (stop && ((cls.vaultGift || {})[wk] || {})[st.id]) { await updateDoc(classRef, { ["vaultGift." + wk + "." + st.id]: deleteField() }); delete cls.vaultGift[wk][st.id]; }
      flash(stop ? "\u21A9\uFE0F Undone \u2014 " + st.name + "\u2019s vault won\u2019t open." : "Okay \u2014 " + st.name + "\u2019s vault can open again if they earned it.");
    } catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
    return render(); }
  if (act === "vaultTake") {
    const st = sOf(el.dataset.sid), wk = el.dataset.wk; if (!st || !wk) return;
    const plan = vaultTakePlan(st, cls, wk); if (!plan.say.length) { flash("That vault isn\u2019t open."); return; }
    if (!confirm("Take back " + st.name + "\u2019s Treasure Vault (week of " + wk + ")?\n\nThis comes off:\n\u2022 " + plan.say.join("\n\u2022 ") + "\n\nTheir vault shows as locked again, and they see a message about it next time they open the Keep.")) return;
    const data = Object.assign({}, plan.data, { xpRemoved: { id: "xr" + Date.now().toString(36), at: new Date().toISOString(), date: wk, why: "vault" } });
    const g = ((cls.vaultGift || {})[wk] || {})[st.id];
    try { await updateDoc(studentRef(st.id), data); Object.assign(st, data);
      if (g) { await updateDoc(classRef, { ["vaultGift." + wk + "." + st.id]: deleteField() }); delete cls.vaultGift[wk][st.id]; }
      flash("\u21A9\uFE0F Took back " + st.name + "\u2019s Treasure Vault.");
    } catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
    return render(); }
  if (act === "vaultGift") {
    const lw = el.dataset.wk || addDays(weekKey(cls), -7), now = lw === weekKey(cls), on = el.dataset.on === "1", sid = el.dataset.sid || (document.getElementById("vaultGiftPick") || {}).value;
    if (!sid) { flash("Pick a student first."); return; }
    const who = (sOf(sid) || {}).name || "that student";
    try { await updateDoc(classRef, { ["vaultGift." + lw + "." + sid]: on ? true : deleteField() });
      cls.vaultGift = Object.assign({}, cls.vaultGift || {}); cls.vaultGift[lw] = Object.assign({}, cls.vaultGift[lw] || {}); if (on) cls.vaultGift[lw][sid] = true; else delete cls.vaultGift[lw][sid];
      flash(on ? "\u{1F513} Saved — " + who + " can open " + (now ? "this" : "last") + " week’s Treasure Vault now (it’s on their Doors tab)." : "Saved — taken back for " + who + ".");
    } catch (e) { flash("Couldn’t save that — " + (e.code || e.message)); }
    return render(); }
  if (act === "ringPass") {   // 🔁 Nov 13: rings changed mid-week → vault + Kingdom need only the XP goal this week
    const wk = weekKey(cls), sid = el.dataset.sid, on = el.dataset.on === "1", who = (sOf(sid) || {}).name || "that student";
    try { await updateDoc(classRef, { ["ringPass." + wk + "." + sid]: on ? true : deleteField() });
      cls.ringPass = Object.assign({}, cls.ringPass || {}); cls.ringPass[wk] = Object.assign({}, cls.ringPass[wk] || {}); if (on) cls.ringPass[wk][sid] = true; else delete cls.ringPass[wk][sid];
      flash("Saved \u2014 " + who + (on ? " can skip this week\u2019s rings. The Treasure Vault and the Kingdom open once they reach their XP goal." : " needs this week\u2019s rings again."));
    } catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
    return render(); }
  if (act === "saveWeekGoal" || act === "resetWeekGoal") {
    const v = act === "resetWeekGoal" ? autoWeekGoal(cls, weekKey(cls)) : Math.max(1, Math.round(Number(document.getElementById("weekGoalBox").value) || WEEK_DOOR_XP));
    try {
      // Dec 14: Reset goes back to the automatic goal (600, minus 120 for each day off on the break calendar); a typed goal always sticks
      await updateDoc(classRef, act === "resetWeekGoal" ? { weekGoal: null, ["weekGoals." + weekKey(cls)]: null } : { weekGoal: { week: weekKey(cls), xp: v }, ["weekGoals." + weekKey(cls)]: v });
      const n = await weekCheck(v);
      flash("Saved \u2014 the weekly goal is " + v.toLocaleString() + " XP this week." + (n ? " " + n + " student" + (n === 1 ? "" : "s") + " unlocked it!" : ""));
    } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return;
  }
  if (act === "weekCheck") { try { const n = await weekCheck(); flash(n ? "\u{1F5D3}\uFE0F Marked the weekly goal for " + n + " student" + (n === 1 ? "" : "s") + "!" : "Nobody new has reached the goal yet."); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return; }
  if (act && act.startsWith("tev")) {
    const E = TEAM_EVENTS[el.dataset.ev]; if (!E) return;
    if (act === "tevToggle") { const on = !cls[E.p + "On"]; try { await updateDoc(classRef, { [E.p + "On"]: on }); flash("Saved \u2014 " + E.title + " " + (on ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); } return; }
    if (act === "tevAddTeam") { const list = tevTeams(E, cls); await saveTevTeams(E, list.concat([{ id: "t" + Date.now().toString(36), name: "Team " + (list.length + 1), members: [] }]), "Added a team \u2014 type its name and put students on it."); return; }
    if (act === "tevSwap") { busy["tevSwap" + E.key] = !busy["tevSwap" + E.key]; return; }
    if (act === "tevOpen") { busy["tevOpen" + E.key] = !busy["tevOpen" + E.key]; return; }
    if (act === "tevCheck") { await tevCheckNow(E); return; }
    if (act === "tevAward") {
      const top = topTeams(E, cls); if (!E.leg || !top.length || cls[topField(E)]) return;
      if (!confirm("Give the " + E.legName + " egg to everyone on " + top.map(t => t.name).join(" & ") + "?")) return;
      const ids = [...new Set(top.flatMap(t => t.members || []))], batch = writeBatch(db), f = legField(E);
      ids.forEach(id => { const st = students.find(x => x.id === id); if (st) batch.update(studentRef(id), { [f]: (Number(st[f]) || 0) + 1 }); });
      batch.update(classRef, { [topField(E)]: { at: new Date().toISOString(), teams: top.map(t => t.id) } });
      try { await batch.commit(); flash("\u{1F3C6} Gave the " + E.legName + " egg to " + ids.length + " students!"); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
      return;
    }
    return;
  }
  if (act === "doorsToggle") { const on = !cls.doorsOn; try { await updateDoc(classRef, { doorsOn: on }); flash("Saved \u2014 " + (DOOR_NAMES[SEASON.key] || "Daily Doors") + " is " + (on ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t change that \u2014 " + e.code); } return; }
  if (act === "doorApproveAll") {
    const w = waitingDoors(students, cls), batch = writeBatch(db), byS = {};
    w.forEach(r => { byS[r.s.id] = byS[r.s.id] || {}; byS[r.s.id]["doors." + r.date + "." + r.i + ".st"] = "ok"; });
    Object.keys(byS).forEach(id => batch.update(studentRef(id), byS[id]));
    try { await batch.commit(); flash("Saved \u2014 approved " + w.length + " door" + (w.length === 1 ? "" : "s") + "."); } catch (e) { flash("Couldn\u2019t save that \u2014 " + e.code); }
    return;
  }
  if (act === "saveDoorList" || act === "resetDoorList") {
    const lines = act === "resetDoorList" ? DOOR_DEFAULT.slice() : (document.getElementById("doorList").value || "").split("\n").map(x => x.trim()).filter(Boolean).slice(0, 30);
    if (!lines.length) { flash("Add at least one door."); return; }
    busy.doorEdit = true;
    try { await updateDoc(classRef, { doorList: lines }); flash("Saved \u2014 " + lines.length + " doors every day."); } catch (e) { flash("Couldn\u2019t save that \u2014 " + e.code); }
    return;
  }
  if (act === "saveDoorDay" || act === "clearDoorDay") {
    const d = busy.doorDay || azToday(); busy.doorEdit = true;
    const lines = (document.getElementById("doorDayList").value || "").split("\n").map(x => x.trim()).filter(Boolean).slice(0, 30);
    if (act === "saveDoorDay" && !lines.length) { flash("Add at least one door."); return; }
    try { await updateDoc(classRef, { ["doorDays." + d]: act === "clearDoorDay" ? null : lines }); flash("Saved \u2014 doors for " + d + "."); } catch (e) { flash("Couldn\u2019t save that \u2014 " + e.code); }
    return;
  }
  if (act === "hidePrizes") { prizeHidden = prizesOpen(); render(); return; }
  if (act === "pzEdit") {   // 🩹 Dec 3: fix a vault prize entry's name / link
    const sid = el.dataset.sid, i = Number(el.dataset.i), x = students.find(y => y.id === sid); if (!x || !(x.spinLog || [])[i]) return;
    const e = x.spinLog[i], name = prompt("Prize name for " + x.name + ":", String(e.prizeName || "").replace(/^(\u{1F48E}|\u{1F3C6})\s*/u, "")); if (name == null) return;
    const link = prompt("Order link (optional):", e.link || ""); if (link == null) return;
    const log = x.spinLog.map(y => Object.assign({}, y)), L = String(link).trim();
    log[i].prizeName = (e.src === "inc" ? "\u{1F3C6} " : "\u{1F48E} ") + String(name).trim().slice(0, e.src === "inc" ? 90 : 60); if (L) log[i].link = (/^https?:\/\//i.test(L) ? L : "https://" + L).slice(0, 500); else delete log[i].link; log[i].late = 1;
    await patch(sid, { spinLog: log }); flash("\u270F\uFE0F Prize updated for " + x.name + ".", true); return;
  }
  if (act === "vmAdd" || act === "vmNo") {   // 🩹 Dec 3: a vault prize that never reached the list
    const sid = el.dataset.sid, wk = el.dataset.wk, x = students.find(y => y.id === sid); if (!x) return;
    if (act === "vmNo") { try { await updateDoc(classRef, { ["vaultNoPrize." + sid + "_" + wk]: true }); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return; }
    let p = vaultPrizeFor(x, cls, wk); if (!p) return;
    const exact = p !== x.reward || (x.reward && x.reward.week === wk);   // that week's own prize was saved (not just their prize now)
    if (!exact) {   // 🩹 Dec 3: that week's prize wasn't saved: ask for it (their prize now is only the starting guess)
      const nm0 = prompt(x.name + "\u2019s prize for the week of " + wk + " wasn\u2019t saved. What was it? (Their prize now is filled in: change it if it was different.)", p.name || ""); if (nm0 == null) return;
      const lk0 = prompt("Order link for that prize (optional):", p.link || ""); if (lk0 == null) return;
      p = { name: String(nm0).trim(), link: String(lk0).trim() ? (/^https?:\/\//i.test(String(lk0).trim()) ? String(lk0).trim() : "https://" + String(lk0).trim()) : "" }; }
    const ent = { id: "prize", src: "reward", wk, late: 1, prizeName: "\u{1F48E} " + (p.name || "Vault reward (" + p.xp + " XP goal)"), at: new Date().toISOString() }; if (p.link) ent.link = String(p.link).slice(0, 500);
    try { await patch(sid, { spinLog: (x.spinLog || []).concat([ent]) }); flash("\u{1F381} Added " + x.name + "\u2019s vault prize to your Prize winners list.", true); } catch (e) { flash("Couldn\u2019t add it \u2014 " + (e.code || e.message)); }
    return;
  }
  if (act === "signOut") { await signOut(auth); return; }
  if (act.startsWith("mm")) { await mmAction(act, el); return; }
  if (act === "soloScreen") { soloScreenSync(students, cls); soloScreenOpenNow(); return; }
  if (act === "classView") { mode = "class"; render(); scrollTo({ top: 0 }); return; }
  if (act === "backConsole") { mode = "guide"; render(); return; }
  if (act === "testParty") { partyQueue.push({ text: "Ember unlocked the Crown!", sub: "5-day 120 XP streak", glyph: "\u{1F451}", pet: "\u{1F409}" }); if (!partyShowing) runParty(); return; }

  if (act === "saveSetup") {
    const name = document.getElementById("setClass").value.trim();
    if (!name) { flash("Give the class a name first."); return; }
    const goal = Math.max(10, Math.min(2000, Math.floor(Number(document.getElementById("setGoal").value) || 120)));
    try {
      await setDoc(classRef, { className: name, weekLabel: document.getElementById("setWeek").value.trim(), goal, recorded: five(false), createdAt: new Date().toISOString(), linksRequired: true });
      if (!myDir()) { const dir = { className: name, teacherName: "", teachers: [String(user.email).toLowerCase()] }; await saveClassDir(CLASS_ID, dir).catch(() => {}); ACCESS.classes.push(Object.assign({ id: CLASS_ID }, dir)); }
      mode = "guide";
    } catch (e) { flash("Couldn’t create the class — " + (e.code || e.message) + ". Check that your email is in firestore.rules."); }
    return;
  }
  if (act === "toggleHaunt") { await toggleHaunt(); return; }
  if (act === "hauntKeep") { busy.hauntAsk = false; await hauntOn(false); return; }
  if (act === "hauntFresh") { busy.hauntAsk = false; await hauntOn(true); return; }
  if (act === "hauntCancel") { busy.hauntAsk = false; render(); return; }
  if (act === "battleView") { mode = "battle"; render(); scrollTo({ top: 0 }); return; }
  if (act === "saveBoss") {
    try {
      await updateDoc(classRef, { bossHP: Math.max(10, Math.floor(Number(document.getElementById("gBossHP").value) || BOSS_START_HP)),
        bossDmg: Math.max(1, Math.floor(Number(document.getElementById("gBossDmg").value) || 50)) });
      flash("Saved the " + SEASON.boss + ".");
    } catch (e) { flash("Couldn’t save — " + e.code); }
    return;
  }
  if (act === "savePrize2") {
    const B = boss2Of(cls); if (!B) return; const v = (document.getElementById("prize2").value || "").trim().slice(0, 80);
    try { await updateDoc(classRef, { ["prize2." + B.key]: v || null }); flash("Saved \u2014 the banner prize is updated."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (act === "ghost2Ask") { busy.g2confirm = true; render(); return; }
  if (act === "ghost2No") { busy.g2confirm = false; render(); return; }
  if (act === "ghost2Give") {
    busy.g2confirm = false; const B = ghost2Pending(); if (!B) return;
    const pick = students.filter(s => s.companionId && (busy.g2pick || {})[s.id]); if (!pick.length) return;
    const batch = writeBatch(db), M = MOVES[B.mv];
    pick.forEach(s => batch.update(studentRef(s.id), { [B.eggs]: (Number(s[B.eggs]) || 0) + 1, [B.stu]: true }));
    batch.update(classRef, { [B.flag]: true, [B.key + "2At"]: new Date().toISOString(), [B.key + "2Count"]: pick.length });
    try { await batch.commit(); busy.g2pick = null; flash("Saved \u2014 " + pick.length + " student" + (pick.length === 1 ? "" : "s") + " got a " + B.boss + " egg, the " + B.badgeName + " badge and " + M.name + "!");
      partyQueue.push({ text: "The " + B.boss + " is beaten AGAIN!", sub: B.boss + " eggs \u00b7 " + M.name + " \u00b7 Sparkle " + B.boss + " sidekick!", glyph: B.icon, pet: "\u{1F3C6}" }); if (!partyShowing) runParty(); }
    catch (e) { flash("Couldn\u2019t give the rewards \u2014 " + (e.code || e.message)); }
    return;
  }
  if (act === "newBoss") {
    if (!busy.confirmBoss) { busy.confirmBoss = true; render(); return; }
    busy.confirmBoss = false;
    const nb = bossState(cls, students), wl = nb.wall ? { wallMark: 0, wallAt: nb.wall.built, wallAbs: nb.wall.built - nb.wall.left } : {};   // a standing snow wall stays up
    if (nb.shield) Object.assign(wl, { shieldBuilt: nb.shield.left, shieldAt: nb.shield.left, shieldAbs: 0, shieldMark: 0 });   // 🥚 a standing Egg Shield stays up; what the old one soaked up doesn't count against the new Hoppalotl
    const startAtk = {}; students.forEach(s => { startAtk[s.id] = Number(s.attackTotal) || 0; });   // who attacks this one (2nd Ghost-olotl rewards)
    try { await updateDoc(classRef, Object.assign({ bossHP: BOSS_START_HP, bossBase: nb.total, bossBaseHits: nb.totalHits, bossHealed: 0, bossSummonedAt: new Date().toISOString(), bossStartAtk: startAtk }, wl)); flash("Saved — a new " + SEASON.boss + " appears!"); } catch (e) { flash("Couldn’t summon — " + e.code); }
    return;
  }
  if (act === "saveClass") {
    try {
      await updateDoc(classRef, { className: document.getElementById("gClass").value.trim(), weekLabel: document.getElementById("gWeek").value.trim(),
        goal: Math.max(10, Math.min(2000, Math.floor(Number(document.getElementById("gGoal").value) || 120))),
        lunchCutoff: document.getElementById("gLunch").value || "12:00" });
      flash("Saved.");
    } catch (e) { flash("Couldn’t save — " + e.code); }
    return;
  }
  if (act === "pasteOpen") { busy.paste = true; busy.pasteDay = null; render(); const b = document.getElementById("pasteBox"); if (b) b.focus(); return; }
  if (act === "pasteClose") { busy.paste = false; render(); return; }
  if (act === "recessStart" || act === "recessStop") {   // 🔔 Nebble Recess (Nov 9)
    const up = recessAction(act, cls); if (!up) return;
    try { await updateDoc(classRef, up); flash(act === "recessStart" ? "\u{1F514} Nebble Recess is on for 10 minutes!" : "Nebble Recess ended."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (["party60Start", "party60Stop", "party120On", "party120Off"].includes(act)) {
    const up = partyAction(act, cls, students); if (!up) return;
    try { await updateDoc(classRef, up); flash({ party60Start: "\u{1F388} The 60 XP Party is on for 10 minutes!", party60Stop: "60 XP Party ended.", party120On: "\u{1F38A} The VIP Party is on for 10 minutes!", party120Off: "VIP Party turned off." }[act]); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (act === "miniStart" || act === "miniEnd" || act === "miniReadX2") {
    const up = miniAction(act, el, cls); if (!up) return;
    try { await updateDoc(classRef, up); flash(act === "miniReadX2" ? "Saved \u2014 Reading XP " + (up["mini.readX2"] ? "counts double" : "counts normally") + " for event tickets." : act === "miniEnd" ? "Mini event ended." : "\u{1F3AA} The mini event is on! Students see it on My Companion."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (["snackStart", "snackStop", "snackEnd", "targetStart", "targetReveal", "targetStop", "visitorToggle", "tickerToggle"].includes(act)) {
    const up = surpriseAction(act, students, cls); if (!up) return;
    try { await updateDoc(classRef, up); flash({ snackStart: "\u{1F36A} Snack dropped! Every companion is hungry.", snackStop: "Snack Drop cleared.", snackEnd: "\u23F9\uFE0F Snack time is over! Students who reached it can still feed their companion.", targetStart: "\u{1F3AF} Secret Target started! Paste XP later, then tap Reveal.", targetReveal: "\u{1F389} Revealed! The number was " + (cls.target && cls.target.n) + ".", targetStop: "Secret Target cancelled.", visitorToggle: "Saved.", tickerToggle: "Saved." }[act]); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (act === "passStep") { const v = Number(el.dataset.v) || 25; try { await updateDoc(classRef, { passStep: v }); flash("Saved \u2014 Season Pass tiers are now " + v + " points each (" + v * 20 + " to finish)."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "passToggle") { try { await updateDoc(classRef, { passOff: !cls.passOff }); flash("Saved \u2014 Season Pass " + (cls.passOff ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "kindToggle") { try { await updateDoc(classRef, { kindOff: !cls.kindOff }); flash("Saved \u2014 Kindness Board " + (cls.kindOff ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "soloToggle") { const k = soloCfg(cls); try { await updateDoc(classRef, { [k.sw]: !cls[k.sw] }); flash(cls[k.sw] ? "\u{1F47B} Back to the " + k.bossName + " battle." : k.icon + " Solo " + k.name + " is on! Students see their " + k.where + " on the " + k.tabName + " tab.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return; }
  if (act === "soloRecipe") {
    const r = {}; SOLO_BREW.ing.concat([SOLO_GOAL]).forEach(g => { r[g.k] = Math.max(0, Math.min(9, Math.round(Number((document.getElementById("soloR-" + g.k) || {}).value) || 0))); });
    if (!Object.values(r).some(Boolean)) { flash("The recipe needs at least one ingredient."); return; }
    try { await updateDoc(classRef, { ["soloRecipe." + azToday()]: r }); flash("Saved today\u2019s recipe.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } return;
  }
  if (act === "rgHide") { rgHidden = rgWaiting(students, cls).length; render(); return; }
  if (act === "rgFill") {
    const name = document.getElementById("rgFillName").value.trim(), sub = document.getElementById("rgFillSub").value, xp = document.getElementById("rgFillXp").value;
    busy.rgDraft = busy.rgDraft || {};
    students.forEach(x => { const d = busy.rgDraft[x.id] = Object.assign({}, busy.rgDraft[x.id] || {}); if (name) d.name = name; if (sub) d.sub = sub; if (xp) d.xp = xp; });
    flash("Filled every row. Change any you want, then click Save.", true); { const w = document.getElementById("rgUnsaved"); if (w) w.style.display = ""; } return;
  }
  if (act === "rgWk") { busy.rgNext = el.dataset.v === "next"; busy.rgDraft = {}; render(); return; }
  if (act === "rgSave" && busy.rgNext) {   // 🗓️ Dec 16: next week's prizes → reward.next (moves in when that week starts)
    const wk = addDays(weekKey(cls), 7), up = []; let bad = [];
    students.forEach(x => {
      const a = document.getElementById("rgSub-" + x.id); if (!a) return;
      const sub = a.value, xp = Math.round(Number(document.getElementById("rgXp-" + x.id).value) || 0), name = document.getElementById("rgName-" + x.id).value.trim().slice(0, 40);
      const le = document.getElementById("rgLink-" + x.id); let link = le ? le.value.trim().slice(0, 500) : "";
      if (link && !/^https?:\/\//i.test(link)) link = "https://" + link.replace(/^\/+/, "");
      const old = x.reward && x.reward.next && x.reward.next.week === wk ? x.reward.next : null;
      let nw = null;
      if (xp > 0) { if (!sub) { bad.push(x.name); return; } nw = { week: wk, sub, xp, name, setAt: old && old.name === name && (old.link || "") === link && old.setAt ? old.setAt : new Date().toISOString() }; if (link) nw.link = link; if (sub === "all" && xp === weekGoalAt(cls, wk)) nw.xpAuto = true; }   // 🗓️ an All-subjects goal she didn't change follows that week's own goal
      if (JSON.stringify(nw) === JSON.stringify(old) || (!nw && !old)) return;
      up.push([x, nw]);
    });
    if (bad.length) { flash("Pick a subject (or All subjects) for: " + bad.join(", ")); return; }
    busy.rgDraft = {};
    if (!up.length) { flash("Nothing changed.", true); render(); return; }
    const batch = writeBatch(db);
    up.forEach(([x, nw]) => { if (x.reward) batch.update(studentRef(x.id), { "reward.next": nw || deleteField() }); else batch.update(studentRef(x.id), { reward: { week: "", sub: "", xp: 0, name: "", given: false, next: nw } }); x.reward = Object.assign({}, x.reward || {}, { next: nw || undefined }); });
    try { await batch.commit(); flash("\u{1F5D3}\uFE0F Saved next week\u2019s rewards for " + up.length + " student" + (up.length === 1 ? "" : "s") + ". They move into the vault when that week starts.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if (act === "rgSave") {
    const wk = weekKey(cls), batch = writeBatch(db); let n = 0, bad = [];
    students.forEach(x => {
      const a = document.getElementById("rgSub-" + x.id); if (!a) return;
      const sub = a.value, xp = Math.round(Number(document.getElementById("rgXp-" + x.id).value) || 0), name = document.getElementById("rgName-" + x.id).value.trim().slice(0, 40);
      const old = rewardFor(x, cls), le = document.getElementById("rgLink-" + x.id); let link = le ? le.value.trim().slice(0, 500) : "";
      if (link && !/^https?:\/\//i.test(link)) link = "https://" + link.replace(/^\/+/, "");
      let nw = null;
      if (xp <= 0 && old && link) nw = { week: wk, sub: "", xp: 0, name: "", given: false, link };   // clearing this week's reward keeps the link for later weeks (rewardFor ignores xp 0)
      if (xp > 0) { if (!sub) { bad.push(x.name); return; } nw = { week: wk, sub, xp, name, given: !!(old && old.given && old.sub === sub && old.xp === xp) }; if (link) nw.link = link; if (sub === "all" && xp === weekGoalAt(cls, wk)) nw.xpAuto = true; if (old && old.needPic && old.name === name && (old.link || "") === link) nw.needPic = true;
        if (old && old.name === name && (old.link || "") === link) { if (old.setAt) nw.setAt = old.setAt; } else nw.setAt = new Date().toISOString(); }   // when she last chose this prize (the last one set wins)
      const same = (a, b) => JSON.stringify(a && Object.keys(a).sort().reduce((o, k) => (o[k] = a[k], o), {})) === JSON.stringify(b && Object.keys(b).sort().reduce((o, k) => (o[k] = b[k], o), {}));
      if (same(nw, old && Object.assign({}, old, { hist: undefined })) || (!nw && !old)) return;   // (the kept earlier weeks don't count as a change)
      if (!nw && !old) return;   // an old week's reward: leave it
      if (nw && x.reward) { const hs = keepHist(x.reward.week && x.reward.week < wk ? x.reward : { hist: x.reward.hist }, wk); if (Object.keys(hs).length) nw.hist = hs; }   // 🩹 Dec 3: keep earlier weeks' prizes
      if (nw && x.reward && x.reward.next && x.reward.next.week > wk) nw.next = x.reward.next;   // 🗓️ keep next week's prize she already set up
      batch.update(studentRef(x.id), { reward: nw }); x.reward = nw; n++;
    });
    if (bad.length) { flash("Pick a subject (or All subjects) for: " + bad.join(", ")); return; }
    busy.rgDraft = {};
    if (!n) { flash("Nothing changed.", true); render(); return; }
    try { await batch.commit(); flash("Saved weekly rewards for " + n + " student" + (n === 1 ? "" : "s") + ".", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  /* ✋ Dec 16 (Ms. Ariana): a student's prize pick isn't okay. She types why; the student's screen shows her reason until they pick a
     different prize (prizeNo, cleared by their next pick). The rejected prize comes out of the vault so it can't be won by mistake. */
  if (act === "prizeNo") { const x = students.find(y => y.id === el.dataset.sid); if (!x) return;
    const q = x.prizeReq || {}, R = x.reward || {}, wk = weekKey(cls), what = q.name || R.name || "that prize";
    const why = prompt("Why won\u2019t \u201C" + what + "\u201D work for " + x.name + "? (they\u2019ll see this and pick a different prize)", "It costs more than $20. Please pick something under $20."); if (why == null) return;
    const up = { prizeNo: { wk: q.wk || wk, reason: String(why).trim().slice(0, 200) || "Please pick a different prize.", name: String(what).slice(0, 40), at: new Date().toISOString() } };
    if (q.wk && !q.used) up["prizeReq.used"] = true;   // a pick that hasn't moved in yet never will
    if (R.week === wk) { up["reward.name"] = ""; up["reward.link"] = deleteField(); up["reward.setAt"] = deleteField(); up["reward.needPic"] = deleteField(); }   // their pick is out of this week's vault
    if (R.next && q.link && R.next.link === q.link) up["reward.next"] = deleteField();
    try { await updateDoc(studentRef(x.id), up); flash("\u270B Sent. " + x.name + " will see your reason and pick a different prize.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return; }
  if (act === "rgGiven") { const x = students.find(y => y.id === el.dataset.id); if (!x || !x.reward) return; try { await updateDoc(studentRef(x.id), { "reward.given": true }); x.reward = Object.assign({}, x.reward, { given: true }); flash("✅ Marked as given.", true); } catch (e) { flash("Couldn’t save — " + (e.code || e.message)); } render(); return; }
  if (act === "feederMake") {
    const a = new Uint8Array(18); crypto.getRandomValues(a); const key = [...a].map(b => b.toString(16).padStart(2, "0")).join("");
    try { await setDoc(feederKeyRef, { key, at: new Date().toISOString() }); } catch (e) { flash("Couldn\u2019t make the feeder \u2014 " + (e.code || e.message) + ". Did you update the Firebase rules?"); return; }
    busy.feeder = feederLink({ key, apiKey: firebaseConfig.apiKey, project: firebaseConfig.projectId, cls: CLASS_ID }); render(); return;
  }
  if (act === "feederHide") { busy.feeder = null; render(); return; }
  if (act === "xpChk") { busy.xpChk = !busy.xpChk; render(); if (busy.xpChk) setTimeout(() => { const c = document.getElementById("xpChkCard"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); return; }
  if (act === "xpSync" || act === "xpSyncAll") { const L = xpCheck() || [], pick = act === "xpSync" ? L.filter(x => x.st.id === el.dataset.sid) : L;
    const k = pick.filter(x => x.days.some(d => !d.lock)).length; if (!k) return flash("Nothing to change.");
    if (!confirm("Copy Timeback\u2019s numbers over the Keep\u2019s for " + (act === "xpSync" ? pick[0].st.name : k + " students") + "? (Excused rings stay excused. Full-credit days stay.)")) return;
    return xpSync(pick); }
  if (act === "livePull") {
    if (!live) return flash("The live feed isn\u2019t connected, so there\u2019s nothing to re-pull.");
    if (liveBusy) return flash("Live XP is saving right now. Try again in a few seconds.");
    const today = azToday(); let y = addDays(today, -1); while ([0, 6].includes(new Date(y + "T12:00:00").getDay())) y = addDays(y, -1);
    const P = liveData(), have = P && P.days ? [y, today].filter(x => P.days[x]) : [];
    if (!have.length) return flash("The live feed doesn\u2019t have yesterday or today right now. Make sure the CK Feeder tab on Timeback is open, then try again.");
    livePullForce = have; liveSaved = null;
    try { await autoLive(); } finally { livePullForce = null; }
    return flash("\u{1F504} Re-pulled " + have.map(x => new Date(x + "T12:00:00").toLocaleDateString("en-US", { weekday: "long" })).join(" + ") + " from the live feed" + (liveSaved ? ": " + liveSaved.n + " student" + (liveSaved.n === 1 ? "" : "s") + " updated." : ". Everything already matched."), true);
  }
  if (act === "liveToggle") { try { await updateDoc(classRef, { liveOff: !cls.liveOff }); flash("Saved \u2014 live XP " + (cls.liveOff ? "on" : "paused") + "."); if (cls.liveOff) setTimeout(autoLive, 1500); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "pasteMorning") {
    const rows = parsePasted(busy.pasteText || ""); if (!rows.length) return;
    const t = azNow(), [h, m] = MQ_CUTOFF.split(":").map(Number), wd = new Date().getDay();
    if (wd === 0 || wd === 6) { flash("Morning data is only for school days."); return; }
    if (t.h * 60 + t.m >= h * 60 + m) { flash("\u23F0 It\u2019s after the " + MQ_CUTOFF + " am morning cutoff \u2014 this wasn\u2019t saved as morning data (use it as lunch or end-of-day data instead)."); return; }
    const date = azToday(), best = {};
    rows.forEach(r => { const st = matchStudent(r.name); if (st && (best[st.id] == null || r.completed > best[st.id])) best[st.id] = r.completed; });
    const ids = Object.keys(best); if (!ids.length) { flash("None of those names matched your roster."); return; }
    let doorN = 0; const doorSave = {};
    const batch = writeBatch(db); ids.forEach(id => { const up = { ["xpHist." + date + ".mo"]: best[id] };
      // ☀️ Nov 17: the "XP Before School" door opens from this morning number too
      const st = students.find(x => x.id === id);
      if (st && doorsLive(cls)) { const h = Object.assign({}, st.xpHist || {}); h[date] = Object.assign({}, h[date] || {}, { mo: best[id] });
        const a = autoDoors(Object.assign({}, st, { xpHist: h }), cls, date, {}, 0); if (a) { up.doors = a.doors; doorSave[id] = a.doors; doorN += a.n; } }
      batch.update(studentRef(id), up); });
    try { await batch.commit(); busy.paste = false; busy.pasteText = ""; busy.pasteDay = null;
      ids.forEach(id => { const st = students.find(x => x.id === id); if (st) { st.xpHist = Object.assign({}, st.xpHist || {}); st.xpHist[date] = Object.assign({}, st.xpHist[date] || {}, { mo: best[id] }); if (doorSave[id]) st.doors = doorSave[id]; } });
      { const fill = surpriseBaseFill(students, cls); if (fill) try { await updateDoc(classRef, fill); } catch (e) {} }
      const n = ids.filter(id => best[id] >= 10).length; flash("\u{1F305} Saved morning XP for " + ids.length + " student" + (ids.length === 1 ? "" : "s") + " \u2014 " + n + " unlocked Morning Quests!" + (doorN ? " \u{1F6AA} " + doorN + " “before school” door" + (doorN === 1 ? "" : "s") + " opened." : "")); }
    catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return;
  }
  if (act === "pasteLunch" || act === "pasteDay") {
    const rows = parsePasted(busy.pasteText || ""); if (!rows.length) return;
    const mpd = act === "pasteDay" ? morningPasteDay() : null, pd = busy.pasteDay != null ? busy.pasteDay : mpd != null ? mpd : day;
    if (pd !== day && pd >= 0 && pd <= 4) day = pd;   // the console moves to the day the data was saved on
    const up = { kind: act === "pasteLunch" ? "lunch" : "day", day: pd, file: "pasted data", rows, nameKey: "name", xpKey: "completed", guideKey: null };
    busy.lastUpload = up; busy.paste = false; busy.pasteText = ""; busy.pasteDay = null;
    await sendUpload(up); return;
  }
  if (act === "lateCancel") { busy.lunchLate = null; render(); return; }
  if (act === "lateAsDay") { const up = Object.assign({}, busy.lunchLate, { kind: "day" }); busy.lunchLate = null; busy.lastUpload = up; await applyUpload(up); return; }
  if (act === "tradeToggle") {
    const v = tradeOpen(cls) ? "closed" : "open";
    try { await updateDoc(classRef, { tradeOverride: v, tradeOff: false }); flash("Saved \u2014 trading " + (v === "open" ? "OPEN for everyone. Set the Trading menu back to \u201cOn schedule\u201d to follow the normal hours." : "closed.")); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (act === "arenaToggle") {
    const v = arenaOpen(cls) ? "closed" : "open";
    try { await updateDoc(classRef, { arenaOverride: v }); flash("Saved \u2014 arena " + (v === "open" ? "OPEN for everyone. Set the menu back to \u201cOn schedule\u201d to follow the normal hours." : "closed.")); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (act === "eggAllCancel") { busy.eggAll = false; render(); return; }
  if (act === "eggAll") {
    if (!busy.eggAll) { busy.eggAll = true; render(); return; }
    busy.eggAll = false;
    const batch = writeBatch(db), list = students.filter(x => x.companionId);
    list.forEach(x => batch.update(studentRef(x.id), { bonusPulls: (Number(x.bonusPulls) || 0) + 1 }));
    try { await batch.commit(); flash("Saved \u2014 sent a free egg to all " + list.length + " students!"); } catch (e) { flash("Couldn\u2019t send the eggs \u2014 " + e.code); }
    return;
  }
  if (act === "saveDuck") { try { await updateDoc(classRef, { duckStart: document.getElementById("duckStart").value || null }); flash("Saved the Duckarune event dates."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "toggleDuck") { try { await updateDoc(classRef, { duckOff: !cls.duckOff }); flash("Saved \u2014 Duckarune event " + (cls.duckOff ? "on" : "off") + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "saveRoomStart") { const v = document.getElementById("roomStart").value; if (!v) return; try { await updateDoc(classRef, { roomStart: v }); flash("Saved \u2014 Comfort Points count from " + v + "."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "saveCollStart") { try { await updateDoc(classRef, { collectorStart: document.getElementById("collStart").value || null }); flash("Saved the collector start date."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "rewardsFinished") { busy.rewardsFinished = !busy.rewardsFinished; render(); return; }
  if (act === "saveFastRing") { const v = Math.max(1, Math.floor(Number(document.getElementById("fastRing").value) || FAST_RING)); try { await updateDoc(classRef, { fastRing: v }); flash("Saved \u2014 the Fast Math Ring closes at " + v + " FastMath XP."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "duckMore") { busy.duckMore = !busy.duckMore; return; }
  if (act === "rosLoad") { busy.rosterMsg = null; try { busy.roster = { list: await rosterList(), seats: await seatsOnce().catch(() => []) }; } catch (e) { busy.rosterMsg = { bad: true, text: rosErr(e, "load the emails") }; } render(); return; }
  if (act === "mcSave") {   // 👩‍🏫 class name + teacher name
    const name = (document.getElementById("mcName").value || "").trim().slice(0, 48), tn = (document.getElementById("mcTeacher").value || "").trim().slice(0, 30);
    try { await updateDoc(classRef, { className: name || (cls && cls.className) || "", teacherName: tn }); await saveClassDir(CLASS_ID, { className: name || CLASS_ID, teacherName: tn }).catch(() => {});
      const d = myDir(); if (d) { d.className = name; d.teacherName = tn; } if (cls) { cls.teacherName = tn; cls.className = name || cls.className; }
      flash("Saved \u2014 students now see " + (tn || "the teacher") + ".", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if (act === "ncCreate") {   // 🏫 admins: a new class
    const name = (document.getElementById("ncName").value || "").trim().slice(0, 48), tn = (document.getElementById("ncTeacher").value || "").trim().slice(0, 30);
    const emails = [...new Set((document.getElementById("ncEmails").value || "").split(/[\s,;]+/).map(x => x.trim().toLowerCase()).filter(Boolean))];
    if (!name) return flash("Give the class a name first.");
    if (!emails.length || emails.some(e => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))) return flash("Add the teacher\u2019s Google email (the one they sign in with).");
    const id = (name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 28) || "class") + "-" + Math.random().toString(36).slice(2, 6);
    const now = new Date().toISOString(), dir = { className: name, teacherName: tn, teachers: emails, createdAt: now };
    try { await createClass(id, dir, { className: name, teacherName: tn, weekLabel: "", goal: 120, recorded: five(false), createdAt: now, linksRequired: true });
      ACCESS.classes.push(Object.assign({ id }, dir)); ACCESS.classes.sort((a, b) => String(a.className).localeCompare(String(b.className)));
      flash("Created \u201c" + name + "\u201d. " + emails.join(", ") + " can now open it from the console (they sign in with Google).", true); }
    catch (e) { flash("Couldn\u2019t create the class \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if (act === "demoOpen") {   // 🎮 copy the class settings for the demo page, start it fresh, open it in a new tab
    try { localStorage.setItem("ck-demo-class", JSON.stringify(cls || {})); localStorage.removeItem("ck-demo-db"); } catch (e) {}
    window.open("demo.html", "_blank"); return;
  }
  if (act === "loadAdmins") { busy.adminMsg = null; try { busy.admins = await withTimeout(adminList()); } catch (e) { busy.adminMsg = { bad: true, text: adminErr(e) }; } render(); return; }
  if (act === "addAdmin") {
    const em = (document.getElementById("newAdmin").value || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { busy.adminMsg = { bad: true, text: "That doesn\u2019t look like an email address. Type the Google email they sign in with." }; render(); return; }
    busy.adminMsg = { text: "Adding " + em + "\u2026" }; render();
    try { await withTimeout(setAdmin(em, true)); busy.admins = await adminList(); busy.adminMsg = { text: "\u2705 " + em + " is now an admin. They can open the console and sign in with Google." }; }
    catch (e) { busy.adminMsg = { bad: true, text: adminErr(e) }; }
    render(); return;
  }
  if (act === "rosKick") {   // 🚪 sign out every personal-link computer (Google sign-in only from now on)
    if (!busy.rosKickSure) { busy.rosKickSure = true; render(); return; }
    busy.rosKickSure = false;
    try { const n = await removeLinkSeats(); busy.rosterMsg = { text: "\u{1F6AA} Signed out " + n + " personal-link computer" + (n === 1 ? "" : "s") + ". Students now sign in with Google." }; }
    catch (e) { busy.rosterMsg = { bad: true, text: rosErr(e, "sign out the personal links") }; }
    render(); return;
  }
  if (act === "rosCancel") { busy.rosterPreview = null; render(); return; }
  if (act === "rosSave") {
    const P = busy.rosterPreview; if (!P || !P.pairs || !(P.pairs.length || (P.addNew && P.news.length))) return;
    if (busy.rosterSaving) return; busy.rosterSaving = true; busy.rosterMsg = { text: "Saving\u2026" }; render();
    const slow = setTimeout(() => { if (!busy.rosterSaving) return; busy.rosterMsg = { text: "Still saving\u2026 (slow internet?) It finishes on its own \u2014 press \u21bb Refresh in a minute to check." }; render(); }, 8000);
    try { const cur = busy.roster ? busy.roster.list : await rosterList(), sids = new Set(P.pairs.map(p => p[0])), emails = new Set(P.pairs.map(p => p[1]));
      const removes = cur.filter(x => (sids.has(x.sid) || emails.has(x.email)) && !P.pairs.some(p => p[0] === x.sid && p[1] === x.email)).map(x => x.email);
      // ➕ new students first (a new class's roster), then everyone's email
      if (P.addNew && P.news.length) { const batch = writeBatch(db), base = students.length;
        P.news.forEach(([nm, em], i) => { const ref = newStudentRef(), st = blankStudent(nm, base + i); batch.set(ref, st); P.pairs.push([ref.id, em, nm]); });
        await batch.commit(); }
      await rosterSave(P.pairs, removes); busy.rosterPreview = null;
      busy.roster = { list: await rosterList(), seats: await seatsOnce().catch(() => []) };
      busy.rosterMsg = { text: "\u2705 Saved \u2014 " + P.pairs.length + " student" + (P.pairs.length === 1 ? "" : "s") + " can now sign in with Google." }; }
    catch (e) { busy.rosterMsg = { bad: true, text: rosErr(e, "save") }; }
    clearTimeout(slow); busy.rosterSaving = false; render(); return;
  }
  if (act === "clubCancel") { busy.clubPreview = null; render(); return; }
  // 🌳 Dec 8: switch the club season (fall clubs ↔ January clubs). Only changes what shows; nobody's progress is touched.
  if (act === "clubSeason") { const v = el.dataset.v === "jan" ? "jan" : "fall";
    if (v === "jan" && !confirm("Switch to the January clubs? Students will see the 10 new clubs, and you'll choose everyone's clubs again. Everything from this quarter stays saved.")) return;
    try { await updateDoc(classRef, { clubSeason: v }); cls.clubSeason = v; flash(v === "jan" ? "\u2744\uFE0F January clubs are on!" : "\u{1F342} Back to the fall clubs.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); } render(); return; }
  if (act === "clubList") { busy.clubList = !busy.clubList; return; }
  if (act === "clubPickOpen") { busy.clubPick = !busy.clubPick; return; }
  if (act === "clubSave") {
    const P = busy.clubPreview; if (!P || !P.ups.length) return;
    try { for (let i = 0; i < P.ups.length; i += 400) { const batch = writeBatch(db); P.ups.slice(i, i + 400).forEach(([id, d]) => batch.update(studentRef(id), d)); await batch.commit(); }
      flash("Saved \u2014 " + P.ups.length + " student" + (P.ups.length === 1 ? "" : "s") + " got new club stickers!", true); busy.clubPreview = null; }
    catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if (act === "calAdd") {
    const o = calendarEdit("add", el, cls); if (!o) return; if (o.err) return flash(o.err);
    try { await updateDoc(classRef, { offDays: o }); cls.offDays = o; flash("Saved \u2014 break added to the school calendar.", true); excuseSoon(); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if (act === "wkgSave") {
    const id = (document.getElementById("wkgWho") || {}).value, xp = Math.round(Number((document.getElementById("wkgXp") || {}).value) || 0), cg = weekGoal(cls);
    if (!id) return flash("Pick a student first.");
    if (!(xp >= 30 && xp < cg)) return flash("Type a weekly goal between 30 and " + (cg - 1) + " XP (the class goal is " + cg + ").");
    await patch(id, { wkGoal: xp }); flash("Saved \u2014 " + esc((sOf(id) || {}).name || "") + "\u2019s weekly goal is " + xp + " XP (rings " + ringDay(sOf(id), cls) + " a day).", true); return;
  }
  if (act === "pjWinOpen" || act === "pjWinClose") {   // 🚀 open the Planet JP launch window now for the whole class (Nov 9)
    const now = pjMinsNow(), len = (document.getElementById("pjWinLen") || {}).value || "60", all = !!(document.getElementById("pjWinAll") || {}).checked;
    const w = act === "pjWinClose" ? { d: azToday(), from: 0, to: 0 } : { d: azToday(), from: now, to: len === "late" ? 15 * 60 + 30 : Math.min(23 * 60, now + Number(len)), all: all ? 1 : 0 };
    try { await updateDoc(classRef, { pjWin: w }); cls.pjWin = w; flash(act === "pjWinClose" ? "Saved \u2014 the extra launch window is closed." : "Saved \u2014 \u{1F680} the launch window is open now!", true); } catch (e) { flash("Couldn\u2019t save (" + (e.code || e.message) + ").", false); }
    render(); return;
  }
  if (act === "nebFreeOn" || act === "nebFreeOff") {   // 🎁 free starter Nebble (Nov 9)
    try { await updateDoc(classRef, { nebFree: { on: act === "nebFreeOn", at: new Date().toISOString() } }); flash(act === "nebFreeOn" ? "\u{1F381} The free starter Nebble is on! Students see it next time they open their Keep." : "Free starter Nebble turned off."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (act === "pjToggle") {
    const on = !(cls && cls.planetOn);
    try { await updateDoc(classRef, { planetOn: on }); cls.planetOn = on; flash(on ? "Saved \u2014 \u{1F680} Planet JP is on! The launch bar shows on school days." : "Saved \u2014 Planet JP is off.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if (act === "vwWeek") { busy.vwBack = Math.max(0, Math.min(12, (busy.vwBack == null ? 1 : Number(busy.vwBack)) + Number(el.dataset.d))); return render(); }   // Nov 19: 0 = this week
  if (act === "vwCopy") { const wk = addDays(weekKey(cls), -7 * (Number(busy.vwBack) || 1));
    const txt = students.filter(x => x.companionId && !x.isTeacher && (x.vault || {})[wk] === "open").map(x => x.fullName || x.name).join("\n");
    try { await navigator.clipboard.writeText(txt); el.textContent = "Copied!"; setTimeout(render, 1400); } catch (e) { prompt("Copy these names:", txt); } return; }
  if (act === "kdPass") {   // 🎟️ Nov 15: let a student into the Kingdom this week without the vault
    const on = el.dataset.on === "1", sid = on ? ((document.getElementById("kdPassPick") || {}).value || "") : el.dataset.sid, wk = weekKey(cls);
    if (!sid) { flash("Pick a student first."); return; }
    try { await updateDoc(classRef, { ["kdPass." + wk + "." + sid]: on ? true : deleteField() });
      cls.kdPass = Object.assign({}, cls.kdPass || {}); cls.kdPass[wk] = Object.assign({}, cls.kdPass[wk] || {}); if (on) cls.kdPass[wk][sid] = true; else delete cls.kdPass[wk][sid];
      const nm = (students.find(x => x.id === sid) || {}).name || "They"; flash(on ? "\u{1F39F}\uFE0F " + nm + " can go to the Axolotl Kingdom this week." : "Pass taken back."); }
    catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); }
    return render();
  }
  if (act === "kd2Toggle") { const on = !cls.kd2On; try { await updateDoc(classRef, { kd2On: on }); cls.kd2On = on; flash(on ? "\u{1F420} Kingdom part 2 is on for students." : "Kingdom part 2 is off for students."); } catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); } return render(); }
  if (act === "kdToggle") {
    const on = !(cls && cls.kdOn);
    try { await updateDoc(classRef, { kdOn: on }); cls.kdOn = on; flash(on ? "Saved \u2014 \u{1F30A} the Axolotl Kingdom is on!" : "Saved \u2014 the Kingdom is off.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if (act === "axoToggle") {
    const on = !(cls && cls.axoOn), up = on ? { axoOn: true, axoFrom: azToday() } : { axoOn: false };
    try { await updateDoc(classRef, up); Object.assign(cls, up); flash(on ? "Saved \u2014 \u{1FAE7} Bubble\u2019s Baby is on! Feeds count from today." : "Saved \u2014 Bubble\u2019s Baby is off.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    render(); return;
  }
  if (act === "axoList") { busy.axoList = !busy.axoList; return; }
  if (act === "shopMin") { shopMin = !shopMin; try { localStorage.setItem("ck-shopmin", shopMin ? "1" : "0"); } catch (e) {} return render(); }
  if (act === "hitsMin") { hitsMin = !hitsMin; try { localStorage.setItem("ck-hitsmin", hitsMin ? "1" : "0"); } catch (e) {} return render(); }
  if (act === "hitsAll") { busy.hitsAll = !busy.hitsAll; return render(); }
  if (act === "seenIdeas") { busy.seenIdeas = !busy.seenIdeas; return; }
  if (act === "subRuleOpen") { busy.subRuleOpen = !busy.subRuleOpen; return; }
  if (act === "goalOpen") { busy.goalOpen = !busy.goalOpen; return; }
  if (act === "shopAll") { busy.shopAll = !busy.shopAll; render(); return; }
  if (act === "cornToPresents") {   // 🌽→🎁 Dec 3: Gobble-Palooza off, Jingle Jam on, balances kept (no student is written)
    if (!(cls && cls.gobble)) return;
    const b = bossState(cls, students);
    try { await updateDoc(classRef, { jingle: true, gobble: false, haunt: false, jingleSince: azToday(), jingleAuto: JINGLE_FROM.slice(0, 4), gobbleAuto: GOBBLE_FROM.slice(0, 4) + "-done",
        bossHP: 8000, bossBase: b.total, bossBaseHits: b.totalHits, bossHealed: 0 });
      flash("\u{1F381} Jingle Jam is on. Everyone kept their balance: their corn is now presents.", true); }
    catch (e) { flash("Couldn\u2019t switch \u2014 " + (e.code || e.message)); }
    return;
  }
  if (act === "gsOutfitDone") { try { await updateDoc(classRef, { "gshow.outfitDone": true }); flash("Checked off!", true); } catch (e) { flash("Couldn’t save — " + (e.code || e.message)); } return; }
  if (act === "gsToggle" || act === "gsDates" || act === "gsReset" || act === "gsLook" || act === "gsGift" || act === "gsElf") {
    el._students = students; const up = gshowAction(act, el, cls); if (!up) return;
    if (act === "gsGift") { try { await updateDoc(studentRef(up.student[0]), up.student[1]); const x = students.find(y => y.id === up.student[0]); if (x) x.gs = up.student[1].gs; flash(up.pres ? "\u{1F381} Added " + up.n + " presents" + (x ? " for " + x.name : "") + "." : "\u{1F381} Gave " + up.n + " free round" + (up.n === 1 ? "" : "s") + (x ? " to " + x.name : "") + ".", true); render(); } catch (e) { flash("Couldn’t save — " + (e.code || e.message)); } return; }
    try { if (up.cls) await updateDoc(classRef, up.cls); if (up.student) await updateDoc(studentRef(up.student[0]), up.student[1]);
      flash(act === "gsElf" ? (up.cls["gshow.elf"] ? "\u{1F9DD} Elf Helpers are on." : "Elf Helpers are off.") : act === "gsLook" ? "Saved — the Present Meter look switched." : act === "gsReset" ? "Saved — that student starts the Showdown over." : act === "gsDates" ? "Saved — dates and goal updated." : up.cls["gshow.on"] === false ? "Saved — the Showdown is off (the class boss battle is back)." : "Saved — \u{1F384} the Grinch-a-Duck Showdown is on!"); }
    catch (e) { flash("Couldn’t save — " + (e.code || e.message)); }
    return;
  }
  if (act === "prizeDone") { busy.prizeDone = !busy.prizeDone; render(); return; }
  if (act === "prizeUndo") {
    const last = prizeUndo.pop(); if (!last) { render(); return; }
    const [attr, val] = last, s2 = sOf(val.split(":")[0]); if (!s2) { render(); return; }
    if (attr === "ordered") { const idx = Number(val.split(":")[1]), log = (s2.spinLog || []).map(x => Object.assign({}, x)); if (!log[idx]) return; log[idx].ordered = false; return patch(s2.id, { spinLog: log }); }
    const [d, k] = val.split(":")[1].split("/"); return patch(s2.id, { ["doors." + d + "." + k + ".ordered"]: false });
  }
  if (act === "rewardsAll") { busy.rewardsAll = !busy.rewardsAll; render(); return; }
  if (act === "finalize") { busy.finalize = day; render(); return; }
  if (act === "autoFinToggle") { try { await updateDoc(classRef, { autoFinOff: !cls.autoFinOff }); flash(cls.autoFinOff ? "\u{1F916} Auto-finalize is on." : "Auto-finalize is off. Finalize days with the button.", true); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); } return; }
  if (act === "finalizeCancel") { busy.finalize = null; busy.finalizeAnyway = null; render(); return; }
  if (act === "finalizeAnyway") { busy.finalizeAnyway = day; render(); return; }
  if (act === "finalizeOk") {
    const d = day; busy.finalize = null; busy.finalizeAnyway = null;
    await finalizeDay(d, false);
    return;
  }
  if (act === "unfinalize") {
    const d = day;
    const fin = arr5(cls.finalized, false); fin[d] = false;
    const amt = arr5(cls.finalAmt, 0), back = Number(amt[d]) || 0; amt[d] = 0;
    const diedStr = arr5(cls.finalDied, ""), ids = String(diedStr[d] || "").split(",").filter(Boolean); diedStr[d] = "";
    const batch = writeBatch(db);
    const date = dateOfDay(d);
    const tlog = (cls.teacherLog || {})[date], tt = cls.teacher || {};
    batch.update(classRef, { finalized: fin, finalAmt: amt, finalDied: diedStr, bucketEarned: Math.max(0, (Number(cls.bucketEarned) || 0) - back),
      ...(isFrost(cls) ? wallMarks(cls, students, Math.max(0, (Number(cls.bucketEarned) || 0) - back)) : {}),
      rewardLog: (cls.rewardLog || []).filter(r => !(r.date === date && r.day === d)),
      ...(tlog ? { "teacher.eggsEarned": Math.max(0, (Number(tt.eggsEarned) || 0) - tlog.eggs), "teacher.xpEarned": Math.max(0, (Number(tt.xpEarned) || 0) - tlog.xp), ["teacherLog." + date]: null } : {}) });
    ids.forEach(id => { const x = sOf(id); if (x) batch.update(studentRef(id), { deaths: (x.deaths || []).filter(e => !(e.date === date && e.day === d)) }); });
    try { await batch.commit(); flash("Saved \u2014 " + DAYS[d] + " is open again."); } catch (e) { flash("Couldn\u2019t undo \u2014 " + e.code); }
    return;
  }
  if (act === "repairSaves") {
    const batch = writeBatch(db); let n = 0;
    students.forEach(st => { const r = saveProblems(st, cls); if (Object.keys(r.fix).length) { batch.update(studentRef(st.id), r.fix); n++; } });
    try { await batch.commit(); flash("Saved \u2014 repaired " + n + " student save" + (n === 1 ? "" : "s") + "."); } catch (e) { flash("Couldn\u2019t repair \u2014 " + e.code); }
    return;
  }
  if (act === "saveRate") {
    try { await updateDoc(classRef, { healRate: Math.max(1, Math.floor(Number(document.getElementById("healRate").value) || 1)) }); flash("Saved the heal rate."); } catch (e) { flash("Couldn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (act === "heal") {
    const k = bucketState(cls, students), b = bossState(cls, students);
    let candy = Math.floor(Number(document.getElementById("healCandy").value) || 0);
    if (candy <= 0) { flash("Type how much " + SEASON.cur + " to spend."); return; }
    candy = Math.min(candy, k.left);
    const room = b.max - b.left;                      // health it can still regain
    const heal = Math.min(candy * k.rate, room);
    if (heal <= 0) { flash("The " + SEASON.boss + " is already at full health."); return; }
    const used = Math.ceil(heal / k.rate);
    try { await updateDoc(classRef, { bossHealed: (Number(cls.bossHealed) || 0) + heal, bucketSpent: (Number(cls.bucketSpent) || 0) + used }); flash("Saved \u2014 the " + SEASON.boss + " healed " + heal + "!"); }
    catch (e) { flash("Couldn\u2019t heal \u2014 " + e.code); }
    return;
  }
  if (act === "buildShield") {
    const k = bucketState(cls, students), b = bossState(cls, students);
    if (b.shield && b.shield.left > 0) { flash("An Egg Shield is already standing. Build the next one after the class cracks it."); return; }
    let n = Math.floor(Number((document.getElementById("shieldEggs") || {}).value) || 0);
    if (n <= 0) { flash("Type how many painted eggs to put in the shield."); return; }
    n = Math.min(n, k.left, SHIELD_MAX);
    if (n <= 0) { flash("Your Egg Basket is empty."); return; }
    try { await updateDoc(classRef, Object.assign(shieldMarks(cls, students, n), { bucketSpent: (Number(cls.bucketSpent) || 0) + n })); flash("Saved \u2014 Hoppalotl built an Egg Shield worth " + n.toLocaleString() + " points!"); }
    catch (e) { flash("Couldn\u2019t build the shield \u2014 " + e.code); }
    return;
  }
  if (act === "toggleRecorded") { const rec = recordedDays(cls); rec[day] = !rec[day]; try { await updateDoc(classRef, { recorded: rec }); } catch (e) { flash("Couldn’t change that — " + e.code); } return; }
  if (act === "clearDay") {
    const batch = writeBatch(db);
    const rec = recordedDays(cls); rec[day] = false; batch.update(classRef, { recorded: rec });
    students.forEach(s => {
      const status = arr5(s.status, ""), xp = arr5(s.xp, null), lunchXp = arr5(s.lunchXp, null), early = arr5(s.early, false);
      status[day] = ""; xp[day] = null; lunchXp[day] = null; early[day] = false;
      const hist = Object.assign({}, s.xpHist || {}); delete hist[dateOfDay(day)];
      batch.update(studentRef(s.id), { status, xp, lunchXp, early, xpHist: hist });
    });
    try { await batch.commit(); busy.upReport = null; } catch (e) { flash("Couldn’t clear — " + e.code); }
    return;
  }
  if (act === "addUnmatched") {
    const up = busy.upReport; if (!up || !up.unmatched.length) return;
    el.disabled = true;
    const batch = writeBatch(db); const base = students.length;
    up.unmatched.forEach((u, i) => { const ref = newStudentRef(); const s = blankStudent(u.name, base + i); batch.set(ref, s); students.push(Object.assign({ id: ref.id }, s)); });
    try { await batch.commit(); } catch (e) { flash("Couldn’t add them — " + e.code); return; }
    if (busy.lastUpload) await applyUpload(busy.lastUpload);
    return;
  }
  if (act === "saveRoster" || act === "saveRosterOk") {
    const box = document.getElementById("rosterBox");
    const lines = (box ? box.value : busy.rosterDraft || "").split("\n").map(x => x.trim()).filter(Boolean);
    // Nov 4: match each line to the student it already is, so renaming "Ava Smith" to "Ava" (or "Ava S") keeps her account.
    // 1) the exact same name  2) same first name + the same last name / last initial  3) the only unmatched student with that first name.
    const nk = x => normName(x), info = x => { const t = nk(x).split(" ").filter(Boolean); return { first: t[0] || "", last: t.length > 1 ? t[t.length - 1].replace(/\.$/, "") : "" }; };
    const S = students.map(st => Object.assign({ st, n: nk(st.fullName || st.name) }, info(st.fullName || st.name)));
    const used = new Set(), pick = new Array(lines.length).fill(null);
    const tiers = [
      (L, r) => r.n === L.n,
      (L, r) => L.last && r.last && r.first === L.first && (r.last === L.last || (L.last.length === 1 && r.last[0] === L.last) || (r.last.length === 1 && L.last[0] === r.last)),
      (L, r) => r.first === L.first,
    ];
    const Ls = lines.map(l => Object.assign({ n: nk(l) }, info(l)));
    tiers.forEach(test => Ls.forEach((L, i) => {
      if (pick[i]) return;
      const m = S.filter(r => !used.has(r.st.id) && test(L, r));
      // tier 3 needs exactly one choice, and no other new line with that first name still waiting
      if (m.length === 1 && (test !== tiers[2] || Ls.filter((x, k) => !pick[k] && x.first === L.first).length === 1)) { pick[i] = m[0].st; used.add(m[0].st.id); }
    }));
    const gone = students.filter(st => !used.has(st.id));
    if (gone.length && act !== "saveRosterOk") { busy.rosterGone = gone.map(x => x.fullName || x.name); busy.rosterDraft = lines.join("\n"); render(); return; }
    const batch = writeBatch(db);
    lines.forEach((nm, i) => {
      const found = pick[i];
      if (found) { if (found.order !== i || (found.fullName || found.name) !== nm) batch.update(studentRef(found.id), { order: i, name: nm }); }
      else batch.set(newStudentRef(), blankStudent(nm, i));
    });
    gone.forEach(st => batch.delete(studentRef(st.id)));
    busy.rosterDraft = null; busy.rosterGone = null;
    try { await batch.commit(); flash("Roster saved." + (gone.length ? " Removed: " + gone.map(x => x.fullName || x.name).join(", ") + "." : "")); } catch (e) { flash("Roster didn\u2019t save \u2014 " + e.code); }
    return;
  }
  if (act === "saveRosterNo") { busy.rosterGone = null; render(); return; }
  if (act === "rvToggle" || act === "rvDates" || act === "rvReset") {
    const up = revengeAction(act, el, cls); if (!up) return;
    try { if (up.cls) await updateDoc(classRef, up.cls); if (up.student) await updateDoc(studentRef(up.student[0]), up.student[1]);
      flash(act === "rvReset" ? "Saved \u2014 that student starts the chase over." : act === "rvDates" ? "Saved \u2014 event dates updated." : up.cls["revenge.on"] === false ? "Saved \u2014 Turducken\u2019s Revenge is off." : "Saved \u2014 \u{1F983} Turducken\u2019s Revenge is on!"); }
    catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return;
  }
  if (act === "hsToggle" || act === "hsDates" || act === "hsReset") {
    const up = heistAction(act, el, cls); if (!up) return;
    try { if (up.cls) await updateDoc(classRef, up.cls); if (up.student) await updateDoc(studentRef(up.student[0]), up.student[1]);
      flash(act === "hsReset" ? "Saved \u2014 that student starts the chase over." : act === "hsDates" ? "Saved \u2014 event dates updated." : up.cls["heist.on"] === false ? "Saved \u2014 the Great Present Heist is off." : "Saved \u2014 \u{1F384} the Great Present Heist is on!"); }
    catch (e) { flash("Couldn\u2019t save \u2014 " + (e.code || e.message)); }
    return;
  }
  if (act === "curReset") { busy.curReset = true; render(); return; }
  if (act === "curResetNo") { busy.curReset = false; render(); return; }
  if (act === "curResetOk") { busy.curReset = false; await curReset(); return; }
  if (act === "newWeek") {
    if (!busy.confirmNewWeek) { busy.confirmNewWeek = true; render(); return; }
    busy.confirmNewWeek = false; busy.upReport = null;
    await startNewWeek(false);
    return;
  }
  if (act === "cancelAssign") { busy.assign = null; render(); return; }
  if (act === "doAssign") {
    const sid = busy.assign, comp = document.getElementById("assignComp").value || null;
    const nm = document.getElementById("assignName").value.trim();
    busy.assign = null;
    return patch(sid, { companionId: comp, petName: comp ? (nm || byId(ROSTER, comp).name) : "" });
  }
});

document.addEventListener("keydown", ev => {
  if (ev.key !== "Enter") return;
  if (["setClass", "setWeek", "setGoal"].includes(ev.target.id)) { ev.preventDefault(); document.querySelector('[data-act="saveSetup"]').click(); }
  if (ev.target.id === "newAdmin") { ev.preventDefault(); document.querySelector('[data-act="addAdmin"]').click(); }
  if (ev.target.id === "assignName") { ev.preventDefault(); document.querySelector('[data-act="doAssign"]').click(); }
});

render();

partyTicker(() => cls, () => render());

/* 📺 Nov 30 (Ms. Ariana): the student screen was flashing and closing videos every time anything saved, because the whole page
   was redrawn. For the music / warm-up / slide / video steps only the parts that changed are updated now: a video (or slide) is
   never touched while its step is on, and warm-up answers just pop in one at a time (the old ones stay put). */
// 🖼️ Dec 2: during the Warm-up step, the console puts today's question picture (or the current clue) where students' screens can see it
let warmPicBusy = false;
function warmPicSync() {
  if (SCREEN || warmPicBusy || !cls) return; const S = mmState(cls); if (!S || S.step.k !== "warm") return;
  const img = warmBgNow(cls, Object.assign({}, npics, wpics)); if (!img || npics["mx-warm"] === img) return;
  warmPicBusy = true; setDoc(newsPicFor("mx-warm"), { img, at: new Date().toISOString() }).then(() => { npics = Object.assign({}, npics, { "mx-warm": img }); }).catch(() => {}).finally(() => { warmPicBusy = false; });
}
function screenPatch(top, S, body) {
  const app = document.getElementById("app"), key = S.id + ":" + S.i, cur = document.getElementById("scrBody");
  const set = () => { app.innerHTML = '<div id="scrTop">' + top + '</div><div id="scrBody">' + body + "</div>"; app.dataset.scr = key; app.dataset.body = body; lastScreenHTML = ""; return true; };
  if (app.dataset.scr !== key || !cur) return set();
  const tp = document.getElementById("scrTop"); if (tp && tp.innerHTML !== top) tp.innerHTML = top;
  if (app.dataset.body === body) return true;
  const t = document.createElement("template"); t.innerHTML = body;
  const nw = t.content.firstElementChild, old = cur.firstElementChild;
  if (S.step.k === "warm" && nw && old && nw.className === old.className && nw.getAttribute("style") === old.getAttribute("style")) {
    const patch = (o, n) => {   // walk down to the answers; everything else is swapped only if it changed
      if (o.classList && o.classList.contains("mxbubbles")) {   // a bubble = one student's answer; matched by what it says
        const kOf = c => c.textContent, want = [...n.children], have = {}; [...o.children].forEach(c => { have[kOf(c)] = c; });
        const keep = new Set(want.map(kOf)); Object.keys(have).forEach(k => { if (!keep.has(k)) have[k].remove(); });
        want.forEach(c => { if (!have[kOf(c)]) { const x = c.cloneNode(true); x.style.animationDelay = "0s"; o.appendChild(x); } }); return; }
      if (o.children.length !== n.children.length || o.tagName !== n.tagName) { o.replaceWith(n.cloneNode(true)); return; }
      [...o.children].forEach((c, i) => { const m = n.children[i]; if (c.outerHTML === m.outerHTML) return; if (c.querySelector(".mxbubbles") || c.classList.contains("mxbubbles")) patch(c, m); else c.replaceWith(m.cloneNode(true)); });
    };
    patch(old, nw);
    app.dataset.body = body; return true;
  }
  if ((S.step.k === "video" || S.step.k === "slide") && old && nw && old.querySelector("iframe,video,img") && (old.querySelector("iframe,video,img") || {}).outerHTML === (nw.querySelector("iframe,video,img") || {}).outerHTML) { app.dataset.body = body; return true; }
  cur.innerHTML = body; app.dataset.body = body; return true;
}
/* ✅ finalize one day (the button, and Nov 30: automatically the morning after, see autoFinalize) */
async function finalizeDay(d, auto) {
  const f = finalizePreview(cls, students, d);
    if (arr5(cls.finalized, false)[d]) return auto ? null : flash(DAYS[d] + " is already finalized.");   // never add the bucket candy twice
    const rec = recordedDays(cls); rec[d] = true;
    const fin = arr5(cls.finalized, false); fin[d] = true;
    const amt = arr5(cls.finalAmt, 0); amt[d] = f.candy;
    const died = arr5(cls.finalDied, null).map(x => Array.isArray(x) ? x : String(x || "").split(",").filter(Boolean)); died[d] = f.died.map(x => x.id);
    const batch = writeBatch(db);
    const date = dateOfDay(d);
    const rewards = (cls.rewardLog || []).filter(r => !(r.date === date && r.day === d));
    rewards.unshift({ date, day: d, week: cls.weekLabel || "", students: f.full.map(x => ({ id: x.id, name: x.name })), rewarded: [] });
    // the teacher's collector: 1 egg per student at 120, banked XP per student who missed
    const tr = teacherReward(students, d), tprev = (cls.teacherLog || {})[date], tt = cls.teacher || {};
    const tEggs = Math.max(0, (Number(tt.eggsEarned) || 0) - (tprev ? tprev.eggs : 0) + tr.eggs), tXp = Math.max(0, (Number(tt.xpEarned) || 0) - (tprev ? tprev.xp : 0) + tr.xp);
    batch.update(classRef, { recorded: rec, finalized: fin, finalAmt: amt, finalDied: died.map(x => x.join(",")),
      bucketEarned: (Number(cls.bucketEarned) || 0) + f.candy, rewardLog: rewards.slice(0, 60),
      ...(isFrost(cls) ? wallMarks(cls, students, (Number(cls.bucketEarned) || 0) + f.candy) : {}),   // the new snow blocks go on top of what's standing
      "teacher.eggsEarned": tEggs, "teacher.xpEarned": tXp, ["teacherLog." + date]: { eggs: tr.eggs, xp: tr.xp } });
    f.died.forEach(x => batch.update(studentRef(x.id), { deaths: (x.deaths || []).concat([{ date, day: d, week: cls.weekLabel || "" }]) }));
    try { await batch.commit(); cls.finalized = fin; flash((auto ? "\u{1F916} Finalized " : "Saved \u2014 ") + DAYS[d] + (auto ? " for you (its XP came in from the live feed)." : " is finalized.") + (f.candy ? (isFrost(cls) ? " The Snowlotl built +" + f.candy + " HP of snow wall!" : " +" + f.candy + " " + (isHeart(cls) ? "candy hearts" : isLucky(cls) ? "gold coins" : SEASON.cur) + " for Ms. Ariana!") : "") + " You earned " + tr.eggs + " egg" + (tr.eggs === 1 ? "" : "s") + " and " + tr.xp + " XP for your creatures."); } catch (e) { flash("Couldn\u2019t finalize \u2014 " + e.code); }
}

/* 🤖 Nov 30 (Ms. Ariana): once yesterday's end-of-day XP has come in from the live feed the next morning (from 6:30 am),
   every earlier school day of this week that isn't finalized yet gets finalized by itself. It skips a day with no XP at all
   (the feed didn't send it), a day off on the calendar, and days you already finalized. cls.autoFinOff = true turns it off. */
let autoFinBusy = false;
/* 📅 Start a new week: the Settings button, and (Nov 30, Ms. Ariana) automatically when the console opens in a new week */
async function startNewWeek(auto) {
    const batch = writeBatch(db);
    // the Monday the new week starts (today if it's Monday; otherwise the coming Monday), so streaks carry over
    const t = new Date(azToday() + "T12:00:00Z"), wd = t.getUTCDay(); t.setUTCDate(t.getUTCDate() + (wd === 1 ? 0 : (8 - wd) % 7));
    batch.update(classRef, { recorded: five(false), finalized: five(false), finalAmt: five(0), finalDied: five(""), weekStart: t.toISOString().slice(0, 10) });
    const haunt = isHaunt(cls);
    const wk = t.toISOString().slice(0, 10);
    students.forEach(s => batch.update(studentRef(s.id), { streakCarry: simulate(s, cls).hitRun, streakWeek: wk,   // keep the streak going into next week
      status: five(""), xp: five(null), lunchXp: five(null), early: five(false), items: [], equipped: null,
      attacks: five(false), candyBank: (Number(s.candyBank) || 0) + (eventMode(cls) ? weekCandy(s) : 0) }));
    try { await batch.commit(); flash(auto ? "\u{1F4C5} A new week started by itself (it\u2019s a new Monday)." : "New week started."); } catch (e) { flash("Couldn’t reset — " + e.code); }
}
let autoWeekBusy = false;
async function autoNewWeek() {
  if (autoWeekBusy || !cls || !clsLoaded || !studentsLoaded || SCREEN || cls.autoWeekOff) return;
  const wk = dateOfDay(0);   // this week's Monday (weekends still belong to the week just finished)
  if (!cls.weekStart || !(cls.weekStart < wk)) return;
  autoWeekBusy = true;
  try { await startNewWeek(true); } catch (e) { console.error(e); }
  setTimeout(() => { autoWeekBusy = false; }, 5000);
}
async function autoFinalize() {
  if (autoFinBusy || !cls || !clsLoaded || !studentsLoaded || cls.autoFinOff || SCREEN || (mode !== "guide" && mode !== "class")) return;
  const t = azNow(); if (t.h * 60 + t.m < 6 * 60 + 30) return;
  const today = azToday(), fin = arr5(cls.finalized, false), team = students.filter(x => x.companionId && !x.isTeacher);
  // wait for a fresh pull from the live feed this morning (Arizona time), when the feed is on
  // Nov 30 fix: live.at is a Firestore Timestamp (new Date(Timestamp) = "Invalid time value"); liveAt() reads it properly
  if (!cls.liveOff && live && live.at) { const at = liveAt(); if (!at || isNaN(at.getTime())) return; const la = new Date(at.getTime() - 7 * 3600e3).toISOString().slice(0, 10); if (la < today) return; }
  if (!team.length) return;
  autoFinBusy = true;
  try {
    for (let d = 0; d <= 4; d++) {
      const date = dateOfDay(d); if (!(date < today) || fin[d] || ((cls.offDays || {})[date])) continue;
      const have = team.filter(x => arr5(x.xp, null)[d] != null).length;
      if (have < Math.max(1, Math.ceil(team.length * 0.5))) continue;   // the day's XP isn't really in yet
      if (busy.finalize === d) continue;
      await finalizeDay(d, true); fin[d] = true;
    }
  } catch (e) { console.error(e); }
  autoFinBusy = false;
}
/* ---------- ☀️ / 🌇 the guided modes (Nov 16): the console side ---------- */
let mmKey = "", mmScroll = false, scrWin = null, mmAll = false;   // Nov 29: each step opens just its card, big (mmAll = show the whole tab)
function mmFocus() {
  const S = mmState(cls); if (!S) { document.body.classList.remove("mmsolo"); return; }
  const c = S.step.card && document.getElementById(S.step.card);
  if (c) { c.classList.add("mmfocus"); if (c.classList.contains("folded")) applyFold(c, false); }
  document.body.classList.toggle("mmsolo", !!c && !mmAll);
  if (mmScroll) { mmScroll = false; setTimeout(() => { const bar = document.querySelector(".mmbar"), off = bar ? bar.offsetHeight + 12 : 12;
    if (c) scrollTo({ top: Math.max(0, c.getBoundingClientRect().top + scrollY - off), behavior: "smooth" }); else scrollTo({ top: 0, behavior: "smooth" }); }, 60); }
}
// 📺 Dec 4: the events the Projector page can put in its big frame (only the ones that are on right now)
function pjEvs() { const L = [["keep", "\u{1F3F0} The Keep"]]; if (gsOn(cls)) L.unshift(["meter", "\u{1F381} Present Meter"]); else if (battleOn(cls)) L.unshift(["battle", "\u2694\uFE0F Battle Area"]);
  if (wcOn()) L.push(["wcup", "\u{1F3C6} Winter Cup"]); if (cls && cls.duckSD && !SD_OFF) L.push(["sd", "\u{1F986} Duck Showdown"]); if (incOn(cls)) L.push(["inc", "\u{1F3C6} Weekly Incentive"]);
  // 🍪 Dec 15 (Ms. Ariana): the solo event class screen (Class Gingerbread / Cauldron / Feast …) as a projector event too
  if (soloOn(cls)) { const sk = soloCfg(cls); L.push(["solo", sk.key === "haunt" ? "\u{1F9EA} Class Cauldron" : sk.key === "gobble" ? "\u{1F37D}\uFE0F Class Feast" : sk.key === "jingle" ? "\u{1F36A} Class Bakery" : sk.icon + " Class " + sk.name]); }
  return L; }
function pjEvUrl(k) { if (!["meter", "battle", "keep", "wcup", "sd", "inc", "solo"].includes(k)) return ""; if ((k === "meter" && !gsOn(cls)) || (k === "battle" && !battleOn(cls)) || (k === "solo" && !soloOn(cls))) return "";
  const u = new URL(location.href); u.searchParams.set("screen", "1"); u.searchParams.set("pjev", k); u.hash = ""; return u.toString(); }
function openScreen() {
  const u = new URL(location.href); u.searchParams.set("screen", "1"); u.hash = "";
  try { if (scrWin && !scrWin.closed) { scrWin.focus(); return; } } catch (e) {}
  scrWin = window.open(u.toString(), "ckscreen");
  if (!scrWin) flash("Your browser blocked the new tab. Allow pop-ups for this site, then tap \u{1F4FA} again.");
}
async function mmSet(data, msg) { try { await updateDoc(classRef, data); if (msg) flash(msg, true); } catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); } }
async function mmAction(act, el) {
  if (!cls) return;
  const S = mmState(cls);
  if (act === "mmScreen") { openScreen(); return; }
  if (act === "mmDiveTest") { kdDiveTest("Test Student", cls, students.find(s => s.companionId)); return; }
  if (act === "mmAll") { mmAll = !mmAll; render(); return; }
  if (act === "mmStart") { const k = el.dataset.k === "pm" ? "pm" : "am"; openScreen(); await mmSet({ mm: { on: true, k, i: 0, at: Date.now(), id: "mm" + Date.now().toString(36) } }, MM_NAME[k] + " is on. The student screen follows along."); return; }
  if (!S) return;
  // leaving the Announcements step closes them on every screen too
  const leave = d => { if ("mm.i" in d) d = Object.assign({ "mm.at": Date.now() }, d);   // ⏳ when this step started (the 30-second song rule)
    // 🎄 Dec 1: reaching the Battle step during the Showdown opens every student's own Grinch-a-Duck fight (the projector shows the Present Meter)
    // 🍪 Dec 1: same for the Gingerbread Bakery: every student sees their own house (the projector shows the Class Bakery)
    // 🏆 Dec 10 (Ms. Ariana): reaching the Daily Challenge or the Weekly Incentive step opens every student's 🏆 Challenges tab
    if ("mm.i" in d && S.steps[d["mm.i"]] && (S.steps[d["mm.i"]].k === "dchal" || S.steps[d["mm.i"]].k === "inc") && !(S.steps[S.i] && (S.steps[S.i].k === "dchal" || S.steps[S.i].k === "inc"))) d = Object.assign({ popShow: { id: "pp" + Date.now().toString(36), page: "chal", t: Date.now() } }, d);
    if ("mm.i" in d && S.steps[d["mm.i"]] && S.steps[d["mm.i"]].k === "battle" && (gsOn(cls) || soloOn(cls))) d = Object.assign({ popShow: { id: "pp" + Date.now().toString(36), page: gsOn(cls) ? "gshow" : "solo", t: Date.now() } }, d);
    return S.step.k === "news" && cls.newsShow && cls.newsShow.open ? Object.assign({ "newsShow.open": false }, d) : d; };
  if (act === "mmEnd") { await mmSet(leave({ mm: { on: false } }), "Guided mode ended."); return; }
  if (act === "mmNext") { if (S.last) { await mmSet(leave({ mm: { on: false } }), "\u2705 All done! " + MM_NAME[S.k] + " is finished."); return; } await mmSet(leave({ "mm.i": S.i + 1 })); return; }
  if (act === "mmBack") { if (S.i) await mmSet(leave({ "mm.i": S.i - 1 })); return; }
  if (act === "mmGo") { const i = Number(el.dataset.i); if (i >= 0 && i < S.steps.length && i !== S.i) await mmSet(leave({ "mm.i": i })); return; }
  if (act === "mmNewsOpen") { await mmSet({ newsShow: { id: "nw" + Date.now().toString(36), open: true } }, "\u{1F4F0} The announcements are open on every screen."); return; }
  if (act === "mmView") { await mmSet({ "mm.v": el.dataset.v === "battle" ? "battle" : "solo" }); return; }
  if (act === "mmFsRev" || act === "mmFsRevOff") { try { await updateDoc(classRef, { fsRev: act === "mmFsRev" ? { d: azToday(), at: Date.now() } : { d: "", at: 0 } }); flash(act === "mmFsRev" ? "\u{1F451} The winning look is on every screen!" : "Reveal hidden. Voting is open again."); } catch (e) { flash("Couldn\u2019t save that \u2014 " + (e.code || e.message)); } return; }
  if (act === "mmPop") { const v = el.dataset.v === "vault" ? "vault" : "check"; await mmSet({ popShow: { id: "pp" + Date.now().toString(36), page: v, t: Date.now() } }, "\u{1F4FA} " + (v === "vault" ? "The Treasure Vault" : "The Checklist") + " is open on every student\u2019s screen."); return; }
  if (act === "mmNewsClose") { await mmSet({ "newsShow.open": false }); return; }
  if (act === "mmRockets") {
    const l = launchedToday(students).map(s => ({ id: s.id, n: s.name || "A student" }));
    if (!l.length) { flash("Nobody has launched to Planet JP today yet."); return; }
    await mmSet({ rkShow: { id: "rk" + Date.now().toString(36), t: Date.now(), l } }, "\u{1F680} " + l.length + " rocket" + (l.length === 1 ? "" : "s") + " blasting off on every screen!");
  }
}

/* 🎁 Nov 17: the prize picks still owed (cls.wsOwed), without the ones already picked or older than 30 days */
function wsOweClean() {
  const O = Object.assign({}, (cls && cls.wsOwed) || {}), old = Date.now() - 30 * 864e5;
  Object.keys(O).forEach(id => { const x = O[id], st = x && students.find(y => y.id === x.sid); if (!x || !st || wsPicked(st, id) || Date.parse(x.at || 0) < old) delete O[id]; });
  return O;
}
// once: the last spin's winner who never picked (before this fix) gets their prize list back
let wsOweFixed = false;
function wsOweFix() {
  if (wsOweFixed || SCREEN || !cls || !studentsLoaded) return; wsOweFixed = true;
  const w = cls.wspin, win = winnerOf(w); if (!w || w.duck || w.test || !win || (cls.wsOwed || {})[w.id]) return;
  const st = students.find(x => x.id === win.i); if (!st || wsPicked(st, w.id) || st.wsPick === w.id || Date.now() - Date.parse(w.at || 0) > 7 * 864e5) return;
  const O = wsOweClean(); O[w.id] = { sid: win.i, n: win.n, kind: w.kind, at: w.at };
  updateDoc(classRef, { wsOwed: O }).then(() => { cls.wsOwed = O; liveRender(); }).catch(() => {});
}

/* 📺 Dec 15 (Ms. Ariana): events on the projector flashed every time a student's XP came in, because the whole screen was rebuilt.
   morphInto() updates the page in place: elements that stay the same are kept (pictures don't reload, animations don't restart),
   only changed text / attributes are touched, and only new or different elements are swapped in. */
function morphInto(el, html) {
  const t = document.createElement("template"); t.innerHTML = html; morphKids(el, t.content);
}
function morphSame(a, b) { return a.nodeType === b.nodeType && a.nodeName === b.nodeName && (a.nodeType !== 1 || (a.id || "") === (b.id || "")); }
// 🍪 Dec 16 (Ms. Ariana): "the bakery keeps turning off and popping back on". A new box above the event frame shifted
// everything down one spot, and the frame got swapped out (an iframe reloads when it's removed or moved). Now a box that
// holds a frame is never replaced: new things are slipped in before it, and it's matched again on the next spot.
const holdsFrame = n => n && n.nodeType === 1 && (n.nodeName === "IFRAME" || !!n.querySelector("iframe"));
function morphKids(a, b) {
  const B = Array.from(b.childNodes); let i = 0;
  B.forEach(y => {
    let x = a.childNodes[i];
    const fy = holdsFrame(y);
    while (x && fy && !holdsFrame(x)) { const nx = x.nextSibling; if (!nx || !Array.from(a.childNodes).slice(i).some(holdsFrame)) break; a.removeChild(x); x = a.childNodes[i]; }   // a box above the frame went away: drop it, keep the frame
    if (!x) { a.appendChild(y); i++; return; }
    if (!morphSame(x, y) || holdsFrame(x) !== fy) { if (holdsFrame(x) && !fy) a.insertBefore(y, x); else a.replaceChild(y, x); i++; return; }
    i++;
    if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; return; }
    Array.from(x.attributes).forEach(at => { if (!y.hasAttribute(at.name)) x.removeAttribute(at.name); });
    Array.from(y.attributes).forEach(at => { if (x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value); });
    if (x.nodeName === "IFRAME" || x.nodeName === "VIDEO" || x.nodeName === "CANVAS") return;   // never reload these
    morphKids(x, y);
  });
  while (a.childNodes.length > B.length) a.removeChild(a.childNodes[B.length]);
}

/* 🍪 Dec 15 (Ms. Ariana): "the class bakery isn't showing the bottom part" in the projector's event frame. The Bakery is made for a
   full screen; inside the shorter frame it now shrinks to fit (CSS zoom on its layer), checked again when the frame changes size. */
function soloFit() {
  const r = document.getElementById("soloscr"); if (!r || !PJEV) return;
  r.style.zoom = ""; const c = r.firstElementChild; if (!c) return;
  const h = Math.max(c.scrollHeight, c.getBoundingClientRect().height), z = Math.min(1, innerHeight / (h || innerHeight));
  if (z < 0.995) r.style.zoom = z.toFixed(3);
}
if (PJEV === "solo" && typeof window !== "undefined") { window.addEventListener("resize", () => { try { soloFit(); } catch (e) {} }); setInterval(() => { try { soloFit(); } catch (e) {} }, 5000); }
