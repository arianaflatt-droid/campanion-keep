/* ---------- 💇 The Nebble Salon (Planet JP, Nov 25) ----------
   Students sit one of their Nebbles in the styling chair and try on looks for FREE. 6 drawers:
   Hair tips (top of the head) · Eyeshadow · Blush (25 colors / 18 for cheeks, each Matte, Shimmer or Glitter) ·
   Lashes (10 mascara designs × 8 colors) · Freckles · Gems (6 designs × 8 shapes × 12 colors).
   They pick an option, the chair zooms in, and they put it on THEMSELVES with Ms. Ariana's tools: the comb for hair,
   the eyeshadow brush, the big blush brush, the mascara wand. Rub the glowing spots until the meter fills
   (gems: tap each glowing spot to stick a gem on). Finish / mascara color / gem shape + color swap right away once a piece is on.
   A whole look costs 15 Stardust, however many pieces. "Wash off" is free.
   Saved as planet.pets.o[key].m (nebmakeup.js), one write when they buy. Trying on is page-only (no saves). */
import { esc } from "./game.js?v=20261130zn";
import { freshSt, planetSave, planetNow, planetCtx } from "./safari.js?v=20261130zn";
import { ownedOf, nebHTML, NEB, petsOf } from "./pets.js?v=20261130zn";
import { MK, MK_COLORS, MKC, FINISHES, LASHES, LASH_COLORS, GEM_SHAPES, GEM_COLORS, GEM_DESIGNS, PART_KEYS, cheekOK, cleanLook, sameLook, lookHTML, paintZones } from "./nebmakeup.js?v=20261130zn";

export const LOOK_COST = 15;
const A = "assets/planet/";
const DRAWERS = [{ k: "t", name: "Hair tips" }, { k: "s", name: "Eyeshadow" }, { k: "l", name: "Lashes" }, { k: "b", name: "Blush" }, { k: "f", name: "Freckles" }, { k: "g", name: "Gems" }];
const SAY = {
  hi: ["Welcome to the Salon, darling! Pick a drawer and let’s get glam.", "Who’s in my chair today? Ooh, I have IDEAS.", "Sit, relax, sparkle. Try on anything, it’s free!"],
  go: { t: "Comb the top of the head!", s: "Brush the glowing spots above the eyes!", l: "Swipe the wand along the eyes!", b: "Brush the cheeks!", f: "Dab the freckles on the cheeks!", g: "Tap each glowing spot to stick on a gem!" },
  t: ["Fabulous tips!", "Ooh, that color POPS.", "Swish swish! Look at that fluff."],
  s: ["Stunning eyes!", "A little shimmer goes a long way.", "Ooh la la!"],
  l: ["Flutter flutter!", "Those lashes are everything."],
  b: ["Rosy cheeks, so cute!", "A little blush, a lot of happy."],
  f: ["Freckles! Adorable.", "Sprinkle sprinkle!"],
  g: ["Bling bling!", "Sparkling like a star!", "Gems make everything better."],
  swap: ["Ooh, even better!", "Love that switch!", "Gorgeous!"],
  off: ["All clean! A fresh start."], buy: ["Ta-da! Gorgeous!", "My best work yet!", "Pure sparkle!"] };
const pick = a => a[Math.floor(Math.random() * a.length)];
// how much rubbing each spot needs (in Nebble-widths of brushing). Gems: one tap each.
const NEED = { t: 1.5, s: 0.55, l: 0.45, b: 0.5, f: 0.4, g: 0.01 };
// Ms. Ariana's tools: picture, the point that touches the Nebble ([x, y] of the picture), width (cqw), tilt
const TOOLS = { t: { k: "comb", a: [0.333, 0.886], w: 26, r: -8 }, s: { k: "sbrush", a: [0.066, 0.494], w: 30, r: -35 },
  b: { k: "bbrush", a: [0.1, 0.498], w: 30, r: -32 }, f: { k: "sbrush", a: [0.066, 0.494], w: 28, r: -40 }, l: { k: "mascara", a: [0.092, 0.488], w: 28, r: -28 } };

