import {
  checkVersion, hitOn, gearInSeason, applyDisplayNames, companionOf, petCreatures, pinnedBadgeHTML, DAYS, SHORT, ROSTER, GEAR, SIDEKICKS, BANNER, bannerFor, newsHTML, boostHTML, vipToday, countdownHTML, countdownLeft, isHaunt, battleOn, candyOf, basketHTML, CANDY_FULL, bossState, attacksReady, bossBarHTML, GHOST_IMG, ghostUnlocked, turkeyUnlocked, grinchUnlocked, isJingle, isFrost, isHeart, heartUnlocked, isLucky, luckyUnlocked, isSpring, springUnlocked, SHIELD_CRACK_EGGS, shieldHTML, attackRefusal, saveProblems, yetiUnlocked, eventMode, isGobble, setSeason, SEASON, seasonOf, STORE, candyLeft, candySpent, ownedCount, ownsItem, storeArt, nextAttack, dmgOf, HAT_BONUS, BREW_BONUS, teamHTML, wallHTML, WHEEL, pickSlice, wheelHTML, spinTo, PRIZES, prizeSlices, bucketState, bucketHTML, baseDamage, EAT_PER_DAY, dayEaten, dayXP, byId, esc, arr5, recordedDays, goalXP,
  simulate, wornItem, tier, boardDay, sidekickToday, sidekickSVG, SIDE_RESOLVE, petHTML as petBase, vipStage, withVipHat, vipWorn, petWithHead, OUTFITS, itemArt, potionFx, bondLevel,
  ghost2Unlocked, starterFam, boss2Of, BOSS2, BOSS2_LIST, creditCompanion, compKey, compLevel, compFill, COMP_DAYS, creatureCompanion, win1HTML, SEASONS, setGrinchMe, grinchMineDone } from "./game.js?v=20261218k";
import { EVENT_LIST, TEAM_EVENTS, eventOn, teamCard, teamOf as tevTeamOf } from "./teams.js?v=20261218k";
import { lockOf, lockScreen } from "./lock.js?v=20261218k";
import { revengeCard, revengeSync, rvOn } from "./revenge.js?v=20261218k";
import { heistCard, heistSync } from "./heist.js?v=20261218k";
import { gshowCard, gshowSync, gsOn, gsOf, gsOpenNow } from "./gshow.js?v=20261218k";
import { ultraSync, vaultUltra } from "./ultra.js?v=20261218k";
import { tinselCard, tinselSync } from "./tinsel.js?v=20261218k";
import { scCard, scSync } from "./sparkday.js?v=20261218k";
import { secretBanner, secretOverlay, secretOpen } from "./secret.js?v=20261218k";
import { questTab, questOverlay, questClick, questBusy, setQpEdit, setMyQuestPics } from "./quest-ui.js?v=20261218k";
import { kindCard, gotKindToday } from "./kindness.js?v=20261218k";
import { partyCards, partyOverlay, partyClick, partyBusy, partyTicker, partySync, albumPage, albumCount, p60On, p120On } from "./party.js?v=20261218k";
import { kitchenCard, kitchenOverlay, kitchenClick, kitchenBusy, kitchenPointer } from "./meals.js?v=20261218k";
import { miniCard, miniOverlay, miniClick, miniBusy, miniSync, miniWhy, keepEggHTML } from "./mini.js?v=20261218k";
import { songReqHTML, setSongEdit } from "./mmextra.js?v=20261218k";
import { adventCard, adventSync } from "./advent.js?v=20261218k";
import { paintCard, paintClick } from "./paint.js?v=20261218k";
import { surpriseCards, surpriseOverlay, surpriseClick, surpriseBusy, visitorCard } from "./surprise.js?v=20261218k";
import { hofTab, hofParty, hofClick } from "./hof.js?v=20261218k";
import { passTab, passOverlay, passClick, passBusy, passReady } from "./pass.js?v=20261218k";
import { bondHTML, moodBubble, playTrick, burst, unlockAt } from "./bond.js?v=20261218k";
import { morningTab, morningOverlay, morningClick, morningBusy, mqReady } from "./morning.js?v=20261218k";
import { readyTests, heldWeapon, weaponsOwned, weapon } from "./quest.js?v=20261214x";
import { cardOf, sameData } from "./card.js?v=20261214x";
import { mapOn, mapTab, mapClick, mapReady } from "./readmap.js?v=20261218k";
import { puddleOn, puddleTab, puddleClick, puddleReady, puddleCard } from "./puddle.js?v=20261218k";   // ☔ April: Puddle Jump
import { limitlessTab, limitlessClick, setMyLgPics, lgTodo, lgLive } from "./limitless.js?v=20261218k";
import { spassCard, spassClick, spassReady, spLive } from "./streakpass.js?v=20261218k";   // 🔥 Dec 18: Streak Pass (replaces the Season Pass)   // ♾️ Dec 18: monthly Limitless Goals
import { tbCard, tbLeft, tbSetTrades } from "./teachbattle.js?v=20261218k";
import { wheelBanner, wheelWinOverlay, wheelSeen } from "./subwheel.js?v=20261218k";
import { axoOn, axoSync } from "./axolotl.js?v=20261218k";
import { wheelSync } from "./wheel.js?v=20261218k";
import { showdownSync, sdPill } from "./showdown.js?v=20261214x";
import { shoutSync } from "./shout.js?v=20261218k";
import { newsPopSync, mmState } from "./modes.js?v=20261218k";
import { mxStudentSync } from "./mmextra.js?v=20261218k";
import { lvlSync } from "./lvlup.js?v=20261218k";
import { kdOn, kdSync, kingdomTab, kdTodo, kdUnlocked, kdOf, kdPass } from "./kingdom.js?v=20261218k";
import { clubsTab, clubsNew, doneCount, clubPageSet } from "./clubs.js?v=20261218k";
import { planetBar, planetSync, planetBusy, planetTab, planetZone, planetZoneNow, pjOpen, planetOn, nebbleOut, rocketSync, fuel as pjFuel } from "./planet.js?v=20261218k";
import { rkStudentSync } from "./projector.js?v=20261218k";
import { mgStudent, mgSetup } from "./mgame.js?v=20261218k";   // ⚔️ Dec 7: Monday Class Games
import { incCard, incStudent, incRevealSync, incBig, incOn, incSetCompanion, aucActive, aucSetPics, aucCharmSync, aucLiveSync } from "./incentive.js?v=20261218k";   // 🏆 Dec 7: Weekly Incentive   // 🚀 Dec 4: the Rocketship button
import { missionsHTML, missionList } from "./missions.js?v=20261218k";
import { freeOverlay, freeReady, freeDoneCard, showFree } from "./pets.js?v=20261218k";
import { nebbleSync, nebbleCard } from "./pets.js?v=20261218k";
import { nebbleCorner } from "./petpark.js?v=20261218k";
import { playSync } from "./playground.js?v=20261218k";
import { checklistTab, todoCount, markSeen, newsKey, newsRead } from "./checklist.js?v=20261218k";
import { rewardSync } from "./reward.js?v=20261218k";
import { domeNews, domeBusy } from "./dome.js?v=20261218k";
import { fsNews } from "./fashion.js?v=20261218k";
import { dcSync, dcBusy, dcBigOn, dcMust } from "./dchal.js?v=20261218k";   // 🏁 Dec 2: Daily Challenge card (left margin)
import { wcBanner, wcSync } from "./wcup.js?v=20261218k";
import { newsPage, shownNews, reactSave, pinnedNews, newsCard, likesFor } from "./news.js?v=20261218k";
import { PREVIEW, configured, auth, googleStudentSignIn, seatInfo, googleReseat, signOut as gSignOut, SCHOOL_DOMAIN, studentRef, watchClass, watchStudents, watchMyBattles, watchMyTrades, anonSignIn, onAuthStateChanged, updateDoc as saveDoc, watchRewardPic, watchNewsPics, claimSeat, mySeat, watchCards, watchMe, saveCard, ck } from "./db.js?v=20261218b";
import { rewardTab, rewardBadge, rgOf, rgProgress, RG_SUBS, prizeWeek, nameFromLink, prizeLinkOk } from "./weekgoal.js?v=20261218k";
import { soloOn, soloSwap, soloCard, brewOne, freeIngredient, soloReady, soloCfg, potNaming, potNameData } from "./solobrew.js?v=20261218k";
let rpic = null, npic = null, npics = {};
// The wheel's slices; with Solo Potion Brewing on, Free Attack becomes Free Ingredient (same slice id, so saves still pass)
const slicesNow0 = () => soloOn(cls) ? SEASON.slices.map(x => x.id === "attack" ? Object.assign({}, x, { label: "Free Ingredient", icon: soloCfg(cls).icon, note: "A free " + (soloCfg(cls).ingFor || soloCfg(cls).one) + " ingredient!" }) : x) : SEASON.slices;
// ⭐ Nov 9: while Planet JP is on, one of the two "Nothing" slices on every event wheel is +50 Stardust instead
const slicesNow = () => { const L = slicesNow0(); if (!planetOn(cls)) return L; let n = 0;
  return L.map(x => x.id === "nothing" && n++ === 1 ? Object.assign({}, x, { id: "dust50", label: WHEEL_DUST + " Stardust", icon: "\u2B50", note: "+" + WHEEL_DUST + " Planet JP Stardust!" }) : x); };
// ⭐ adds Stardust to the student's Planet JP save (the whole planet object, like every Planet JP save, so nothing is lost)
function plusDust(s, n, data) { const pl = JSON.parse(JSON.stringify(((pjFresh(s) || {}).planet) || {})); pl.dust = (Number(pl.dust) || 0) + n; pl.sv = (Number(pl.sv) || 0) + 1; data.planet = pl; }
import { nudgeCard } from "./nudges.js?v=20261218k";
import { badgesTab, newlyEarned, badgeParty, unseenBadges } from "./badges.js?v=20261218k";
import { teacherPlayer, hasStarter, MOVES, formOf, STARTERS as CR_STARTERS, family as crFamily, creature as crCreature } from "./collect.js?v=20261218a";
import { onTradeClick, onTradeChange, onTradeReady, settleTrades } from "./trade-ui.js?v=20261218k";
import { vaultPrizeFor, fullBreakWeek, addDays, wkGoalOf, wkShare, ringDay, vaultMet, goalTier, GOAL_CANDY, SEASON_LEGENDARY, doorsLive, doorsFor, dayDoors, doorState, doorLocked, gateOpen, allDone, goldenReady, rollPresent, rewardText, REWARD_XP, DOOR_GATE, DOOR_ART, doorName, isFree, doorText, gateLabel, hasLocked, weekGoal, weekKey, weekTotal, weekDoorState, vaultState, vaultGoal, rewardFor, oldReady, vaultLessonsLeft, VAULT_XP, VAULT_BONUS_XP, VAULT_EGGS, VAULT_MIN, vaultMinOk, vaultNeedsMin, subReq, subReqHTML, DOOR_DUST, WEEK_DOOR_DUST, WHEEL_DUST, DOOR_OPEN_DUST, SECRET_DUST, CHECK_DUST } from "./doors.js?v=20261218k";
import { freshSt as pjFresh } from "./safari.js?v=20261218k";
import { azToday } from "./collect.js?v=20261218a";
import { tourSync } from "./tour.js?v=20261218k";
import { roomHTML, FIT_SLOTS, slotKind, KIND_NAMES, KIND_ICON, EVERYDAY_PRICE, THEMED_PRICE, TROPHY_PRICE, TYPE_THEMES, SEASON_THEMES, THEME_NAMES, TROPHIES,
  itemArt as roomArt, itemName, parseItem, owned as roomOwned, bought as roomBought, STARTERS as ROOM_STARTERS, fitOf, cpLeft, cpEarned, everydayItems, setItems, setPrice, liveSeason, trophyUnlocked, itemId,
  ROOMS, EXTRA_ROOMS, ROOM_PRICE, hasRoom, roomStarters, fitIn, slotTakes, roomExtras, PET_SPOT_KEYS, petSpotLabel, petSpotOf, ACTIVITY_IDS, ACTIVITY_PRICE } from "./room.js?v=20261218k";
import { collectorTab, collView, resetCollView, overlays as collectorOverlays, onClick as collectorClick, isBusy as collectorBusy, battleShowing, endMyBattle } from "./collector-ui.js?v=20261218k";

let fxFor = null;   // the student whose companion is being drawn (for the potion glow)
const petHTML = (c, worn, held) => { const h = petBase(c, worn, held), fx = fxFor ? potionFx(fxFor) : ""; return fx ? h.replace('class="petwrap', 'class="petwrap' + fx) : h; };
let cls = null, students = [], battles = [], trades = [], loaded = { c: false, s: false };
// ⏸️ the Showdown waits during Morning/Afternoon mode (not its Battle step) and during a 60 XP / VIP Party. Read fresh from the class each time.
// Dec 10: a mode left "on" for 4+ hours (or started on another day) doesn't count, so a forgotten mode can't block the Showdown.
const gsHold = () => { const S0 = cls && mmState(cls), at = Number(cls && cls.mm && cls.mm.at) || 0, fresh = !at || Date.now() - at < 4 * 3600e3;
  return (!!S0 && fresh && S0.step.k !== "battle") || p60On(cls) || p120On(cls); };
let tab = "chal",   // 🏆 Dec 7 (Ms. Ariana): the page opens on the Challenges tab
  tabX0 = 0, kdBack = "pet", pjBack = "pet", pjLogOpen = (() => { let v = null; try { v = localStorage.getItem("ck-pjlog"); } catch (e) {} return v ? v === "1" : typeof innerWidth !== "undefined" && innerWidth >= 1500; })();   // open by itself only on wide screens   // students always start on their Morning Checklist
// Personal links: student.html?s=ID&k=CODE seats this device as that student (see claimSeat in db.js).
// After that the page always opens as that student; nobody can switch to someone else's page on this device.
const Q = new URLSearchParams(location.search), linkK = Q.get("k");
let aucPicOff = null;   // 🔨 Dec 15
let seat = (() => { try { return localStorage.getItem("ck-seat"); } catch (e) { return null; } })();
let me = PREVIEW ? Q.get("s") : seat;   // Nov 6: Google sign-in only; the seat is re-checked in seatUp()
let seatErr = "", gBusy = false;
let attackFx = null, fxTimer = null;
const busy = {};
let wheelRot = 0, wheelBusy = false, wheelResult = null, battleScroll = null;
let prizeWheel = null;   // { idx, rot, done } while the Prize Wheel pop-up is open
let present = null;      // { date, k, r, phase: "shake" | "open", golden, prize } while a present is being opened
let flashOk = false, picking = null, draftName = "", flashMsg = null, flashTimer = null, error = null;

function load() { try { return localStorage.getItem("ck-student"); } catch (e) { return null; } }
function save(id) { if (PREVIEW) return; try { id ? localStorage.setItem("ck-student", id) : localStorage.removeItem("ck-student"); } catch (e) {} }
// Any error while clicking in the Collector (battles, trades) shows on screen instead of failing silently.
function showErr(e) { console.error(e); flash("Something went wrong \u2014 " + ((e && (e.code || e.message)) || e) + ". Tell Ms. Ariana!"); }
// Companion level bar: count new goal days onto the current companion (see creditCompanion in game.js).
let crediting = false, creditTried = "";
const kindUI = { to: "", s: null, f: null, e: null };   // the shout-out being picked (not saved until Send)
function maybeCredit() {
  if (PREVIEW || crediting || !cls || !loaded.s) return;
  const s = students.find(x => x.id === me); if (!s || !s.companionId) return;
  const d = creditCompanion(s, cls, simulate(s, cls)); if (!d) return;
  const key = me + "|" + (s.compStart || "") + "|" + (s.compThru || "") + "|" + (d.compThru || "");
  if (key === creditTried) return;   // asked the server already for these days (don't ask again and again)
  creditTried = key; crediting = true;
  // the server checks the goal days and saves the companion's new level
  ck("credit").then(r => { const ups = r.ups;
    if (ups) flash("\u2B50 " + esc(s.petName || companionOf(s).name) + " went up " + (ups === 1 ? "a level" : ups + " levels") + " for staying healthy!", true); else render(); })
    .catch(() => {}).finally(() => { crediting = false; });
}
function flash(m, ok) { flashMsg = m; flashOk = !!ok; render(); clearTimeout(flashTimer); flashTimer = setTimeout(() => { flashMsg = null; render(); }, 4000); }
const app = document.getElementById("app");

// Nov 7: still loading after 15 s → say so, with Reload and Google sign-in, instead of "Loading your class…" forever
let slowLoad = false;
setTimeout(() => { if (!PREVIEW && (!loaded.c || !loaded.s) && !error) { slowLoad = true; render(); } }, 15000);
if (!configured) { error = "This page isn’t connected yet. Ask your teacher."; render(); }
else {
  onAuthStateChanged(auth, u => {
    if (!u) { anonSignIn().catch(e => { error = "Couldn’t connect (" + e.code + "). Try reloading."; render(); }); return; }
    if (watching || started) return;
    started = true;
    // Nov 7: never wait forever on the seat check (a slow or blocked network used to leave "Loading your class…" up for good)
    Promise.race([seatUp().catch(() => {}), new Promise(r => setTimeout(r, 10000))]).then(() => { if (!watching) startWatch(); });
    // Pause when the tab has been hidden for 2 minutes (no Firebase reads while nobody is looking); catch up when it's back.
    let hideTimer = null, awayTimer = null;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { clearTimeout(hideTimer); hideTimer = setTimeout(stopWatch, 120000);
        // on another tab for a minute in the middle of a battle: the battle ends (Nov 3)
        clearTimeout(awayTimer); if (!PREVIEW) awayTimer = setTimeout(() => endMyBattle("away"), 60000); }
      else { clearTimeout(hideTimer); clearTimeout(awayTimer); if (!watching) startWatch(); }
    });
    // closing the tab or going to another page ends a battle right away
    addEventListener("pagehide", () => { if (!PREVIEW) endMyBattle("left"); });
    setInterval(() => liveRender(), 60000);   // arena opens/closes on the clock
  });
}

// Sit this device down as a student: a fresh personal link claims the seat; otherwise ask Firebase which seat it has.
async function seatUp() {
  if (PREVIEW) return;
  // Nov 6: students sign in with their school Google account only. Personal-link seats (no email) don't count anymore.
  const info = await seatInfo();
  seat = info && info.email ? info.sid : null;
  if (!seat) { try { seat = await googleReseat(); } catch (e) { seat = null; } }
  if (!seat) { me = null; save(null);
    if (linkK || (info && !info.email)) seatErr = "Personal links don\u2019t work anymore. Sign in with your school Google account below."; }
  if (linkK || Q.get("s")) history.replaceState(null, "", location.pathname);   // hide old link codes
  try { seat ? localStorage.setItem("ck-seat", seat) : localStorage.removeItem("ck-seat"); } catch (e) {}
  if (seat) { me = seat; save(seat); }
}
let watching = false, started = false, unsubMain = [];
// Classmates come from their public cards; this student's own full save comes from their own doc (watchMe in subMine).
// (Before the console has made the cards, the page falls back to reading the saves directly: legacy.)
let cards = [], cardsIn = false, mine = null, mineIn = false, minePending = true, legacy = null, cardTimer = null;
function onStudents(l) { students = applyDisplayNames(l); loaded.s = true; nameBattles(); const s = students.find(x => x.id === me); if (s && !PREVIEW && trades.length) settleTrades(collectorCtx(s)); liveRender(); maybeCredit(); }
function noStudents(e) { if (e && e.code === "permission-denied" && !seat && !PREVIEW) { students = []; loaded.s = true; seatErr = seatErr || " "; render(); return; } error = "Couldn\u2019t load your class (" + e.code + ")."; render(); }
function mergeStudents() {
  if (!cardsIn || (me && !mineIn)) return;
  const l = cards.filter(x => x.id !== me);
  if (mine) l.push(Object.assign({}, mine));
  onStudents(l);
  if (!minePending) syncCard();
}
// Keep this student's public card the same as their save (minus the private parts). Only after Firebase has the save.
function syncCard() {
  if (PREVIEW || !seat || !mine || mine.id !== me) return;
  const want = cardOf(mine), cur = cards.find(x => x.id === me), has = cur ? Object.assign({}, cur) : null;
  if (has) delete has.id;
  if (has && sameData(want, has)) return;
  clearTimeout(cardTimer); cardTimer = setTimeout(() => saveCard(me, want).catch(() => {}), 1200);
}
function startWatch() {
  watching = true;
  unsubMain = [
    me ? watchRewardPic(me, d => { rpic = d && d.img; try { setMyQuestPics(d && d.q); setMyLgPics(d && d.lg); } catch (e) {} liveRender(); }) : () => {},
    watchNewsPics(m => { npics = m || {}; npic = npics.pic || null; liveRender(); }),
    watchClass(c => { cls = c; setSeason(c); loaded.c = true; if (!PREVIEW && checkVersion(c, false)) return; liveRender(); maybeCredit(); }, e => { error = "Couldn’t load your class (" + e.code + ")."; render(); }),
    PREVIEW ? watchStudents(onStudents, noStudents) : watchCards(l => { cards = l; cardsIn = true; if (!l.length && !legacy) legacy = watchStudents(l2 => { cards = l2; mergeStudents(); }, () => {}); mergeStudents(); }, noStudents)
  ];
  subFor = undefined; subMine();
}
function stopWatch() {
  watching = false; unsubMain.forEach(f => { try { f(); } catch (e) {} }); unsubMain = [];
  if (legacy) { try { legacy(); } catch (e) {} legacy = null; } cardsIn = false;
  unsubMine.forEach(f => { try { f(); } catch (e) {} }); unsubMine = []; subFor = undefined;
}

// Show battle players by their display name (first name, plus last initial if two share it).
// Listen only to this student's own battles/trades (+ battles going on right now). Re-subscribes when the name changes.
let subFor = undefined, unsubMine = [];
function subMine() {
  if (subFor === me) return;
  subFor = me; unsubMine.forEach(f => f()); battles = []; trades = [];
  mine = null; mineIn = !me || PREVIEW;
  unsubMine = [
    me && !PREVIEW ? watchMe(me, (d, pending) => { mine = d; mineIn = true; minePending = pending; mergeStudents(); }, () => { mineIn = true; mergeStudents(); }) : () => {},
    watchMyBattles(me, l => { battles = l; nameBattles(); liveRender(); }, () => {}),
    watchMyTrades(me, l => { trades = l; tbSetTrades(l); const s = students.find(x => x.id === me); if (s && !PREVIEW) settleTrades(collectorCtx(s)); liveRender(); }, () => {})
  ];
}
function nameBattles() { battles.forEach(b => [b.a, b.b].forEach(x => { const s = x && students.find(y => y.id === x.id); if (s) x.name = s.name; })); }

// Every save that changes creatures names the families it added or changed (collTouch); the rules check them one by one.
function withTouch(data) {
  if (!data || !data.coll || data.collTouch) return data;
  const s = students.find(x => x.id === me), was = (s && s.coll) || {};
  const touch = Object.keys(data.coll).filter(f => JSON.stringify(data.coll[f]) !== JSON.stringify(was[f]));
  return Object.assign(data, { collTouch: touch });
}
function updateDoc(ref, data) { return saveDoc(ref, withTouch(data)); }
async function patch(data, quiet) {
  withTouch(data);
  const s = students.find(x => x.id === me); if (s) Object.assign(s, data);
  if (!quiet) render(true);
  try { await updateDoc(studentRef(me), data); } catch (e) { flash("That didn’t save — ask your teacher. (" + (e.code || e.message) + ")"); }
}

// Badges are saved the moment they're earned and never taken away (the teacher console saves them too).
let badgeWriting = false, partyKey = "";
function lockBadges(s) {
  if (badgeWriting || PREVIEW) return;
  const ids = newlyEarned(s, battles, cls); if (!ids.length) return;
  const at = new Date().toISOString(), data = {};
  ids.forEach(id => { data["badges." + id] = at; });
  s.badges = Object.assign({}, s.badges || {}); ids.forEach(id => { s.badges[id] = at; });
  badgeWriting = true;
  updateDoc(studentRef(s.id), data).catch(() => {}).finally(() => { badgeWriting = false; });
}
// 🦸 Phoenix Feather pop-up: shows once for each new cape (capeSeen = when the newest cape already shown was given;
// a time, not a count, because a new week clears the capes).
const capeCount = s => (s.items || []).filter(i => i.id === "cape").map(i => String(i.at || "")).sort().pop() || "";
let capeInit = false;
function capeParty(s) {
  const n = capeCount(s);
  if (s.capeSeen == null || typeof s.capeSeen !== "string") { if (!capeInit && !PREVIEW) { capeInit = true; s.capeSeen = n; updateDoc(studentRef(s.id), { capeSeen: n }).catch(() => {}); } return ""; }   // capes from before this pop-up existed
  if (!n || n <= s.capeSeen) return "";
  const c = companionOf(s), nm = esc(s.petName || c.name);
  let conf = ""; const cols = ["#E63946", "#FFD166", "#4CC9F0", "#FFFFFF", "#F77F00"];
  for (let i = 0; i < 70; i++) conf += '<i style="left:' + ((i * 37) % 100) + "%;background:" + cols[i % cols.length] + ";animation-delay:" + ((i * 0.13) % 3).toFixed(2) + "s;animation-duration:" + (2.6 + (i % 5) * 0.4).toFixed(1) + 's;"></i>';
  return '<div class="bdayover capeover" role="dialog" aria-label="Phoenix Feather"><div class="confetti" aria-hidden="true">' + conf + "</div>" +
    '<div class="bdaybox capebox"><img class="phxrise" src="assets/ui/phoenix-rise.webp" alt="" onerror="this.outerHTML=\'<div class=&quot;bdaycake capeicon&quot;>\\u{1F525}</div>\'"><h2>' + nm + " is BACK!</h2>" +
    '<div class="stage capestage" aria-hidden="true">' + petHTML(c, null) + "</div>" +
    "<p>You hit <b>" + goalXP(cls) + " XP</b> and earned a <b>Phoenix Feather</b>! It burst into flames and brought " + nm + " back to <b>full health</b>. \u{1F4AA}</p>" +
    '<div class="row" style="justify-content:center;margin-top:12px;"><button class="btn big bday" data-capeok="1">\u{1F525} Welcome back, ' + nm + "!</button></div></div></div>";
}
// 🎂 Birthday pop-up: shows once each time the teacher sends a birthday egg (bdaySeen counts the ones already shown).
let bdayChimed = false;
function birthdayParty(s) {
  if (!((Number(s.birthdayEggs) || 0) > (Number(s.bdaySeen) || 0))) return "";
  const cols = ["#FF7AC6", "#FFB84D", "#7AD7FF", "#B28CFF", "#7BE0A0", "#FFE066"];
  let conf = "";
  for (let i = 0; i < 70; i++) conf += '<i style="left:' + ((i * 37) % 100) + "%;background:" + cols[i % cols.length] + ";animation-delay:" + ((i * 0.13) % 3).toFixed(2) + "s;animation-duration:" + (2.6 + (i % 5) * 0.4).toFixed(1) + "s;" + (i % 3 ? "" : "border-radius:50%;") + '"></i>';
  return '<div class="bdayover" role="dialog" aria-label="Happy birthday"><div class="confetti" aria-hidden="true">' + conf + "</div>" +
    '<div class="bdaybox"><div class="bdaycake">\u{1F382}</div><h2>Happy Birthday, ' + esc(s.name) + "!</h2>" +
    '<img src="assets/creatures/l28-1.webp" alt="" class="bdaywish">' +
    "<p>Ms. Ariana sent you a <b>birthday egg</b>! Something magical is waiting inside\u2026 \u2728</p>" +
    '<div class="row" style="justify-content:center;gap:10px;margin-top:12px;"><button class="btn big bday" data-bdayok="hatch">\u{1F95A} Open my birthday egg!</button>' +
    '<button class="btn ghost" data-bdayok="later">Later</button></div></div></div>';
}
function birthdayTune() {
  try { if (localStorage.getItem("ck-mute") === "1") return; } catch (e) {}
  try {   // "Happy Birthday" first line
    const ac = new (window.AudioContext || window.webkitAudioContext)(), t = ac.currentTime;
    [[392, .3], [392, .15], [440, .45], [392, .45], [523, .45], [494, .9]].reduce((at, [f, d]) => {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(0.16, t + at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + at + d);
      o.connect(g).connect(ac.destination); o.start(t + at); o.stop(t + at + d + 0.05); return at + d;
    }, 0);
  } catch (e) {}
}
function badgeChime() {
  try { if (localStorage.getItem("ck-mute") === "1") return; } catch (e) {}
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)(), t = ac.currentTime;
    [523, 659, 784, 1047].forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.12); g.gain.exponentialRampToValueAtTime(0.18, t + i * 0.12 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.5);
      o.connect(g).connect(ac.destination); o.start(t + i * 0.12); o.stop(t + i * 0.12 + 0.55);
    });
  } catch (e) {}
}

