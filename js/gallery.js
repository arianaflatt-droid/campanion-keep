/* ---------- 🎨 Cosmic Art Studio + Star Gallery (Planet JP, Nov 30, Ms. Ariana) ----------
   Studio: draw on a canvas (brush in 3 sizes, eraser, paint bucket, color stamps, undo, start over) and save the picture.
   Star Gallery: each student's OWN wall of 6 frames (drawings + Duck Fashion Studio looks). Only the student and Ms. Ariana see it.
   Saved pieces live in their own docs (db.js gallery/{sid}_{slot}), read ONLY when the gallery opens: 1 read per saved piece,
   1 write per save. Nothing is added to the student's main record, so page loads cost nothing extra. */
import { esc } from "./game.js?v=20261130zn";
import { planetCtx } from "./safari.js?v=20261130zn";
import { PREVIEW, GAL_SLOTS, galFor, galSave, galDel } from "./db.js?v=20261130zn";
import { drawLook } from "./fashion.js?v=20261130zn";

const A = "assets/planet/gallery/";
const W = 800, H = 600;
export const COLORS = ["#FF3B6B", "#FF7A1A", "#FFC21A", "#FFE45C", "#8BE04A", "#2EC27E", "#2AB7E0", "#2A6BE0", "#7A3CFF", "#C14CE0", "#FF8FC8", "#8B5A2B", "#FFFFFF", "#C9C9D6", "#6B6B80", "#111111", "rainbow"];
// stamps: a plain black shape on white (assets/planet/gallery/stamp-<k>.webp); until it's uploaded, the emoji's outline is used
export const STAMPS = [["star", "⭐"], ["heart", "❤️"], ["planet", "\u{1FA90}"], ["rocket", "\u{1F680}"], ["moon", "\u{1F319}"], ["comet", "☄️"],
  ["ufo", "\u{1F6F8}"], ["alien", "\u{1F47D}"], ["duck", "\u{1F986}"], ["sparkle", "✨"], ["paw", "\u{1F43E}"], ["snowflake", "❄️"]];
const SIZES = [["S", 6], ["M", 16], ["L", 34]];

const G = { sid: null, items: null, loading: false, view: "wall", tool: "brush", color: "#7A3CFF", size: 16, stamp: "star", stampSize: 110,
  pick: null, pending: null, name: "", view1: null, msg: "", busy: false };
let cv = null, cx = null, undo = [], hue = 0, lookBusy = false;
const rer = () => { const c = planetCtx(); if (c && c.rerender) c.rerender(); };
const img = (f, alt, cls, fb) => '<img class="' + (cls || "") + '" src="' + A + f + '.webp" alt="' + (alt || "") + '"' + (fb ? ' onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'' + (cls || "") + ' emo\',textContent:\'' + fb + '\'}))"' : "") + ">";
const bySlot = () => { const m = {}; (G.items || []).forEach(x => { m[x.slot] = x; }); return m; };
const firstFree = () => { const m = bySlot(); for (let i = 0; i < GAL_SLOTS; i++) if (!m[i]) return i; return -1; };

function load(st) {
  if (G.sid === st.id && (G.items || G.loading)) return;
  G.sid = st.id; G.items = null; G.loading = true;
  galFor(st.id).then(L => { G.items = (L || []).filter(x => x && x.img); }).catch(() => { G.items = []; G.msg = "Couldn’t open your gallery right now. Try again later."; }).finally(() => { G.loading = false; rer(); });
}

