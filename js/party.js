/* ---------- 🎉 Party Time ----------
   🎈 60 XP Party: Ms. Ariana taps Start; it ends by itself after 10 minutes (cls.party60 = { id, end }).
      Everyone at 60+ XP today gets an invitation and walks onto a live dance floor with everyone else's companion
      (each wearing a random paper party hat, only at the party). Students under 60 can peek through the window and
      come in as soon as a paste puts them at 60.
      Dance buttons (everyone sees the moves) + one Balloon Drop each: balloons fall for 20 seconds, tap them and your
      companion jumps up to pop them (white = 1 point, gold = 3, rainbow = 5).
      Party favor when it ends: 0–4 points = +10 Comfort Points, 5–9 = Lucky Egg charm or +20 Comfort Points, 10+ = an egg.
   🎊 120 XP VIP Party: Ms. Ariana turns it on and it stays open until she turns it off (cls.party120 = { id, on, hp }), so students who reach 120 later can still come in.
      Gold VIP ticket, red carpet entrance, VIP lounge, crowns, an extra 🕺 Moonwalk.
      Piñata: one class health bar, unlimited hits; when it breaks candy rains and everyone who hit it gets a little of
      the event currency (Comfort Points when no event is on). Spotlight Solo (15 seconds each, one at a time, others cheer).
      Group photo goes into each student's Party Album.
      VIP favor when it ends: a Mystery Box (egg 40%, 2 eggs 25%, Sparkle Charm 20%, Rare egg 15%) + a random VIP card
      background for today + the paper hat worn for the rest of the day (vipDay, see game.js).
   Saved on the student:
      pty60 / pty120 = { id, in, hat, mv, mn, pops, drop, solo, ch: { k, n }, hits }   (live party state; others read it)
      partyGot = { partyId: true, partyId + "-p": true }   partyAlbum = [ { id, d, who: [{ id, n, p }] } ]   vipDay
   Party music is made in the browser (no sound files); it only starts when someone taps 🎵. */
import { esc, goalXP, companionOf, petHTML, wornItem, simulate, eventMode, seasonOf, hatHTML, randomHat, onPet, vipToday, partyHat, partyCrown, headFree } from "./game.js?v=20261218d";
import { azToday } from "./collect.js?v=20261218d";
import { heldWeapon } from "./quest.js?v=20261214x";
import { tricksFor } from "./bond.js?v=20261218d";
import { CREATURES } from "./creatures.js?v=20261218d";
import { SPECIALS } from "./cafe-data.js?v=20261214x";

export const PARTY_MIN = 10, PARTY_XP = 60;
const DROP_MS = 20000, SOLO_MS = 15000, A = "assets/party/";
const today = () => azToday();
const xpAt = (st, d) => { const h = ((st && st.xpHist) || {})[d] || {}; return Math.max(Number(h.d) || 0, Number(h.l) || 0, Number(h.mo) || 0); };
const xpOn = st => xpAt(st, today());
const lh = st => !!((((st && st.xpHist) || {})[today()] || {}).lh);
// The days before today that also count for the VIP Party (Oct 27): back to the last school day (Mon–Fri), so on a Monday
// that's Friday, Saturday and Sunday; any other day it's just yesterday.
const shift = (iso, n) => { const [y, m, d] = iso.split("-").map(Number), x = new Date(y, m - 1, d + n); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
const wday = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).getDay(); };
const DAYW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const prevLabel = () => { const p = prevDays(); return p.length === 1 ? "yesterday" : "on " + DAYW[wday(p[p.length - 1])] + " or the weekend"; };
export function prevDays() { const out = []; let d = today(); for (let i = 0; i < 7; i++) { d = shift(d, -1); out.push(d); const w = wday(d); if (w >= 1 && w <= 5) break; } return out; }
// A VIP through an earlier day: the best XP on one of those days reached the goal (or Lunch Hero that day)
export const prevVIP = (st, cls) => prevDays().some(d => xpAt(st, d) >= goalXP(cls) || !!((((st && st.xpHist) || {})[d] || {}).lh));
export const isGuest = st => lh(st) || xpOn(st) >= PARTY_XP;
export const isVIP = (st, cls) => lh(st) || xpOn(st) >= goalXP(cls) || prevVIP(st, cls);
export const p60On = cls => !!(cls && cls.party60 && Date.now() < Number(cls.party60.end));
// Nov 17 (Ms. Ariana): the VIP Party also ends by itself after 10 minutes (end), or when she taps Turn off (on: false)
export const p120On = cls => { const P0 = cls && cls.party120; if (!P0) return false; if (P0.on === false) return false; if (P0.end && Date.now() >= Number(P0.end)) return false; return P0.on != null ? !!P0.on : !!P0.end; };
// The countdown text: the 60 XP Party shows time left, the VIP Party is open until Ms. Ariana closes it
const timeTxt = (k, cls) => (k === "120" ? "open" : mmss(leftS(k, cls)) + " left");
const P = (k, cls) => (cls && (k === "60" ? cls.party60 : cls.party120)) || null;
const isOn = (k, cls) => (k === "60" ? p60On(cls) : p120On(cls));
const F = k => "pty" + k;
const mine = (st, k, cls) => { const p = P(k, cls), x = st && st[F(k)]; return p && x && x.id === p.id ? x : null; };
const kids = students => (students || []).filter(s => s && s.companionId && !s.isTeacher);
const guestsOf = (students, k, cls) => kids(students).filter(s => { const x = mine(s, k, cls); return x && x.in; });
const got = (st, key) => !!(((st && st.partyGot) || {})[key]);
const leftS = (k, cls) => { const p = P(k, cls); return p ? Math.max(0, Math.ceil((Number(p.end) - Date.now()) / 1000)) : 0; };
const mmss = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
const canEnter = (st, k, cls) => (k === "60" ? isGuest(st) : isVIP(st, cls));
const petName = s => s.petName || (companionOf(s) || {}).name || "";

/* ---------- moves ---------- */
const MOVES = [["wave", "\u{1F44B}", "Wave"], ["spin", "\u{1F300}", "Spin"], ["jump", "\u{1F998}", "Jump"], ["wiggle", "\u{1F483}", "Wiggle"], ["clap", "\u{1F44F}", "Clap"], ["waddle", "\u{1F986}", "Waddle"]];
const FLIP = ["flip", "\u{1F938}", "Flip"], MOON = ["moon", "\u{1F57A}", "Moonwalk"];
const movesFor = (st, k) => MOVES.concat(tricksFor(st).some(t => t.id === "flip") ? [FLIP] : []).concat(k === "120" ? [MOON] : []);

/* ---------- favors ---------- */
const addN = (s, d, f, n) => { d[f] = (d[f] != null ? d[f] : Number(s[f]) || 0) + n; };
const addBoost = (s, d, f) => { const e = Object.assign({}, d.eggBoost || s.eggBoost || {}); e[f] = (Number(e[f]) || 0) + 1; d.eggBoost = e; };
function favor60(pts) {
  if (pts >= 10) return { img: "\u{1F95A}", text: "an egg!", apply: (s, d) => addN(s, d, "doorEggs", 1) };
  if (pts >= 5) return Math.random() < 0.5 ? { img: "\u{1F340}", text: "a Lucky Egg charm (your next egg is at least Uncommon)", apply: (s, d) => addBoost(s, d, "lucky") }
    : { img: "⭐", text: "+20 Comfort Points", apply: (s, d) => addN(s, d, "cpBonus", 20) };
  return { img: "⭐", text: "+10 Comfort Points", apply: (s, d) => addN(s, d, "cpBonus", 10) };
}
const BOX = [
  [40, "\u{1F95A}", "an egg!", (s, d) => addN(s, d, "doorEggs", 1)],
  [25, "\u{1F95A}\u{1F95A}", "2 eggs!", (s, d) => addN(s, d, "doorEggs", 2)],
  [20, "✨", "a Sparkle Charm (your next egg has a 5% Sparkle chance)", (s, d) => addBoost(s, d, "sparkle")],
  [15, "\u{1F48E}", "a Rare egg! (it hatches at least a Rare)", (s, d) => { addN(s, d, "doorEggs", 1); addBoost(s, d, "rare"); }]
];
const roll = list => { let r = Math.random() * list.reduce((n, x) => n + x[0], 0); for (const x of list) { if ((r -= x[0]) < 0) return x; } return list[0]; };
const pinataPrize = cls => (eventMode(cls) ? { n: 30, text: "+30 " + seasonOf(cls).cur + " " + seasonOf(cls).coin, f: "candyBonus" } : { n: 15, text: "+15 Comfort Points ⭐", f: "cpBonus" });
// A favor waiting to be opened (the party is over and this student was in it)
function pendingFavor(st, cls) {
  for (const k of ["120", "60"]) { const p = P(k, cls), x = mine(st, k, cls); if (p && x && x.in && (!isOn(k, cls) || (k === "120" && x.left)) && !got(st, p.id)) return k; }
  return null;
}

/* ---------- student card (My Companion) ---------- */
export function partyCards(st, cls) {
  let h = "";
  ["120"].forEach(k => {
    if (!isOn(k, cls)) return;
    const ok = canEnter(st, k, cls), x = mine(st, k, cls), goal = k === "60" ? PARTY_XP : goalXP(cls), vip = k === "120";
    if (vip && x && (x.left || got(st, P(k, cls).id))) { h += '<div class="card pcard p120"><img class="pcardimg" src="' + A + 'mystery-box-open.webp" alt=""><div class="ptxt"><h3>\u{1F451} VIP Party</h3><p>✅ You partied in the VIP Lounge and got your prize! See you at the next one.</p></div></div>'; return; }
    h += '<div class="card pcard p' + k + '"><img class="pcardimg" src="' + A + (vip ? "vip-ticket.webp" : "invitation.webp") + '" alt=""><div class="ptxt"><h3>' +
      (vip ? "\u{1F38A} VIP Party!" : "\u{1F388} 60 XP Party!") + ' <span class="pcount" data-pcount="' + k + '">' + timeTxt(k, cls) + "</span></h3>" +
      (ok ? "<p>" + (vip ? "\u{1F451} You hit " + goal + " XP" + (!(lh(st) || xpOn(st) >= goal) ? " " + prevLabel() : "") + " — you’re a VIP! Walk the red carpet into the VIP Lounge." : "\u{1F48C} You’re invited! Everyone’s companions are on the dance floor.") + "</p>" +
          '<button class="btn gold" data-party="open' + k + '">' + (x && x.in ? "\u{1F483} Back to the party" : vip ? "\u{1F39F}️ Use my VIP ticket" : "\u{1F389} Go to the party") + "</button>"
        : "<p>Hit <b>" + goal + " XP</b> to get in! You have <b>" + xpOn(st) + "</b> so far (it counts at Ms. Ariana’s next XP check)." + (vip ? " " + goal + " XP " + prevLabel() + " gets you in too." : "") + "</p>" +
          '<button class="btn ghost" data-party="open' + k + '">\u{1F440} Peek through the window</button>') +
      "</div></div>";
  });
  const al = (st.partyAlbum || []).length;
  // 📖 Nov 19: the album has its own tab on My Companion now (albumPage)
  return h;
}