// The teacher can battle too: she's added to the arena list as "Ms. Ariana" once she has a starter creature.
function collectorCtx(s) {
  const t = cls && cls.teacher ? teacherPlayer(cls) : null;
  return { cls, students: t && hasStarter(t) ? students.concat([t]) : students, battles, trades, me: s, patch, render, flash };
}
// ⏳ keep the countdown ticking without redrawing the page (and hide it when time is up)
setInterval(() => { document.querySelectorAll("[data-cdat]").forEach(el => { const t = countdownLeft(el.dataset.cdat); if (t) el.textContent = t; else { const box = el.closest(".countdown"); if (box) box.remove(); } }); }, 30000);
// While a finger/mouse is pressed, hold page redraws until it lifts. Otherwise a redraw from someone else's
// update (25 kids playing at once) swaps the button out mid-click and the click is lost.
let ptrDown = false, heldRender = null;
addEventListener("pointerdown", () => { ptrDown = true; }, true);
const ptrUp = () => setTimeout(() => { ptrDown = false; if (heldRender !== null) { const f = heldRender; heldRender = null; render(f); } }, 60);
addEventListener("pointerup", ptrUp, true); addEventListener("pointercancel", ptrUp, true);
// Live updates from the database are bundled into one redraw.
let liveTimer = null;
let liveNow = false;   // true while redrawing for a database update (typed text is kept)
function liveRender() { if (liveTimer) return; liveTimer = setTimeout(() => { liveTimer = null; liveNow = true; try { render(); } finally { liveNow = false; } }, 120); }
// Keep what the user typed (and where the cursor is) when the page redraws for someone else's update.
function saveFields(root) {
  const out = {}, act = document.activeElement;
  root.querySelectorAll("input[id], textarea[id], select[id]").forEach(el => {
    if (el.type === "file" || el.type === "checkbox" || el.type === "radio") return;
    const changed = el.tagName === "SELECT" ? [...el.options].some(o => o.selected !== o.defaultSelected) : el.value !== el.defaultValue;
    if (changed || el === act) out[el.id] = { v: el.value, focus: el === act, s: el.selectionStart, e: el.selectionEnd };
  });
  return out;
}
function restoreFields(saved) {
  Object.entries(saved).forEach(([id, f]) => {
    const el = document.getElementById(id); if (!el) return;
    el.value = f.v;
    if (f.focus) { el.focus(); try { el.setSelectionRange(f.s, f.e); } catch (e) {} }
  });
}
/* 🌊 Nov 13 (Ms. Ariana): when the Kingdom opens for a student it pops up full screen (once a week on this device),
   and while it stays open a big button on every page takes them back in. No database reads or writes: the "seen"
   mark is kept in this browser only (localStorage), so a new device shows the pop-up once more. */
const kdPopKey = (s, cls) => "ck-kdpop:" + s.id + ":" + kdOf(s, cls).w;
function kdPopSeen(s, cls) { try { return localStorage.getItem(kdPopKey(s, cls)) === "1"; } catch (e) { return false; } }
function kdPopMark(s, cls) { try { localStorage.setItem(kdPopKey(s, cls), "1"); } catch (e) {} kdPopHide = kdPopKey(s, cls); }
let kdPopHide = null, kdPopHtml = "";   // also remembered in memory, for browsers that block storage
function kdPop(s, cls) {
  if (PREVIEW || !s || !cls || !kdUnlocked(s, cls) || kdPopSeen(s, cls) || kdPopHide === kdPopKey(s, cls)) return "";
  return '<div class="kdopen"><div class="kdopenbox" style="background-image:url(assets/kingdom/kingdom-gate.webp)"><div class="kdopenin">' +
    '<img class="kdpopq" src="assets/kingdom/queen-wave.webp" alt=""><img class="kdpopc" src="assets/kingdom/captain-wave.webp" alt="">' +
    "<h2>\u{1F389} The Axolotl Kingdom is OPEN!</h2><p>" + (kdPass(s, cls) && !vaultMet(s, cls) ? "Ms. Ariana gave you a special Kingdom pass this week!" : "You reached your weekly XP goal and closed all your rings.") + " Queen Bubbles and Captain Duck are waiting for you!</p>" +
    '<button class="kdpopgo" data-kdenter="1">\u{1F30A} Enter the Kingdom!</button><button class="kdpoplater" data-kdlater="1">Maybe later</button>' +
    '<small>It stays open until Sunday 10 pm.</small></div></div></div>';
}
function kdReturnBar(s, cls) {
  if (!s || !cls || !kdUnlocked(s, cls)) return "";
  return '<button class="kdreturn" data-kdenter="1"><img src="assets/kingdom/duck-sub.webp" alt=""><span><b>\u{1F30A} Go to the Axolotl Kingdom!</b><small>It\u2019s open for you until Sunday 10 pm' + (kdTodo(s, cls) ? " \u00b7 there\u2019s something to do!" : "") + "</small></span><em>\u25B6</em></button>";
}
// 📺 Nov 17 (Morning mode): Ms. Ariana pops a page open on every screen: cls.popShow = { id, page: "check" | "vault", t }
let popSeen = null;
function popFollow() {
  const P = cls && cls.popShow; if (!P || !P.id) return;
  if (popSeen === null) { popSeen = Math.abs(Date.now() - (Number(P.t) || 0)) > 120000 ? P.id : ""; }   // opened long ago: don't jump
  if (popSeen === P.id) return; popSeen = P.id;
  if (tab === "planet" || tab === "kd" || document.getElementById("kdgame") || document.getElementById("pjroot")) return;   // not in the middle of Planet JP / the Kingdom
  if (P.page === "gshow") { if (gsOn(cls)) { tab = "haunt"; setTimeout(() => gsOpenNow(), 300); } return; }
  if (P.page === "solo") { if (soloOn(cls)) { tab = "haunt"; setTimeout(() => { const c = document.querySelector(".solobrew"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); }, 300); } return; }
  if (P.page === "chal") { tab = "chal"; setTimeout(() => scrollTo({ top: 0, behavior: "smooth" }), 80); return; }   // 🏆 Dec 10
  if (P.page === "check") { tab = "check"; setTimeout(() => scrollTo({ top: 0, behavior: "smooth" }), 80); }
  else if (P.page === "vault") { tab = doorsLive(cls) ? "doors" : "pet"; setTimeout(() => { const v = document.querySelector(".vaultcard"); if (v) v.scrollIntoView({ behavior: "smooth", block: "center" }); }, 250); }
}
// 📁 Nov 19: cards that stay folded until the student opens them (remembered on this computer)
const FOLD_DEF = { paint: 1, comps: 1, side: 1, rename: 1 };
const foldOpen = k => { try { return localStorage.getItem("ck-fold-" + k) === "1"; } catch (e) { return false; } };
function foldWrap(key, html) {
  if (!html || html.indexOf('<div class="card') !== 0) return html;
  const a = html.indexOf('<div class="card-head">'); if (a < 0) return html;
  const b = html.indexOf("</div>", a); if (b < 0) return html;
  const open = foldOpen(key), btn = '<button class="ckfoldbtn" data-ckfold="' + key + '" aria-expanded="' + open + '">' + (open ? "\u25B2 Close" : "\u25BC Open") + "</button>";
  const head = html.slice(0, b) + btn + "</div>";
  const card = head.replace('<div class="card', '<div data-ckfold="' + key + '" class="card ckfold' + (open ? " isopen" : ""));
  return open ? card + html.slice(b + 6) : card + "</div>";
}
// 🎩 Nov 19: Ms. Ariana's pictures for the gear tiles (the companions still wear the hand-placed versions)
const GEAR_PIC = { cap: "assets/gear/cap.webp", shades: "assets/gear/shades.webp", hat: "assets/gear/cozy-hat.webp" };
// 🔥 Nov 19: the streak flame — one picture, recolored by streak length (grey ember → orange → blue → purple → gold → rainbow)
const FLAME = [[30, "rainbow", "Rainbow Flame!"], [20, "gold", "Golden Flame!"], [10, "purple", "Purple Flame!"], [5, "blue", "Blue Flame!"], [1, "orange", "Orange Flame"], [0, "ember", ""]];
function streakFlame(sim, goal) {
  const n = sim.hitRun || 0, f = FLAME.find(x => n >= x[0]), nextC = FLAME.slice().reverse().find(x => x[0] > n);
  const g = GEAR.filter(x => !x.ghost && !x.turkey && !x.jingle && !x.frost && !x.heart && !x.lucky && !x.spring && !x.months && !sim.unlocked.includes(x.id)).sort((a, b) => a.streak - b.streak)[0];
  const need = g && sim.alive ? Math.max(1, g.streak - n) : 0, colNeed = nextC ? nextC[0] - n : 0;
  const nextLine = need ? need + " more day" + (need === 1 ? "" : "s") + " \u2192 <b>" + esc(g.name) + "</b>" : nextC ? colNeed + " more day" + (colNeed === 1 ? "" : "s") + " \u2192 <b>" + nextC[2].replace("!", "") + "</b>" : "You\u2019re on fire! Keep it going!";
  let seen = 0; try { seen = Number(localStorage.getItem("ck-flame-" + me)) || 0; } catch (e) {}
  const burst = f[0] >= 5 && seen < f[0]; if (burst) { try { localStorage.setItem("ck-flame-" + me, String(f[0])); } catch (e) {} }
  return '<div class="ckflame fl-' + f[1] + (burst ? " burst" : "") + '" style="--fs:' + (n >= 20 ? 1.15 : n >= 10 ? 1.08 : n >= 5 ? 1.03 : 1) + '">' +
    '<div class="flpic"><img src="assets/ui/ck/streak-flame.webp" alt=""><b>' + n + "</b>" + (burst ? '<span class="flnew">' + f[2] + "</span>" : "") + "</div>" +
    '<div class="flinfo"><div class="fltitle">' + (n ? n + " day streak" : "Start a streak today!") + "</div>" +
    '<div class="flsub">Hit ' + goal + " XP every school day to keep it burning</div>" +
    '<div class="flnext">' + nextLine + '</div><span class="flbest">\u{1F3C6} Best: ' + (sim.bestRun || 0) + "</span></div></div>";
}
let celebHtml = "", presHtml = "";
function presSync(html) {
  let L = document.getElementById("presroot");
  if (!L) { L = document.createElement("div"); L.id = "presroot"; document.body.appendChild(L); }
  if (html === presHtml) return; presHtml = html; L.innerHTML = html;
}
// 🖼️ Nov 19: a picture of what the present holds (emoji if there's no picture for it)
const coinPic = S => S.key === "gobble" ? "assets/feast/ing-corn.webp" : S.key === "jingle" ? "assets/xmas/ic-present.webp" : "";
function prizePic(r, S) {
  const id = r && r.id, ev = "assets/egg-" + S.key + ".webp";
  const src = /^xp/.test(id || "") ? "assets/planet/star-coin.webp" : id === "dust25" ? "assets/planet/stardust.webp" : id === "cur20" || id === "g1" ? coinPic(S)
    : id === "egg" || id === "g3" ? "assets/egg-common.webp" : id === "tegg" ? ev : id === "g4" ? (r.leg ? "assets/egg-legendary.webp" : "assets/egg-rare.webp")
    : (id === "ing" || id === "g2i" || id === "g3i") && S.key === "gobble" && r.ing ? ({ Corn: "assets/feast/ing-corn.webp", Potatoes: "assets/feast/ing-potato.webp", Bread: "assets/feast/ing-bread.webp", "Pie Spice": "assets/feast/ing-spice.webp" })[r.ing.name] || "" : "";
  return src;
}
// the season's present: a harvest basket in Gobble-Palooza, a wrapped present in Jingle Jam
const giftPic = S => S.key === "gobble" ? "assets/gobble/cornucopia.webp" : S.key === "jingle" ? "assets/xmas/ic-present.webp" : "";
function celebSync(html) {
  let L = document.getElementById("celebroot");
  if (!L) { L = document.createElement("div"); L.id = "celebroot"; document.body.appendChild(L); }
  if (html === celebHtml) return; celebHtml = html; L.innerHTML = html;
}
function render(force) {
  kdPopHtml = "";
  try { popFollow(); } catch (e) {}
  try { setGrinchMe(students.find(x => x.id === me) || null); } catch (e) {}
  // 🎡 Nov 13: Spin to Pick covers the screen while Ms. Ariana's wheel is open (its own layer, so it never restarts)
  try { wheelSync({ cls, me: students.find(x => x.id === me) || null, preview: !!PREVIEW, save: d => patch(d, true) }); } catch (e) {}
  try { showdownSync({ cls }); } catch (e) {}
  try { wcSync({ cls, students }); } catch (e) {}
  try { const me1 = students.find(x => x.id === me); dcSync({ st: me1 && me1.companionId ? me1 : null, cls, kids: students, patch: d => patch(d, true), preview: !!PREVIEW, rerender: () => render(true) }); } catch (e) { console.error(e); }   // 🏆 Winter Cup
  // 🔒 Dec 10: the Daily Challenge is ready to finish: stay on the Challenges tab (full screen) until it's done
  if (dcMust()) { if (tab !== "chal") tab = "chal";
    ["kdgame", "pjroot", "kqrace", "kqbake", "kqexplore", "kqhatch"].forEach(i => { const e = document.getElementById(i); if (e) e.remove(); }); document.body.classList.remove("kdmode", "pjmode"); }
  try { lvlSync({ cls, me: students.find(x => x.id === me) || null }); } catch (e) {}
  try { shoutSync({ cls, me: students.find(x => x.id === me) || null }); } catch (e) {}   // 📣 Nov 16: Shoutouts on every screen
  try { const st0 = students.find(x => x.id === me) || null;   // 📰 Nov 16: announcements popped open by the teacher (Morning / Afternoon mode)
    newsPopSync({ cls, st: st0, students, pics: npics, seen: () => { if (st0 && !PREVIEW && newsKey(cls) && !newsRead(st0, cls)) markSeen(st0.id, newsKey(cls)); } }); } catch (e) {}
  try { rocketSync(cls, students, true); } catch (e) {}   // 🚀 "Blast off today's rockets"
  if (ptrDown) { heldRender = heldRender || !!force; return; }
  if (watching && loaded.c && subFor !== me) subMine();
  if (wheelBusy) return;          // don't redraw mid-spin; the spin calls render() when it stops
  if (!force && collectorBusy()) return;   // egg hatch / page flip animations call render(true) themselves
  const active = document.activeElement, keep = active && active.id && active.matches("input") ? { id: active.id, pos: active.selectionStart } : null;
  // battle on screen: draw ONLY the battle (no page under it, no badge / Hall of Fame / party checks) until it closes (Nov 3: less lag)
  const bcur = cls && loaded.c && loaded.s && !error ? students.find(x => x.id === me) : null;
  if (bcur && bcur.companionId && !lockOf(cls, bcur.id) && battleShowing()) {
    if (battleScroll == null) battleScroll = scrollY;
    app.innerHTML = (flashMsg ? '<div class="banner ' + (flashOk ? "info" : "bad") + '">' + esc(flashMsg) + "</div>" : "") + collectorOverlays(collectorCtx(bcur));
    partySync(Object.assign(collectorCtx(!PREVIEW ? bcur : null), { noTake: true })); axoSync(false); return; }
  // ⚠️ Nov 16 (Ms. Ariana): after she takes rewards back for removed XP, the student must read this and press I understand.
  // Nothing else in the Keep works until then; an open Planet JP or Axolotl Kingdom closes.
  { const xs = cls && students.find(x => x.id === me);
    if (xs && xs.xpRemoved && xs.xpRemoved.id && xs.xpRemovedSeen !== xs.xpRemoved.id && !PREVIEW) {
      if (tab === "planet" || tab === "kd") tab = "pet";
      ["kdgame", "pjroot", "kqrace", "kqbake", "kqexplore", "kqhatch"].forEach(i => { const e = document.getElementById(i); if (e) e.remove(); });
      document.body.classList.remove("kdmode", "pjmode");
      app.innerHTML = '<div class="xrlock"><div class="xrbox"><div class="xric">⚠️</div><h2>' + (xs.xpRemoved.why === "vault" ? "Your vault was closed again" : "Rewards have been removed") + "</h2>" +
        (xs.xpRemoved.why === "vault" ? "<p>Your Treasure Vault opened by mistake last time, so " + "Ms. Ariana" + " closed it again and took back what was inside. Keep earning XP to open your next one!</p>"
          : "<p>Rewards have been removed as your XP was removed for academic dishonesty.</p>") +
        '<button class="btn gold big" data-xrok="' + esc(xs.xpRemoved.id) + '">I Understand</button></div></div>';
      return; } }
  const bme = cls && students.find(x => x.id === me);
  const pjMode = tab === "planet" && !!bme && !!cls && (pjOpen(bme, cls) || (PREVIEW && planetOn(cls)));   // 🪐 Nov 9: Planet JP fills the page (no banners)
  document.body.classList.toggle("pjmode", pjMode);
  // 🌊 Nov 13: the Axolotl Kingdom fills the page too, while the student can be inside (no banners, no tab bar)
  const kdMode = tab === "kd" && !!bme && !!cls && (kdUnlocked(bme, cls) || (PREVIEW && kdOn(cls)));
  document.body.classList.toggle("kdmode", kdMode);
  document.body.classList.toggle("ck", !pjMode && !kdMode); document.body.dataset.cktab = tab;
  fallSync();   // 🍂 Nov 18: real falling leaves during the fall mini events   // 🏰 Nov 17: the Castle Keep look (css: body.ck). Not data-tab: clicks look for [data-tab]
  let h = pjMode || kdMode ? "" : cls ? breakBanner(bannerFor(cls, bme && Number(bme.wkGoal) > 0 ? wkGoalOf(bme, cls) : 0)) + pinnedTop(bme, cls) + newsPill(bme, cls) + boostHTML(cls) : BANNER;   // Nov 18 (Ms. Ariana): the countdown, Duck Showdown and Secret Students bars live on the Announcements page only   // Nov 4: the subject wheel was removed
  if (flashMsg) h += '<div class="banner ' + (flashOk ? "info" : "bad") + '">' + esc(flashMsg) + "</div>";
  if (error) h += '<div class="card"><p class="lede">' + esc(error) + "</p></div>";
  else if ((!loaded.c || !loaded.s) && slowLoad) h += '<div class="card"><h2>Still loading\u2026</h2><p class="lede" style="margin-top:6px;">Your Keep is taking a long time to open. Try these:</p>' +
    '<ol class="small" style="margin:8px 0 10px 18px;"><li>Press <b>Reload</b>.</li><li>Sign in with your <b>@' + esc(SCHOOL_DOMAIN) + '</b> school account below.</li><li>Still stuck? Tell Ms. Ariana. The school internet may be blocking it on this computer.</li></ol>' +
    '<div class="row" style="gap:8px;"><button class="btn" onclick="location.replace(location.pathname)">\u21BB Reload</button></div></div>' + gsignCard();
  else if (!loaded.c || !loaded.s) h += '<div class="card"><p class="lede">Loading your class…</p></div>';
  else if (!cls) h += '<div class="card"><p class="lede">Your teacher hasn’t opened the Keep yet. Check back soon!</p></div>';
  else {
    if (cls.linksRequired && !seat && !PREVIEW && me) { me = null; save(null); }   // only a linked computer can open a student's page
    const s = students.find(x => x.id === me);
    if (me && !s && !seat) { me = null; save(null); }
    h += s ? (s.companionId ? viewMine(s) + (PREVIEW ? "" : '<div class="keepegglayer">' + keepEggHTML(s, cls, tab) + "</div>") : viewChoose(s)) : seat ? '<div class="card"><p class="lede">Loading your page\u2026</p></div>' : viewNames();
  }
  const cur = students.find(x => x.id === me);
  if (cur && cls && lockOf(cls, cur.id)) { app.innerHTML = lockScreen(lockOf(cls, cur.id), cur.name); axoSync(false); return; }   // \u{1F512} Ms. Ariana locked this Keep (Nov 1)
  if (cur && cur.companionId && cls) lockBadges(cur);
  const bday = !PREVIEW && cur && cur.companionId && cls && !prizeWheel && !present && !collectorBusy() && !questBusy() && !morningBusy() && !passBusy() && !surpriseBusy() && !kitchenBusy() && !partyBusy() && !miniBusy() ? birthdayParty(cur) : "";
  const cape = !bday && !PREVIEW && cur && cur.companionId && cls && !prizeWheel && !present && !collectorBusy() && !questBusy() && !morningBusy() && !passBusy() && !surpriseBusy() && !kitchenBusy() && !partyBusy() && !miniBusy() ? capeParty(cur) : "";
  const party = !bday && !cape && !PREVIEW && cur && cur.companionId && cls && !prizeWheel && !present && !collectorBusy() && !questBusy() && !morningBusy() && !passBusy() && !surpriseBusy() && !kitchenBusy() && !partyBusy() && !miniBusy() ? badgeParty(cur) : "";
  const hof = !bday && !cape && !party && !PREVIEW && cur && cur.companionId && cls && !prizeWheel && !present && !collectorBusy() && !questBusy() && !morningBusy() && !passBusy() && !surpriseBusy() && !kitchenBusy() && !partyBusy() && !miniBusy() ? hofParty(cur, students, cls) : "";
  const fields = liveNow ? saveFields(app) : {};
  miniSync(cls); fallSync(); emberSync(); kdArt();
  h = teacherize(h);   // Step C: this class's teacher name instead of "Ms. Ariana"
  app.innerHTML = h + kdPopHtml + (cur && cur.companionId && cls ? miniOverlay(cur, cls) : "") + partyOverlay(cur && cur.companionId ? cur : null, cls) + (cur && cur.companionId && cls ? kitchenOverlay(cur) : "") + (cur && cur.companionId && cls && !PREVIEW && !bday && !cape && !party && !hof ? surpriseOverlay(cur, cls) : "") + passOverlay() + bulkOverlay() + (cur && cur.companionId && !PREVIEW ? secretOverlay(cur) : "") + (cur && cur.companionId && cls && !PREVIEW && !bday && !cape && !party && !hof && !(cur.secretWin && cur.secretSeen !== cur.secretWin.date) ? freeOverlay(cur, cls) : "") + vaultOverlay() + prizeOverlay() + (cur && cur.companionId && cls ? nextPrizeOverlay(cur) : "") + (cur && cur.companionId && cls && !PREVIEW ? prizeNoOverlay(cur) : "") + (cur && cur.companionId && cls ? collectorOverlays(collectorCtx(cur)) + questOverlay(cur) + morningOverlay(cur, cls) : "");
  // 🎉 Nov 19: the badge / cape / birthday / Hall of Fame pop-ups live on their own layer and only change when what they show
  // changes. (Before, every page redraw rebuilt them, so they flickered and popped in a second time.)
  celebSync(party + cape + bday + hof);
  try { paperCards(); } catch (e) {}
  presSync(presentOverlay());   // 🎁 the present pop-up has its own layer too, so its door animation isn't restarted by redraws
  restoreFields(fields);
  if (!document.body.dataset.tubet) { document.body.dataset.tubet = "1"; setTimeout(() => document.body.classList.add("tubeready"), 2500); }   // 🧪 bars fill once
  try { if (cur && cls) adventSync({ st: cur, cls, preview: PREVIEW, patch: d => patch(d, true), render: () => render(true) }); } catch (e) {}
  try { if (cur && cur.companionId && cls) tourSync(cur, { preview: PREVIEW, patch: d => patch(d, true) }); } catch (e) {}   // 🧭 Nov 18: new-student tour
  axoSync(tab === "axo" && !!cur && !!cur.companionId && axoOn(cls), cur && cur.companionId ? cur : null, cls, d => patch(d, true), PREVIEW);   // 🫧 Bubble's Baby lives in its own frame under the page
  revengeSync({ st: cur && cur.companionId ? cur : null, cls, students, patch: d => patch(d, true), flash, preview: PREVIEW });
  heistSync({ st: cur && cur.companionId ? cur : null, cls, students, patch: d => patch(d, true), flash, preview: PREVIEW });
  try { mgSetup({ st: () => students.find(x => x.id === me), cls: () => cls, flash, patch: PREVIEW ? null : d => patch(d, true), rerender: () => render(true) }); } catch (e) {}
  try { incStudent({ st: () => students.find(x => x.id === me), cls: () => cls, students: () => students, flash, patch: d => patch(d, true) }); incRevealSync({ cls, me, closed: incClosed }); aucLiveSync({ cls, me, students }); } catch (e) {}   // 🏆 Dec 7
  try { const me = cur && cur.companionId ? cur : null; rkStudentSync({ cls, st: me, full: !!(me && cls && pjFuel(me, cls).full), patch: PREVIEW ? null : d => patch(d, true) }); } catch (e) {}   // 🚀 Dec 4
  { gshowSync({ st: cur && cur.companionId ? cur : null, cls, students, patch: d => patch(d, true), flash, preview: PREVIEW, pause: gsHold(), isPaused: gsHold });   // 🎈 Dec 4 (Ms. Ariana): a 60 XP / VIP Party always wins: the Showdown waits until it ends, so nobody misses their balloons
  }   // ⏸️ Dec 4: paused during Morning/Afternoon mode   // 🎄 the Great Present Heist, also on its own layer   // 🦃 Turducken's Revenge draws on its own layer
  tinselSync({ st: cur && cur.companionId ? cur : null, cls, preview: PREVIEW, rerender: () => render(true) });
  try { scSync({ st: cur && cur.companionId ? cur : null, cls, preview: PREVIEW, patch: d => patch(d, true) }); } catch (e) {}   // ✨ Sparkle Charm Day
  // 🔨 Dec 15: Auction House prize pictures (one small doc, only while an auction is on or being revealed) + a won Sparkle Charm coupon
  try { if (aucActive(cls) && !aucPicOff) aucPicOff = watchRewardPic("auction", d => { aucSetPics(d && d.pics); liveRender(); }); if (!PREVIEW && cur && cur.companionId) aucCharmSync(cur, cls, d => patch(d, true), flash); } catch (e) {}
  planetSync({ st: cur && cur.companionId ? cur : null, cls, patch: d => patch(d, true), preview: PREVIEW, rerender: () => render(true), calm: !collectorBusy() && !battleShowing() && !bday && !cape && !party && !hof && !dcBusy() });   // 🚀 Planet JP launch (its own layer)
  playSync({ st: cur && cur.companionId && cls ? cur : null, cls, students, patch: d => patch(d, true), preview: PREVIEW, rerender: () => render(true) });   // 🛝 Pet Playground + 🔔 Nebble Recess
  // ☀️ Nov 30: Morning / Afternoon mode pop-ups (rate the song, the warm-up, a slide's link, "look at the teacher's screen")
  try { const S = cls && mmState(cls); mxStudentSync({ cls, st: !PREVIEW && cur && cur.companionId ? cur : null, students, step: S ? S.step : null, pics: npics, patch: d => patch(d, true) }); } catch (e) { console.error(e); }
  // 🎉 Nov 29: REWARD TIME! pop-up when something new is earned (not over Planet JP / the Kingdom or any other pop-up)
  try { rewardSync({ st: !PREVIEW && cur && cur.companionId && cls && tab !== "planet" && tab !== "kd" ? cur : null, cls, students, battles: typeof battles !== "undefined" ? battles : [],
    busy: !!document.getElementById("mxroot") || domeBusy() || collectorBusy() || battleShowing() || questBusy() || morningBusy() || passBusy() || surpriseBusy() || kitchenBusy() || partyBusy() || miniBusy() || !!(bday || cape || party || hof),
    go: it => { if (it.id === "revenge" || it.id === "heist") { const b = document.createElement("button"); b.dataset[it.id === "revenge" ? "rv" : "hs"] = "open"; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); return; }
      const b = document.createElement("button"); b.dataset.tab = it.tab; b.dataset.ck = it.id; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); } }); } catch (e) { console.error(e); }
  nebbleSync({ st: cur && cur.companionId && cls ? cur : null, cls, out: !!(cur && cls && nebbleOut(cur, cls)), busy: collectorBusy() || battleShowing() || !!(bday || cape || party || hof), preview: PREVIEW, rerender: () => render(true) });   // 🐾 the Nebble buddy pops up around the Keep
  if (cur && cur.companionId && cls && !collectorBusy()) ultraSync({ st: cur, cls, patch: d => patch(d, true), flash, preview: PREVIEW });   // 🌈 Ultra eggs for goals reached
  if (battleScroll != null) { scrollTo(0, battleScroll); battleScroll = null; }
  if (cls) partySync(collectorCtx(cur && cur.companionId && !PREVIEW ? cur : null));
  if (bday && !bdayChimed) { bdayChimed = true; birthdayTune(); }
  if (party) { const key = unseenBadges(cur).join(","); if (key !== partyKey) { partyKey = key; badgeChime(); } }
  if (keep) { const n = document.getElementById(keep.id); if (n) { n.focus(); try { n.setSelectionRange(keep.pos, keep.pos); } catch (e) {} } }
}