/* ---------- page state (nothing here is saved until they buy) ---------- */
let who = null, drawer = "t", draft = {}, pend = { tf: "", sf: "", bf: "", lc: "black", l: "classic", gs: "heart", gc: "pink", g: "trio" }, line = null, tada = false, msg = null;
let active = null, prog = {}, burst = false, unzoom = false;   // active = { part, spec } while they are putting a piece on
const rer = () => { const c = planetCtx(); if (c && c.rerender) c.rerender(); };
const solid = c => (MKC[c] ? (MKC[c].sp ? "#FF7AC0" : MKC[c].c) : "#FF8FC8");
function drawerPic(k, c) {   // the drawer icons, drawn with code (no emoji)
  if (k === "t") return '<img src="' + MK + 'tool-comb.webp" alt="">';
  if (k === "s") return '<svg viewBox="0 0 40 40"><path d="M6 24c5-10 23-10 28 0" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/><ellipse cx="20" cy="27" rx="7" ry="6" fill="#2A2350"/><circle cx="22" cy="25" r="2" fill="#fff"/></svg>';
  if (k === "l") return '<img src="' + MK + 'lash-classic-black-l.webp" alt="">';
  if (k === "b") return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#FFE2C6"/><ellipse cx="12" cy="24" rx="5" ry="3.4" fill="' + c + '" opacity=".8"/><ellipse cx="28" cy="24" rx="5" ry="3.4" fill="' + c + '" opacity=".8"/><circle cx="15" cy="17" r="1.8" fill="#2A2350"/><circle cx="25" cy="17" r="1.8" fill="#2A2350"/></svg>';
  if (k === "f") return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#FFE2C6"/>' + [[11, 23], [14, 26], [9, 27], [29, 23], [26, 26], [31, 27]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.4" fill="' + c + '"/>').join("") + '<circle cx="15" cy="17" r="1.8" fill="#2A2350"/><circle cx="25" cy="17" r="1.8" fill="#2A2350"/></svg>';
  return '<img src="' + MK + "gem-" + pend.gs + "-" + pend.gc + '.webp" alt="">';
}
const pc = v => (v * 100).toFixed(2) + "%";
function mine(st) { const own = ownedOf(st); return Object.keys(own).filter(k => NEB[k]); }
function partOf(look, part) { const o = {}; PART_KEYS[part].forEach(k => { if (look[k] !== undefined) o[k] = look[k]; }); return o; }
function without(look, part) { const o = Object.assign({}, look); PART_KEYS[part].forEach(k => delete o[k]); return o; }