/* ---------- overlays on the normal page: favors + album ---------- */
let G = null;          // { kind: "favor60"|"box", phase, prize, saved } or { kind: "album" }
let ROOM = null;       // { k, watch, teacher }
let lastFav = false;
export const partyBusy = () => !!ROOM || !!G || lastFav;
export function partyOverlay(st, cls) {
  lastFav = false;
  if (G && G.kind === "album") return albumHTML(st);
  if (!st || !cls || ROOM) return "";
  const k = pendingFavor(st, cls);
  if (!k && !(G && G.saved)) return "";
  lastFav = true;
  const x = (k && mine(st, k, cls)) || {};
  if (!G || (G.k && k && G.k !== k && !G.saved)) G = { kind: k === "120" ? "box" : "favor60", k, phase: "closed" };
  let h = '<div class="qbover pover' + (G.kind === "box" ? " pv" : "") + '"><div class="qbpanel pgame">';
  if (G.kind === "favor60") {
    h += "<h3>\u{1F388} The party’s over — here’s your party favor!</h3><p>You got <b>" + (Number(x.pops) || G.pts || 0) + "</b> balloon point" + ((Number(x.pops) || G.pts) === 1 ? "" : "s") + ".</p>";
    h += G.phase === "closed" ? '<button class="pfavor" data-party="favor"><img src="' + A + 'favor-bag.webp" alt="Party favor bag"></button><p class="small">Tap the bag to open it!</p>'
      : '<img class="pfavor open" src="' + A + 'favor-bag.webp" alt=""><div class="pprizebig"><span>' + G.prize.img + "</span> You got " + esc(G.prize.text) + "</div>" +
        (G.saved ? '<button class="btn big" data-party="ok">Yay! \u{1F389}</button>' : '<p class="muted">Saving…</p>');
  } else {
    h += "<h3>\u{1F451} VIP favor!</h3>";
    h += G.phase === "closed" ? '<button class="pfavor shake" data-party="favor"><img src="' + A + 'mystery-box.webp" alt="Mystery Box"></button><p class="small">Tap the Mystery Box to open it!</p>'
      : '<img class="pfavor open" src="' + A + 'mystery-box-open.webp" alt=""><div class="pprizebig"><span>' + G.prize[1] + "</span> You got " + esc(G.prize[2]) + "</div>" +
        (G.extra && G.extra.length ? '<div class="pextra">' + G.extra.map(q => "<span>" + q[0] + " +" + q[2] + " Comfort Points for " + esc(q[1]) + "</span>").join("") + "</div>" : "") +
        '<p>\u{1F3A8} Plus a <b>VIP card background</b> for today and your <b>party hat</b> to wear for the rest of the day!</p>' +
        (G.saved ? '<button class="btn big" data-party="ok">\u{1F451} Yay!</button>' : '<p class="muted">Saving…</p>');
  }
  return h + "</div></div>";
}
// 📖 the Party Album as a page (its own tab): photos on a parchment gallery wall
export const albumCount = st => 0;   // 📖 Dec 16 (Ms. Ariana): the group photo + Party Album are gone
export function albumPage(st, students) {
  const list = (st && st.partyAlbum || []).slice().reverse();
  return '<div class="card palbpage"><div class="card-head"><h2>\u{1F4D6} My Party Album</h2><span class="fact">' + list.length + " photo" + (list.length === 1 ? "" : "s") + "</span></div>" +
    (list.length ? '<div class="palbgrid palbwall">' + list.map(ph => photoHTML(ph, students || (LAST ? LAST.students : []), true)).join("") + "</div>" : '<p class="lede">No photos yet! Take a group photo at a VIP Party.</p>') + "</div>";
}
function albumHTML(st) {
  const list = (st && st.partyAlbum || []).slice().reverse(), all = LAST ? LAST.students : [];
  return '<div class="qbover pover pv"><div class="qbpanel pgame palbum"><div class="qbtop"><h3>\u{1F4D6} My Party Album</h3><button class="btn ghost small" data-party="ok">Close</button></div>' +
    (list.length ? '<div class="palbgrid">' + list.map(ph => photoHTML(ph, all, true)).join("") + "</div>" : "<p>No photos yet! Take a group photo at a VIP Party.</p>") + "</div></div>";
}
function photoHTML(ph, all, small) {
  const d = new Date(ph.d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  return '<div class="pphoto' + (small ? " sm" : "") + '"><img class="pframe" src="' + A + 'photo-frame.webp" alt=""><div class="pphin"><div class="pphpets">' + (ph.who || []).map(w => {
    const s = (all || []).find(x => x.id === w.id), c = s && companionOf(s);
    return '<span class="pphpet">' + (c ? onPet(petHTML(c), partyCrown(c)) : "\u{1F43E}") + "<small>" + esc(w.p || "") + "</small></span>"; }).join("") +
    '</div><div class="pphdate">\u{1F38A} VIP Party · ' + esc(d) + "</div></div></div>";
}

/* ---------- the party room (a layer on top of the page that stays put between redraws) ---------- */
let LAST = null;       // the latest context from partySync: { me, cls, students, patch, render, flash, teacher }
let seen = null;       // what this screen already showed: { in: {}, mn: {}, pops: {}, drop: {}, hits: {} }
let mineLocal = null;  // my own numbers not saved yet: { pops, hits, cheer, flushT }
let dropTimer = null, dropUntil = 0, announceQ = [], announcing = false, entering = 0;
const roomEl = () => document.getElementById("partyRoom");

// 🎟️ Nov 7: a student who has an invitation (60 XP Party) or a VIP ticket (120 XP Party) and hasn't walked in yet gets a
// full-screen ticket they have to tap, like the Planet JP launch. It goes away once they're in, or when the party ends.
function takeover(ctx) {
  let el = document.getElementById("ptake");
  const me = ctx && ctx.me, cls = ctx && ctx.cls;
  const k = me && cls && !ROOM && !G && !ctx.noTake ? ["120"].find(k => isOn(k, cls) && canEnter(me, k, cls) && !((mine(me, k, cls) || {}).in) && !(k === "120" && got(me, P(k, cls).id))) : null;
  const busy = document.querySelector("#pjroot .pjover, #safroot .safover, #cafroot .cafover, #hgroot .hgover");   // Planet JP launch / safari first
  if (!k || busy) { if (el) el.remove(); return; }
  if (el && el.dataset.k === k) return;
  if (!el) { el = document.createElement("div"); el.id = "ptake"; document.body.appendChild(el); }
  el.dataset.k = k;
  const vip = k === "120";
  el.innerHTML = '<div class="ptake p' + k + '"><div class="ptakebox"><img class="ptakeimg" src="' + A + (vip ? "vip-ticket.webp" : "invitation.webp") + '" alt="">' +
    "<h1>" + (vip ? "\u{1F451} You\u2019re a VIP!" : "\u{1F48C} You\u2019re invited!") + "</h1>" +
    "<p>" + esc(petName(me)) + (vip ? " has a gold ticket to the <b>VIP Party</b>. The red carpet is waiting!" : " is going to the <b>60 XP Party</b>! Everyone\u2019s companions are on the dance floor.") + "</p>" +
    '<div class="ptakepet">' + onPet(petHTML(companionOf(me)), vip ? partyCrown(companionOf(me)) : "") + "</div>" +
    '<button class="btn gold big" data-party="open' + k + '">' + (vip ? "\u{1F39F}\uFE0F Use my VIP ticket" : "\u{1F389} Go to the party!") + "</button></div></div>";
}
export function partySync(ctx) {
  LAST = ctx;
  try { takeover(ctx); } catch (e) {}
  claimPinata();
  const el = roomEl();
  if (!ROOM) { if (el) el.remove(); return; }
  const { cls, students } = ctx;
  if (!isOn(ROOM.k, cls)) { closeRoom(); if (ctx.render) setTimeout(() => ctx.render(true), 30); return; }
  const me = ctx.me, k = ROOM.k;
  if (me && ROOM.watch && !ROOM.teacher && canEnter(me, k, cls)) { enter(ctx, k); return; }   // a paste just let them in
  if (!el || el.dataset.k !== k + (ROOM.watch ? "w" : "")) build();
  update();
}
function closeRoom() {
  ROOM = null; clearInterval(dropTimer); dropTimer = null; flush(true); seen = null;
  const el = roomEl(); if (el) el.remove(); stopMusic();
}
function build() {
  const old = roomEl(); if (old) old.remove();
  const k = ROOM.k, vip = k === "120", el = document.createElement("div");
  el.id = "partyRoom"; el.dataset.k = k + (ROOM.watch ? "w" : "");
  el.className = "proom p" + k + (ROOM.watch ? " watch" : "") + (ROOM.teacher ? " teach" : "");
  el.innerHTML = '<div class="pbg" style="background-image:url(' + (vip ? roomBg() : A + "party-floor.webp") + ')"></div>' +
    '<div class="ptop"><b class="ptitle">' + (vip ? "\u{1F451} VIP Lounge" : "\u{1F388} 60 XP Party") + '</b><span class="ptime" data-pcount="' + k + '"></span><span class="pnum"></span>' +
    musicBtn() + '<button class="btn ghost small" data-party="close">' + (ROOM.teacher || ROOM.watch ? "✕ Close" : ROOM.k === "120" ? "\u{1F381} Leave & get my prize" : "\u{1F6AA} Leave") + "</button></div>" +
    '<div class="pannounce" aria-live="polite"></div>' +
    (vip ? '<div class="ppin"><div class="php"><span></span><b></b></div><button class="ppinbtn" data-party="hit" aria-label="Hit the piñata"><img src="' + pinImg() + '" alt="" onerror="this.onerror=null;this.src=\'' + A + 'pinata.webp\'"></button><div class="phits"></div></div>' + snackHTML() : "") +
    '<div class="psolo"></div><div class="pfloor"></div><div class="pev"></div><div class="pdrop"></div><div class="pctl"></div>' + (ROOM.teacher && vip ? teachBar() : "") + '<div class="pmodal"></div>';
  document.body.appendChild(el);
  seen = { in: {}, mn: {}, pops: {}, drop: {}, hits: {}, sig: {}, cf: {}, lb: {} };
  guestsOf(LAST.students, k, LAST.cls).forEach(s => { const x = mine(s, k, LAST.cls); seen.in[s.id] = x.in; seen.mn[s.id] = x.mn; seen.pops[s.id] = x.pops; seen.drop[s.id] = x.drop; seen.hits[s.id] = x.hits; seen.cf[s.id] = x.cf; seen.lb[s.id] = x.lb; });
  if (!mineLocal) mineLocal = { pops: 0, hits: 0, cheer: 0 };
  evKey = ""; lastLines = -1;
}
function guestInner(s, k, cls) {
  const c = companionOf(s), x = mine(s, k, cls) || {};
  let pet = petHTML(c, headFree(wornItem(s, simulate(s, cls))), heldWeapon(s));
  pet = onPet(pet, k === "120" ? partyCrown(c) : partyHat(c, x.hat));
  return '<div class="pgbody">' + pet + '</div><div class="pgname"><b>' + esc(petName(s)) + "</b><small>" + esc(s.name || "") + '</small></div><span class="pgscore"></span>';
}
function update() {
  const el = roomEl(); if (!el || !LAST) return;
  const { cls, students, me } = LAST, k = ROOM.k, vip = k === "120";
  const list = guestsOf(students, k, cls), floor = el.querySelector(".pfloor");
  el.querySelector(".pnum").textContent = list.length + (vip ? " VIP" + (list.length === 1 ? "" : "s") : " guest" + (list.length === 1 ? "" : "s"));
  el.querySelectorAll("[data-pcount]").forEach(t => { t.textContent = timeTxt(k, cls); });
  floor.style.setProperty("--gs", list.length <= 6 ? "1" : list.length <= 12 ? ".8" : list.length <= 20 ? ".66" : ".56");
  const ids = new Set(list.map(s => s.id));
  floor.querySelectorAll(".pguest").forEach(g => { if (!ids.has(g.dataset.g)) g.remove(); });
  list.forEach((s, i) => {
    const x = mine(s, k, cls) || {}, c = companionOf(s) || {}, sig = [c.id, c.fam, s.equipped, x.hat, s.petName].join("|");
    let g = floor.querySelector('.pguest[data-g="' + s.id + '"]');
    if (!g) { g = document.createElement("div"); g.className = "pguest" + (me && s.id === me.id ? " me" : ""); g.dataset.g = s.id; g.style.setProperty("--d", (i % 5) * 0.13 + "s"); floor.appendChild(g); }
    if (seen.sig[s.id] !== sig) { g.innerHTML = guestInner(s, k, cls); seen.sig[s.id] = sig; }
    const isMe = me && s.id === me.id;
    // someone new arrived
    if (x.in && seen.in[s.id] !== x.in) { seen.in[s.id] = x.in; announce((vip ? "\u{1F31F} VIP arriving… " : "\u{1F4E3} Now arriving… ") + petName(s) + " with " + (s.name || "") + "!"); g.classList.add("arrive"); setTimeout(() => g.classList.remove("arrive"), 1800); }
    // a dance move
    if (!isMe && x.mn != null && seen.mn[s.id] !== x.mn) { seen.mn[s.id] = x.mn; if (x.mv) dance(g, x.mv); }
    // balloon pops
    const pops = Number(x.pops) || 0, before = Number(seen.pops[s.id]) || 0;
    if (!isMe && pops > before) { floatText(g, "\u{1F388}+" + (pops - before)); dance(g, "jump"); }
    seen.pops[s.id] = Math.max(pops, before);
    if (!isMe && x.drop && seen.drop[s.id] !== x.drop) { seen.drop[s.id] = x.drop; if (Math.abs(Date.now() - x.drop) < DROP_MS + 5000) fakeDrop(); }
    const sc = g.querySelector(".pgscore"), shown = isMe ? Math.max(pops, mineLocal.pops) : pops;
    if (sc) sc.textContent = shown || x.drop ? "\u{1F388} " + shown : "";
    if (!isMe && x.cf && seen.cf[s.id] !== x.cf) { const was = seen.cf[s.id]; seen.cf[s.id] = x.cf; if (was !== undefined || Date.now() - x.cf < 8000) cannonFx(s); }

    // piñata hits (who's hitting)
    if (vip) { const hits = Number(x.hits) || 0; if (!isMe && hits > (Number(seen.hits[s.id]) || 0)) pinHitBy(s); seen.hits[s.id] = hits; }
  });
  if (vip) { updatePinata(); updateSolo(); evSync(); bingoCheck(); }
  updateControls();
  if (ROOM.invite && me) { ROOM.invite = false; modal(inviteHTML(me, k)); }
}
function updateControls() {
  const el = roomEl(); if (!el || !ROOM || !LAST) return;
  const { cls, me } = LAST, k = ROOM.k, vip = k === "120", ctl = el.querySelector(".pctl");
  let h;
  if (ROOM.teacher) h = '<div class="pmsg">\u{1F4FA} Party screen · everyone’s moves show up here live.</div>';
  else if (ROOM.watch) h = '<div class="pmsg">\u{1F440} You’re peeking through the window! Hit <b>' + (vip ? goalXP(cls) : PARTY_XP) + " XP</b> to come in — you have <b>" + xpOn(me) + "</b>. You’ll get in after Ms. Ariana’s next XP check.</div>";
  else {
    const x = mine(me, k, cls) || {};
    h = '<div class="pmoves">' + movesFor(me, k).map(m => '<button class="btn pmv" data-party="mv" data-mv="' + m[0] + '">' + m[1] + " " + m[2] + "</button>").join("") + "</div>";
    if (!vip) {
      const live = dropUntil > Date.now();
      h += '<div class="pextras">' + (live ? '<span class="pmsg">\u{1F388} Tap the balloons! <b data-dropleft="1">' + Math.ceil((dropUntil - Date.now()) / 1000) + "</b>s</span>"
        : x.drop ? '<span class="pmsg">✅ Balloon Drop done: <b>' + Math.max(Number(x.pops) || 0, mineLocal.pops) + '</b> points. Your party favor comes when the party ends!</span>'
        : '<button class="btn gold" data-party="drop">\u{1F388} Drop the balloons!</button>') + "</div>";
    } else {
      const solo = activeSolo(), e = curEv(cls), now = Date.now(), live = evLive(e, now) && !(e.w && now < Number(e.t));
      if (live && e.k === "dance") h = '<div class="pmoves pdmoves">' + DMOVES.map(m => '<button class="pdmv" data-party="dmv" data-mv="' + m[0] + '" aria-label="' + m[1] + '"><img src="' + A + "move-" + m[0] + '.webp" alt=""><small>' + m[1] + "</small></button>").join("") + "</div>";
      if (live && e.k === "freeze") h += '<div class="pextras"><button class="btn gold big" data-party="freeze">\u2744\uFE0F FREEZE!</button></div>';
      if (live && e.k === "conga") h += '<div class="pextras">' + (!x.cg ? '<button class="btn gold" data-party="conga">\u{1F682} Join the conga line!</button>' : '<span class="pmsg">\u{1F682} You\u2019re in the conga line!</span>') + "</div>";
      if (live && e.k === "guest") h += '<div class="pextras"><button class="btn gold" data-party="hi">\u{1F44B} Say hi!</button></div>';
      const dl = dropUntil > now;
      if (live && e.k === "dance") { /* only the game's own buttons */ } else {
      h += '<div class="pextras">' + (dl ? '<span class="pmsg">\u{1F388} Tap the balloons! <b data-dropleft="1">' + Math.ceil((dropUntil - now) / 1000) + "</b>s</span>" : !x.drop ? '<button class="btn gold" data-party="drop">\u{1F388} Balloon Drop</button>' : "") +
        (xpOn(me) >= 150 && !x.cf ? '<button class="btn gold" data-party="cannon">\u{1F389} Fire the confetti cannon (150 XP!)</button>' : "") +
        '<button class="btn ghost" data-party="bingo">\u{1F3AF} Bingo' + (bingoLines(me).lines ? " \u2705" : "") + "</button></div>";
      h += '<div class="pextras">' +
        (solo && solo.s.id !== me.id ? '<button class="btn gold" data-party="cheer">\u{1F44F} Cheer for ' + esc(petName(solo.s)) + "!</button>" : "") +
        (!x.solo ? '<button class="btn gold" data-party="solo">\u{1F3A4} Spotlight Solo' + (solo ? " (get in line)" : "") + "</button>" : soloWaiting(me.id) >= 0 ? '<span class="pmsg small">\u{1F3A4} You’re #' + (soloWaiting(me.id) + 1) + " in line for your solo!</span>" : !solo || solo.s.id !== me.id ? '<span class="pmsg small">✅ You had your solo!</span>' : "") + "</div>"; }
    }
  }
  if (ctl.dataset.h !== h) { ctl.innerHTML = h; ctl.dataset.h = h; }
}
function inviteHTML(me, k) {
  return k === "120" ? '<div class="pcarpet"><img class="pcarpetimg" src="' + A + 'red-carpet.webp" alt=""><div class="pwalker">' + onPet(petHTML(companionOf(me)), partyCrown(companionOf(me))) + '</div><span class="pflash f1"></span><span class="pflash f2"></span><span class="pflash f3"></span>' +
      '<h2>\u{1F39F}️ ' + esc(petName(me)) + " is walking the red carpet!</h2></div>"
    : '<div class="pinvite"><img src="' + A + 'invitation.webp" alt=""><div class="pinvtxt"><h2>You’re invited!</h2><p>' + esc(petName(me)) + " is going to the <b>60 XP Party</b>!</p>" + onPet(petHTML(companionOf(me)), partyHat(companionOf(me), (mine(me, "60", LAST.cls) || {}).hat)) + "</div></div>";
}
function modal(h, ms) {
  const m = roomEl() && roomEl().querySelector(".pmodal"); if (!m) return;
  m.innerHTML = '<div class="pmbox">' + h + "</div>"; m.classList.add("on");
  clearTimeout(modal.t); if (ms !== 0) modal.t = setTimeout(() => { m.classList.remove("on"); m.innerHTML = ""; }, ms || 3400);
}
function announce(t) { announceQ.push(t); if (!announcing) nextAnnounce(); }
function nextAnnounce() {
  const el = roomEl(), a = el && el.querySelector(".pannounce");
  if (!a || !announceQ.length) { announcing = false; return; }
  announcing = true; a.textContent = announceQ.shift(); a.classList.remove("on"); void a.offsetWidth; a.classList.add("on");
  setTimeout(nextAnnounce, 2300);
}
function dance(g, mv) {
  const b = g && g.querySelector(".pgbody"); if (!b) return;
  b.className = "pgbody"; void b.offsetWidth; b.classList.add("dm-" + mv);
  clearTimeout(b._t); b._t = setTimeout(() => { b.className = "pgbody"; }, 1500);
}
function floatText(g, t) {
  const r = g.getBoundingClientRect(), p = document.createElement("span");
  p.className = "pfloat"; p.textContent = t; p.style.left = (r.left + r.width / 2) + "px"; p.style.top = (r.top + 10) + "px";
  (roomEl() || document.body).appendChild(p); setTimeout(() => p.remove(), 1400);
}
const myGuest = () => LAST && LAST.me && roomEl() && roomEl().querySelector('.pguest[data-g="' + LAST.me.id + '"]');

/* ---------- my own saves (bundled so 25 kids don't flood the database) ---------- */
function save(part) {
  const { me, cls } = LAST, k = ROOM.k, x = Object.assign({}, mine(me, k, cls) || { id: P(k, cls).id }, part);
  return LAST.patch({ [F(k)]: x }, true);
}
function flush(now) {
  if (!mineLocal || !LAST || !LAST.me || !ROOM) return;
  const doIt = () => {
    mineLocal.flushT = null; if (!ROOM || !LAST.me) return;
    const x = mine(LAST.me, ROOM.k, LAST.cls); if (!x) return;
    const part = {};
    if (mineLocal.pops > (Number(x.pops) || 0)) part.pops = mineLocal.pops;
    if (mineLocal.hits > (Number(x.hits) || 0)) part.hits = mineLocal.hits;
    if (mineLocal.dnT && (!x.dn || Number(x.dn.t) !== mineLocal.dnT || Number(x.dn.n) < mineLocal.dn || (mineLocal.dnW && !x.dn.w))) part.dn = { t: mineLocal.dnT, n: mineLocal.dn, w: !!mineLocal.dnW };
    if ((mineLocal.lb || 0) > (Number(x.lb) || 0)) part.lb = mineLocal.lb;
    if (mineLocal.cheerK && (!x.ch || x.ch.k !== mineLocal.cheerK || x.ch.n < mineLocal.cheer)) part.ch = { k: mineLocal.cheerK, n: mineLocal.cheer };
    if (Object.keys(part).length) save(part);
  };
  if (now) { clearTimeout(mineLocal.flushT); doIt(); return; }
  if (!mineLocal.flushT) mineLocal.flushT = setTimeout(doIt, 1100);
}

/* ---------- 🎈 Balloon Drop ---------- */
function startDrop() {
  dropUntil = Date.now() + DROP_MS; mineLocal.pops = Math.max(mineLocal.pops, Number((mine(LAST.me, ROOM.k, LAST.cls) || {}).pops) || 0);
  clearInterval(dropTimer);
  dropTimer = setInterval(() => {
    const el = roomEl(); if (!el) { clearInterval(dropTimer); return; }
    const left = dropUntil - Date.now(), t = el.querySelector("[data-dropleft]");
    if (t) t.textContent = Math.max(0, Math.ceil(left / 1000));
    if (left <= 0) { clearInterval(dropTimer); dropTimer = null; flush(true); setTimeout(updateControls, 50); return; }
    spawnBalloon(true);
  }, 420);
}
function spawnBalloon(real) {
  const layer = roomEl() && roomEl().querySelector(".pdrop"); if (!layer) return;
  const r = Math.random(), v = r < 0.05 ? 5 : r < 0.17 ? 3 : 1, b = document.createElement(real ? "button" : "span");
  b.className = "pball" + (real ? "" : " fake") + (v === 5 ? " rainbow" : v === 3 ? " gold" : "");
  if (real) { b.dataset.party = "pop"; b.dataset.v = v; b.setAttribute("aria-label", "Pop the balloon"); }
  b.style.left = (4 + Math.random() * 86) + "%"; b.style.animationDuration = (3.4 + Math.random() * 2.4) + "s";
  b.innerHTML = v === 5 ? '<img src="' + A + 'balloon-rainbow.webp" alt="">' : v === 3 ? '<img src="' + A + 'balloon-gold.webp" alt="">'
    : '<img src="' + A + 'balloon.webp" alt=""><i style="background:hsl(' + Math.floor(Math.random() * 360) + ',85%,60%)"></i>';
  b.addEventListener("animationend", () => b.remove());
  layer.appendChild(b);
}
function fakeDrop() { for (let i = 0; i < 7; i++) setTimeout(() => spawnBalloon(false), i * 260); }
function popBalloon(b) {
  const v = Number(b.dataset.v) || 1, r = b.getBoundingClientRect(); b.remove();
  mineLocal.pops += v; boop(v);
  // my companion jumps up to the balloon
  const g = myGuest(), room = roomEl();
  if (g && room) {
    const j = document.createElement("div"), gr = g.getBoundingClientRect();
    j.className = "pjumper"; j.innerHTML = g.querySelector(".pgbody").innerHTML;
    j.style.left = (r.left + r.width / 2) + "px"; j.style.top = (r.top + r.height / 2) + "px";
    j.style.setProperty("--fy", Math.max(80, gr.top - r.top) + "px");
    room.appendChild(j); setTimeout(() => j.remove(), 700);
  }
  if (!room) return;
  const p = document.createElement("span"); p.className = "pfloat big"; p.textContent = (v === 5 ? "\u{1F308}" : v === 3 ? "\u{1F31F}" : "\u{1F4A5}") + "+" + v;
  p.style.left = (r.left + r.width / 2) + "px"; p.style.top = r.top + "px"; room.appendChild(p); setTimeout(() => p.remove(), 1300);
  const sc = g && g.querySelector(".pgscore"); if (sc) sc.textContent = "\u{1F388} " + mineLocal.pops;
  flush();
}

/* ---------- 🪅 Piñata ---------- */
const pinHP = cls => Number((cls.party120 || {}).hp) || 200;
function pinTotal() {
  const { students, cls, me } = LAST;
  const loc = ROOM && ROOM.k === "120" && mineLocal ? mineLocal.hits : 0;
  return guestsOf(students, "120", cls).reduce((n, s) => n + (me && s.id === me.id ? Math.max(Number((mine(s, "120", cls) || {}).hits) || 0, loc) : Number((mine(s, "120", cls) || {}).hits) || 0), 0);
}
function updatePinata() {
  const el = roomEl(), box = el && el.querySelector(".ppin"); if (!box) return;
  const hp = pinHP(LAST.cls), t = Math.min(hp, pinTotal()), broken = t >= hp;
  box.querySelector(".php span").style.width = ((hp - t) / hp * 100) + "%";
  box.querySelector(".php b").textContent = broken ? "\u{1F389} BROKEN!" : "\u{1FA85} " + (hp - t) + " / " + hp;
  if (broken && !box.classList.contains("broken")) {
    box.classList.add("broken");
    candyRain(); claimPinata();
  }
  if (broken) {
    const who = guestsOf(LAST.students, "120", LAST.cls).filter(s => Number((mine(s, "120", LAST.cls) || {}).hits) > 0).map(s => s.name);
    box.querySelector(".phits").textContent = who.length ? "Smashed by: " + who.join(", ") : "";
  }
}
function pinHitBy(s) {
  const box = roomEl() && roomEl().querySelector(".ppin"); if (!box || box.classList.contains("broken")) return;
  const p = document.createElement("span"); p.className = "pwho"; p.textContent = "\u{1F4A5} " + (s.name || "");
  p.style.left = (15 + Math.random() * 70) + "%"; box.appendChild(p); setTimeout(() => p.remove(), 1300);
  const b = box.querySelector(".ppinbtn"); b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit");
}
function candyRain() {
  const room = roomEl(); if (!room) return;
  const c = ["\u{1F36C}", "\u{1F36D}", "\u{1F36B}", "\u{1F389}", "\u{1F381}", "\u{1F36C}"];
  for (let i = 0; i < 40; i++) setTimeout(() => {
    const p = document.createElement("span"); p.className = "pcandyfall"; p.textContent = c[i % c.length];
    p.style.left = (Math.random() * 96) + "%"; p.style.animationDuration = (1.8 + Math.random() * 1.6) + "s";
    room.appendChild(p); setTimeout(() => p.remove(), 3600);
  }, i * 70);
  boop(5);
}
// Everyone who hit the piñata gets the candy once it breaks (even if they left the lounge before it broke)
let claiming = false;
async function claimPinata() {
  if (!LAST) return;
  const { me, cls } = LAST; if (!me || !LAST.patch || claiming || !cls || !cls.party120 || !cls.party120.id) return;
  const p = cls.party120, key = p.id + "-p", x = mine(me, "120", cls) || {}, myHits = Math.max(Number(x.hits) || 0, ROOM && ROOM.k === "120" && mineLocal ? mineLocal.hits : 0);
  if (got(me, key) || myHits <= 0 || pinTotal() < pinHP(cls)) return;
  claiming = true;
  const pr = pinataPrize(cls), data = { partyGot: Object.assign({}, me.partyGot || {}, { [key]: true }) }; addN(me, data, pr.f, pr.n);
  if (myHits > (Number(x.hits) || 0)) data[F("120")] = Object.assign({}, x, { hits: myHits });
  try { await LAST.patch(data, true); } finally { claiming = false; }
  if (roomEl()) announce("\u{1F36C} Candy rain! You helped break it: " + pr.text + "!");
  else if (LAST.flash) LAST.flash("\u{1FA85} The VIP piñata broke! You helped: " + pr.text + "!", true);
}

/* ---------- 🎤 Spotlight Solo ---------- */
// Nov 17 (Ms. Ariana): solos line up one after another, so a student who taps while someone else is singing gets their
// whole turn right after (before, the second solo started at once and the first one got cut off / skipped)
function soloLine() {
  const { students, cls } = LAST, now = Date.now();
  const L = guestsOf(students, "120", cls).map(s => ({ s, t0: Number((mine(s, "120", cls) || {}).solo) || 0 })).filter(o => o.t0 && now - o.t0 < 15 * 60000).sort((a, b) => a.t0 - b.t0 || String(a.s.id).localeCompare(String(b.s.id)));
  let end = 0; L.forEach(o => { o.t = Math.max(o.t0, end); end = o.t + SOLO_MS; });
  return L;
}
function activeSolo() { const now = Date.now(); return soloLine().find(o => now >= o.t && now < o.t + SOLO_MS) || null; }
const soloWaiting = id => soloLine().filter(o => o.t > Date.now()).findIndex(o => o.s.id === id);
function cheersFor(solo) {
  const key = solo.s.id + ":" + solo.t, { students, cls, me } = LAST;
  return guestsOf(students, "120", cls).reduce((n, s) => { const ch = (mine(s, "120", cls) || {}).ch;
    const v = ch && ch.k === key ? Number(ch.n) || 0 : 0; return n + (me && s.id === me.id && mineLocal.cheerK === key ? Math.max(v, mineLocal.cheer) : v); }, 0);
}
let soloTick = null;
function updateSolo() {
  const el = roomEl(), box = el && el.querySelector(".psolo"); if (!box) return;
  const solo = activeSolo();
  if (!solo) { if (box.dataset.k) { box.innerHTML = ""; box.dataset.k = ""; el.classList.remove("solo"); } clearInterval(soloTick); soloTick = null; return; }
  const key = solo.s.id + ":" + solo.t;
  if (box.dataset.k !== key) {
    box.dataset.k = key; el.classList.add("solo");
    box.innerHTML = '<div class="pbeam"></div><div class="psolopet">' + onPet(petHTML(companionOf(solo.s), headFree(wornItem(solo.s, simulate(solo.s, LAST.cls)))), partyCrown(companionOf(solo.s))) + "</div>" +
      '<div class="psoloname">\u{1F3A4} ' + esc(petName(solo.s)) + "’s Spotlight Solo! <span data-solol></span></div><div class=\"pcheers\"></div>";
    clearInterval(soloTick); soloTick = setInterval(() => { if (!roomEl() || !activeSolo()) { clearInterval(soloTick); soloTick = null; if (roomEl()) { updateSolo(); updateControls(); } return; }
      { const a2 = activeSolo(), bx = roomEl().querySelector(".psolo"); if (bx && a2.s.id + ":" + a2.t !== bx.dataset.k) { updateSolo(); updateControls(); return; } } paintSolo(); }, 500);   // next in line takes over
  }
  paintSolo();
}
function paintSolo() {
  const box = roomEl() && roomEl().querySelector(".psolo"), solo = activeSolo(); if (!box || !solo) return;
  const l = box.querySelector("[data-solol]"), c = box.querySelector(".pcheers"), n = cheersFor(solo);
  if (l) l.textContent = Math.max(0, Math.ceil((SOLO_MS - (Date.now() - solo.t)) / 1000)) + "s";
  if (c && c.dataset.n !== String(n)) { c.dataset.n = n; c.textContent = n ? "\u{1F44F} " + n + " cheer" + (n === 1 ? "" : "s") + "!" : "Cheer them on! \u{1F44F}"; c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
}

/* ---------- clicks ---------- */
let lastMove = 0;
export async function partyClick(el, c) {
  const a = el.dataset.party, s = c.me, cls = c.cls;
  LAST = Object.assign({}, LAST || {}, c);
  if (a === "music") { toggleMusic(); return; }
  if (a === "album") { G = { kind: "album" }; if (ROOM && !ROOM.teacher) closeRoom(); return c.render(true); }
  if (a === "ok") { G = null; return c.render(true); }
  if (a === "open60" || a === "open120" || a === "watch60" || a === "watch120") {
    const k = a.slice(-3) === "120" ? "120" : "60"; if (!isOn(k, cls)) return;
    const teacher = !s || a.startsWith("watch");
    G = null;
    if (!teacher && canEnter(s, k, cls)) return enter(c, k);
    ROOM = { k, watch: true, teacher }; mineLocal = { pops: 0, hits: 0, cheer: 0 };
    partySync(LAST); return;
  }
  if (a === "close") {
    // Leaving the VIP Lounge is for good: the Mystery Box opens now and you can't come back in (saves database reads/writes).
    if (ROOM && ROOM.k === "120" && !ROOM.teacher && !ROOM.watch && s) { const x = mine(s, "120", cls); if (x && x.in && !x.left) { flush(true); await save({ left: Date.now() }); } }
    closeRoom(); return c.render(true);
  }
  if (a === "favor") return openFavor(c);
  if (a === "ev") {   // 🎡 Ms. Ariana's party screen: one class write starts a party game for everyone
    if (!c.teacher || !c.clsPatch || !p120On(cls)) return;
    const now = Date.now(), want = el.dataset.ev, k = want === "wheel" ? WHEEL[Math.floor(Math.random() * WHEEL.length)] : want; if (!EVS[k]) return;
    const cur0 = curEv(cls); if (cur0 && evLive(cur0, now) && !confirm("A party game is still going. Start a new one?")) return;
    const ev = { k, t: want === "wheel" ? now + WHEEL_SPIN : now + 600, sd: 1 + Math.floor(Math.random() * 1e9) }; if (want === "wheel") ev.w = now;
    await c.clsPatch({ "party120.ev": ev }); return;
  }
  if (a === "bingoclose") { const m = roomEl() && roomEl().querySelector(".pmodal"); if (m) { m.classList.remove("on"); m.innerHTML = ""; } return; }
  if (!ROOM || ROOM.watch || !s) return;
  const k = ROOM.k;
  if (a === "mv") {
    const mv = el.dataset.mv, g = myGuest(); if (g) dance(g, mv);
    if (Date.now() - lastMove < 700) return; lastMove = Date.now();
    const x = mine(s, k, cls) || {}; seen.mn[s.id] = (Number(x.mn) || 0) + 1; mineLocal.mn = seen.mn[s.id];
    return save({ mv, mn: seen.mn[s.id] });
  }
  if (a === "drop") { const x = mine(s, k, cls) || {}; if (x.drop || dropUntil > Date.now()) return; seen.drop[s.id] = Date.now(); startDrop(); await save({ drop: seen.drop[s.id] }); updateControls(); return; }
  if (a === "pop") { if (dropUntil > Date.now() - 600) popBalloon(el); return; }
  if (a === "hit" && k === "120") {
    if (pinTotal() >= pinHP(cls)) return;
    { const e = curEv(cls); mineLocal.hits += e && e.k === "frenzy" && evLive(e, Date.now()) && Date.now() >= Number(e.t) ? 2 : 1; } boop(1); const b = el; b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit");
    const p = document.createElement("span"); p.className = "pwho mine"; p.textContent = "\u{1F4A5}"; p.style.left = (25 + Math.random() * 50) + "%"; el.parentNode.appendChild(p); setTimeout(() => p.remove(), 900);
    updatePinata(); flush(); return;
  }
  if (a === "dmv") { danceTap(el.dataset.mv); return; }
  if (a === "freeze") { freezeTap(); return; }
  if (a === "conga") { if ((mine(s, k, cls) || {}).cg) return; const g = myGuest(); if (g) dance(g, "waddle"); await save({ cg: Date.now() }); updateControls(); bingoCheck(); return; }
  if (a === "hi") { const g = myGuest(); if (g) { dance(g, "wave"); floatText(g, "\u{1F44B} Hi!"); } return; }
  if (a === "snack") { const sn = SPECIALS.find(q => q.k === el.dataset.sn), g = myGuest(); if (g && sn) { dance(g, "jump"); floatText(g, "\u{1F60B} Yum! " + sn.name); } boop(3); if (!(mine(s, k, cls) || {}).sn) { await save({ sn: Date.now() }); bingoCheck(); } return; }
  if (a === "bingo") { modal(bingoHTML(s), 0); return; }
  if (a === "cannon") { const x = mine(s, k, cls) || {}; if (x.cf || xpOn(s) < 150) return; seen.cf[s.id] = Date.now(); cannonFx(s); await save({ cf: seen.cf[s.id] }); updateControls(); return; }
  if (a === "solo") { if ((mine(s, k, cls) || {}).solo) return; await save({ solo: Date.now() }); updateSolo(); updateControls(); return; }
  if (a === "cheer") {
    const solo = activeSolo(); if (!solo || solo.s.id === s.id) return;
    const key = solo.s.id + ":" + solo.t; if (mineLocal.cheerK !== key) { mineLocal.cheerK = key; mineLocal.cheer = 0; }
    mineLocal.cheer++; boop(1); paintSolo(); flush(); return;
  }

}
// Walk into the party (writes pty60 / pty120 the first time; the invitation / red carpet shows once)
async function enter(c, k) {
  const s = c.me, x = mine(s, k, c.cls);
  if (k === "120" && x && (x.left || got(s, P(k, c.cls).id))) return;   // already partied and got the prize
  ROOM = { k, watch: false, teacher: false };
  mineLocal = { pops: Number((x || {}).pops) || 0, hits: Number((x || {}).hits) || 0, cheer: 0 };
  if (!x || !x.in) { ROOM.invite = true; await c.patch({ [F(k)]: { id: P(k, c.cls).id, in: Date.now(), hat: randomHat(), mn: 0, pops: 0, hits: 0 } }, true); }
  startMusic();
  if (ROOM) partySync(Object.assign({}, LAST || {}, c));
}
async function openFavor(c) {
  const s = c.me, cls = c.cls; if (!G || G.phase !== "closed") return;
  const k = pendingFavor(s, cls); if (!k) return;
  const p = P(k, cls), x = mine(s, k, cls) || {}, data = { partyGot: Object.assign({}, s.partyGot || {}, { [p.id]: true }) };
  if (k === "60") { G.pts = Number(x.pops) || 0; G.prize = favor60(G.pts); G.prize.apply(s, data); }
  else { G.prize = roll(BOX); G.prize[3](s, data); G.extra = favorExtras(s); const ex = G.extra.reduce((n, q) => n + q[2], 0); if (ex) addN(s, data, "cpBonus", ex); data.vipDay = { d: today(), bg: 1 + Math.floor(Math.random() * 6), hat: randomHat() }; }
  G.phase = "open"; G.saved = false; boop(5); c.render(true);
  try { await c.patch(data, true); G.saved = true; } catch (e) { G = null; c.flash("That didn’t save — tell Ms. Ariana! (" + (e.code || e.message) + ")"); }
  c.render(true);
}

/* ---------- The Keep: party banner + teacher controls ---------- */
export function partyBanner(students, cls) {
  let h = "";
  ["60", "120"].forEach(k => {
    if (!isOn(k, cls)) return;
    const g = guestsOf(students, k, cls), vip = k === "120";
    h += '<div class="pbanner p' + k + '"><div><b>' + (vip ? "\u{1F451} VIP PARTY!" : "\u{1F388} 60 XP PARTY!") + '</b> <span data-pcount="' + k + '">' + timeTxt(k, cls) + "</span> · " + g.length + (vip ? " in the VIP Lounge" : " on the dance floor") + "</div>" +
      '<div class="pguests">' + g.map(s => "<span>" + (vip ? "\u{1F451} " : "\u{1F483} ") + esc(s.name) + "</span>").join("") + "</div>" +
      '<button class="btn small" data-party="watch' + k + '">\u{1F4FA} Open the party screen</button>' + musicBtn() + "</div>";
  });
  return h;
}
export function partyAdmin(students, cls) {
  const list = kids(students), goal = goalXP(cls);
  const row = (k, title, desc, startAct, stopAct) => {
    const on = isOn(k, cls), g = guestsOf(students, k, cls), elig = list.filter(s => (k === "60" ? isGuest(s) : isVIP(s, cls))).length;
    let stats = "";
    if (on) stats = '<span class="small"><span data-pcount="' + k + '">' + timeTxt(k, cls) + "</span> · " + g.length + " in · " + elig + " can come" +
      (k === "60" ? " · " + g.filter(s => (mine(s, k, cls) || {}).drop).length + " dropped balloons"
        : " · piñata " + Math.max(0, pinHP(cls) - g.reduce((n, s) => n + (Number((mine(s, k, cls) || {}).hits) || 0), 0)) + " / " + pinHP(cls)) + "</span>";
    return '<div class="row" style="gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0;"><b>' + title + "</b>" + (on
      ? stats + '<button class="btn small" data-party="watch' + k + '">\u{1F4FA} Party screen</button><button class="btn ghost small" data-act="' + stopAct + '">' + (k === "120" ? "Turn off" : "End early") + "</button>"
      : '<span class="small muted">' + desc + " (" + elig + " can come right now)</span><button class=\"btn small\" data-act=\"" + startAct + '">Start</button>') + "</div>";
  };
  return '<div class="card" id="partyCard"><div class="card-head"><h2>\u{1F389} Party Time</h2><span class="fact">10 minutes</span></div>' +
    row("120", "\u{1F451} " + goal + " XP VIP Party", "This month\u2019s party room + piñata, Balloon Drop, Party Games wheel, dance-off vs " + partyBoss(cls).n + ", snack table, bingo and solos for everyone at " + goal + " XP today or on the last school day. Mystery Box + VIP look for the day.", "party120On", "party120Off") +
    '<p class="small muted">The party ends by itself after 10 minutes (or tap Turn off). Open the \u{1F4FA} Party screen to spin the Party Games wheel or start the dance-off. Favors open when the party ends.</p></div>';
}
export function partyAction(act, cls, students) {
  const n = kids(students).length || 10;
  if (act === "party60Start") return { party60: { id: "p60-" + Date.now(), end: Date.now() + PARTY_MIN * 60000 } };
  if (act === "party60Stop") return cls.party60 ? { "party60.end": Date.now() } : null;
  if (act === "party120On") return { party120: { id: "p120-" + Date.now(), on: true, end: Date.now() + PARTY_MIN * 60000, hp: Math.max(150, n * 15) } };
  if (act === "party120Off") return cls.party120 ? { "party120.on": false, "party120.end": Date.now() } : null;
  return null;
}
// Keeps the countdowns ticking; redraws once when a party ends.
let tick = null;
export function partyTicker(getCls, render) {
  if (tick) return; tick = setInterval(() => {
    const cls = getCls(); if (!cls) return;
    ["60", "120"].forEach(k => {
      const p = P(k, cls); if (!p || !p.end) return;
      const s = leftS(k, cls), els = document.querySelectorAll('[data-pcount="' + k + '"]');
      els.forEach(el => { el.textContent = mmss(s); });
      if (s === 0 && (els.length || (ROOM && ROOM.k === k))) { if (ROOM && ROOM.k === k) closeRoom(); render(true); }
    });
  }, 1000);
}

/* ---------- sounds + party music (Web Audio, no files) ---------- */
let AC = null, loop = null, playing = false, song = 0;
export const musicBtn = () => '<button class="btn ghost small" data-party="music">' + (playing ? "⏸️ Stop music" : "\u{1F3B5} Party music") + "</button>";
const N = { C3: 130.8, F3: 174.6, G3: 196, A3: 220, C4: 261.6, D4: 293.7, E4: 329.6, F4: 349.2, G4: 392, A4: 440, B4: 493.9, C5: 523.3, D5: 587.3, E5: 659.3, F5: 698.5, G5: 784, A5: 880 };
const SONGS = [
  { b: 0.16, tune: ["C5", "E5", "G5", "E5", "D5", "C5", "D5", "E5", "C5", "G4", "A4", "C5", "G4", "E4", "G4", "C5", "F5", "E5", "D5", "C5", "D5", "E5", "G5", "-", "E5", "D5", "C5", "D5", "C5", "-", "C5", "-"], bass: ["C3", "C3", "A3", "A3", "F3", "F3", "G3", "G3"] },
  { b: 0.15, tune: ["A4", "C5", "E5", "A5", "G5", "E5", "D5", "E5", "C5", "-", "C5", "D5", "E5", "-", "G5", "E5", "F5", "E5", "D5", "C5", "D5", "-", "B4", "G4", "A4", "C5", "E5", "D5", "C5", "B4", "A4", "-"], bass: ["A3", "A3", "F3", "F3", "C3", "C3", "G3", "G3"] }
];
let OUT = null;   // all party sounds go through this, so stopping the music silences notes already lined up
const out = () => { if (!OUT) { OUT = AC.createGain(); OUT.connect(AC.destination); } return OUT; };
function tone(f, t, len, type, vol) { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g); g.connect(out()); o.start(t); o.stop(t + len + 0.05); }
function kick(t) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15); g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18); o.connect(g); g.connect(out()); o.start(t); o.stop(t + 0.2); }
function hat(t) { const len = 0.05, buf = AC.createBuffer(1, AC.sampleRate * len, AC.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); f.type = "highpass"; f.frequency.value = 6000; g.gain.value = 0.12; s.buffer = buf; s.connect(f); f.connect(g); g.connect(out()); s.start(t); }
function bar() {
  const S = SONGS[song % SONGS.length], b = S.b, t0 = AC.currentTime + 0.05;
  S.tune.forEach((n, i) => { if (n !== "-") tone(N[n], t0 + i * b, b * 0.9, "square", 0.045); });
  S.bass.forEach((n, i) => { for (let j = 0; j < 4; j++) tone(N[n], t0 + (i * 4 + j) * b, b * 0.8, "triangle", 0.14); });
  for (let i = 0; i < S.tune.length; i++) { if (i % 4 === 0) kick(t0 + i * b); if (i % 2 === 1) hat(t0 + i * b); if (i % 8 === 4) tone(200, t0 + i * b, 0.1, "sawtooth", 0.05); }
  return S.tune.length * b;
}
export function startMusic() {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) { return; }
  if (playing) return; playing = true; song = ROOM && ROOM.k === "120" ? 1 : 0;
  if (OUT) { try { OUT.disconnect(); } catch (e) {} } OUT = null;   // a fresh output for this song
  let n = 0; const len = bar(); loop = setInterval(() => { if (!playing) return; if (++n % 4 === 0) song++; bar(); }, len * 1000);
  document.querySelectorAll('[data-party="music"]').forEach(b => { b.textContent = "⏸️ Stop music"; });
}
export function stopMusic() { playing = false; clearInterval(loop); if (OUT) { try { OUT.gain.value = 0; OUT.disconnect(); } catch (e) {} OUT = null; } document.querySelectorAll('[data-party="music"]').forEach(b => { b.textContent = "\u{1F3B5} Party music"; }); }
export function toggleMusic() { playing ? stopMusic() : startMusic(); }
function boop(v) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime; tone(660 + v * 90, t, 0.08, "sine", 0.18); tone(990 + v * 120, t + 0.04, 0.08, "sine", 0.1); } catch (e) {} }