// 🪐 "Explore Planet JP" (landing card / launch bar) opens the Planet JP tab
addEventListener("pj-tab", () => { if (tab !== "planet") pjBack = tab; tab = "planet"; planetZone(null); try { localStorage.setItem("ck-tab", tab); } catch (e) {} render(true); scrollTo({ top: 0 }); });
// 🔑 School Google sign-in (Nov 6): the button on the sign-in screens
const gsignCard = () => '<div class="card gsigncard"><div class="card-head"><h2>\u{1F511} Sign in with your school account</h2></div>' +
  '<p class="lede">Use your <b>@' + esc(SCHOOL_DOMAIN) + '</b> Google account to open your Keep on any computer.</p>' +
  '<button class="btn gsign" data-act="gsignin"' + (gBusy ? " disabled" : "") + '><span class="gG">G</span> ' + (gBusy ? "Signing in…" : "Sign in with Google") + "</button></div>";
// "Ms. Ariana" in the game's words → this class's teacher (classes without a teacher name keep the words as they are)
function teacherize(html) {
  const t = cls && cls.teacherName; if (!t || t === "Ms. Ariana") return html;
  return String(html).replace(/Ms\.(?:\s|&nbsp;|\u00a0)Ariana/g, esc(t));
}
function viewNames() {
  return (seatErr.trim() ? '<div class="banner bad">' + esc(seatErr) + "</div>" : "") + gsignCard();   // Nov 6: Google sign-in only
}

function notYou(s) {
  if (PREVIEW) return '<div class="previewbar"><span>\u{1F440} <b>Teacher preview:</b> you\u2019re seeing ' + esc(s.name) + '\u2019s page. Nothing you click here is saved.</span>' +
    '<label>View as <select id="previewPick">' + students.map(x => '<option value="' + x.id + '"' + (x.id === s.id ? " selected" : "") + ">" + esc(x.name) + "</option>").join("") + "</select></label></div>";
  return '<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px;"><span class="lede">Hi, <b>' + esc(s.name) +
    '</b>!</span>' + (seat ? '<button class="btn ghost small" data-act="gsignout">Sign out</button>' : '<button class="btn ghost small" data-act="notMe">Not you?</button>') + "</div>";
}

/* 🥚 Nov 18 (Ms. Ariana): a new student picks their STARTER creature (not the old basic companions) and names it.
   The server gives the starter (op "starter"); the page saves companionId (the old field the page still checks), the name,
   and joined (today), which starts the new-student tour and lets the console excuse the rest of their first week. */
function starterPic(f) { const c = crCreature(((crFamily(f) || {}).forms || [])[0]); return c || null; }
function viewChoose(s) {
  const have = hasStarter(s), pf = have ? null : picking && CR_STARTERS.includes(picking) ? picking : null, pc = pf && starterPic(pf);
  let h = notYou(s) + '<div class="card choosecard"><div class="card-head"><h2>\u{1F95A} Choose your companion</h2></div>' +
    '<p class="lede" style="margin-bottom:12px;">' + (have ? "Give your companion a name!" : "Welcome to the Keep! Pick your <b>starter creature</b>. It’s your companion, and it grows and evolves as you earn XP.") + "</p>";
  if (!have) h += '<div class="pickgrid startpick">' + CR_STARTERS.map(f => { const c = starterPic(f); if (!c) return "";
    return '<button class="pick' + (pf === f ? " on" : "") + '" data-pick="' + f + '"><img src="' + esc(c.img) + '" alt=""><span class="n">' + esc(c.name) + '</span><span class="tp">' + esc((c.types || []).join(" / ")) + "</span></button>"; }).join("") + "</div>";
  if (have || pc) {
    const nm = pc ? pc.name : (companionOf(s) || {}).name || "companion";
    h += '<div class="row" style="margin-top:16px;"><div class="field" style="flex:1;min-width:200px;"><label for="petName">Name your ' + esc(nm) + '</label>' +
      '<input id="petName" type="text" maxlength="22" placeholder="' + esc(nm) + '" value="' + esc(draftName) + '"></div>' +
      '<button class="btn" data-act="choose">Choose ' + esc(nm) + "</button></div>";
  }
  return h + "</div>";
}

function viewMine(s) {
  fxFor = s;
  const c = companionOf(s), sim = simulate(s, cls), t = tier(sim), worn = wornItem(s, sim);
  const bd = boardDay(cls, students), side = sidekickToday(s, bd), rec = recordedDays(cls), goal = goalXP(cls);
  const status = arr5(s.status, ""), early = arr5(s.early, false);
  let msg;
  if (!sim.started) msg = "Hit " + goal + " XP every day to keep " + esc(s.petName || c.name) + " healthy!";
  else if (!sim.alive) msg = sim.capeReady ? "You earned a Phoenix Feather! " + esc(s.petName || c.name) + " is on the way back\u2026" : esc(s.petName || c.name) + " disappeared. Hit " + goal + " XP to earn a Phoenix Feather.";
  else if (sim.atRisk) msg = "Half health! Hit " + goal + " XP tomorrow or " + esc(s.petName || c.name) + " disappears.";
  else msg = esc(s.petName || c.name) + " is at full health. Keep it up!";

  const haunt = eventMode(cls) || gsOn(cls), candy = haunt ? candyLeft(s) : 0, S = seasonOf(cls);
  if (tab === "haunt" && !haunt) tab = "pet";
  const doorsOn = doorsLive(cls);
  if (tab === "doors" && !doorsOn) tab = "pet";
  if (tab === "hero") tab = "check";   // Hero Quest was removed (Oct 29)
  if (tab === "axo" && !axoOn(cls)) tab = "pet";
  if (tab === "kd" && !kdOn(cls)) tab = "pet";   // 🌊 Axolotl Kingdom (Nov 10)
  if (tab === "planet" && !pjOpen(s, cls) && !(PREVIEW && planetOn(cls))) tab = "pet";   // Planet JP closes at 12:55
  const tevs = [];   // team events are turned off (Oct 16) to keep the day simpler
  if (TEAM_EVENTS[tab] && !tevs.includes(TEAM_EVENTS[tab])) tab = "pet";
  // 🗂️ Nov 9 (Ms. Ariana): fewer tabs. Some tabs hold a few pages, switched with small buttons at the top (subBar).
  if (tab === "rmap") tab = "morning";   // the Reading Map is off the Keep
  if (tab === "puddle" && !puddleOn(cls)) tab = "morning";
  if (tab === "pass") tab = "check";
  if (tab === "limitless" && !lgLive(cls)) tab = "check"; if (tab === "spass" && !spLive()) tab = "check";   // ♾️ paused until it looks good (Ms. Ariana turns it on in the console)   // 🔥 Dec 18: the Season Pass is gone (the Streak Pass is on the Checklist)
  if (tab === "news" && newsKey(cls)) markSeen(s.id, newsKey(cls));
  if (tab === "axo") markSeen(s.id, "axo");
  const B = n => n ? ' <span class="tbadge">' + n + "</span>" : "";
  const nMq = mqReady(s, cls), nQ = readyTests(s).length, nPass = 0, nChk = todoCount(s, cls, students, battles) + spassReady(s, cls);
  // 🐾 Nov 19: Nebbles have their own tab at the top of My Companion (when the student has one)
  const nebCard = nebbleCard(s, cls, nebbleOut(s, cls)) || "", hasNeb = !!(nebCard || freeDoneCard(s)), hasAlb = albumCount(s) > 0;
  if (tab === "album" && !hasAlb) tab = "pet";
  if (tab === "nebble" && !hasNeb) tab = "pet";
  const lgOn = lgLive(cls);   // ♾️ Dec 18 (Ms. Ariana): Limitless takes the Trophies spot; Badges + Hall of Fame move under My Companion
  const GROUPS = { check: "check", spass: "check", news: "check", morning: "adv", quest: "adv", puddle: "adv", pass: lgOn ? "pet" : "tro", badges: lgOn ? "pet" : "tro", hof: lgOn ? "pet" : "tro", room: "room", axo: "room", nebble: "pet", album: "pet" };
  if (lgOn && tab === "tro") tab = "badges";
  const grp = GROUPS[tab] || tab; if (GROUPS[tab] && tab !== "axo") lastSub[grp] = tab;
  const firstOf = g => lastSub[g] || ({ check: "check", adv: "morning", tro: "badges", room: "room" })[g] || g;
  const mgHtml = cls ? mgStudent(s, cls, students) : "", chalOn = !!(cls && (dcBigOn(cls, s) || incOn(cls) || mgHtml));   // 🏆 Dec 7: the Challenges tab (right after the Checklist) when there's a challenge or an incentive
  if (tab === "chal" && !chalOn) tab = "check";
  const TABS = [["check", "\u2705 Checklist" + B(nChk)]].concat(chalOn ? [["chal", "\u{1F3C6} Challenges"]] : []).concat([["pet", "\u{1F43E} My Companion" + (lgOn ? B(nPass) : "")]])
    .concat(pjOpen(s, cls) || (PREVIEW && planetOn(cls)) ? [["planet", "\u{1FA90} Planet JP"]] : [])
    .concat(kdOn(cls) ? [["kd", "\u{1F30A} Kingdom" + B(kdTodo(s, cls) ? 1 : 0)]] : []).concat(haunt ? [["haunt", eventMode(cls) ? S.icon + " " + S.name : "\u{1F384} Grinch-a-Duck"]] : []).concat(doorsOn ? [["doors", "\u{1F6AA} " + doorName() + doorBadge(s)]] : [])
    .concat((s.clubs && Object.keys(s.clubs).length) || (s.clubPick && s.clubPick.length) ? [["clubs", "\u{1F3A8} Clubs" + B(clubsNew(s, cls))]] : [])
    .concat(tevs.map(E => [E.key, E.tab]))
    .concat([["adv", "\u{1F392} Adventures" + B(nMq + nQ + puddleReady(s, cls))], ["collect", "\u{1F95A} Creature Collector"], ["room", "\u{1F6CF}\uFE0F My Room" + B(axoOn(cls) && !seenAxo(s) ? 1 : 0)], ].concat(lgOn ? [["limitless", "\u267E\uFE0F Limitless Goal" + B(lgTodo(s))]] : [["tro", "\u{1F3C6} Trophies" + B(nPass)]]));
  kdPopHtml = kdPop(s, cls); let h = notYou(s) + planetBar(s, cls, PREVIEW) + kdReturnBar(s, cls) + '<div class="tabs maintabs" role="tablist" style="--cols:' + Math.ceil(TABS.length / 2) + '">' +
    TABS.map(([k, t]) => { const on = grp === k; return '<button role="tab" class="tab' + (on ? " on" : "") + '" data-tab="' + (on && tab === "axo" ? "room" : firstOf(k)) + '" aria-selected="' + on + '">' + tabPic(k, t) + "</button>"; }).join("") + "</div>";
  const SUBS = { check: [["check", "\u2705 Checklist" + B(nChk - spassReady(s, cls))]].concat(spLive() ? [["spass", "\u{1F525} Streak Pass" + B(spassReady(s, cls))]] : []).concat([["news", "\u{1F4E3} Announcements" + (newsRead(s, cls) ? "" : B(1))]]),
    adv: [["morning", "\u{1F305} Morning Quests" + B(nMq)], ["quest", "\u{1F5FA}\uFE0F Quest" + B(nQ)]].concat(puddleOn(cls) ? [["puddle", "\u2614 Puddle Jump" + B(puddleReady(s, cls))]] : []),
    pet: hasNeb || hasAlb || lgOn ? [["pet", "\u{1F43E} My Companion"]].concat(hasNeb ? [["nebble", "\u{1F47E} Nebbles"]] : []).concat(hasAlb ? [["album", "\u{1F4D6} Party Album"]] : []).concat(lgOn ? [["badges", "\u{1F3C5} Badges"], ["hof", "\u{1F3DB}\uFE0F Hall of Fame"]] : []) : null,
    room: axoOn(cls) ? [["room", "\u{1F6CF}\uFE0F My Room"], ["axo", "\u{1FAE7} Bubble\u2019s Baby" + (seenAxo(s) ? "" : B(1))]] : null,
    tro: [].concat([["badges", "\u{1F3C5} Badges"], ["hof", "\u{1F3DB}\uFE0F Hall of Fame"]]) };
  if (SUBS[grp]) h += '<div class="subtabs">' + SUBS[grp].map(([k, t]) => '<button class="subtab' + (tab === k ? " on" : "") + '" data-tab="' + k + '">' + subPic(k, t) + "</button>").join("") + "</div>";
  if (tab === "news") return h + newsTab(cls);
  document.body.classList.toggle("chaltab", tab === "chal");
  if (tab === "chal") { incSetCompanion(companionOf); return h + mgHtml + '<div class="chalcols"><div class="chalpanel"><div class="chalph">\u{1F3C1} Today\u2019s Daily Challenge</div><div id="dcBig" class="dcbig"></div></div>' +
    '<div class="chalpanel"><div class="chalph">\u{1F3C6} This Week\u2019s Incentive</div>' + incBig(s, cls, students) + "</div></div>"; }
  if (tab === "axo") { return h; }   // the axolotl draws in its own frame right under the tabs (axolotl.js)
  if (tab === "kd") { kdSync({ st: s, cls, patch, render: () => render(true), preview: PREVIEW, mates: students });
    if (kdUnlocked(s, cls) || PREVIEW) return notYou(s) + '<div class="kdtop"><button class="pjback" data-tab="' + (kdBack || "pet") + '">\u2190 Back to my Keep</button><b class="kdtoptitle"><img class="kdti" src="assets/kingdom/duck-sub.webp" alt="">The Axolotl Kingdom</b>' +
      '<span class="kdtoppearls"><img src="assets/kingdom/pearl.webp" alt="">' + (Number(kdOf(s, cls).p) || 0).toLocaleString() + " pearls</span></div>" + kdPretty(kingdomTab(s, cls));
    return h + kdPretty(kingdomTab(s, cls)); }
  if (tab === "spass") return h + spassCard(s, cls);   // 🔥 Dec 18: the Streak Pass has its own tab
  if (tab === "check") return h + wcBanner(cls) + scCard(s, cls) + incCard(s, cls, students) + revengeCard(s, cls) + miniCard(s, cls) + puddleCard(s, cls) + (PREVIEW ? miniWhy(s, cls) : "") + checklistTab(s, cls, students, battles) + nudgeCard(s, cls, battles, students) + songReqHTML(s, cls);   // 💡 Nov 19: the nudges sit under the Checklist (only the ones its steps don\u2019t already show)   // 🎪 Nov 19: mini event card on the Checklist
  if (tab === "nebble") return h + freeDoneCard(s) + nebCard;
  if (tab === "album") return h + albumPage(s, students);
  if (tab === "collect") { const cc = collectorCtx(s), ct = collectorTab(cc); return h + (collView(s, cls) === "battle" ? ct.replace('</div><div', '</div>' + tbCard(s, cls, battles, cls && cls.teacher && cls.teacher.name) + '<div') : ct); }
  if (tab === "badges") return h + badgesTab(s, battles, cls);
  if (tab === "haunt" && !eventMode(cls)) return h + gshowCard(s, cls, students);   // 🎄 Showdown on without Jingle Jam
  if (tab === "haunt") return h + (gsOn(cls) ? gshowCard(s, cls, students) : "") + revengeCard(s, cls) + (gsOn(cls) ? "" : soloOn(cls) ? soloCard(s, cls) : battleOn(cls) ? battleCard(s, c) : "") + wheelCard(s) + shopCard(s);
  if (tab === "doors") return h + unwrapAllCard(s) + earlierWeeksHTML(s) + tinselCard(s, cls) + vaultCard(s) + doorsCard(s);   // Nov 3: no Weekly Door card (its rewards are in the vault)
  if (TEAM_EVENTS[tab]) return h + teamCard(TEAM_EVENTS[tab], s, cls, students);
  if (tab === "morning") return h + morningTab(s, cls);
  if (tab === "limitless") return h + limitlessTab(s, cls);
  if (tab === "puddle") return h + puddleTab(s, cls);
  if (tab === "pass") return h + passTab(s, cls);
  if (tab === "hof") return h + hofTab(s, students, cls);
  if (tab === "quest") return h + questTab(s, petHTML(c, worn, heldWeapon(s)));
  if (tab === "room") return h + '<div class="roomtab">' + roomTab(s, c, worn) + "</div>";   // Dec 2: wrapped so its boards get the parchment paper
  if (tab === "planet") {   // 🪐 immersive Planet JP: a top bar with a Back button, the mission log in the side space
    const z = planetZoneNow(), pl = s.planet || {};
    return notYou(s) + '<div class="pjtop"><button class="pjback" data-tab="' + (pjBack || "pet") + '">\u2190 Back to my Keep</button>' +
      // 🗂️ Planet JP tabs (Nov 10): the map and the photo album
      '<span class="pjtabs"><button class="pjmapbtn' + (z !== "album" ? " on" : "") + '" data-pjzone=""><img class="pjbi" src="assets/planet/btn-map.webp" alt="" onerror="this.outerHTML=\'<span class=pjbe>\u{1FA90}</span>\'">Map</button><button class="pjmapbtn' + (z === "album" ? " on" : "") + '" data-pjzone="album"><img class="pjbi" src="assets/planet/btn-album.webp" alt="" onerror="this.outerHTML=\'<span class=pjbe>\u{1F4F8}</span>\'">Photo Album</button></span>' +
      '<span class="pjbardust"><img class="pjsti" src="assets/planet/stardust.webp" alt=""> ' + (Number(pl.dust) || 0).toLocaleString() + '</span></div>' +
      (() => { const L = missionList(s), n = L.filter(x => x.done).length; return '<button class="pjlogtab' + (pjLogOpen ? " open" : "") + (n < L.length ? " todo" : "") + '" data-pjlog="1" aria-label="Mission log"><span>\u{1F9ED}</span><b>MISSIONS</b><i>' + n + "/" + L.length + "</i></button>"; })() +
      '<div class="pjlayout' + (pjLogOpen ? " logopen" : "") + '"><div class="pjmain">' + planetTab(s, cls, students, x => { const c = companionOf(x); return c ? petWithHead(x, c, wornItem(x, simulate(x, cls)), null) : ""; }, PREVIEW) + "</div>" +
      '<aside class="pjside' + (pjLogOpen ? " open" : "") + '">' + missionsHTML(s, pjOpen(s, cls) || !!PREVIEW) + "</aside></div>";
  }
  if (tab === "clubs") return h + clubsTab(s, cls);   // the axolotl draws in its own frame right under the tabs (axolotl.js)
  // Nov 19 (Ms. Ariana): the "Today" card left My Companion: cooking, the vault, Morning Quests and the Season Pass are all on the Checklist
  h += adventCard(s, cls);   // 🎄 Dec 1–17 Advent Calendar (Nov 19)
  h += heistCard(s, cls);   // 🦃 Nov 23: Turducken's Revenge moved to the top of the Checklist
  h += partyCards(s, cls);
  h += surpriseCards(s, cls, s.petName || c.name, "skip");   // 🦄 the Mystery Visitor is on Announcements now
  h += kitchenCard(s, cls, s.petName || c.name);
    h += earlierWeeksHTML(s);
  if (!doorsOn) h += tinselCard(s, cls);   // 🦌 Dec 15: Tinsel sits above the vault wherever the vault is
  if (!doorsOn || vaultState(s, cls) === "ready") h += vaultCard(s);
  { const vv = vipToday(s); h += '<div class="card"><div class="mypet t-' + t.key + (vv ? ' vip" style="--vipbg:url(../assets/party/vipbg-' + (Number(vv.bg) || 1) + '.webp)' : "") + '">' + pinnedBadgeHTML(s, "mine"); }
  h += '' +
    (haunt ? basketHTML(candy, "big") : "") +
    // 💬 Nov 19: the mood bubble sits inside the stage, right over the companion's head
    '<div class="stage' + vipStage(s) + '" aria-hidden="true">' + petWithHead(s, c, worn, heldWeapon(s)) + (side ? sidekickSVG(side, true, s) : "") + moodBubble(s, goal).replace('class="moodbub', 'class="moodbub instage') + "</div>" +
    // 👑 Nov 19: the name sits on Ms. Ariana's gold plaque (longer names get a smaller size so they fit)
    '<div class="bigname" style="--nfs:' + Math.max(18, Math.min(38, 38 - Math.max(0, String(s.petName || c.name).length - 9) * 2)) + 'px"><span>' + esc(s.petName || c.name) + "</span></div>" +
    '<div class="tspec" style="font-family:var(--mono);font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--ink-3);">' + esc(c.name) + "</div>" +
    // ❤️ Nov 19: the health bar is a glass tube with a heart gem (green when full, orange at half, empty when gone)
    (() => { const pct = Math.max(0, Math.min(100, sim.health / sim.max * 100)), k = !sim.alive ? "gone" : pct >= 100 ? "full" : "half";
      return '<div class="hptube hp-' + k + '"><img class="hpheart" src="assets/ui/ck/hp-heart.webp" alt="" onerror="this.outerHTML=\'<span class=hpemo>\u2764\uFE0F</span>\'">' +
        '<span class="hpglass"><span class="hpfill" style="width:' + pct + '%"></span><b class="hplab">' + (sim.alive ? sim.health + " / " + sim.max + " health" : "disappeared") + "</b></span></div>"; })() +
    (() => { const lv = compLevel(s), k = compKey(s), maxed = k !== "starter" && lv >= 100, f = maxed ? COMP_DAYS : compFill(s);
      return '<div style="margin-top:10px;font-weight:700;">\u2B50 Companion level ' + lv + "</div>" +
        // ⭐ Nov 19: a gold bar that fills (one notch per 120 XP day), with a star at the start
        '<div class="hptube lvtube" title="Each day you hit ' + goal + ' XP fills one notch"><span class="lvstar"><img src="assets/ui/ck/lv-star.webp" alt="" onerror="this.outerHTML=\'<span>\u2B50</span>\'"></span><span class="hpglass"><span class="hpfill lvfill" style="width:' + (f / COMP_DAYS * 100) + '%"></span>' +
          Array.from({ length: COMP_DAYS - 1 }, (_, i) => '<i class="lvnotch" style="left:' + ((i + 1) / COMP_DAYS * 100) + '%"></i>').join("") + '<b class="hplab">' + f + " / " + COMP_DAYS + " days</b></span></div>" +
        '<div class="muted small">' + (maxed ? "Max level!" : "Each " + goal + " XP day fills a notch. Fill the bar to level up!") + "</div>"; })() +
    bondHTML(s, s.petName || c.name) +
    '<p class="lede" style="margin-top:10px;">' + msg + "</p>" +
    (side ? '<p style="margin-top:6px;color:var(--warn);font-weight:700;">☀️ You hit ' + goal + " by lunch — your " + SIDEKICKS[side].toLowerCase() + " came to hang out!</p>" : "") +
    // 🪟 Nov 19: the school week as castle windows (lit star = 120 XP day, cracked = missed, curtain = excused, stone = still to come)
    '<div class="ckweek"><div class="ckweekt">This week</div><div class="weekdots ckwin">' + DAYS.map((d, i) => {
      const v = status[i], eh = v === "e" && hitOn(s, i, cls), k = v === "c" || eh ? "hit" : v === "e" ? "excused" : rec[i] ? "miss" : "future";
      return '<span class="w-' + k + '"><img src="assets/ui/ck/day-' + k + '.webp" alt="' + k + '">' + SHORT[i] + (early[i] ? " \u2600\uFE0F" : "") + "</span>";
    }).join("") + "</div>" +
    // 👛 Nov 19: the event currency in a coin purse, and a tube that fills toward the event's basket
    (haunt ? (() => { const cp = S.key === "gobble" ? "assets/feast/ing-corn.webp" : S.key === "jingle" ? "assets/xmas/ic-present.webp" : "", bp = S.key === "gobble" ? "assets/gobble/cornucopia.webp" : "";
      return '<div class="ckpurse"><img class="ckpursei" src="assets/ui/ck/purse.webp" alt=""><div class="ckpurset"><b>' + candy.toLocaleString() + " " + (cp ? '<img class="ckcoin" src="' + cp + '" alt="">' : S.coin) + "</b> <span>" + esc(S.cur) + ' to spend</span>' +
        '<small class="ckbaskl">Fill your ' + esc(S.basket) + "</small><span class=\"nudge-bar ckbask\">" + '<span style="width:' + Math.min(100, candy / CANDY_FULL * 100) + '%"></span><b>' + (candy >= CANDY_FULL ? "Your " + esc(S.basket) + " is FULL!" : Math.min(candy, CANDY_FULL).toLocaleString() + " / " + CANDY_FULL.toLocaleString()) + "</b></span></div>" +
        (bp ? '<img class="ckbaski" src="' + bp + '" alt="">' : '<span class="ckbaski emo">' + S.icon + "</span>") + "</div>"; })() : "") +
    streakFlame(sim, goal) + "</div>" + "</div></div>";

  h += '<div class="card"><div class="card-head"><h2>Gear</h2><span class="fact">one at a time</span></div><div class="gearpick">';
  // Only the gear this student has unlocked is shown (the full list got crowded)
  const myGear = GEAR.filter(g => gearInSeason(g) && sim.unlocked.includes(g.id));
  if (vipToday(s)) h += '<div><button class="eq' + (s.vipDay.off ? "" : " on") + '" data-viphat="1" aria-label="VIP party hat"><img class="gimg" src="assets/gear/vip-hat.webp" alt=""></button><span class="lbl">VIP party hat</span></div>';
  if (!myGear.length) h += '<p class="lede" style="text-align:center;grid-column:1/-1;">No gear yet! Hit ' + goal + " XP days in a row to unlock your first piece.</p>";
  myGear.forEach(g => {
    const ok = true;
    h += "<div><button class=\"eq" + (worn && worn.id === g.id ? " on" : "") + '" data-equip="' + g.id + '"' + (ok ? "" : " disabled") + ' aria-label="' + esc(g.name) + (ok ? "" : " locked") + '">' +
      (GEAR_PIC[g.id] ? '<img class="gimg" src="' + GEAR_PIC[g.id] + '" alt="">' : itemArt(g, "gimg")) + '</button><span class="lbl">' + (ok ? esc(g.name) : g.ghost && !ghostUnlocked(cls) ? "Defeat the Ghost-olotl" : g.turkey && !turkeyUnlocked(cls) ? "Defeat the Turducken" : g.jingle && !grinchUnlocked(cls, g.id) ? (grinchMineDone(cls) ? "Class Present Meter " + ({ antlers: 25, cocoasnack: 50 }[g.id] || 100) + "%" : "Beat YOUR Grinch-a-Duck") : g.frost && !yetiUnlocked(cls) ? "Defeat the Snowlotl" : g.heart && !heartUnlocked(cls) ? "Defeat the Heartbreaker-otl" : g.lucky && !luckyUnlocked(cls) ? "Defeat Lepre-quack" : g.spring && !springUnlocked(cls) ? "Defeat Hoppalotl" : g.streak + "-day streak") + "</span></div>";
  });
  h += '</div><p class="lede" style="margin-top:12px;font-size:13.5px;text-align:center;">Hit ' + goal + " XP days in a row (and beat event bosses) to unlock more. Tap what you’re wearing to take it off.</p>";
  const myOut = OUTFITS.filter(o => (s.outfits || {})[o.id]);
  if (myOut.length) h += '<h3 style="margin:14px 0 8px;text-align:center;">\u{1F3AD} Event outfits <span class="muted small">(tap to wear, tap again to take off)</span></h3><div class="gearpick">' +
    myOut.map(o => '<div><button class="eq' + (s.outfitOn === o.id ? " on" : "") + '" data-outfit="' + o.id + '" aria-label="' + esc(o.name) + '"><img class="gimg" src="' + o.img + '" alt=""></button><span class="lbl">' + esc(o.name) + "</span></div>").join("") + "</div>";
  const ws = weaponsOwned(s), hw = heldWeapon(s);
  if (ws.length) h += '<h3 style="margin:14px 0 8px;text-align:center;">\u2694\uFE0F Held item <span class="muted small">(from the Grade Level Quest \u2014 works with any hat)</span></h3><div class="qweapons">' +
    ws.map(id => { const w = weapon(id); return '<button class="qw' + (hw && hw.id === id ? " on" : "") + '" data-qhold="' + id + '" title="' + esc(w.name) + '"><img src="' + esc(w.img) + '" alt=""><small>' + esc(w.name) + "</small></button>"; }).join("") + "</div>";
  h += "</div>";

  // 2nd-boss moves (BOSS2): students who helped beat a boss twice teach one companion its special move, forever
  BOSS2_LIST.filter(B => s[B.stu] && cls[B.flag]).forEach(B => {
    const M = MOVES[B.mv], gm = s[B.move], gc = gm ? creatureCompanion(s, gm) : null, cur = companionOf(s).creature ? companionOf(s) : null;
    const what = "a " + M.type + " attack that does 1.75\u00d7 damage and never misses (once per battle)";
    h += '<div class="card ghostmove"><div class="card-head"><h2>' + M.icon + " " + M.name + '</h2><span class="fact">' + esc(B.boss) + " move</span></div>" +
      (gm ? '<p class="lede"><b>' + esc(gc ? gc.name : "Your creature") + "</b> knows <b>" + M.name + "</b>! In battles it\u2019s " + what + ".</p>"
        : cur ? '<p class="lede" style="margin-bottom:10px;">You helped beat the ' + esc(B.boss) + " twice! Teach <b>" + M.name + "</b> to one companion \u2014 " + what + ". <b>It stays with that creature forever.</b></p>" +
          (busy.teach === B.key ? '<div class="row"><button class="btn" data-act="teachMove" data-k="' + B.key + '">Yes, teach it to ' + esc(cur.name) + '</button><button class="btn ghost" data-act="teachCancel">Not yet</button></div>'
            : '<button class="btn" data-act="teachAsk" data-k="' + B.key + '">' + M.icon + " Teach it to " + esc(cur.name) + "</button>")
        : '<p class="lede">You helped beat the ' + esc(B.boss) + " twice! Pick your starter in the Creature Collector so it becomes your companion, then come back here to teach it <b>" + M.name + "</b>.</p>") + "</div>";
  });
  h += vaultMoveCard(s);
  // Companions are creatures: the starter creature, or any Legendary / level 5+ creature (no more basic companions)
  const legends = petCreatures(s), sf = starterFam(s), cur = companionOf(s);
  const f0 = h.length;
  if (!sf) h += '<div class="card"><div class="card-head"><h2>\u{1F95A} Pick your starter creature!</h2></div><p class="lede">Your companion is becoming a creature! Go to the <b>Creature Collector</b> and pick your starter — it becomes your new companion. Your gear, name and health stay the same.</p>' +
    '<button class="btn" data-tab="collect">\u{1F95A} Go pick my starter</button></div>';
  else {
    const curId = cur && cur.creature ? cur.fam : sf;
    legends.sort((a, b) => (a.fam === sf ? -1 : b.fam === sf ? 1 : 0));
    h += '<div class="card"><div class="card-head"><h2>\u{1F31F} Creature companions</h2><span class="fact">' + legends.length + " to pick from</span></div>" +
      '<p class="lede" style="margin-bottom:12px;">Your <b>starter</b>, any Legendary or Ultra you own, and any creature at level 5 or higher can be your companion! Your gear, name and health stay the same.</p>' +
      '<div class="pickgrid">' +
      legends.map(x => '<button class="pick' + (curId === x.fam ? " on" : "") + '" data-petcr="' + x.fam + '"><span class="g crg">' + x.glyph + '</span><span class="n">' + (x.sparkle ? "✨ " : "") + esc(x.name) + (x.fam === sf ? " · starter" : "") + "</span></button>").join("") +
      "</div></div>";
  }

  if (sf) h = h.slice(0, f0) + foldWrap("comps", h.slice(f0));
  const f1 = h.length;
  h += '<div class="card"><div class="card-head"><h2>Lunch sidekick</h2></div>' +
    '<p class="lede" style="margin-bottom:12px;">Hit ' + goal + " XP before lunch and your sidekick joins you for the day. Who do you want?</p>" +
    '<div class="pickgrid" style="grid-template-columns:repeat(auto-fit,minmax(0,140px));justify-content:center;">' +
    Object.keys(SIDEKICKS).map(k => {
      const locked = (k === "nebble" && !(SIDE_RESOLVE.nebble && SIDE_RESOLVE.nebble(s))) || (k === "ghost" && !ghostUnlocked(cls)) || (k === "turkey" && !turkeyUnlocked(cls)) || (k === "grinch" && !grinchUnlocked(cls, "grinch")) || (k === "yeti" && !yetiUnlocked(cls)) || (k === "heartotl" && !heartUnlocked(cls)) || (k === "lepre" && !luckyUnlocked(cls)) || (k === "hopp" && !springUnlocked(cls)) || BOSS2_LIST.some(B => B.side === k && !cls[B.flag]);
      return '<button class="pick' + ((s.sidekick || "axolotl") === k ? " on" : "") + '" data-side="' + k + '"' + (locked ? ' disabled style="opacity:.45;filter:grayscale(.7);"' : "") +
        '><span style="display:flex;justify-content:center;height:70px;align-items:flex-end;">' +
        sidekickSVG(k, true, s).replace(/ style="[^"]*"/, m => m.replace('style="', 'style="animation:none;height:66px;')).replace('class="side', 'style="animation:none;height:' + (k === "duck" ? 68 : k === "ghost" ? 66 : k === "turkey" ? 64 : k === "grinch" ? 64 : k === "yeti" ? 66 : k === "heartotl" || k === "lepre" || k === "hopp" ? 66 : BOSS2_LIST.some(B => B.side === k) ? 66 : 56) + 'px" class="side') +
        '</span><span class="n">' + SIDEKICKS[k] + "</span>" + (locked ? '<span class="lbl" style="display:block;font-family:var(--mono);font-size:10px;color:var(--ink-3);">\u{1F512} ' + (k === "nebble" ? "Adopt a Nebble on Planet JP first" : "Defeat the " + (BOSS2_LIST.some(B => B.side === k) ? BOSS2_LIST.find(B => B.side === k).boss + " twice" : k === "turkey" ? "Turducken" : k === "grinch" ? (cls.grinchDefeated ? "your own Grinch-a-Duck" : "Grinch-a-Duck (class goal + yours)") : k === "yeti" ? "Snowlotl" : k === "heartotl" ? "Heartbreaker-otl" : k === "lepre" ? "Lepre-quack" : k === "hopp" ? "Hoppalotl" : "Ghost-olotl")) + "</span>" : "") + "</button>";
    }).join("") + "</div></div>";

  h = h.slice(0, f1) + foldWrap("side", h.slice(f1));
  h += foldWrap("paint", paintCard(s, cls));   // 🎨 Nov 19: Paint Studio sits right above Rename
  const f2 = h.length;
  h += '<div class="card"><div class="card-head"><h2>Rename</h2></div><div class="row"><div class="field" style="flex:1;min-width:200px;"><label for="rename">Companion name</label>' +
    '<input id="rename" type="text" maxlength="22" value="' + esc(s.petName || "") + '"></div><button class="btn ghost" data-act="rename">Save name</button></div></div>';
  h = h.slice(0, f2) + foldWrap("rename", h.slice(f2));
  return h;
}