function toolHTML() {
  const p = active.part;
  if (p === "g") return '<span class="sltool gem" style="--tw:6cqw;--ax:50%;--ay:50%;--tr:0deg"><img src="' + MK + "gem-" + active.spec.gs + "-" + active.spec.gc + '.webp" alt=""></span>';
  const T = TOOLS[p], c = p === "l" ? (active.spec.lc && active.spec.lc !== "black" ? solid(active.spec.lc) : "#2A2440") : (MKC[active.spec[p]] || {}).c || "#FF8FC8";
  return '<span class="sltool t-' + T.k + '" style="--tw:' + T.w + "cqw;--ax:" + pc(T.a[0]) + ";--ay:" + pc(T.a[1]) + ";--tr:" + T.r + 'deg"><img src="' + MK + "tool-" + T.k + '.webp" alt=""><i class="sltint" style="background:' + c + '"></i></span>';
}
function seatHTML(k, o, look) {
  const happy = tada, src = "assets/pets/" + k + (happy ? "-happy" : "") + ".webp";
  if (!active) return nebHTML(k, { look, hat: o.h, cls: "nbbob", happy });
  // while painting: the rest of the look as normal + the new piece "wet" (it fades in as they brush)
  const wet = lookHTML(k, active.spec, src).replace(/data-z="(\w+)"([^>]*?)style="/g, (m0, z, mid) => 'data-z="' + z + '"' + mid + 'style="--p:' + (prog[z] || 0).toFixed(3) + ";");   // keeps what they brushed if the page redraws
  let h = nebHTML(k, { look: without(look, active.part), hat: o.h }).replace(/(<img class="nbimg"[^>]*>)/, "$1" + wet);
  h += paintZones(k, active.part, active.spec).map(([z, x, y, r]) => '<span class="slzone' + (active.part === "g" ? " gem" : "") + ((prog[z] || 0) >= 1 ? " done" : "") + '" data-zone="' + z + '" style="--p:' + (prog[z] || 0).toFixed(3) + ";left:" + pc(x) + ";top:" + pc(y) + ";width:" + pc(r * 2) + '"></span>').join("");
  return h;
}
function sceneHTML(k, o, look) {
  let h = '<div class="slscene' + (active ? " zoom" : unzoom ? " unzoom" : "") + '" style="background-image:url(' + MK + 'salon-bg.webp)"><div class="slzoom">';
  h += '<span class="slmirror"><span class="slmface">' + nebHTML(k, { look, hat: o.h }) + "</span></span>";
  h += '<span class="slseat">' + seatHTML(k, o, look) + (burst ? '<span class="slspark"><i></i><i></i><i></i><i></i><i></i><i></i></span>' : "") + "</span>";
  h += '<span class="slduck"><img src="' + MK + (tada ? "stylist-duck-cheer.webp" : "stylist-duck.webp") + '" alt="Stylist Duck"></span></div>';
  h += '<span class="slsay">' + esc(line || pick(SAY.hi)) + "</span>";
  if (active) h += toolHTML() + '<span class="slmeter"><i style="width:0%"></i></span><button class="slcancel" data-sl="cancel">Cancel</button>';
  if (tada) h += '<span class="sltada"><b>Ta-da!</b><small>' + esc(o.n) + " looks fabulous!</small></span>";
  return h + "</div>";
}
// one row of round color swatches
function swatches(list, cur, act) {
  return '<div class="slcolors">' + list.map(c => '<button class="slsw' + (cur === c.k ? " on" : "") + (c.sp ? " sp" : "") + '" data-sl="' + act + ":" + c.k + '" title="' + esc(c.name) + '"><span style="background:' + c.c + '"></span><small>' + esc(c.name) + "</small></button>").join("") + "</div>";
}
function finishRow(part, look) {
  const cur = look[part] ? look[part + "f"] || "m" : pend[part + "f"] || "m";
  return '<div class="slrow"><b>Finish</b>' + FINISHES.map(f => '<button class="slchip fin-' + f.k + (cur === f.k ? " on" : "") + '" data-sl="fin:' + part + ":" + f.k + '"><i></i>' + f.name + "</button>").join("") + "</div>";
}
function drawerBody(part, look) {
  const none = '<button class="slchip none' + (look[part] ? "" : " on") + '" data-sl="none:' + part + '">None</button>';
  if (part === "t" || part === "s") return '<p class="slsub">Pick a color, then brush it on' + none + "</p>" + swatches(MK_COLORS, look[part], "put:" + part) + finishRow(part, look);
  if (part === "b") return '<p class="slsub">Pick a blush, then brush it on' + none + "</p>" + swatches(MK_COLORS.filter(c => cheekOK(c.k)), look.b, "put:b") + finishRow("b", look);
  if (part === "f") return '<p class="slsub">Pick a freckle color, then dab it on' + none + "</p>" + swatches(MK_COLORS.filter(c => cheekOK(c.k)), look.f, "put:f");
  if (part === "l") {
    const lc = look.l ? look.lc || "black" : pend.lc;
    return '<p class="slsub">Pick lashes, then swipe them on' + none + '</p><div class="slpics">' + LASHES.map(d => '<button class="slpic lash' + (look.l === d.k ? " on" : "") + '" data-sl="put:l:' + d.k + '"><img src="' + MK + "lash-" + d.k + "-" + lc + '-l.webp" alt=""><small>' + d.name + "</small></button>").join("") + "</div>" +
      '<div class="slrow"><b>Mascara</b>' + LASH_COLORS.map(c => '<button class="slsw mini' + (lc === c ? " on" : "") + '" data-sl="lc:' + c + '" title="' + esc(MKC[c].name) + '"><span style="background:' + MKC[c].c + '"></span></button>').join("") + "</div>";
  }
  const gs = look.g ? look.gs : pend.gs, gc = look.g ? look.gc : pend.gc;
  return '<p class="slsub">Pick a gem design, then tap them on' + none + '</p><div class="slpics">' + GEM_DESIGNS.map(d => '<button class="slpic gd' + (look.g === d.k ? " on" : "") + '" data-sl="put:g:' + d.k + '">' + gemDesignPic(d.k, gs, gc) + "<small>" + d.name + "</small></button>").join("") + "</div>" +
    '<div class="slrow"><b>Shape</b>' + GEM_SHAPES.map(s => '<button class="slgem' + (gs === s.k ? " on" : "") + '" data-sl="gs:' + s.k + '" title="' + s.name + '"><img src="' + MK + "gem-" + s.k + "-" + gc + '.webp" alt=""></button>').join("") + "</div>" +
    '<div class="slrow"><b>Color</b>' + GEM_COLORS.map(c => '<button class="slgem' + (gc === c ? " on" : "") + '" data-sl="gc:' + c + '" title="' + c + '"><img src="' + MK + "gem-round-" + c + '.webp" alt=""></button>').join("") + "</div>";
}
// a tiny face showing where each gem design goes
function gemDesignPic(d, gs, gc) {
  const P = { trio: [[22, 64], [30, 70], [38, 64], [62, 64], [70, 70], [78, 64]], under: [[22, 58], [30, 60], [38, 58], [62, 58], [70, 60], [78, 58]], corner: [[16, 46], [84, 46]],
    tuft: [[50, 16]], freck: [[24, 66], [30, 62], [36, 67], [64, 67], [70, 62], [76, 66]], brow: [[22, 32], [30, 29], [38, 32], [62, 32], [70, 29], [78, 32]] }[d];
  const s = d === "tuft" ? 22 : d === "corner" ? 16 : 11;
  return '<span class="slgface"><i class="e l"></i><i class="e r"></i>' + P.map(([x, y]) => '<img src="' + MK + "gem-" + gs + "-" + gc + '.webp" alt="" style="left:' + x + "%;top:" + y + "%;width:" + s + '%">').join("") + "</span>";
}
export function salonHTML(st, cls, open) {
  st = freshSt(st);
  const ks = mine(st), own = ownedOf(st), dust = Number(((st && st.planet) || {}).dust) || 0;
  let h = '<div class="card slcard">';
  if (!ks.length) return h + '<div class="slscene" style="background-image:url(' + MK + 'salon-bg.webp)"><span class="slduck"><img src="' + MK + 'stylist-duck.webp" alt=""></span><span class="slsay">No Nebble yet? Adopt one at the Adoption Center, then come get glam!</span></div></div>';
  if (!who || !own[who]) who = (petsOf(st).buddy && own[petsOf(st).buddy]) ? petsOf(st).buddy : ks[0];
  const o = own[who], saved = cleanLook(o.m);
  if (!(who in draft)) draft[who] = Object.assign({}, saved || {});
  const look = draft[who], changed = !sameLook(look, saved), empty = !cleanLook(look);
  h += sceneHTML(who, o, look);
  h += '<div class="slpanel"><div class="slwho">' + ks.map(k => '<button class="slpick' + (k === who ? " on" : "") + '" data-sl="who:' + k + '" title="' + esc(own[k].n) + '">' + nebHTML(k, { look: k === who ? look : own[k].m, hat: own[k].h }) + "<small>" + esc(own[k].n) + "</small></button>").join("") + "</div>";
  h += '<div class="sldrawers">' + DRAWERS.map(d => '<button class="sldrawer' + (drawer === d.k ? " on" : "") + '" data-sl="dr:' + d.k + '">' + drawerPic(d.k, look[d.k] && MKC[look[d.k]] ? solid(look[d.k]) : "#FF8FC8") + "<span>" + d.name + "</span>" + (look[d.k] ? '<i class="sldot"></i>' : "") + "</button>").join("") + "</div>";
  h += '<div class="sldrawerbody">' + drawerBody(drawer, look) + "</div>";
  h += '<div class="slbuy">';
  if (active) h += '<span class="slhint">' + (active.part === "g" ? "Tap each glowing spot to stick on a gem!" : "Rub the " + (active.part === "t" ? "comb" : active.part === "l" ? "wand" : "brush") + " on the glowing spots until they’re all done!") + "</span>";
  else if (!open) h += '<p class="small muted">Come back while Planet JP is open to buy a look. Trying on is always free!</p>';
  else if (changed && !empty) h += '<button class="btn gold slbuybtn" data-sl="buy"' + (dust >= LOOK_COST ? "" : " disabled") + '><img src="' + A + 'stardust.webp" alt="">Keep this look · ' + LOOK_COST + "</button>" +
    (dust >= LOOK_COST ? "" : '<span class="small muted">You need ' + (LOOK_COST - dust) + " more Stardust.</span>");
  else if (saved && !changed) h += '<span class="slkept">' + esc(o.n) + " is wearing this look!</span>";
  else h += '<span class="small muted">Pick a drawer, pick a style, then put it on. Trying on is free!</span>';
  if (changed && !active) h += '<button class="btn ghost small" data-sl="undo">Start over</button>';
  if (saved && !active) h += '<button class="btn ghost small" data-sl="wash">Wash off (free)</button>';
  h += '<span class="sldust"><img src="' + A + 'stardust.webp" alt=""><b>' + dust + "</b></span></div>";
  if (msg) h += '<p class="small" style="margin:6px 0 0;color:' + (msg.bad ? "#B3261E" : "#1C7A43") + '">' + esc(msg.text) + "</p>";
  return h + "</div></div>";
}

/* ---------- brushing (all on the page, no re-render until a piece is finished) ---------- */
let down = false, last = null, sparkAt = 0;
function zonesNow() { return active ? paintZones(who, active.part, active.spec) : []; }
function moveTool(ev) {
  const sc = document.querySelector(".slscene.zoom"), tool = sc && sc.querySelector(".sltool"); if (!tool) return;
  const r = sc.getBoundingClientRect();
  tool.style.left = (ev.clientX - r.left) + "px"; tool.style.top = (ev.clientY - r.top) + "px"; tool.classList.add("on");
  tool.classList.toggle("rub", down);
}
function fleck(ev, c) {
  const sc = document.querySelector(".slscene.zoom"); if (!sc) return; const sr = sc.getBoundingClientRect(), s = document.createElement("i");
  s.className = "slfleck"; s.style.left = (ev.clientX - sr.left) + "px"; s.style.top = (ev.clientY - sr.top) + "px"; s.style.setProperty("--tc", c);
  s.style.setProperty("--dx", (Math.random() * 60 - 30).toFixed(0) + "px"); s.style.setProperty("--dy", (-20 - Math.random() * 30).toFixed(0) + "px");
  sc.appendChild(s); setTimeout(() => s.remove(), 700);
}
function rub(ev, tap) {
  const neb = document.querySelector(".slscene.zoom .slseat .neb"); if (!neb || !active) return;
  const part = active.part, r = neb.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
  const d = tap ? (part === "g" ? 1 : 0.12 * NEED[part]) : part === "g" ? 0 : last ? Math.hypot(x - last[0], y - last[1]) : 0; last = [x, y];
  if (d > 0.3 && part !== "g") return;   // a jump (finger lifted somewhere else), not a brush stroke
  let hit = false;
  zonesNow().forEach(([z, zx, zy, zr]) => {
    if (Math.hypot(x - zx, y - zy) > zr * (part === "g" ? 1.6 : 1.25) || (prog[z] || 0) >= 1) return;
    if (part === "g" && !tap) return;
    hit = true; prog[z] = Math.min(1, (prog[z] || 0) + (part === "g" ? 1 : d / NEED[part]));
    const p = prog[z].toFixed(3);
    neb.querySelectorAll(part === "t" ? '[data-z="t"]' : '[data-z="' + z + '"]').forEach(e => { e.style.setProperty("--p", p); if (part === "g") e.classList.add("pop"); });
    const ring = neb.parentNode.querySelector('.slzone[data-zone="' + z + '"]'); if (ring) { ring.style.setProperty("--p", p); if (prog[z] >= 1) ring.classList.add("done"); }
  });
  const zs = zonesNow(), tot = zs.reduce((a, [z]) => a + (prog[z] || 0), 0) / zs.length;
  const m = document.querySelector(".slmeter i"); if (m) m.style.width = (tot * 100).toFixed(0) + "%";
  if (hit && (part === "g" || Date.now() - sparkAt > 90)) { sparkAt = Date.now(); const c = part === "l" ? "#fff" : part === "g" ? "#fff" : solid(active.spec[part]); fleck(ev, c); if (part === "g") { fleck(ev, "#FFF3A6"); fleck(ev, c); } }
  if (tot >= 1) finish();
}
function finish() {
  const part = active.part, d = draft[who] = draft[who] || {};
  PART_KEYS[part].forEach(k => delete d[k]); Object.assign(d, active.spec);
  active = null; prog = {}; down = false; last = null; burst = true; unzoom = true; line = pick(SAY[part]);
  rer();   // the sparkles burst while still zoomed in, then the chair zooms back out so they see the whole look in the mirror
  setTimeout(() => { unzoom = false; }, 1400);
  setTimeout(() => { burst = false; }, 1600);
}
function start(part, spec) {
  active = { part, spec }; prog = {}; tada = false; msg = null; line = SAY.go[part];
  const was = !!document.querySelector(".slscene.zoom"); rer();
  if (was) { const z = document.querySelector(".slscene.zoom .slzoom"); if (z) z.style.animation = "none"; }   // already zoomed in (switching): don't zoom again
}
function swap(fields) {   // change the finish / mascara color / gem shape or color of a piece that's already on (no brushing needed)
  Object.assign(draft[who], fields); burst = true; line = pick(SAY.swap); rer(); setTimeout(() => { burst = false; }, 1200);
}
if (typeof document !== "undefined") {
  document.addEventListener("pointerdown", ev => { if (!active || !ev.target.closest(".slscene.zoom") || ev.target.closest("button")) return; down = true; last = null; ev.preventDefault(); moveTool(ev); rub(ev, true); });
  document.addEventListener("pointermove", ev => { if (!active) return; if (ev.target.closest && ev.target.closest(".slscene.zoom")) moveTool(ev); if (down) rub(ev); });
  addEventListener("pointerup", () => { down = false; last = null; const t = document.querySelector(".sltool"); if (t) t.classList.remove("rub"); });
}

function buy() {
  const c = planetCtx(); if (!c || !c.st) return;
  const pl = planetNow(), look = cleanLook(draft[who]); if (!look) return;
  if ((Number(pl.dust) || 0) < LOOK_COST) { msg = { text: "Not enough Stardust yet. A look costs " + LOOK_COST + ".", bad: true }; return rer(); }
  const pets = JSON.parse(JSON.stringify(pl.pets || {})); if (!pets.o || !pets.o[who]) return;
  pets.o[who].m = look; pl.pets = pets; pl.dust = (Number(pl.dust) || 0) - LOOK_COST;
  planetSave(pl); msg = null; tada = true; line = pick(SAY.buy); rer();
  setTimeout(() => { tada = false; rer(); }, 3200);
}
function wash() {
  const pl = planetNow(), pets = JSON.parse(JSON.stringify(pl.pets || {})); if (!pets.o || !pets.o[who] || !pets.o[who].m) return;
  if (typeof confirm === "function" && !confirm("Wash off " + pets.o[who].n + "’s look? It’s free, but you’d need to buy a look again to get it back.")) return;
  delete pets.o[who].m; pl.pets = pets; planetSave(pl); draft[who] = {}; line = pick(SAY.off); msg = null; rer();
}
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const t = ev.target.closest && ev.target.closest("[data-sl]"); if (!t) return;
  const [a, k, x] = t.dataset.sl.split(":"), look = draft[who] = draft[who] || {};
  if (a === "who") { who = k; tada = false; active = null; prog = {}; line = null; msg = null; return rer(); }
  if (a === "dr") { drawer = k; if (active && active.part !== k) { active = null; prog = {}; line = null; } return rer(); }
  if (a === "cancel") { active = null; prog = {}; line = null; return rer(); }
  if (a === "none") { PART_KEYS[k].forEach(f => delete look[f]); active = null; prog = {}; line = null; return rer(); }
  if (a === "put") {   // the main choice: brush it on
    if (k === "l") { pend.l = x; return start("l", { l: x, lc: look.l ? look.lc || "black" : pend.lc }); }
    if (k === "g") { pend.g = x; return start("g", { g: x, gs: look.g ? look.gs : pend.gs, gc: look.g ? look.gc : pend.gc }); }
    const spec = { [k]: x }; if (k !== "f") { const f = look[k] ? look[k + "f"] : pend[k + "f"]; if (f && f !== "m") spec[k + "f"] = f; }
    return start(k, spec);
  }
  if (a === "fin") { pend[k + "f"] = x === "m" ? "" : x; if (active && active.part === k) { if (x === "m") delete active.spec[k + "f"]; else active.spec[k + "f"] = x; return rer(); }
    if (look[k]) { if (x === "m") { delete look[k + "f"]; return swap({}); } return swap({ [k + "f"]: x }); } return rer(); }
  if (a === "lc") { pend.lc = k; if (active && active.part === "l") { active.spec.lc = k; return rer(); } if (look.l) return swap({ lc: k }); return rer(); }
  if (a === "gs" || a === "gc") { pend[a] = k; if (active && active.part === "g") { active.spec[a] = k; return rer(); } if (look.g) return swap({ [a]: k }); return rer(); }
  if (a === "undo") { draft[who] = Object.assign({}, cleanLook((ownedOf(freshSt(planetCtx().st))[who] || {}).m) || {}); active = null; line = null; return rer(); }
  if (a === "buy") return buy();
  if (a === "wash") return wash();
});