/* ---------- 🎊 Dec 16 (Ms. Ariana): the new 120 XP Party ----------
   The 60 XP Party is gone; its Balloon Drop moved in here. The room and the piñata change every month (party-mNN-bg /
   party-mNN-pinata; August uses the old VIP room). New party games:
   • 🎡 Party Games wheel (Ms. Ariana spins it on the party screen) → one of 6 class games for everyone at once.
   • 🕺 Dance-off vs the month's boss: the boss shows a few moves, everyone copies them with the move buttons. Every right move
     fills the class meter; fill it before the 3rd round ends and the boss gives up (+10 Comfort Points each in the favor).
   • 🚂 Conga line, ❄️ Freeze dance (tap FREEZE! when the music stops), 🚪 Surprise guest (a Legendary drops by), 🪅 Piñata frenzy (hits ×2).
   • 🍰 Snack table with this month's 2 Space Café specials, 🎉 confetti cannon for a 150 XP day, 🎯 Party bingo.
   One class write per game (cls.party120.ev = { k, t (start), sd, w (wheel spin time) }); everything a student does is saved
   in the same bundled pty120 save as before (dn, lb, cg, sn, ph, cf). */
const MON = () => Number(today().slice(5, 7)) || 1;
const MM = () => String(MON()).padStart(2, "0");
const roomBg = () => A + (MON() === 8 ? "party-vip.webp" : "party-m" + MM() + "-bg.webp");
const pinImg = () => A + "party-m" + MM() + "-pinata.webp";
const BOSS_M = { 10: ["Ghost-olotl", "assets/ghostolotl.png"], 11: ["Turducken", "assets/gobble/turducken.webp"], 12: ["Grinch-a-Duck", "assets/jingle/grinchaduck.webp"],
  1: ["Abominable Snowlotl", "assets/frost/snowlotl.webp"], 2: ["Heartbreaker-otl", "assets/heart/heartbreaker.webp"], 3: ["Lepre-quack", "assets/lucky/leprequack.webp", "assets/lucky/leprequack-happy.webp"], 4: ["Hoppalotl", "assets/spring/hoppalotl.webp", "assets/spring/hoppalotl-happy.webp"] };