/* ---------- My Room (decorate with Comfort Points) ---------- */
let roomView = "decorate", roomSlot = "bed", roomBuy = null, roomSetPick = null, roomAt = "bedroom";
const slotLabel = sl => (roomAt !== "bedroom" && (sl === "bed" || sl === "chair") ? KIND_NAMES[sl + "_" + roomAt] : SLOT_NAMES[sl]);
const SLOT_NAMES = Object.assign({}, KIND_NAMES, { shelf_upper: "Top shelf", shelf_lower: "Bottom shelf" });
const DECOR_SLOTS = FIT_SLOTS.concat(["activity"]);
function rItemCard(id, opts) {
  const p = parseItem(id), o = opts || {}, tro = p.kind === "trophy";
  const pic = tro ? '<span class="tro">\u{1F3C6}</span>' : '<img class="' + (p.kind === "wallpaper" || p.kind === "flooring" ? "tile" : "") + '" src="' + roomArt(id) + '" alt="">';
  return '<button class="ritem' + (o.on ? " on" : "") + (o.locked ? " locked" : "") + '" ' + (o.attr || "") + (o.locked ? " disabled" : "") + ">" + pic +
    "<span>" + esc(tro ? (SEASON_THEMES[p.theme] || "") + " Trophy" : itemName(id)) + "</span>" + (o.price != null ? '<span class="pr">\u2B50 ' + o.price + " CP</span>" : "") + (o.note ? '<small class="muted">' + o.note + "</small>" : "") + "</button>";
}
// 📣 Announcements page (Nov 9)
// 🍂 Nov 18: falling pictures during mini events (Ms. Ariana's art: assets/keep/fall-<event>-1..3.webp).
// Until an event's pictures are uploaded it keeps its old dots. The fall events use the golden leaf from Leaf Pile Jump until then.
const FP = (k, n) => Array.from({ length: n }, (_, i) => k + "-" + (i + 1));
const FALL = { fest: FP("leaf", 3), leaf: FP("leaf", 3), tot: FP("tot", 3), xmas: ["snow-1", "snow-2", "orn-1"], orn: ["snow-1", "snow-2", "orn-1"],
  aur: FP("snow", 2), val: FP("val", 3), kite: FP("kite", 3), lib: FP("lib", 3) };   // the pictures in assets/keep/fall-<name>.webp
let fallOn = "";
function fallSync() {
  const ev = document.body.classList.contains("ck") ? Object.keys(FALL).find(k => document.body.classList.contains("mini-" + k)) : "";
  const set = ev ? ev : "", L0 = ev ? FALL[ev] : [];
  if (set === fallOn) return; fallOn = set;
  const old = document.getElementById("ckfall"); if (old) old.remove(); document.body.classList.remove("fallart"); if (!set) return;
  const src = k => "assets/keep/fall-" + L0[(k - 1) % L0.length] + ".webp", test = new Image();
  const build = (pic) => { if (fallOn !== set) return; const L = document.createElement("div"); L.id = "ckfall"; L.setAttribute("aria-hidden", "true");
    L.innerHTML = Array.from({ length: 16 }, (_, i) => { const x = (i * 37 + 11) % 100, w = 22 + (i * 7) % 20, t = 9 + (i * 5) % 8, d = (i * 1.7) % 12;
      return '<img src="' + pic(i % L0.length + 1) + '" onerror="this.remove()" alt="" style="left:' + x + "%;width:" + w + "px;animation-duration:" + t + "s," + (2.2 + (i % 4) * .6) + "s;animation-delay:-" + d + "s,-" + (i % 3) + 's">'; }).join("");
    document.body.appendChild(L); document.body.classList.add("fallart"); };
  test.onload = () => build(src);
  test.onerror = () => { if (L0[0] === "leaf-1") build(() => "assets/leaf/leaf-golden.webp"); };   // no art yet: the old dots stay (fall events use the golden leaf)
  test.src = src(1);
}
// 🔥 Nov 18: tiny embers float up from the two torches on the castle wall (placed over the torches in the wall picture,
// which fills the window the same way: 1600×900, cover, top center). Walls with lanterns instead of torches get none.
const NO_EMBER = ["lib", "aur", "val"], TORCH = [[105, 350], [1488, 350]];
function emberSync() {
  const on = document.body.classList.contains("ck") && !NO_EMBER.some(k => document.body.classList.contains("mini-" + k));
  let L = document.getElementById("ckember"); if (!on) { if (L) L.remove(); return; }
  if (!L) { L = document.createElement("div"); L.id = "ckember"; L.setAttribute("aria-hidden", "true");
    L.innerHTML = TORCH.map((t, j) => Array.from({ length: 7 }, (_, i) => '<i data-t="' + j + '" style="--dx:' + ((i % 2 ? 1 : -1) * (6 + i * 3)) + "px;animation-duration:" + (2.2 + (i * 0.37) % 1.6) + "s;animation-delay:-" + ((i * 0.53 + j * 0.3) % 2.4) + 's"></i>').join("")).join("");
    document.body.appendChild(L); addEventListener("resize", emberPlace); }
  emberPlace();
}
let kdArtTry = false;   // 🌊 the Kingdom box art: switch it on once the picture is there (one check per page load)
function kdArt() { if (kdArtTry) return; kdArtTry = true; const t = new Image(); t.onload = () => document.body.classList.add("kdart"); t.src = "assets/kingdom/kd-bar-frame.webp"; }
function emberPlace() {
  const L = document.getElementById("ckember"); if (!L) return; const W = innerWidth, H = innerHeight, k = Math.max(W / 1600, H / 900), ox = (W - 1600 * k) / 2;
  L.querySelectorAll("i").forEach((e, i) => { const t = TORCH[+e.dataset.t]; e.style.left = (ox + t[0] * k + ((i % 3) - 1) * 6) + "px"; e.style.top = (t[1] * k) + "px"; });
}
const seenAxo = s => { try { return localStorage.getItem("ck-seen-" + azToday() + "-" + s.id + "-axo") === "1"; } catch (e) { return false; } };
const lastSub = {};   // the page each combined tab was last on
function newsTab(cls) { const me0 = students.find(x => x.id === me); return (me0 ? visitorCard(me0, cls) : "") + newsPage(students.find(x => x.id === me) || null, cls, students, npics, PREVIEW, countdownHTML(cls) + sdPill(cls) + secretBanner(cls) + fsNews(cls, students) + domeNews(cls, students)); }   // 🕵️ the Secret Students news shows here too
// ⭐ the starred announcement, at the top of every page
function pinnedTop(st, cls) { const n = pinnedNews(cls); if (!n || !st || tab === "news") return ""; return '<div class="newstop">' + newsCard(n, npics, likesFor(students, n.id), (st.nlike || {})[n.id] || "", !PREVIEW) + "</div>"; }
function newsPill(st, cls) {
  if (!st || !newsKey(cls) || newsRead(st, cls) || tab === "news") return "";
  const L = shownNews(cls), t = L.length > 1 ? L.length + " announcements to read" : L[0].title || "Something new from the teacher";
  return '<button class="newspill" data-tab="news">\u{1F4E3} <b>' + (L.length > 1 ? "New announcements:" : "New announcement:") + "</b> " + esc(t) + ' <span>Read ' + (L.length > 1 ? "them" : "it") + ' \u2192</span></button>';
}
function roomTab(s, c, worn) {
  if (!ROOMS[roomAt]) roomAt = "bedroom";
  const left = cpLeft(s, cls), have = roomOwned(s), fit = fitIn(s, roomAt), mine0 = hasRoom(s, roomAt), R0 = ROOMS[roomAt];
  let h = '<div class="card roomwrap"><div class="card-head"><h2>' + R0.icon + " " + esc(s.petName || c.name) + "\u2019s " + (roomAt === "bedroom" ? "Room" : R0.name) + "</h2>" + '<span class="cpwallet">\u2B50 ' + left + " Comfort Points</span></div>" +
    '<div class="slotbar roompick">' + Object.keys(ROOMS).map(r => '<button class="tpill2' + (roomAt === r ? " on" : "") + '" data-roomat="' + r + '">' + ROOMS[r].icon + " " + ROOMS[r].name + (hasRoom(s, r) ? "" : " \u{1F512}") + "</button>").join("") + "</div>" +
    roomHTML(s, petHTML(c, worn, heldWeapon(s)), { room: roomAt === "bedroom" ? null : roomAt, neb: mine0 ? nebbleCorner(s) : "", side: mine0 ? (() => { const k = sidekickToday(s, boardDay(cls, students)); return k ? { kind: k, html: sidekickSVG(k, false, s) } : null; })() : null }) +
    (mine0 ? '<div class="slotbar petspots"><span class="muted small">\u{1F43E} Where is ' + esc(s.petName || c.name) + "?</span>" + PET_SPOT_KEYS.map(k => '<button class="tpill2' + (petSpotOf(s, roomAt) === k ? " on" : "") + '" data-petspot="' + k + '">' + petSpotLabel(roomAt, k) + "</button>").join("") + "</div>" : '<div class="roomlock"><b>' + R0.icon + " Unlock the " + R0.name + "</b><span>Comes with all 9 pieces you see here. Themed " + esc(KIND_NAMES["bed_" + roomAt].toLowerCase()) + "s and " + esc(KIND_NAMES["chair_" + roomAt].toLowerCase()) + "s show up in the Themed sets shop once it\u2019s yours.</span>" +
      (roomBuy === "room:" + roomAt ? '<span><button class="buybtn" data-roombuyok="room:' + roomAt + '" data-cost="' + ROOM_PRICE + '">Unlock for ' + ROOM_PRICE + ' CP</button> <button class="btn ghost small" data-roombuy="">No</button></span>'
        : '<button class="btn gold" data-roombuy="room:' + roomAt + '"' + (left < ROOM_PRICE ? " disabled" : "") + ">\u2B50 " + ROOM_PRICE + " Comfort Points" + "</button>" + (left < ROOM_PRICE ? '<small class="muted">You need ' + (ROOM_PRICE - left) + " more.</small>" : "")) + "</div>") +
    (sidekickToday(s, boardDay(cls, students)) ? '<p class="muted small" style="margin-top:6px;">\u2600\uFE0F You were Lunch Hero today, so your ' + esc(SIDEKICKS[sidekickToday(s, boardDay(cls, students))]) + " came to play!</p>" : "") +
    '<p class="muted small" style="margin-top:8px;">Earn Comfort Points: <b>+80</b> every day your companion stays at full health \u00b7 <b>+20</b> on Lunch Hero days \u00b7 <b>+20</b> on 5-day streak days.</p></div>';
  h += '<div class="tabs" style="margin-bottom:10px;">' + [["decorate", "\u{1F3A8} Decorate"], ["everyday", "\u{1F6CD}\uFE0F Everyday shop"], ["themed", "\u2728 Themed sets"]].map(([k, l]) =>
    '<button class="tab' + (roomView === k ? " on" : "") + '" data-roomview="' + k + '">' + l + "</button>").join("") + "</div>";
  if (roomView === "decorate") {
    if (!mine0) return h + '<div class="card"><p class="lede" style="margin:0;">Unlock the ' + R0.name + " to decorate it.</p></div>";
    h += '<div class="card"><div class="slotbar">' + DECOR_SLOTS.map(sl => '<button class="tpill2' + (roomSlot === sl ? " on" : "") + '" data-roomslot="' + sl + '">' + KIND_ICON[slotKind(sl)] + " " + slotLabel(sl) + (fit[sl] ? " \u2713" : "") + "</button>").join("") + "</div>";
    const k = slotKind(roomSlot), mine = have.filter(id => slotTakes(roomSlot, roomAt, parseItem(id).kind));
    h += mine.length ? '<div class="ownedgrid">' + rItemCard("none_x", {}).replace(/<img[^>]*>|<span class="tro">.*?<\/span>/, '<span class="tro">\u{1F6AB}</span>').replace(/<span>[^<]*<\/span>/, "<span>Nothing</span>").replace("<button", '<button data-place=""') +
        mine.map(id => rItemCard(id, { on: fit[roomSlot] === id, attr: 'data-place="' + id + '"' })).join("") + "</div>"
      : '<p class="lede">You don\u2019t have any ' + esc(slotLabel(roomSlot).toLowerCase()) + (k === "shelf" ? " decor" : "") + " yet. Check the shops!</p>";
    return h + "</div>";
  }
  if (roomView === "everyday") {
    const list = everydayItems(s), buyCard = (id, pr) => roomBuy === id ? '<div class="ritem on">' + '<img src="' + roomArt(id) + '" alt=""><span>' + esc(itemName(id)) + '</span><button class="buybtn" data-roombuyok="' + id + '" data-cost="' + pr + '">Buy for ' + pr + '</button><button class="btn ghost small" data-roombuy="">No</button></div>'
          : rItemCard(id, { price: pr, attr: 'data-roombuy="' + id + '"', locked: left < pr });
    return h + '<div class="card"><div class="card-head"><h2>\u{1F6CD}\uFE0F Everyday shop</h2><span class="fact">new items every day</span></div><div class="ownedgrid">' +
      list.map(id => buyCard(id, EVERYDAY_PRICE[parseItem(id).kind])).join("") + "</div>" +
      '<div class="sethead" style="margin-top:14px;"><b>\u{1F9E9} Rug activities</b><span class="fact">' + ACTIVITY_PRICE + " CP each \u00b7 they sit on the rug</span></div>" +
      '<div class="ownedgrid">' + ACTIVITY_IDS.map(id => have.includes(id) ? rItemCard(id, { note: "\u2713 yours", locked: true }) : buyCard(id, ACTIVITY_PRICE)).join("") + "</div></div>";
  }
  // themed sets: every type set, plus the event's set (and trophy) while it's on
  const season = liveSeason(cls);
  const sets = (season ? [season] : []).concat(TYPE_THEMES);
  if (!sets.includes(roomSetPick)) roomSetPick = sets[0];
  h += '<div class="card"><div class="card-head"><h2>\u2728 Themed sets</h2><span class="fact">' + THEMED_PRICE + " CP each \u00b7 whole set 600</span></div>" +
    '<div class="slotbar">' + sets.map(th => '<button class="tpill2' + (roomSetPick === th ? " on" : "") + '" data-roomset="' + th + '">' + (SEASON_THEMES[th] ? "\u{1F31F} " : "") + esc(THEME_NAMES[th] || th) +
      (setItems(th).every(id => have.includes(id)) ? " \u2713" : "") + "</button>").join("") + '</div><div class="shopsets">';
  [roomSetPick].forEach(th => {
    const items = setItems(th), need = items.filter(id => !have.includes(id)), sp = setPrice(s, th);
    h += '<div class="shopset"><div class="sethead"><b>' + (SEASON_THEMES[th] ? "\u{1F31F} " : "") + esc(THEME_NAMES[th] || th) + " set</b>" + (SEASON_THEMES[th] ? ' <span class="fact">only during ' + esc(SEASON_THEMES[th]) + "</span>" : "") +
      (need.length ? (roomBuy === "set:" + th ? '<button class="buybtn" data-roombuyok="set:' + th + '" data-cost="' + sp + '">Buy all ' + need.length + " for " + sp + '</button><button class="btn ghost small" data-roombuy="">No</button>'
        : '<button class="btn small" data-roombuy="set:' + th + '"' + (left < sp ? " disabled" : "") + ">Buy the whole set \u00b7 " + sp + " CP</button>") : '<span class="fact">\u2705 you have it all</span>') + "</div>" +
      '<div class="ownedgrid">' + items.map(id => have.includes(id) ? rItemCard(id, { note: "\u2713 yours", locked: true })
        : roomBuy === id ? '<div class="ritem on"><img src="' + roomArt(id) + '" alt=""><span>' + esc(itemName(id)) + '</span><button class="buybtn" data-roombuyok="' + id + '" data-cost="' + THEMED_PRICE + '">Buy for ' + THEMED_PRICE + '</button><button class="btn ghost small" data-roombuy="">No</button></div>'
        : rItemCard(id, { price: THEMED_PRICE, attr: 'data-roombuy="' + id + '"', locked: left < THEMED_PRICE })).join("") + "</div>";
    const extras = roomExtras(s, th);
    if (extras.length) h += '<div class="sethead" style="margin-top:12px;"><b>For your other rooms</b><span class="fact">' + THEMED_PRICE + " CP each</span></div>" +
      '<div class="ownedgrid">' + extras.map(id => have.includes(id) ? rItemCard(id, { note: "\u2713 yours", locked: true })
        : roomBuy === id ? '<div class="ritem on"><img src="' + roomArt(id) + '" alt=""><span>' + esc(itemName(id)) + '</span><button class="buybtn" data-roombuyok="' + id + '" data-cost="' + THEMED_PRICE + '">Buy for ' + THEMED_PRICE + '</button><button class="btn ghost small" data-roombuy="">No</button></div>'
        : rItemCard(id, { price: THEMED_PRICE, attr: 'data-roombuy="' + id + '"', locked: left < THEMED_PRICE })).join("") + "</div>";
    if (SEASON_THEMES[th]) {
      const tid = itemId("trophy", th), t = TROPHIES[th];
      h += '<div class="ownedgrid" style="margin-top:8px;">' + (have.includes(tid) ? rItemCard(tid, { note: "\u2713 yours", locked: true })
        : !trophyUnlocked(cls, th) ? rItemCard(tid, { locked: true, note: "\u{1F512} Defeat the " + t.boss + " to unlock" })
        : roomBuy === tid ? '<div class="ritem on"><span class="tro">\u{1F3C6}</span><span>' + esc(SEASON_THEMES[th]) + ' Trophy</span><button class="buybtn" data-roombuyok="' + tid + '" data-cost="' + TROPHY_PRICE + '">Buy for ' + TROPHY_PRICE + '</button><button class="btn ghost small" data-roombuy="">No</button></div>'
        : rItemCard(tid, { price: TROPHY_PRICE, attr: 'data-roombuy="' + tid + '"', locked: left < TROPHY_PRICE, note: "Goes on a shelf" })) + "</div>";
    }
    h += "</div>";
  });
  return h + "</div></div>";
}
async function roomPurchase(key, cost) {
  const s = students.find(x => x.id === me); if (!s) return;
  if (key.startsWith("room:")) return roomUnlock(s, key.slice(5));
  const have = roomOwned(s), ids = key.startsWith("set:") ? setItems(key.slice(4)).filter(id => !have.includes(id)) : [key];
  if (!ids.length || cpLeft(s, cls) < cost) { flash("Not enough Comfort Points yet!"); return; }
  const data = { cpSpent: (Number(s.cpSpent) || 0) + cost, roomOwned: roomBought(s).concat(ids), roomBuys: (s.roomBuys || []).concat([{ id: key, cost, at: new Date().toISOString() }]) };
  // put a brand-new item straight into the room if that spot is empty
  const fit = Object.assign({}, fitOf(s));
  // a new tub, stove, fridge... goes straight into its own room if that spot still has the basic piece
  const fits = Object.assign({}, s.roomFits || {}); let fitsChanged = false;
  ids.forEach(id => { const k = parseItem(id).kind, m = k.match(/^(bed|chair)_(bath|kitchen|play)$/); if (!m) return;
    const rf = fitIn(s, m[2]); if (!rf[m[1]] || rf[m[1]] === m[1] + "_" + m[2] + "_base") { fits[m[2]] = Object.assign({}, (s.roomFits || {})[m[2]] || {}, { [m[1]]: id }); fitsChanged = true; } });
  if (fitsChanged) data.roomFits = fits;
  ids.filter(id => !/^(bed|chair)_(bath|kitchen|play)_/.test(id)).forEach(id => { const k = parseItem(id).kind, slot = k === "trophy" || k === "shelf" ? (!fit.shelf_upper ? "shelf_upper" : !fit.shelf_lower ? "shelf_lower" : null) : k; if (slot && (!fit[slot] || ROOM_STARTERS.includes(fit[slot]))) fit[slot] = id; });
  data.roomFit = fit;
  roomBuy = null;
  await patch(data);
  flash("\u{1F389} It\u2019s yours! Check out your room.", true);
}