/* ---------- the canvas (kept between page redraws, so a picture in progress is never lost) ---------- */
function canvasEl() {
  if (cv) return cv;
  cv = document.createElement("canvas"); cv.width = W; cv.height = H; cv.className = "galcv"; cx = cv.getContext("2d", { willReadFrequently: true });
  cx.fillStyle = "#fff"; cx.fillRect(0, 0, W, H);
  let down = false, last = null;
  const pt = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * W, (ev.clientY - r.top) / r.height * H]; };
  cv.addEventListener("pointerdown", ev => { ev.preventDefault(); const p = pt(ev); push();
    if (G.tool === "bucket") { fill(p[0] | 0, p[1] | 0); return; }
    if (G.tool === "stamp") { stampAt(p); return; }
    down = true; last = p; try { cv.setPointerCapture(ev.pointerId); } catch (e) {} line(p, p); });
  cv.addEventListener("pointermove", ev => { if (!down) return; const p = pt(ev); line(last, p); last = p; });
  const up = () => { down = false; last = null; };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up); cv.addEventListener("pointerleave", up);
  cv.style.touchAction = "none";
  return cv;
}
const colorNow = () => { if (G.color !== "rainbow") return G.color; hue = (hue + 4) % 360; return "hsl(" + hue + ",95%,55%)"; };
function line(a, b) {
  cx.save(); cx.lineCap = cx.lineJoin = "round"; cx.lineWidth = G.size; cx.strokeStyle = G.tool === "eraser" ? "#fff" : colorNow();
  cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0] + 0.01, b[1]); cx.stroke(); cx.restore();
}
function push() { try { undo.push(cx.getImageData(0, 0, W, H)); if (undo.length > 15) undo.shift(); } catch (e) {} }
function hexRGB(c) {
  const t = document.createElement("canvas").getContext("2d"); t.fillStyle = c; t.fillRect(0, 0, 1, 1); const d = t.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
}
// paint bucket: fills the touching area of about the same color
function fill(x, y) {
  const im = cx.getImageData(0, 0, W, H), d = im.data, i0 = (y * W + x) * 4, t = [d[i0], d[i0 + 1], d[i0 + 2]], c = hexRGB(colorNow()), TOL = 60;
  if (Math.abs(t[0] - c[0]) + Math.abs(t[1] - c[1]) + Math.abs(t[2] - c[2]) < 8) return;
  const same = i => Math.abs(d[i] - t[0]) + Math.abs(d[i + 1] - t[1]) + Math.abs(d[i + 2] - t[2]) <= TOL, seen = new Uint8Array(W * H), st = [x, y];
  while (st.length) { const yy = st.pop(), xx = st.pop(); let l = xx; while (l > 0 && !seen[yy * W + l - 1] && same((yy * W + l - 1) * 4)) l--;
    let up = false, dn = false;
    for (let k = l; k < W; k++) { const p = yy * W + k; if (seen[p] || !same(p * 4)) break; seen[p] = 1; d[p * 4] = c[0]; d[p * 4 + 1] = c[1]; d[p * 4 + 2] = c[2]; d[p * 4 + 3] = 255;
      if (yy > 0) { const q = p - W; if (!seen[q] && same(q * 4)) { if (!up) { st.push(k, yy - 1); up = true; } } else up = false; }
      if (yy < H - 1) { const q = p + W; if (!seen[q] && same(q * 4)) { if (!dn) { st.push(k, yy + 1); dn = true; } } else dn = false; } } }
  cx.putImageData(im, 0, 0);
}
// a stamp's shape (alpha mask): the uploaded black-on-white picture, or the emoji's outline until then
const MASK = {};
function mask(k) {
  if (MASK[k]) return Promise.resolve(MASK[k]);
  return new Promise(ok => { const im = new Image(); im.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 240; const x = c.getContext("2d", { willReadFrequently: true });
      x.fillStyle = "#fff"; x.fillRect(0, 0, 240, 240); const s = 220 / Math.max(im.width, im.height); x.drawImage(im, 120 - im.width * s / 2, 120 - im.height * s / 2, im.width * s, im.height * s);
      const d = x.getImageData(0, 0, 240, 240); for (let i = 0; i < d.data.length; i += 4) { const lum = (d.data[i] + d.data[i + 1] + d.data[i + 2]) / 3; d.data[i + 3] = Math.max(0, Math.min(255, (230 - lum) * 1.4)); d.data[i] = d.data[i + 1] = d.data[i + 2] = 0; }
      x.putImageData(d, 0, 0); ok(MASK[k] = c); };
    im.onerror = () => { const c = document.createElement("canvas"); c.width = c.height = 240; const x = c.getContext("2d"); x.font = "190px serif"; x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText((STAMPS.find(s => s[0] === k) || [0, "⭐"])[1], 120, 128); ok(MASK[k] = c); };
    im.src = A + "stamp-" + k + ".webp"; });
}
async function stampAt(p) {
  const m = await mask(G.stamp), z = G.stampSize, c = document.createElement("canvas"); c.width = c.height = 240; const x = c.getContext("2d");
  x.drawImage(m, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = colorNow(); x.fillRect(0, 0, 240, 240);
  cx.drawImage(c, p[0] - z / 2, p[1] - z / 2, z, z);
}
function picOf(c, maxLen) { for (const q of [0.85, 0.72, 0.6, 0.45]) { let u = c.toDataURL("image/webp", q); if (!/^data:image\/webp/.test(u)) u = c.toDataURL("image/jpeg", q); if (u.length < maxLen) return u; } return c.toDataURL("image/jpeg", 0.35); }

/* ---------- page ---------- */
export function galleryHTML(st, cls, open) {
  if (!st) return ""; load(st);
  const m = bySlot(), n = Object.keys(m).length, duck = G.pending ? "artist-duck-point" : G.view === "studio" ? "artist-duck-point" : n ? "artist-duck-cheer" : "artist-duck-point";
  const say = G.msg || (G.pending ? "Ooh, beautiful! Tap a frame to hang it in your gallery." : G.view === "studio" ? "Pick a color and a tool, then make something out of this world!" :
    n ? "Welcome to your <b>Star Gallery</b>! You have <b>" + n + " of " + GAL_SLOTS + "</b> frames filled. Only you and Ms. Ariana can see it." : "Your <b>Star Gallery</b> is empty! Make art in the <b>Art Studio</b>, or save a look from the <b>Fashion Studio</b>.");
  let h = '<div class="card galcard"><div class="galhead">' + img("gallery-building", "", "galbld") + '<div class="galhtxt"><h2>\u{1F3A8} Cosmic Art Studio</h2><p class="lede">' + say + "</p></div>" + img(duck, "Artist Duck", "galduck") + "</div>" +
    '<div class="galtabs"><button class="' + (G.view === "wall" ? "on" : "") + '" data-gal="v:wall">\u{1F5BC}️ My Star Gallery <small>' + n + "/" + GAL_SLOTS + '</small></button><button class="' + (G.view === "studio" ? "on" : "") + '" data-gal="v:studio">\u{1F58C}️ Art Studio</button></div>';
  if (G.view === "studio" && !G.pending) h += studioHTML(open); else h += wallHTML(m, open);
  G.msg = "";
  setTimeout(mount, 0);
  return h + "</div>";
}
function wallHTML(m, open) {
  const P = [[29.7, 24], [50.4, 24], [71.2, 24], [29.7, 55], [50.4, 55], [71.2, 55]];
  let h = (G.pending ? '<div class="galpend"><img src="' + G.pending.img + '" alt=""><span><b>Where should it go?</b><br>Tap an empty frame, or a full one to replace it.</span><button class="btn ghost small" data-gal="cancel">Cancel</button></div>' : "") +
    '<div class="galwall' + (G.pending ? " picking" : "") + '" style="background-image:url(' + A + 'gallery-wall.webp)">';
  if (G.items == null) h += '<p class="galload">Opening your gallery…</p>';
  else for (let i = 0; i < GAL_SLOTS; i++) { const x = m[i];
    h += '<button class="galframe' + (x ? " has" : " empty") + '" style="left:' + P[i][0] + "%;top:" + P[i][1] + '%" data-gal="f:' + i + '" aria-label="' + (x ? esc(x.name || "Art") : "Empty frame") + '">' +
      (x ? '<span class="galpic"><img src="' + x.img + '" alt=""></span>' : '<span class="galpic galnone">' + img("gallery-empty", "", "galemp", "➕") + "</span>") +
      '<span class="galplq" style="background-image:url(' + A + 'gallery-plaque.webp)">' + esc(x ? x.name || (x.kind === "look" ? "Fashion look" : "My art") : "Empty") + "</span></button>"; }
  h += "</div>";
  if (G.view1 != null && m[G.view1] && !G.pending) { const x = m[G.view1];
    h += '<div class="galview" role="dialog" aria-label="Your art"><div class="galvbox"><img src="' + x.img + '" alt=""><h3>' + esc(x.name || (x.kind === "look" ? "Fashion look" : "My art")) + "</h3>" +
      '<p class="small muted">' + (x.kind === "look" ? "\u{1F457} From the Fashion Studio" : "\u{1F58C}️ Made in the Art Studio") + (x.at ? " · " + new Date(x.at).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "") + "</p>" +
      '<div class="row" style="gap:8px;justify-content:center;">' + (open && !PREVIEW ? '<button class="btn ghost" data-gal="del:' + G.view1 + '">' + img("ic-trash", "", "galbi") + " Take it down</button>" : "") + '<button class="btn gold" data-gal="close">Close</button></div></div></div>'; }
  return h;
}
function studioHTML(open) {
  const T = (k, ic, lab, fb) => '<button class="galtool' + (G.tool === k ? " on" : "") + '" data-gal="t:' + k + '" title="' + lab + '">' + img(ic, lab, "galti", fb) + "<small>" + lab + "</small></button>";
  let h = '<div class="galstudio" style="background-image:url(' + A + 'studio-bg.webp)"><div class="galtools">' +
    T("brush", "ic-brush", "Brush", "\u{1F58C}️") + T("eraser", "ic-eraser", "Eraser", "\u{1F9FD}") + T("bucket", "ic-bucket", "Fill", "\u{1FAA3}") + T("stamp", "ic-stamp", "Stamps", "⭐") +
    '<button class="galtool" data-gal="undo" title="Undo">' + img("ic-undo", "Undo", "galti", "↩️") + "<small>Undo</small></button>" +
    '<button class="galtool" data-gal="clear" title="Start over">' + img("ic-trash", "Start over", "galti", "\u{1F5D1}️") + "<small>Start over</small></button></div>" +
    '<div class="galmain"><div class="galhost" id="galHost"></div>' +
    '<div class="galcolors">' + COLORS.map(c => '<button class="galsw' + (G.color === c ? " on" : "") + (c === "rainbow" ? " rb" : "") + '" style="' + (c === "rainbow" ? "" : "background:" + c) + '" data-gal="c:' + c + '" aria-label="' + (c === "rainbow" ? "Rainbow" : c) + '"></button>').join("") + "</div>" +
    (G.tool === "stamp" ? '<div class="galstamps">' + STAMPS.map(([k, e]) => '<button class="galst' + (G.stamp === k ? " on" : "") + '" data-gal="s:' + k + '" title="' + k + '">' + img("stamp-" + k, k, "galsti", e) + "</button>").join("") +
        '<label class="galsz">Size <input type="range" min="40" max="260" step="10" value="' + G.stampSize + '" data-galsz="1"></label></div>'
      : G.tool === "bucket" ? '<p class="galhint">Tap an area to fill it with your color.</p>'
      : '<div class="galsizes">' + SIZES.map(([l, v]) => '<button class="' + (G.size === v ? "on" : "") + '" data-gal="z:' + v + '"><i style="width:' + Math.max(6, v / 1.3) + "px;height:" + Math.max(6, v / 1.3) + 'px"></i>' + l + "</button>").join("") + "</div>") +
    '<div class="galsave"><input id="galName" maxlength="24" placeholder="Name your art (optional)" value="' + esc(G.name) + '">' +
      (open && !PREVIEW ? '<button class="btn gold" data-gal="save">' + img("ic-save", "", "galbi") + " Hang it in my gallery</button>" : '<span class="small muted">' + (PREVIEW ? "Teacher preview: nothing is saved." : "Planet JP is closed. You can still draw, and save next time!") + "</span>") + "</div></div></div>";
  return h;
}
function mount() { const host = document.getElementById("galHost"); if (host && !host.contains(canvasEl())) host.appendChild(canvasEl()); }

/* ---------- actions ---------- */
async function put(slot) {
  const c = planetCtx(), st = c && c.st, P = G.pending; if (!st || !P || G.busy) return;
  G.busy = true; G.msg = "Hanging it up…"; rer();
  try { await galSave(st.id, slot, { kind: P.kind, img: P.img, name: P.name || "" });
    G.items = (G.items || []).filter(x => x.slot !== slot).concat([{ id: st.id + "_" + slot, slot, kind: P.kind, img: P.img, name: P.name || "", at: new Date().toISOString() }]);
    G.pending = null; G.view = "wall"; G.msg = "\u{1F389} It’s in your Star Gallery!";
    if (P.kind === "draw") { push(); cx.fillStyle = "#fff"; cx.fillRect(0, 0, W, H); undo = []; G.name = ""; }
  } catch (e) { G.msg = "Couldn’t save it — " + (e.code || e.message); }
  G.busy = false; rer();
}
function startPending(P) { G.pending = P; G.view = "wall"; const f = firstFree(); if (f >= 0 && G.items) { put(f); return; } rer(); }
if (typeof document !== "undefined") {
  document.addEventListener("click", ev => {
    const b = ev.target.closest && ev.target.closest("[data-gal]"); if (!b) return;
    const [a, x] = b.dataset.gal.split(/:(.*)/s);
    if (a === "v") { G.view = x; G.view1 = null; return rer(); }
    if (a === "t") { G.tool = x; return rer(); }
    if (a === "c") { G.color = x; if (G.tool === "eraser") G.tool = "brush"; return rer(); }
    if (a === "z") { G.size = Number(x) || 16; if (G.tool !== "eraser") G.tool = "brush"; return rer(); }
    if (a === "s") { G.stamp = x; G.tool = "stamp"; return rer(); }
    if (a === "undo") { const u = undo.pop(); if (u) cx.putImageData(u, 0, 0); return; }
    if (a === "clear") { if (!confirm("Start over with a blank page?")) return; push(); cx.fillStyle = "#fff"; cx.fillRect(0, 0, W, H); return; }
    if (a === "save" && (G.busy || G.pending)) return;
    if (a === "save") { const nm = document.getElementById("galName"); G.name = nm ? String(nm.value || "").trim().slice(0, 24) : "";
      if (G.items == null) { G.msg = "One moment, your gallery is still opening…"; return rer(); }
      return startPending({ kind: "draw", img: picOf(canvasEl(), 600000), name: G.name }); }
    if (a === "cancel") { G.pending = null; return rer(); }
    if (a === "close") { G.view1 = null; return rer(); }
    if (a === "f") { const i = Number(x), m = bySlot();
      if (G.pending) { if (m[i] && !confirm("Replace “" + (m[i].name || "this piece") + "”? It will be gone for good.")) return; return put(i); }
      if (m[i]) { G.view1 = i; return rer(); } G.view = "studio"; return rer(); }
    if (a === "del") { const i = Number(x), m = bySlot(), it = m[i]; if (!it || !confirm("Take “" + (it.name || "this piece") + "” down? It will be gone for good.")) return;
      galDel(it.id).then(() => { G.items = G.items.filter(y => y.slot !== i); G.view1 = null; G.msg = "Taken down. That frame is free now."; rer(); }).catch(e => { G.msg = "Couldn’t remove it — " + (e.code || e.message); rer(); }); return; }
  });
  document.addEventListener("input", ev => { const t = ev.target; if (t && t.dataset && t.dataset.galsz) G.stampSize = Number(t.value) || 110; if (t && t.id === "galName") G.name = t.value; });
  // 👗 the Fashion Studio's "Put it in my Star Gallery" button sends the look here
  window.addEventListener("ck-gal-look", async ev => {
    const look = ev.detail && ev.detail.look; if (!look || G.busy || G.pending || lookBusy) return; lookBusy = true; setTimeout(() => { lookBusy = false; }, 2500);   // a double-tap saves once
    const c = document.createElement("canvas"); await drawLook(c, look);
    const o = document.createElement("canvas"); o.width = 600; o.height = 800; const x = o.getContext("2d"), g = x.createRadialGradient(300, 330, 40, 300, 400, 520);
    g.addColorStop(0, "#FFF4FB"); g.addColorStop(1, "#E7D8FF"); x.fillStyle = g; x.fillRect(0, 0, 600, 800);
    const s = Math.min(560 / c.width, 760 / c.height); x.drawImage(c, 300 - c.width * s / 2, 790 - c.height * s, c.width * s, c.height * s);
    const st = planetCtx() && planetCtx().st; if (st) load(st);
    G.pending = { kind: "look", img: picOf(o, 600000), name: String((ev.detail && ev.detail.name) || "My fashion look").slice(0, 24) }; G.view = "wall";
    const go = document.createElement("button"); go.dataset.pjzone = "gallery"; go.hidden = true; document.body.appendChild(go); go.click(); go.remove();
    const tryPut = () => { if (G.items == null) return setTimeout(tryPut, 300); const f = firstFree(); if (f >= 0 && G.pending) put(f); else rer(); }; tryPut();
  });
}

/* ---------- 👩‍🏫 console: look at any student's gallery and take a piece down ---------- */
const T = { sid: "", items: null, render: null };
export function galTeacher(o) { T.render = o && o.render; }
export function galTeacherCard(students) {
  const kids = (students || []).filter(s => s.companionId && !s.isTeacher).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
  let h = '<div class="card galtcard"><div class="card-head"><h2>\u{1F3A8} Star Galleries</h2><span class="fact">Planet JP · ' + GAL_SLOTS + " frames each · private</span></div>" +
    '<p class="small muted" style="margin:0 0 6px;">Each student’s own art (only they and you can see it). Pick a student to look; this opens their gallery (1 read per piece).</p>' +
    '<select data-galt="1"><option value="">Pick a student…</option>' + kids.map(s => '<option value="' + s.id + '"' + (T.sid === s.id ? " selected" : "") + ">" + esc(s.name) + "</option>").join("") + "</select>";
  if (T.sid) h += T.items == null ? '<p class="small muted">Opening…</p>' : !T.items.length ? '<p class="small muted">Nothing saved yet.</p>'
    : '<div class="galtgrid">' + T.items.slice().sort((a, b) => a.slot - b.slot).map(x => '<div class="galtpc"><img src="' + x.img + '" alt=""><b>' + esc(x.name || (x.kind === "look" ? "Fashion look" : "Drawing")) + '</b><button class="btn small ghost" data-galtdel="' + esc(x.id) + '">\u{1F5D1}️ Remove</button></div>').join("") + "</div>";
  return h + "</div>";
}
if (typeof document !== "undefined") {
  document.addEventListener("change", ev => { const t = ev.target; if (!t || !t.dataset || !t.dataset.galt) return; T.sid = t.value; T.items = null; if (T.render) T.render();
    if (T.sid) galFor(T.sid).then(L => { T.items = L || []; }).catch(() => { T.items = []; }).finally(() => { if (T.render) T.render(); }); });
  document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest("[data-galtdel]"); if (!b) return; const id = b.dataset.galtdel;
    if (!confirm("Remove this piece from the student’s gallery? It can’t be undone.")) return;
    galDel(id).then(() => { T.items = (T.items || []).filter(x => x.id !== id); if (T.render) T.render(); }).catch(e => alert("Couldn’t remove it — " + (e.code || e.message))); });
}