export function partyBoss(cls) { const b = BOSS_M[MON()]; if (b) return { n: b[0], img: b[1], happy: b[2] || "" }; const S = seasonOf(cls); return { n: S.boss, img: S.bossImg, happy: "" }; }
const snacksNow = () => SPECIALS.filter(s => s.month === MON());
const DMOVES = [["spin", "Spin"], ["clap", "Clap"], ["waddle", "Waddle"], ["jump", "Jump"], ["wave", "Wave"], ["wiggle", "Wiggle"]];
const EVS = {
  dance: { ic: "\u{1F57A}", t: "Dance-off" }, conga: { ic: "\u{1F682}", t: "Conga line", ms: 16000 }, freeze: { ic: "\u2744\uFE0F", t: "Freeze dance", ms: 19000 },
  drop: { ic: "\u{1F388}", t: "Balloon Drop", ms: DROP_MS + 1500 }, guest: { ic: "\u{1F6AA}", t: "Surprise guest", ms: 14000 }, frenzy: { ic: "\u{1FA85}", t: "Piñata frenzy", ms: 30000 }
};
// the wheel's 6 slices clockwise from the pointer: yellow, green, blue, purple, teal, pink
const WHEEL = ["dance", "drop", "conga", "guest", "freeze", "frenzy"], WHEEL_SPIN = 6500;
const rng = sd => { let a = (Number(sd) || 1) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const curEv = cls => { const e = cls && cls.party120 && cls.party120.ev; return e && e.k && EVS[e.k] ? e : null; };
// 🕺 the dance-off plan (the same on every screen, from the seed)
const DO_INTRO = 4000, DO_SHOW = 900, DO_COPY = 7000, DO_END = 7000;
function dancePlan(e) {
  const r = rng(e.sd), rounds = []; let t = Number(e.t) + DO_INTRO;
  [3, 4, 5].forEach((L, i) => { const seq = []; for (let j = 0; j < L; j++) seq.push(DMOVES[Math.floor(r() * 6)][0]); const show = t, copy = t + L * DO_SHOW + 700; rounds.push({ i, seq, show, copy, end: copy + DO_COPY }); t = copy + DO_COPY; });
  return { rounds, end: t, done: t + DO_END };
}
const evEnd = e => (e.k === "dance" ? dancePlan(e).done : Number(e.t) + EVS[e.k].ms);
const evLive = (e, now) => e && now < evEnd(e) && now > (e.w ? Number(e.w) : Number(e.t)) - 500;
function danceScore(e) {
  const { students, cls, me } = LAST, key = Number(e.t);
  return guestsOf(students, "120", cls).reduce((n, s) => { const d = (mine(s, "120", cls) || {}).dn, v = d && Number(d.t) === key ? Number(d.n) || 0 : 0;
    return n + (me && s.id === me.id && mineLocal && mineLocal.dnT === key ? Math.max(v, mineLocal.dn) : v); }, 0);
}
const danceGoal = () => Math.max(8, guestsOf(LAST.students, "120", LAST.cls).length * 9);
const bossHTML = (b, cls) => '<img class="pdboss' + (cls || "") + '" src="' + esc(b.img) + '" alt="">';
let EVT = null, evKey = "", evDone = {}, local = { pos: 0, round: -1, lim: {}, cg: false };
function evSync() {
  const el = roomEl(); if (!el || !LAST) return;
  const e = curEv(LAST.cls), now = Date.now(), live = evLive(e, now);
  if (!live) { if (evKey) { evKey = ""; const b = el.querySelector(".pev"); if (b) { b.innerHTML = ""; b.className = "pev"; } el.classList.remove("evon", "conga"); updateControls(); } clearInterval(EVT); EVT = null; return; }
  const key = e.k + ":" + e.t;
  if (evKey !== key) { evKey = key; local = { pos: 0, round: -1, lim: {}, cg: false }; el.classList.add("evon"); clearInterval(EVT); EVT = setInterval(() => { if (!roomEl()) { clearInterval(EVT); EVT = null; return; } evPaint(); }, 200); }
  evPaint();
}
function evPaint() {
  const el = roomEl(), box = el && el.querySelector(".pev"); if (!box || !LAST) return;
  const e = curEv(LAST.cls), now = Date.now();
  if (!evLive(e, now)) { evSync(); return; }
  const key = e.k + ":" + e.t;
  // 🎡 the wheel first (if she spun it)
  if (e.w && now < Number(e.t)) {
    const idx = WHEEL.indexOf(e.k), k = "wheel:" + e.t;
    if (box.dataset.k !== k) {
      box.dataset.k = k; box.className = "pev pwheelon";
      const turns = 6 * 360 + 30 + idx * 60;   // slice centers: 30°, 90°, … clockwise from the pointer
      box.innerHTML = '<div class="pwheel"><img src="' + A + 'party-wheel.webp" alt="">' + WHEEL.map((k, i) => { const a = (30 + i * 60) * Math.PI / 180; return '<b class="pwlab" style="left:' + (50.8 + Math.sin(a) * 25.5).toFixed(1) + "%;top:" + (49.5 - Math.cos(a) * 22.6).toFixed(1) + '%"><i>' + EVS[k].ic + "</i>" + EVS[k].t.replace(" ", "<br>") + "</b>"; }).join("") + '<i class="pwsel" style="--to:' + turns + 'deg;--ms:' + (WHEEL_SPIN - 900) + 'ms"></i></div><b class="pevsay">\u{1F3A1} Spinning the Party Games wheel…</b>';
      updateControls();
    }
    if (now > Number(e.t) - 900 && !box.dataset.shown) { box.dataset.shown = "1"; const s = box.querySelector(".pevsay"); if (s) s.innerHTML = EVS[e.k].ic + " " + EVS[e.k].t + "!"; boop(5); }
    return;
  }
  if (box.dataset.k !== key) { box.dataset.k = key; box.dataset.shown = ""; box.className = "pev ev-" + e.k; box.innerHTML = evStart(e); evOnce(e); updateControls(); }
  if (e.k === "dance") paintDance(e, box, now);
  else if (e.k === "freeze") paintFreeze(e, box, now);
  else { const l = box.querySelector("[data-evl]"); if (l) l.textContent = Math.max(0, Math.ceil((evEnd(e) - now) / 1000)) + "s"; }
}
function evStart(e) {
  const b = partyBoss(LAST.cls), tl = '<b class="pevtag">' + EVS[e.k].ic + " " + EVS[e.k].t + ' <span data-evl></span></b>';
  if (e.k === "dance") return '<div class="pdsign"><img src="' + A + 'party-danceoff.webp" alt=""><b>DANCE-OFF</b><img class="pdsbos" src="' + esc(b.img) + '" alt=""></div>' +
    '<div class="pdmeter"><span class="pdmc">\u{1F57A} Class</span><div class="pdbar"><i></i></div><span class="pdmb">' + esc(b.n) + "</span></div>" +
    '<div class="pdstage"><img class="pdpad" src="' + A + 'party-spotlight.webp" alt=""><i class="pdbeam"></i>' + bossHTML(b) + '<div class="pdcall"></div></div><b class="pevsay pdsay"></b><div class="pdseq"></div>';
  if (e.k === "conga") return tl + '<img class="pcgban" src="' + A + 'party-conga.webp" alt=""><b class="pcgword">CONGA LINE!</b><div class="pcgline">' + congaPets() + "</div>";
  if (e.k === "freeze") return tl + '<b class="pfzword">\u{1F483} KEEP DANCING!</b><b class="pevsay plsay">When the music stops, tap \u2744\uFE0F FREEZE! as fast as you can!</b>';
  if (e.k === "guest") { const c = guestOf(e); return tl + '<div class="pgdoor"><img class="pgdimg" src="' + A + 'party-guest.webp" alt="">' + (c ? '<img class="pgcre" src="' + esc(c.img) + '" alt="">' : "") + '</div><b class="pevsay pgsay">Who\u2019s at the door…?</b>'; }
  if (e.k === "frenzy") return tl + '<b class="pevsay">\u{1FA85} PIÑATA FRENZY! Every hit counts double!</b>';
  if (e.k === "drop") return tl + '<b class="pevsay">\u{1F388} BALLOON DROP! Tap the balloons!</b>';
  return tl;
}
function evOnce(e) {
  const key = e.k + ":" + e.t; if (evDone[key]) return; evDone[key] = true;
  boop(5);
  if (e.k === "drop" && LAST.me && !ROOM.watch && !ROOM.teacher) startDrop();
  if (e.k === "drop" && (ROOM.watch || ROOM.teacher)) { for (let i = 0; i < 4; i++) setTimeout(fakeDrop, i * 3500); }
  if (e.k === "guest") setTimeout(() => { const b = roomEl() && roomEl().querySelector(".pev.ev-guest"); if (!b) return; b.classList.add("open"); const c = guestOf(e), s = b.querySelector(".pgsay"); if (s && c) s.innerHTML = "\u{1F31F} Surprise guest: <b>" + esc(c.name) + "</b>! Show them your best moves!"; boop(5); }, 1800);
}
function guestOf(e) { const L = CREATURES.filter(c => c.rarity === "Legendary" && c.img && !c.event); if (!L.length) return null; return L[Math.floor(rng(e.sd)() * L.length)]; }
function congaPets() {
  const L = guestsOf(LAST.students, "120", LAST.cls).slice(0, 18);
  return (L.length ? L : []).map((s, i) => '<span class="pcgpet" style="--i:' + i + '">' + onPet(petHTML(companionOf(s)), partyCrown(companionOf(s))) + "</span>").join("");
}
function paintDance(e, box, now) {
  const P0 = dancePlan(e), R = P0.rounds.find(r => now >= r.show && now < r.end), say = box.querySelector(".pdsay"), call = box.querySelector(".pdcall"), seqEl = box.querySelector(".pdseq");
  const n = danceScore(e), goal = danceGoal(), bar = box.querySelector(".pdbar i"); if (bar) bar.style.width = Math.min(100, n / goal * 100) + "%";
  const boss = box.querySelector(".pdboss"), b = partyBoss(LAST.cls);
  let phase = now < P0.rounds[0].show ? "intro" : R ? (now < R.copy ? "show" : "copy") : "end";
  if (phase === "end" && n >= goal) phase = "win"; else if (phase === "end") phase = "lose";
  if (R && local.round !== R.i) { local.round = R.i; local.pos = 0; }
  const sig = phase + (R ? R.i : "") + (phase === "show" ? Math.floor((now - R.show) / DO_SHOW) : "") + (phase === "copy" ? ":" + local.pos : "");
  if (box.dataset.sig === sig) { if (phase === "copy" && say) say.dataset.l = Math.max(0, Math.ceil((R.end - now) / 1000)); if (phase === "copy" && say) say.querySelector("span") && (say.querySelector("span").textContent = say.dataset.l + "s"); return; }
  box.dataset.sig = sig;
  if (phase === "intro") { say.innerHTML = "\u{1F57A} " + esc(b.n) + " wants a DANCE-OFF! Watch the moves, then copy them!"; call.innerHTML = ""; seqEl.innerHTML = ""; }
  if (phase === "show") {
    const j = Math.min(R.seq.length - 1, Math.floor((now - R.show) / DO_SHOW)), mv = R.seq[j];
    say.innerHTML = "Round " + (R.i + 1) + " of 3 \u00b7 watch " + esc(b.n) + "!";
    call.innerHTML = '<img class="pdmove" src="' + A + "move-" + mv + '.webp" alt="">';
    if (boss) { boss.className = "pdboss bm-" + mv; void boss.offsetWidth; }
    seqEl.innerHTML = R.seq.map(() => "<i></i>").join("");
  }
  if (phase === "copy") {
    say.innerHTML = "Your turn! Copy the moves in order <span>" + Math.max(0, Math.ceil((R.end - now) / 1000)) + "s</span>";
    call.innerHTML = ""; if (boss) boss.className = "pdboss wait";
    seqEl.innerHTML = R.seq.map((m, k) => LAST.me && k < local.pos ? '<img class="ok" src="' + A + "move-" + m + '.webp" alt="">' : "<i></i>").join("");
  }
  if (phase === "win") {
    if (boss) { boss.className = "pdboss happy"; if (b.happy) boss.src = b.happy; }
    call.innerHTML = '<img class="pdgive" src="' + A + 'party-giveup.webp" alt=""><img class="pdtrophy" src="' + A + 'party-trophy.webp" alt="">';
    say.innerHTML = "\u{1F3C6} The class out-danced " + esc(b.n) + "! Everyone who danced gets +10 Comfort Points in their favor!"; seqEl.innerHTML = "";
    if (!local.won && LAST.me && mineLocal && mineLocal.dnT === Number(e.t) && mineLocal.dn > 0) { local.won = true; mineLocal.dnW = true; flush(); }
    candyRain();
  }
  if (phase === "lose") { if (boss) boss.className = "pdboss bm-spin"; call.innerHTML = ""; say.innerHTML = "\u{1F57A} " + esc(b.n) + " wins this time! (" + n + " / " + goal + " moves) Spin again for a rematch!"; seqEl.innerHTML = ""; }
}
function danceTap(mv) {
  const e = curEv(LAST.cls); if (!e || e.k !== "dance") return;
  const P0 = dancePlan(e), now = Date.now(), R = P0.rounds.find(r => now >= r.copy && now < r.end); const g = myGuest(); if (g) dance(g, mv);
  if (!R) return;
  if (local.round !== R.i) { local.round = R.i; local.pos = 0; }
  if (local.pos >= R.seq.length) return;
  if (mineLocal.dnT !== Number(e.t)) { mineLocal.dnT = Number(e.t); mineLocal.dn = 0; }
  if (R.seq[local.pos] === mv) { local.pos++; mineLocal.dn++; boop(2); if (local.pos === R.seq.length) { mineLocal.dn += 2; if (g) floatText(g, "\u{1F31F} PERFECT! +2"); } }
  else { boop(0); const b = roomEl() && roomEl().querySelector(".pdseq"); if (b) { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); } }
  const box = roomEl() && roomEl().querySelector(".pev"); if (box) { box.dataset.sig = ""; paintDance(e, box, now); }
  flush();
}
// ❄️ freeze dance: 3 freezes at random moments (the same on every screen); tap FREEZE! while it says FREEZE
const FZ_WIN = 1900;
function freezeTimes(e) { const r = rng(e.sd), out = []; let t = Number(e.t) + 2500; for (let i = 0; i < 3; i++) { t += 1800 + Math.floor(r() * 2600); out.push(t); t += FZ_WIN + 600; } return out; }
const fzNow = (e, now) => freezeTimes(e).findIndex(t => now >= t && now < t + FZ_WIN);
function paintFreeze(e, box, now) {
  const i = fzNow(e, now), el = roomEl(), w = box.querySelector(".pfzword");
  const l = box.querySelector("[data-evl]"); if (l) l.textContent = Math.max(0, Math.ceil((evEnd(e) - now) / 1000)) + "s";
  const key = i < 0 ? "go" : "fz" + i; if (box.dataset.fz === key) return; box.dataset.fz = key;
  if (el) el.classList.toggle("frozen", i >= 0);
  if (w) { w.textContent = i >= 0 ? "\u2744\uFE0F FREEZE!" : "\u{1F483} KEEP DANCING!"; w.classList.toggle("cold", i >= 0); w.classList.remove("pop"); void w.offsetWidth; w.classList.add("pop"); }
  if (i >= 0) boop(4);
}
function freezeTap() {
  const e = curEv(LAST.cls); if (!e || e.k !== "freeze") return;
  const now = Date.now(), i = fzNow(e, now), g = myGuest(), say = roomEl() && roomEl().querySelector(".plsay");
  if (i >= 0 && local.lim[i] == null) { local.lim[i] = true; const ms = now - freezeTimes(e)[i]; mineLocal.lb = (mineLocal.lb || 0) + 1; boop(3);
    if (g) { g.classList.add("iced"); setTimeout(() => g.classList.remove("iced"), 1500); floatText(g, "\u2744\uFE0F Frozen! " + (ms / 1000).toFixed(2) + "s"); }
    if (say) say.textContent = "\u2744\uFE0F Frozen in " + (ms / 1000).toFixed(2) + " seconds!"; flush(); bingoCheck(); }
  else if (i < 0) { boop(0); if (g) { dance(g, "wiggle"); floatText(g, "\u{1F606} Too early! Keep dancing!"); } }
}
// 🎯 party bingo (the card is different for every student; the middle is free)
const BINGO = [["mv10", "Dance 10 moves"], ["pop5", "Pop 5 balloons"], ["hit10", "Hit the piñata 10 times"], ["cheer", "Cheer for a solo"], ["solo", "Do a Spotlight Solo"], ["conga", "Join the conga line"], ["freeze", "Freeze in Freeze dance"], ["snack", "Grab a party snack"]];
function bingoCard(st) { const r = rng([...String(st.id)].reduce((n, ch) => n * 31 + ch.charCodeAt(0), 7)), L = BINGO.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } L.splice(4, 0, ["free", "Free!"]); return L; }
function bingoDone(st) {
  const x = mine(st, "120", LAST.cls) || {}, me = LAST.me && st.id === LAST.me.id, ml = me && mineLocal ? mineLocal : {};
  return { free: true, mv10: Math.max(Number(x.mn) || 0, ml.mn || 0) >= 10, pop5: Math.max(Number(x.pops) || 0, ml.pops || 0) >= 5, hit10: Math.max(Number(x.hits) || 0, ml.hits || 0) >= 10,
    cheer: !!x.ch || !!ml.cheerK, solo: !!x.solo, conga: !!x.cg, freeze: Math.max(Number(x.lb) || 0, ml.lb || 0) >= 1, snack: !!x.sn };
}
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
function bingoLines(st) { const c = bingoCard(st), d = bingoDone(st), on = c.map(q => !!d[q[0]]); return { on, lines: LINES.filter(l => l.every(i => on[i])).length, full: on.every(Boolean) }; }
function bingoHTML(st) {
  const c = bingoCard(st), b = bingoLines(st);
  return '<div class="pbingo"><img src="' + A + 'party-bingo.webp" alt=""><div class="pbgrid">' + c.map((q, i) => '<div class="pbsq' + (b.on[i] ? " on" : "") + '">' + (q[0] === "free" ? "" : "<span>" + esc(q[1]) + "</span>") + (b.on[i] && q[0] !== "free" ? '<img class="pbstamp" src="' + A + 'party-stamp.webp" alt="">' : "") + "</div>").join("") + "</div></div>" +
    '<p class="pmsg">' + (b.full ? "\u{1F31F} FULL CARD! +15 Comfort Points in your favor!" : b.lines ? "\u{1F389} BINGO! +5 Comfort Points in your favor. Fill the whole card for +15!" : "3 in a row = +5 Comfort Points. The whole card = +15!") + "</p>" +
    '<button class="btn gold" data-party="bingoclose">Back to the party</button>';
}
let lastLines = -1;
function bingoCheck() {
  if (!LAST || !LAST.me || !ROOM || ROOM.watch || ROOM.teacher) return;
  const b = bingoLines(LAST.me), n = b.full ? 9 : b.lines;
  if (lastLines >= 0 && n > lastLines) announce(b.full ? "\u{1F3AF} FULL BINGO CARD! +15 Comfort Points!" : "\u{1F3AF} BINGO! You got 3 in a row!");
  lastLines = n;
}
// extra Comfort Points in the VIP favor (balloons, bingo, the dance-off)
function favorExtras(st) {
  const x = mine(st, "120", LAST && LAST.cls || null) || {}, out = [], pops = Number(x.pops) || 0;
  if (pops >= 10) out.push(["\u{1F388}", pops + " balloon points", 20]); else if (pops >= 5) out.push(["\u{1F388}", pops + " balloon points", 10]); else if (pops >= 1) out.push(["\u{1F388}", pops + " balloon point" + (pops === 1 ? "" : "s"), 5]);
  const bl = bingoLines(st); if (bl.full) out.push(["\u{1F3AF}", "a full bingo card", 15]); else if (bl.lines) out.push(["\u{1F3AF}", "BINGO", 5]);
  if (x.dn && x.dn.w) out.push(["\u{1F3C6}", "beating " + partyBoss(LAST && LAST.cls).n + " in the dance-off", 10]);
  return out;
}
// 🎉 the confetti cannon (one per student with 150+ XP today)
function cannonFx(s) {
  const room = roomEl(); if (!room) return;
  const w = document.createElement("div"); w.className = "pcannon"; w.innerHTML = '<img src="' + A + 'party-cannon.webp" alt=""><b>\u{1F389} ' + esc(s.name || "") + " hit 150 XP!</b>";
  room.appendChild(w); setTimeout(() => w.remove(), 5200);
  boop(2);
  setTimeout(() => {   // 💥 BOOM: the cannon kicks back and blasts confetti out of its mouth, then it floats down
    if (!w.isConnected) return;
    w.classList.add("boom"); boop(5);
    const im = w.querySelector("img").getBoundingClientRect(), mx = im.left + im.width * 0.5, my = im.top + im.height * 0.12;
    const puff = document.createElement("i"); puff.className = "pcpuff"; puff.style.left = mx + "px"; puff.style.top = my + "px"; room.appendChild(puff); setTimeout(() => puff.remove(), 900);
    const C = ["#FF4FA3", "#FFD23F", "#4FD1FF", "#8B5CF6", "#4ADE80", "#FF8A3D", "#FFFFFF"], H = innerHeight, Wd = innerWidth;
    for (let k = 0; k < 140; k++) {
      const p = document.createElement("i"), kind = k % 7, c = C[k % C.length];
      p.className = "pconf " + (kind < 3 ? "sq" : kind < 5 ? "strip" : kind === 5 ? "dot" : "star");
      if (kind === 6) p.textContent = "\u2605"; else p.style.background = c; p.style.color = c;
      p.style.left = mx + "px"; p.style.top = my + "px"; room.appendChild(p);
      const ang = (-90 + (Math.random() * 70 - 35)) * Math.PI / 180, sp = 0.45 + Math.random() * 0.55, dx = Math.cos(ang) * sp * Wd * 0.75, dy = Math.sin(ang) * sp * my * 0.95;
      const fall = H * (0.45 + Math.random() * 0.45), drift = (Math.random() * 2 - 1) * Wd * 0.12, r = Math.random() * 1080 - 540, dur = 2600 + Math.random() * 1600;
      p.animate([{ transform: "translate(-50%,-50%) rotate(0deg) scale(.4)", opacity: 1, easing: "cubic-bezier(.1,.8,.3,1)" },
        { transform: "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) rotate(" + r * 0.4 + "deg) scale(1)", opacity: 1, offset: 0.25, easing: "cubic-bezier(.4,0,.8,.6)" },
        { transform: "translate(calc(-50% + " + (dx + drift * 0.8) + "px), calc(-50% + " + (dy + fall * 0.8) + "px)) rotate(" + r * 0.85 + "deg) scale(1)", opacity: 1, offset: 0.85 },
        { transform: "translate(calc(-50% + " + (dx + drift) + "px), calc(-50% + " + (dy + fall) + "px)) rotate(" + r + "deg) scale(1)", opacity: 0 }],
        { duration: dur, easing: "linear", fill: "forwards" });
      setTimeout(() => p.remove(), dur + 100);
    }
  }, 700);
}
function snackHTML() {
  const sn = snacksNow();
  return '<div class="psnack"><img class="pstable" src="' + A + 'party-snacktable.webp" alt="">' + sn.map((s, i) => '<button class="pstreat t' + i + '" data-party="snack" data-sn="' + esc(s.k) + '" title="' + esc(s.name) + '"><img src="' + esc(s.img) + '" alt="' + esc(s.name) + '"></button>').join("") + "</div>";
}
function teachBar() {
  const b = partyBoss(LAST && LAST.cls);
  return '<div class="pteach"><button class="btn gold small" data-party="ev" data-ev="wheel">\u{1F3A1} Spin the Party Games wheel</button>' +
    '<button class="btn small" data-party="ev" data-ev="dance">\u{1F57A} Dance-off vs ' + esc(b.n) + "</button>" +
    ["conga", "freeze", "drop", "guest", "frenzy"].map(k => '<button class="btn ghost small" data-party="ev" data-ev="' + k + '">' + EVS[k].ic + " " + EVS[k].t + "</button>").join("") + "</div>";
}