async function roomUnlock(s, r) {
  if (!EXTRA_ROOMS.includes(r) || hasRoom(s, r)) return;
  if (cpLeft(s, cls) < ROOM_PRICE) { flash("Not enough Comfort Points yet!"); return; }
  const add = roomStarters(r).filter(id => !roomBought(s).includes(id));
  roomBuy = null; roomView = "decorate";
  await patch({ cpSpent: (Number(s.cpSpent) || 0) + ROOM_PRICE, rooms: Object.assign({}, s.rooms || {}, { [r]: true }), roomOwned: roomBought(s).concat(add),
    roomBuys: (s.roomBuys || []).concat([{ id: "room:" + r, cost: ROOM_PRICE, at: new Date().toISOString() }]) });
  flash("\u{1F389} The " + ROOMS[r].name + " is yours! Decorate it any way you like.", true);
}

/* ---------- Daily Doors ---------- */
// Presents ready to open (any day) show as a number on the tab.
function presentsReady(s) {
  let n = 0;
  Object.keys(s.doors || {}).forEach(d => Object.values(s.doors[d] || {}).forEach(e => { if (e && e.st === "ok") n++; }));
  return n + Object.keys(s.doors || {}).filter(d => goldenReady(s, cls, d)).length;
}
// Earlier days' doors (Ms. Ariana often checks or uploads a day late): what was approved, what's still waiting,
// presents to open and a Golden Present if every door that day ended up approved. Shows the last school day
// with any doors plus any older day that still has something to open or check.
function earlierDoorsHTML(s, today) {
  const S = SEASON, days = Object.keys(s.doors || {}).filter(d => d < today).sort().reverse();
  const busyDay = d => { const day = s.doors[d] || {}; return goldenReady(s, cls, d) || Object.keys(day).some(k => k !== "g" && ["ok", "wait"].includes((day[k] || {}).st)); };
  const shown = days.filter((d, i) => i === 0 || busyDay(d)).slice(0, 5);
  if (!shown.length) return "";
  const nice = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
  return shown.map((d, n) => {
    const list = doorsFor(cls, d), day = s.doors[d] || {}, waiting = busyDay(d);
    const rows = list.map((task, i) => {
      const e = day[String(i)] || {}, st = e.st || "";
      if (!st) return "";
      const what = st === "open" ? (t => '<span class="dstate done">\u2705 ' + t.icon + " " + esc(t.big) + "</span>")(rewardText(e.r, S))
        : st === "ok" ? '<button class="presentbtn small" data-open="' + d + ":" + i + '">\u{1F381} Approved! Open your present</button>'
        : st === "wait" ? '<span class="dstate wait">\u23F3 Ms. Ariana is still checking</span>'
        : st === "no" ? '<span class="dstate no">\u21A9\uFE0F Not this time</span>' : "";
      return '<div class="olddoor"><span class="odn">' + (i + 1) + '</span><span class="odt">' + esc(doorText(task, s, cls)) + "</span>" + what + "</div>";
    }).join("");
    const g = day.g, gold = goldenReady(s, cls, d) ? '<div class="goldenwrap"><button class="presentbtn golden" data-open="' + d + ':g">\u2728\u{1F381} Every door was approved \u2014 open your GOLDEN PRESENT! \u{1F381}\u2728</button></div>'
      : g && g.st === "open" ? '<p class="arena-win" style="font-size:15px;">\u2728 Golden Present: ' + rewardText(g.r, S).icon + " " + esc(rewardText(g.r, S).big) + "</p>" : "";
    const done = list.filter((_, i) => ["ok", "open"].includes((day[String(i)] || {}).st)).length;
    return '<details class="olddays"' + (waiting || n === 0 ? " open" : "") + "><summary>\u{1F4C5} <b>" + esc(nice(d)) + "</b> \u00b7 " + done + " / " + list.length + " doors approved" +
      (waiting ? ' <span class="tbadge">new</span>' : "") + "</summary>" + (rows || '<p class="arena-foot">No doors that day.</p>') + gold + "</details>";
  }).join("");
}
/* ---------- Today: the 3 most important things to do right now ---------- */
function todayCard(s, c) {
  const pet = esc(s.petName || c.name), out = [], mq = mqReady(s, cls);
  if (mq) out.push(["morning", "\u{1F305}", "Do your Morning Quests", mq + " ready before 8:15 \u2014 catch creatures and earn bonuses!"]);
  if (!(cls && cls.passOff) && passReady(s, cls)) out.push(["pass", "\u{1F39F}\uFE0F", "Claim Season Pass rewards", passReady(s, cls) + " ready"]);
  { const g = rgOf(s, cls); if (g) { const n = rgProgress(s, cls); if (n < g.xp) out.push([doorsLive(cls) ? "doors" : "pet", "\u{1F48E}", "Open your vault: " + (g.name || "this week\u2019s reward"), n + " / " + g.xp + " " + RG_SUBS[g.sub] + " XP"]); } }
  if (soloReady(s, cls)) { const k = soloCfg(cls); out.unshift(["haunt", k.icon, k.verb + " a " + k.one, soloReady(s, cls) + " " + (soloReady(s, cls) === 1 ? k.one : k.many) + " ready in your " + k.where]); }
  const items = out.slice(0, 3);
  if (!items.length) items.push(["pet", "\u2B50", "Hit " + ((cls && cls.goal) || 120) + " XP today", "Keep " + pet + " healthy and earn a training session"]);
  return '<div class="card todaycard"><div class="card-head"><h2>\u2705 Today</h2></div><div class="todaylist">' + items.map(([t, i, a, b]) =>
    '<button class="todayitem" data-tab="' + t + '"><span>' + i + "</span><b>" + esc(a) + "</b><small>" + esc(b) + "</small></button>").join("") + "</div></div>";
}
function doorBadge(s) { const n = presentsReady(s) + (vaultState(s, cls) === "ready" ? 1 : 0); return n ? ' <span class="tbadge">' + n + "</span>" : ""; }
// The Weekly Door: separate from the daily doors. Reach WEEK_DOOR_XP XP this week to unlock a Legendary egg.
function weekDoorCard(s) {
  const goal = wkGoalOf(s, cls), st = weekDoorState(s, cls), tot = weekTotal(s, cls), pct = Math.min(100, tot / goal * 100);
  let body;
  const wp = s.weekPresent && s.weekPresent.week === weekKey(cls) ? rewardText(s.weekPresent.r, SEASON) : null;
  if (st === "open") body = '<span class="dstate done">\u2705 Opened! \u{1F31F} Legendary egg' + (wp ? " + \u2728 Golden Present: " + wp.icon + " " + esc(wp.big) : "") + "</span>";
  else if (st === "ready") body = '<button class="presentbtn golden" data-weekdoor="1">\u{1F31F} Open your Weekly Door!</button>';
  else { const q = subReq(s, cls);
    body = '<span class="dstate lock">\u{1F512} ' + (tot < goal ? (goal - tot).toLocaleString() + " more XP" + (q.ok ? "" : " and your subjects") : "Almost! Finish your " + q.short.map(r => r.name).join(", ")) + " this week to unlock</span>"; }
  return '<div class="card weekdoor wd-' + st + '"><div class="wdrow"><div class="wdpic"><span class="wdicon">\u{1F6AA}</span>' + (st === "open" ? '<span class="dgift">\u2728</span>' : st === "ready" ? '<span class="dgift">\u{1F31F}</span>' : st === "locked" ? '<span class="dgift">\u{1F512}</span>' : "") + "</div>" +
    '<div class="wdtxt"><h2>Weekly Door</h2><p class="lede">Get to <b>' + goal + " XP this week</b> and get a <b>Legendary Egg</b> + a \u2728 <b>Golden Present</b>!</p>" +
    '<span class="pbar wdbar"><span style="width:' + pct + '%"></span></span><p class="small"><b>' + tot.toLocaleString() + " / " + goal + "</b> XP this week</p>" + (st === "open" ? "" : subReqHTML(s, cls)) + body + "</div></div></div>";
}
/* ---------- Treasure Vault (doors.js) ---------- */
let vaultFx = null;   // the opening animation: { wk, phase: "dial" | "open", prize }
function vaultArt(open, spin) {
  return '<div class="vaultpic' + (spin ? " spinning" : "") + '"><img class="vbase" src="assets/vault/vault-' + (open ? "open" : "closed") + '.webp" alt="Treasure Vault">' +
    (open ? "" : '<img class="vdial" src="assets/vault/vault-dial.webp" alt="">') + "</div>";
}
// 💎 Nov 20: the vault's emojis become pictures (text only, never inside a tag) + the painted vault room behind it
const VP = [[/\u{1F48E}/gu, "assets/ui/ck/gem-purple.webp"], [/\u{1F308}/gu, "assets/planet/ultra/ultra-egg.webp"], [/\u2728/g, "assets/xmas/ic-present.webp"], [/\u{1F510}/gu, "assets/ui/ck/battle.webp"],
  [/\u2B50/g, "assets/planet/stardust.webp"], [/\u{1F34E}/gu, "assets/kitchen/food-apple.webp"], [/\u{1F381}/gu, "assets/xmas/ic-present.webp"], [/\u{1F3F0}/gu, "assets/kingdom/throne-gold.webp"], [/\u{1F4EC}/gu, "assets/xmas/ic-present.webp"]];
function vaultPretty(html) {
  return String(html).split(/(<[^>]*>)/).map(t => {
    if (!t || t.charAt(0) === "<") return t;
    VP.forEach(([re, src]) => { t = t.replace(re, '<img class="kdi" src="' + src + '" alt="">'); });
    return t.replace(/\u2705/g, '<img class="kdi" src="' + KD_CHECK + '" alt="">').replace(/\u{1F512}/gu, '<img class="kdi" src="' + KD_LOCK + '" alt="">').replace(/\u{1F4E8}\s*/gu, "");
  }).join("");
}
function vaultCard(s) {
  if (vaultState(s, cls) === "off") return '<div class="card vaultcard v-off"><h2 style="text-align:center;">Treasure Vault</h2>' + vaultArt(false, false) +
    '<p class="lede vaultoffmsg">The vault is <b>closed for break</b> this week. Enjoy your break! It opens again next school week.</p></div>';
  return vaultPretty(vaultCard0(s));
}
function vaultCard0(s) {
  const st = vaultState(s, cls), v = vaultGoal(s, cls), tot = v.n, goal = v.xp, pct = Math.min(100, tot / goal * 100), unit = v.sub ? RG_SUBS[v.sub] + " XP" : "XP";
  let body;
  if (st === "open") body = '<span class="dstate done">✅ Opened this week! Come back next week for another one.</span>';
  else if (st === "ready") body = '<button class="presentbtn golden vaultbtn" data-vault="' + weekKey(cls) + '">\u{1F48E} Open the Treasure Vault! \u{1F48E}</button>';
  else if (!subReq(s, cls).ok && tot >= goal && v.tot >= v.min) body = '<span class="dstate lock">\u{1F512} Almost! Finish your ' + subReq(s, cls).short.map(r => r.name).join(", ") + " this week to open it</span>";
  else if (tot < goal) body = '<span class="dstate lock">\u{1F512} ' + Math.max(0, goal - tot).toLocaleString() + " more " + unit + " this week" + (v.tot < v.min && vaultNeedsMin(v) ? " (and " + v.min + " XP total)" : "") + " to crack it open</span>";
  else body = '<span class="dstate lock">\u{1F512} Goal reached! Now get to <b>' + v.min + " XP total</b> this week to open it (" + (v.min - v.tot).toLocaleString() + " more XP)</span>";
  return '<div class="card vaultcard v-' + st + '"><h2 style="text-align:center;">\u{1F48E} Treasure Vault \u{1F48E}</h2>' +
    (v.reward ? '<div class="vaultreward">' + (rpic ? '<img src="' + rpic + '" alt="">' : '<span class="rgemo">\u{1F381}</span>') + '<div><span class="small">This week\u2019s vault holds your reward:</span><b>' + esc(v.reward.name || "A special reward from Ms. Ariana!") + "</b></div></div>" : "") +
    '<p class="lede" style="text-align:center;margin:4px 0 8px;">Earn <b>' + goal.toLocaleString() + " " + unit + " in one week</b>" + (vaultNeedsMin(v) ? " and <b>" + v.min + " XP total</b>" : "") + " (weekend work counts!) to open it.</p>" +
    '<div class="vaultbar' + (pct >= 100 ? " full" : "") + (kdOn(cls) ? " kdsubbar" : "") + '"><span style="width:' + pct + '%"></span><b>' + tot.toLocaleString() + " / " + goal.toLocaleString() + " " + unit + "</b>" +
      (kdOn(cls) ? '<img class="vbsub" src="assets/kingdom/duck-sub.webp" alt="" style="left:' + pct + '%"><i class="vbcastle" title="The Axolotl Kingdom">\u{1F3F0}</i>' : "") + "</div>" +   // 🦆 Nov 12: the duck sub rides the vault bar to the Kingdom
    (vaultNeedsMin(v) && st !== "open" ? '<div class="vaultbar' + (v.tot >= v.min ? " full" : "") + '"><span style="width:' + Math.min(100, v.tot / v.min * 100) + '%"></span><b>' + v.tot.toLocaleString() + " / " + v.min + " XP total</b></div>" : "") +
    (st === "open" ? "" : subReqHTML(s, cls)) +
    vaultArt(st === "open", false) +
    '<p class="small" style="text-align:center;margin:6px 0;">Inside: ' + (v.reward ? "\u{1F381} <b>" + esc(v.reward.name || "your reward") + "</b> · " : "") + (((s.ultraGoals || {}).vault) ? "\u{1F308} a <b>25% chance</b> of an <b>Ultra Legendary egg</b> · " : "\u{1F308} an <b>Ultra Legendary egg</b> (your first vault!) · ") + '\u{1F48E} a <b>Sparkle Legendary egg</b> · ' + (((s.weekDoor || {})[weekKey(cls)]) === "open" ? "" : "\u2728 a <b>Golden Present</b> · ") + "\u{1F510} the <b>Vault Breaker</b> move \u00b7 \u2B50 <b>+100 Stardust</b> \u00b7 \u{1F34E} a <b>battle or a trade with the teacher</b></p>" +
    '<div style="text-align:center;">' + body + "</div>" + prizePickHTML(s) + "</div>";
}
/* 📬 Nov 13: pick your own vault prize (paste a link). One save: prizeReq. Ms. Ariana's console adds it to the vault. */
let prizeEdit = false, prizeDraft = null;
function prizePickHTML(s) {
  const wk = weekKey(cls), target = prizeWeek(s, cls), label = target === wk ? "this week" : "next week";
  const req = s.prizeReq && s.prizeReq.wk === target ? s.prizeReq : null;
  let h = '<div class="prizepick"><h3>\u{1F4EC} Pick your prize for ' + label + "!</h3>";
  const cur = s.reward && s.reward.week === target ? s.reward : null;
  if (req && !prizeEdit && cur && cur.setAt && String(cur.setAt) > String(req.at || "") && (cur.name || cur.link)) return h + '<p class="small">Ms. Ariana picked your prize: <b>' + esc(cur.name || "a surprise") + "</b> \u{1F381}</p>" +
    '<button class="btn ghost small" data-prizeedit="1">\u270F\uFE0F Pick a different one</button></div>';
  if (req && !prizeEdit) return h + '<p class="small">You picked: <b>' + esc(req.name || "your prize") + "</b> \u2705 Ms. Ariana will put it in your " + (target === wk ? "" : "next ") + "vault.</p>" +
    '<button class="btn ghost small" data-prizeedit="1">\u270F\uFE0F Change my pick</button></div>';
  const d = prizeDraft || { link: req ? req.link : "", name: req ? req.name : "" };
  return h + '<div class="ppsteps"><span><i>1</i>Find a prize you love<small>Amazon, Target, Walmart…</small></span><span><i>2</i>Copy the link<small>at the top of the page</small></span><span><i>3</i>Paste it below<small>and tell Ms. Ariana what it is</small></span></div>' +
    '<input id="prizeLink" type="url" maxlength="500" placeholder="\u{1F517} Paste the link to your prize" value="' + esc(d.link || "") + '">' +
    '<input id="prizeName" type="text" maxlength="40" placeholder="What is it? (a few words)" value="' + esc(d.name || "") + '">' +
    '<div class="row" style="gap:8px;justify-content:center;"><button class="btn gold small" data-prizesave="' + target + '"' + (PREVIEW ? " disabled" : "") + ">\u{1F4E8} Send to Ms. Ariana</button>" + (req ? '<button class="btn ghost small" data-prizeedit="0">Cancel</button>' : "") + "</div></div>";
}
function earlierWeeksHTML(s) {
  // Nov 3: the Weekly Door is part of the vault now, so no leftover Weekly Door buttons
  const doors = [], vaults = oldReady(s, cls, "vault").filter(wk => vaultMinOk(s, cls, wk));
  // Nov 2: last week's vault also opens if the goal was met but no upload marked it "ready" (safety net)
  const prev = addDays(weekKey(cls), -7);
  if (!(s.vault || {})[prev] && !vaults.includes(prev) && vaultMet(s, cls, prev)) vaults.push(prev);
  if (!doors.length && !vaults.length) return "";
  return '<div class="card olddays"><h2>\u{1F31F} Your weekend work unlocked something!</h2><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px;">' +
    vaults.map(wk => '<button class="presentbtn golden vaultbtn" data-vault="' + wk + '">\u{1F48E} Open last week’s Treasure Vault!</button>').join("") +
    doors.map(wk => '<button class="presentbtn golden" data-weekdoor="' + wk + '">\u{1F31F} Open last week’s Weekly Door!</button>').join("") + "</div></div>";
}
// Vault Breaker: one lesson per Vault opened, taught to any creature the student owns
function vaultMoveCard(s) {
  const left = vaultLessonsLeft(s), known = s.vaultMoves || [];
  if (!left && !known.length) return "";
  const M = MOVES.vault, fams = Object.keys(s.coll || {}).filter(f => !known.includes(f));
  const nameOf = f => { const e = (s.coll || {})[f] || {}, c = formOf(f, e.lvl || 1); return c ? (e.nick || c.name) : f; };
  return '<div class="card ghostmove vaultmove"><div class="card-head"><h2>' + M.icon + " " + M.name + '</h2><span class="fact">Treasure Vault move</span></div>' +
    '<p class="lede">A Steel attack that does <b>2× damage</b> and goes right through Defense (85% to hit, once per battle). Every Treasure Vault you open lets you teach it to one more creature.</p>' +
    (known.length ? '<p class="small" style="margin:6px 0;">\u{1F510} Knows it: <b>' + known.map(f => esc(nameOf(f))).join(", ") + "</b></p>" : "") +
    (left && fams.length ? '<div class="row" style="margin-top:8px;"><select id="vaultPick">' + fams.map(f => '<option value="' + f + '">' + esc(nameOf(f)) + "</option>").join("") + "</select>" +
      '<button class="btn" data-act="vaultTeach">' + M.icon + " Teach it (" + left + " lesson" + (left === 1 ? "" : "s") + " left)</button></div>" : "") + "</div>";
}
/* 🎁 Dec 7 (Ms. Ariana): once a student opens their vault, they choose their prize for NEXT time: keep the same one, or pick a new one.
   It asks until they choose (after the vault cutscene and any prize spin). Keep = one small save (prizeKeep = that week; the console
   already carries the same prize over to the new week). New = the usual "Pick your prize" form (prizeReq), right here. */
let nxpNew = false; const incClosed = {};
/* ✋ Dec 16 (Ms. Ariana): she said a prize pick won't work. The screen shows her reason until they send a different prize. */
function prizeNoOverlay(s) {
  // ✋ the Grade Level Quest prize too (qPrizeNo), with its own little form
  const Q = s && s.qPrizeNo, qr = s && s.qPrizeReq;
  if (false && Q && Q.at && !(qr && Number(qr.g) === Number(Q.g) && String(qr.at || "") > String(Q.at)) && !(((s.qPrize || {})[Q.g] || {}).given)) {
    return '<div class="prizeover nxpover prizeno" role="dialog" aria-label="Pick a different grade prize"><div class="prizebox nxpbox"><h2>\u270B Pick a different grade prize</h2>' +
      '<p style="margin:0 0 8px;">Ms. Ariana looked at <b>' + esc(Q.name || "your prize") + "</b> and it won\u2019t work:</p>" +
      '<div class="nxpsame" style="text-align:left;">\u{1F4AC} ' + esc(Q.reason || "Please pick a different prize.") + "</div>" +
      '<div class="prizepick"><input id="qpLink" type="url" maxlength="500" placeholder="\u{1F517} Paste the link to your new prize" value=""><input id="qpName" type="text" maxlength="40" placeholder="What is it? (a few words)" value="">' +
      '<div class="row" style="gap:8px;justify-content:center;"><button class="btn gold small" data-qpsave="' + Number(Q.g) + '">\u{1F4E8} Send my new pick</button></div></div></div></div>';
  }
  const N = s && s.prizeNo; if (!N || !N.at) return "";
  if (s.prizeReq && String(s.prizeReq.at || "") > String(N.at)) return "";   // they already picked again
  const keep = prizeEdit; prizeEdit = true; const form = prizePickHTML(s); prizeEdit = keep;
  return '<div class="prizeover nxpover prizeno" role="dialog" aria-label="Pick a different prize"><div class="prizebox nxpbox"><h2>\u270B Pick a different prize</h2>' +
    '<p style="margin:0 0 8px;">Ms. Ariana looked at <b>' + esc(N.name || "your prize") + "</b> and it won\u2019t work:</p>" +
    '<div class="nxpsame" style="text-align:left;">\u{1F4AC} ' + esc(N.reason || "Please pick a different prize.") + "</div>" + form.replace('data-prizeedit="0"', 'data-prizeedit="0" hidden') + "</div></div>";
}
function nextPrizeOverlay(s) {
  if (vaultFx || prizeWheel || present || !s) return "";
  const wk = weekKey(cls); if (((s.vault || {})[wk]) !== "open") return "";
  const target = prizeWeek(s, cls); if (target === wk) return "";
  if (s.prizeReq && s.prizeReq.wk === target) return "";
  if (s.prizeKeep === target) return "";
  if (s.reward && s.reward.week === target && (s.reward.name || s.reward.link)) return "";   // Ms. Ariana already set next week's prize
  const rg = vaultPrizeFor(s, cls, wk), same = rg && (rg.name || rg.link) ? rg : null;
  let h = '<div class="prizeover nxpover" role="dialog" aria-label="Your next prize"><div class="prizebox nxpbox"><h2>\u{1F381} Your NEXT vault prize</h2>';
  if (nxpNew || !same) h += '<p class="small" style="margin:0 0 6px;">You opened this week\u2019s vault! What do you want inside <b>next week\u2019s</b> vault?</p>' + prizePickHTML(s) +
    (same ? '<button class="btn ghost small" data-nxp="back">\u2190 Back</button>' : "");
  else h += '<p style="margin:0 0 12px;">You opened this week\u2019s vault! For <b>next week\u2019s</b> vault, do you want to keep the same prize or pick a new one?</p>' +
    '<div class="nxpsame">\u{1F381} <b>' + esc(same.name || "the same prize") + "</b></div>" +
    '<div class="row" style="gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;"><button class="btn gold" data-nxp="keep"' + (PREVIEW ? " disabled" : "") + '>\u2705 Keep the same prize</button><button class="btn" data-nxp="new">\u{1F195} Pick a new prize</button></div>';
  return h + "</div></div>";
}
function vaultOverlay() {
  if (!vaultFx) return "";
  const open = vaultFx.phase === "open";
  return '<div class="prizeover" role="dialog" aria-label="Treasure Vault"><div class="prizebox presentbox golden vaultbox' + (open ? " opened" : "") + '"><h2>\u{1F48E} TREASURE VAULT \u{1F48E}</h2>' +
    vaultArt(open, !open) +
    (open ? '<div class="prizewon vaultwon"><b>You cracked the vault!</b>' +
        '<ul class="vaultloot">' + (vaultFx.reward ? '<li>\u{1F381} <b>' + esc(vaultFx.reward) + "</b>! Ms. Ariana will give it to you.</li>" : "") + (vaultFx.ultra ? '<li class="vultra">\u{1F308} An <b>ULTRA LEGENDARY egg</b>! Hatch it in your Creature Collector!</li>' : "") + (vaultFx.golden ? '<li>\u2728 Golden Present: ' + vaultFx.golden.icon + " <b>" + esc(vaultFx.golden.big) + "</b></li>" : "") + '<li>\u{1F48E} A <b>Sparkle Legendary egg</b> — hatch it in your Creature Collector!</li><li>\u{1F510} A <b>Vault Breaker</b> lesson for any creature</li><li>\u{1F34E} A <b>battle or a trade with the teacher</b> (you pick one): ask for a battle on the Battle Ms. Ariana card, or send an offer from the Trading card!</li>' +
        (vaultFx.prize != null ? "<li>\u{1F3C6} A <b>prize spin</b>!</li>" : "") + "<li>\u2B50 <b>+" + WEEK_DOOR_DUST + " Stardust</b> for Planet JP!</li></ul>" +
        (vaultFx.prize != null ? '<button class="attackbtn" data-act="vaultSpin">\u{1F3C6} Spin the Prize Wheel!</button>' : '<button class="attackbtn" data-act="vaultClose">Yay! \u{1F389}</button>') + "</div>"
      : '<p class="arena-foot" style="font-size:14px;">Cracking the code…</p>') + "</div></div>";
}
async function openVault(wk) {
  const s = students.find(x => x.id === me); if (!s || vaultFx || present) return;
  const ok = wk === weekKey(cls) ? vaultState(s, cls) === "ready"
    : (s.vault || {})[wk] === "ready" ? vaultMinOk(s, cls, wk) : !(s.vault || {})[wk] && wk === addDays(weekKey(cls), -7) && vaultMet(s, cls, wk);
  if (!ok) return;
  // Nov 3 (Ms. Ariana): fewer, bigger rewards. The vault gives an Ultra egg (first vault always, then 25%), a Sparkle Legendary egg,
  // a Golden Present, a Vault Breaker lesson and their Weekly Reward. No more plain Legendary egg, 500 XP or 3 eggs.
  const data = { vault: Object.assign({}, s.vault || {}, { [wk]: "open" }), vaultLegEggs: (Number(s.vaultLegEggs) || 0) + 1 };
  const gotUltra = vaultUltra(s, data);
  plusDust(s, WEEK_DOOR_DUST, data);   // ⭐ Nov 9 (Ms. Ariana): opening the vault also gives +100 Planet JP Stardust
  const prize = null;   // the vault no longer gives a prize spin (Oct 19)
  // Their own Weekly Reward (Rewards tab) is inside too: it goes on Ms. Ariana's Prize winners list, like a Prize Wheel win
  const rg = vaultPrizeFor(s, cls, wk);   // 🩹 Dec 3: also an earlier week's vault opened late
  if (rg) data.spinLog = (data.spinLog || s.spinLog || []).concat([{ id: "prize", src: "reward", wk, prizeName: "\u{1F48E} " + (rg.name || "Vault reward (" + rg.xp + " XP goal)"), ...(rg.link ? { link: String(rg.link).slice(0, 500) } : {}), at: new Date().toISOString() }]);
  vaultFx = { wk, phase: "dial", prize, ultra: gotUltra, reward: rg ? (rg.name || "your special reward") : null };
  render(true);
  // Nov 3: the Weekly Door is gone; its Legendary egg + Golden Present come with the vault (a second save, so each save stays inside the rules' limits).
  // Skipped if that week's Weekly Door was already opened before this change.
  const saving = updateDoc(studentRef(me), data).then(async () => { Object.assign(s, data);
    if (((s.weekDoor || {})[wk]) === "open") return;
    const r = rollPresent(true), d2 = { weekDoor: Object.assign({}, s.weekDoor || {}, { [wk]: "open" }), weekPresent: { week: wk, r, at: new Date().toISOString() } };
    const pz = presentReward(s, r, d2);
    await updateDoc(studentRef(me), d2); Object.assign(s, d2);
    if (vaultFx) { vaultFx.golden = rewardText(r, SEASON); if (pz != null) vaultFx.prize = pz; }
  }).catch(e => { vaultFx = null; flash("The Treasure Vault didn’t open — ask Ms. Ariana. (" + (e.code || e.message) + ")"); });
  setTimeout(async () => { await saving; if (vaultFx) { vaultFx.phase = "open"; render(true); } }, 2600);
}
// 🚪 Nov 20: the Daily Doors get pictures instead of emojis (text only, never inside a tag)
const HOURGLASS = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6 3h12M6 21h12" stroke="#8A5A10" stroke-width="2.6" stroke-linecap="round"/><path d="M7 4c0 5 4 6 4 8s-4 3-4 8h10c0-5-4-6-4-8s4-3 4-8z" fill="#FFF3D0" stroke="#8A5A10" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.5 19c.8-2 1.8-2.6 2.5-2.6s1.7.6 2.5 2.6zM9 7h6c-1 1.5-2 2-3 3c-1-1-2-1.5-3-3z" fill="#F2B33D"/></svg>');
const DOOR_PICS = [["\u23F3", HOURGLASS], ["\u2705", null], ["\u{1F512}", null], ["\u{1F31F}", "assets/ui/ck/lv-star.webp"], ["\u2728", "assets/ui/ck/lv-star.webp"], ["\u{1F381}", "assets/xmas/ic-present.webp"], ["\u{1F4EC}", "assets/xmas/ic-present.webp"]];
function doorsPretty(html) {
  const img = src => '<img class="kdi" src="' + src + '" alt="">';
  return String(html).split(/(<[^>]*>)/).map(t => {
    if (!t || t.charAt(0) === "<") return t;
    t = t.replace(/\u21A9\uFE0F?\s*/g, "");
    DOOR_PICS.forEach(([e, src]) => { t = t.split(e).join(img(src || (e === "\u2705" ? KD_CHECK : KD_LOCK))); });
    Object.keys(WHEEL_PICS).forEach(e => { if (t.includes(e)) t = t.split(e).join(img(WHEEL_PICS[e])); });
    return t;
  }).join("");
}
function doorsCard(s) { return doorsPretty(doorsCard0(s)); }
function doorsCard0(s) {
  const date = azToday(), list = doorsFor(cls, date), S = SEASON, gate = gateOpen(s, cls, date), day = dayDoors(s, date);
  const art = DOOR_ART[S.key] || DOOR_ART.jingle;
  let h = '<div class="arena doors ' + S.key + '"><p class="arena-title dtitle"><img class="dtitleic" src="' + art + '" alt="">' + esc(doorName()) + "</p>" +
    '<p class="arena-foot" style="margin:0 0 12px;">Finish a door\u2019s task, then tap <b>I did it!</b> Ms. Ariana checks it, and a present appears for you to open. ' +
    (hasLocked(cls, date) ? "Finish " + gateLabel(cls, date) + " to open the rest. " : "") + "Open every door today for a <b>Golden Present</b>! New doors every day.</p>";
  { const nd = list.filter((_, i) => ["ok", "open"].includes(doorState(s, date, i))).length;
    h += '<div class="dgold"><img class="dgoldic" src="assets/xmas/ic-present.webp" alt=""><div class="dgoldbar"><span style="width:' + Math.round(nd / Math.max(1, list.length) * 100) + '%"></span><b>Golden Present: ' + nd + " / " + list.length + " doors</b></div></div>"; }
  h += '<div class="doorgrid">' + list.map((task, i) => {
    const st = doorState(s, date, i), locked = doorLocked(s, cls, date, i), e = day[String(i)] || {};
    let body;
    if (locked) body = '<span class="dstate lock">\u{1F512} Finish ' + gateLabel(cls, date) + " first</span>";
    else if (st === "wait") body = '<span class="dstate wait">\u23F3 Waiting for Ms. Ariana</span>';
    else if (st === "ok") body = '<button class="presentbtn" data-open="' + date + ":" + i + '">\u{1F381} Open your present!</button>';
    else if (st === "open") { const t = rewardText(e.r, S); body = '<span class="dstate done">\u2705 ' + t.icon + " " + esc(t.big) + "</span>"; }
    else body = (st === "no" ? '<span class="dstate no">\u21A9\uFE0F Not yet \u2014 try again!</span>' : "") + (/before school/i.test(String(task)) ? '<span class="dstate wait">Opens by itself from your morning XP</span>' : '<button class="btn small ddid" data-claim="' + i + '">I did it!</button>');   // ☀️ Nov 20: no "I did it!" on the before-school door (the tracker or Ms. Ariana opens it)
    return '<div class="door d-' + (locked ? "lock" : st || "new") + '"><div class="doorpic">' + (st === "open" ? '<img src="assets/doors/door-' + S.key + '-open.webp" alt="" onerror="this.onerror=null;this.src=\'' + art + '\'">' : '<img src="' + art + '" alt="">') + '<span class="dnum">' + (i + 1) + "</span>" +
      (st === "ok" ? '<img class="dgift" src="assets/xmas/ic-present.webp" alt="">' : st === "open" ? '<img class="dgift" src="assets/ui/ck/lv-star.webp" alt="">' : locked ? '<span class="dlockb"></span>' : "") + "</div>" +
      (isFree(task) ? '<span class="dfree">Free door</span>' : "") + '<div class="dtask">' + esc(doorText(task, s, cls)) + "</div>" + '<div class="dbody">' + body + "</div></div>";
  }).join("") + "</div>";
  const g = day.g;
  if (goldenReady(s, cls, date)) h += '<div class="goldenwrap"><button class="presentbtn golden" data-open="' + date + ':g">\u2728\u{1F381} Open your GOLDEN PRESENT! \u{1F381}\u2728</button></div>';
  else if (g && g.st === "open") { const t = rewardText(g.r, S); h += '<p class="arena-win">\u2728 Golden Present opened: ' + t.icon + " " + esc(t.big) + "</p>"; }
  // (the Golden Present progress bar now sits at the top)
  // earlier days: doors Ms. Ariana approved later (after uploading that day's XP the next morning), with their presents
  const older = earlierDoorsHTML(s, date);
  if (older && older.includes('class="tbadge"')) h = h.replace('<div class="doorgrid">', '<div class="olderfirst"><h3 class="arena-title" style="font-size:18px;">\u{1F381} Presents from earlier days!</h3>' + older + '</div><h3 class="arena-title" style="font-size:18px;margin-top:14px;">Today\u2019s doors</h3><div class="doorgrid">');
  else if (older) h += '<h3 class="arena-title" style="font-size:18px;margin-top:16px;">\u{1F4EC} Earlier days</h3><p class="arena-foot" style="margin:0 0 8px;">Doors from earlier days that Ms. Ariana checked after the day ended show up here \u2014 open your presents!</p>' + older;
  return h + "</div>";
}
function presentOverlay() {
  if (!present) return "";
  const S = SEASON, t = rewardText(present.r, S), pic = prizePic(present.r, S), door = DOOR_ART[S.key] || DOOR_ART.jingle, gp = giftPic(S), open = present.phase !== "shake";
  const title = present.week ? "\u{1F6AA} WEEKLY DOOR \u2728" : present.golden ? "\u2728 GOLDEN PRESENT \u2728" : present.goal ? "\u{1F3AF} GOAL PRESENT! \u{1F3AF}" : "\u{1F381} A PRESENT! \u{1F381}";
  return '<div class="prizeover" role="dialog" aria-label="Present"><div class="prizebox presentbox ckpres' + (present.golden ? " golden" : present.goal ? " golden goalp" : "") + '">' +
    '<h2 class="ckptitle"><span>' + title + "</span></h2>" +
    // 🚪 the season's door swings open, light pours out, and the present inside unwraps into what they won
    '<div class="ckpdoor' + (open ? " isopen" : "") + '"><div class="ckpglow"></div>' +
      (open ? (pic ? '<img class="ckpprize" src="' + pic + '" alt="">' : '<span class="ckpprize emo">' + t.icon + "</span>")
        : (gp ? '<img class="ckpgift" src="' + gp + '" alt="">' : '<span class="ckpgift emo">\u{1F381}</span>')) +
      '<img class="ckpleaf" src="' + door + '" alt=""></div>' +
    (!open ? '<p class="arena-foot" style="font-size:14px;">Opening the door\u2026</p>'
      : '<div class="prizewon"><b class="ckpribbon"><span>' + esc(t.big) + '</span></b><span class="arena-foot">' + esc(t.sub) + "</span>" +
        (present.week ? '<p class="arena-win" style="margin:8px 0 0;">\u2728 Golden Present \u2728 + \u{1F31F} a <b>Legendary egg</b> in your Creature Collector!</p>' : "") +
        (present.dust ? '<p class="arena-win ckpdust" style="margin:6px 0 0;"><img src="assets/planet/stardust.webp" alt=""> + <b>' + present.dust + " Stardust</b> for Planet JP!</p>" : "") +
        (present.week && tbLeft(students.find(x => x.id === me) || {}, cls, battles).length ? '<p class="arena-win tbwon" style="margin:8px 0 0;">\u{1F34E} You also earned a <b>battle with Ms. Ariana</b>! ' +
          ((students.find(x => x.id === me) || {}).tbAsk ? "You already asked for it ✅" : '<button class="btn small" data-act="tbAsk">Ask for a battle!</button>') + "</p>" : "") +
        (present.prize != null ? '<button class="attackbtn" data-act="presentSpin">\u{1F3C6} Spin the Prize Wheel!</button>' : '<button class="attackbtn" data-act="closePresent">Yay! \u{1F389}</button>') + "</div>") +
    "</div></div>";
}
async function claimDoor(i) {
  const s = students.find(x => x.id === me), date = azToday();
  if (!s || !doorsLive(cls) || i >= doorsFor(cls, date).length || doorLocked(s, cls, date, i)) return;
  const st = doorState(s, date, i); if (st && st !== "no") return;
  const doors = JSON.parse(JSON.stringify(s.doors || {}));
  doors[date] = doors[date] || {}; doors[date][String(i)] = { st: "wait", at: new Date().toISOString() };
  await patch({ doors, lastDoor: date + "/" + i });
  flash("Sent! Ms. Ariana will check door " + (i + 1) + ".", true);
}
// Adds what a present gives to the save data (shared by the daily doors and the Weekly Door). Returns the Prize Wheel slice, if any.
function presentReward(s, r, data) {
  const S = SEASON;
  let prize = null;
  soloSwap(r, s, cls, data);   // potion mode: attack/brew prizes become a Free Ingredient
  if (REWARD_XP[r.id]) data.doorXP = (Number(s.doorXP) || 0) + REWARD_XP[r.id];
  if (r.id === "cur20") data.candyBonus = (Number(s.candyBonus) || 0) + 20;
  if (r.id === "dust25") plusDust(s, DOOR_DUST, data);
  if (r.id === "brew") data.brews = (Number(s.brews) || 0) + 1;
  if (r.id === "attack") data.extraAttacks = (Number(s.extraAttacks) || 0) + 1;
  if (r.id === "egg") data.doorEggs = (Number(s.doorEggs) || 0) + 1;
  if (r.id === "tegg") data.themeEggs = (s.themeEggs || []).concat([S.key]);
  // Goal Presents (guaranteed)
  if (GOAL_CANDY[r.id]) data.candyBonus = (Number(s.candyBonus) || 0) + GOAL_CANDY[r.id];
  if (r.id === "g2") data.brews = (Number(s.brews) || 0) + 1;
  if (r.id === "g3i") data.doorEggs = (Number(s.doorEggs) || 0) + 1;
  if (r.id === "g3") { data.extraAttacks = (Number(s.extraAttacks) || 0) + 1; data.doorEggs = (Number(s.doorEggs) || 0) + 1; }
  if (r.id === "g4") data.goalEggs = (s.goalEggs || []).concat([r.leg ? (SEASON_LEGENDARY[S.key] || "rare") : "rare"]);
  if (r.id === "prize") {
    prize = pickSlice(prizeSlices());
    const entry = { id: "prize", src: "door", at: new Date().toISOString(), prize, prizeName: S.prizes[prize].name };
    if (S.key !== "haunt") entry.s = S.key;
    const pxp = Number(S.prizes[prize].xp) || 0;
    if (pxp) { entry.xp = pxp; data.xpPrize = (Number(s.xpPrize) || 0) + pxp; }
    data.spinLog = (s.spinLog || []).concat([entry]);
  }
  return prize;
}
// The Weekly Door: a Legendary egg and an automatic Golden Present.
async function openWeekDoor(wkIn) {
  const wk = wkIn || weekKey(cls), s = students.find(x => x.id === me);
  if (!s || present || (wk === weekKey(cls) ? weekDoorState(s, cls) !== "ready" : ((s.weekDoor || {})[wk] !== "ready" || !subReq(s, cls, wk).ok))) return;
  const r = rollPresent(true);
  const data = { weekDoor: Object.assign({}, s.weekDoor || {}, { [wk]: "open" }), legendaryPulls: (Number(s.legendaryPulls) || 0) + 1, weekPresent: { week: wk, r, at: new Date().toISOString() } };
  const prize = presentReward(s, r, data);
  present = { date: wk, k: "w", r, phase: "shake", golden: true, prize, week: true };
  render(true);
  const saving = updateDoc(studentRef(me), data).then(() => Object.assign(s, data)).catch(e => { present = null; flash("The Weekly Door didn\u2019t open \u2014 ask Ms. Ariana. (" + (e.code || e.message) + ")"); });
  setTimeout(async () => { await saving; if (present) { present.phase = "open"; render(true); } }, 1600);
}
/* ---------- 🎁 Unwrap all (Oct 25): open every waiting present in a row, then show one list of what they got ----------
   Same rewards as opening them one by one (rollPresent + presentReward), one small save per present so every save
   stays inside the rules' per-save limits. Golden Presents that become ready along the way are opened too. */
let bulk = null;   // { done, n, got: [{ icon, big, when }], over }
function waitingPresents(s) {
  const out = [];
  Object.keys(s.doors || {}).sort().forEach(d => Object.keys(s.doors[d] || {}).forEach(k => { if (k !== "g" && (s.doors[d][k] || {}).st === "ok") out.push([d, k]); }));
  return out;
}
function unwrapAllCard(s) {
  const n = presentsReady(s);
  if (n < 2 || PREVIEW) return "";
  return '<div class="card unwrapall"><div><b>\u{1F381} You have ' + n + " presents waiting!</b><br><small>Open them all at once and see everything you got.</small></div>" +
    '<button class="presentbtn golden" data-act="unwrapAll">\u2728 Unwrap all ' + n + " \u2728</button></div>";
}
async function unwrapAll() {
  const s = students.find(x => x.id === me); if (!s || present || bulk || PREVIEW) return;
  const S = SEASON, nice = d => new Date(d + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  bulk = { done: 0, n: presentsReady(s), got: [], over: false }; render(true);
  const one = async (date, k) => {
    const golden = k === "g", tier = golden ? 0 : goalTier(doorsFor(cls, date)[Number(k)]), r = rollPresent(golden, tier);
    const doors = JSON.parse(JSON.stringify(s.doors || {})); doors[date] = doors[date] || {};
    doors[date][k] = Object.assign({}, doors[date][k] || {}, { st: "open", r, openedAt: new Date().toISOString(), bulk: true });
    const data = { doors, lastDoor: date + "/" + k }, prize = presentReward(s, r, data), t = rewardText(r, S);
    await updateDoc(studentRef(me), data); Object.assign(s, data);
    bulk.got.push({ icon: t.icon, big: t.big + (prize != null ? " \u2014 " + S.prizes[prize].name : ""), when: (golden ? "\u2728 Golden \u00b7 " : "") + nice(date) });
    bulk.done++; render(true);
  };
  try {
    for (const [d, k] of waitingPresents(s)) await one(d, k);
    for (const d of Object.keys(s.doors || {}).sort()) if (goldenReady(s, cls, d)) await one(d, "g");   // every door now open: the Golden Present
  } catch (e) { flash("Some presents didn\u2019t open \u2014 try again. (" + (e.code || e.message) + ")"); }
  bulk.over = true; bulk.n = bulk.done; render(true);
}
function bulkOverlay() {
  if (!bulk) return "";
  return '<div class="prizeover" role="dialog" aria-label="Unwrapping presents"><div class="prizebox presentbox golden bulkbox"><h2>\u{1F381} ' + (bulk.over ? "You unwrapped " + bulk.done + " present" + (bulk.done === 1 ? "" : "s") + "!" : "Unwrapping\u2026 " + bulk.done + " / " + bulk.n) + "</h2>" +
    '<div class="bulklist">' + bulk.got.map(g => '<div class="bulkrow"><span class="bic">' + g.icon + "</span><span><b>" + esc(g.big) + "</b><small>" + esc(g.when) + "</small></span></div>").join("") + "</div>" +
    (bulk.over ? '<button class="attackbtn" data-act="bulkClose">Yay! \u{1F389}</button>' : '<p class="arena-foot">Opening your presents\u2026</p>') + "</div></div>";
}
async function openPresent(date, k) {
  const s = students.find(x => x.id === me), S = SEASON; if (!s || present) return;
  const golden = k === "g";
  if (golden ? !goldenReady(s, cls, date) : doorState(s, date, k) !== "ok") return;
  const tier = golden ? 0 : goalTier(doorsFor(cls, date)[Number(k)]);
  const r = rollPresent(golden, tier);
  const doors = JSON.parse(JSON.stringify(s.doors || {}));
  doors[date] = doors[date] || {};
  doors[date][k] = Object.assign({}, doors[date][k] || {}, { st: "open", r, openedAt: new Date().toISOString() });
  const data = { doors, lastDoor: date + "/" + k };
  const prize = presentReward(s, r, data);
  if (!golden) plusDust(Object.assign({}, s, data.planet ? { planet: data.planet } : {}), DOOR_OPEN_DUST, data);   // ⭐ Nov 9: every door has +10 Stardust behind it too
  present = { date, k, r, phase: "shake", golden, prize, goal: tier, dust: golden ? 0 : DOOR_OPEN_DUST };
  render(true);
  const saving = updateDoc(studentRef(me), data).then(() => Object.assign(s, data)).catch(e => { present = null; flash("That present didn\u2019t open \u2014 ask Ms. Ariana. (" + (e.code || e.message) + ")"); });
  setTimeout(async () => { await saving; if (present) { present.phase = "open"; render(true); } }, 1600);
}

function openPrizeWheel(idx) {
  prizeWheel = { idx, rot: 0, done: false };
  render();
  wheelBusy = true;                                   // hold redraws while it spins
  setTimeout(() => {
    prizeWheel.rot = spinTo(idx, SEASON.prizes.length, 0);
    const el = document.querySelector(".prizewheel .wheelspin");
    if (el) el.style.transform = "translate(-50%,-50%) rotate(" + prizeWheel.rot + "deg)";
  }, 500);
  setTimeout(() => { prizeWheel.done = true; wheelBusy = false; wheelResult = "\u{1F381} You won: " + esc(SEASON.prizes[idx].name) + "!<small>" + (SEASON.prizes[idx].xp ? "It\u2019s in your Sparks \u2014 use them to level up your creatures! Ms. Ariana has been told." : "Ms. Ariana has been told.") + "</small>"; render(); }, 5800);
}
function prizeOverlay() {
  if (!prizeWheel) return "";
  const p = SEASON.prizes[prizeWheel.idx];
  return '<div class="prizeover" role="dialog" aria-label="Prize Wheel"><div class="prizebox"><h2>\u{1F381} PRIZE WHEEL \u{1F381}</h2>' +
    wheelHTML(prizeSlices(), prizeWheel.rot, "prizewheel") +
    (prizeWheel.done
      ? '<div class="prizewon">' + (p.img ? '<img src="' + esc(p.img) + '" alt="">' : '<span style="font-size:64px;line-height:1;">' + p.icon + "</span>") +
        "<b>You won: " + esc(p.name) + '!</b><span class="arena-foot">' + (p.xp ? "It\u2019s already in your Sparks \u2014 use them to level up your creatures!" : "Ms. Ariana has been told \u2014 she\u2019ll get it for you!") + "</span>" +
        '<button class="attackbtn" data-act="closePrize">Yay! \u{1F389}</button></div>'
      : '<p class="arena-foot" style="font-size:14px;">Spinning for your prize\u2026</p>') + "</div></div>";
}

// Today's power-up: the companion eats the first 120 candy of the day to power its attack.
function powerMeter(s) {
  const bd = boardDay(cls, students); if (bd < 0) return "";
  const eaten = dayEaten(s, bd), full = eaten >= EAT_PER_DAY, extra = Math.max(0, Math.round(dayXP(s, bd)) - EAT_PER_DAY);
  return '<div class="power"><div class="power-k">\u26A1 ' + SHORT[bd] + " power-up: <b>" + eaten + " / " + EAT_PER_DAY + "</b> " + SEASON.cur + " eaten" +
    (full ? (SEASON.key === "frost" ? " \u2014 snowball packed!" : " \u2014 attack powered!") : "") + '</div><span class="powertrack"><span style="width:' + (eaten / EAT_PER_DAY * 100) + '%"></span></span>' +
    (extra ? '<div class="power-s">+' + extra + " extra " + SEASON.cur + " went into your " + SEASON.basket + "</div>" : '<div class="power-s">' + SEASON.Cur + " over " + EAT_PER_DAY + " goes into your " + SEASON.basket + "</div>") + "</div>";
}

// 🥧 Nov 19: the Pie Wheel gets real pictures on its slices (and no gold outlines); the shop's Pie Wheel item uses the pie picture
const REROLL_PIC = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#3A1A08" stroke-width="13" stroke-linecap="round"><path d="M14 30a18 18 0 0 1 31-12"/><path d="M50 34a18 18 0 0 1-31 12"/></g><g fill="none" stroke="#FFE38A" stroke-width="7" stroke-linecap="round"><path d="M14 30a18 18 0 0 1 31-12"/><path d="M50 34a18 18 0 0 1-31 12"/></g><path d="M38 8l14 6-11 11z M26 56l-14-6 11-11z" fill="#FFE38A" stroke="#3A1A08" stroke-width="3" stroke-linejoin="round"/></svg>');
// every event wheel: a picture for each slice (by the slice's emoji, so each event's own slices get their own art)
const W_ = "assets/wheel/";
const WHEEL_PICS = { "\u{1F504}": REROLL_PIC, "\u2694\uFE0F": W_ + "ic-swords.svg", "\u{1F381}": "assets/xmas/ic-present.webp", "\u{1F31F}": "assets/ui/ck/lv-star.webp",
  "\u{1F36C}": W_ + "ic-candy.svg", "\u{1F36D}": W_ + "ic-lollipop.svg", "\u{1F47B}": "assets/ghost-pet.png", "\u{1F987}": W_ + "ic-bat.svg",
  "\u{1F33D}": "assets/feast/ing-corn.webp", "\u{1F34E}": "assets/kitchen/food-apple.webp", "\u{1F342}": "assets/kitchen/food-apple.webp",
  "\u{1FAA8}": W_ + "ic-coal.webp", "\u2744\uFE0F": W_ + "ic-snowflake.svg", "\u{1F9E4}": "assets/xmas/gift-mittens.webp", "\u{1F976}": W_ + "ic-brrr.svg", "\u{1F32C}\uFE0F": W_ + "ic-wind.svg", "\u26C4": W_ + "ic-snowball.svg",
  "\u{1F497}": "assets/ui/ck/hp-heart.webp", "\u{1F498}": "assets/heart/candy-jar.webp", "\u{1F494}": W_ + "ic-heartbreak.webp",
  "\u{1FA99}": W_ + "ic-coin.svg", "\u{1F308}": W_ + "ic-rainbow.svg", "\u{1F340}": "assets/lucky/pot-of-gold.webp", "\u{1F344}": W_ + "ic-mushroom.svg", "\u2B50": "assets/planet/stardust.webp" };
const STEAL_PICS = { haunt: W_ + "ic-mask.svg", gobble: "assets/gobble/cornucopia.webp", jingle: "assets/jingle/grinch-sack.webp" };
const slicePic = x => {
  if (x.id === "steal" && STEAL_PICS[SEASON.key]) return STEAL_PICS[SEASON.key];
  if (x.id === "dust50") return "assets/planet/stardust.webp";
  if (x.id === "attack" && soloOn(cls)) return soloCfg(cls).key === "jingle" ? "assets/ginger/ing-gingerbread.webp" : "assets/feast/ing-potato.webp";
  if (SEASON.key === "heart" && x.id === "candy75" && x.icon === "\u{1F36C}") return W_ + "ic-candy-pink.svg";
  if (SEASON.key === "lucky" && x.id === "nothing" && x.icon === "\u{1FAA8}") return "assets/hero/train-rock.webp";   // fool's gold sparkles
  if (SEASON.key === "spring") { const sp = { candy75: "assets/spring/paintedegg.webp", steal: "assets/spring/hoppalotl-sidekick.webp" }[x.id] || (x.icon === "\u{1FAB9}" ? "assets/spring/shield-crack.webp" : x.icon === "\u{1F430}" ? "assets/spring/hoppalotl-happy.webp" : null); if (sp) return sp; }   // 🥚 Egg Hunt Wheel
  return WHEEL_PICS[x.icon] || null;
};
const prettySlices = L => L.map(x => { if (x.img) return x; const im = slicePic(x); return im ? Object.assign({}, x, { img: im }) : x; });
const noGold = h => h.replace(/<path [^>]*stroke="#FFD34D"[^>]*\/>/g, "").replace(/<text x="0" y="-26"[^>]*>\u2728<\/text>/g, "");
const prettyWheel = (L, rot) => noGold(wheelHTML(prettySlices(L), rot));
try { Object.keys(SEASONS).forEach(k => { const sp = (SEASONS[k].store || []).find(x => x.id === "spin"); if (sp && !sp.img) sp.img = k === "gobble" ? "assets/gobble/pie-wheel-icon.svg" : "assets/wheel/wheel-icon-" + k + ".svg"; }); } catch (e) {}
// 🐚 Nov 20: the Kingdom pages swap their emojis for the Kingdom's own pictures (only in the text, never inside a tag)
const KQ = "assets/kingdom/";
const KD_PICS = [[/\u26AA\uFE0F?/g, KQ + "pearl.webp"], [/\u{1F7E1}/gu, KQ + "pearl-gold.webp"], [/\u{1F9F0}/gu, KQ + "quest-chest-closed.webp"], [/\u{1F4DC}/gu, KQ + "quest-scroll.webp"],
  [/\u{1F3F7}\uFE0F?/gu, KQ + "clam-closed.webp"], [/\u{1FAE7}/gu, KQ + "mg-bubble.webp"], [/\u{1F420}/gu, KQ + "mg-glowfish.webp"], [/\u{1F41A}/gu, KQ + "clam-open.webp"],
  [/\u{1FAB8}/gu, KQ + "dock/coral-pink-sm.webp"], [/\u{1F451}/gu, KQ + "throne-gold.webp"], [/\u{1F986}/gu, KQ + "duck-sub.webp"], [/\u{1F30A}/gu, KQ + "duck-sub.webp"], [/\u{1F3A8}/gu, "assets/ui/ck/paint-magic.webp"]];
const KD_CHECK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2E9E5B" stroke="#145A30" stroke-width="1.5"/><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const KD_LOCK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7.5" rx="1.6" fill="#FFD34D" stroke="#2A1206" stroke-width=".9"/><path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" fill="none" stroke="#FFD34D" stroke-width="1.9"/></svg>');
function kdPretty(html) {
  return String(html).split(/(<[^>]*>)/).map(t => {
    if (!t || t.charAt(0) === "<") return t;
    KD_PICS.forEach(([re, src]) => { t = t.replace(re, '<img class="kdi" src="' + src + '" alt="">'); });
    return t.replace(/\u2705/g, '<img class="kdi" src="' + KD_CHECK + '" alt="">').replace(/\u{1F512}/gu, '<img class="kdi" src="' + KD_LOCK + '" alt="">').replace(/\s*\u{1F44D}/gu, "");
  }).join("");
}
// "🟠 Orange = treats" → "Orange = treats" (the dot is drawn in the wheel's own colour)
const legendTxt = t => { t = String(t).replace(/^[^A-Za-z]+/, ""); return t.charAt(0).toUpperCase() + t.slice(1); };
const wheelIconPic = () => SEASON.key === "gobble" ? "assets/gobble/pie-wheel-icon.svg" : "assets/wheel/wheel-icon-" + SEASON.key + ".svg";
// 🖼️ Nov 20: the main tabs show pictures instead of emojis (the emoji stays if a tab has no picture)
const EV_TAB_PIC = { haunt: "assets/ghostolotl.png", gobble: "assets/gobble/turducken.webp", jingle: "assets/jingle/grinchaduck.webp", frost: "assets/frost/snowlotl.webp", heart: "assets/heart/heartbreaker.webp", lucky: "assets/lucky/leprequack.webp", spring: "assets/spring/hoppalotl.webp" };
// the little sub-tabs get pictures too
function subPic(k, t) {
  const P = { check: "assets/planet/board/board-icon.webp", spass: "assets/streak/sp-flame.webp", news: "assets/ui/ck/news.webp", morning: "assets/morning/mq-chest.webp", quest: "assets/ui/ck/quest.webp", pet: "assets/ui/ck/btn-paw.webp",
    nebble: "assets/pets/sky.webp", album: "assets/party/photo-frame.webp", room: "assets/room/bed_coral.webp", axo: "assets/axolotl.png", pass: "assets/ui/ck/pass.webp", badges: "assets/ui/ck/shield.webp", hof: "assets/revenge/trophy-golden.webp" }[k];
  if (!P) return t;
  return '<img class="subpic" src="' + P + '" alt="">' + String(t).replace(/^(?:\p{Extended_Pictographic}|\uFE0F|\u200D)+\s*/u, "");
}
function tabPic(k, t) {
  const P = { check: "assets/planet/board/board-icon.webp", pet: "assets/ui/ck/btn-paw.webp", planet: "assets/planet/planet-jp.webp", kd: "assets/kingdom/duck-sub.webp", haunt: gsOn(cls) && !eventMode(cls) ? "assets/heist/gd-angry.webp" : EV_TAB_PIC[SEASON.key],
    chal: "assets/bracket/trophy.webp", limitless: "assets/limitless/lg-tab.webp", doors: DOOR_ART[SEASON.key] || DOOR_ART.jingle, clubs: "assets/ui/ck/paint-magic.webp", adv: "assets/ui/ck/quest.webp", collect: "assets/egg-common.webp", room: "assets/room/bed_coral.webp", tro: "assets/revenge/trophy-golden.webp" }[k];
  if (!P) return t;
  return '<img class="tabpic" src="' + P + '" alt="">' + String(t).replace(/^(?:\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F3FB}-\u{1F3FF}])+\s*/u, "");
}
// 🏖️ Nov 23 (Ms. Ariana): on a full break week the top banner talks about the break event instead of health + the vault
function breakBanner(b) {
  if (!cls || !fullBreakWeek(cls)) return b;
  const t = rvOn(cls) ? "Turducken’s Revenge is HERE! Fight the Turducken to win <b>eggs</b>, <b>corn</b> and a <b>Sparkle Turducken</b>!" +
      '<span class="rings">Every <b>10 XP</b> = 1 round. Tap <b>Chase the Turducken</b> on your Checklist!</span>'
    : "Happy Break! Keep earning XP for <b>Planet JP</b> and the <b>Axolotl Kingdom</b>!" + '<span class="rings">The Treasure Vault opens again next school week.</span>';
  return b.replace(/<h2>[\s\S]*?<\/h2>/, "<h2>" + t + "</h2>");
}
function wheelCard(s) {
  const spins = Number(s.spins) || 0;
  const S = SEASON;
  let h = '<div class="arena ' + S.key + '" style="margin-bottom:16px;"><p class="arena-title">' + '<img class="wtitleic" src="' + wheelIconPic() + '" alt="">' + " " + S.wheel + "</p>" +
    '<p class="arena-foot" style="margin:0 0 10px;">Spins: <b>' + spins + "</b>" + (spins ? "" : " \u00b7 buy a spin in the " + S.shop) + "</p>" +
    '<div id="wheelbox">' + prettyWheel(slicesNow(), wheelRot) + "</div>" +
    '<button class="attackbtn spinbtn" data-act="spin"' + (spins && !wheelBusy ? "" : " disabled") + ">" + (wheelBusy ? "Spinning\u2026" : "Spin!") + "</button>" +
    '<div class="wheelres">' + (wheelResult && !wheelBusy ? wheelResult : "") + "</div>" +
    '<p class="arena-foot wlegend"><span><i style="background:' + S.colors.treat[0] + '"></i>' + esc(legendTxt(S.treat)) + '</span><span><i style="background:' + S.colors.trick[0] + '"></i>' + esc(legendTxt(S.trick)) + "</span></p></div>";
  return h;
}

function shopCard(s) {
  const left = candyLeft(s), S = SEASON;
  let h = '<div class="card"><div class="card-head"><h2>' + S.coin + " " + S.shop + '</h2><span class="wallet">' + S.coin + " " + left.toLocaleString() + " to spend</span></div>" +
    '<div class="shop">' + S.store.filter(it => !(soloOn(cls) && soloCfg(cls).hide.includes(it.id))).map(it => {
      const n = ownedCount(s, it.id), done = it.once && ownsItem(s, it.id), can = left >= it.cost && !done;
      return '<div class="shopitem"><div class="art">' + storeArt(it) + '</div><div class="n">' + esc(it.name) + '</div><div class="d">' + esc(it.desc) + "</div>" +
        '<span class="price">' + S.coin + " " + it.cost.toLocaleString() + "</span>" +
        (busy.confirmBuy === it.id
          ? '<div class="row" style="justify-content:center;"><button class="buybtn" data-buyok="' + it.id + '">Yes, buy it</button><button class="btn ghost small" data-act="cancelBuy">No</button></div>'
          : '<button class="buybtn" data-buy="' + it.id + '"' + (can ? "" : " disabled") + ">" + (done ? "\u2713 Yours!" : can ? "Buy" : "Need " + (it.cost - left).toLocaleString() + " more") + "</button>") +
        (done ? '<span class="owned">Your companion is wearing it \u00b7 +5 damage</span>' : n ? '<span class="owned">\u2713 Bought ' + n + "</span>" : "") + "</div>";
    }).join("") + "</div>";
  const inv = [];
  if (s[S.hatFlag]) inv.push(storeArt(byId(S.store, S.hatItem)) + " " + S.hatName + " (+5 damage)");
  if (Number(s.brews) > 0) inv.push(storeArt(byId(S.store, S.brewItem)) + " " + s.brews + " " + (s.brews == 1 ? S.brewName : S.brewNames));
  if (Number(s.extraAttacks) > 0) inv.push("\u2694\uFE0F " + s.extraAttacks + " extra attack" + (s.extraAttacks == 1 ? "" : "s") + (gsOn(cls) ? " (already added to your Showdown rounds)" : ""));
  if (Number(s.spins) > 0) inv.push("\u{1F3A1} " + s.spins + " wheel spin" + (s.spins == 1 ? "" : "s") + " saved");
  if (inv.length) h += '<p class="muted" style="margin:14px 0 6px;">Your stuff</p><div class="inv">' + inv.map(x => "<span>" + x + "</span>").join("") + "</div>";
  return h + "</div>";
}

/* 🥚 April: whoever's attack cracks Hoppalotl's Egg Shield wins 25 painted eggs (candyBonus) and the Shell Cracker badge (eggCracks).
   It's in the same save as the attack. eggCrackIds keeps the shields they cracked, so one shield only pays once. */
function crackCheck(s, data, b) {
  const sh = b && b.shield; if (!sh || sh.left <= 0) return;
  const after = bossState(cls, students.map(x => x.id === s.id ? Object.assign({}, x, data) : x)).shield;
  if (!after || after.left > 0) return;
  const ids = (s.eggCrackIds || []).slice(-9); if (ids.includes(sh.id)) return;
  data.eggCrackIds = ids.concat([sh.id]); data.eggCracks = (Number(s.eggCracks) || 0) + 1;
  data.candyBonus = (Number(s.candyBonus) || 0) + SHIELD_CRACK_EGGS;
  crackFx = sh.id; setTimeout(() => { crackFx = null; render(); }, 4200);
  flash("\u{1F4A5} CRACK! You broke Hoppalotl\u2019s Egg Shield! +" + SHIELD_CRACK_EGGS + " painted eggs and the Shell Cracker badge!", true);
}
let crackFx = null;
function battleCard(s, c) {
  const b = bossState(cls, students), nx = nextAttack(s, cls), goal = goalXP(cls);
  const S = SEASON;
  const fr = S.key === "frost", hr = S.key === "heart", lk = S.key === "lucky", spg = S.key === "spring", wl = b.wall && b.wall.left > 0;
  let h = '<div class="arena fight ' + S.key + '" style="margin-bottom:16px;"><p class="arena-title">' + (fr ? "\u26C4 Snowball Fight with the " : "⚔️ Battle the ") + S.boss + "</p>" + bossBarHTML(b) +
    '<div class="ghostwrap' + (attackFx ? " hit" : "") + '"><img class="ghostimg" src="' + S.bossImg + '" alt="The ' + S.boss + '">' +
    (attackFx ? '<span class="dmg">-' + attackFx + "</span>" : "") + (fr && attackFx ? '<span class="snowball-fly">\u26AA</span>' : hr && attackFx ? '<span class="heart-fly">\u{1F498}</span>' : lk && attackFx ? '<span class="heart-fly">\u{1F340}</span>' : spg && attackFx ? '<span class="heart-fly">\u{1F95A}</span>' : "") + (wl ? wallHTML(b.wall, false) : "") + (spg ? shieldHTML(b.shield, false) : "") +
    (crackFx ? '<div class="crackfx"><img src="assets/spring/shield-crack.webp" alt=""><b>CRACK!</b><small>+' + SHIELD_CRACK_EGGS + ' painted eggs</small></div>' : "") + "</div>" + teamHTML(cls, students, !!attackFx);
  h += powerMeter(s);
  if (b.defeated) h += '<p class="arena-win">\u{1F389} Your class defeated the ' + S.boss + "!</p>";
  h += win1HTML(S, b.defeated);
  if (b.defeated) { /* defeated: no attack button */ }
  else if (nx.count) {
    const parts = [b.dmg + (fr ? " snowball" : " attack")];
    if (nx.hat) parts.push("+" + HAT_BONUS + " " + S.hatIcon + (fr ? " earmuffs" : hr ? " crown" : " hat"));
    if (nx.brew) parts.push(fr ? "\u00d72 " + S.brewIcon + " cocoa" : hr ? "\u00d72 " + S.brewIcon + " strawberry" : lk ? "\u00d72 " + S.brewIcon + " Lucky Charms" : spg ? "\u00d72 " + S.brewIcon + " Chocolate Bunny" : "+" + BREW_BONUS + " " + S.brewIcon + " " + (S.key === "gobble" ? "pie" : S.key === "jingle" ? "cocoa" : "brew"));
    h += '<button class="attackbtn" data-act="attack">' + (fr ? "\u26C4 Throw a snowball for " : "⚔️ Attack for ") + nx.damage + "!</button>" +
      '<p class="arena-foot">' + parts.join(" ") + " = <b>" + nx.damage + "</b> damage · you have <b>" + nx.count + "</b> " + (fr ? "snowball" : "attack") + (nx.count === 1 ? "" : "s") + " ready" +
      (wl ? " \u00b7 \u{1F9CA} it hits the snow wall first" : "") + (spg && b.shield && b.shield.left > 0 ? " \u00b7 \u{1F95A} it hits the Egg Shield first (crack it for +" + SHIELD_CRACK_EGGS + " eggs!)" : "") + "</p>";
  } else h += '<p class="arena-foot" style="font-size:13px;">' + (fr ? "Hit " + goal + " XP today to pack a snowball, or pack one in the Snow Shop for 120 \u2744\uFE0F!" : "Hit " + goal + " XP today to earn an attack, or buy one in the " + S.shop + "!") + "</p>";
  if (!fr) h += bucketHTML(cls, students);
  else if (!wl) h += '<p class="arena-foot">\u2705 No snow wall right now \u2014 snowballs hit the Snowlotl directly! Every student who misses ' + goal + " XP adds a 50 HP snow block.</p>";
  const brews = Number(s.brews) || 0;
  if (brews) h += '<p class="arena-foot">' + S.brewIcon + " " + brews + " " + (brews === 1 ? S.brewName : S.brewNames) + " ready (one is used on each " + (fr ? "snowball" : "attack") + ")</p>";
  const mine = Number(s.attackTotal) || 0;
  if (mine) h += '<p class="arena-foot">' + esc(s.petName || c.name) + (fr ? " has thrown " + mine + " snowball" + (mine === 1 ? "" : "s") : " has attacked " + mine + " time" + (mine === 1 ? "" : "s")) + " for " + dmgOf(s, cls).toLocaleString() + " damage.</p>";
  return h + "</div>";
}

document.addEventListener("change", ev => {
  if (ev.target.id === "kindTo") { kindUI.to = ev.target.value; render(true); return; }
  if (ev.target.dataset && ev.target.dataset.trready) { const s = students.find(x => x.id === me); if (s && !PREVIEW) onTradeReady(ev.target, collectorCtx(s)); return; }
  if (ev.target.dataset && ev.target.dataset.trsel) { const s = students.find(x => x.id === me); if (s) onTradeChange(ev.target, collectorCtx(s)); return; }
  if (ev.target.id === "previewPick") { me = ev.target.value; history.replaceState(null, "", "?s=" + encodeURIComponent(me) + "&preview=1"); picking = null; render(true); scrollTo({ top: 0 }); }
});
document.addEventListener("input", ev => { if (ev.target.id === "petName") draftName = ev.target.value;
  if (ev.target.id === "prizeLink" || ev.target.id === "prizeName") {   // 📬 keep what they typed; guess the name from the link
    const box = ev.target.closest(".prizepick") || document, L = box.querySelector("#prizeLink"), N = box.querySelector("#prizeName");
    if (ev.target.id === "prizeLink" && N && (!N.value || N.dataset.auto === "1")) { const g = nameFromLink(L.value); if (g) { N.value = g; N.dataset.auto = "1"; } }
    if (ev.target.id === "prizeName" && N) N.dataset.auto = "";
    prizeDraft = { link: L ? L.value : "", name: N ? N.value : "" }; } });
document.addEventListener("click", async ev => {
  let el;
  if ((el = ev.target.closest("[data-capeok]"))) {
    const s = students.find(x => x.id === me); if (!s) return;
    s.capeSeen = capeCount(s); render(true);
    try { await updateDoc(studentRef(me), { capeSeen: s.capeSeen }); } catch (e) {}
    return;
  }
  if ((el = ev.target.closest("[data-bdayok]"))) {
    const s = students.find(x => x.id === me); if (!s) return;
    const seen = Number(s.birthdayEggs) || 0; s.bdaySeen = seen; bdayChimed = false;
    if (el.dataset.bdayok === "hatch") { tab = "collect"; try { localStorage.setItem("ck-tab", tab); } catch (e) {} }
    render(true);
    try { await updateDoc(studentRef(me), { bdaySeen: seen }); } catch (e) {}
    if (el.dataset.bdayok === "hatch") { const b = document.querySelector('[data-cc="hatchBday"]'); if (b) b.click(); }
    return;
  }
  { const fb = ev.target.closest("[data-ckfold]");
    if (fb && (fb.classList.contains("ckfoldbtn") || !foldOpen(fb.dataset.ckfold))) { const k = fb.dataset.ckfold; try { localStorage.setItem("ck-fold-" + k, foldOpen(k) ? "0" : "1"); } catch (e) {} render(true); return; } }
  if ((el = ev.target.closest("[data-bparty]"))) {
    const s = students.find(x => x.id === me); if (!s) return;
    const v = el.dataset.bparty, data = {};
    unseenBadges(s).forEach(id => { data["badgesSeen." + id] = true; });
    s.badgesSeen = Object.assign({}, s.badgesSeen || {}); unseenBadges(s).forEach(id => { s.badgesSeen[id] = true; });
    if (v.startsWith("pin:")) { data.pinnedBadge = v.slice(4); s.pinnedBadge = data.pinnedBadge; flash("Pinned! It\u2019s on your companion in The Keep.", true); }
    else if (Object.keys(data).length > 1) { tab = "badges"; try { localStorage.setItem("ck-tab", tab); } catch (e) {} }
    render(true);
    try { await updateDoc(studentRef(me), data); } catch (e) {}
    return;
  }
  if ((el = ev.target.closest("[data-pinbadge]"))) { const id = el.dataset.pinbadge || null; await patch({ pinnedBadge: id }); if (id) flash("Pinned! It\u2019s on your companion in The Keep.", true); return; }
  if ((el = ev.target.closest("[data-pjzone]"))) { planetZone(el.dataset.pjzone); render(true); scrollTo({ top: 0 }); return; }
  if ((el = ev.target.closest("[data-clubpg]"))) { const [k, p] = el.dataset.clubpg.split(":"); clubPageSet(k, Number(p)); render(true); return; }
  if ((el = ev.target.closest("[data-clubseen]"))) { const s0 = students.find(x => x.id === me), k = el.dataset.clubseen; if (!s0 || !s0.clubs || !s0.clubs[k]) return;
    await patch({ clubSeen: Object.assign({}, s0.clubSeen || {}, { [k]: doneCount(s0.clubs[k]) }) }); return; }
  if ((el = ev.target.closest("[data-petcr]"))) { await patch({ petCreature: el.dataset.petcr || null }); return; }
  if ((el = ev.target.closest("[data-ck]")) && el.dataset.ck === "vault") { markSeen(me, "vault"); setTimeout(() => { const v = document.querySelector(".vaultcard"); if (v) v.scrollIntoView({ behavior: "smooth", block: "center" }); }, 80); }
  if ((el = ev.target.closest("[data-nemo]"))) {   // 📣 one kind emote per announcement (Nov 9)
    const sv = students.find(x => x.id === me); if (!sv || PREVIEW) return; const [id, k] = el.dataset.nemo.split(":"); const d = reactSave(sv, cls, id, k);
    if (d) await patch(d); return; }
  if ((el = ev.target.closest('[data-ck="nebfree"]'))) { showFree(); render(true); return; }
  if ((el = ev.target.closest("[data-pjlog]"))) { pjLogOpen = !pjLogOpen; try { localStorage.setItem("ck-pjlog", pjLogOpen ? "1" : "0"); } catch (e) {} render(true); return; }
  if ((el = ev.target.closest("[data-prizeedit]"))) { prizeEdit = el.dataset.prizeedit === "1"; prizeDraft = null; render(true); return; }
  if ((el = ev.target.closest("[data-qpedit]"))) { setQpEdit(el.dataset.qpedit === "1"); render(true); return; }
  if ((el = ev.target.closest("[data-qpsave]"))) {   // 🎁 Nov 30: my Grade Level Quest prize pick (one save)
    const qb = el.closest(".prizeno, .qprize") || document, qL = qb.querySelector("#qpLink"), qN = qb.querySelector("#qpName");   // the form this button is in
    let link = String((qL || {}).value || "").trim().slice(0, 500), name = String((qN || {}).value || "").trim().slice(0, 40);
    if (link && !/^https:\/\//i.test(link)) link = "https://" + link.replace(/^https?:\/\//i, "");
    if (!link && !name) { if (qL) qL.focus(); return; }
    setQpEdit(false); await patch({ qPrizeReq: { g: Number(el.dataset.qpsave), link, name, at: new Date().toISOString() } }); return;
  }
  if ((el = ev.target.closest("[data-songedit]"))) { setSongEdit(el.dataset.songedit === "1"); render(true); return; }
  if ((el = ev.target.closest("[data-songsave]"))) {   // 🎵 Nov 30: one song request a week (one save)
    const song = String((document.getElementById("songName") || {}).value || "").trim().slice(0, 60), artist = String((document.getElementById("songArtist") || {}).value || "").trim().slice(0, 60);
    if (!song) { const i = document.getElementById("songName"); if (i) i.focus(); return; }
    const d = Number((document.getElementById("songCat") || {}).value) || 0; if (!d) { const c = document.getElementById("songCat"); if (c) { c.focus(); c.classList.add("need"); } return; }
    setSongEdit(false); await patch({ songReq: { wk: el.dataset.songsave, song, artist, d, at: new Date().toISOString() } }); return;
  }
  if ((el = ev.target.closest("[data-nxp]"))) {   // 🎁 Dec 7: next vault's prize
    const a = el.dataset.nxp, sv = students.find(x => x.id === me); if (!sv) return;
    if (a === "new") { nxpNew = true; prizeEdit = true; render(true); return; }
    if (a === "back") { nxpNew = false; prizeEdit = false; render(true); return; }
    if (a === "keep" && !PREVIEW) { nxpNew = false; await patch({ prizeKeep: prizeWeek(sv, cls) }); flash("\u2705 Same prize next week. Ms. Ariana will put it in your vault.", true); return; }
    return; }
  if ((el = ev.target.closest("[data-prizesave]"))) {   // 📬 Nov 13: send my vault prize pick (one save)
    if (PREVIEW) return;
    const box = el.closest(".prizepick") || document, L = box.querySelector("#prizeLink"), N = box.querySelector("#prizeName");   // the form this button is in
    let link = ((L && L.value) || "").trim().slice(0, 500), name = ((N && N.value) || "").trim().slice(0, 40);
    if (!link || !prizeLinkOk(link)) { flash("Paste the link to your prize first (copy it from the top of the store page)."); return; }
    if (!/^https?:\/\//i.test(link)) link = "https://" + link.replace(/^\/+/, "");
    if (!name) name = nameFromLink(link) || "My prize";
    prizeEdit = false; prizeDraft = null; nxpNew = false;
    await patch({ prizeReq: { wk: el.dataset.prizesave, link, name, at: new Date().toISOString() } });
    flash("\u{1F4EC} Sent! Ms. Ariana will put " + name + " in your vault.", true); return; }
  if ((el = ev.target.closest("[data-kdenter],[data-kdlater]"))) { const me0 = students.find(x => x.id === me); if (me0 && cls) kdPopMark(me0, cls);
    if (el.dataset.kdenter) { if (tab !== "kd") kdBack = tab; tab = "kd"; try { localStorage.setItem("ck-tab", tab); } catch (e) {} render(true); scrollTo({ top: 0 }); } else render(true); return; }
  if ((el = ev.target.closest("[data-tab]"))) { if (el.dataset.tab === "kd" && tab !== "kd") kdBack = tab; if (el.dataset.tab === "planet" && tab !== "planet") pjBack = tab; if (el.dataset.tab === "collect" && tab !== "collect") resetCollView(); tab = el.dataset.tab; try { localStorage.setItem("ck-tab", tab); } catch (e) {} render(true); scrollTo({ top: 0 }); return; }
  // Teacher preview can't save anything, so say so instead of doing nothing.
  if (PREVIEW && (ev.target.closest("[data-tr]") || ev.target.closest('[data-cc="decline"],[data-cc="accept"],[data-cc="challenge"],[data-cc="move"],[data-cc="leaveBattle"]'))) { flash("This is a teacher preview \u2014 battles and trades only work on the student\u2019s own page (or in your teacher console)."); return; }
  if ((el = ev.target.closest("[data-tr]"))) { const s = students.find(x => x.id === me); if (s && !PREVIEW) await onTradeClick(el, collectorCtx(s)).catch(e => showErr(e)); return; }
  if ((el = ev.target.closest("[data-kstart],[data-kend],[data-kstk]"))) {
    if (el.dataset.kstart != null) { kindUI.s = Number(el.dataset.kstart); kindUI.f = null; }
    if (el.dataset.kend != null) kindUI.f = Number(el.dataset.kend);
    if (el.dataset.kstk != null) kindUI.e = Number(el.dataset.kstk);
    render(true); return;
  }
  if ((el = ev.target.closest("[data-ksend]"))) {
    const s = students.find(x => x.id === me), date = azToday(), u = kindUI;
    if (!s || !u.to || u.s == null || u.f == null || u.e == null || (s.kind || {})[date] || PREVIEW) return;
    if (gotKindToday(students, date)[u.to]) { flash("That classmate already got a shout-out today \u2014 pick someone else!"); return; }
    const k = { to: u.to, s: u.s, f: u.f, e: u.e, at: new Date().toISOString() };
    await patch({ ["kind." + date]: k });
    s.kind = Object.assign({}, s.kind || {}, { [date]: k }); kindUI.to = ""; kindUI.s = kindUI.f = kindUI.e = null;
    flash("\u{1F48C} Shout-out sent! That was really kind.", true); return;
  }
  if ((el = ev.target.closest("[data-trick]"))) { playTrick(el.dataset.trick); return; }
  if ((el = ev.target.closest("[data-bondpet]"))) {
    const s = students.find(x => x.id === me), date = azToday(); if (!s || PREVIEW || ((s.bond || {}).last === date)) return;
    const before = bondLevel(s), bond = { n: ((s.bond || {}).n || 0) + 1, last: date };
    s.bond = bond;
    const after = bondLevel(s), u = after > before ? unlockAt(after) : null;
    if (u) flash("\u{1F49E} Friendship level " + after + "! " + "New trick: " + u.icon + " " + u.name + "!", true);
    else flash("\u{1F49E} " + (s.petName || companionOf(s).name) + " loved that!", true);
    burst(null, ["\u2764\uFE0F", "\u{1F496}", "\u{1F495}"]);
    await patch({ bond }, true); return;
  }
  if ((el = ev.target.closest("[data-kthanks]"))) {
    const s = students.find(x => x.id === me), k = el.dataset.kthanks; if (!s || (s.kindThanks || {})[k] || PREVIEW) return;
    s.kindThanks = Object.assign({}, s.kindThanks || {}, { [k]: true });
    await patch({ ["kindThanks." + k]: true });
    flash("\u{1F496} Heart sent!", true); return;
  }
  if ((el = ev.target.closest("[data-party]"))) {
    const s = students.find(x => x.id === me); if (!s) return;
    if (PREVIEW && !["music", "album", "ok"].includes(el.dataset.party)) return;
    await partyClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-paint]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await paintClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-rmap]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await mapClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-sp]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await spassClick(el, Object.assign(collectorCtx(s), { flash, plusDust })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-lg]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await limitlessClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-pud]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await puddleClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-mini]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await miniClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-kc]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await kitchenClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-sp]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await surpriseClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-hofview]"))) { hofClick(el); render(true); return; }
  if ((el = ev.target.closest("[data-hofok]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    const seen = [...new Set((s.hofSeen || []).concat(el.dataset.hofok.split(",")))];
    await patch({ hofSeen: seen }); return;
  }
  if ((el = ev.target.closest("[data-passclaim],[data-passok]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    await passClick(el, Object.assign(collectorCtx(s), { flash })).catch(e => flash("Something went wrong \u2014 " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-mq],[data-mqa],[data-mqpick],[data-mqmove],[data-mqdig],[data-mqegg]"))) {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    const c = Object.assign(collectorCtx(s), { golden: data => presentReward(Object.assign({}, s, data), rollPresent(true), data), openPrize: idx => openPrizeWheel(idx) });
    await morningClick(el, c).catch(e => flash("Something went wrong — " + (e.message || e)));
    return;
  }
  if ((el = ev.target.closest("[data-qfight],[data-qhold],[data-qpick],[data-qmove],[data-qact]"))) { const s = students.find(x => x.id === me); if (s && !PREVIEW) await questClick(el, collectorCtx(s)).catch(e => showErr(e)); return; }
  if ((el = ev.target.closest("[data-cc]"))) { const s = students.find(x => x.id === me); if (s) await collectorClick(el, collectorCtx(s)).catch(e => showErr(e)); return; }
  if ((el = ev.target.closest("[data-me]"))) { if (seat || cls.linksRequired) return; me = el.dataset.me; save(me); picking = null; draftName = ""; render(); scrollTo({ top: 0 }); return; }
  if ((el = ev.target.closest("[data-pick]"))) { picking = el.dataset.pick; render(); return; }
  if ((el = ev.target.closest("[data-buy]"))) { busy.confirmBuy = el.dataset.buy; render(); return; }
  if ((el = ev.target.closest("[data-buyok]"))) {
    const s = students.find(x => x.id === me), it = byId(SEASON.store, el.dataset.buyok);
    busy.confirmBuy = null;
    if (!it || candyLeft(s) < it.cost) { flash("Not enough " + SEASON.cur + " yet!"); return; }
    if (it.once && ownsItem(s, it.id)) { flash("You already have the " + it.name + "!"); return; }
    const data = { purchases: (s.purchases || []).concat([{ id: it.id, cost: it.cost, at: new Date().toISOString() }]), candySpent: candySpent(s) + it.cost };
    if (it.id === "witchhat") { data.witchHat = true; data.equipped = "witch"; }
    if (it.id === "pilgrimhat") { data.pilgrimHat = true; data.equipped = "pilgrim"; }
    if (it.id === "antlers") { data.antlersHat = true; data.equipped = "antlers"; }
    if (it.id === "earmuffs") { data.earmuffsHat = true; data.equipped = "earmuffs"; }
    if (it.id === "cupidcrown") { data.crownHat = true; data.equipped = "cupidcrown"; }
    if (it.id === "luckyhat") { data.luckyHat = true; data.equipped = "luckyhat"; }
    if (it.id === "bunnyears") { data.bunnyHat = true; data.equipped = "bunnyears"; }
    if (it.id === "brew" || it.id === "pie" || it.id === "cocoa" || it.id === "strawberry" || it.id === "charms" || it.id === "chocbunny") data.brews = (Number(s.brews) || 0) + 1;
    if (it.id === "attack" || it.id === "snowball") data.extraAttacks = (Number(s.extraAttacks) || 0) + 1;
    if (it.id === "spin") data.spins = (Number(s.spins) || 0) + 1;
    await patch(data);
    flash("You bought the " + it.name + "!", true);
    return;
  }
  if ((el = ev.target.closest("[data-roomview]"))) { roomView = el.dataset.roomview; roomBuy = null; render(); return; }
  if ((el = ev.target.closest("[data-roomset]"))) { roomSetPick = el.dataset.roomset; roomBuy = null; render(); return; }
  if ((el = ev.target.closest("[data-petspot]"))) { if (PREVIEW) return; const s = students.find(x => x.id === me), k = el.dataset.petspot;
    if (!s || !PET_SPOT_KEYS.includes(k) || petSpotOf(s, roomAt) === k || !hasRoom(s, roomAt)) return;
    return patch({ petSpot: Object.assign({}, s.petSpot || {}, { [roomAt]: k }) }); }
  if ((el = ev.target.closest("[data-roomat]"))) { roomAt = el.dataset.roomat; roomBuy = null; render(); return; }
  if ((el = ev.target.closest("[data-roomslot]"))) { roomSlot = el.dataset.roomslot; render(); return; }
  if ((el = ev.target.closest("[data-place]"))) { if (PREVIEW) return; const s = students.find(x => x.id === me), fit = Object.assign({}, fitIn(s, roomAt)); const id = el.dataset.place || null;
    if (roomAt !== "bedroom" && !hasRoom(s, roomAt)) return;
    if (id && slotKind(roomSlot) === "shelf") { const other = roomSlot === "shelf_upper" ? "shelf_lower" : "shelf_upper"; if (fit[other] === id) fit[other] = null; }
    fit[roomSlot] = id;
    if (roomAt === "bedroom") return patch({ roomFit: fit });
    return patch({ roomFits: Object.assign({}, s.roomFits || {}, { [roomAt]: fit }) }); }
  if ((el = ev.target.closest("[data-roombuyok]"))) { if (!PREVIEW) await roomPurchase(el.dataset.roombuyok, Number(el.dataset.cost)); return; }
  if ((el = ev.target.closest("[data-roombuy]"))) { roomBuy = el.dataset.roombuy || null; render(); return; }
  if ((el = ev.target.closest("[data-weekdoor]"))) { if (!PREVIEW) await openWeekDoor(el.dataset.weekdoor && el.dataset.weekdoor !== "1" ? el.dataset.weekdoor : null); return; }
  if ((el = ev.target.closest("[data-xrok]"))) { if (!PREVIEW) return patch({ xpRemovedSeen: el.dataset.xrok }); return; }
  if ((el = ev.target.closest("[data-vault]"))) { if (!PREVIEW) await openVault(el.dataset.vault); return; }
  if ((el = ev.target.closest("[data-claim]"))) { if (!PREVIEW) await claimDoor(Number(el.dataset.claim)); return; }
  if ((el = ev.target.closest("[data-open]"))) { if (!PREVIEW) { const [d, k] = el.dataset.open.split(":"); await openPresent(d, k); } return; }
  if ((el = ev.target.closest("[data-outfit]"))) { const s = students.find(x => x.id === me); if (!s || PREVIEW) return; const id = el.dataset.outfit, on = s.outfitOn === id ? "" : id; return patch(Object.assign({ outfitOn: on }, on && vipToday(s) && !s.vipDay.off ? { vipDay: Object.assign({}, s.vipDay, { off: true }) } : {})); }
  if ((el = ev.target.closest("[data-viphat]"))) { const s = students.find(x => x.id === me); if (!s || PREVIEW || !vipToday(s)) return; return patch({ vipDay: Object.assign({}, s.vipDay, { off: !s.vipDay.off }) }); }
  if ((el = ev.target.closest("[data-side]"))) return patch({ sidekick: el.dataset.side });
  if ((el = ev.target.closest("[data-equip]"))) {
    const s = students.find(x => x.id === me), worn = wornItem(s, simulate(s, cls));
    const eq = worn && worn.id === el.dataset.equip ? "" : el.dataset.equip;   // wearing a hat takes the VIP party hat off (Oct 28)
    // 🎩 Nov 16 fix: a head outfit (like the Mushroom Cap) used to stay on top of a newly picked hat (like the Crown).
    // Picking a hat now takes the head outfit off, so what they picked last is what shows. Shades and snacks keep it.
    const keep = !eq || eq === "shades" || eq === "snack" || /snack/.test(eq), of = s.outfitOn && OUTFITS.find(o => o.id === s.outfitOn);
    const offOutfit = !keep && of && !of.neck && !of.back ? { outfitOn: "" } : {};
    return patch(Object.assign({ equipped: eq }, offOutfit, eq && vipToday(s) && !s.vipDay.off ? { vipDay: Object.assign({}, s.vipDay, { off: true }) } : {}));
  }
  if (!(el = ev.target.closest("[data-act]"))) return;
  const act = el.dataset.act;
  if (act === "potName") { potNaming(soloCfg(cls).field); render(true); const i = document.getElementById("potNameIn"); if (i) { i.focus(); i.select(); } return; }
  if (act === "potNameCancel") { potNaming(""); return render(true); }
  if (act === "tbAsk") { if (PREVIEW) return; await patch({ tbAsk: new Date().toISOString() }); flash("\u{1F34E} You asked Ms. Ariana for a battle! She\u2019ll start it when she\u2019s ready.", true); return render(true); }
  if (act === "tbCancel") { if (PREVIEW) return; await patch({ tbAsk: "" }); return render(true); }
  if (act === "potNameSave") {
    const s = students.find(x => x.id === me); if (!s || PREVIEW) return;
    const i = document.getElementById("potNameIn"); potNaming("");
    await patch(potNameData(s, cls, i ? i.value : ""));
    return flash(soloCfg(cls).icon + " Saved your " + soloCfg(cls).where + "\u2019s name!", true);
  }
  if (act === "soloBrew") {
    const s = students.find(x => x.id === me); if (!s || PREVIEW || busy.brewing) return;
    const r = brewOne(s, cls); if (!r) return;
    busy.brewing = true;
    try { await updateDoc(studentRef(me), r.data); Object.assign(s, r.data); }
    catch (e) { busy.brewing = false; flash("That didn\u2019t save \u2014 ask Ms. Ariana. (" + (e.code || e.message) + ")"); return; }
    busy.brewing = false;
    flash(r.cfg.icon + " " + r.cfg.One + " #" + r.n + " " + r.cfg.done + "! +" + (r.cfg.per && r.n <= r.cfg.per.n ? r.cfg.per.cur + " " + r.cfg.cur + ", +" + r.cfg.per.xp + " Sparks and an egg" : "20 " + r.cfg.cur) + (r.fx ? " and a " + r.fx.icon + " " + r.fx.name + " glow!" : "!") + r.won.map(m => " \u{1F389} " + m.n + " " + r.cfg.many + ": " + m.icon + " " + m.label + "!").join(""), true);
    render(true); return;
  }
  if (act === "spin") {
    const s = students.find(x => x.id === me);
    if (wheelBusy || !(Number(s.spins) > 0)) return;
    const S = SEASON, SL = slicesNow(), i = pickSlice(SL), slice = SL[i];
    const entry = { id: slice.id, at: new Date().toISOString() };
    if (S.key !== "haunt") entry.s = S.key;   // keeps Gobble-Palooza / Jingle Jam spins apart from Haunt-O-Ween badges
    const data = { spinLog: (s.spinLog || []).concat([entry]), spins: (Number(s.spins) || 0) - (slice.id === "reroll" ? 0 : 1) };
    let msg = slice.icon + " " + slice.label;
    if (slice.id === "candy75") { data.candyBonus = (Number(s.candyBonus) || 0) + 75; msg += "!<small>Treat! +75 " + S.cur + " in your " + S.basket + ".</small>"; }
    if (slice.id === "steal" && gsOn(cls)) {   // 🎄 Dec 1: during the Showdown, Steal Back grabs presents from their OWN Grinch-a-Duck's sack (always works)
      const amt = 25 + Math.floor(Math.random() * 26), g = Object.assign({}, gsOf(s, cls));
      g.id = cls.gshow.id; g.pr = (Number(g.pr) || 0) + amt; data.gs = g; entry.amt = amt;
      data.candyBonus = (Number(s.candyBonus) || 0) + amt;
      msg += "<small>You snuck " + amt + " presents out of your Grinch-a-Duck\u2019s sack! They\u2019re yours, AND they count for the class.</small>";
    }
    else if (slice.id === "steal") {
      const avail = S.key === "frost" ? 50 : bucketState(cls, students).left, amt = Math.min(avail, 25 + Math.floor(Math.random() * 26));
      entry.amt = amt; data.stolen = (Number(s.stolen) || 0) + amt;
      const bk = S.key === "frost" ? "the snowdrifts" : S.key === "jingle" ? "the Grinch\u2019s Sack" : "Ms. Ariana\u2019s " + (S.key === "gobble" ? "cornucopia" : S.key === "heart" ? "candy jar" : S.key === "lucky" ? "Pot of Gold" : S.key === "spring" ? "Egg Basket" : "bucket");
      msg += "<small>" + (amt ? (S.key === "frost" ? "You scooped up " : S.key === "jingle" ? "You stole back " : "You snuck ") + amt + " " + S.cur + " out of " + bk + "!" : bk.charAt(0).toUpperCase() + bk.slice(1) + " is empty \u2014 nothing to steal!") + "</small>";
    }
    if (slice.id === "nothing") msg += "<small>" + slice.note + "</small>";
    if (slice.id === "dust50") { plusDust(s, WHEEL_DUST, data); msg += "!<small>Treat! +" + WHEEL_DUST + " \u2B50 Planet JP Stardust.</small>"; }
    if (slice.id === "reroll") msg += "<small>Your spin comes back \u2014 spin again!</small>";
    if (slice.id === "prize") {
      entry.prize = pickSlice(prizeSlices());   // decided now (rare prizes 5%), shown on the Prize Wheel
      entry.prizeName = S.prizes[entry.prize].name;
      const pxp = Number(S.prizes[entry.prize].xp) || 0;   // XP prizes go straight into their collector XP
      if (pxp) { entry.xp = pxp; data.xpPrize = (Number(s.xpPrize) || 0) + pxp; }
      msg += "<small>\u2728 RARE! Spinning the Prize Wheel\u2026</small>";
    }
    if (slice.id === "attack" && soloOn(cls)) { const fi = freeIngredient(s, cls); Object.assign(data, fi.data); msg += "!<small>\u2728 RARE! +1 " + fi.g.icon + " " + fi.g.name + " for your " + soloCfg(cls).where + ".</small>"; }
    else if (slice.id === "attack" && gsOn(cls)) {   // 🎄 Dec 1: during the Showdown a Free Attack = 1 extra round against their own Grinch-a-Duck
      const g = Object.assign({}, gsOf(s, cls)); g.id = cls.gshow.id; g.bonus = (Number(g.bonus) || 0) + 1; data.gs = g;
      msg += "<small>\u2728 RARE! +1 \u26A1 round against your Grinch-a-Duck!</small>";
    }
    else if (slice.id === "attack") {
      const b = bossState(cls, students);
      if (b.defeated) msg += "<small>The " + S.boss + " is already defeated!</small>";
      else {
        const dmg = baseDamage(cls) + (s[S.hatFlag] ? HAT_BONUS : 0);
        data.attackTotal = (Number(s.attackTotal) || 0) + 1; data.dmgTotal = dmgOf(s, cls) + dmg;
        if (S.key === "gobble") data.turkeyAtk = (Number(s.turkeyAtk) || 0) + 1;
        if (S.key === "jingle") data.grinchAtk = (Number(s.grinchAtk) || 0) + 1;
        if (S.key === "frost") data.yetiAtk = (Number(s.yetiAtk) || 0) + 1;
        if (S.key === "heart") data.heartAtk = (Number(s.heartAtk) || 0) + 1;
        if (S.key === "lucky") data.luckyAtk = (Number(s.luckyAtk) || 0) + 1;
        if (S.key === "spring") { data.springAtk = (Number(s.springAtk) || 0) + 1; crackCheck(s, data, b); }
        { const B2 = BOSS2[S.key]; if (B2 && cls[B2.defeat] && !cls[B2.flag]) data[B2.atk] = (Number(s[B2.atk]) || 0) + 1; }   // attacks on the 2nd boss
        msg += "<small>\u2728 RARE! A free attack hits the " + S.boss + " for " + dmg + "!</small>";
      }
    }
    wheelBusy = true; wheelResult = msg;
    wheelRot = spinTo(i, SL.length, wheelRot);
    const spinEl = document.querySelector(".wheelspin");
    if (spinEl) spinEl.style.transform = "translate(-50%,-50%) rotate(" + wheelRot + "deg)";
    const btn = document.querySelector('[data-act="spin"]'); if (btn) { btn.disabled = true; btn.textContent = "Spinning\u2026"; }
    const saving = updateDoc(studentRef(me), data).catch(e => { wheelResult = "That spin didn\u2019t save \u2014 ask Ms. Ariana. (" + (e.code || e.message) + ")"; });
    setTimeout(async () => {
      await saving; Object.assign(s, data); wheelBusy = false;
      if (slice.id === "prize") openPrizeWheel(entry.prize); else render();
    }, 5100);
    return;
  }
  if (act === "closePrize") { prizeWheel = null; render(); return; }
  if (act === "closePresent") { present = null; render(); return; }
  if (act === "unwrapAll") { await unwrapAll(); return; }
  if (act === "bulkClose") { bulk = null; render(); return; }
  if (act === "secretOpen") { secretOpen(); render(true); return; }
  if (act === "secretSeen") { const sv = students.find(x => x.id === me); if (!sv || PREVIEW || !sv.secretWin) return;
    const d = { secretSeen: sv.secretWin.date }; if (sv.secretSeen !== sv.secretWin.date) plusDust(sv, SECRET_DUST, d);   // ⭐ Nov 9: a Secret Student win also gives +25 Stardust
    return patch(d); }
  if (act === "ckClaim") { const sv = students.find(x => x.id === me); if (!sv || PREVIEW) return;   // ⭐ Nov 9: +10 Stardust for finishing the checklist (once a day)
    const pl = (pjFresh(sv) || {}).planet || {}; if (pl.ckd === azToday() || todoCount(sv, cls, students, battles)) return;
    const d = {}; plusDust(sv, CHECK_DUST, d); d.planet.ckd = azToday(); flash("\u2B50 +" + CHECK_DUST + " Stardust for finishing your checklist!", true); return patch(d); }
  if (act === "wheelSeen") { const sw = students.find(x => x.id === me); if (sw && !PREVIEW) await wheelSeen(sw).catch(e => console.error(e)); render(); return; }
  if (act === "vaultSpin") { const idx = vaultFx && vaultFx.prize; vaultFx = null; if (idx != null) openPrizeWheel(idx); else render(); return; }
  if (act === "vaultClose") { vaultFx = null; render(); return; }
  if (act === "vaultTeach") {
    const s = students.find(x => x.id === me), f = (document.getElementById("vaultPick") || {}).value;
    if (!s || !f || !vaultLessonsLeft(s) || !(s.coll || {})[f] || (s.vaultMoves || []).includes(f)) return;
    await patch({ vaultMoves: (s.vaultMoves || []).concat([f]) }); flash("\u{1F48E} " + (formOf(f, ((s.coll || {})[f] || {}).lvl || 1) || {}).name + " learned Vault Breaker!", true); return;
  }
  if (act === "presentSpin") { const idx = present && present.prize; present = null; if (idx != null) openPrizeWheel(idx); return; }
  if (act === "teachAsk") { busy.teach = el.dataset.k; render(); return; }
  if (act === "teachCancel") { busy.teach = null; render(); return; }
  if (act === "teachMove") {
    const s = students.find(x => x.id === me), B = BOSS2_LIST.find(x => x.key === el.dataset.k); busy.teach = null;
    const cc = s && companionOf(s);
    if (!s || !B || !s[B.stu] || s[B.move] || !cc || !cc.creature) { render(); return; }
    await patch({ [B.move]: cc.fam }); flash(MOVES[B.mv].icon + " " + esc(companionOf(s).name) + " learned " + MOVES[B.mv].name + "!", true); return;
  }
  if (act === "cancelBuy") { busy.confirmBuy = null; render(); return; }
  if (act === "attack") {
    const s = students.find(x => x.id === me);
    const nx = nextAttack(s, cls);
    if (!nx.count || bossState(cls, students).defeated) return;
    const data = { attackTotal: (Number(s.attackTotal) || 0) + 1, dmgTotal: dmgOf(s, cls) + nx.damage };
    if (isGobble(cls)) data.turkeyAtk = (Number(s.turkeyAtk) || 0) + 1;   // Turducken attacks, counted apart from Ghost-olotl ones
    if (isJingle(cls)) data.grinchAtk = (Number(s.grinchAtk) || 0) + 1;   // Grinch-a-Duck attacks
    if (isFrost(cls)) data.yetiAtk = (Number(s.yetiAtk) || 0) + 1;   // snowballs at the Abominable Snowlotl
    if (isHeart(cls)) data.heartAtk = (Number(s.heartAtk) || 0) + 1;   // Heartbreaker-otl attacks
    if (isLucky(cls)) data.luckyAtk = (Number(s.luckyAtk) || 0) + 1;   // Lepre-quack attacks
    if (isSpring(cls)) { data.springAtk = (Number(s.springAtk) || 0) + 1; crackCheck(s, data, bossState(cls, students)); }   // 🥚 Hoppalotl attacks (and who cracks the Egg Shield)
    { const B2 = boss2Of(cls); if (B2 && cls[B2.defeat] && !cls[B2.flag]) data[B2.atk] = (Number(s[B2.atk]) || 0) + 1; }   // attacks on the 2nd boss
    if (nx.day !== null) { const attacks = arr5(s.attacks, false); attacks[nx.day] = true; data.attacks = attacks; }
    else data.extraAttacks = (Number(s.extraAttacks) || 0) - 1;
    if (nx.brew) data.brews = (Number(s.brews) || 0) - 1;
    attackFx = nx.damage; clearTimeout(fxTimer); fxTimer = setTimeout(() => { attackFx = null; render(); }, 1500);
    const why = attackRefusal(s, data, cls), bad = saveProblems(s, cls).problems;
    Object.assign(s, data); render(true);
    try { await updateDoc(studentRef(me), data); }
    catch (e) { flash("That attack didn\u2019t save \u2014 show Ms. Ariana this message. (" + (e.code || e.message) + (why.length ? " \u00b7 " + why.join("; ") : "") + (bad.length ? " \u00b7 save data: " + bad.join("; ") : "") + ")"); }
    return;
  }
  if (act === "gsignout") { if (PREVIEW) return; try { localStorage.removeItem("ck-seat"); localStorage.removeItem("ck-student"); } catch (e) {} try { await gSignOut(auth); } catch (e) {} location.reload(); return; }
  if (act === "gsignin") {
    if (gBusy || PREVIEW) return; gBusy = true; seatErr = ""; render();
    try { await googleStudentSignIn(); try { localStorage.removeItem("ck-student"); localStorage.removeItem("ck-seat"); } catch (e) {} location.reload(); return; }
    catch (e) { gBusy = false;
      seatErr = e.code === "wrong-domain" ? "Please use your @" + SCHOOL_DOMAIN + " school account." : e.code === "not-on-roster" ? "Ms. Ariana hasn\u2019t added " + (e.email || "your email") + " yet. Ask her to add it, then try again."
        : e.code === "other-class" ? "Your account belongs to a different class." : e.code === "auth/popup-closed-by-user" || e.code === "auth/cancelled-popup-request" ? "" : e.code === "auth/popup-blocked" ? "Your browser blocked the sign-in window. Allow pop-ups for this page and try again."
        : "Sign-in didn\u2019t work (" + (e.code || e.message) + "). Try again or use your personal link.";
      render(); }
    return;
  }
  if (act === "notMe") { if (seat) return; me = null; save(null); history.replaceState(null, "", location.pathname); render(); return; }
  if (act === "choose") {
    const s0 = students.find(x => x.id === me); if (!s0 || PREVIEW) return;
    const have = hasStarter(s0), f = have ? null : CR_STARTERS.includes(picking) ? picking : null; if (!have && !f) return;
    const pc = f ? starterPic(f) : companionOf(s0), nm = (document.getElementById("petName").value || "").trim().slice(0, 22) || (pc && pc.name) || "Buddy";
    if (f) { try { await ck("starter", { fam: f }); } catch (e) { flash("Couldn\u2019t pick your starter \u2014 " + (e.message || e)); return; } }
    picking = null; draftName = "";
    return patch(Object.assign({ companionId: ROSTER[0].id, petName: nm }, s0.joined ? {} : { joined: azToday() }));
  }
  if (act === "rename") {
    const nm = document.getElementById("rename").value.trim().slice(0, 22);
    if (!nm) { flash("Give your companion a name first."); return; }
    await patch({ petName: nm }); flash("Saved!", true);
  }
});
document.addEventListener("keydown", ev => {
  if (ev.key !== "Enter") return;
  if (ev.target.id === "petName") document.querySelector('[data-act="choose"]').click();
  if (ev.target.id === "rename") document.querySelector('[data-act="rename"]').click();
  if (ev.target.id === "potNameIn") { const b = document.querySelector('[data-act="potNameSave"]'); if (b) b.click(); }
  if (ev.target.id === "nickIn") { const b = document.querySelector('[data-cc="nickSave"]'); if (b) b.click(); }
});
render();

// Campfire Kitchen catch game: slide (mouse or finger) or arrow keys move the pan
["pointermove", "touchmove"].forEach(t => document.addEventListener(t, ev => kitchenPointer(ev), { passive: true }));
document.addEventListener("keydown", ev => { if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") { const b = document.querySelector('[data-kc="' + (ev.key === "ArrowLeft" ? "left" : "right") + '"]'); if (b) { ev.preventDefault(); b.click(); } } });

partyTicker(() => cls, render);

/* 📜 Dec 15 (Ms. Ariana): any plain white/cream card on the student pages (a weekly incentive, the Campfire Kitchen, the Class Colony …)
   gets the same parchment sheet as the Checklist cards. Cards with their own picture or frame keep theirs; pop-ups are skipped. */
const LIGHT_BG = /rgba?\((\d+), ?(\d+), ?(\d+)/;
function paperCards() {
  if (!document.body.classList.contains("ck")) return;
  document.querySelectorAll("#app .card:not(.ckpaper):not(.nopaper)").forEach(c => {
    for (let a = c.parentElement; a && a.id !== "app"; a = a.parentElement) if (getComputedStyle(a).position === "fixed") return;   // inside a pop-up
    const s = getComputedStyle(c), b = getComputedStyle(c, "::before"), bi = s.backgroundImage || "none";
    if ((b.borderImageSource && b.borderImageSource !== "none") || (b.backgroundImage && b.backgroundImage !== "none") || /url\(/.test(bi)) return;
    if (s.borderImageSource && s.borderImageSource !== "none") return;
    const m = (bi !== "none" ? bi : s.backgroundColor).match(LIGHT_BG);
    if (!m || +m[1] < 225 || +m[2] < 215 || +m[3] < 200) return;   // only the light, plain ones
    if (bi === "none" && /rgba\([^)]*, 0\)/.test(s.backgroundColor)) return;   // see-through cards
    c.classList.add("ckpaper");
  });
}
